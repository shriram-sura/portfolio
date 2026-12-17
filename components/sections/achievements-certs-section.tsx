import React from "react";
import { Award, Trophy } from "lucide-react";
import { Reveal, StaggerItem } from "@/components/motion-primitives";
import { ACHIEVEMENTS, CERTIFICATIONS } from "@/data/portfolio";

export function AchievementsCertsSection() {
  return (
    <section
      aria-labelledby="achievements-heading"
      className="border-b border-[var(--border-subtle)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Hackathons & Leadership */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Hackathons &amp; Leadership</span>
              </div>
              <h2
                id="achievements-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Building under constraints &amp; campus community.
              </h2>

              <div className="mt-8 space-y-5 border-l border-[var(--border-strong)] pl-5 sm:pl-6">
                {ACHIEVEMENTS.map((item, idx) => (
                  <StaggerItem key={item.title} index={idx}>
                    <article className="theme-surface relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
                      <span
                        aria-hidden="true"
                        className="absolute top-6 -left-[25px] h-2.5 w-2.5 rounded-full bg-[var(--accent)] sm:-left-[29px]"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-[var(--text-primary)] sm:text-lg">
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-2">
                          <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--accent)]">
                            {item.badge}
                          </span>
                          <span className="font-mono text-xs text-[var(--text-secondary)]">
                            {item.year}
                          </span>
                        </div>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </article>
                  </StaggerItem>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Certifications</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Verified Credentials
              </h2>

              <div className="mt-8 space-y-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <StaggerItem key={cert.title} index={idx}>
                    <article className="theme-surface rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
                      <div className="font-mono text-xs text-[var(--accent)]">
                        {cert.date}
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-bold text-[var(--text-primary)]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        Issued by {cert.issuer}
                      </p>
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
