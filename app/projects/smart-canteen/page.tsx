import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import { SmartCanteenGallery } from "@/components/visuals/smart-canteen-gallery";
import {
  FLAGSHIP_PROJECTS,
  HAS_CONFIRMED_PRODUCTION_URL,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Smart Canteen — Campus Food Ordering Case Study",
  description:
    "Case study of Smart Canteen: full-stack campus food ordering platform with Node.js, Express, MongoDB, JWT auth, Kitchen Studio, and 19 automated unit tests.",
  ...(HAS_CONFIRMED_PRODUCTION_URL
    ? { alternates: { canonical: "/projects/smart-canteen" } }
    : {}),
  openGraph: {
    title: "Smart Canteen — Campus Food Ordering Case Study | Shriram Sura",
    description:
      "44-item campus menu, JWT role-based Kitchen Studio, server-authoritative paise pricing, and 19 automated unit tests.",
  },
};

const CANTEEN_TOC = [
  { id: "screens", label: "01. Application Screens" },
  { id: "experience-api", label: "02. Experience & APIs" },
  { id: "security-concierge", label: "03. Pricing, Security & AI Concierge" },
];

export default function SmartCanteenCaseStudyPage() {
  const project = FLAGSHIP_PROJECTS[2];

  return (
    <CaseStudyShell
      project={project}
      toc={CANTEEN_TOC}
      nextProject={{
        title: "Yield",
        href: "/projects/yield",
        subtitle: "Cost-aware LLM Routing & Optimization",
      }}
    >
      {/* Real Repository Screenshot Gallery */}
      <section
        id="screens"
        aria-labelledby="canteen-gallery-heading"
        className="space-y-4"
      >
        <h2
          id="canteen-gallery-heading"
          className="font-display text-2xl font-bold text-[var(--text-primary)]"
        >
          Application Screens (Actual Repository Build)
        </h2>
        <SmartCanteenGallery />
      </section>

      {/* Customer Experience & Backend APIs */}
      <section id="experience-api" className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            01 · Customer Experience
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Fast menu discovery to live order tracking
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Students browse a 44-item sample catalogue with instant category filtering (Vegetarian, Non-veg, Quick bites, Drinks), price ceiling chips, search, saved favourites, and both light and dark themes. During checkout, cart quantities refresh against live inventory and poll order status every five seconds.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            02 · Backend APIs &amp; Role Control
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Express, MongoDB &amp; JWT Kitchen Studio
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Node.js and Express expose modular routes for authentication, menu catalogue management, order placement, and staff workflows backed by MongoDB. JWT middleware enforces role separation so only authenticated staff accounts can access Kitchen Studio to transition order statuses or toggle dish availability.
          </p>
        </div>
      </section>

      {/* Security, Pricing & Assistant */}
      <section id="security-concierge" className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            03 · Pricing Integrity &amp; Security
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Server-side calculation &amp; rate limiting
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
            <li>• Order totals are recomputed server-side from authoritative MongoDB item prices using integer paise rounding—client-submitted prices are never trusted.</li>
            <li>• Route-level rate limiting and inventory availability checks protect checkout against stale or tampered quantities.</li>
            <li>• 19 automated unit tests + GitHub Actions CI validate pricing math, inventory gating, distinct food artwork mapping, assistant matching, and rate limits.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            04 · Inventory-Aware Concierge &amp; Scope
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Deterministic grounding + optional Ollama
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
            <li>• The menu assistant matches budget, dish preferences, and prep time deterministically against live catalogue inventory without requiring an external AI key.</li>
            <li>• When a local Ollama model is configured, optional commentary augments structured menu cards without ever receiving private account or order data.</li>
            <li>• Scope note: Checkout records simulated pickup payment preferences only (no online payment gateway), and illustrative 5% GST is for display.</li>
          </ul>
        </div>
      </section>
    </CaseStudyShell>
  );
}
