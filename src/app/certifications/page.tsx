import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { CertificationGallery } from "@/components/sections/CertificationGallery";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Certifications — Databricks, Qualcomm & UMD",
  description:
    "Verified certifications completed by Tukaram Gore from Databricks Academy, Qualcomm Academy with Arduino, and University of Maryland.",
  path: "/certifications",
});

export default function CertificationsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Certifications", path: "/certifications" },
            ])
          ),
        }}
      />
      <PageHeader
        eyebrow="Certifications"
        title="Verified credentials & programs"
        description="Completed training in Databricks, Data Engineering, Generative AI, and applied model development."
      />
      <CertificationGallery showHeader={false} />
    </>
  );
}
