import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { PipelinePlayground } from "@/components/playground/PipelinePlayground";

export const metadata: Metadata = {
  title: "Pipeline Playground",
  description: "Interactive Medallion data pipeline simulation and verified E-commerce Data Engineering implementation.",
};

export default function PlaygroundPage() {
  return (
    <>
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
