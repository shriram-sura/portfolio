"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, Copy, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/motion-primitives";
import { PROFILE } from "@/data/portfolio";

type CopyState = "idle" | "copied" | "error";

export function ContactSection() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const emailRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const scheduleReset = (delayMs: number) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopyState("idle");
      timerRef.current = null;
    }, delayMs);
  };

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyState("copied");
      scheduleReset(2600);
    } catch {
      // Fallback: select email text so user can copy with Cmd/Ctrl+C
      if (emailRef.current && window.getSelection) {
        const range = document.createRange();
        range.selectNodeContents(emailRef.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopyState("error");
      scheduleReset(4000);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="theme-surface rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
                  Contact
                </span>
                <h2
                  id="contact-heading"
                  className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl"
                >
                  {PROFILE.contactHeadline}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
                  {PROFILE.contactDescription}
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                <div className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
                  <div className="font-mono text-[11px] text-[var(--text-secondary)] uppercase">
                    Direct Email
                  </div>
                  <div className="mt-1 break-all font-mono text-sm font-semibold text-[var(--text-primary)]">
                    <span ref={emailRef}>{PROFILE.email}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] active:scale-[0.98]"
                    >
                      {copyState === "copied" ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      ) : copyState === "error" ? (
                        <AlertCircle className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {copyState === "copied"
                          ? "Copied!"
                          : copyState === "error"
                            ? "Select & Copy"
                            : "Copy Email"}
                      </span>
                    </button>
                  </div>

                  <p
                    role="status"
                    aria-live="polite"
                    className={`mt-2 min-h-4 text-xs ${
                      copyState === "error"
                        ? "text-amber-400"
                        : "text-[var(--accent)]"
                    }`}
                  >
                    {copyState === "copied"
                      ? "Email address copied to clipboard."
                      : copyState === "error"
                        ? "Clipboard unavailable — email highlighted above for manual copy."
                        : ""}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
