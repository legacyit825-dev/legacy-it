import React, { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { AGENCY_EASE, AGENCY_QUERIES, gsap } from "../animations/agencyGsap";

/**
 * Desktop-only floating GSAP cursor follower.
 * Uses quickTo for zero-react-rerender tracking and leaves the native cursor intact.
 */
export default function AgencyCustomCursor() {
  const { t } = useTranslation();
  const followerRef = useRef(null);
  const labelRef = useRef(null);

  useLayoutEffect(() => {
    const follower = followerRef.current;
    const label = labelRef.current;
    if (!follower || !label) return undefined;

    const mm = gsap.matchMedia();

    mm.add(AGENCY_QUERIES.desktop, () => {
      gsap.set(follower, { xPercent: -50, yPercent: -50, opacity: 0, scale: 0.8 });

      const xTo = gsap.quickTo(follower, "x", { duration: 0.24, ease: AGENCY_EASE.editorial });
      const yTo = gsap.quickTo(follower, "y", { duration: 0.24, ease: AGENCY_EASE.editorial });

      let visible = false;

      const setCursorState = (mode) => {
        if (mode === "project") {
          gsap.to(follower, {
            width: 82,
            height: 82,
            backgroundColor: "#C6F35A",
            borderColor: "#C6F35A",
            color: "#111111",
            duration: 0.25,
            ease: AGENCY_EASE.editorial,
          });
          gsap.to(label, { opacity: 1, scale: 1, duration: 0.2 });
        } else if (mode === "button") {
          gsap.to(follower, {
            width: 44,
            height: 44,
            backgroundColor: "rgba(198, 243, 90, 0.16)",
            borderColor: "#C6F35A",
            duration: 0.22,
            ease: AGENCY_EASE.editorial,
          });
          gsap.to(label, { opacity: 0, scale: 0.6, duration: 0.15 });
        } else {
          gsap.to(follower, {
            width: 24,
            height: 24,
            backgroundColor: "transparent",
            borderColor: "rgba(244, 241, 235, 0.55)",
            duration: 0.22,
            ease: AGENCY_EASE.editorial,
          });
          gsap.to(label, { opacity: 0, scale: 0.6, duration: 0.15 });
        }
      };

      const onMouseMove = (e) => {
        if (!visible) {
          visible = true;
          gsap.to(follower, { opacity: 1, scale: 1, duration: 0.25 });
        }
        xTo(e.clientX);
        yTo(e.clientY);

        const target = e.target?.closest?.("[data-cursor]");
        const mode = target ? target.getAttribute("data-cursor") : "default";
        setCursorState(mode);
      };

      const onMouseLeave = () => {
        visible = false;
        gsap.to(follower, { opacity: 0, scale: 0.7, duration: 0.2 });
      };

      window.addEventListener("mousemove", onMouseMove, { passive: true });
      document.addEventListener("mouseleave", onMouseLeave);

      return () => {
        window.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseleave", onMouseLeave);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <div
      ref={followerRef}
      aria-hidden="true"
      className="hidden lg:flex fixed top-0 left-0 w-6 h-6 rounded-full border border-[#F4F1EB]/55 pointer-events-none z-[70] items-center justify-center opacity-0 mix-blend-normal"
    >
      <span
        ref={labelRef}
        className="agency-display text-[11px] font-bold tracking-[0.16em] text-[#111111] opacity-0 select-none"
      >
        {t("agencyDemo.work.viewCursor", "VIEW")}
      </span>
    </div>
  );
}
