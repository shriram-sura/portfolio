import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const VIEWPORTS = [
  { width: 320, height: 640 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const ROUTES = [
  "/",
  "/projects",
  "/projects/yield",
  "/projects/retainiq",
  "/projects/smart-canteen",
];

test.describe("Core routes, images, console errors & responsive layout", () => {
  for (const route of ROUTES) {
    test(`loads ${route} cleanly without console errors or serious axe violations`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));

      const response = await page.goto(route, { waitUntil: "load" });
      expect(response?.status()).toBe(200);

      // Verify visible images load properly
      const brokenImages = await page.evaluate(async () => {
        const imgs = Array.from(document.querySelectorAll("img"));
        for (const img of imgs) {
          img.scrollIntoView();
        }
        await Promise.all(
          imgs.map((img) =>
            img.complete
              ? Promise.resolve()
              : new Promise((resolve) => {
                  img.addEventListener("load", resolve, { once: true });
                  img.addEventListener("error", resolve, { once: true });
                  setTimeout(resolve, 3000);
                }),
          ),
        );
        return imgs
          .filter((img) => img.offsetParent !== null)
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.getAttribute("src"));
      });
      expect(brokenImages).toEqual([]);

      // Automated accessibility scan (WCAG 2.0/2.1 AA)
      const axeResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      const severe = axeResults.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious",
      );
      expect(severe, `Axe violations on ${route}`).toEqual([]);

      expect(consoleErrors).toEqual([]);
      expect(pageErrors).toEqual([]);
    });
  }

  test("no horizontal overflow across all required viewport widths", async ({
    page,
  }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      for (const route of ROUTES) {
        await page.goto(route, { waitUntil: "domcontentloaded" });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        );
        expect(
          overflow,
          `Horizontal overflow on ${route} at ${vp.width}x${vp.height}`,
        ).toBeLessThanOrEqual(0);
      }
    }
  });
});

test.describe("Navigation, theme persistence, resume modal & contact", () => {
  test("desktop & mobile navigation work cleanly", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    await page.getByRole("link", { name: /View all projects/i }).click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(
      page.getByRole("heading", { name: /Selected Projects/i }),
    ).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    const menuBtn = page.getByRole("button", { name: /Open menu/i });
    await menuBtn.click();
    const drawer = page.locator("#mobile-navigation-panel");
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: "Home" }).click();
    await expect(page).toHaveURL(/\/#home$/);
  });

  test("theme switcher toggles dark/light and persists across reload", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.getByRole("button", { name: /Switch to light theme/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    await page.reload({ waitUntil: "load" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

    await page.getByRole("button", { name: /Switch to dark theme/i }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("resume modal traps focus, marks background inert, restores focus & downloads PDF", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const opener = page.getByRole("button", { name: "View Resume" });
    await opener.focus();
    await opener.click();

    const dialog = page.getByRole("dialog", { name: /Shriram Sura — Resume/i });
    await expect(dialog).toBeVisible();
    await expect(page.locator("main")).toHaveAttribute("inert", "");

    // Tab several times and assert focus remains strictly inside dialog
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => {
        const dlg = document.querySelector('[role="dialog"]');
        return Boolean(dlg && dlg.contains(document.activeElement));
      });
      expect(inside).toBe(true);
    }

    // Verify PDF download link triggers actual PDF response
    const downloadPromise = page.waitForEvent("download");
    await dialog.getByRole("link", { name: /Download/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("Shriram_Sura_Resume.pdf");

    // Close via Escape and verify focus returns to opener and inert is removed
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");
    const activeIsOpener = await page.evaluate(() =>
      document.activeElement?.textContent?.includes("View Resume"),
    );
    expect(activeIsOpener).toBe(true);
  });

  test("email copy succeeds and handles clipboard failure gracefully", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: /Copy Email/i }).click();
    await expect(page.getByRole("button", { name: /Copied!/i })).toBeVisible();
    await expect(
      page.getByText("Email address copied to clipboard."),
    ).toBeVisible();

    // Simulate clipboard failure
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: () => Promise.reject(new Error("Blocked")),
        },
      });
    });

    await page.getByRole("button", { name: /Copied!|Copy Email/i }).click();
    await expect(
      page.getByRole("button", { name: /Select & Copy/i }),
    ).toBeVisible();
    await expect(
      page.getByText(/Clipboard unavailable — email highlighted above/i),
    ).toBeVisible();
  });

  test("external profile and email links have verified destinations", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(
      page.locator('a[href="https://github.com/shriram-sura"]').first(),
    ).toBeVisible();
    await expect(
      page
        .locator('a[href="https://www.linkedin.com/in/shriram-sura-a93453271/"]')
        .first(),
    ).toBeVisible();
    await expect(
      page.locator('a[href="mailto:shriramsura@gmail.com"]').first(),
    ).toBeVisible();
  });
});

