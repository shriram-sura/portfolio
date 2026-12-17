"use client";

import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCE,
  FLAGSHIP_PROJECTS,
  PROFILE,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { EDITORIAL_EASE } from "./motion-primitives";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    '[tabindex]:not([tabindex="-1"])',
  ].join(",");

  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter(
    (el) => !el.hasAttribute("disabled") && el.offsetParent !== null,
  );
}

const subscribeNoop = () => () => {};
const getIsClient = () => true;
const getIsServer = () => false;

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const isClient = useSyncExternalStore(subscribeNoop, getIsClient, getIsServer);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [viewMode, setViewMode] = useState<"pdf" | "summary">("pdf");

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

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
      closeButtonRef.current?.focus();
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
          key="resume-backdrop"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 p-3 backdrop-blur-sm sm:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            aria-describedby="resume-modal-subtitle"
            initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="flex h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-secondary)] shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--accent)]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="resume-modal-title"
                    className="font-display text-base font-semibold text-[var(--text-primary)]"
                  >
                    {PROFILE.name} — Resume
                  </h2>
                  <p
                    id="resume-modal-subtitle"
                    className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]"
                  >
                    <ShieldCheck
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>Public edition (personal phone removed)</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Resume view mode"
                  className="hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-0.5 text-xs md:inline-flex"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode("pdf")}
                    aria-pressed={viewMode === "pdf"}
                    className={`cursor-pointer rounded-md px-2.5 py-1.5 font-medium transition-colors ${
                      viewMode === "pdf"
                        ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    PDF Viewer
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("summary")}
                    aria-pressed={viewMode === "summary"}
                    className={`cursor-pointer rounded-md px-2.5 py-1.5 font-medium transition-colors ${
                      viewMode === "summary"
                        ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    Readable View
                  </button>
                </div>

                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Open PDF</span>
                  <span className="sm:hidden">Open</span>
                </a>

                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={handleClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-y-auto bg-[var(--bg-primary)]">
              {viewMode === "pdf" ? (
                <div className="hidden h-full w-full flex-col md:flex">
                  <object
                    data={`${PROFILE.resumePath}#view=FitH`}
                    type="application/pdf"
                    aria-label="Shriram Sura Resume PDF"
                    className="h-full w-full flex-1 bg-white"
                  >
                    <div className="p-8">
                      <ResumeReadableSummary />
                    </div>
                  </object>
                </div>
              ) : (
                <div className="hidden p-8 md:block">
                  <ResumeReadableSummary />
                </div>
              )}

              {/* Mobile-friendly summary + PDF actions */}
              <div className="space-y-6 p-4 sm:p-5 md:hidden">
                <div className="flex flex-col gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                  <p className="text-xs text-[var(--text-secondary)]">
                    Open the PDF directly in your mobile viewer for pinch-to-zoom, or read the synced summary below.
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={PROFILE.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-2 text-xs font-semibold text-[var(--accent-ink)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Open PDF
                    </a>
                    <a
                      href={PROFILE.resumePath}
                      download={PROFILE.resumeFilename}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      Download
                    </a>
                  </div>
                </div>
                <ResumeReadableSummary />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ResumeReadableSummary() {
  const establishedSkills = SKILL_CATEGORIES.filter(
    (s) => s.mode === "established",
  );

  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 text-sm text-[var(--text-secondary)]">
      <div className="border-b border-[var(--border-subtle)] pb-4">
        <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          {PROFILE.name}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-[var(--accent)] underline-offset-4 hover:underline"
          >
            {PROFILE.email}
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-primary)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
          >
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-primary)] underline-offset-4 hover:text-[var(--accent)] hover:underline"
          >
            GitHub
          </a>
          <span aria-hidden="true">·</span>
          <span>{PROFILE.location}</span>
        </div>
      </div>

      <div>
        <h4 className="font-mono text-xs font-semibold text-[var(--text-primary)] uppercase">
          Experience
        </h4>
        {EXPERIENCE.map((exp) => (
          <div key={exp.company} className="mt-2 space-y-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-medium text-[var(--text-primary)]">
                {exp.role} · {exp.company}
              </p>
              <span className="font-mono text-xs text-[var(--accent)]">
                {exp.duration}
              </span>
            </div>
            <ul className="list-disc space-y-1 pl-5 text-xs">
              {exp.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div>
        <h4 className="font-mono text-xs font-semibold text-[var(--text-primary)] uppercase">
          Education
        </h4>
        <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-medium text-[var(--text-primary)]">
            {PROFILE.education.degree} — {PROFILE.education.institution}
          </p>
          <span className="font-mono text-xs">{PROFILE.education.duration}</span>
        </div>
        <p className="text-xs">CGPA: {PROFILE.education.cgpa}</p>
      </div>

      <div>
        <h4 className="font-mono text-xs font-semibold text-[var(--text-primary)] uppercase">
          Selected Projects
        </h4>
        <ul className="mt-2 space-y-3">
          {FLAGSHIP_PROJECTS.map((proj) => (
            <li key={proj.slug} className="space-y-0.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[var(--text-primary)]">
                  {proj.title} — {proj.subtitle}
                </span>
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <p className="text-xs">{proj.tagline}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-mono text-xs font-semibold text-[var(--text-primary)] uppercase">
          Technical Skills
        </h4>
        <div className="mt-2 space-y-1 text-xs">
          {establishedSkills.map((cat) => (
            <p key={cat.title}>
              <strong className="text-[var(--text-primary)]">{cat.title}:</strong>{" "}
              {cat.items.join(", ")}
            </p>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <h4 className="font-mono text-xs font-semibold text-[var(--text-primary)] uppercase">
            Certifications
          </h4>
          <ul className="mt-1 space-y-1 text-xs">
            {CERTIFICATIONS.map((c) => (
              <li key={c.title}>
                {c.title} ({c.issuer}, {c.date})
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-xs font-semibold text-[var(--text-primary)] uppercase">
            Achievements &amp; Leadership
          </h4>
          <ul className="mt-1 space-y-1 text-xs">
            {ACHIEVEMENTS.map((a) => (
              <li key={a.title}>
                {a.title} — {a.badge}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
