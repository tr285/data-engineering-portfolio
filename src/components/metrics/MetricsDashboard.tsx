"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { dqReport, pipelineStages } from "@/data/metrics";
import { projects } from "@/data/projects";
import { NotMeasured } from "@/components/ui/primitives";

const COLORS = ["#38bdf8", "#8b5cf6", "#34d399", "#fbbf24"];

export function MetricsDashboard() {
  const categoryCounts = Object.entries(
    projects.reduce<Record<string, number>>((acc, p) => {
      acc[p.group] = (acc[p.group] ?? 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const techCounts = Object.entries(
    projects.reduce<Record<string, number>>((acc, p) => {
      p.technologies.forEach((t) => {
        acc[t] = (acc[t] ?? 0) + 1;
      });
      return acc;
    }, {})
  )
    .map(([tech, count]) => ({ tech, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  return (
    <div className="space-y-8">
      {/* Headline Verified KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card p-5">
          <p className="font-mono text-xs text-muted">Generated payment rows</p>
          <p className="mt-2 text-3xl font-semibold text-fg">10,000</p>
          <p className="mt-1 font-mono text-[11px] text-accent">ecommerce-data-platform</p>
        </div>
        <div className="card p-5">
          <p className="font-mono text-xs text-muted">Data pipeline stages</p>
          <p className="mt-2 text-3xl font-semibold text-fg">{pipelineStages.length}</p>
          <p className="mt-1 font-mono text-[11px] text-muted">Generator → Gold Analytics</p>
        </div>
        <div className="card p-5">
          <p className="font-mono text-xs text-muted">DQ checks passed</p>
          <p className="mt-2 text-3xl font-semibold text-success">
            {dqReport.passedChecks} / {dqReport.totalChecks}
          </p>
          <p className="mt-1 font-mono text-[11px] text-muted">dq_report.json ({dqReport.qualityScore}%)</p>
        </div>
        <div className="card p-5">
          <p className="font-mono text-xs text-muted">Prod throughput / latency</p>
          <p className="mt-2 text-2xl font-semibold">
            <NotMeasured />
          </p>
          <p className="mt-1 font-mono text-[11px] text-muted">Not benchmarked in production</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="text-base font-semibold text-fg">
            Data quality checks by table (dq_report.json)
          </h3>
          <p className="mt-1 text-xs text-muted">
            Verified checks across 8 tables in tr285/ecommerce-data-platform
          </p>
          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dqReport.byTable}>
                <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
                <XAxis dataKey="table" stroke="var(--muted)" fontSize={11} />
                <YAxis stroke="var(--muted)" fontSize={11} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--bg-2)",
                    borderColor: "var(--line-strong)",
                    borderRadius: "10px",
                    color: "var(--fg)",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="passed" name="Passed checks" fill="#38bdf8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-base font-semibold text-fg">Project categories</h3>
          <p className="mt-1 text-xs text-muted">Distribution across {projects.length} documented projects</p>
          <div className="mt-5 h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryCounts}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={95}
                  paddingAngle={4}
                >
                  {categoryCounts.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--bg-2)",
                    borderColor: "var(--line-strong)",
                    borderRadius: "10px",
                    color: "var(--fg)",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Technology Frequency */}
      <div className="card p-6">
        <h3 className="text-base font-semibold text-fg">Most used technologies across projects</h3>
        <div className="mt-5 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={techCounts} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid stroke="var(--line)" strokeDasharray="3 3" />
              <XAxis type="number" stroke="var(--muted)" fontSize={11} allowDecimals={false} />
              <YAxis type="category" dataKey="tech" stroke="var(--muted)" fontSize={11} width={90} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--bg-2)",
                  borderColor: "var(--line-strong)",
                  borderRadius: "10px",
                  color: "var(--fg)",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="count" name="Projects" fill="#8b5cf6" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
