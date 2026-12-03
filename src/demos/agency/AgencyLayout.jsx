import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuArrowRight, LuX } from "react-icons/lu";
import "./agency.css";
import AgencyNavbar from "./components/AgencyNavbar";
import AgencyFooter from "./components/AgencyFooter";
import AgencyCustomCursor from "./components/AgencyCustomCursor";
import {
  AGENCY_EASE,
  agencyPrefersReducedMotion,
  gsap,
  useAgencyPageTransition,
} from "./animations/agencyGsap";

export default function AgencyLayout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const pageContainerRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    document.title = "FORME STUDIO — Creative Agency Demo | Legacy IT";
    return () => {
      document.title = "Legacy IT - Technology & Digital Solutions";
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  useAgencyPageTransition(pageContainerRef, pathname);

  useLayoutEffect(() => {
    const modal = modalRef.current;
    if (!inquiryOpen || !modal || agencyPrefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        modal,
        { opacity: 0, y: 16, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.28,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
        }
      );
    }, modal);

    return () => ctx.revert();
  }, [inquiryOpen]);

  return (
    <div className="agency-root">
      <AgencyCustomCursor />
      <AgencyNavbar onOpenInquiry={() => setInquiryOpen(true)} />
      <main ref={pageContainerRef} className="flex-1">
        <Outlet context={{ openInquiry: () => setInquiryOpen(true) }} />
      </main>
      <AgencyFooter />

      {/* Fictional Agency Demo Contact Modal -> Directs cleanly to Legacy IT Contact */}
      {inquiryOpen && (
        <div
          className="fixed inset-0 z-[65] bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setInquiryOpen(false)}
        >
          <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#181818] border border-white/20 max-w-md w-full p-7 sm:p-8 text-[#F4F1EB] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C6F35A]">
                  {t("agencyDemo.cta.demoModalEyebrow", "FORME STUDIO Demo Notice")}
                </p>
                <h3 className="agency-display text-2xl font-bold mt-1">
                  {t(
                    "agencyDemo.cta.demoModalTitle",
                    "Fictional Agency Concept Inquiry"
                  )}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                aria-label="Close notice"
                className="p-1 text-[#929292] hover:text-[#FFFFFF] cursor-pointer"
              >
                <LuX className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#CCCCCC] leading-relaxed mb-7">
              {t(
                "agencyDemo.cta.demoModalBody",
                "FORME STUDIO is a fictional agency website template created by Legacy IT. Clicking below connects you directly with the real Legacy IT team for custom studio or web development builds."
              )}
            </p>

            <div className="flex flex-col gap-3">
              <Link
                to="/contact"
                onClick={() => setInquiryOpen(false)}
                className="inline-flex items-center justify-center gap-2 bg-[#C6F35A] text-[#111111] hover:bg-[#d8fa82] py-3 px-5 text-xs uppercase tracking-[0.14em] font-bold transition-colors"
              >
                <span>
                  {t("agencyDemo.cta.demoModalContinue", "Go to Legacy IT Contact")}
                </span>
                <LuArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                className="border border-white/20 hover:border-white/50 py-2.5 px-5 text-xs uppercase tracking-[0.14em] text-[#F4F1EB] cursor-pointer"
              >
                {t("agencyDemo.cta.demoModalStay", "Continue Browsing Demo")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
