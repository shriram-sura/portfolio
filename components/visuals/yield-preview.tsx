"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Monitor,
  RotateCcw,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import { AnimatedBar, EDITORIAL_EASE, Reveal } from "@/components/motion-primitives";

type RoutingMode = "optimize" | "fast" | "quality";

interface CandidateModel {
  id: string;
  name: string;
  predictedPass: number;
  estCostUsd: number;
  estLatencyMs: number;
}

const CANDIDATES: CandidateModel[] = [
  {
    id: "gpt-oss-20b",
    name: "GPT-OSS 20B",
    predictedPass: 0.64,
    estCostUsd: 0.000019,
    estLatencyMs: 2450,
  },
  {
    id: "gemma-2-9b-it",
    name: "Gemma 2 9B IT",
    predictedPass: 0.56,
    estCostUsd: 0.000014,
    estLatencyMs: 1980,
  },
  {
    id: "gpt-oss-120b",
    name: "GPT-OSS 120B",
    predictedPass: 0.74,
    estCostUsd: 0.000064,
    estLatencyMs: 3180,
  },
  {
    id: "qwen3-coder-next",
    name: "Qwen3 Coder Next",
    predictedPass: 0.71,
    estCostUsd: 0.000046,
    estLatencyMs: 2840,
  },
];

const YIELD_SCREENS = [
  {
    id: "routing-result",
    label: "Routing Result",
    src: "/projects/yield/routing-result.png",
    alt: "Actual Yield web workbench showing gpt-oss-20b selected over three other models with cost, pass rate, latency, and limit checks",
    caption:
      "Actual Yield workbench recommending gpt-oss-20b under Optimize mode with per-candidate pass rate, cost, and latency limits.",
  },
  {
    id: "workbench",
    label: "Prompt Studio",
    src: "/projects/yield/workbench.png",
    alt: "Actual Yield prompt studio with sample tasks, routing policy selector, and limits modal trigger",
    caption:
      "Yield Prompt Studio with Python task classification, deterministic local tools, and policy mode controls.",
  },
  {
    id: "benchmarks",
    label: "Benchmark Lab",
    src: "/projects/yield/benchmarks.png",
    alt: "Actual Yield Benchmark lab displaying 516 tasks, 69.8% pass rate, and 8.2% lower USD per success",
    caption:
      "Built-in Benchmark lab comparing historical xRouteBench replay results across routing strategies.",
  },
] as const;

const BENCHMARK_POLICIES = [
  {
    name: "Yield (4 candidates)",
    passes: 360,
    passRate: 69.8,
    usdPerSuccess: 0.0000865,
    highlight: true,
  },
  {
    name: "Fixed GPT-OSS 120B",
    passes: 346,
    passRate: 67.1,
    usdPerSuccess: 0.00009427,
    highlight: false,
  },
  {
    name: "Length Baseline",
    passes: 315,
    passRate: 61.0,
    usdPerSuccess: 0.00006291,
    highlight: false,
  },
  {
    name: "Fixed GPT-OSS 20B",
    passes: 312,
    passRate: 60.5,
    usdPerSuccess: 0.00003166,
    highlight: false,
  },
];

const DEFAULT_BUDGET_MICRO = 60;
const DEFAULT_MIN_PASS = 60;
const DEFAULT_MAX_LATENCY_MS = 4000;

interface YieldPreviewProps {
  compact?: boolean;
  defaultView?: "simulator" | "screens";
}

