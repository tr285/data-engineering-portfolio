import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { GithubDashboard } from "@/components/github/GithubDashboard";

export const metadata: Metadata = {
  title: "GitHub Repositories",
  description: "Live GitHub repositories, languages, and updates fetched from github.com/tr285.",
};

export default function GithubPage() {
  return (
    <>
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