test.describe("Interactive flagship modules & reduced motion", () => {
  test("Yield simulator modes, sliders, zero-budget abstention, currency & reset work", async ({
    page,
  }) => {
    await page.goto("/projects/yield", { waitUntil: "networkidle" });

    // Currency toggle USD -> INR
    await page.getByRole("button", { name: "INR", exact: true }).click();
    await expect(
      page.getByText(/illustrative 1 USD = ₹90 conversion rate/i),
    ).toBeVisible();

    // Switch routing modes
    await page.getByRole("button", { name: "Fast", exact: true }).click();
    await expect(page.getByText("lowest est. latency")).toBeVisible();
    await page.getByRole("button", { name: "Quality", exact: true }).click();
    await expect(page.getByText("highest pass rate")).toBeVisible();

    // Set Max Cost Cap slider to 0 -> Abstention banner
    const costSlider = page.getByRole("slider", {
      name: /Maximum cost per request/i,
    });
    await costSlider.fill("0");
    await expect(page.getByText(/Abstained:/i)).toBeVisible();

    // Reset restores Optimize mode and clears abstention
    await page
      .getByRole("button", { name: /Reset simulator controls/i })
      .click();
    await expect(page.getByText(/Selected:/i)).toBeVisible();

    // Switch to App Screens tab
    await page.getByRole("button", { name: /App Screens/i }).click();
    await expect(
      page.getByRole("tab", { name: /Routing Result/i }),
    ).toBeVisible();
  });

  test("RetainIQ evaluation, campaign planner sliders & screens work", async ({
    page,
  }) => {
    await page.goto("/projects/retainiq", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: "Campaign Planner" }).click();
    const budgetSlider = page.getByRole("slider", {
      name: /Retention campaign budget/i,
    });
    await budgetSlider.fill("5000");
    await expect(page.getByText("100")).toBeVisible();

    await page.getByRole("button", { name: "Screens" }).click();
    await expect(
      page.getByRole("tab", { name: "Overview" }),
    ).toBeVisible();
  });

  test("Smart Canteen gallery tabs, thumbnails & portaled fullscreen lightbox work", async ({
    page,
  }) => {
    await page.goto("/projects/smart-canteen", { waitUntil: "load" });

    await page.getByRole("tab", { name: /Kitchen Studio/i }).click();
    await expect(
      page.getByText(/Role-gated Kitchen Studio/i),
    ).toBeVisible();

    const opener = page.getByRole("button", {
      name: /Inspect Kitchen Studio fullscreen/i,
    });
    await opener.focus();
    await opener.click();

    const lightbox = page.getByRole("dialog", {
      name: /Kitchen Studio fullscreen screenshot/i,
    });
    await expect(lightbox).toBeVisible();
    await expect(page.locator("main")).toHaveAttribute("inert", "");

    // Verify lightbox is NOT trapped inside inert main and mouse step buttons work
    const nextBtn = lightbox.getByRole("button", { name: "Next screenshot" });
    await nextBtn.click();
    await expect(
      page.getByRole("dialog", { name: /Discover Home fullscreen screenshot/i }),
    ).toBeVisible();

    const activeLightbox = page.getByRole("dialog", {
      name: /Discover Home fullscreen screenshot/i,
    });
    await activeLightbox
      .getByRole("button", { name: "Previous screenshot" })
      .click();
    await expect(
      page.getByRole("dialog", { name: /Kitchen Studio fullscreen screenshot/i }),
    ).toBeVisible();

    // Verify Tab focus trap stays strictly inside portaled lightbox
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("Tab");
      const inside = await page.evaluate(() => {
        const dlg = document.querySelector('[role="dialog"]');
        return Boolean(dlg && dlg.contains(document.activeElement));
      });
      expect(inside).toBe(true);
    }

    // Close via Escape and verify inert clears & focus returns to opener button
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: /fullscreen screenshot/i }),
    ).toBeHidden();
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");
    const activeRestored = await page.evaluate(() =>
      document.activeElement?.getAttribute("aria-label"),
    );
    expect(activeRestored).toMatch(/Inspect Kitchen Studio fullscreen/i);
  });

  test("Cmd+K / Ctrl+K command palette filters commands, navigates & closes cleanly", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" });

    // Open via Ctrl+K (also works on Linux/macOS Chromium)
    await page.keyboard.press("Control+k");
    const palette = page.getByRole("dialog", { name: "Command palette" });
    await expect(palette).toBeVisible();
    await expect(page.locator("main")).toHaveAttribute("inert", "");

    const input = palette.getByRole("textbox", {
      name: /Search commands/i,
    });
    await input.fill("Yield");
    await expect(
      palette.getByRole("button", { name: /Yield — Cost-aware LLM Routing/i }),
    ).toBeVisible();

    // Press Enter to navigate to selected Yield case study
    await input.press("Enter");
    await expect(page).toHaveURL(/\/projects\/yield$/);
    await expect(palette).toBeHidden();
    await expect(page.locator("main")).not.toHaveAttribute("inert", "");

    // Reopen via navbar search button and test Escape close
    await page.getByRole("button", { name: /Open command palette/i }).click();
    await expect(palette).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(palette).toBeHidden();
  });

  test("custom 404 page renders with recovery links", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist", {
      waitUntil: "load",
    });
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: /Page not found\./i }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Back to Home/i }),
    ).toBeVisible();
  });

  test("HeroEntrance resolves smoothly & respects prefers-reduced-motion", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "load" });
    await expect(page.locator("#hero-name")).toHaveCSS("opacity", "1");

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "load" });
    const animName = await page
      .locator("#hero-name")
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(animName).toBe("none");
    await expect(page.locator("#hero-name")).toHaveCSS("opacity", "1");
  });
});
