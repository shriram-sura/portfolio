"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, FileText, MapPin } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { HeroEntrance } from "@/components/motion-primitives";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const openResume = () => {
    window.dispatchEvent(new CustomEvent("open-resume-modal"));
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-name"
      className="hero-ambient-aura relative border-b border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:px-8 lg:pt-14 lg:pb-18">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <HeroEntrance>
              <div className="inline-flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5 text-[var(--accent)]">
                  <span
                    className="h-2 w-2 rounded-full bg-[var(--accent)]"
                    aria-hidden="true"
                  />
                  {PROFILE.headlineRole}
                </span>
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  /
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {PROFILE.location}
                </span>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.04}>
              <h1
                id="hero-name"
                className="mt-4 font-display text-5xl leading-[0.98] font-bold tracking-[-0.035em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl"
              >
                {PROFILE.name}
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.08}>
              <p className="mt-4 max-w-2xl font-display text-2xl leading-[1.18] font-medium tracking-tight text-[var(--text-primary)]/92 sm:text-3xl">
                {PROFILE.heroHeadline}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.12}>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                {PROFILE.heroSupporting}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.16}>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="#work"
                  className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-all hover:opacity-90 active:scale-[0.98]"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <button
                  type="button"
                  onClick={openResume}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] active:scale-[0.98]"
                >
                  <FileText className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>View Resume</span>
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-secondary)]">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-[var(--text-primary)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <span className="font-mono text-xs text-[var(--text-secondary)]">
                  {PROFILE.statusSummary}
                </span>
              </div>
            </HeroEntrance>
          </div>

          {/* Portrait Frame Column */}
          <div className="lg:col-span-5">
            <HeroEntrance delay={0.1}>
              <div className="mx-auto max-w-sm lg:ml-auto lg:max-w-[390px]">
                <div className="theme-surface overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2.5 shadow-[var(--shadow-elevated)]">
                  <div className="relative aspect-[4/4.35] w-full overflow-hidden rounded-xl bg-[var(--bg-elevated)]">
                    <Image
                      src={PROFILE.portraitPath}
                      alt="Portrait of Shriram Sura"
                      fill
                      priority
                      sizes="(max-width: 768px) 90vw, 380px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1.5 pb-1">
                    <div>
                      <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {PROFILE.name}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        Intern — AI Consulting Team · Mygo Consulting
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
