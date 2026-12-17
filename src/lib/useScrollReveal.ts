"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface ScrollRevealOptions {
  selector: string;
  stagger?: number;
  y?: number;
  mobileY?: number;
}

/**
 * Lightweight scroll reveal built on IntersectionObserver + GSAP transforms.
 *
 * Why IntersectionObserver instead of ScrollTrigger here:
 * - Native mobile scrolling works without depending on ScrollTrigger refresh timing.
 * - Elements already in the initial viewport reveal immediately.
 * - Opacity/transform animations stay on a one-shot, low-cost path and respect
 *   prefers-reduced-motion by showing all content without hiding it first.
 */
export function useScrollReveal<T extends HTMLElement>({
  selector,
  stagger = 0.08,
  y = 32,
  mobileY = 24,
}: ScrollRevealOptions) {
  const rootRef = useRef<T>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const elements = Array.from(root.querySelectorAll<HTMLElement>(selector));
    if (!elements.length) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      gsap.set(elements, { opacity: 1, y: 0, clearProps: "transform" });
      return;
    }

    const offset = window.matchMedia("(max-width: 767px)").matches ? mobileY : y;
    gsap.set(elements, { opacity: 0, y: offset });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          const index = elements.indexOf(element);
          observer.unobserve(element);
          gsap.to(element, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: Math.max(index, 0) * stagger,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform",
          });
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach((element) => observer.observe(element));

    // Fail-safe: never leave content invisible if observation is interrupted
    // (for example, during a route transition or an aggressive mobile resize).
    const failSafe = window.setTimeout(() => {
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      const hiddenInView = elements.filter((element) => {
        const rect = element.getBoundingClientRect();
        const inView = rect.top < viewportHeight * 0.94 && rect.bottom > 0;
        return inView && Number(window.getComputedStyle(element).opacity) < 0.05;
      });
      if (hiddenInView.length) {
        gsap.set(hiddenInView, { opacity: 1, y: 0, clearProps: "transform" });
      }
    }, 2500);

    return () => {
      window.clearTimeout(failSafe);
      observer.disconnect();
      gsap.killTweensOf(elements);
    };
  }, [mobileY, selector, stagger, y]);

  return rootRef;
}
