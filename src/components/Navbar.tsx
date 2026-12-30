"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Mail, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/data/site";

function BrandEmblem() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-10 w-10 shrink-0"
    >
      <rect width="42" height="42" rx="12" fill="#1B4332" />
      <path
        d="M21 9L9 19.2V32H17.5V24.5H24.5V32H33V19.2L21 9Z"
        stroke="#E9B44C"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M21 15C18.5 17.2 17.8 20 19.2 22C20.2 23.4 21 24 21 24C21 24 21.8 23.4 22.8 22C24.2 20 23.5 17.2 21 15Z"
        fill="#E8F3EC"
      />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll, manage focus, Escape close & Tab focus trap for mobile drawer
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus to the close (X) button once drawer opens
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // Close drawer on route change and return focus only when user triggered close
  const handleClose = () => {
    setIsOpen(false);
    window.setTimeout(() => {
      openButtonRef.current?.focus();
    }, 50);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-soft-green-deep bg-ivory/95 shadow-sm backdrop-blur-md"
            : "border-soft-green-deep/60 bg-ivory/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Lockup */}
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-dark"
            aria-label={`${siteConfig.name} — Go to home page`}
          >
            <BrandEmblem />
            <div className="leading-tight">
              <span className="block font-heading text-lg font-bold tracking-tight text-forest transition-colors group-hover:text-forest-light sm:text-xl">
                {siteConfig.name}
              </span>
              <span className="block text-[11px] font-medium tracking-wide text-charcoal-muted">
                Est. {siteConfig.establishedYear} &bull; Reg. No.{" "}
                {siteConfig.registrationNumber}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {siteConfig.navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 xl:px-3.5 ${
                    active
                      ? "text-forest"
                      : "text-charcoal hover:bg-soft-green/70 hover:text-forest"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-3.5 bottom-1 left-3.5 h-0.5 rounded-full bg-gold transition-transform duration-200 ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="ml-2 inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-ivory shadow-sm transition-all duration-200 hover:bg-forest-light hover:shadow-md active:scale-[0.98] xl:ml-3"
            >
              Get in Touch
            </Link>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            ref={openButtonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-soft-green-deep bg-soft-green/60 text-forest transition-colors hover:bg-soft-green active:scale-95 lg:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!isOpen}
      >
        {/* Backdrop */}
        <div
          onClick={handleClose}
          className={`fixed inset-0 bg-charcoal/55 backdrop-blur-xs transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Slide-In Panel */}
        <div
          ref={drawerRef}
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`fixed top-0 right-0 flex h-full w-[86%] max-w-sm flex-col bg-ivory shadow-2xl transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header with prominent X close button */}
          <div className="flex items-center justify-between border-b border-soft-green-deep bg-soft-green/50 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <BrandEmblem />
              <div className="leading-tight">
                <p className="font-heading text-base font-bold text-forest">
                  {siteConfig.shortName}
                </p>
                <p className="text-[11px] font-medium text-charcoal-muted">
                  Reg. No. {siteConfig.registrationNumber}
                </p>
              </div>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-forest/20 bg-ivory text-forest shadow-xs transition-all hover:border-forest hover:bg-forest hover:text-ivory active:scale-95"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Links */}
          <nav
            aria-label="Mobile Primary Navigation"
            className="flex-1 overflow-y-auto px-4 py-5"
          >
            <ul className="space-y-1.5">
              {siteConfig.navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all duration-200 active:scale-[0.99] ${
                        active
                          ? "bg-soft-green text-forest shadow-xs"
                          : "text-charcoal hover:bg-soft-green/60 hover:text-forest"
                      }`}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute top-2.5 bottom-2.5 left-0 w-1 rounded-r-full bg-forest"
                        />
                      )}
                      <span>{link.label}</span>
                      <ChevronRight
                        aria-hidden="true"
                        className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 ${
                          active ? "text-forest" : "text-charcoal-muted"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 px-1">
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-forest px-5 py-3 text-sm font-medium text-ivory shadow-sm transition-colors hover:bg-forest-light active:scale-[0.98]"
              >
                Reach Out &amp; Support
              </Link>
            </div>
          </nav>

          {/* Drawer Footer Quick Contact */}
          <div className="border-t border-soft-green-deep bg-ivory-dark/70 px-5 py-4">
            <p className="text-xs font-medium uppercase tracking-wider text-forest">
              Direct Contact
            </p>
            <div className="mt-2.5 space-y-2 text-sm">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2.5 font-medium text-charcoal transition-colors hover:text-forest"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.emailHref}
                className="flex items-center gap-2.5 font-medium text-charcoal transition-colors hover:text-forest"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
                <span className="truncate">{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
