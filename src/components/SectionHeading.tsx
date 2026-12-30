import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={`max-w-3xl ${isCenter ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium uppercase tracking-widest ${
            isDark
              ? "bg-gold/20 text-gold-light border border-gold/30"
              : "bg-soft-green text-forest border border-soft-green-deep"
          }`}
        >
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-gold"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 font-heading text-3xl font-semibold tracking-tight sm:text-4xl ${
          isDark ? "text-ivory" : "text-forest"
        }`}
      >
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={`mt-4 h-1 w-16 rounded-full bg-gold ${
          isCenter ? "mx-auto" : ""
        }`}
      />
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? "text-ivory/85" : "text-charcoal-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
