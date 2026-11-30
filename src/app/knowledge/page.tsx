import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { KnowledgeHub } from "@/components/knowledge/KnowledgeHub";

export const metadata: Metadata = {
  title: "Data Engineering Knowledge Hub",
  description: "Original guides on Data Engineering, ETL vs ELT, Apache Spark, Kafka, Databricks, Delta Lake, and SQL optimization.",
};

export default function KnowledgePage() {
  return (
    <>
      <PageHeader
        eyebrow="Knowledge Hub"
        title="Data Engineering guides & notes"
        description="Original explanations, flow diagrams, and illustrative code snippets across 12 core data engineering topics."
      />
      <section className="container-page py-14">
        <KnowledgeHub />
      </section>
    </>
  );
}
