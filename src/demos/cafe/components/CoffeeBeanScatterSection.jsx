import React, { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import bean1 from "../../../assets/cafe/beans/bean-1.png";
import bean2 from "../../../assets/cafe/beans/bean-2.png";
import bean3 from "../../../assets/cafe/beans/bean-3.png";
import bean4 from "../../../assets/cafe/beans/bean-4.png";
import bean5 from "../../../assets/cafe/beans/bean-5.png";
import { CAFE_QUERIES, gsap } from "../animations/cafeGsap";

const BEAN_IMAGES = [bean1, bean2, bean3, bean4, bean5];

/**
 * Deterministic 20-bean choreography across 3 depth layers ("back", "mid", "front").
 * Pixel-computed coordinates keep transforms uniform across desktop, tablet, and mobile.
 */
const BEAN_CLUSTER = [
  // Core & Mobile-First Set (10 varied beans tuned cleanly for narrow screens + desktop)
  { id: "b1", imgIdx: 0, layer: "mid", mobile: true, tablet: true, sizePx: 72, initX: -64, initY: -44, mInitX: -54, mInitY: -68, initRot: -18, initScale: 0.92, midX: -12, midY: -8, spreadX: -36, spreadY: -28, exitX: -58, exitY: -44, rotDelta: -210, endScale: 1.15, ease: "power2.out" },
  { id: "b2", imgIdx: 1, layer: "front", mobile: true, tablet: true, sizePx: 92, initX: 195, initY: -108, mInitX: 78, mInitY: -88, initRot: 24, initScale: 1.0, midX: 22, midY: -13, spreadX: 40, spreadY: -24, exitX: 60, exitY: -36, rotDelta: 245, endScale: 1.24, ease: "expo.out" },
  { id: "b3", imgIdx: 2, layer: "back", mobile: true, tablet: true, sizePx: 54, initX: -88, initY: 36, mInitX: -76, mInitY: 54, initRot: 52, initScale: 0.78, midX: -14, midY: 6, spreadX: -42, spreadY: 16, exitX: -62, exitY: 28, rotDelta: -165, endScale: 0.7, ease: "power1.inOut" },
  { id: "b4", imgIdx: 3, layer: "front", mobile: true, tablet: true, sizePx: 88, initX: 118, initY: 122, mInitX: 62, mInitY: 96, initRot: -36, initScale: 0.96, midX: 14, midY: 16, spreadX: 26, spreadY: 34, exitX: 38, exitY: 56, rotDelta: 195, endScale: 1.22, ease: "power3.out" },
  { id: "b5", imgIdx: 4, layer: "mid", mobile: true, tablet: true, sizePx: 68, initX: -28, initY: -78, mInitX: -22, mInitY: -104, initRot: 12, initScale: 0.88, midX: -7, midY: -12, spreadX: -16, spreadY: -38, exitX: -24, exitY: -58, rotDelta: -180, endScale: 0.95, ease: "power2.out" },
  { id: "b6", imgIdx: 0, layer: "back", mobile: true, tablet: true, sizePx: 50, initX: 74, initY: 42, mInitX: 46, mInitY: 58, initRot: -68, initScale: 0.74, midX: 14, midY: 8, spreadX: 44, spreadY: 22, exitX: 62, exitY: 35, rotDelta: 150, endScale: 0.68, ease: "power1.out" },
  { id: "b7", imgIdx: 2, layer: "mid", mobile: true, tablet: true, sizePx: 66, initX: -115, initY: -8, mInitX: -88, mInitY: 8, initRot: 35, initScale: 0.86, midX: -18, midY: -3, spreadX: -45, spreadY: -7, exitX: -64, exitY: -12, rotDelta: -260, endScale: 1.05, ease: "power2.inOut" },
  { id: "b8", imgIdx: 1, layer: "front", mobile: true, tablet: true, sizePx: 84, initX: -38, initY: -124, mInitX: 24, mInitY: -118, initRot: 75, initScale: 0.94, midX: 5, midY: -16, spreadX: 16, spreadY: -36, exitX: 24, exitY: -56, rotDelta: 220, endScale: 1.18, ease: "expo.out" },
  { id: "b9", imgIdx: 3, layer: "mid", mobile: true, tablet: true, sizePx: 64, initX: -76, initY: 74, mInitX: -52, mInitY: 102, initRot: -85, initScale: 0.85, midX: -11, midY: 14, spreadX: -28, spreadY: 38, exitX: -44, exitY: 58, rotDelta: 175, endScale: 0.92, ease: "power2.out" },
  { id: "b10", imgIdx: 4, layer: "back", mobile: true, tablet: true, sizePx: 48, initX: 48, initY: -66, mInitX: 86, mInitY: -18, initRot: 18, initScale: 0.72, midX: 10, midY: -13, spreadX: 29, spreadY: -36, exitX: 46, exitY: -55, rotDelta: -140, endScale: 0.64, ease: "power1.inOut" },

  // Tablet + Desktop Set
  { id: "b11", imgIdx: 1, layer: "mid", mobile: false, tablet: true, sizePx: 70, initX: 120, initY: -6, mInitX: 0, mInitY: 0, initRot: -22, initScale: 0.88, midX: 18, midY: 2, spreadX: 46, spreadY: 6, exitX: 65, exitY: 10, rotDelta: -230, endScale: 1.08, ease: "power3.out" },
  { id: "b12", imgIdx: 2, layer: "front", mobile: false, tablet: true, sizePx: 96, initX: -158, initY: 114, mInitX: 0, mInitY: 0, initRot: 40, initScale: 1.02, midX: -18, midY: 16, spreadX: -34, spreadY: 31, exitX: -54, exitY: 48, rotDelta: -280, endScale: 1.28, ease: "expo.out" },

  // Full Desktop Depth & Diagonal Trails
  { id: "b13", imgIdx: 4, layer: "front", mobile: false, tablet: false, sizePx: 102, initX: 245, initY: 42, mInitX: 0, mInitY: 0, initRot: -48, initScale: 1.04, midX: 22, midY: 7, spreadX: 42, spreadY: 18, exitX: 64, exitY: 30, rotDelta: 270, endScale: 1.3, ease: "expo.out" },
  { id: "b14", imgIdx: 0, layer: "back", mobile: false, tablet: false, sizePx: 46, initX: -12, initY: 64, mInitX: 0, mInitY: 0, initRot: 95, initScale: 0.7, midX: -4, midY: 14, spreadX: -8, spreadY: 36, exitX: -14, exitY: 56, rotDelta: 125, endScale: 0.62, ease: "power1.inOut" },
  { id: "b15", imgIdx: 3, layer: "mid", mobile: false, tablet: false, sizePx: 62, initX: -148, initY: -52, mInitX: 0, mInitY: 0, initRot: -15, initScale: 0.84, midX: -19, midY: -10, spreadX: -48, spreadY: -24, exitX: -66, exitY: -38, rotDelta: -205, endScale: 0.98, ease: "power2.out" },
  { id: "b16", imgIdx: 2, layer: "back", mobile: false, tablet: false, sizePx: 44, initX: 112, initY: -44, mInitX: 0, mInitY: 0, initRot: 64, initScale: 0.68, midX: 18, midY: -9, spreadX: 46, spreadY: -20, exitX: 66, exitY: -32, rotDelta: 135, endScale: 0.6, ease: "power1.out" },
  { id: "b17", imgIdx: 0, layer: "front", mobile: false, tablet: false, sizePx: 86, initX: -235, initY: -64, mInitX: 0, mInitY: 0, initRot: 110, initScale: 0.95, midX: -22, midY: 6, spreadX: -39, spreadY: 26, exitX: -61, exitY: 42, rotDelta: 255, endScale: 1.2, ease: "power3.out" },
  { id: "b18", imgIdx: 4, layer: "mid", mobile: false, tablet: false, sizePx: 60, initX: 42, initY: -24, mInitX: 0, mInitY: 0, initRot: -55, initScale: 0.82, midX: 9, midY: -12, spreadX: 26, spreadY: -40, exitX: 40, exitY: -60, rotDelta: -190, endScale: 0.94, ease: "power2.inOut" },
  { id: "b19", imgIdx: 1, layer: "back", mobile: false, tablet: false, sizePx: 48, initX: -46, initY: -48, mInitX: 0, mInitY: 0, initRot: 28, initScale: 0.72, midX: -9, midY: -11, spreadX: -24, spreadY: -34, exitX: -38, exitY: -54, rotDelta: -150, endScale: 0.65, ease: "power1.inOut" },
  { id: "b20", imgIdx: 3, layer: "front", mobile: false, tablet: false, sizePx: 90, initX: 182, initY: 118, mInitX: 0, mInitY: 0, initRot: 82, initScale: 0.98, midX: 19, midY: 16, spreadX: 36, spreadY: 36, exitX: 56, exitY: 56, rotDelta: 240, endScale: 1.22, ease: "expo.out" },
];

// Subtle deterministic espresso roast flecks enhancing physical depth
const ROAST_FLECKS = [
  { id: "f1", size: 4, initX: -36, initY: -14, spreadX: -34, spreadY: -18 },
  { id: "f2", size: 3, initX: 28, initY: 18, spreadX: 32, spreadY: 24 },
  { id: "f3", size: 5, initX: -18, initY: 32, spreadX: -26, spreadY: 34 },
  { id: "f4", size: 3, initX: 42, initY: -22, spreadX: 40, spreadY: -28 },
  { id: "f5", size: 4, initX: 10, initY: 38, spreadX: 16, spreadY: 42 },
  { id: "f6", size: 3, initX: -44, initY: 20, spreadX: -46, spreadY: 16 },
  { id: "f7", size: 5, initX: 22, initY: -34, spreadX: 24, spreadY: -40 },
  { id: "f8", size: 4, initX: -12, initY: -28, spreadX: -18, spreadY: -36 },
];

export default function CoffeeBeanScatterSection() {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const headingRef = useRef(null);
  const captionRef = useRef(null);
  const beanRefs = useRef([]);
  const fleckRefs = useRef([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return undefined;

    const toPxX = (vw) =>
      (vw / 100) * (stage.clientWidth || window.innerWidth || 390);
    const toPxY = (vh) =>
      (vh / 100) * (stage.clientHeight || window.innerHeight || 720);

    const mm = gsap.matchMedia();

    // 1. Desktop: Pinned full-screen master timeline (20 beans + roast flecks)
    mm.add(CAFE_QUERIES.desktop, () => {
      const ctx = gsap.context(() => {
        const masterTl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=1650",
            pin: true,
            scrub: 1.05,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        masterTl
          .to(stage, { backgroundColor: "#EDE3D3", duration: 0.45, ease: "none" }, 0.15)
          .to(stage, { backgroundColor: "#F5F0E8", duration: 0.35, ease: "none" }, 0.65);

        masterTl
          .fromTo(
            headingRef.current,
            { scale: 1, opacity: 1, y: 0 },
            { scale: 1.04, opacity: 1, duration: 0.55, ease: "power1.inOut" },
            0.12
          )
          .to(
            headingRef.current,
            { y: -28, opacity: 0, scale: 0.98, duration: 0.16, ease: "power2.in" },
            0.84
          )
          .fromTo(
            captionRef.current,
            { y: 0, opacity: 0.85 },
            { y: -16, opacity: 0, duration: 0.2, ease: "power2.in" },
            0.78
          );

        BEAN_CLUSTER.forEach((b, idx) => {
          const el = beanRefs.current[idx];
          if (!el) return;

          gsap.set(el, {
            x: b.initX,
            y: b.initY,
            rotation: b.initRot,
            scale: b.initScale,
            opacity: b.layer === "back" ? 0.84 : 1,
          });

          masterTl
            .to(
              el,
              {
                x: () => toPxX(b.midX),
                y: () => toPxY(b.midY),
                rotation: b.initRot + b.rotDelta * 0.24,
                scale: b.initScale * 1.04,
                duration: 0.25,
                ease: "power2.out",
              },
              0
            )
            .to(
              el,
              {
                x: () => toPxX(b.spreadX),
                y: () => toPxY(b.spreadY),
                rotation: b.initRot + b.rotDelta * 0.72,
                scale: b.endScale,
                duration: 0.4,
                ease: b.ease,
              },
              0.25
            )
            .to(
              el,
              {
                x: () => toPxX(b.exitX),
                y: () => toPxY(b.exitY),
                rotation: b.initRot + b.rotDelta,
                opacity: 0,
                duration: 0.3,
                ease: "power1.in",
              },
              0.65
            );
        });

        ROAST_FLECKS.forEach((f, idx) => {
          const el = fleckRefs.current[idx];
          if (!el) return;
          gsap.set(el, { x: f.initX, y: f.initY, opacity: 0.55 });
          masterTl.to(
            el,
            {
              x: () => toPxX(f.spreadX),
              y: () => toPxY(f.spreadY),
              opacity: 0,
              duration: 0.75,
              ease: "power2.out",
            },
            0.12
          );
        });
      }, section);

      return () => ctx.revert();
    });

    // 2. Tablet: Pinned scatter (12 beans) with lighter paths
    mm.add(
      "(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const masterTl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "+=1050",
              pin: true,
              scrub: 0.9,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          masterTl.to(
            [headingRef.current, captionRef.current],
            { y: -20, opacity: 0, duration: 0.22, ease: "power2.in" },
            0.78
          );

          BEAN_CLUSTER.forEach((b, idx) => {
            const el = beanRefs.current[idx];
            if (!el || !b.tablet) return;

            gsap.set(el, {
              x: b.initX * 0.8,
              y: b.initY * 0.8,
              rotation: b.initRot,
              scale: b.initScale * 0.88,
              opacity: 1,
            });

            masterTl
              .to(
                el,
                {
                  x: () => toPxX(b.spreadX * 0.85),
                  y: () => toPxY(b.spreadY * 0.85),
                  rotation: b.initRot + b.rotDelta * 0.65,
                  scale: b.endScale * 0.92,
                  duration: 0.65,
                  ease: "power2.out",
                },
                0
              )
              .to(
                el,
                {
                  x: () => toPxX(b.exitX * 0.9),
                  y: () => toPxY(b.exitY * 0.9),
                  opacity: 0,
                  duration: 0.3,
                  ease: "power1.in",
                },
                0.65
              );
          });
        }, section);

        return () => ctx.revert();
      }
    );

    // 3. Mobile: Native CSS-sticky inner viewport with 10 beans (no JS pinning lockup, smooth burst)
    mm.add(
      "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      () => {
        const ctx = gsap.context(() => {
          const mobileTl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          });

          mobileTl
            .to(stage, { backgroundColor: "#EDE3D3", duration: 0.45, ease: "none" }, 0.15)
            .to(stage, { backgroundColor: "#F5F0E8", duration: 0.35, ease: "none" }, 0.65)
            .to(
              [headingRef.current, captionRef.current],
              { y: -20, opacity: 0, duration: 0.22, ease: "power2.in" },
              0.78
            );

          BEAN_CLUSTER.forEach((b, idx) => {
            const el = beanRefs.current[idx];
            if (!el || !b.mobile) return;

            gsap.set(el, {
              x: b.mInitX,
              y: b.mInitY,
              rotation: b.initRot,
              scale: 0.68,
              opacity: b.layer === "back" ? 0.85 : 1,
            });

            mobileTl
              .to(
                el,
                {
                  x: () => toPxX(b.midX * 1.1),
                  y: () => toPxY(b.midY * 0.95),
                  rotation: b.initRot + b.rotDelta * 0.25,
                  scale: 0.76,
                  duration: 0.25,
                  ease: "power2.out",
                },
                0
              )
              .to(
                el,
                {
                  x: () => toPxX(b.spreadX * 0.9),
                  y: () => toPxY(b.spreadY * 0.85),
                  rotation: b.initRot + b.rotDelta * 0.7,
                  scale: b.endScale * 0.75,
                  duration: 0.42,
                  ease: b.ease,
                },
                0.25
              )
              .to(
                el,
                {
                  x: () => toPxX(b.exitX * 0.95),
                  y: () => toPxY(b.exitY * 0.9),
                  rotation: b.initRot + b.rotDelta,
                  opacity: 0,
                  duration: 0.3,
                  ease: "power1.in",
                },
                0.67
              );
          });
        }, section);

        return () => ctx.revert();
      }
    );

    // 4. Reduced Motion: Static balanced framing around the editorial heading
    mm.add(CAFE_QUERIES.reduced, () => {
      const ctx = gsap.context(() => {
        BEAN_CLUSTER.forEach((b, idx) => {
          const el = beanRefs.current[idx];
          if (!el || !b.tablet) return;
          gsap.set(el, {
            x: () => toPxX(b.spreadX * 0.55),
            y: () => toPxY(b.spreadY * 0.5),
            rotation: b.initRot + 25,
            scale: b.initScale * 0.82,
            opacity: 0.88,
          });
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label={t("cafeDemo.beanScatter.ariaLabel", "Coffee roast craft showcase")}
      className="relative w-full h-[170svh] md:h-screen bg-[#F5F0E8] text-[#382820] border-b border-[#E4DACB]"
    >
      {/* Inner Stage: Sticky on mobile (for natural thumb scroll without overflow lock), Full Viewport on md+ */}
      <div
        ref={stageRef}
        className="sticky top-0 w-full h-[100svh] md:h-screen bg-[#F5F0E8] overflow-hidden flex items-center justify-center"
      >
        {/* Subtle Ambient Warm Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(255,253,248,0.68) 0%, rgba(245,240,232,0) 68%)",
          }}
        />

        {/* Scattering Roasted Coffee Beans Stage */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
          {BEAN_CLUSTER.map((bean, idx) => {
            const visibilityClass = !bean.tablet
              ? "hidden lg:block"
              : !bean.mobile
              ? "hidden md:block"
              : "block";

            const zClass =
              bean.layer === "front"
                ? "z-30"
                : bean.layer === "mid"
                ? "z-10"
                : "z-0";

            const shadowClass =
              bean.layer === "front"
                ? "drop-shadow-[0_18px_22px_rgba(33,25,21,0.22)]"
                : bean.layer === "mid"
                ? "drop-shadow-[0_10px_14px_rgba(33,25,21,0.16)]"
                : "drop-shadow-[0_4px_8px_rgba(33,25,21,0.1)]";

            return (
              <img
                key={bean.id}
                ref={(el) => {
                  beanRefs.current[idx] = el;
                }}
                src={BEAN_IMAGES[bean.imgIdx]}
                alt=""
                aria-hidden="true"
                style={{ width: `${bean.sizePx}px`, height: `${bean.sizePx}px` }}
                className={`absolute select-none object-contain will-change-transform ${visibilityClass} ${zClass} ${shadowClass}`}
              />
            );
          })}

          {/* Subtle Roast Flecks */}
          {ROAST_FLECKS.map((fleck, idx) => (
            <span
              key={fleck.id}
              ref={(el) => {
                fleckRefs.current[idx] = el;
              }}
              aria-hidden="true"
              style={{ width: `${fleck.size}px`, height: `${fleck.size}px` }}
              className="hidden lg:block absolute rounded-full bg-[#4A3224]/70 will-change-transform z-10"
            />
          ))}
        </div>

        {/* Centered Uncluttered Editorial Statement */}
        <div className="relative z-20 max-w-3xl mx-auto px-6 text-center pointer-events-none">
          <h2
            ref={headingRef}
            className="cafe-serif text-4xl sm:text-6xl lg:text-7xl font-medium text-[#211915] leading-[1.06] whitespace-pre-line drop-shadow-[0_2px_18px_rgba(245,240,232,0.95)]"
          >
            {t("cafeDemo.beanScatter.heading", "A Little Moment.\nA Better Brew.")}
          </h2>
          <p
            ref={captionRef}
            className="mt-5 text-xs sm:text-sm uppercase tracking-[0.2em] text-[#B98255] font-medium"
          >
            {t("cafeDemo.beanScatter.caption", "Scroll to experience the roast")}
          </p>
        </div>
      </div>
    </section>
  );
}
