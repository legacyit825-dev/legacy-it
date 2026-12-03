import { useLayoutEffect } from "react";
import { gsap, NX_EASE, NX_QUERIES, NX_TIMING } from "./nexoraGsap";

/**
 * Scroll-triggered reveal for single SaaS UI containers or sections.
 */
export function useGsapReveal(ref, options = {}) {
  const {
    y = 22,
    x = 0,
    scale = 1,
    duration = NX_TIMING.reveal,
    delay = 0,
    ease = NX_EASE.out,
    start = "top 84%",
  } = options;

  useLayoutEffect(() => {
    const el = ref?.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();
    mm.add(NX_QUERIES.motionOk, () => {
      gsap.from(el, {
        y,
        x,
        scale,
        opacity: 0,
        duration,
        delay,
        ease,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, [ref, y, x, scale, duration, delay, ease, start]);
}

/**
 * Staggered reveal for lists and card grids inside a container ref.
 */
export function useGsapStagger(containerRef, selector, options = {}, deps = []) {
  const {
    y = 22,
    scale = 1,
    duration = NX_TIMING.reveal,
    stagger = 0.08,
    ease = NX_EASE.out,
    start = "top 84%",
  } = options;

  useLayoutEffect(() => {
    const container = containerRef?.current;
    if (!container) return undefined;

    const mm = gsap.matchMedia();
    mm.add(NX_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        const items = container.querySelectorAll(selector);
        if (!items.length) return;

        gsap.from(items, {
          y,
          scale,
          opacity: 0,
          duration,
          stagger,
          ease,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: container,
            start,
            once: true,
          },
        });
      }, container);

      return () => ctx.revert();
    });

    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, selector, ...deps]);
}

/**
 * Masked line / word reveal for section headings without paid SplitText dependency.
 */
export function useGsapTextReveal(containerRef, lineSelector = ".nx-text-line", options = {}) {
  const {
    duration = 0.72,
    stagger = 0.09,
    ease = NX_EASE.reveal,
    start = "top 85%",
    scrollTriggered = true,
  } = options;

  useLayoutEffect(() => {
    const container = containerRef?.current;
    if (!container) return undefined;

    const mm = gsap.matchMedia();
    mm.add(NX_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        const lines = container.querySelectorAll(lineSelector);
        if (!lines.length) return;

        const vars = {
          yPercent: 108,
          opacity: 0,
          duration,
          stagger,
          ease,
          clearProps: "transform,opacity",
        };

        if (scrollTriggered) {
          vars.scrollTrigger = {
            trigger: container,
            start,
            once: true,
          };
        }

        gsap.from(lines, vars);
      }, container);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [containerRef, lineSelector, duration, stagger, ease, start, scrollTriggered]);
}

/**
 * Coordinated SaaS dashboard entrance across sidebar, header, stat cards, SVG trend path,
 * bar chart baseline growth, progress fills, and team activity rows.
 * Responsive across Desktop, Tablet, Mobile, and prefers-reduced-motion.
 */
export function useGsapDashboardAnimation(dashRef) {
  useLayoutEffect(() => {
    const el = dashRef?.current;
    if (!el) return undefined;

    const mm = gsap.matchMedia();

    // Desktop: full rich living UI sequence
    mm.add(NX_QUERIES.desktop, () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ delay: 0.42, defaults: { ease: NX_EASE.out } });

        tl.from(".nx-dash-sidebar", {
          x: -18,
          opacity: 0,
          duration: 0.5,
          clearProps: "transform,opacity",
        })
          .from(
            ".nx-dash-header",
            {
              y: -8,
              opacity: 0,
              duration: 0.45,
              clearProps: "transform,opacity",
            },
            0.08
          )
          .from(
            ".nx-dash-stat",
            {
              y: 14,
              opacity: 0,
              duration: 0.48,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.16
          )
          .from(
            ".nx-dash-bar",
            {
              scaleY: 0,
              transformOrigin: "bottom center",
              duration: 0.65,
              stagger: 0.05,
              ease: NX_EASE.expo,
              clearProps: "transform",
            },
            0.28
          );

        const trendLine = el.querySelector(".nx-dash-trend-path");
        if (trendLine && typeof trendLine.getTotalLength === "function") {
          const len = trendLine.getTotalLength();
          tl.fromTo(
            trendLine,
            { strokeDasharray: len, strokeDashoffset: len },
            {
              strokeDashoffset: 0,
              duration: 0.9,
              ease: NX_EASE.out,
            },
            0.34
          );
        }

        tl.from(
          ".nx-dash-activity",
          {
            x: 10,
            opacity: 0,
            duration: 0.42,
            stagger: 0.07,
            clearProps: "transform,opacity",
          },
          0.38
        ).from(
          ".nx-dash-progress",
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.72,
            stagger: 0.08,
            ease: NX_EASE.expo,
            clearProps: "transform",
          },
          0.44
        );
      }, el);

      return () => ctx.revert();
    });

    // Tablet: balanced simplified entrance
    mm.add(NX_QUERIES.tablet, () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ delay: 0.35, defaults: { ease: NX_EASE.out } });
        tl.from(".nx-dash-stat", {
          y: 10,
          opacity: 0,
          duration: 0.4,
          stagger: 0.06,
          clearProps: "transform,opacity",
        }).from(
          ".nx-dash-bar",
          {
            scaleY: 0,
            transformOrigin: "bottom center",
            duration: 0.5,
            stagger: 0.04,
            clearProps: "transform",
          },
          0.15
        );
      }, el);

      return () => ctx.revert();
    });

    // Mobile: light quick entrance to stay snappy on lower-powered devices
    mm.add(NX_QUERIES.mobile, () => {
      const ctx = gsap.context(() => {
        gsap.from(".nx-dash-stat", {
          y: 8,
          opacity: 0,
          duration: 0.35,
          stagger: 0.05,
          delay: 0.25,
          ease: NX_EASE.micro,
          clearProps: "transform,opacity",
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [dashRef]);
}