export function YieldPreview({
  compact = false,
  defaultView = "simulator",
}: YieldPreviewProps) {
  const prefersReduced = useReducedMotion();
  const [view, setView] = useState<"simulator" | "screens">(defaultView);
  const [screenId, setScreenId] =
    useState<(typeof YIELD_SCREENS)[number]["id"]>("routing-result");
  const [mode, setMode] = useState<RoutingMode>("optimize");
  const [budgetMicro, setBudgetMicro] = useState<number>(DEFAULT_BUDGET_MICRO);
  const [minPassPct, setMinPassPct] = useState<number>(DEFAULT_MIN_PASS);
  const [maxLatencyMs, setMaxLatencyMs] = useState<number>(DEFAULT_MAX_LATENCY_MS);
  const [currency, setCurrency] = useState<"USD" | "INR">("USD");

  const budgetUsd = budgetMicro / 1_000_000;

  const isModified =
    mode !== "optimize" ||
    budgetMicro !== DEFAULT_BUDGET_MICRO ||
    minPassPct !== DEFAULT_MIN_PASS ||
    maxLatencyMs !== DEFAULT_MAX_LATENCY_MS;

  const handleReset = () => {
    setMode("optimize");
    setBudgetMicro(DEFAULT_BUDGET_MICRO);
    setMinPassPct(DEFAULT_MIN_PASS);
    setMaxLatencyMs(DEFAULT_MAX_LATENCY_MS);
  };

  const evaluated = useMemo(() => {
    const scored = CANDIDATES.map((c) => {
      const withinBudget = c.estCostUsd <= budgetUsd;
      const meetsQuality = c.predictedPass * 100 >= minPassPct;
      const withinLatency = c.estLatencyMs <= maxLatencyMs;
      const eligible = withinBudget && meetsQuality && withinLatency;

      const optimizeUtility =
        c.estCostUsd +
        0.00002 * (c.estLatencyMs / 1000) +
        0.001 * (1 - c.predictedPass);

      return {
        ...c,
        withinBudget,
        meetsQuality,
        withinLatency,
        eligible,
        optimizeUtility,
      };
    });

    const eligibleList = scored.filter((c) => c.eligible);
    let winnerId: string | null = null;
    if (eligibleList.length > 0) {
      const sorted = [...eligibleList].sort((a, b) => {
        if (mode === "fast") return a.estLatencyMs - b.estLatencyMs;
        if (mode === "quality") return b.predictedPass - a.predictedPass;
        return a.optimizeUtility - b.optimizeUtility;
      });
      winnerId = sorted[0].id;
    }

    return { items: scored, winnerId };
  }, [budgetUsd, maxLatencyMs, minPassPct, mode]);

  const formatMoney = (usd: number) => {
    if (currency === "INR") {
      return `₹${(usd * 90).toFixed(4)}`;
    }
    return `$${usd.toFixed(6)}`;
  };

  const activeScreen =
    YIELD_SCREENS.find((s) => s.id === screenId) ?? YIELD_SCREENS[0];

  return (
    <div className="theme-surface rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-5">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
            Yield Workbench
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Yield preview mode"
            className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-0.5 text-xs"
          >
            <button
              type="button"
              onClick={() => setView("simulator")}
              aria-pressed={view === "simulator"}
              className={`cursor-pointer rounded-md px-2.5 py-1 transition-colors ${
                view === "simulator"
                  ? "bg-[var(--bg-elevated)] font-medium text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              Simulator
            </button>
            <button
              type="button"
              onClick={() => setView("screens")}
              aria-pressed={view === "screens"}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 transition-colors ${
                view === "screens"
                  ? "bg-[var(--bg-elevated)] font-medium text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Monitor className="h-3 w-3" aria-hidden="true" />
              <span>App Screens</span>
            </button>
          </div>

          {view === "simulator" && (
            <div
              role="group"
              aria-label="Display currency"
              className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-0.5 text-[11px]"
            >
              {(["USD", "INR"] as const).map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => setCurrency(unit)}
                  aria-pressed={currency === unit}
                  className={`cursor-pointer rounded px-2 py-1 font-mono transition-colors ${
                    currency === unit
                      ? "bg-[var(--accent)] font-semibold text-[var(--accent-ink)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {unit}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {view === "screens" ? (
        <div className="mt-4 space-y-3">
          <div
            role="tablist"
            aria-label="Yield application screenshots"
            className="flex flex-wrap gap-1.5"
          >
            {YIELD_SCREENS.map((shot) => {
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
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {activeScreen.caption}
          </p>
        </div>
      ) : (
        <>
          {/* Explanation & Mode Controls */}
          <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)]">
              <span className="text-[var(--accent)]">prompt:</span>{" "}
              &ldquo;Write a Python function to reverse a list.&rdquo;
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Routing policy mode"
                className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1"
              >
                {(
                  [
                    { id: "optimize", label: "Optimize" },
                    { id: "fast", label: "Fast" },
                    { id: "quality", label: "Quality" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    aria-pressed={mode === item.id}
                    className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      mode === item.id
                        ? "bg-[var(--bg-elevated)] text-[var(--text-primary)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleReset}
                disabled={!isModified}
                aria-label="Reset simulator controls"
                className="inline-flex min-h-9 cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Constraint Sliders */}
          <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
            <label className="flex flex-col gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[var(--text-secondary)]">Max Cost</span>
                <span className="font-mono font-medium text-[var(--text-primary)] tabular-nums">
                  {formatMoney(budgetUsd)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={80}
                step={5}
                value={budgetMicro}
                onChange={(e) => setBudgetMicro(Number(e.target.value))}
                aria-label="Maximum cost per request"
                className="h-2 w-full cursor-pointer accent-[var(--accent)]"
              />
            </label>

            <label className="flex flex-col gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[var(--text-secondary)]">Min Pass</span>
                <span className="font-mono font-medium text-[var(--text-primary)] tabular-nums">
                  {minPassPct}%
                </span>
              </div>
              <input
                type="range"
                min={45}
                max={80}
                step={5}
                value={minPassPct}
                onChange={(e) => setMinPassPct(Number(e.target.value))}
                aria-label="Minimum predicted pass rate"
                className="h-2 w-full cursor-pointer accent-[var(--accent)]"
              />
            </label>

            <label className="flex flex-col gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[var(--text-secondary)]">Max Wait</span>
                <span className="font-mono font-medium text-[var(--text-primary)] tabular-nums">
                  {(maxLatencyMs / 1000).toFixed(1)}s
                </span>
              </div>
              <input
                type="range"
                min={1500}
                max={5000}
                step={250}
                value={maxLatencyMs}
                onChange={(e) => setMaxLatencyMs(Number(e.target.value))}
                aria-label="Maximum predicted latency"
                className="h-2 w-full cursor-pointer accent-[var(--accent)]"
              />
            </label>
          </div>

          {/* Animated Routing Outcome Banner */}
          <div className="mt-3" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {evaluated.winnerId ? (
                <motion.div
                  key={`winner-${evaluated.winnerId}-${mode}`}
                  initial={prefersReduced ? false : { opacity: 0.7, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0.7, y: -4 }}
                  transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-3 py-2 text-xs"
                >
                  <div className="flex items-center gap-2 text-[var(--text-primary)]">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <span>
                      Selected:{" "}
                      <strong className="font-semibold">
                        {CANDIDATES.find((c) => c.id === evaluated.winnerId)?.name}
                      </strong>
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-primary)]/90">
                    {mode === "optimize"
                      ? "cost + wait + failure utility"
                      : mode === "fast"
                        ? "lowest est. latency"
                        : "highest pass rate"}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="abstained"
                  initial={prefersReduced ? false : { opacity: 0.7, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0.7, y: -4 }}
                  transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                  className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-[var(--text-primary)]"
                >
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>
                    <strong>Abstained:</strong> No candidate satisfies cost (&le;
                    {formatMoney(budgetUsd)}), pass (&ge;{minPassPct}%), and wait (&le;
                    {(maxLatencyMs / 1000).toFixed(1)}s) limits.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Candidate Cards */}
          <div
            className={`mt-3 grid gap-2 ${
              compact
                ? "grid-cols-1 sm:grid-cols-2"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            }`}
          >
            {evaluated.items.map((item) => {
              const isWinner = item.id === evaluated.winnerId;
              return (
                <div
                  key={item.id}
                  className={`min-w-0 rounded-lg border p-3 transition-all duration-200 ${
                    isWinner
                      ? "border-[var(--accent)] bg-[var(--bg-elevated)]"
                      : item.eligible
                        ? "border-[var(--border-subtle)] bg-[var(--bg-primary)]"
                        : "border-dashed border-[var(--border-subtle)] bg-[var(--bg-primary)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate text-xs font-semibold text-[var(--text-primary)]">
                      {item.name}
                    </span>
                    {isWinner ? (
                      <span className="shrink-0 rounded bg-[var(--accent)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-ink)]">
                        Route
                      </span>
                    ) : !item.eligible ? (
                      <span className="shrink-0 font-mono text-[10px] text-[var(--text-secondary)]">
                        Outside
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[11px] tabular-nums">
                    <div className="min-w-0">
                      <div className="text-[10px] text-[var(--text-secondary)]">Pass</div>
                      <div className="truncate text-[var(--text-primary)]">
                        {Math.round(item.predictedPass * 100)}%
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-[var(--text-secondary)]">Cost</div>
                      <div className="truncate text-[var(--text-primary)]">
                        {currency === "INR"
                          ? `₹${(item.estCostUsd * 90).toFixed(3)}`
                          : `$${(item.estCostUsd * 1000).toFixed(3)}m`}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] text-[var(--text-secondary)]">P50</div>
                      <div className="truncate text-[var(--text-primary)]">
                        {(item.estLatencyMs / 1000).toFixed(1)}s
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="mt-3 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
            Illustrative client simulation using synthetic candidate estimates (set Max Cost to $0 to preview abstention).
            {currency === "INR"
              ? " INR uses an illustrative 1 USD = ₹90 conversion rate, not a live FX quote."
              : ""}
          </p>
        </>
      )}
    </div>
  );
}

export function YieldArchitectureDiagram() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const stages = [
    {
      step: "01",
      title: "User Request",
      detail: "Prompt + cost, latency & pass-rate constraints",
      packetIn: "task_id, prompt, max_cost=$0.0005, max_latency=4000ms",
      packetOut: "validated RouteRequest + normalized budget",
    },
    {
      step: "02",
      title: "Task Classification",
      detail: "Deterministic tools vs. Python code vs. token allowance",
      packetIn: "normalized prompt + optional skill/tool hints",
      packetOut: "task_type='python_code', complexity=0.62, est_tokens=420",
    },
    {
      step: "03",
      title: "Quality & Cost Prediction",
      detail: "TF-IDF logistic pass model + Ridge cost/latency models",
      packetIn: "4 candidates (Gemma 2 9B, GPT-OSS 20B, Qwen3 Coder, 120B)",
      packetOut: "per-model p(pass), est_cost_micros, est_latency_ms",
    },
    {
      step: "04",
      title: "Constraint Evaluation",
      detail: "Filter candidates against hard spend, wait & pass floors",
      packetIn: "predicted tuples + user constraints + scoped budget",
      packetOut: "eligible=[gpt-oss-20b, gemma-2-9b], excluded=[120b:cost]",
    },
    {
      step: "05",
      title: "Selection or Abstention",
      detail: "Recommend optimal candidate or abstain safely",
      packetIn: "eligible candidate set (empty => abstain_safe)",
      packetOut: "route='gpt-oss-20b' + atomic spend reservation",
    },
  ];

  const activeStage = stages[activeIndex];

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
            Routing Pipeline Architecture
          </span>
          <span className="hidden rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] sm:inline-block">
            Interactive flow
          </span>
        </div>
        <button
          type="button"
          onClick={() => setActiveIndex((prev) => (prev + 1) % stages.length)}
          className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
        >
          <span>Step Stage ({activeIndex + 1}/{stages.length})</span>
          <ArrowRight className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
        </button>
      </div>

      {/* Desktop Pipeline with Animated SVG Data-Flow Connectors */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_20px_minmax(0,1fr)_20px_minmax(0,1fr)_20px_minmax(0,1fr)_20px_minmax(0,1fr)] lg:items-stretch lg:gap-2.5">
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <React.Fragment key={stage.step}>
              <Reveal delay={idx * 0.05} className="flex min-w-0">
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`flex w-full min-w-0 cursor-pointer flex-col justify-between rounded-lg border p-3.5 text-left transition-all duration-200 ${
                    isActive
                      ? "border-[var(--accent)] bg-[var(--bg-elevated)] shadow-sm"
                      : "border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[var(--accent)]">
                        {stage.step}
                      </span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      )}
                    </div>
                    <h3 className="mt-1 font-display text-sm font-semibold text-[var(--text-primary)]">
                      {stage.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {stage.detail}
                  </p>
                </button>
              </Reveal>

              {idx < stages.length - 1 && (
                <div
                  className="hidden items-center justify-center lg:flex"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 24 16"
                    className="h-4 w-5 overflow-visible"
                    fill="none"
                  >
                    <line
                      x1="0"
                      y1="8"
                      x2="20"
                      y2="8"
                      stroke="var(--accent)"
                      strokeOpacity={isActive || idx + 1 === activeIndex ? 0.95 : 0.45}
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                      className={prefersReduced ? "" : "flow-dash-animate"}
                    />
                    <path
                      d="M16 4L21 8L16 12"
                      stroke="var(--accent)"
                      strokeOpacity={isActive || idx + 1 === activeIndex ? 0.95 : 0.55}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Stage Trace Inspector */}
      <div
        aria-live="polite"
        className="mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="font-mono font-semibold text-[var(--accent)]">
            Stage {activeStage.step}: {activeStage.title}
          </span>
          <span className="font-mono text-[var(--text-secondary)]">
            Illustrative sample request packet
          </span>
        </div>
        <div className="mt-2 grid gap-2 font-mono text-[11px] sm:grid-cols-2">
          <div className="min-w-0 break-words rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5">
            <span className="text-[var(--text-secondary)]">in: </span>
            <span className="text-[var(--text-primary)]">{activeStage.packetIn}</span>
          </div>
          <div className="min-w-0 break-words rounded border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5">
            <span className="text-[var(--text-secondary)]">out: </span>
            <span className="text-[var(--text-primary)]">{activeStage.packetOut}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function YieldBenchmarkChart() {
  const maxPasses = 400;

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
            Historical xRouteBench Replay (516 Python Tasks)
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            500 MBPP + 16 HumanEval tasks · 24 abstentions used strong fallback in replay
          </p>
        </div>
        <span className="font-mono text-[11px] text-[var(--accent)]">
          8.24% lower est. USD / success vs. GPT-OSS 120B
        </span>
      </div>

      <div className="space-y-3">
        {BENCHMARK_POLICIES.map((row) => {
          const widthPct = Math.round((row.passes / maxPasses) * 100);
          return (
            <div key={row.name} className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span
                  className={
                    row.highlight
                      ? "font-semibold text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)]"
                  }
                >
                  {row.name}
                </span>
                <span className="font-mono text-[var(--text-secondary)] tabular-nums">
                  <strong className="text-[var(--text-primary)]">{row.passes}/516</strong>{" "}
                  ({row.passRate.toFixed(1)}%) · ${row.usdPerSuccess.toFixed(8)} / pass
                </span>
              </div>
              <AnimatedBar
                widthPercent={widthPct}
                highlight={row.highlight}
                label={`${row.name}: ${row.passes} out of 516 passes`}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-4 border-t border-[var(--border-subtle)] pt-3 text-xs">
        <a
          href="https://github.com/shriram-sura/yield/blob/main/docs/research.md"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[var(--accent)] hover:underline"
        >
          <span>Research &amp; Replay Protocol (docs/research.md)</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <a
          href="https://github.com/shriram-sura/yield#verification"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
        >
          <span>Reproducibility Steps (README)</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
