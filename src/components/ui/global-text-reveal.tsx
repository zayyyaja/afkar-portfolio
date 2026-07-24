"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

export function GlobalTextReveal() {
  const pathname = usePathname();
  // Read the initial value lazily in useState to avoid calling setState synchronously in an effect
  const [isReducedMotion, setIsReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handler);
      return () => mediaQuery.removeEventListener("change", handler);
    }
  }, []);

  useGSAP(() => {
    const timer = setTimeout(() => {
      const elements = gsap.utils.toArray<HTMLElement>('[data-reveal]');

      if (isReducedMotion) {
        elements.forEach(el => gsap.set(el, { opacity: 1 }));
        return;
      }

      const splits: { split?: SplitType; el: HTMLElement; type: string }[] = [];

      elements.forEach(el => {
        const type = el.getAttribute("data-reveal") || "paragraph";
        gsap.set(el, { opacity: 1 });

        if (type === "hero-heading" || type === "heading" || type === "paragraph") {
          const split = new SplitType(el, {
            types: "words",
            wordClass: "inline-block",
          });
          splits.push({ split, el, type });
        } else {
          splits.push({ el, type });
        }
      });

      splits.forEach(({ split, el, type }) => {
        const start = "top 90%";
        const end = "top 55%";
        let stagger = 0.03;

        if (type === "hero-heading") stagger = 0.04;
        if (type === "heading") stagger = 0.03;
        if (type === "paragraph") stagger = 0.015;

        if (split?.words) {
          gsap.fromTo(split.words, 
            { y: 24, opacity: 0, filter: "blur(8px)" },
            {
              scrollTrigger: { trigger: el, start, end, scrub: true },
              y: 0, opacity: 1, filter: "blur(0px)", stagger, ease: "power3.out"
            }
          );
        } else {
          gsap.fromTo(el,
            { y: 12, opacity: 0, filter: "blur(4px)" },
            {
              scrollTrigger: { trigger: el, start, end, scrub: true },
              y: 0, opacity: 1, filter: "blur(0px)", ease: "power3.out"
            }
          );
        }
      });

      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);

      return () => {
        splits.forEach(({ split }) => split?.revert());
      };
    }, 100);

    return () => clearTimeout(timer);
  }, { dependencies: [pathname, isReducedMotion] });

  useEffect(() => {
    const handleResize = () => {
      clearTimeout((window as any).resizeTimer);
      (window as any).resizeTimer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 200);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return null;
}
