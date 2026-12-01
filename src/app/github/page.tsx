import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { GithubDashboard } from "@/components/github/GithubDashboard";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "GitHub Repositories (tr285)",
  description:
    "Live public GitHub repositories of Tukaram Gore (tr285) covering Python, PySpark, SQL, Databricks, ETL pipelines, and full-stack apps.",
  path: "/github",
});

export default function GithubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "GitHub", path: "/github" },
            ])
          ),
        }}
      />
      <PageHeader
        eyebrow="Live GitHub Integration"
        title="Public repositories (tr285)"
        description="Fetched directly from the GitHub REST API with server-side caching and rate-limit handling."
      />
      <section className="container-page py-14">
        <GithubDashboard />
      </section>
    </>
  );
}
