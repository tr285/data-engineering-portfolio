import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { KnowledgeHub } from "@/components/knowledge/KnowledgeHub";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Data Engineering Knowledge Hub & Blog",
  description:
    "Original technical articles and guides by Tukaram Gore on Python ETL pipelines, SQL skills, Databricks, Apache Spark, Kafka, and Delta Lake.",
  path: "/knowledge",
});

export default function KnowledgePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Knowledge Hub", path: "/knowledge" },
            ])
          ),
        }}
      />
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
