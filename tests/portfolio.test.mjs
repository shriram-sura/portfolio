import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function collectFiles(dir, extensions) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFiles(full, extensions));
    } else if (extensions.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

function loadPrivatePatterns() {
  const patterns = [];
  if (process.env.PRIVATE_REDACT_PATTERNS) {
    patterns.push(
      ...process.env.PRIVATE_REDACT_PATTERNS.split(",")
        .map((v) => v.trim())
        .filter(Boolean),
    );
  }
  const localEnvPath = path.join(ROOT, ".env.test.local");
  if (fs.existsSync(localEnvPath)) {
    const raw = fs.readFileSync(localEnvPath, "utf8");
    for (const line of raw.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq > 0 && trimmed.slice(0, eq).trim() === "PRIVATE_REDACT_PATTERNS") {
        patterns.push(
          ...trimmed
            .slice(eq + 1)
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean),
        );
      }
    }
  }
  return patterns;
}

test("no private phone numbers, tel links, or secret tokens leak in source or docs", () => {
  const filesToScan = [
    ...collectFiles(path.join(ROOT, "app"), [".ts", ".tsx", ".css"]),
    ...collectFiles(path.join(ROOT, "components"), [".ts", ".tsx"]),
    ...collectFiles(path.join(ROOT, "data"), [".ts"]),
    ...collectFiles(path.join(ROOT, "lib"), [".ts"]),
    ...collectFiles(path.join(ROOT, "tests"), [".ts", ".mjs"]),
    path.join(ROOT, "README.md"),
  ].filter((f) => fs.existsSync(f));

  const secretPatterns = [
    /\btel:\s*\+?\d/i,
    /\+91[\s-]?\d{10}\b/,
    /\bgh[pousr]_[A-Za-z0-9_]{20,}\b/,
    /\bsk-[A-Za-z0-9]{20,}\b/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\bAIza[0-9A-Za-z_-]{35}\b/,
  ];

  // Check optional runtime-configured sensitive strings without committing literals
  const privatePatterns = loadPrivatePatterns();

  for (const file of filesToScan) {
    const content = fs.readFileSync(file, "utf8");
    for (const regex of secretPatterns) {
      assert.equal(
        regex.test(content),
        false,
        `Potential phone or secret pattern (${regex}) found in ${file}`,
      );
    }
    for (const literal of privatePatterns) {
      assert.equal(
        content.includes(literal),
        false,
        `Configured private pattern found in ${file}`,
      );
    }
  }
});

test("required public assets exist and unused starter assets are removed", () => {
  const requiredAssets = [
    "public/Shriram_Sura_Resume.pdf",
    "public/images/shriram-portrait.jpg",
    "public/projects/yield/workbench.png",
    "public/projects/yield/routing-result.png",
    "public/projects/yield/benchmarks.png",
    "public/projects/retainiq/dashboard.png",
    "public/projects/retainiq/campaign-planner.png",
    "public/projects/smart-canteen/discover.png",
    "public/projects/smart-canteen/menu.png",
    "public/projects/smart-canteen/checkout.png",
    "public/projects/smart-canteen/admin.png",
    "public/projects/smart-canteen/mobile-menu.png",
  ];
  for (const rel of requiredAssets) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing asset: ${rel}`);
    assert.ok(fs.statSync(full).size > 1024, `Asset unexpectedly small: ${rel}`);
  }

  const removedStarterAssets = [
    "public/file.svg",
    "public/globe.svg",
    "public/next.svg",
    "public/vercel.svg",
    "public/window.svg",
    "app/favicon.ico",
  ];
  for (const rel of removedStarterAssets) {
    assert.equal(
      fs.existsSync(path.join(ROOT, rel)),
      false,
      `Unused starter asset still present: ${rel}`,
    );
  }
});

test("required Next.js App Router pages and metadata routes exist", () => {
  const requiredRoutes = [
    "app/page.tsx",
    "app/not-found.tsx",
    "app/icon.svg",
    "app/projects/page.tsx",
    "app/projects/yield/page.tsx",
    "app/projects/retainiq/page.tsx",
    "app/projects/smart-canteen/page.tsx",
    "app/sitemap.ts",
    "app/robots.ts",
    "app/opengraph-image.tsx",
    "components/command-palette.tsx",
    "components/page-transition.tsx",
  ];
  for (const rel of requiredRoutes) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing route/module: ${rel}`);
  }
});

test("public resume PDF contains verified clean URIs and no UTM or tel leaks", () => {
  const pdfRaw = fs
    .readFileSync(path.join(ROOT, "public/Shriram_Sura_Resume.pdf"))
    .toString("latin1");

  const expectedUris = [
    "/URI (mailto:shriramsura@gmail.com)",
    "/URI (https://www.linkedin.com/in/shriram-sura-a93453271/)",
    "/URI (https://github.com/shriram-sura)",
    "/URI (https://github.com/shriram-sura/yield)",
    "/URI (https://github.com/shriram-sura/retainiq)",
    "/URI (https://github.com/shriram-sura/smart-canteen)",
  ];
  for (const uri of expectedUris) {
    assert.ok(pdfRaw.includes(uri), `Resume PDF missing hyperlink ${uri}`);
  }

  assert.equal(pdfRaw.includes("utm_source"), false, "Resume PDF should not contain utm_source params");
  assert.equal(/\btel:/i.test(pdfRaw), false, "Resume PDF should not contain tel: hyperlinks");
  for (const pattern of loadPrivatePatterns()) {
    assert.equal(
      pdfRaw.includes(pattern),
      false,
      "Configured private pattern found in public resume PDF",
    );
  }
});

test("verified data points and links exist in data/portfolio.ts", () => {
  const data = fs.readFileSync(path.join(ROOT, "data/portfolio.ts"), "utf8");
  const hero = fs.readFileSync(
    path.join(ROOT, "components/sections/hero-section.tsx"),
    "utf8",
  );
  const layout = fs.readFileSync(path.join(ROOT, "app/layout.tsx"), "utf8");
  assert.ok(data.includes("Aspiring Software Engineer | AI & Full-Stack Development"));
  assert.ok(data.includes("shriramsura@gmail.com"));
  assert.ok(data.includes("https://github.com/shriram-sura"));
  assert.ok(data.includes("https://www.linkedin.com/in/shriram-sura-a93453271/"));
  assert.ok(data.includes("Mygo Consulting India Pvt. Ltd."));
  assert.ok(data.includes("8.2 / 10"));
  assert.equal(hero.includes("Mygo Consulting"), false);
  assert.equal(layout.includes("AI Consulting Intern"), false);
});

test("GitHub snapshot returns curated fallback cleanly when API is unavailable", async () => {
  process.env.GITHUB_API_FORCE_FALLBACK = "1";
  try {
    const { getGitHubSnapshot } = await import("../lib/github.ts");
    const snapshot = await getGitHubSnapshot();
    assert.equal(snapshot.source, "curated-fallback");
    assert.ok(snapshot.repos.some((r) => r.name === "yield"));
    assert.ok(snapshot.repos.some((r) => r.name === "retainiq"));
    assert.ok(snapshot.repos.some((r) => r.name === "smart-canteen"));
    assert.equal(
      snapshot.repos.every((r) => r.updatedAt === null),
      true,
      "Fallback repositories should not show unverified live update dates",
    );
  } finally {
    delete process.env.GITHUB_API_FORCE_FALLBACK;
  }
});
