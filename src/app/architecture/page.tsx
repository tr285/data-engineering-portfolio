import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { ArchitectureExplorer } from "@/components/architecture/ArchitectureExplorer";

export const metadata: Metadata = {
  title: "Architecture Explorer",
  description: "Interactive React Flow architecture diagrams for Kafka, PySpark, Databricks Medallion, PostgreSQL, and FastAPI.",
};

export default function ArchitecturePage() {
  return (
    <>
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
