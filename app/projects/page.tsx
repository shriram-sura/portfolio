import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import {
  FLAGSHIP_PROJECTS,
  HAS_CONFIRMED_PRODUCTION_URL,
  SECONDARY_PROJECTS,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected AI engineering, machine learning, and full-stack software projects by Shriram Sura, including Yield, RetainIQ, and Smart Canteen.",
  ...(HAS_CONFIRMED_PRODUCTION_URL
    ? { alternates: { canonical: "/projects" } }
    : {}),
  openGraph: {
    title: "Projects | Shriram Sura",
    description:
      "Case studies in cost-aware LLM routing (Yield), customer churn ML (RetainIQ), and full-stack campus systems (Smart Canteen).",
  },
};

export default function ProjectsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <header className="mt-6 border-b border-[var(--border-subtle)] pb-8">
          <span className="font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
            Engineering Index
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            Selected Projects &amp; Case Studies
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            Deep architectural dives into my primary AI, machine learning, and full-stack engineering builds, followed by secondary verified public repositories.
          </p>
        </header>

        {/* Flagship Case Studies */}
        <section aria-labelledby="flagship-list-heading" className="mt-12">
          <h2
            id="flagship-list-heading"
            className="font-mono text-xs tracking-wider text-[var(--accent)] uppercase"
          >
            Flagship Case Studies
          </h2>

          <div className="mt-6 space-y-6">
            {FLAGSHIP_PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="theme-surface rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="rounded bg-[var(--accent)] px-2 py-0.5 font-semibold text-[var(--accent-ink)]">
                        {project.index}
                      </span>
                      <span className="text-[var(--text-secondary)]">
                        {project.category}
                      </span>
                      {project.collaboration && (
                        <span className="text-[var(--text-secondary)]">
                          · {project.collaboration}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                      {project.title} — {project.subtitle}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-[var(--text-primary)]/90 sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                    <div className="grid grid-cols-2 gap-3">
                      {project.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3"
                        >
                          <div className="font-mono text-base font-bold text-[var(--text-primary)] tabular-nums">
                            {metric.value}
                          </div>
                          <div className="text-[11px] text-[var(--text-secondary)]">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>Repo</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Secondary Verified Repositories */}
        <section
          aria-labelledby="secondary-projects-heading"
          className="mt-16 border-t border-[var(--border-subtle)] pt-12"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="secondary-projects-heading"
              className="font-display text-2xl font-bold text-[var(--text-primary)]"
            >
              Additional Engineering Repositories
            </h2>
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              Verified public GitHub builds
            </span>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {SECONDARY_PROJECTS.map((project) => (
              <article
                key={project.repoName}
                className="theme-surface flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="text-[var(--accent)]">{project.category}</span>
                    <span className="text-[var(--text-secondary)]">
                      /{project.repoName}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.description}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-[var(--text-secondary)]">
                    {project.note}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
