"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FileText, Menu, Moon, Search, Sun, X } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { useTheme } from "./theme-provider";
import { ResumeModal } from "./resume-modal";
import { CommandPalette } from "./command-palette";
import { EDITORIAL_EASE, ReadingProgressBar } from "./motion-primitives";
import { PROFILE } from "@/data/portfolio";

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "about", label: "About", href: "/#about" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [observedSection, setObservedSection] = useState<string>("home");
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const isHome = pathname === "/";
  const isCaseStudy =
    pathname.startsWith("/projects/") && pathname !== "/projects";
  const activeSection = isHome
    ? observedSection
    : pathname.startsWith("/projects")
      ? "work"
      : "";
  const mobileOpen = mobileOpenForPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = ["home", "work", "experience", "about", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setObservedSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.08, 0.25, 0.5],
      },
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const onOpenResume = () => setResumeOpen(true);
    window.addEventListener("open-resume-modal", onOpenResume);
    return () => window.removeEventListener("open-resume-modal", onOpenResume);
  }, []);

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onGlobalKeyDown);
    return () => window.removeEventListener("keydown", onGlobalKeyDown);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? "border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] shadow-[inset_0_-1px_0_rgba(255,255,255,0.03)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-2.5 rounded-lg pr-2"
          >
            <BrandMark className="h-8 w-8 transition-transform duration-200 group-hover:scale-[1.03]" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                {PROFILE.name}
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-[10px] tracking-wider text-[var(--text-secondary)] uppercase"
              >
                {PROFILE.monogram} · Hyd
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? (isHome ? "location" : "page") : undefined}
                  onClick={() => {
                    if (isHome) setObservedSection(item.id);
                  }}
                  className={`relative inline-flex min-h-11 items-center px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={
                        prefersReduced
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute right-3.5 bottom-2 left-3.5 h-[2px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-2.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)] active:scale-[0.98] sm:px-3"
            >
              <Search className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span className="sr-only lg:not-sr-only">Search</span>
              <span className="sr-only"> — open command palette</span>
              <kbd
                aria-hidden="true"
                className="hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] sm:inline"
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hidden min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] active:scale-[0.98] sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 text-[var(--text-primary)] backdrop-blur-sm transition-colors hover:border-[var(--border-strong)] active:scale-[0.96]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[var(--accent)] transition-transform duration-200" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--accent)] transition-transform duration-200" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpenForPath(mobileOpen ? null : pathname)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-panel"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 text-[var(--text-primary)] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Reading progress indicator on case study pages */}
        {isCaseStudy && <ReadingProgressBar />}

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              key="mobile-drawer"
              id="mobile-navigation-panel"
              initial={prefersReduced ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
              className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-4 md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      aria-current={isActive ? (isHome ? "location" : "page") : undefined}
                      onClick={() => {
                        if (isHome) setObservedSection(item.id);
                        setMobileOpenForPath(null);
                      }}
                      className={`flex min-h-11 items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[var(--bg-secondary)] text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        />
                      )}
                    </Link>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpenForPath(null);
                    setResumeOpen(true);
                  }}
                  className="mt-2 flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-ink)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>View &amp; Download Resume</span>
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
      />
    </>
  );
}
