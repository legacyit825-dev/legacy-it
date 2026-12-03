import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/**
 * Warm editorial motion tokens tailored for BREW & BLOOM Specialty Café.
 */
export const CAFE_EASE = {
  editorial: "power3.out",
  cinematic: "power4.out",
  image: "expo.out",
  micro: "power2.out",
  smooth: "power2.inOut",
};

export const CAFE_TIMING = {
  micro: 0.28,
  reveal: 0.8,
  image: 1.15,
  hero: 1.6,
};

export const CAFE_QUERIES = {
  reduced: "(prefers-reduced-motion: reduce)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
};

export function cafePrefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };
