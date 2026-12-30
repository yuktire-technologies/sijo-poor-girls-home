import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Compass,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { CloudinaryImage } from "@/components/CloudinaryImage";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { facilityImages } from "@/data/images";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}, established on ${siteConfig.establishedDate} under ${siteConfig.association} (Reg. No. ${siteConfig.registrationNumber}) in Polasanipalli, Eluru District.`,
  alternates: { canonical: "/about" },
  openGraph: {
    title: `About Us | ${siteConfig.name}`,
    description: `${siteConfig.about.summary} Established ${siteConfig.establishedDate}.`,
    url: `${siteConfig.siteUrl}/about`,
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
      name: "About Us",
      item: `${siteConfig.siteUrl}/about`,
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Page Header */}
      <section className="bg-hero-pattern border-b border-soft-green-deep/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-gold-dark">
            Who We Are
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-forest sm:text-5xl">
            About {siteConfig.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      {/* About Story */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6" data-aos="fade-right">
            <SectionHeading
              eyebrow="Our Commitment"
              title="Educating Poor Children With Love & Dignity"
              align="left"
            />
            <p className="mt-6 text-base leading-relaxed text-charcoal-muted">
              {siteConfig.about.description}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-soft-green-deep bg-ivory/80 p-4">
                <div className="flex items-center gap-2.5 text-forest">
                  <ShieldCheck className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                  <span className="text-xs font-medium uppercase tracking-wide">
                    Registration No.
                  </span>
                </div>
                <p className="mt-2 font-heading text-xl font-bold text-forest">
                  {siteConfig.registrationNumber}
                </p>
              </div>
              <div className="rounded-2xl border border-soft-green-deep bg-ivory/80 p-4">
                <div className="flex items-center gap-2.5 text-forest">
                  <CalendarDays className="h-5 w-5 text-gold-dark" aria-hidden="true" />
                  <span className="text-xs font-medium uppercase tracking-wide">
                    Established On
                  </span>
                </div>
                <p className="mt-2 font-heading text-xl font-bold text-forest">
                  {siteConfig.establishedDate}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6" data-aos="fade-left">
            <div className="overflow-hidden rounded-3xl border border-soft-green-deep bg-soft-green shadow-md">
              <div className="relative aspect-[4/3] w-full">
                <CloudinaryImage
                  src={facilityImages.care.src}
                  alt={facilityImages.care.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <article
              data-aos="fade-up"
              className="rounded-3xl bg-forest p-8 text-ivory shadow-sm sm:p-10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/20 text-gold-light">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-3xl font-semibold text-gold-light">
                Vision
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ivory/90">
                {siteConfig.about.vision}
              </p>
            </article>

            <article
              data-aos="fade-up"
              data-aos-delay="100"
              className="rounded-3xl border border-soft-green-deep bg-white p-8 shadow-sm sm:p-10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-soft-green text-forest">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-heading text-3xl font-semibold text-forest">
                Mission
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-charcoal sm:text-base">
                {siteConfig.about.missionPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-forest"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our History"
            title="A Journey of Compassion Since 2003"
            subtitle={`Registered under ${siteConfig.association} (Registration No. ${siteConfig.registrationNumber}).`}
          />

          <p
            data-aos="fade-up"
            className="mx-auto mt-8 max-w-3xl text-center text-base leading-relaxed text-charcoal-muted"
          >
            {siteConfig.about.history}
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                year: "29 April 2003",
                title: "Foundation",
                text: "Established under SIJO Poor Girls Association for Development (Reg. No. 462 of 2003) starting with a few students.",
              },
              {
                year: "Year After Year",
                title: "Steady Growth",
                text: "Gradually grew to welcome orphaned, single-parent and underprivileged girls from villages without school facilities.",
              },
              {
                year: "Today",
                title: "30 Students Supported",
                text: "Providing residential facilities, basic necessities and school education support, with many alumni now well settled.",
              },
            ].map((step, idx) => (
              <article
                key={step.year}
                data-aos="fade-up"
                data-aos-delay={idx * 90}
                className="rounded-2xl border border-soft-green-deep bg-soft-green/45 p-6"
              >
                <span className="inline-block rounded-full bg-forest px-3 py-1 text-xs font-medium text-gold-light">
                  {step.year}
                </span>
                <h3 className="mt-4 font-heading text-xl font-semibold text-forest">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  {step.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Residential Home Education Note */}
      <section className="bg-soft-green/60 py-14 sm:py-16">
        <div
          data-aos="fade-up"
          className="mx-auto max-w-4xl rounded-3xl border border-gold/40 bg-white p-8 shadow-xs sm:p-10"
        >
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-forest text-gold">
              <BookOpen className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-heading text-2xl font-semibold text-forest">
                How We Support Education
              </h2>
              <p className="mt-2 text-base leading-relaxed text-charcoal-muted">
                {siteConfig.about.educationNote}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-soft-green-deep pt-6">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-forest">
              <Users className="h-4 w-4 text-gold-dark" aria-hidden="true" />
              <span>Association: {siteConfig.association}</span>
            </div>
            <Link
              href="/facilities"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-forest underline underline-offset-4 hover:text-forest-light sm:ml-auto"
            >
              View Facilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
