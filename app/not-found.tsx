import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[65dvh] max-w-4xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-8 sm:p-12">
        <div className="flex items-center gap-3">
          <BrandMark className="h-9 w-9" />
          <span className="font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
            Error 404
          </span>
        </div>

        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Page not found.
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
          The route you requested doesn&apos;t exist or may have moved. You can return to the main portfolio or jump straight to a case study below.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-ink)] transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
          >
            <span>All Projects</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/projects/yield"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
          >
            <span>Yield Case Study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
