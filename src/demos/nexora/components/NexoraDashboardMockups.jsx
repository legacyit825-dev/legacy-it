import React, { useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  LuActivity,
  LuChartColumn,
  LuCircleCheck,
  LuClock,
  LuFolderKanban,
  LuLayoutDashboard,
  LuListChecks,
  LuMessageSquare,
  LuPlus,
  LuSearch,
  LuSettings,
  LuTrendingUp,
  LuUsers,
} from "react-icons/lu";
import {
  gsap,
  NX_EASE,
  NX_QUERIES,
  nxPrefersReducedMotion,
} from "../animations/nexoraGsap";
import { useGsapDashboardAnimation } from "../animations/useNexoraAnimations";

/* ============================================================================
   HERO PRODUCT DASHBOARD MOCKUP (Living Interactive Visual Product Preview)
   ============================================================================ */
export function NexoraHeroDashboard() {
  const { t } = useTranslation();
  const [activeNav, setActiveNav] = useState("overview");
  const [hoveredBarIdx, setHoveredBarIdx] = useState(null);

  const dashRef = useRef(null);
  const headingRef = useRef(null);
  const didSwitchNavRef = useRef(false);

  useGsapDashboardAnimation(dashRef);

  const sidebarItems = [
    { id: "overview", label: t("nexoraDemo.dashboard.nav.overview", "Overview"), icon: LuLayoutDashboard },
    { id: "projects", label: t("nexoraDemo.dashboard.nav.projects", "Projects"), icon: LuFolderKanban },
    { id: "tasks", label: t("nexoraDemo.dashboard.nav.tasks", "Tasks"), icon: LuListChecks },
    { id: "analytics", label: t("nexoraDemo.dashboard.nav.analytics", "Analytics"), icon: LuChartColumn },
    { id: "team", label: t("nexoraDemo.dashboard.nav.team", "Team"), icon: LuUsers },
  ];

  const days = t("nexoraDemo.dashboard.days", {
    returnObjects: true,
    defaultValue: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  });

  const barHeights = [48, 64, 56, 82, 74, 42, 90];
  const sampleTasksPerDay = [14, 19, 17, 24, 22, 12, 27];

  const recentProjects = [
    {
      name: "Mobile App v2.4",
      owner: "Design & iOS",
      progress: 84,
      status: t("nexoraDemo.dashboard.statuses.onTrack", "On Track"),
    },
    {
      name: "Q4 Growth Portal",
      owner: "Web Platform",
      progress: 62,
      status: t("nexoraDemo.dashboard.statuses.inReview", "In Review"),
    },
    {
      name: "Billing API Sync",
      owner: "Core Backend",
      progress: 92,
      status: t("nexoraDemo.dashboard.statuses.almostDone", "Almost Done"),
    },
  ];

  const teamActivity = [
    {
      initials: "MR",
      name: "Maya R.",
      action: t("nexoraDemo.dashboard.actions.a1", "completed Wireframe Audit"),
      time: "12m",
    },
    {
      initials: "JL",
      name: "Jonas L.",
      action: t("nexoraDemo.dashboard.actions.a2", "moved Sprint #14 to QA"),
      time: "34m",
    },
    {
      initials: "SK",
      name: "Sora K.",
      action: t("nexoraDemo.dashboard.actions.a3", "shared Analytics report"),
      time: "1h",
    },
  ];

  const activeNavLabel =
    sidebarItems.find((item) => item.id === activeNav)?.label || activeNav;

  // Subtle view header micro-transition on sidebar tab change
  useLayoutEffect(() => {
    if (!didSwitchNavRef.current) {
      didSwitchNavRef.current = true;
      return undefined;
    }
    if (nxPrefersReducedMotion() || !headingRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0.35, x: -8 },
        {
          opacity: 1,
          x: 0,
          duration: 0.26,
          ease: NX_EASE.micro,
          clearProps: "transform,opacity",
        }
      );
    });

    return () => ctx.revert();
  }, [activeNav]);

  return (
    <div
      ref={dashRef}
      className="rounded-2xl border border-slate-200 bg-white shadow-[0_24px_70px_rgba(15,23,42,0.1)] overflow-hidden text-left"
    >
      {/* Top Browser / App Window Bar */}
      <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
        </div>
        <div className="px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-500 truncate">
          app.nexora-demo.io / workspace
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
          {t("nexoraDemo.dashboard.previewBadge", "Preview UI")}
        </span>
      </div>

      {/* Dashboard Body */}
      <div className="grid grid-cols-12 min-h-[380px] sm:min-h-[420px]">
        {/* Left Sidebar */}
        <aside className="nx-dash-sidebar col-span-4 sm:col-span-3 bg-slate-50/80 border-r border-slate-200 p-3 sm:p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 px-2 py-1.5 mb-4">
              <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
                N
              </div>
              <span className="text-xs font-bold text-slate-900 truncate">
                Nexora HQ
              </span>
            </div>

            <nav className="space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[11px] sm:text-xs font-medium transition-all duration-200 cursor-pointer ${active
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-200/60 hover:text-slate-900"
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="pt-3 border-t border-slate-200 hidden sm:flex items-center gap-2 px-2 text-[11px] text-slate-500">
            <LuSettings className="w-3.5 h-3.5" />
            <span>
              {t("nexoraDemo.dashboard.workspaceSettings", "Workspace Settings")}
            </span>
          </div>
        </aside>

        {/* Main Workspace Canvas */}
        <div className="col-span-8 sm:col-span-9 p-4 sm:p-5 bg-white space-y-4">
          {/* Top Bar */}
          <div className="nx-dash-header flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div ref={headingRef}>
              <h4 className="text-sm font-bold text-slate-900">
                {activeNavLabel}{" "}
                {t("nexoraDemo.dashboard.dashboardSuffix", "Dashboard")}
              </h4>
              <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                <span>
                  {t(
                    "nexoraDemo.dashboard.sprintMeta",
                    "Sample Sprint #14 · Updated just now"
                  )}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-400">
                <LuSearch className="w-3 h-3" />
                <span>{t("nexoraDemo.dashboard.quickSearch", "Quick search...")}</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-semibold transition-colors">
                <LuPlus className="w-3 h-3" />{" "}
                {t("nexoraDemo.dashboard.newTask", "New Task")}
              </span>
            </div>
          </div>

          {/* 3 Overview Stat Cards */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <div className="nx-dash-stat rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-indigo-200 hover:shadow-sm transition-all duration-200 p-2.5 sm:p-3">
              <p className="text-[10px] text-slate-500 font-medium">
                {t("nexoraDemo.dashboard.stats.activeProjects", "Active Projects")}
              </p>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-base sm:text-lg font-bold text-slate-900">14</span>
                <span className="text-[10px] font-semibold text-indigo-600">+3</span>
              </div>
            </div>
            <div className="nx-dash-stat rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-indigo-200 hover:shadow-sm transition-all duration-200 p-2.5 sm:p-3">
              <p className="text-[10px] text-slate-500 font-medium">
                {t("nexoraDemo.dashboard.stats.tasksDone", "Tasks Done")}
              </p>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-base sm:text-lg font-bold text-slate-900">128</span>
                <span className="text-[10px] font-semibold text-emerald-600">85%</span>
              </div>
            </div>
            <div className="nx-dash-stat rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-indigo-200 hover:shadow-sm transition-all duration-200 p-2.5 sm:p-3">
              <p className="text-[10px] text-slate-500 font-medium">
                {t("nexoraDemo.dashboard.stats.sprintVelocity", "Sprint Velocity")}
              </p>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-base sm:text-lg font-bold text-slate-900">
                  42 {t("nexoraDemo.dashboard.stats.velocityUnit", "pts")}
                </span>
                <span className="text-[10px] font-semibold text-indigo-600 inline-flex items-center gap-0.5">
                  <LuTrendingUp className="w-2.5 h-2.5" /> 18%
                </span>
              </div>
            </div>
          </div>

          {/* Activity Chart + Team Activity */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            {/* Activity Chart with SVG Trend Line + Interactive Tooltips */}
            <div className="sm:col-span-7 rounded-xl border border-slate-200 hover:border-indigo-200 transition-colors p-3 relative">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5">
                  <LuActivity className="w-3.5 h-3.5 text-indigo-600" />
                  {t("nexoraDemo.dashboard.weeklyActivity", "Weekly Activity")}
                </span>
                <span className="text-[10px] text-slate-400">
                  {t("nexoraDemo.dashboard.sampleData", "Sample Data")}
                </span>
              </div>

              <div className="relative h-24 pt-4">
                {/* Overlaid Progressive Trend Line */}
                <svg
                  viewBox="0 0 210 60"
                  preserveAspectRatio="none"
                  className="absolute inset-x-2 top-3 h-14 w-[calc(100%-1rem)] pointer-events-none z-10"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 38 L40 26 L72 30 L105 14 L138 19 L170 42 L202 8"
                    className="nx-dash-trend-path"
                    stroke="#6366F1"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="flex items-end gap-2 h-full relative z-20">
                  {barHeights.map((val, idx) => {
                    const dayLabel = (Array.isArray(days) && days[idx]) || idx + 1;
                    const isHovered = hoveredBarIdx === idx;
                    return (
                      <div
                        key={idx}
                        tabIndex={0}
                        onMouseEnter={() => setHoveredBarIdx(idx)}
                        onMouseLeave={() => setHoveredBarIdx(null)}
                        onFocus={() => setHoveredBarIdx(idx)}
                        onBlur={() => setHoveredBarIdx(null)}
                        className="relative flex-1 flex flex-col items-center gap-1 h-full justify-end outline-none cursor-pointer group"
                      >
                        {isHovered && (
                          <div className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 text-white text-[9px] font-semibold px-2 py-0.5 rounded shadow-md pointer-events-none">
                            {dayLabel}: {sampleTasksPerDay[idx]}{" "}
                            {t("nexoraDemo.dashboard.stats.velocityUnit", "pts")}
                          </div>
                        )}
                        <div
                          className={`nx-dash-bar w-full rounded-t-md transition-colors duration-200 ${isHovered
                            ? "bg-indigo-600"
                            : "bg-gradient-to-t from-indigo-600/85 to-violet-400/85"
                            }`}
                          style={{ height: `${val}%` }}
                        />
                        <span className="text-[9px] text-slate-400 group-hover:text-slate-700">
                          {dayLabel}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Team Activity */}
            <div className="sm:col-span-5 rounded-xl border border-slate-200 hover:border-indigo-200 transition-colors p-3 space-y-2.5">
              <span className="text-xs font-semibold text-slate-800 block">
                {t("nexoraDemo.dashboard.teamActivity", "Team Activity")}
              </span>
              <div className="space-y-2">
                {teamActivity.map((act) => (
                  <div
                    key={act.name}
                    className="nx-dash-activity flex items-start gap-2 text-[10px]"
                  >
                    <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center shrink-0 text-[9px]">
                      {act.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-slate-700 leading-snug">
                        <strong className="font-semibold text-slate-900">{act.name}</strong>{" "}
                        {act.action}
                      </p>
                      <span className="text-[9px] text-slate-400">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Projects & Task Progress */}
          <div className="rounded-xl border border-slate-200 hover:border-indigo-200 transition-colors p-3">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold text-slate-800">
                {t(
                  "nexoraDemo.dashboard.recentProjectsTitle",
                  "Recent Projects & Task Progress"
                )}
              </span>
              <span className="text-[10px] text-indigo-600 font-medium">
                {t("nexoraDemo.dashboard.activeCount", "3 Active")}
              </span>
            </div>
            <div className="space-y-2">
              {recentProjects.map((proj) => (
                <div
                  key={proj.name}
                  className="grid grid-cols-12 items-center gap-2 text-[11px]"
                >
                  <div className="col-span-5 sm:col-span-4 truncate font-medium text-slate-800">
                    {proj.name}
                  </div>
                  <div className="col-span-3 hidden sm:block text-slate-500 text-[10px]">
                    {proj.owner}
                  </div>
                  <div className="col-span-5 sm:col-span-3 flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="nx-dash-progress h-full rounded-full bg-indigo-600"
                        style={{ width: `${proj.progress}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {proj.progress}%
                    </span>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700">
                      {proj.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   PRODUCT SHOWCASE PREVIEWS (Distinct Motion Per Story Stage)
   ============================================================================ */
export function NexoraProductShowcasePanel({ activeTab }) {
  const { t } = useTranslation();
  const panelRef = useRef(null);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;

    const mm = gsap.matchMedia();
    mm.add(NX_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        if (activeTab === "projects") {
          gsap.fromTo(
            panel,
            { opacity: 0.4, y: 10 },
            { opacity: 1, y: 0, duration: 0.34, ease: NX_EASE.out, clearProps: "transform,opacity" }
          );
          gsap.fromTo(
            ".nx-tab-stagger",
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.42,
              stagger: 0.08,
              ease: NX_EASE.out,
              clearProps: "transform,opacity",
            }
          );
        } else if (activeTab === "workspace") {
          gsap.fromTo(
            panel,
            { opacity: 0.4, x: 10 },
            { opacity: 1, x: 0, duration: 0.34, ease: NX_EASE.out, clearProps: "transform,opacity" }
          );
          gsap.fromTo(
            ".nx-tab-stagger",
            { x: -14, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.44,
              stagger: 0.08,
              ease: NX_EASE.out,
              clearProps: "transform,opacity",
            }
          );
        } else {
          gsap.fromTo(
            panel,
            { opacity: 0.4, scale: 0.985 },
            { opacity: 1, scale: 1, duration: 0.36, ease: NX_EASE.out, clearProps: "transform,opacity" }
          );
          gsap.fromTo(
            ".nx-tab-stagger",
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.4,
              stagger: 0.06,
              ease: NX_EASE.out,
              clearProps: "transform,opacity",
            }
          );
          gsap.fromTo(
            ".nx-analytics-bar",
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.8,
              stagger: 0.08,
              delay: 0.14,
              ease: NX_EASE.reveal,
              clearProps: "transform",
            }
          );
        }
      }, panel);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [activeTab]);

  if (activeTab === "projects") {
    const columns = [
      {
        title: t("nexoraDemo.dashboard.showcase.cols.planned", "Planned"),
        count: 3,
        cards: [
          { title: "Onboarding Checklist UI", tag: "Design", due: "May 14" },
          { title: "Webhook Retry Queue", tag: "Backend", due: "May 18" },
        ],
      },
      {
        title: t("nexoraDemo.dashboard.showcase.cols.inProgress", "In Progress"),
        count: 2,
        cards: [
          { title: "Analytics Export CSV", tag: "Frontend", due: "May 12" },
          { title: "Role Permissions Matrix", tag: "Security", due: "May 15" },
        ],
      },
      {
        title: t("nexoraDemo.dashboard.showcase.cols.completed", "Completed"),
        count: 4,
        cards: [
          { title: "Workspace Search Bar", tag: "UI/UX", due: "Done" },
          { title: "Mobile Nav Drawer", tag: "Responsive", due: "Done" },
        ],
      },
    ];

    return (
      <div ref={panelRef} className="p-5 sm:p-7 bg-slate-50/70 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900">
              {t(
                "nexoraDemo.dashboard.showcase.roadmapTitle",
                "Product Roadmap — Sprint Board"
              )}
            </h4>
            <p className="text-xs text-slate-500">
              {t(
                "nexoraDemo.dashboard.showcase.roadmapSub",
                "Visual milestone and Kanban tracking across engineering & design"
              )}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600">
            {t("nexoraDemo.dashboard.showcase.sampleCount", "Sample View · 9 Tasks")}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {columns.map((col) => (
            <div
              key={col.title}
              className="nx-tab-stagger rounded-xl bg-white border border-slate-200 p-3.5 space-y-3"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-800 pb-2 border-b border-slate-100">
                <span>{col.title}</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px]">
                  {col.count}
                </span>
              </div>
              <div className="space-y-2.5">
                {col.cards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-lg border border-slate-200 bg-slate-50/60 p-3 space-y-2 transition-colors hover:border-indigo-300"
                  >
                    <p className="text-xs font-semibold text-slate-900">
                      {card.title}
                    </p>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-medium">
                        {card.tag}
                      </span>
                      <span className="text-slate-500 inline-flex items-center gap-1">
                        <LuClock className="w-3 h-3" /> {card.due}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === "workspace") {
    return (
      <div
        ref={panelRef}
        className="p-5 sm:p-7 bg-slate-50/70 grid grid-cols-1 lg:grid-cols-12 gap-5"
      >
        {/* Shared Discussion Thread */}
        <div className="nx-tab-stagger lg:col-span-7 rounded-xl bg-white border border-slate-200 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <LuMessageSquare className="w-4 h-4 text-indigo-600" />
              <h4 className="text-sm font-bold text-slate-900">
                {t("nexoraDemo.dashboard.showcase.threadTitle", "#product-launch Thread")}
              </h4>
            </div>
            <span className="text-[11px] text-slate-500">
              {t("nexoraDemo.dashboard.showcase.collaborators", "4 Collaborators")}
            </span>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex gap-3">
              <span className="w-7 h-7 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">
                MR
              </span>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex-1">
                <div className="flex justify-between mb-1">
                  <strong className="text-slate-900">Maya R. (Sample)</strong>
                  <span className="text-[10px] text-slate-400">10:14 AM</span>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Uploaded the updated onboarding flow specs and linked the staging checklist for review.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <span className="w-7 h-7 rounded-full bg-violet-600 text-white font-bold flex items-center justify-center shrink-0 text-[10px]">
                JL
              </span>
              <div className="bg-indigo-50/60 border border-indigo-100 rounded-xl p-3 flex-1">
                <div className="flex justify-between mb-1">
                  <strong className="text-slate-900">Jonas L. (Sample)</strong>
                  <span className="text-[10px] text-slate-400">10:22 AM</span>
                </div>
                <p className="text-slate-700 leading-relaxed">
                  Automated deployment checks passed — ready for QA sign-off.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Active Members & Shared Files */}
        <div className="lg:col-span-5 space-y-4">
          <div className="nx-tab-stagger rounded-xl bg-white border border-slate-200 p-4 space-y-3">
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              {t("nexoraDemo.dashboard.showcase.teamOnline", "Team Online (Sample)")}
            </h5>
            <div className="space-y-2.5 text-xs">
              {[
                { name: "Maya R.", role: "Product Design", color: "bg-indigo-100 text-indigo-700" },
                { name: "Jonas L.", role: "Frontend Lead", color: "bg-violet-100 text-violet-700" },
                { name: "Sora K.", role: "Data & Ops", color: "bg-sky-100 text-sky-700" },
              ].map((member) => (
                <div key={member.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-6 h-6 rounded-full font-bold text-[10px] flex items-center justify-center ${member.color}`}
                    >
                      {member.name.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{member.name}</p>
                      <p className="text-[10px] text-slate-500">{member.role}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {t("nexoraDemo.dashboard.showcase.activeLabel", "Active")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="nx-tab-stagger rounded-xl bg-white border border-slate-200 p-4 space-y-2 text-xs">
            <h5 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
              {t("nexoraDemo.dashboard.showcase.pinnedTitle", "Pinned Deliverables")}
            </h5>
            <div className="flex items-center gap-2 text-slate-700">
              <LuCircleCheck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span>Q4 Launch Checklist.md</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700">
              <LuCircleCheck className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span>Design_Tokens_v2.fig</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // "analytics" tab
  const kpis = t("nexoraDemo.dashboard.showcase.kpis", {
    returnObjects: true,
    defaultValue: [
      { label: "Avg. Cycle Time", value: "2.4 Days", delta: "-14% vs last sprint" },
      { label: "On-Time Completion", value: "91.2%", delta: "Sample benchmark" },
      { label: "Automation Saves", value: "18 hrs/wk", delta: "Workflow rules active" },
    ],
  });

  const deptBars = [
    { label: "Engineering", pct: 88, tasks: "64/72" },
    { label: "Product Design", pct: 76, tasks: "38/50" },
    { label: "Operations", pct: 94, tasks: "47/50" },
    { label: "Growth", pct: 68, tasks: "27/40" },
  ];

  const tasksWord = t("nexoraDemo.dashboard.showcase.tasksWord", "tasks");

  return (
    <div ref={panelRef} className="p-5 sm:p-7 bg-slate-50/70 space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {(Array.isArray(kpis) ? kpis : []).map((kpi) => (
          <div
            key={kpi.label}
            className="nx-tab-stagger rounded-xl bg-white border border-slate-200 hover:border-indigo-200 transition-colors p-4"
          >
            <p className="text-xs text-slate-500">{kpi.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{kpi.value}</p>
            <p className="text-[11px] font-medium text-indigo-600 mt-1">{kpi.delta}</p>
          </div>
        ))}
      </div>

      <div className="nx-tab-stagger rounded-xl bg-white border border-slate-200 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold text-slate-900">
            {t(
              "nexoraDemo.dashboard.showcase.breakdownTitle",
              "Team Delivery Breakdown (Sample Data)"
            )}
          </h4>
          <span className="text-xs text-slate-500">
            {t("nexoraDemo.dashboard.showcase.currentQuarter", "Current Quarter")}
          </span>
        </div>
        <div className="space-y-3">
          {deptBars.map((d) => (
            <div key={d.label} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-800">{d.label}</span>
                <span className="text-slate-500">
                  {d.tasks} {tasksWord} ({d.pct}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="nx-analytics-bar h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500"
                  style={{ width: `${d.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
