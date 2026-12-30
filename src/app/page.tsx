import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bus,
  CalendarDays,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Home as HomeIcon,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { AuditReportSection } from "@/components/AuditReportSection";
import { CloudinaryImage } from "@/components/CloudinaryImage";
import { SectionHeading } from "@/components/SectionHeading";
import { heroImage, homePreviewImages } from "@/data/images";
import { siteConfig } from "@/data/site";

const facilityIcons = {
  hostel: HomeIcon,
  transport: Bus,
  sports: Trophy,
  care: HeartHandshake,
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-hero-pattern relative overflow-hidden border-b border-soft-green-deep/70">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-24">
          {/* Text Content */}
          <div className="lg:col-span-6" data-aos="fade-right">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-gold/40 bg-white/80 px-4 py-1.5 text-xs font-medium text-forest shadow-xs backdrop-blur-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
              <span>
                Est. {siteConfig.establishedDate} &bull; Reg. No.{" "}
                {siteConfig.registrationNumber}
              </span>
            </div>

            <h1 className="mt-6 font-heading text-4xl leading-[1.12] font-bold tracking-tight text-forest sm:text-5xl lg:text-6xl">
              {siteConfig.name}
            </h1>

            <p className="mt-3 text-sm font-medium uppercase tracking-widest text-gold-dark sm:text-base">
              {siteConfig.subtitle}
            </p>

            <p className="mt-5 font-heading text-xl font-medium italic text-forest-light sm:text-2xl">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal-muted">
              {siteConfig.about.summary} Located in Polasanipalli, Bhimadole
              Mandal, Eluru District, we nurture{" "}
              <strong className="font-semibold text-forest">
                {siteConfig.studentsCount} residential students
              </strong>{" "}
              with care, dignity and school education support.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-forest px-7 py-3 text-sm font-medium text-ivory shadow-sm transition-all duration-200 hover:bg-forest-light hover:shadow-md active:scale-[0.98]"
              >
                Explore Our Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-forest/20 bg-white/80 px-7 py-3 text-sm font-medium text-forest transition-all duration-200 hover:border-forest hover:bg-soft-green active:scale-[0.98]"
              >
                Contact &amp; Visit
              </Link>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative lg:col-span-6" data-aos="fade-left">
            <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-soft-green shadow-xl">
              <div className="relative aspect-[4/3] w-full">
                <CloudinaryImage
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Floating Stat Card */}
            <div className="mt-4 flex items-center gap-4 rounded-2xl border border-soft-green-deep bg-white p-4 shadow-lg sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft-green text-forest">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-2xl font-bold leading-none text-forest">
                  {siteConfig.studentsCount} Girls
                </p>
                <p className="mt-1 text-xs font-medium text-charcoal-muted">
                  Currently supported with residential care &amp; education
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights Strip */}
      <section aria-label="Institution Highlights" className="bg-white py-12 sm:pt-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            {
              icon: CalendarDays,
              value: siteConfig.establishedDate,
              label: "Date of Establishment",
            },
            {
              icon: Users,
              value: `${siteConfig.studentsCount} Girls`,
              label: "Residential Home",
            },
            {
              icon: Bus,
              value: "Transport Service",
              label: "Safe daily travel for students",
            },
            {
              icon: ShieldCheck,
              value: siteConfig.registrationNumber,
              label: "Association Reg. Number",
            },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                data-aos="fade-up"
                data-aos-delay={index * 75}
                className="flex items-center gap-4 rounded-2xl border border-soft-green-deep bg-ivory/70 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft-green text-forest">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-lg font-bold text-forest">
                    {stat.value}
                  </p>
                  <p className="text-xs font-medium text-charcoal-muted">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* About & Residential Clarification Section */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7" data-aos="fade-up">
              <SectionHeading
                eyebrow="About Our Home"
                title="A Loving Sanctuary for Underprivileged Girls"
                align="left"
              />
              <p className="mt-6 text-base leading-relaxed text-charcoal-muted">
                {siteConfig.about.description}
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
                Established under the registered association{" "}
                <strong className="font-semibold text-forest">
                  {siteConfig.association}
                </strong>{" "}
                (Registration No. {siteConfig.registrationNumber}), our home
                welcomes girls from poor, orphaned and single-parent families,
                including children from villages that lack school facilities.
              </p>
              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-forest-light"
              >
                Read our full history &amp; mission
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <aside
              data-aos="fade-up"
              data-aos-delay="120"
              className="rounded-3xl border border-gold/40 bg-soft-green/70 p-7 lg:col-span-5"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-gold">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-heading text-2xl font-semibold text-forest">
                Residential Home
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal">
                {siteConfig.about.educationNote}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-forest">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>Government &amp; private school education</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>English &amp; Telugu medium students</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>Safe daily vehicle transport arranged</span>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Purpose & Direction"
            title="Our Vision & Mission"
            subtitle="Guided by compassion, education and dignity for every child entrusted to our care."
          />

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {/* Vision Card */}
            <article
              data-aos="fade-up"
              className="rounded-3xl bg-forest p-8 text-ivory shadow-md sm:p-10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/20 text-gold-light">
                <Compass className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold text-gold-light sm:text-3xl">
                Our Vision
              </h3>
              <p className="mt-4 text-base leading-relaxed text-ivory/90">
                {siteConfig.about.vision}
              </p>
            </article>

            {/* Mission Card */}
            <article
              data-aos="fade-up"
              data-aos-delay="120"
              className="rounded-3xl border border-soft-green-deep bg-soft-green/60 p-8 sm:p-10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-gold">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold text-forest sm:text-3xl">
                Our Mission
              </h3>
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

      {/* Facilities Overview */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Care & Facilities"
            title="Supporting Every Step of Their Journey"
            subtitle="From safe accommodation and school transport to nutritious meals and cultural participation."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.facilities.map((facility, idx) => {
              const Icon =
                facilityIcons[facility.id as keyof typeof facilityIcons] ||
                HomeIcon;
              return (
                <article
                  key={facility.id}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="group flex flex-col rounded-2xl border border-soft-green-deep bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-soft-green text-forest transition-colors group-hover:bg-forest group-hover:text-gold">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="rounded-full bg-gold/15 px-2.5 py-1 text-[11px] font-medium text-gold-dark">
                      {facility.highlight}
                    </span>
                  </div>
                  <h3 className="mt-5 font-heading text-xl font-semibold text-forest">
                    {facility.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-muted">
                    {facility.shortDescription}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/facilities"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-forest bg-transparent px-7 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-forest hover:text-ivory"
            >
              Explore All Facilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview: Home Life & Cultural Activities */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Life at Sijo Poor Girls Development Association"
            title="Home Life & Cultural Activities"
            subtitle="Moments of learning, togetherness and creative expression."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homePreviewImages.map((image, idx) => (
              <figure
                key={image.id}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="group overflow-hidden rounded-2xl border border-soft-green-deep bg-ivory shadow-xs"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-soft-green">
                  <CloudinaryImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-forest/90 px-2.5 py-1 text-[11px] font-medium text-ivory">
                    {image.categoryLabel}
                  </span>
                </div>
                <figcaption className="p-4">
                  <h3 className="font-heading text-base font-semibold text-forest">
                    {image.title}
                  </h3>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-forest px-7 py-2.5 text-sm font-medium text-ivory shadow-sm transition-colors hover:bg-forest-light"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Audit Report for the Year 2025–2026 */}
      <AuditReportSection />

      {/* Achievements Banner */}
      <section className="bg-forest py-16 text-ivory sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8" data-aos="fade-up">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/20 text-gold">
            <Award className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-heading text-3xl font-semibold sm:text-4xl">
            Lasting Impact Since {siteConfig.establishedYear}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {siteConfig.achievements.summary} Specific academic results and
            records will be added as they are provided.
          </p>
          <Link
            href="/achievements"
            className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-medium text-forest shadow-sm transition-colors hover:bg-gold-light"
          >
            View Achievements &amp; Values
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="bg-soft-green/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-aos="fade-up"
            className="grid gap-8 rounded-3xl border border-soft-green-deep bg-white p-8 shadow-sm lg:grid-cols-12 lg:items-center lg:p-12"
          >
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-widest text-gold-dark">
                Connect With Us
              </p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-forest sm:text-4xl">
                Visit or Reach Out to {siteConfig.name}
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-charcoal-muted">
                We welcome inquiries from well-wishers, donors, parents and
                community members who wish to learn more about our residential
                home in Polasanipalli.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-forest-light"
                >
                  Open Contact Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-soft-green-deep bg-ivory px-6 py-2.5 text-sm font-medium text-forest transition-colors hover:bg-soft-green"
                >
                  <Phone className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-soft-green-deep bg-ivory/70 p-6 lg:col-span-5">
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-forest">Address</p>
                  <p className="mt-0.5 text-charcoal-muted">
                    {siteConfig.address.shortFormatted}, {siteConfig.address.state}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-forest">Email</p>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="mt-0.5 block break-all text-charcoal-muted underline-offset-2 hover:text-forest hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
