import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Bus,
  HeartHandshake,
  Home as HomeIcon,
  Music,
  Trophy,
  Utensils,
} from "lucide-react";
import { CloudinaryImage } from "@/components/CloudinaryImage";
import { JsonLd } from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import { facilityImages } from "@/data/images";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Facilities",
  description: `Residential hostel for 30 girls, safe vehicle transport, sports, cultural activities, nutritious food and educational support at ${siteConfig.name}, Polasanipalli.`,
  alternates: { canonical: "/facilities" },
  openGraph: {
    title: `Facilities | ${siteConfig.name}`,
    description:
      "Explore the residential accommodation, transport, extracurricular and daily care facilities at Sijo Poor Girls Development Association.",
    url: `${siteConfig.siteUrl}/facilities`,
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
      name: "Facilities",
      item: `${siteConfig.siteUrl}/facilities`,
    },
  ],
};

const detailedFacilities = [
  {
    id: "hostel",
    icon: HomeIcon,
    badge: "30 Students",
    title: "Residential Hostel Accommodation",
    description:
      "Sijo Poor Girls Development Association provides safe, caring residential accommodation for 30 underprivileged girls. The home offers a peaceful, structured and loving atmosphere where children from poor, orphaned and single-parent families feel truly at home.",
    points: [
      "Accommodation for 30 residential students",
      "Safe, supervised and disciplined living space",
      "Homely environment fostering mutual respect and sisterhood",
    ],
    image: facilityImages.hostel,
  },
  {
    id: "transport",
    icon: Bus,
    badge: "Daily Travel",
    title: "Student Transport Service",
    description:
      "To ensure girls attend their government and private schools safely and on time, the home provides a dedicated vehicle service. This removes travel barriers—especially important for students who come from villages without local school facilities.",
    points: [
      "Dedicated vehicle service for students",
      "Safe daily commute to nearby schools",
      "Punctual support for both morning and evening schedules",
    ],
    image: facilityImages.transport,
  },
  {
    id: "sports",
    icon: Trophy,
    badge: "Holistic Development",
    title: "Sports & Extracurricular Activities",
    description:
      "Education grows stronger alongside joy, creativity and teamwork. Children at the home are warmly encouraged to take part in sports, cultural celebrations, music, arts and extracurricular programs throughout the year.",
    points: [
      "Active participation in sports and outdoor play",
      "Cultural programs, celebrations and creative expression",
      "Builds self-confidence, discipline and team spirit",
    ],
    image: facilityImages.sports,
  },
  {
    id: "care",
    icon: Utensils,
    badge: "Daily Wellbeing",
    title: "Food, Basic Necessities & Personal Care",
    description:
      "Every girl receives regular nutritious food, essential basic necessities, attentive personal care and educational support. Our goal is to meet daily needs with dignity so students can focus happily on their growth and studies.",
    points: [
      "Regular, wholesome meals prepared with care",
      "Basic daily necessities and personal care",
      "Supportive educational guidance and study time",
    ],
    image: facilityImages.care,
  },
];

export default function FacilitiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Header */}
      <section className="bg-hero-pattern border-b border-soft-green-deep/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-gold-dark">
            Residential Care &amp; Support
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-forest sm:text-5xl">
            Our Facilities
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
            Thoughtful care, safe accommodation and essential daily support for{" "}
            {siteConfig.studentsCount} underprivileged girls.
          </p>
        </div>
      </section>

      {/* Detailed Alternating Facility Sections */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:space-y-24 lg:px-8">
          {detailedFacilities.map((facility, idx) => {
            const Icon = facility.icon;
            const reversed = idx % 2 === 1;
            return (
              <article
                key={facility.id}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  data-aos={reversed ? "fade-left" : "fade-right"}
                  className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}
                >
                  <div className="overflow-hidden rounded-3xl border border-soft-green-deep bg-soft-green shadow-md">
                    <div className="relative aspect-[4/3] w-full">
                      <CloudinaryImage
                        src={facility.image.src}
                        alt={facility.image.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div
                  data-aos={reversed ? "fade-right" : "fade-left"}
                  className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
                >
                  <div className="inline-flex items-center gap-2 rounded-full bg-soft-green px-3.5 py-1.5 text-xs font-medium text-forest">
                    <Icon className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                    <span>{facility.badge}</span>
                  </div>
                  <h2 className="mt-4 font-heading text-3xl font-semibold text-forest">
                    {facility.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
                    {facility.description}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-sm text-charcoal">
                    {facility.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 shrink-0 rounded-full bg-gold"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Additional Care Strip */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Holistic Atmosphere"
            title="Beyond Shelter & Necessities"
            subtitle="Every aspect of daily life is shaped to encourage confidence, respect and joy."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Educational Support",
                text: "Guidance for students studying in English and Telugu medium across nearby government and private schools.",
              },
              {
                icon: Music,
                title: "Cultural Programs",
                text: "Seasonal celebrations and cultural activities that help children express their talents with pride.",
              },
              {
                icon: HeartHandshake,
                title: "Homely Atmosphere",
                text: "Warm, respectful community living grounded in empathy, discipline and secular values.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 90}
                  className="rounded-2xl border border-soft-green-deep bg-white p-6 shadow-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-soft-green text-forest">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-semibold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/gallery"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-medium text-ivory shadow-sm transition-colors hover:bg-forest-light"
            >
              See Photos in Our Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
