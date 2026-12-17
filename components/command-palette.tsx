"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Home,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useTheme } from "./theme-provider";
import { EDITORIAL_EASE } from "./motion-primitives";

interface CommandItem {
  id: string;
  group: "Pages & Case Studies" | "Homepage Sections" | "Actions & Links";
  label: string;
  hint?: string;
  keywords: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

function subscribeNoop() {
  return () => {};
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
  ].join(",");

  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => !el.hasAttribute("disabled") && el.offsetParent !== null,
  );
}

export function CommandPalette({
  open,
  onClose,
  onOpenResume,
}: CommandPaletteProps) {
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const prefersReduced = useReducedMotion();
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [toast, setToast] = useState<string>("");

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClose = useCallback(() => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  }, [onClose]);

  const showToast = useCallback((msg: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(msg);
    toastTimerRef.current = setTimeout(() => {
      setToast("");
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "proj-yield",
        group: "Pages & Case Studies",
        label: "Yield — Cost-aware LLM Routing",
        hint: "Case study",
        keywords: "yield llm router case study benchmark flagship",
        icon: FolderGit2,
      },
      {
        id: "proj-retainiq",
        group: "Pages & Case Studies",
        label: "RetainIQ — Churn Prediction & Analytics",
        hint: "Case study",
        keywords: "retainiq ml churn logistic regression case study",
        icon: FolderGit2,
      },
      {
        id: "proj-canteen",
        group: "Pages & Case Studies",
        label: "Smart Canteen — Campus Food Ordering",
        hint: "Case study",
        keywords: "smart canteen node express mongodb jwt case study",
        icon: FolderGit2,
      },
      {
        id: "proj-all",
        group: "Pages & Case Studies",
        label: "All Projects & Repositories",
        hint: "/projects",
        keywords: "projects index repositories event nimble",
        icon: ArrowRight,
      },
      {
        id: "sec-home",
        group: "Homepage Sections",
        label: "Home & Hero",
        hint: "#home",
        keywords: "home hero top portrait",
        icon: Home,
      },
      {
        id: "sec-work",
        group: "Homepage Sections",
        label: "Selected Work",
        hint: "#work",
        keywords: "work projects featured",
        icon: ArrowRight,
      },
      {
        id: "sec-exp",
        group: "Homepage Sections",
        label: "Experience (Mygo Consulting)",
        hint: "#experience",
        keywords: "experience internship mygo consulting",
        icon: ArrowRight,
      },
      {
        id: "sec-about",
        group: "Homepage Sections",
        label: "About & Education (CBIT)",
        hint: "#about",
        keywords: "about education cbit cgpa coursework",
        icon: ArrowRight,
      },
      {
        id: "sec-skills",
        group: "Homepage Sections",
        label: "Technical Skills",
        hint: "#skills",
        keywords: "skills python react nextjs fastapi c++",
        icon: ArrowRight,
      },
      {
        id: "sec-contact",
        group: "Homepage Sections",
        label: "Contact",
        hint: "#contact",
        keywords: "contact email connect",
        icon: ArrowRight,
      },
      {
        id: "act-resume",
        group: "Actions & Links",
        label: "View Resume Modal",
        hint: "Preview PDF",
        keywords: "resume cv pdf preview",
        icon: FileText,
      },
      {
        id: "act-download-resume",
        group: "Actions & Links",
        label: "Download Resume PDF",
        hint: PROFILE.resumeFilename,
        keywords: "download resume pdf file",
        icon: Download,
      },
      {
        id: "act-copy-email",
        group: "Actions & Links",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Clipboard",
        keywords: "copy email mailto shriramsura",
        icon: Copy,
      },
      {
        id: "act-theme",
        group: "Actions & Links",
        label:
          theme === "dark" ? "Switch to Light Theme" : "Switch to Dark Theme",
        hint: "Appearance",
        keywords: "theme dark light mode color",
        icon: theme === "dark" ? Sun : Moon,
      },
      {
        id: "act-github",
        group: "Actions & Links",
        label: "Open GitHub Profile",
        hint: "@shriram-sura",
        keywords: "github profile code",
        icon: ExternalLink,
      },
      {
        id: "act-linkedin",
        group: "Actions & Links",
        label: "Open LinkedIn Profile",
        hint: "External",
        keywords: "linkedin profile",
        icon: ExternalLink,
      },
    ],
    [theme],
  );

  const executeCommand = useCallback(
    async (id: string) => {
      switch (id) {
        case "proj-yield":
          handleClose();
          router.push("/projects/yield");
          return;
        case "proj-retainiq":
          handleClose();
          router.push("/projects/retainiq");
          return;
        case "proj-canteen":
          handleClose();
          router.push("/projects/smart-canteen");
          return;
        case "proj-all":
          handleClose();
          router.push("/projects");
          return;
        case "sec-home":
          handleClose();
          router.push("/#home");
          return;
        case "sec-work":
          handleClose();
          router.push("/#work");
          return;
        case "sec-exp":
          handleClose();
          router.push("/#experience");
          return;
        case "sec-about":
          handleClose();
          router.push("/#about");
          return;
        case "sec-skills":
          handleClose();
          router.push("/#skills");
          return;
        case "sec-contact":
          handleClose();
          router.push("/#contact");
          return;
        case "act-resume":
          handleClose();
          onOpenResume();
          return;
        case "act-download-resume": {
          const link = document.createElement("a");
          link.href = PROFILE.resumePath;
          link.download = PROFILE.resumeFilename;
          document.body.appendChild(link);
          link.click();
          link.remove();
          handleClose();
          return;
        }
        case "act-copy-email":
          try {
            if (!navigator.clipboard?.writeText) {
              throw new Error("Clipboard unavailable");
            }
            await navigator.clipboard.writeText(PROFILE.email);
            showToast("Email copied to clipboard");
          } catch {
            showToast(`Email: ${PROFILE.email}`);
          }
          return;
        case "act-theme":
          toggleTheme();
          return;
        case "act-github":
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          handleClose();
          return;
        case "act-linkedin":
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          handleClose();
          return;
      }
    },
    [handleClose, onOpenResume, router, showToast, toggleTheme],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.hint?.toLowerCase().includes(q) ?? false),
    );
  }, [items, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    if (!open) return;

    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const backgroundTargets = Array.from(
      document.querySelectorAll<HTMLElement>("header, main, footer"),
    );
    backgroundTargets.forEach((el) => el.setAttribute("inert", ""));

    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }
      if (event.key === "Tab" && dialogRef.current) {
        const focusables = getFocusableElements(dialogRef.current);
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (event.shiftKey) {
          if (!active || active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !dialogRef.current.contains(active)) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      backgroundTargets.forEach((el) => el.removeAttribute("inert"));
      openerRef.current?.focus();
    };
  }, [open, handleClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmd-backdrop"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-3 pt-[12vh] backdrop-blur-sm sm:px-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={prefersReduced ? false : { opacity: 0, y: 10, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 8, scale: 0.985 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            {/* Search Input */}
            <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      filtered.length === 0 ? 0 : (prev + 1) % filtered.length,
                    );
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((prev) =>
                      filtered.length === 0
                        ? 0
                        : (prev - 1 + filtered.length) % filtered.length,
                    );
                  } else if (e.key === "Enter" && filtered[safeActiveIndex]) {
                    e.preventDefault();
                    void executeCommand(filtered[safeActiveIndex].id);
                  }
                }}
                placeholder="Jump to project, section, resume, or action..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Live Status Toast */}
            {toast && (
              <div
                role="status"
                aria-live="polite"
                className="border-b border-[var(--border-subtle)] bg-[var(--accent-soft)] px-4 py-2 font-mono text-xs text-[var(--text-primary)]"
              >
                {toast}
              </div>
            )}

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-[var(--text-secondary)]">
                  No matching commands for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <ul role="listbox" aria-label="Available commands" className="space-y-1">
                  {filtered.map((item, idx) => {
                    const Icon =
                      item.id === "act-copy-email" && toast ? Check : item.icon;
                    const active = idx === safeActiveIndex;
                    return (
                      <li key={item.id} role="option" aria-selected={active}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => void executeCommand(item.id)}
                          className={`flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                            active
                              ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                              : "text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]/60 hover:text-[var(--text-primary)]"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                active ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"
                              }`}
                              aria-hidden={true}
                            />
                            <span className="truncate font-medium">{item.label}</span>
                          </span>
                          {item.hint && (
                            <span className="shrink-0 font-mono text-[11px] text-[var(--text-secondary)]">
                              {item.hint}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 font-mono text-[11px] text-[var(--text-secondary)]">
              <span>↑↓ navigate · ↵ select</span>
              <span>ESC close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
