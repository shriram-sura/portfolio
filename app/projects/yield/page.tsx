import type { Metadata } from "next";
import { CaseStudyShell } from "@/components/case-study-shell";
import {
  YieldArchitectureDiagram,
  YieldBenchmarkChart,
  YieldPreview,
} from "@/components/visuals/yield-preview";
import {
  FLAGSHIP_PROJECTS,
  HAS_CONFIRMED_PRODUCTION_URL,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Yield — Cost-aware LLM Routing Case Study",
  description:
    "Case study of Yield: predictive LLM routing across four language models with calibrated success probabilities, atomic spend reservations, and offline xRouteBench evaluation.",
  ...(HAS_CONFIRMED_PRODUCTION_URL
    ? { alternates: { canonical: "/projects/yield" } }
    : {}),
  openGraph: {
    title: "Yield — Cost-aware LLM Routing Case Study | Shriram Sura",
    description:
      "360/516 tasks passed vs. 346/516 for fixed GPT-OSS 120B, 8.24% lower estimated cost per success in historical replay, and atomic microdollar spend accounting.",
  },
};

const YIELD_TOC = [
  { id: "workbench", label: "01. Workbench & Screens" },
  { id: "problem-solution", label: "02. Problem & Product" },
  { id: "architecture", label: "03. Architecture" },
  { id: "ml-routing", label: "04. ML & Routing Logic" },
  { id: "budget-safety", label: "05. Budget Ledger" },
  { id: "benchmarks", label: "06. Benchmarks" },
  { id: "testing-limits", label: "07. Testing & Limitations" },
];

