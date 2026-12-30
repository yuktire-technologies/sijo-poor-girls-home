"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";

export function AOSProvider() {
  const pathname = usePathname();
  const initializedRef = useRef(false);

  useEffect(() => {
    let rafId = 0;
    const timerId = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(() => {
        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        AOS.init({
          duration: 750,
          easing: "ease-out-cubic",
          once: true,
          offset: 60,
          disable: prefersReducedMotion,
        });
        initializedRef.current = true;
      });
    }, 100);

    return () => {
      window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!initializedRef.current) return;

    const timerId = window.setTimeout(() => {
      AOS.refreshHard();
    }, 100);

    return () => window.clearTimeout(timerId);
  }, [pathname]);

  return null;
}
