"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Adds `.is-visible` to `[data-reveal]` elements as they scroll into view. */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const elements = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    elements().forEach((el) => observer.observe(el));

    let timer = 0;
    const mutation = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => elements().forEach((el) => observer.observe(el)), 120);
    });
    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return null;
}
