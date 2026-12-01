import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { MetricsDashboard } from "@/components/metrics/MetricsDashboard";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Verified Project Metrics Dashboard",
  description:
    "Verified data quality scores (35/35 checks), generated payment record counts, and technology distribution across Tukaram Gore's projects.",
  path: "/metrics",
});

export default function MetricsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Metrics", path: "/metrics" },
            ])
          ),
        }}
      />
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
