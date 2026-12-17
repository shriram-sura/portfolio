"use client";

import React, { useState } from "react";
import Image from "next/image";
import { BarChart3, Monitor, RotateCcw, Users } from "lucide-react";

const MODEL_METRICS = [
  {
    name: "Logistic Regression (Selected)",
    rocAuc: "0.8457",
    recall: "90.11%",
    precision: "44.81%",
    accuracy: "67.92%",
    f1: "0.5986",
    selected: true,
  },
  {
    name: "Gradient Boosting",
    rocAuc: "0.8464",
    recall: "87.43%",
    precision: "44.92%",
    accuracy: "68.20%",
    f1: "0.5935",
    selected: false,
  },
];

const CONFUSION = {
  tn: 620,
  fp: 415,
  fn: 37,
  tp: 337,
};

const RISK_DRIVERS = [
  { label: "Month-to-month contract", weight: "+0.82" },
  { label: "Fiber optic internet tier", weight: "+0.54" },
  { label: "Short tenure (< 12 months)", weight: "+0.49" },
];

const RETAINIQ_SCREENS = [
  {
    id: "dashboard",
    label: "Overview",
    src: "/projects/retainiq/dashboard.png",
    alt: "Actual RetainIQ dashboard overview showing 7,043 customer accounts, $2.85M annual revenue at risk, and 4 retention segments",
    caption:
      "Actual RetainIQ dashboard summarizing 7,043 telecom accounts across four retention priority groups.",
  },
  {
    id: "model",
    label: "Model Analytics",
    src: "/projects/retainiq/model-analytics.png",
    alt: "Actual RetainIQ Why They Leave page displaying 0.8457 ROC-AUC, 90.1% recall, 44.8% precision, and 5-fold CV comparison",
    caption:
      "5-fold stratified cross-validation and held-out comparison between Logistic Regression and Gradient Boosting.",
  },
  {
    id: "campaign",
    label: "Campaign Planner",
    src: "/projects/retainiq/campaign-planner.png",
    alt: "Actual RetainIQ Campaign Planner with budget sliders, cost per contacted customer, and ROI breakdown",
    caption:
      "Campaign Planner simulating retention outreach spend, break-even save rate, and targeting priority.",
  },
] as const;

interface RetainIQPreviewProps {
  defaultTab?: "evaluation" | "campaign" | "screens";
}

