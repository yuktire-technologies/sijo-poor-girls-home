"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";

export function AOSProvider() {
  const pathname = usePathname();
  const initializedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
    let timerId: number | undefined;

    const initAOS = () => {
      if (cancelled || initializedRef.current) return;
      rafId = window.requestAnimationFrame(() => {
        if (cancelled || initializedRef.current) return;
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
    };

    const scheduleInit = () => {
      timerId = window.setTimeout(initAOS, 250);
    };

    if (document.readyState === "complete") {
      scheduleInit();
    } else {
      window.addEventListener("load", scheduleInit, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", scheduleInit);
      if (timerId !== undefined) window.clearTimeout(timerId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!initializedRef.current) return;

    const timerId = window.setTimeout(() => {
      AOS.refresh();
    }, 200);

    return () => window.clearTimeout(timerId);
  }, [pathname]);

  return null;
}
