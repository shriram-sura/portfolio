import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/motion-primitives";
import { YieldPreview } from "@/components/visuals/yield-preview";
import { RetainIQPreview } from "@/components/visuals/retainiq-preview";
import { FLAGSHIP_PROJECTS } from "@/data/portfolio";

export function WorkSection() {
  const [yieldProject, retainiqProject, smartCanteenProject] = FLAGSHIP_PROJECTS;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[var(--border-subtle)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
            <div>
              <span className="font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
                Selected Work
              </span>
              <h2
                id="work-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Flagship Engineering Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
            >
              <span>View all projects &amp; repositories</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Project 01 — Flagship Yield Showcase */}
        <Reveal delay={0.04}>
          <article
            aria-labelledby="project-yield-title"
            className="theme-surface mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-5 transition-all duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card-hover)] sm:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded bg-[var(--accent)] px-2 py-0.5 font-semibold text-[var(--accent-ink)]">
                    {yieldProject.index} · Flagship
                  </span>
                  <span className="text-[var(--text-secondary)]">
                    {yieldProject.category}
                  </span>
                </div>

                <h3
                  id="project-yield-title"
                  className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                >
                  {yieldProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                  {yieldProject.subtitle}
                </p>

                <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  <p>{yieldProject.tagline}</p>
                  <p className="text-xs">
                    <strong className="text-[var(--text-primary)]">Problem:</strong>{" "}
                    {yieldProject.problemShort}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {yieldProject.metrics.slice(0, 4).map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3"
                    >
                      <div className="font-mono text-lg font-bold text-[var(--text-primary)] tabular-nums">
                        {metric.value}
                      </div>
                      <div className="text-xs font-medium text-[var(--text-secondary)]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  {yieldProject.qualification}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {yieldProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href="/projects/yield"
                    className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={yieldProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <YieldPreview compact />
              </div>
            </div>
          </article>
        </Reveal>

        {/* Projects 02 & 03 Bento Grid */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Project 02 — RetainIQ */}
          <Reveal delay={0.06}>
            <article
              aria-labelledby="project-retainiq-title"
              className="theme-surface flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 p-5 transition-all duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card-hover)] sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[var(--accent)]">
                    {retainiqProject.index} · {retainiqProject.category}
                  </span>
                  {retainiqProject.collaboration && (
                    <span className="text-[var(--text-secondary)]">
                      {retainiqProject.collaboration}
                    </span>
                  )}
                </div>

                <h3
                  id="project-retainiq-title"
                  className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]"
                >
                  {retainiqProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                  {retainiqProject.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {retainiqProject.tagline}
                </p>

                <div className="mt-5">
                  <RetainIQPreview />
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {retainiqProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                <Link
                  href="/projects/retainiq"
                  className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={retainiqProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </article>
          </Reveal>

          {/* Project 03 — Smart Canteen */}
          <Reveal delay={0.1}>
            <article
              aria-labelledby="project-canteen-title"
              className="theme-surface flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40 p-5 transition-all duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-card-hover)] sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[var(--accent)]">
                    {smartCanteenProject.index} · {smartCanteenProject.category}
                  </span>
                  <span className="text-[var(--text-secondary)]">
                    19 Automated Unit Tests
                  </span>
                </div>

                <h3
                  id="project-canteen-title"
                  className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]"
                >
                  {smartCanteenProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                  {smartCanteenProject.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {smartCanteenProject.tagline}
                </p>

                {/* Real Repository Screenshot Preview */}
                <div className="mt-5 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3">
                  <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-[var(--border-subtle)]">
                    <Image
                      src="/projects/smart-canteen/menu.png"
                      alt="Smart Canteen menu discovery interface displaying food filters and catalogue"
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.025]"
                    />
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)]">
                    <span className="font-mono">
                      Menu discovery · Checkout · Kitchen Studio
                    </span>
                    <span>Actual repo screenshot</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  {smartCanteenProject.metrics.slice(0, 2).map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3"
                    >
                      <div className="font-mono text-base font-bold text-[var(--text-primary)]">
                        {metric.value}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {smartCanteenProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                <Link
                  href="/projects/smart-canteen"
                  className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90 active:scale-[0.98]"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={smartCanteenProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
