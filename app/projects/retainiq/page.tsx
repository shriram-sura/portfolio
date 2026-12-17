import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { CaseStudyShell } from "@/components/case-study-shell";
import { Reveal } from "@/components/motion-primitives";
import { RetainIQPreview } from "@/components/visuals/retainiq-preview";
import {
  FLAGSHIP_PROJECTS,
  HAS_CONFIRMED_PRODUCTION_URL,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "RetainIQ — Customer Churn & Retention Case Study",
  description:
    "Case study of RetainIQ: telecom churn prediction with scikit-learn, FastAPI, Next.js, and SQLite achieving 90.11% recall and 0.8457 ROC-AUC on 1,409 held-out records.",
  ...(HAS_CONFIRMED_PRODUCTION_URL
    ? { alternates: { canonical: "/projects/retainiq" } }
    : {}),
  openGraph: {
    title: "RetainIQ — Customer Churn & Retention Case Study | Shriram Sura",
    description:
      "7,043 telecom records, 90.11% recall, 0.8457 ROC-AUC, linear risk explanations, and budget-constrained retention campaign planning.",
  },
};

const RETAINIQ_TOC = [
  { id: "analytics-preview", label: "01. Dashboard & Evaluation" },
  { id: "ml-pipeline", label: "02. ML Pipeline" },
  { id: "dataset-model", label: "03. Dataset & Selection" },
  { id: "architecture-limits", label: "04. Architecture & Limitations" },
];

const PIPELINE_STAGES = [
  {
    step: "01",
    title: "Stratified 80/20 Split",
    detail: "5,634 training / 1,409 held-out records (seed 42), zero leakage.",
  },
  {
    step: "02",
    title: "In-Fold Preprocessing",
    detail: "One-hot encoding + scaling fit strictly inside each CV fold.",
  },
  {
    step: "03",
    title: "Feature Engineering",
    detail: "Add-on count, average monthly spend & new-customer flag.",
  },
  {
    step: "04",
    title: "Logistic Regression @ 0.35",
    detail: "Selected over Gradient Boosting for 90.11% recall & interpretability.",
  },
  {
    step: "05",
    title: "Explanations & Planning",
    detail: "Linear risk weights + FastAPI/Next.js campaign budget simulator.",
  },
];

export default function RetainIQCaseStudyPage() {
  const project = FLAGSHIP_PROJECTS[1];

  return (
    <CaseStudyShell
      project={project}
      toc={RETAINIQ_TOC}
      nextProject={{
        title: "Smart Canteen",
        href: "/projects/smart-canteen",
        subtitle: "Intelligent Campus Food Ordering Platform",
      }}
    >
      {/* Interactive Preview + Actual Dashboard Screenshots */}
      <section
        id="analytics-preview"
        aria-labelledby="retainiq-preview-heading"
        className="space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="retainiq-preview-heading"
            className="font-display text-2xl font-bold text-[var(--text-primary)]"
          >
            Model Evaluation, Campaign Simulator &amp; Dashboard Screens
          </h2>
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            Switch tabs to view actual RetainIQ screens
          </span>
        </div>
        <RetainIQPreview />
      </section>

      {/* Sequential ML Pipeline */}
      <section id="ml-pipeline" className="space-y-4">
        <div>
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            ML Pipeline Architecture
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
            Training, Calibration &amp; Serving Flow
          </h2>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
          <div className="grid gap-3 md:grid-cols-5">
            {PIPELINE_STAGES.map((stage, idx) => (
              <Reveal
                key={stage.step}
                delay={idx * 0.06}
                className="flex items-stretch gap-2"
              >
                <div className="flex flex-1 flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5">
                  <div>
                    <span className="font-mono text-[11px] text-[var(--accent)]">
                      {stage.step}
                    </span>
                    <h3 className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)]">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {stage.detail}
                  </p>
                </div>
                {idx < PIPELINE_STAGES.length - 1 && (
                  <div className="hidden items-center text-[var(--text-secondary)] md:flex">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dataset Preparation & Model Selection */}
      <section id="dataset-model" className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            01 · Dataset Preparation
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Stratified evaluation without leakage
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Built on the IBM Telco Customer Churn dataset (7,043 records), RetainIQ applies a stratified 80/20 train/test split (5,634 training / 1,409 held-out test, seed 42) and five-fold stratified cross-validation inside the training partition. One-hot encoding and numerical scaling are fitted strictly within each fold.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Three engineered domain features augment raw attributes: total active add-on count, average monthly charges ratio, and a new-customer tenure indicator.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            02 · Model Selection
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Why Logistic Regression beat Gradient Boosting
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Although Gradient Boosting edged out Logistic Regression slightly on raw ROC-AUC (0.8464 vs. 0.8457), class-weighted Logistic Regression achieved higher held-out churner recall (90.11% vs. 87.43%) and provides direct linear coefficient transparency for customer-level risk explanations.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            <strong className="text-[var(--text-primary)]">Recall &amp; False-Positive Trade-off:</strong>{" "}
            Fixing the classification threshold at 0.35 prioritizes identifying customers at risk of churning (337 TP, only 37 FN) at the deliberate cost of 415 false positives (44.81% precision).
          </p>
        </div>
      </section>

      {/* Architecture & Business Relevance */}
      <section id="architecture-limits" className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            03 · Full-Stack Architecture
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            FastAPI + SQLite + Next.js analytics workbench
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
            <li>• FastAPI serves inference, feature contribution explanations, and campaign targeting endpoints.</li>
            <li>• SQLite (via SQLAlchemy) persists customer profiles, risk journeys, and retention offer states.</li>
            <li>• Next.js + TypeScript provides an executive risk overview, paginated directory, new-customer scoring form, and CSV campaign export.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            04 · Limitations &amp; Responsible Use
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Transparent caveats &amp; co-development credit
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
            <li>• Co-developed as an academic team project with Koushik Reddy.</li>
            <li>• Feature contributions reflect linear model associations, not causal churn proof.</li>
            <li>• Dashboard contract caps/discounts adjust displayed scores for operational illustration; held-out metrics refer to unadjusted classifier outputs.</li>
            <li>• Campaign ROI projections rely on simulated save-rate assumptions rather than controlled uplift trials.</li>
          </ul>
        </div>
      </section>
    </CaseStudyShell>
  );
}
