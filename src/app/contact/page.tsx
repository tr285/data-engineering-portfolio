import type { Metadata } from "next";
import { FileDown, Mail, MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/primitives";
import { ContactForm } from "@/components/contact/ContactForm";
import { SocialLinks } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Tukaram Gore",
  description:
    "Contact Tukaram Gore for Data Engineering internships, Python/SQL development roles, or project collaborations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ])
          ),
        }}
      />
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="Open to Data Engineering internships, collaborative builds, and technical conversations."
      />
      <section className="container-page py-14">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />

          <aside className="space-y-4">
            <div className="card p-6">
              <p className="font-mono text-xs text-accent uppercase">Direct details</p>
              <div className="mt-4 space-y-3 text-sm text-muted">
                <p className="flex items-center gap-2">
                  <Mail size={15} className="text-accent" />
                  <a href={`mailto:${siteConfig.contact.email}`} className="text-fg hover:text-accent">
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={15} className="text-accent" /> {siteConfig.location}
                </p>
                {siteConfig.contact.showPhone && siteConfig.contact.phone && (
                  <p className="font-mono text-xs text-fg">{siteConfig.contact.phone}</p>
                )}
              </div>

              <SocialLinks className="mt-5" />

              <a href={siteConfig.resume.path} download className="btn-primary mt-6 w-full text-xs">
                <FileDown size={14} /> Download Resume (PDF)
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
