import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock } from "lucide-react";
import { articles, getArticle } from "@/data/knowledge";
import { getProject } from "@/data/projects";
import { CodeBlock } from "@/components/ui/CodeBlock";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };
  return buildMetadata({
    title: article.title,
    description: article.summary,
    path: `/knowledge/${article.slug}`,
    keywords: [article.title, article.category, "Data Engineering", "Tukaram Gore"],
  });
}

export default async function KnowledgeArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const relatedProjects = article.related
    .map((s) => getProject(s))
    .filter((p): p is NonNullable<ReturnType<typeof getProject>> => Boolean(p));

  return (
    <article className="pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleJsonLd(article),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Knowledge Hub", path: "/knowledge" },
              { name: article.title, path: `/knowledge/${article.slug}` },
            ]),
          ]),
        }}
      />
      <section className="relative overflow-hidden border-b border-line">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="glow absolute inset-0" />
        <div className="container-page relative py-14 sm:py-20">
          <Link
            href="/knowledge"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-fg"
          >
            <ArrowLeft size={15} /> All guides
          </Link>
          <div className="mb-3 flex items-center gap-3 font-mono text-xs text-accent">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen size={13} /> {article.category}
            </span>
            <span className="text-muted">·</span>
            <span className="inline-flex items-center gap-1 text-muted">
              <Clock size={12} /> {article.readMinutes} min read
            </span>
          </div>
          <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-fg sm:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{article.intro}</p>
        </div>
      </section>

      <div className="container-page mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          {/* Flow Diagram */}
          <div className="card p-6">
            <p className="font-mono text-xs text-accent uppercase">{article.diagram.title}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {article.diagram.steps.map((step, i) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="rounded-xl border border-line-strong bg-bg-2 px-3 py-1.5 font-mono text-xs text-fg">
                    {step}
                  </span>
                  {i < article.diagram.steps.length - 1 && (
                    <span className="font-mono text-accent">→</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Explanations */}
          <div className="space-y-6">
            {article.explanation.map((sec) => (
              <section key={sec.heading} className="card p-6">
                <h2 className="text-xl font-semibold text-fg">{sec.heading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{sec.body}</p>
              </section>
            ))}
          </div>

          {/* Code Example */}
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-fg">Illustrative example</h2>
            <p className="font-mono text-xs text-muted">
              Educational teaching snippet — not a production system.
            </p>
            <CodeBlock
              code={article.code.code}
              language={article.code.language}
              caption={article.code.caption}
            />
          </section>
        </div>

        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="text-base font-semibold text-fg">Practical applications</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-muted">
              {article.practical.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {relatedProjects.length > 0 && (
            <div className="card p-6">
              <h2 className="text-base font-semibold text-fg">Related portfolio projects</h2>
              <div className="mt-3 space-y-3">
                {relatedProjects.map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="block rounded-xl border border-line bg-bg-2/70 p-3.5 transition hover:border-accent/50"
                  >
                    <p className="text-sm font-semibold text-fg">{proj.title}</p>
                    <p className="mt-1 text-xs text-muted">{proj.tagline}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
