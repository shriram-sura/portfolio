"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import { EDITORIAL_EASE } from "@/components/motion-primitives";

const SCREENSHOTS = [
  {
    id: "menu",
    label: "Menu Discovery",
    device: "desktop",
    src: "/projects/smart-canteen/menu.png",
    alt: "Smart Canteen menu discovery view showing 44 sample dishes, category filters, and search",
    caption:
      "44-item sample catalogue with instant category filtering, price ceiling chips, and search.",
  },
  {
    id: "checkout",
    label: "Bag & Checkout",
    device: "desktop",
    src: "/projects/smart-canteen/checkout.png",
    alt: "Smart Canteen checkout view showing bag summary, estimated GST, and payment preference",
    caption:
      "Server-verified bag summary with authoritative item pricing and GST calculation.",
  },
  {
    id: "admin",
    label: "Kitchen Studio",
    device: "desktop",
    src: "/projects/smart-canteen/admin.png",
    alt: "Smart Canteen Kitchen Studio role-based staff order queue and menu management dashboard",
    caption:
      "Role-gated Kitchen Studio for staff order queues, status updates, and menu control.",
  },
  {
    id: "discover",
    label: "Discover Home",
    device: "desktop",
    src: "/projects/smart-canteen/discover.png",
    alt: "Smart Canteen landing discover view with featured kitchen picks and category cards",
    caption:
      "Editorial discovery landing view connecting students to campus kitchen picks.",
  },
  {
    id: "mobile",
    label: "Mobile Menu",
    device: "mobile",
    src: "/projects/smart-canteen/mobile-menu.png",
    alt: "Smart Canteen mobile responsive menu layout",
    caption:
      "Responsive mobile layout built for quick between-class campus ordering.",
  },
] as const;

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

export function SmartCanteenGallery() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const current = SCREENSHOTS[activeIndex] ?? SCREENSHOTS[0];

  const handleStep = useCallback((delta: number) => {
    setActiveIndex(
      (prev) => (prev + delta + SCREENSHOTS.length) % SCREENSHOTS.length,
    );
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = (idx + 1) % SCREENSHOTS.length;
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = (idx - 1 + SCREENSHOTS.length) % SCREENSHOTS.length;
      setActiveIndex(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  useEffect(() => {
    if (!lightboxOpen) return;

    openerRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Mark background landmarks inert; portaled dialog lives directly under document.body
    const backgroundTargets = Array.from(
      document.querySelectorAll<HTMLElement>("header, main, footer"),
    );
    backgroundTargets.forEach((el) => el.setAttribute("inert", ""));

    const raf = window.requestAnimationFrame(() => {
      lightboxCloseRef.current?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleCloseLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        handleStep(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        handleStep(-1);
      } else if (event.key === "Tab" && lightboxRef.current) {
        const focusables = getFocusableElements(lightboxRef.current);
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (event.shiftKey) {
          if (!active || active === first || !lightboxRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (!active || active === last || !lightboxRef.current.contains(active)) {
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
  }, [lightboxOpen, handleStep, handleCloseLightbox]);

  const portalTarget = typeof document !== "undefined" ? document.body : null;

  return (
    <>
      <div className="theme-surface rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
            Repository UI Screenshots
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Smart Canteen screenshot selector"
              className="flex flex-wrap gap-1"
            >
              {SCREENSHOTS.map((shot, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={shot.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`canteen-tab-${shot.id}`}
                    aria-selected={active}
                    aria-controls={`canteen-panel-${shot.id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveIndex(idx)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      active
                        ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                        : "bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {shot.device === "mobile" ? (
                      <Smartphone className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Monitor className="h-3 w-3" aria-hidden="true" />
                    )}
                    <span>{shot.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Inspect ${current.label} fullscreen`}
              className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
            >
              <Maximize2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span className="hidden sm:inline">Fullscreen</span>
            </button>
          </div>
        </div>

        {/* Active Stage */}
        <div
          role="tabpanel"
          id={`canteen-panel-${current.id}`}
          aria-labelledby={`canteen-tab-${current.id}`}
          className="mt-4 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]"
        >
          <div className="relative aspect-[16/10] w-full">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="absolute inset-0 flex items-center justify-center p-2 sm:p-3"
              >
                <div className="relative h-full w-full">
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 900px"
                    className="object-contain"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Thumbnail Strip */}
        <div className="mt-3 grid grid-cols-5 gap-2">
          {SCREENSHOTS.map((shot, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={shot.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select ${shot.label} screenshot`}
                className={`group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-md border bg-[var(--bg-primary)] transition-all ${
                  active
                    ? "border-[var(--accent)] ring-1 ring-[var(--accent)]"
                    : "border-[var(--border-subtle)] opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={shot.src}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="140px"
                  className="object-cover object-top"
                />
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
          <p>{current.caption}</p>
          <span className="font-mono text-[11px]">
            Actual repo build (fixture API data)
          </span>
        </div>
      </div>

      {/* Portaled Accessible Fullscreen Lightbox */}
      {portalTarget &&
        createPortal(
          <AnimatePresence>
            {lightboxOpen && (
              <motion.div
                key="canteen-lightbox"
                ref={lightboxRef}
                role="dialog"
                aria-modal="true"
                aria-label={`${current.label} fullscreen screenshot`}
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                onClick={(e) => {
                  if (e.target === e.currentTarget) handleCloseLightbox();
                }}
                className="fixed inset-0 z-50 flex flex-col justify-between bg-black/90 p-4 backdrop-blur-sm sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="font-display text-sm font-medium text-[#f5f3ee]">
                    Smart Canteen — {current.label} ({activeIndex + 1}/{SCREENSHOTS.length})
                  </div>
                  <button
                    ref={lightboxCloseRef}
                    type="button"
                    onClick={handleCloseLightbox}
                    aria-label="Close fullscreen screenshot"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="relative mx-auto my-4 flex w-full max-w-6xl flex-1 items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous screenshot"
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-black/70 text-white transition-colors hover:bg-black/90"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <div className="relative h-[72dvh] w-full">
                    <Image
                      src={current.src}
                      alt={current.alt}
                      fill
                      sizes="95vw"
                      className="object-contain"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next screenshot"
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/25 bg-black/70 text-white transition-colors hover:bg-black/90"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="text-center text-xs text-[#a5aab2]">
                  {current.caption} · Use Left/Right arrows to step, Escape to close.
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          portalTarget,
        )}
    </>
  );
}
