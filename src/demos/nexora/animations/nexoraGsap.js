import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Motion tokens tuned for NEXORA's crisp B2B SaaS identity.
 */
export const NX_EASE = {
  out: "power3.out",
  reveal: "power4.out",
  expo: "expo.out",
  micro: "power2.out",
  inOut: "power2.inOut",
};

export const NX_TIMING = {
  micro: 0.24,
  page: 0.36,
  reveal: 0.65,
  hero: 0.9,
};

export const NX_QUERIES = {
  reduced: "(prefers-reduced-motion: reduce)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  desktopPointer:
    "(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  tablet:
    "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
};

export function nxPrefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger };

