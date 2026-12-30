import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  FileText,
  GraduationCap,
  Heart,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Achievements",
  description: `Alumni impact and holistic development outcomes of ${siteConfig.name} since ${siteConfig.establishedYear}. Many former students have completed their studies and are now well settled.`,
  alternates: { canonical: "/achievements" },
  openGraph: {
    title: `Achievements | ${siteConfig.name}`,
    description:
      "Celebrating former students of Sijo Poor Girls Development Association who have completed their studies and built independent lives.",
    url: `${siteConfig.siteUrl}/achievements`,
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
      name: "Achievements",
      item: `${siteConfig.siteUrl}/achievements`,
    },
  ],
};

const pillarIcons = [Sparkles, Shield, Users, Heart];

export default function AchievementsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-hero-pattern border-b border-soft-green-deep/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-gold-dark">
            Empowering Futures
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-forest sm:text-5xl">
            Achievements &amp; Impact
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
            Since {siteConfig.establishedDate}, our greatest achievement is the
            dignified, independent lives built by the girls who grew up in our
            home.
          </p>
        </div>
      </section>

      {/* Alumni Outcome Highlight */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div
            data-aos="fade-up"
            className="rounded-3xl bg-forest p-8 text-center text-ivory shadow-md sm:p-12"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/20 text-gold">
              <GraduationCap className="h-8 w-8" aria-hidden="true" />
            </div>
            <h2 className="mt-6 font-heading text-3xl font-semibold text-gold-light sm:text-4xl">
              Former Students Well Settled in Life
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ivory/90 sm:text-lg">
              {siteConfig.achievements.summary} Over more than two decades of
              dedicated service, {siteConfig.name} has provided a stable
              foundation for girls to complete their schooling and step into the
              world with confidence.
            </p>

            <div className="mt-10 grid gap-6 border-t border-ivory/15 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-heading text-3xl font-bold text-gold-light">
                  {siteConfig.establishedYear}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ivory/80">
                  Year Established
                </p>
              </div>
              <div>
                <p className="font-heading text-3xl font-bold text-gold-light">
                  {siteConfig.studentsCount}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ivory/80">
                  Current Students Supported
                </p>
              </div>
              <div>
                <p className="font-heading text-3xl font-bold text-gold-light">
                  20+ Years
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ivory/80">
                  Of Charitable Service
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Holistic Growth Pillars */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Character & Values"
            title="Outcomes Beyond the Classroom"
            subtitle="Alongside school education, our mission nurtures lifelong values that guide every student."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.achievements.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] || Award;
              return (
                <article
                  key={pillar.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="rounded-2xl border border-soft-green-deep bg-white p-6 shadow-xs"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-green text-forest">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-forest">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academic Results Placeholder Notice */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div
            data-aos="fade-up"
            className="flex flex-col items-start gap-5 rounded-3xl border border-gold/40 bg-gold/10 p-8 sm:flex-row sm:items-center"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-gold-dark shadow-xs">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h2 className="font-heading text-2xl font-semibold text-forest">
                Academic Results &amp; Records
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal">
                {siteConfig.achievements.recordsNote}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-forest-light"
            >
              Inquire
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
