import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { MetricsDashboard } from "@/components/metrics/MetricsDashboard";

export const metadata: Metadata = {
  title: "Project Metrics",
  description: "Verified project metrics, data quality checks, and technology distribution.",
};

export default function MetricsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Project Metrics Dashboard"
        title="Verified results only"
        description="Metrics sourced directly from committed project artifacts such as dq_report.json. Unmeasured metrics are explicitly marked 'Not measured'."
      />
      <section className="container-page py-14">
        <MetricsDashboard />
      </section>
    </>
  );
}
