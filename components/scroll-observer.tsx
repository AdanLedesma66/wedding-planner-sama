"use client";

import { useEffect } from "react";

/**
 * Mounts a global IntersectionObserver that animates elements
 * marked with the `reveal-on-scroll` class.
 *
 * Inline styles are applied via JS so the content remains visible
 * when JavaScript hasn't loaded yet (progressive enhancement).
 * Respects `prefers-reduced-motion`.
 */
export default function ScrollObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = document.querySelectorAll<HTMLElement>(".reveal-on-scroll");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
