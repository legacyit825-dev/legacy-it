import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const COACH_EASE = {
  editorial: "power3.out",
  reveal: "power4.out",
  hero: "power4.out",
  image: "expo.out",
  micro: "power2.out",
};

export const COACH_TIMING = {
  micro: 0.25,
  page: 0.36,
  reveal: 0.72,
  hero: 1.35,
};

export const COACH_QUERIES = {
  reduced: "(prefers-reduced-motion: reduce)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
};

export function coachPrefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useCoachPageTransition(containerRef, routeKey) {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    const el = containerRef?.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add(COACH_QUERIES.motionOk, () => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: COACH_TIMING.page,
          ease: COACH_EASE.micro,
          clearProps: "transform,opacity",
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        }
      );
    });

    mm.add(COACH_QUERIES.reduced, () => {
      gsap.set(el, { opacity: 1, clearProps: "transform" });
      ScrollTrigger.refresh();
    });

    return () => mm.revert();
  }, [containerRef, routeKey]);
}

export { gsap, ScrollTrigger };
