import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Photos of ${siteConfig.name} and cultural activities, powered by Cloudinary-ready responsive image optimization.`,
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: `Gallery | ${siteConfig.name}`,
    description:
      "Browse moments from SIJO Poor Girls Home and cultural activities. Demo images ready to be replaced with original Cloudinary links.",
    url: `${siteConfig.siteUrl}/gallery`,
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
      name: "Gallery",
      item: `${siteConfig.siteUrl}/gallery`,
    },
  ],
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-hero-pattern border-b border-soft-green-deep/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-gold-dark">
            Moments of Growth
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-forest sm:text-5xl">
            Photo Gallery
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
            Glimpses of residential life at {siteConfig.name} and joyful
            cultural activities.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid />
        </div>
      </section>
    </>
  );
}
