"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Database,
  FileJson,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { dqReport } from "@/data/metrics";
import { getProject } from "@/data/projects";
import { cn } from "@/lib/utils";

interface RawPayment {
  payment_id: number | null;
  order_id: number | null;
  payment_method: string;
  payment_status: string;
  payment_amount: number | null;
  payment_timestamp: string;
}

const SAMPLE_RECORDS: RawPayment[] = [
  { payment_id: 1001, order_id: 501, payment_method: " upi ", payment_status: "success", payment_amount: 1250.5, payment_timestamp: "2026-11-28T10:15:00Z" },
  { payment_id: 1002, order_id: 502, payment_method: "Credit Card", payment_status: "SUCCESS", payment_amount: 2499.0, payment_timestamp: "2026-11-28T10:18:22Z" },
  { payment_id: 1002, order_id: 502, payment_method: "Credit Card", payment_status: "SUCCESS", payment_amount: 2499.0, payment_timestamp: "2026-11-28T10:18:22Z" }, // duplicate
  { payment_id: 1003, order_id: 503, payment_method: "debit card", payment_status: "failed", payment_amount: null, payment_timestamp: "2026-11-28T10:21:05Z" }, // null amount
  { payment_id: 1004, order_id: 504, payment_method: "UPI", payment_status: "pending", payment_amount: 640.0, payment_timestamp: "2026-11-28T10:24:11Z" },
  { payment_id: null, order_id: 505, payment_method: "Net Banking", payment_status: "success", payment_amount: 3100.0, payment_timestamp: "2026-11-28T10:29:40Z" }, // null pk
  { payment_id: 1006, order_id: 506, payment_method: " wallet", payment_status: "SUCCESS", payment_amount: 420.75, payment_timestamp: "2026-11-28T10:33:12Z" },
  { payment_id: 1007, order_id: 507, payment_method: "UPI", payment_status: "SUCCESS", payment_amount: 890.0, payment_timestamp: "2026-11-28T10:36:50Z" },
];

type StageId = "source" | "ingestion" | "bronze" | "validation" | "silver" | "gold" | "analytics";

interface StageMeta {
  id: StageId;
  title: string;
  short: string;
  count: number;
  description: string;
}

const STAGES: StageMeta[] = [
  { id: "source", title: "Data Source", short: "Source", count: 8, description: "8 raw payment JSON records generated (includes 1 duplicate & 2 null-field rows)." },
  { id: "ingestion", title: "Data Ingestion", short: "Kafka", count: 8, description: "Events serialized to UTF-8 JSON and published to Kafka topic `payments`." },
  { id: "bronze", title: "Bronze Layer", short: "Bronze", count: 8, description: "Spark Structured Streaming parses JSON via StructType and appends raw records." },
  { id: "validation", title: "Data Validation", short: "DQ Gate", count: 5, description: "Schema, null-value & duplicate checks quarantine 3 invalid rows and pass 5." },
  { id: "silver", title: "Silver Layer", short: "Silver", count: 5, description: "Trimmed/uppercased `payment_method` & `payment_status`, parsed timestamps." },
  { id: "gold", title: "Gold Layer", short: "Gold", count: 4, description: "Grouped by `payment_method` and `payment_status` with count & sum(amount)." },
  { id: "analytics", title: "Analytics Dashboard", short: "Analytics", count: 4, description: "Business-ready payment summary ready for FastAPI & React charts." },
];

export function PipelinePlayground() {
  const [mode, setMode] = useState<"simulation" | "actual">("simulation");
  const [activeStage, setActiveStage] = useState<StageId>("source");
  const [reachedIndex, setReachedIndex] = useState<number>(0);
  const [status, setStatus] = useState<"idle" | "running" | "completed">("idle");
  const [logs, setLogs] = useState<string[]>([
    "[READY] Local browser simulation initialized with 8 sample payment events.",
  ]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const realProject = getProject("ecommerce-data-engineering-platform");

  const validationResults = useMemo(() => {
    const seen = new Set<number>();
    const valid: RawPayment[] = [];
    const quarantined: { record: RawPayment; reason: string }[] = [];

    for (const r of SAMPLE_RECORDS) {
      if (r.payment_id === null || r.order_id === null || r.payment_amount === null) {
        quarantined.push({
          record: r,
          reason: r.payment_id === null ? "Null primary key (payment_id)" : "Null required field (payment_amount)",
        });
      } else if (seen.has(r.payment_id)) {
        quarantined.push({ record: r, reason: `Duplicate payment_id (${r.payment_id})` });
      } else {
        seen.add(r.payment_id);
        valid.push(r);
      }
    }

    const silver = valid.map((r) => ({
      ...r,
      payment_method: r.payment_method.trim().toUpperCase(),
      payment_status: r.payment_status.trim().toUpperCase(),
    }));

    const goldMap = new Map<string, { payment_method: string; payment_status: string; total_payments: number; total_amount: number }>();
    for (const r of silver) {
      const key = `${r.payment_method}|${r.payment_status}`;
      const existing = goldMap.get(key) ?? {
        payment_method: r.payment_method,
        payment_status: r.payment_status,
        total_payments: 0,
        total_amount: 0,
      };
      existing.total_payments += 1;
      existing.total_amount = Math.round((existing.total_amount + (r.payment_amount ?? 0)) * 100) / 100;
      goldMap.set(key, existing);
    }

    return { valid, quarantined, silver, gold: Array.from(goldMap.values()) };
  }, []);

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearTimer(), []);

  const runSimulation = () => {
    clearTimer();
    setStatus("running");
    setReachedIndex(0);
    setActiveStage(STAGES[0].id);
    setLogs([`[${new Date().toLocaleTimeString()}] Starting simulated pipeline run (8 sample records)…`]);

    let step = 0;
    timerRef.current = setInterval(() => {
      step += 1;
      if (step >= STAGES.length) {
        clearTimer();
        setStatus("completed");
        setLogs((prev) => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] Pipeline completed: 5 Silver rows → 4 Gold summary groups (3 quarantined).`,
        ]);
        return;
      }
      const st = STAGES[step];
      setReachedIndex(step);
      setActiveStage(st.id);
      setLogs((prev) => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] ${st.title}: ${st.count} records — ${st.description}`,
      ]);
    }, 850);
  };

  const resetSimulation = () => {
    clearTimer();
    setStatus("idle");
    setReachedIndex(0);
    setActiveStage("source");
    setLogs(["[READY] Reset complete. Click Run Simulation to replay locally in your browser."]);
  };

  const currentMeta = STAGES.find((s) => s.id === activeStage) ?? STAGES[0];

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-xl border border-line bg-bg-2 p-1" role="tablist" aria-label="Pipeline mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === "simulation"}
            onClick={() => setMode("simulation")}
            className={cn(
              "rounded-lg px-4 py-2 text-xs font-medium transition",
              mode === "simulation" ? "bg-accent text-[#04121c]" : "text-muted hover:text-fg"
            )}
          >
            A. Interactive Simulation (Browser)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "actual"}
            onClick={() => setMode("actual")}
            className={cn(
              "rounded-lg px-4 py-2 text-xs font-medium transition",
              mode === "actual" ? "bg-accent text-[#04121c]" : "text-muted hover:text-fg"
            )}
          >
            B. Actual Project (Verified Repo)
          </button>
        </div>

        {mode === "simulation" && (
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "rounded-full border px-3 py-1 font-mono text-xs",
                status === "running"
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : status === "completed"
                    ? "border-success/40 bg-success/10 text-success"
                    : "border-line bg-bg-2 text-muted"
              )}
            >
              Status: {status}
            </span>
            <button type="button" onClick={runSimulation} className="btn-accent !py-2 text-xs">
              <Play size={14} /> {status === "completed" ? "Replay" : "Run simulation"}
            </button>
            <button type="button" onClick={resetSimulation} className="btn-ghost !py-2 text-xs">
              <RotateCcw size={14} /> Reset
            </button>
          </div>
        )}
      </div>

      {mode === "simulation" ? (
        <div className="space-y-6">
          <p className="rounded-xl border border-accent/25 bg-accent/5 px-4 py-2.5 text-xs text-muted">
            <strong className="text-fg">Local Simulation Notice:</strong> This interactive demo runs locally in your
            browser using 8 sample payment records to illustrate Medallion transformations, null checks, and duplicate
            detection. It is not connected to a live production cluster.
          </p>

          {/* Animated Pipeline Stage Bar */}
          <div className="card overflow-x-auto p-5">
            <div className="flex min-w-[700px] items-center justify-between gap-2">
              {STAGES.map((st, idx) => {
                const isSelected = activeStage === st.id;
                const isReached = idx <= reachedIndex;
                const isMoving = status === "running" && idx === reachedIndex;
                return (
                  <div key={st.id} className="flex flex-1 items-center">
                    <button
                      type="button"
                      onClick={() => setActiveStage(st.id)}
                      className={cn(
                        "w-full rounded-xl border p-3 text-left transition",
                        isSelected
                          ? "border-accent bg-accent/15 ring-1 ring-accent"
                          : isReached
                            ? "border-success/40 bg-success/5 hover:border-line-strong"
                            : "border-line bg-bg-2/70 hover:border-line-strong"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-muted">0{idx + 1}</span>
                        <span
                          className={cn(
                            "rounded-md px-1.5 py-0.5 font-mono text-[10px]",
                            isReached ? "bg-success/15 text-success" : "bg-bg-3 text-muted"
                          )}
                        >
                          {st.count} rows
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-semibold text-fg">{st.short}</p>
                    </button>
                    {idx < STAGES.length - 1 && (
                      <div className="relative mx-1.5 h-0.5 w-6 shrink-0 bg-line-strong">
                        {isMoving && (
                          <span className="absolute -top-1 left-0 h-2.5 w-2.5 animate-ping rounded-full bg-accent" />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stage Inspector + Before/After */}
          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <div className="card p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <div>
                  <span className="font-mono text-xs text-accent">Stage Inspector</span>
                  <h3 className="text-lg font-semibold text-fg">{currentMeta.title}</h3>
                </div>
                <span className="chip font-mono">{currentMeta.count} records</span>
              </div>
              <p className="mt-3 text-sm text-muted">{currentMeta.description}</p>

              {(activeStage === "source" || activeStage === "ingestion" || activeStage === "bronze") && (
                <div className="mt-4">
                  <p className="mb-2 flex items-center gap-1.5 font-mono text-xs text-muted">
                    <FileJson size={13} /> Sample raw JSON records
                  </p>
                  <pre className="code-block max-h-72 overflow-auto rounded-xl border border-line bg-bg-2 p-3 text-xs text-fg/90">
                    {JSON.stringify(SAMPLE_RECORDS, null, 2)}
                  </pre>
                </div>
              )}

              {activeStage === "validation" && (
                <div className="mt-4 space-y-4">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-success/30 bg-success/10 p-3">
                      <p className="font-mono text-[11px] text-success">Schema check</p>
                      <p className="mt-1 text-sm font-semibold text-fg">Passed (6 cols)</p>
                    </div>
                    <div className="rounded-xl border border-warn/30 bg-warn/10 p-3">
                      <p className="font-mono text-[11px] text-warn">Null-value check</p>
                      <p className="mt-1 text-sm font-semibold text-fg">2 rows quarantined</p>
                    </div>
                    <div className="rounded-xl border border-danger/30 bg-danger/10 p-3">
                      <p className="font-mono text-[11px] text-danger">Duplicate PK check</p>
                      <p className="mt-1 text-sm font-semibold text-fg">1 duplicate removed</p>
                    </div>
                  </div>
                  <div>
                    <p className="mb-2 font-mono text-xs text-danger">Quarantined records</p>
                    <div className="space-y-2">
                      {validationResults.quarantined.map((q, i) => (
                        <div
                          key={i}
                          className="flex items-start justify-between gap-3 rounded-xl border border-danger/30 bg-danger/5 p-3 text-xs"
                        >
                          <span className="font-mono text-fg/90">
                            payment_id: {String(q.record.payment_id)} · amount: {String(q.record.payment_amount)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-danger">
                            <AlertCircle size={12} /> {q.reason}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeStage === "silver" && (
                <div className="mt-4">
                  <p className="mb-2 flex items-center gap-1.5 font-mono text-xs text-success">
                    <CheckCircle2 size={13} /> Before → After standardization (5 clean rows)
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-mono text-xs">
                      <thead>
                        <tr className="border-b border-line text-muted">
                          <th className="py-2 pr-3">ID</th>
                          <th className="py-2 pr-3">Method (cleaned)</th>
                          <th className="py-2 pr-3">Status</th>
                          <th className="py-2">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {validationResults.silver.map((r) => (
                          <tr key={r.payment_id}>
                            <td className="py-2 pr-3 text-fg">{r.payment_id}</td>
                            <td className="py-2 pr-3 text-accent">{r.payment_method}</td>
                            <td className="py-2 pr-3 text-success">{r.payment_status}</td>
                            <td className="py-2 text-fg">{r.payment_amount}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {(activeStage === "gold" || activeStage === "analytics") && (
                <div className="mt-4">
                  <p className="mb-2 flex items-center gap-1.5 font-mono text-xs text-gold">
                    <Database size={13} /> Gold payment summary (4 aggregated groups)
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-mono text-xs">
                      <thead>
                        <tr className="border-b border-line text-muted">
                          <th className="py-2 pr-3">Method</th>
                          <th className="py-2 pr-3">Status</th>
                          <th className="py-2 pr-3">Payments</th>
                          <th className="py-2">Total Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {validationResults.gold.map((g) => (
                          <tr key={`${g.payment_method}-${g.payment_status}`}>
                            <td className="py-2 pr-3 text-fg">{g.payment_method}</td>
                            <td className="py-2 pr-3 text-accent">{g.payment_status}</td>
                            <td className="py-2 pr-3 text-fg">{g.total_payments}</td>
                            <td className="py-2 text-success">{g.total_amount.toFixed(2)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Execution Logs */}
            <div className="card flex flex-col p-5 sm:p-6">
              <div className="mb-3 flex items-center gap-2 border-b border-line pb-3">
                <Terminal size={15} className="text-accent" />
                <h3 className="text-sm font-semibold text-fg">Pipeline execution logs</h3>
              </div>
              <div className="flex-1 space-y-2 overflow-y-auto rounded-xl border border-line bg-bg-2 p-3.5 font-mono text-xs text-muted max-h-80">
                {logs.map((line, i) => (
                  <p key={i} className={cn(i === logs.length - 1 && "text-fg")}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Mode B: Actual Project */
        <div className="space-y-6">
          <div className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-success">
                  <ShieldCheck size={14} /> Verified Implementation
                </span>
                <h3 className="mt-1 text-xl font-semibold text-fg">
                  tr285/ecommerce-data-platform
                </h3>
              </div>
              {realProject?.repo && (
                <a
                  href={realProject.repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-xs"
                >
                  View GitHub repository
                </a>
              )}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-line bg-bg-2 p-4">
                <p className="font-mono text-xs text-muted">Generated payments</p>
                <p className="mt-1 text-2xl font-semibold text-fg">10,000</p>
              </div>
              <div className="rounded-xl border border-line bg-bg-2 p-4">
                <p className="font-mono text-xs text-muted">Data Quality score</p>
                <p className="mt-1 text-2xl font-semibold text-success">
                  {dqReport.passedChecks} / {dqReport.totalChecks} passed
                </p>
              </div>
              <div className="rounded-xl border border-line bg-bg-2 p-4">
                <p className="font-mono text-xs text-muted">Unity Catalog</p>
                <p className="mt-1 text-lg font-semibold text-accent">bronze · silver · gold</p>
              </div>
            </div>
          </div>

          {realProject?.snippets && (
            <div className="grid gap-5 lg:grid-cols-2">
              {realProject.snippets.map((s) => (
                <CodeBlock
                  key={s.title}
                  code={s.code}
                  language={s.language}
                  caption={`${s.title} · ${s.source}`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
