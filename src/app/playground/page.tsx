import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { PipelinePlayground } from "@/components/playground/PipelinePlayground";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Interactive Data Pipeline Playground",
  description:
    "Simulate a Bronze, Silver, and Gold Medallion ETL pipeline in the browser or inspect Tukaram Gore's verified PySpark e-commerce data platform.",
  path: "/playground",
});

export default function PlaygroundPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Pipeline Playground", path: "/playground" },
            ])
          ),
        }}
      />
      <PageHeader
        eyebrow="Interactive Pipeline Lab"
        title="Bronze → Silver → Gold in action"
        description="Run a local browser simulation with sample JSON payment events or inspect the verified PySpark code from tr285/ecommerce-data-platform."
      />
      <section className="container-page py-14">
        <PipelinePlayground />
      </section>
    </>
  );
}
