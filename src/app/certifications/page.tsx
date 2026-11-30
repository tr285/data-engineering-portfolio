import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { CertificationGallery } from "@/components/sections/CertificationGallery";

export const metadata: Metadata = {
  title: "Certifications",
  description: "Verified certifications from Databricks Academy, Qualcomm Academy, and University of Maryland.",
};

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Certifications"
        title="Verified credentials & programs"
        description="Completed training in Databricks, Data Engineering, Generative AI, and applied model development."
      />
      <CertificationGallery showHeader={false} />
    </>
  );
}
