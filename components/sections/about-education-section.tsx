import React from "react";
import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/motion-primitives";
import { PROFILE } from "@/data/portfolio";

export function AboutEducationSection() {
  const { about, education } = PROFILE;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--border-subtle)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Editorial About */}
            <div className="lg:col-span-7">
              <span className="font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
                About &amp; Philosophy
              </span>
              <h2
                id="about-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Thoughtful engineering from first principles.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
                {about.paragraphs.map((paragraph, idx) => (
                  <p
                    key={paragraph}
                    className={
                      idx === 0
                        ? "text-lg font-medium text-[var(--text-primary)]"
                        : ""
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-3">
                {about.quickFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[11px] text-[var(--text-secondary)] uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Academic Timeline */}
            <div className="lg:col-span-5">
              <div className="theme-surface rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
                <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  <span>Education</span>
                </div>

                <div className="mt-5 border-l border-[var(--border-strong)] pl-5">
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[25px] h-2.5 w-2.5 rounded-full bg-[var(--accent)]"
                    />
                    <div className="font-mono text-xs text-[var(--accent)]">
                      {education.duration} · {education.graduationYear}
                    </div>
                    <h3 className="mt-1 font-display text-lg font-bold text-[var(--text-primary)]">
                      {education.institution}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                      {education.degree}
                    </p>
                    <div className="mt-2.5 inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text-primary)] tabular-nums">
                      CGPA: {education.cgpa}
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                  <h4 className="font-mono text-[11px] tracking-wider text-[var(--text-secondary)] uppercase">
                    Relevant Coursework
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {education.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
