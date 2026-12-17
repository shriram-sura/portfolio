import React from "react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { Reveal, StaggerItem } from "@/components/motion-primitives";
import { EXPERIENCE } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-[var(--border-subtle)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
                Experience
              </span>
              <h2
                id="experience-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Professional Experience
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
                Applying software and AI engineering fundamentals within an enterprise consulting team.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="relative space-y-8 border-l border-[var(--border-strong)] pl-6 sm:pl-8">
                {EXPERIENCE.map((item, idx) => (
                  <StaggerItem key={`${item.company}-${item.duration}`} index={idx}>
                    <article className="theme-surface relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 sm:p-7">
                      <span
                        aria-hidden="true"
                        className="absolute top-7 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent)] sm:-left-[39px]"
                      />

                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
                            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{item.company}</span>
                          </div>
                          <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                            {item.role}
                          </h3>
                        </div>

                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-medium text-[var(--accent)]">
                          {item.status === "ongoing" && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                              aria-hidden="true"
                            />
                          )}
                          {item.statusLabel}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-xs text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.duration}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                        {item.responsibilities.map((resp) => (
                          <li
                            key={resp}
                            className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]/90"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                            />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </StaggerItem>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
