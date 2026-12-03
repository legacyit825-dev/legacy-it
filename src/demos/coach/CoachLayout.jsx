import React, { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import CoachNavbar from "./components/CoachNavbar";
import CoachFooter from "./components/CoachFooter";
import { useCoachPageTransition } from "./animations/coachGsap";
import "./coach.css";

export default function CoachLayout() {
  const { pathname } = useLocation();
  const pageContainerRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  useCoachPageTransition(pageContainerRef, pathname);

  return (
    <div className="coach-root min-h-screen flex flex-col bg-[#F7F4EE] text-[#22211F] selection:bg-[#B69A68]/30 selection:text-[#22211F]">
      <CoachNavbar />
      <main ref={pageContainerRef} className="flex-1 w-full">
        <Outlet />
      </main>
      <CoachFooter />
    </div>
  );
}
