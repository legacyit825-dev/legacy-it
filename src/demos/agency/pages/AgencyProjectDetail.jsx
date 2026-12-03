import React, { useLayoutEffect, useRef } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuArrowLeft, LuArrowRight, LuCheck } from "react-icons/lu";
import { agencyProjects } from "../data/agencyData";
import { AgencyProjectVisual } from "../components/AgencyVisuals";
import { AGENCY_EASE, AGENCY_QUERIES, gsap } from "../animations/agencyGsap";

export default function AgencyProjectDetail() {
  const { t } = useTranslation();
  const { projectId } = useParams();
  const pageRef = useRef(null);

  const index = agencyProjects.findIndex((p) => p.id === projectId);
  const project = index >= 0 ? agencyProjects[index] : null;
  const nextProject =
    index >= 0 ? agencyProjects[(index + 1) % agencyProjects.length] : null;

  useLayoutEffect(() => {
    const root = pageRef.current;
    if (!root || !project) return undefined;

    const mm = gsap.matchMedia();
    mm.add(AGENCY_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: AGENCY_EASE.editorial } });
        tl.from(".ag-pd-hero-item", {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          clearProps: "transform,opacity",
        }).fromTo(
          ".ag-pd-visual",
          { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.5 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.95,
            ease: AGENCY_EASE.image,
            clearProps: "clipPath,opacity",
          },
          0.18
        );

        gsap.from(".ag-pd-section", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: AGENCY_EASE.editorial,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".ag-pd-body",
            start: "top 82%",
            once: true,
          },
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [project]);

  if (!project) {
    return <Navigate to="/portfolio/agency-demo" replace />;
  }

  return (
    <div ref={pageRef} className="w-full">
      {/* Dark Studio Hero Frame */}
      <section className="bg-[#111111] text-[#F4F1EB] pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="ag-pd-hero-item flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/15 mb-10">
            <Link
              to="/portfolio/agency-demo"
              data-cursor="button"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#F4F1EB] hover:text-[#C6F35A] transition-colors"
            >
              <LuArrowLeft className="w-3.5 h-3.5" />
              <span>{t("agencyDemo.projectDetail.backToStudio", "Back to Studio")}</span>
            </Link>
            <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#C6F35A]">
              {t(
                "agencyDemo.projectDetail.conceptNotice",
                "Fictional Concept Case Study — Created for Demonstration Only"
              )}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-8">
              <div className="ag-pd-hero-item flex items-center gap-3 text-xs font-mono text-[#929292] mb-3">
                <span className="text-[#C6F35A]">{project.number}</span>
                <span>//</span>
                <span className="uppercase">{project.category}</span>
              </div>
              <h1 className="ag-pd-hero-item agency-display text-5xl sm:text-7xl font-bold tracking-tight leading-none">
                {project.name}
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-2 text-xs font-mono text-[#929292] ag-pd-hero-item">
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>{t("agencyDemo.projectDetail.scopeLabel", "Discipline")}</span>
                <span className="text-[#F4F1EB]">{project.category}</span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-2">
                <span>{t("agencyDemo.projectDetail.yearLabel", "Edition")}</span>
                <span className="text-[#F4F1EB]">{project.year}</span>
              </div>
            </div>
          </div>

          <div className="ag-pd-visual aspect-[16/9] border border-white/15 overflow-hidden">
            <AgencyProjectVisual project={project} className="w-full h-full" />
          </div>
        </div>
      </section>

      {/* Editorial Concept Breakdown (Off-White Contrast) */}
      <section className="ag-pd-body bg-[#F4F1EB] text-[#111111] py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#111111]/15">
            <div className="lg:col-span-6 space-y-4 ag-pd-section">
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-[#666666]">
                {t("agencyDemo.projectDetail.overviewTitle", "Project Overview")}
              </h2>
              <p className="text-lg sm:text-xl leading-relaxed text-[#111111] font-medium">
                {project.overview}
              </p>
            </div>

            <div className="lg:col-span-6 space-y-6 ag-pd-section">
              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#666666] mb-2">
                  {t("agencyDemo.projectDetail.directionTitle", "Creative Direction")}
                </h3>
                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  {project.creativeDirection}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#666666] mb-2">
                  {t("agencyDemo.projectDetail.approachTitle", "Design Approach")}
                </h3>
                <p className="text-sm sm:text-base text-[#333333] leading-relaxed">
                  {project.designApproach}
                </p>
              </div>
            </div>
          </div>

          {/* Concept Objectives + Visual Highlights */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#111111]/15 p-7 sm:p-9 space-y-5 ag-pd-section">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#666666]">
                {t("agencyDemo.projectDetail.objectivesTitle", "Concept Objectives")}
              </h3>
              <ul className="space-y-3.5">
                {project.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-sm text-[#222222]">
                    <span className="w-5 h-5 bg-[#C6F35A] text-[#111111] flex items-center justify-center shrink-0 mt-0.5">
                      <LuCheck className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-relaxed">{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 bg-[#111111] text-[#F4F1EB] p-7 sm:p-9 space-y-5 ag-pd-section">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#C6F35A]">
                {t("agencyDemo.projectDetail.highlightsTitle", "Visual Highlights")}
              </h3>
              <div className="space-y-4">
                {project.highlights.map((hl, idx) => (
                  <div
                    key={hl}
                    className="border-b border-white/15 pb-3.5 flex items-baseline gap-4"
                  >
                    <span className="font-mono text-xs text-[#C6F35A]">
                      0{idx + 1}
                    </span>
                    <span className="agency-display text-lg font-medium">
                      {hl}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Next Project Navigation */}
          {nextProject && (
            <div className="ag-pd-section pt-12 border-t border-[#111111]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#666666] mb-1">
                  {t("agencyDemo.projectDetail.nextProjectLabel", "Next Concept Project")}
                </p>
                <p className="agency-display text-3xl sm:text-4xl font-bold">
                  {nextProject.number} — {nextProject.name}
                </p>
              </div>
              <Link
                to={`/portfolio/agency-demo/work/${nextProject.id}`}
                data-cursor="project"
                className="group inline-flex items-center gap-2.5 bg-[#111111] text-[#C6F35A] hover:bg-[#222222] px-7 py-4 text-xs font-mono uppercase tracking-[0.16em] font-bold transition-colors self-start sm:self-auto"
              >
                <span>{t("agencyDemo.work.viewProject", "View Project")}</span>
                <LuArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
