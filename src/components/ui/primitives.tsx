import type { ReactNode } from "react";
import { CheckCircle2, CircleDashed, UserCheck } from "lucide-react";
import type { EvidenceLevel } from "@/data/projects";
import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
        {description && <p className="mt-3 text-base leading-relaxed text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="glow absolute inset-0" />
      <div className="container-page relative py-16 sm:py-20">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

const evidenceMeta: Record<EvidenceLevel, { label: string; cls: string; Icon: typeof CheckCircle2; title: string }> = {
  verified: {
    label: "Verified",
    cls: "border-success/30 bg-success/10 text-success",
    Icon: CheckCircle2,
    title: "Confirmed in the public repository",
  },
  "owner-reported": {
    label: "Owner-reported",
    cls: "border-accent/30 bg-accent/10 text-accent",
    Icon: UserCheck,
    title: "Stated in the resume; source code not public",
  },
  planned: {
    label: "Planned / pending",
    cls: "border-warn/30 bg-warn/10 text-warn",
    Icon: CircleDashed,
    title: "Planned, conceptual or not yet verified",
  },
};

export function EvidenceBadge({ level, className }: { level: EvidenceLevel; className?: string }) {
  const m = evidenceMeta[level];
  return (
    <span
      title={m.title}
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium",
        m.cls,
        className
      )}
    >
      <m.Icon size={11} /> {m.label}
    </span>
  );
}

export function TechBadge({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-bg-3/70 px-2 py-0.5 font-mono text-[11px] text-fg/85",
        className
      )}
    >
      {name}
    </span>
  );
}

export function NotMeasured() {
  return <span className="font-mono text-sm text-muted italic">Not measured</span>;
}
