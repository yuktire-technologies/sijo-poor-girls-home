import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.name} at Door No. 2-9, Polasanipalli, Bhimadole Mandal, Eluru District. Phone: ${siteConfig.contact.phone}, Email: ${siteConfig.contact.email}.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact Us | ${siteConfig.name}`,
    description: `Reach ${siteConfig.name} in Polasanipalli, Bhimadole Mandal, Eluru District. Call ${siteConfig.contact.phoneDisplay} or email ${siteConfig.contact.email}.`,
    url: `${siteConfig.siteUrl}/contact`,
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
      name: "Contact",
      item: `${siteConfig.siteUrl}/contact`,
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-hero-pattern border-b border-soft-green-deep/70 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8" data-aos="fade-up">
          <p className="text-xs font-medium uppercase tracking-widest text-gold-dark">
            Get in Touch
          </p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-forest sm:text-5xl">
            Contact {siteConfig.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-charcoal-muted sm:text-lg">
            We are grateful for your interest, encouragement and support. Reach
            out to us directly by phone, email or by visiting Polasanipalli.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Information Cards */}
            <div className="space-y-5 lg:col-span-5" data-aos="fade-right">
              <div className="rounded-3xl border border-soft-green-deep bg-white p-6 shadow-xs sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft-green text-forest">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-forest">
                      Full Address
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                      {siteConfig.name}, Polasanipalli
                      <br />
                      Door Number No: {siteConfig.address.doorNo},{" "}
                      {siteConfig.address.village}
                      <br />
                      {siteConfig.address.mandal}, {siteConfig.address.district}
                      <br />
                      {siteConfig.address.state}, {siteConfig.address.country}
                    </p>
                    {/* <a
                      href={siteConfig.address.mapQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-forest underline underline-offset-4 hover:text-forest-light"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a> */}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-soft-green-deep bg-white p-6 shadow-xs sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft-green text-forest">
                    <Phone className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-forest">
                      Phone Number
                    </h2>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="mt-2 block text-lg font-medium text-charcoal transition-colors hover:text-forest"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-soft-green-deep bg-white p-6 shadow-xs sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-soft-green text-forest">
                    <Mail className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-heading text-xl font-semibold text-forest">
                      Email Address
                    </h2>
                    <a
                      href={siteConfig.contact.emailHref}
                      className="mt-2 block break-all text-base font-medium text-charcoal transition-colors hover:text-forest"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-forest p-6 text-ivory shadow-sm sm:p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/20 text-gold">
                    <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl font-semibold text-gold-light">
                      Registered Association
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-ivory/90">
                      {siteConfig.association}
                    </p>
                    <p className="mt-2 inline-block rounded-full bg-forest-dark/70 px-3 py-1 text-xs font-medium text-gold-light">
                      Registration No. {siteConfig.registrationNumber}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7" data-aos="fade-left">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