export default function YieldCaseStudyPage() {
  const project = FLAGSHIP_PROJECTS[0];

  return (
    <CaseStudyShell
      project={project}
      toc={YIELD_TOC}
      nextProject={{
        title: "RetainIQ",
        href: "/projects/retainiq",
        subtitle: "Customer Churn Prediction & Retention Analytics",
      }}
    >
      {/* Interactive Preview + Actual Yield Screenshots */}
      <section
        id="workbench"
        aria-labelledby="yield-preview-heading"
        className="space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="yield-preview-heading"
            className="font-display text-2xl font-bold text-[var(--text-primary)]"
          >
            Interactive Routing Workbench &amp; Actual App Screens
          </h2>
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            Switch between Simulator &amp; App Screens
          </span>
        </div>
        <YieldPreview />
      </section>

      {/* Problem & Product Overview */}
      <section id="problem-solution" className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            01 · Problem Statement
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Why single-model defaults waste budget
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Language models span wide trade-offs in pass rate, token price, and latency. Routing every coding prompt to the largest frontier model inflates inference spend when smaller models solve straightforward functions reliably, while blindly picking the cheapest model degrades correctness on harder tasks.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            02 · Product Overview
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Calibrated recommendations + safe execution
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Yield pairs a Python predictive router with a React workbench and FastAPI ledger. Users inspect predicted pass probabilities, latency, and cost across four historical candidates (Gemma 2 9B IT, GPT-OSS 20B, GPT-OSS 120B, Qwen3 Coder Next), enforce hard limits, handle deterministic local tools without an LLM call, and optionally execute confirmed live completions under atomic spend holds.
          </p>
        </div>
      </section>

      {/* Architecture */}
      <section
        id="architecture"
        aria-labelledby="yield-arch-heading"
        className="space-y-4"
      >
        <div>
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            03 · System Architecture
          </span>
          <h2
            id="yield-arch-heading"
            className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]"
          >
            End-to-End Request &amp; Routing Pipeline
          </h2>
        </div>
        <YieldArchitectureDiagram />
      </section>

      {/* ML Approach & Routing Logic */}
      <section id="ml-routing" className="grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            04 · Machine Learning Approach
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Calibrated success, cost &amp; latency models
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Features:</strong> Binary term features weighted by inverse document frequency (terms in &ge;4 training prompts), log character count, and a Python function-signature indicator.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Splitting:</strong> 469 upstream training tasks deterministically hashed into 375 training and 94 calibration tasks, keeping all four model outcomes per prompt grouped.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Predictors:</strong> Per-candidate logistic regression for success probability adjusted via pooled logistic calibration on held-out logits (pooled ROC-AUC 0.735, Brier 0.207, 5-bin ECE 0.0166), plus log-scale Ridge regressions for cost and latency.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            05 · Routing Decision Logic
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            Constrained selection &amp; intelligent abstention
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            <li>
              <strong className="text-[var(--text-primary)]">Domain Guard:</strong> Checks Python marker, prompt length bounds, and at least two known vocabulary terms before scoring; deterministic tools (arithmetic, structured invoices, JSON formatting) bypass AI inference entirely.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Constraint Filter:</strong> Requires predicted pass rate &ge;45%, predicted duration &le;30s, and cost &le;$0.05 at defaults (user-configurable in USD or illustrative INR).
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Objective &amp; Abstention:</strong> Optimize mode minimizes estimated dollars + $0.00002/s wait + $0.001 &times; failure probability; Fast and Quality modes sort by latency or pass rate. If no candidate clears all constraints, Yield abstains.
            </li>
          </ul>
        </div>
      </section>

      {/* Budget Safety Mechanisms */}
      <section
        id="budget-safety"
        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6 sm:p-8"
      >
        <span className="font-mono text-xs text-[var(--accent)] uppercase">
          06 · Budget Safety &amp; Ledger Engineering
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)]">
          Atomic spend reservations, idempotency &amp; scoped keys
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Microdollar Integer Ledger",
              detail:
                "Converts USD bounds to integer microdollars via Decimal ROUND_CEILING so floating-point drift cannot bypass daily limits.",
            },
            {
              title: "BEGIN IMMEDIATE Holds",
              detail:
                "Reserves a pessimistic hold in SQLite before any outbound provider call, then reconciles actual usage as settled or unknown.",
            },
            {
              title: "Idempotency Keys",
              detail:
                "Enforces PRIMARY KEY(owner, request_id, event) on the ledger table, returning HTTP 409 Conflict on duplicate submissions.",
            },
            {
              title: "Scoped API Keys",
              detail:
                "Stores key prefix and cryptographic digest rather than plaintext secrets, enforcing daily limits across sessions (HTTP 402 when exhausted).",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4"
            >
              <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Benchmark Comparison */}
      <section
        id="benchmarks"
        aria-labelledby="yield-bench-heading"
        className="space-y-4"
      >
        <div>
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            07 · Benchmark Comparison
          </span>
          <h2
            id="yield-bench-heading"
            className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]"
          >
            Reproducible xRouteBench Offline Replay &amp; API Load Run
          </h2>
        </div>

        <YieldBenchmarkChart />

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5 text-sm leading-relaxed text-[var(--text-secondary)]">
          <p>
            <strong className="text-[var(--text-primary)]">Benchmark Qualification:</strong>{" "}
            On the 516-task xRouteBench Python test subset (500 MBPP + 16 HumanEval), Yield achieved{" "}
            <span className="font-mono text-[var(--text-primary)]">360/516</span> passes versus{" "}
            <span className="font-mono text-[var(--text-primary)]">346/516</span> for fixed GPT-OSS 120B, with{" "}
            <span className="font-mono text-[var(--text-primary)]">8.24%</span> lower estimated cost per successful task (95% paired bootstrap interval: 1.78% to 14.79%). The replay policy fell back to the strong model on 24 abstentions; interactive routing leaves abstention decisions to the user. Separately, a restricted two-model comparison against RouteLLM BERT was statistically inconclusive (intervals crossed zero).
          </p>
          <p className="mt-3">
            <strong className="text-[var(--text-primary)]">Local API Latency Benchmark:</strong>{" "}
            A loopback run of <code className="font-mono text-xs">python -m scripts.load</code> measured{" "}
            <span className="font-mono text-[var(--text-primary)]">151.7 req/s</span>,{" "}
            <span className="font-mono text-[var(--text-primary)]">50.4 ms</span> median, and{" "}
            <span className="font-mono text-[var(--text-primary)]">66.9 ms</span> p95 across 240 authenticated recommendation requests (8 concurrent clients, 1 Uvicorn worker, SQLite access included, provider execution excluded).
          </p>
        </div>
      </section>

      {/* Testing, Limitations & Future Improvements */}
      <section id="testing-limits" className="space-y-8">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
          <span className="font-mono text-xs text-[var(--accent)] uppercase">
            08 · Testing &amp; Continuous Integration
          </span>
          <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
            29 automated tests + JS/Python policy parity
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            GitHub Actions runs Node policy tests (<code className="font-mono text-xs">policy.test.mjs</code>), Python pytest suites covering gateway validation, microdollar billing holds, evaluation reproduction, and optimizer behavior (29 automated tests total), production Vite builds, and a Playwright Chromium end-to-end check against temporary SQLite databases.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
            <span className="font-mono text-xs text-[var(--accent)] uppercase">
              09 · Known Limitations
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
              Scope boundaries &amp; unmeasured areas
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>• Calibrated predictions are scoped to short Python tasks matching training vocabulary.</li>
              <li>• Benchmark savings rely on historical replay outcomes and published token rates, not live provider traffic.</li>
              <li>• Two-model comparison vs. RouteLLM BERT showed intervals spanning zero and cannot establish superiority on pairs.</li>
              <li>• Router overhead and live billing variability are excluded from offline replay figures.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-6">
            <span className="font-mono text-xs text-[var(--accent)] uppercase">
              10 · Future Improvements
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
              Next engineering iterations
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>• Expand calibrated routing beyond Python into multi-language code and reasoning domains.</li>
              <li>• Add online bandit feedback loops with strict out-of-distribution drift detection.</li>
              <li>• Support multi-worker Postgres ledger backends for distributed deployment beyond single-node SQLite.</li>
            </ul>
          </div>
        </div>
      </section>
    </CaseStudyShell>
  );
}