export function RetainIQPreview({
  defaultTab = "evaluation",
}: RetainIQPreviewProps) {
  const [tab, setTab] = useState<"evaluation" | "campaign" | "screens">(defaultTab);
  const [screenId, setScreenId] =
    useState<(typeof RETAINIQ_SCREENS)[number]["id"]>("dashboard");
  const [budget, setBudget] = useState<number>(2500);
  const [costPerContact, setCostPerContact] = useState<number>(50);

  const maxTargeted = Math.floor(budget / costPerContact);
  const activeScreen =
    RETAINIQ_SCREENS.find((s) => s.id === screenId) ?? RETAINIQ_SCREENS[0];

  return (
    <div className="theme-surface rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
            RetainIQ Analytics
          </span>
        </div>

        <div
          role="group"
          aria-label="RetainIQ preview view"
          className="inline-flex flex-wrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-0.5 text-xs"
        >
          <button
            type="button"
            onClick={() => setTab("evaluation")}
            aria-pressed={tab === "evaluation"}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
              tab === "evaluation"
                ? "bg-[var(--bg-elevated)] font-medium text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Held-out Eval
          </button>
          <button
            type="button"
            onClick={() => setTab("campaign")}
            aria-pressed={tab === "campaign"}
            className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
              tab === "campaign"
                ? "bg-[var(--bg-elevated)] font-medium text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            Campaign Planner
          </button>
          <button
            type="button"
            onClick={() => setTab("screens")}
            aria-pressed={tab === "screens"}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 transition-colors ${
              tab === "screens"
                ? "bg-[var(--bg-elevated)] font-medium text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            <Monitor className="h-3 w-3" aria-hidden="true" />
            <span>Screens</span>
          </button>
        </div>
      </div>

      {tab === "screens" ? (
        <div className="mt-4 space-y-3">
          <div
            role="tablist"
            aria-label="RetainIQ dashboard screenshots"
            className="flex flex-wrap gap-1.5"
          >
            {RETAINIQ_SCREENS.map((shot) => {
              const active = shot.id === activeScreen.id;
              return (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setScreenId(shot.id)}
                  className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {shot.label}
                </button>
              );
            })}
          </div>
          <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={activeScreen.src}
                alt={activeScreen.alt}
                fill
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {activeScreen.caption}
          </p>
        </div>
      ) : tab === "evaluation" ? (
        <div className="mt-4 space-y-4">
          <div className="grid gap-3 md:grid-cols-2">
            {MODEL_METRICS.map((model) => (
              <div
                key={model.name}
                className={`rounded-lg border p-3.5 ${
                  model.selected
                    ? "border-[var(--accent)]/60 bg-[var(--bg-elevated)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-primary)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--text-primary)]">
                    {model.name}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--accent)]">
                    @ 0.35
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-xs tabular-nums">
                  <div>
                    <div className="text-[10px] text-[var(--text-secondary)]">Recall</div>
                    <div className="font-semibold text-[var(--text-primary)]">
                      {model.recall}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--text-secondary)]">ROC-AUC</div>
                    <div className="font-semibold text-[var(--text-primary)]">
                      {model.rocAuc}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--text-secondary)]">Precision</div>
                    <div className="text-[var(--text-primary)]">{model.precision}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Plain-English metric explanations */}
          <div className="grid gap-2 text-[11px] text-[var(--text-secondary)] sm:grid-cols-3">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
              <strong className="text-[var(--text-primary)]">Recall (90.11%)</strong>: Share of actual churners caught before leaving.
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
              <strong className="text-[var(--text-primary)]">Precision (44.81%)</strong>: Share of flagged accounts that truly churned.
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5">
              <strong className="text-[var(--text-primary)]">ROC-AUC (0.8457)</strong>: Ranking separation across all cutoffs.
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--text-primary)]">
                Verified Held-out Confusion Matrix (1,409 records)
              </span>
              <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                Threshold 0.35
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs tabular-nums sm:grid-cols-4">
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2">
                <div className="text-[10px] text-[var(--text-secondary)]">True Neg</div>
                <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                  {CONFUSION.tn}
                </div>
              </div>
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2">
                <div className="text-[10px] text-[var(--text-secondary)]">False Pos</div>
                <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                  {CONFUSION.fp}
                </div>
              </div>
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2">
                <div className="text-[10px] text-[var(--text-secondary)]">False Neg</div>
                <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                  {CONFUSION.fn}
                </div>
              </div>
              <div className="rounded border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-2">
                <div className="text-[10px] text-[var(--accent)]">True Pos</div>
                <div className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                  {CONFUSION.tp}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-[var(--accent)] uppercase">
              Illustrative Campaign Output (Simulation)
            </span>
            <button
              type="button"
              onClick={() => {
                setBudget(2500);
                setCostPerContact(50);
              }}
              disabled={budget === 2500 && costPerContact === 50}
              className="inline-flex cursor-pointer items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-1 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-45"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">Campaign Budget</span>
                <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                  ${budget.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={10000}
                step={250}
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                aria-label="Retention campaign budget"
                className="mt-2 h-2 w-full cursor-pointer accent-[var(--accent)]"
              />
            </label>

            <label className="block rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">Cost / Contact</span>
                <span className="font-mono font-semibold text-[var(--text-primary)] tabular-nums">
                  ${costPerContact}
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={10}
                value={costPerContact}
                onChange={(e) => setCostPerContact(Number(e.target.value))}
                aria-label="Cost per contacted customer"
                className="mt-2 h-2 w-full cursor-pointer accent-[var(--accent)]"
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5">
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <Users className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Targetable At-Risk Accounts</span>
              </div>
              <div className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)] tabular-nums">
                {maxTargeted}
              </div>
              <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                Illustrative count (${budget.toLocaleString()} ÷ ${costPerContact}/contact)
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5">
              <div className="text-xs text-[var(--text-secondary)]">
                Top Linear Churn Drivers (Indicative)
              </div>
              <ul className="mt-2 space-y-1 text-[11px]">
                {RISK_DRIVERS.map((driver) => (
                  <li
                    key={driver.label}
                    className="flex items-center justify-between gap-2 text-[var(--text-primary)]"
                  >
                    <span className="truncate">{driver.label}</span>
                    <span className="font-mono text-[var(--accent)]">{driver.weight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <p className="mt-3 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
        Verified on 7,043 IBM Telco records (1,409 held-out). Lowering the decision cutoff to 0.35 catches 90.11% of churners at the cost of 415 false positives.
      </p>
    </div>
  );
}
