import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Data Engineering Architecture Explorer",
  description:
    "Interactive React Flow diagrams for E-commerce Data Engineering, Apache Kafka streaming, PySpark processing, Databricks Medallion, PostgreSQL, and FastAPI.",
  path: "/architecture",
});

export default function ArchitecturePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Architecture Explorer", path: "/architecture" },
            ])
          ),
        }}
      />
      <PageHeader
        eyebrow="Architecture Explorer"
        title="Inspect every pipeline component"
        description="Switch between system architectures and click any node to inspect its purpose, input/output contracts, technologies, and verification status."
      />
      <section className="container-page py-14">
        <ArchitectureExplorer />
      </section>
    </>
  );
}
