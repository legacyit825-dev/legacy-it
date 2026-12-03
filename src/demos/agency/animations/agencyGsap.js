import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const AGENCY_EASE = {
  editorial: "power3.out",
  cinematic: "power4.out",
  image: "expo.out",
  micro: "power2.out",
};

export const AGENCY_TIMING = {
  micro: 0.25,
  page: 0.4,
  reveal: 0.85,
  hero: 1.45,
};

export const AGENCY_QUERIES = {
  reduced: "(prefers-reduced-motion: reduce)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  desktop:
    "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  desktopLayout: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
};

export function agencyPrefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Brief vertical + opacity transition across agency sub-routes without blocking navigation.
 */
export function useAgencyPageTransition(containerRef, routeKey) {
  useLayoutEffect(() => {
    const el = containerRef?.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add(AGENCY_QUERIES.motionOk, () => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: AGENCY_TIMING.page,
          ease: AGENCY_EASE.micro,
          clearProps: "transform,opacity",
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        }
      );
    });

    mm.add(AGENCY_QUERIES.reduced, () => {
      gsap.set(el, { opacity: 1, clearProps: "transform" });
      ScrollTrigger.refresh();
    });

    return () => mm.revert();
  }, [containerRef, routeKey]);
}

export { gsap, ScrollTrigger };
