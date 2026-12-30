import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: `${siteConfig.subtitle}. ${siteConfig.tagline}.`,
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F3",
    theme_color: "#1B4332",
    lang: "en-IN",
  };
}
