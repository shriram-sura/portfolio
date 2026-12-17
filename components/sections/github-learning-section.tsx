import React from "react";
import { ArrowUpRight, Compass } from "lucide-react";
import { GitHubIcon } from "@/components/brand-icons";
import { Reveal } from "@/components/motion-primitives";
import { CURRENTLY_LEARNING } from "@/data/portfolio";
import type { GitHubSnapshot } from "@/lib/github";

interface GitHubLearningSectionProps {
  snapshot: GitHubSnapshot;
}

export function GitHubLearningSection({ snapshot }: GitHubLearningSectionProps) {
  return (
    <section
      aria-labelledby="github-heading"
      className="border-b border-[var(--border-subtle)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* GitHub Repositories */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>Open Source &amp; Code</span>
                  </div>
                  <h2
                    id="github-heading"
                    className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl"
                  >
                    Selected GitHub Repositories
                  </h2>
                  <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                    Source: {snapshot.statusLabel}
                  </p>
                </div>

                <a
                  href={snapshot.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
                >
                  <span>@{snapshot.username}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {snapshot.repos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-surface group flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 transition-colors hover:border-[var(--accent)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                          {repo.name}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                          aria-hidden="true"
                        />
                      </div>
                      <span className="mt-1 inline-block font-mono text-[10px] text-[var(--accent)] uppercase">
                        {repo.relationship}
                      </span>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {repo.description ?? "Public engineering repository."}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-[var(--text-secondary)]">
                      <span>{repo.language ?? "Full-Stack"}</span>
                      <span>
                        {repo.updatedAt ? `Updated ${repo.updatedAt}` : "Curated metadata"}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Currently Learning */}
            <div className="lg:col-span-5">
              <div className="theme-surface rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
                <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Currently Learning</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  Current Focus
                </h2>

                <ul className="mt-5 space-y-3">
                  {CURRENTLY_LEARNING.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
