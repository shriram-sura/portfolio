import React from "react";
import Link from "next/link";
import { BrandMark } from "./brand-mark";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <BrandMark className="h-7 w-7" />
          <div className="text-xs text-[var(--text-secondary)]">
            <span className="font-medium text-[var(--text-primary)]">
              {PROFILE.name}
            </span>{" "}
            · {PROFILE.location}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--text-secondary)]">
          <Link href="/projects" className="transition-colors hover:text-[var(--text-primary)]">
            All Case Studies
          </Link>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-[var(--text-primary)]"
          >
            {PROFILE.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
