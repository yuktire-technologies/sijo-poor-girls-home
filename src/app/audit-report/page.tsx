import type { Metadata } from "next";
import { AuditReportSection } from "@/components/AuditReportSection";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Audit Report (2025–2026)",
  description: `Official audited financial statements for the year 2025–2026 of ${siteConfig.name} (Reg. No. ${siteConfig.registrationNumber}).`,
  alternates: { canonical: "/audit-report" },
  openGraph: {
    title: `Audit Report for the Year 2025–2026 | ${siteConfig.name}`,
    description:
      "Browse the official audited financial statements (2025–2026) of Sijo Poor Girls Development Association.",
    url: `${siteConfig.siteUrl}/audit-report`,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
    {
      "@type": "ListItem",
      position: 2,
      name: "Audit Report",
      item: `${siteConfig.siteUrl}/audit-report`,
    },
  ],
};

export default function AuditReportPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-hero-pattern border-b border-soft-green-deep/70 py-14 sm:py-20">
        <div
          className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8"
          data-aos="fade-up"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-gold-dark">
            Financial Transparency
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-forest sm:text-5xl">
            Audit Report for the Year 2025–2026
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
            Official audited financial statements of {siteConfig.name}. Browse
            each page below or open the full-screen viewer for closer reading.
          </p>
        </div>
      </section>

      <AuditReportSection showHeading={false} />
    </>
  );
}
