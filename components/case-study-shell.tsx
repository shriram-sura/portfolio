import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import type { FlagshipProject } from "@/data/portfolio";

export interface CaseStudyTocItem {
  id: string;
  label: string;
}

interface CaseStudyShellProps {
  project: FlagshipProject;
  toc: CaseStudyTocItem[];
  nextProject: { title: string; href: string; subtitle: string };
  children: React.ReactNode;
}

export function CaseStudyShell({
  project,
  toc,
  nextProject,
  children,
}: CaseStudyShellProps) {
  return (
    <article className="py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]"
        >
          <Link
            href="/projects"
            className="inline-flex min-h-10 items-center gap-1.5 transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Projects</span>
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--text-primary)]">{project.title}</span>
        </nav>

        {/* Header */}
        <header className="border-b border-[var(--border-subtle)] pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="rounded bg-[var(--accent)] px-2 py-0.5 font-semibold text-[var(--accent-ink)]">
              Case Study {project.index}
            </span>
            <span className="text-[var(--text-secondary)]">{project.category}</span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              ·
            </span>
            <span className="text-[var(--accent)]">{project.accentNote}</span>
            {project.collaboration && (
              <>
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  ·
                </span>
                <span className="text-[var(--text-secondary)]">
                  {project.collaboration}
                </span>
              </>
            )}
          </div>

          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-medium text-[var(--accent)] sm:text-xl">
            {project.subtitle}
          </p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {project.summary}
          </p>

          {/* Metrics strip */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="theme-surface rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
              >
                <div className="font-mono text-xl font-bold text-[var(--text-primary)] tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-[var(--text-primary)]">
                  {metric.label}
                </div>
                {metric.note && (
                  <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                    {metric.note}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.docsUrl && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                >
                  <span>Technical Docs</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View Repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </header>

        {/* Section Navigation / Table of Contents */}
        {toc.length > 0 && (
          <nav
            aria-label="Case study sections"
            className="mt-8 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 sm:p-4"
          >
            <div className="mb-2 font-mono text-[11px] tracking-wider text-[var(--text-secondary)] uppercase">
              On this page
            </div>
            <ul className="flex flex-wrap gap-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-9 items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {/* Body */}
        <div className="mt-12 space-y-12">{children}</div>

        {/* Next Case Study Footer */}
        <div className="mt-16 border-t border-[var(--border-subtle)] pt-10">
          <div className="theme-surface flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-xs text-[var(--accent)] uppercase">
                Next Case Study
              </div>
              <div className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                {nextProject.title}
              </div>
              <div className="text-sm text-[var(--text-secondary)]">
                {nextProject.subtitle}
              </div>
            </div>
            <Link
              href={nextProject.href}
              className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] sm:self-auto"
            >
              <span>Explore {nextProject.title}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
