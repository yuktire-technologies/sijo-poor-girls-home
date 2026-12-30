import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { AOSProvider } from "@/components/AOSProvider";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/data/site";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1B4332",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | ${siteConfig.subtitle}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `${siteConfig.name} (${siteConfig.association}, Reg. No. ${siteConfig.registrationNumber}) is a charitable residential home in Polasanipalli, Eluru District providing education support, accommodation, food and care to 30 underprivileged girls since ${siteConfig.establishedYear}.`,
  keywords: [
    "Sijo Poor Girls Development Association",
    "SIJO Poor Girls Association for Development",
    "Polasanipalli girls home",
    "Bhimadole Mandal Eluru District NGO",
    "charitable residential home for girls Andhra Pradesh",
    "underprivileged girls education support",
    "orphaned girls residential home",
    "462 of 2003",
  ],
  authors: [{ name: siteConfig.association }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.subtitle}`,
    description: `${siteConfig.tagline}. Supporting 30 underprivileged girls with safe accommodation, care and school education in Polasanipalli, Eluru District since ${siteConfig.establishedDate}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.subtitle}`,
    description: `${siteConfig.tagline}. Registered charitable residential home (Reg. No. ${siteConfig.registrationNumber}) in Polasanipalli, Eluru District.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "NGO",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.name,
      legalName: siteConfig.association,
      description: siteConfig.about.description,
      url: siteConfig.siteUrl,
      foundingDate: siteConfig.establishedDateISO,
      identifier: siteConfig.registrationNumber,
      slogan: siteConfig.tagline,
      telephone: siteConfig.contact.phoneDisplay,
      email: siteConfig.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: `Door No. ${siteConfig.address.doorNo}, ${siteConfig.address.village}`,
        addressLocality: siteConfig.address.mandal,
        addressRegion: `${siteConfig.address.district}, ${siteConfig.address.state}`,
        addressCountry: "IN",
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Eluru District, Andhra Pradesh",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.siteUrl}/#website`,
      url: siteConfig.siteUrl,
      name: siteConfig.name,
      description: siteConfig.subtitle,
      publisher: {
        "@id": `${siteConfig.siteUrl}/#organization`,
      },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${poppins.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col bg-ivory font-sans text-charcoal antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ivory focus:shadow-lg"
        >
          Skip to main content
        </a>
        <JsonLd data={organizationSchema} />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <AOSProvider />
      </body>
    </html>
  );
}
