import { useLayoutEffect } from "react";
import {
  gsap,
  MODORA_EASE,
  MODORA_MM_QUERIES,
  MODORA_TIMING,
  ScrollTrigger,
} from "./gsapConfig";

/**
 * Brief vertical + opacity transition when switching routes inside MODORA.
 * Skips motion under prefers-reduced-motion and avoids blocking navigation.
 */
export function useGsapPageTransition(containerRef, routeKey) {
  useLayoutEffect(() => {
    const el = containerRef?.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: MODORA_TIMING.page,
          ease: MODORA_EASE.micro,
          clearProps: "transform,opacity",
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        }
      );
    });

    mm.add(MODORA_MM_QUERIES.reduced, () => {
      gsap.set(el, { opacity: 1, clearProps: "transform" });
      ScrollTrigger.refresh();
    });

    return () => mm.revert();
  }, [containerRef, routeKey]);
}

/**
 * Reveals an element (either slide-fade or clip-path mask) when scrolled into view.
 */
export function useGsapReveal(ref, options = {}) {
  const {
    y = 24,
    x = 0,
    duration = MODORA_TIMING.reveal,
    delay = 0,
    ease = MODORA_EASE.editorial,
    start = "top 86%",
    clip = false,
  } = options;

  useLayoutEffect(() => {
    const el = ref?.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      const fromVars = clip
        ? {
            clipPath: "inset(0% 0% 100% 0%)",
            opacity: 0.2,
          }
        : {
            y,
            x,
            opacity: 0,
          };

      const toVars = clip
        ? {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration,
            delay,
            ease,
            clearProps: "clipPath,opacity",
          }
        : {
            y: 0,
            x: 0,
            opacity: 1,
            duration,
            delay,
            ease,
            clearProps: "transform,opacity",
          };

      gsap.fromTo(el, fromVars, {
        ...toVars,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, [ref, y, x, duration, delay, ease, start, clip]);
}

/**
 * Staggers matching descendant elements inside containerRef on scroll or mount.
 */
export function useGsapStagger(containerRef, selector, options = {}, deps = []) {
  const {
    y = 24,
    duration = MODORA_TIMING.reveal,
    stagger = 0.08,
    ease = MODORA_EASE.editorial,
    start = "top 86%",
    scrollTriggered = true,
  } = options;

  useLayoutEffect(() => {
    const container = containerRef?.current;
    if (!container) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      const targets = container.querySelectorAll(selector);
      if (!targets.length) return;

      const tweenConfig = {
        y: 0,
        opacity: 1,
        duration,
        stagger,
        ease,
        clearProps: "transform,opacity",
      };

      if (scrollTriggered) {
        tweenConfig.scrollTrigger = {
          trigger: container,
          start,
          once: true,
        };
      }

      gsap.fromTo(targets, { y, opacity: 0 }, tweenConfig);
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, selector, ...deps]);
}
