import React from "react";
import {
  BookOpen,
  Code2,
  Compass,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { Reveal, StaggerItem } from "@/components/motion-primitives";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";

const CATEGORY_ICONS: Record<
  SkillCategory["iconKey"],
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  cpu: Cpu,
  wrench: Wrench,
  book: BookOpen,
  compass: Compass,
};

export function SkillsSection() {
  const established = SKILL_CATEGORIES.filter((c) => c.mode === "established");
  const exploring = SKILL_CATEGORIES.filter((c) => c.mode === "exploring");

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[var(--border-subtle)] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
            <div>
              <span className="font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
                Capabilities
              </span>
              <h2
                id="skills-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
              >
                Technical Skills
              </h2>
            </div>
            <p className="font-mono text-xs text-[var(--text-secondary)]">
              Established stack separated from active exploration
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {established.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.iconKey];
            return (
              <StaggerItem key={category.title} index={idx}>
                <div className="theme-surface h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 transition-colors hover:border-[var(--border-strong)]">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden={true} />
                    <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                      {category.title}
                    </h3>
                  </div>
                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]/60"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}

          {exploring.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconKey];
            return (
              <StaggerItem
                key={category.title}
                index={established.length}
                className="sm:col-span-2 lg:col-span-2"
              >
                <div className="theme-surface h-full rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden={true} />
                      <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                      Active learning — not claimed as core proficiency
                    </span>
                  </div>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-[var(--accent)]/30 bg-[var(--bg-primary)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </div>
      </div>
    </section>
  );
}
