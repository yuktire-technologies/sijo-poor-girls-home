import React from "react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const currentYear = await getCurrentYear();
  return (
    <footer className="bg-forest text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Identity */}
          <div className="space-y-4">
            <div>
              <h2 className="font-heading text-2xl font-bold text-ivory">
                {siteConfig.name}
              </h2>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-gold-light">
                {siteConfig.subtitle}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-ivory/80">
              {siteConfig.tagline}
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-forest-dark/60 px-3 py-2 text-xs font-medium text-gold-light">
              <ShieldCheck className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>Reg. No. {siteConfig.registrationNumber}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-gold-light">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/85 transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Support */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-gold-light">
              Core Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <li>Residential Home (30 Students)</li>
              <li>School Support (Government &amp; Private School)</li>
              <li>English &amp; Telugu Medium Guidance</li>
              <li>Safe Vehicle Transport Service</li>
              <li>Cultural &amp; Sports Activities</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-heading text-lg font-semibold text-gold-light">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-ivory/85">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{siteConfig.address.formatted}</span>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-gold-light"
                >
                  <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center gap-3 break-all transition-colors hover:text-gold-light"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{siteConfig.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ivory/15 pt-6 text-center text-xs text-ivory/75 sm:flex-row sm:text-left">
          <p>
            &copy; {siteConfig.establishedYear}&ndash;{currentYear} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Designed & Developed by <Link className="hover:text-gold-light transition-colors text-white" href="https://yuktiretechnologies.com"> <span className=" font-semibold">Yuktire Technologies</span></Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
