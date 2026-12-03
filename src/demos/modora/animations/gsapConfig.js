import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Shared motion tokens tuned for MODORA's editorial fashion identity.
 * Restrained easing and measured durations keep interactions tactile and calm.
 */
export const MODORA_EASE = {
  editorial: "power3.out",
  reveal: "power4.out",
  image: "expo.out",
  micro: "power2.out",
  smooth: "power2.inOut",
};

export const MODORA_TIMING = {
  micro: 0.25,
  page: 0.38,
  reveal: 0.75,
  image: 1.05,
  hero: 1.45,
};

export const MODORA_MM_QUERIES = {
  reduced: "(prefers-reduced-motion: reduce)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
};

export function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };
