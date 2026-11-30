/** Custom loading animation: a record travelling through pipeline stages. */
export function PipelineLoader({ label = "Processing pipeline" }: { label?: string }) {
  const stages = ["SRC", "BRZ", "SLV", "GLD"];
  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center gap-5 py-10">
      <div className="relative flex w-72 items-center justify-between">
        <div className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-line-strong" />
        <div className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 overflow-visible">
          <span className="packet absolute -top-1 h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
          <span
            className="packet absolute -top-1 h-2 w-2 rounded-full bg-violet shadow-[0_0_12px_var(--violet)]"
            style={{ animationDelay: "0.8s" }}
          />
          <span
            className="packet absolute -top-1 h-2 w-2 rounded-full bg-success shadow-[0_0_12px_var(--success)]"
            style={{ animationDelay: "1.6s" }}
          />
        </div>
        {stages.map((s, i) => (
          <span
            key={s}
            className="relative z-10 grid h-11 w-11 place-items-center rounded-xl border border-line-strong bg-bg-2 font-mono text-[10px] text-muted"
            style={{ animation: `pulse 2.4s ease-in-out ${i * 0.6}s infinite` }}
          >
            {s}
          </span>
        ))}
      </div>
      <p className="font-mono text-xs text-muted">
        {label}
        <span className="animate-pulse">…</span>
      </p>
    </div>
  );
}
