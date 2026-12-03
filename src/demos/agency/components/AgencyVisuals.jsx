import React from "react";
import { agencyMedia } from "../data/agencyData";

/**
 * Kinetic architectural composition for FORME STUDIO's opening Hero section.
 */
export function AgencyHeroVisual() {
  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[430px] bg-[#161616] border border-white/15 overflow-hidden flex items-center justify-center">
      {/* Fine Architectural Grid */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Sculptural Concentric Rings & Electric Lime Axis */}
      <svg
        viewBox="0 0 440 440"
        className="ag-hero-orbit w-72 h-72 sm:w-96 sm:h-96 relative z-10"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="220"
          cy="220"
          r="176"
          stroke="#FFFFFF"
          strokeOpacity="0.16"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <circle
          cx="220"
          cy="220"
          r="128"
          stroke="#C6F35A"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        <rect
          x="130"
          y="130"
          width="180"
          height="180"
          stroke="#F4F1EB"
          strokeOpacity="0.35"
          strokeWidth="1"
          transform="rotate(18 220 220)"
        />
        <circle cx="220" cy="220" r="46" fill="#C6F35A" />
        <path
          d="M220 20V420M20 220H420"
          stroke="#FFFFFF"
          strokeOpacity="0.14"
          strokeWidth="1"
        />
      </svg>

      {/* Editorial Coordinate Tags */}
      <div className="ag-hero-float absolute top-5 left-5 right-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#929292]">
        <span>SYS // 001-ARCHIVE</span>
        <span className="text-[#C6F35A]">● CONCEPT STUDIO</span>
      </div>

      <div className="ag-hero-float absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
        <div className="bg-[#111111]/90 border border-white/15 px-3.5 py-2 backdrop-blur-xs">
          <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#929292]">
            Art Direction
          </p>
          <p className="agency-display text-xs sm:text-sm font-semibold text-[#F4F1EB] mt-0.5">
            BRAND · WEB · MOTION
          </p>
        </div>
        <span className="agency-display text-4xl sm:text-5xl font-bold text-white/15 select-none leading-none">
          05
        </span>
      </div>
    </div>
  );
}

/**
 * Art-directed project visuals for each of the 5 fictional FORME STUDIO concepts.
 */
export function AgencyProjectVisual({ project, className = "" }) {
  if (!project) return null;

  if (project.visualType === "nova-photo") {
    return (
      <div className={`relative overflow-hidden bg-[#E9E3D8] ${className}`}>
        <img
          src={agencyMedia.novaBrandPhoto}
          alt="NOVA Brand Identity Concept"
          loading="lazy"
          className="ag-proj-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-[#111111] text-[#F4F1EB] px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em]">
          01 // NOVA IDENTITY
        </div>
      </div>
    );
  }

  if (project.visualType === "atelier-editorial") {
    return (
      <div
        className={`relative overflow-hidden bg-[#1A1A1A] grid grid-cols-12 ${className}`}
      >
        <div className="col-span-7 h-full overflow-hidden">
          <img
            src={agencyMedia.atelierEditorialPhoto}
            alt="ATELIER Lookbook Concept"
            loading="lazy"
            className="ag-proj-img w-full h-full object-cover grayscale contrast-110 transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="col-span-5 h-full bg-[#F4F1EB] text-[#111111] p-4 sm:p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start text-[10px] font-mono uppercase tracking-widest text-[#666]">
            <span>ATELIER</span>
            <span>FW/26</span>
          </div>
          <div className="aspect-[3/4] overflow-hidden border border-[#111111]/10">
            <img
              src={agencyMedia.atelierCoatPhoto}
              alt="ATELIER Coat Detail"
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="flex justify-between items-center text-[10px] font-semibold uppercase tracking-wider border-t border-[#111111]/15 pt-2">
            <span>Monograph</span>
            <span>↗</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "orbit-ui") {
    return (
      <div
        className={`relative overflow-hidden bg-[#141414] border border-white/10 p-5 sm:p-7 flex flex-col justify-between ${className}`}
      >
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, rgba(198,243,90,0.35), transparent 55%)",
          }}
        />
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3 text-[10px] font-mono text-[#929292]">
          <span>ORBIT.SYS // WORKSPACE UI</span>
          <span className="px-2 py-0.5 bg-[#C6F35A] text-[#111111] font-bold">
            99.99%
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-12 gap-3 my-4 items-center">
          <div className="col-span-5 bg-[#1D1D1D] border border-white/10 p-3.5 space-y-2">
            <p className="text-[9px] font-mono uppercase text-[#929292]">
              Latency Mesh
            </p>
            <p className="agency-display text-2xl sm:text-3xl font-bold text-[#C6F35A]">
              14.2ms
            </p>
            <div className="h-1 bg-white/10 overflow-hidden">
              <div className="w-4/5 h-full bg-[#C6F35A]" />
            </div>
          </div>
          <div className="col-span-7 bg-[#1D1D1D] border border-white/10 p-3.5 flex items-end gap-1.5 h-28">
            {[40, 62, 50, 84, 72, 96, 68, 90, 78].map((h, i) => (
              <div
                key={i}
                className={`flex-1 transition-all duration-500 ${
                  i === 5 ? "bg-[#C6F35A]" : "bg-white/25 group-hover:bg-white/45"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#F4F1EB]/75 pt-2 border-t border-white/10">
          <span>CLUSTER: ZRH-01 / LDN-04</span>
          <span className="text-[#C6F35A]">LIVE TELEMETRY CONCEPT</span>
        </div>
      </div>
    );
  }

  if (project.visualType === "verve-campaign") {
    return (
      <div
        className={`relative overflow-hidden bg-[#C6F35A] text-[#111111] p-6 sm:p-8 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] font-bold border-b border-[#111111]/20 pb-3">
          <span>VERVE CITRUS SPRITZ</span>
          <span>OOH CAMPAIGN // 04</span>
        </div>

        <div className="my-4 grid grid-cols-12 items-center gap-4">
          <div className="col-span-8">
            <p className="agency-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.88]">
              CRISP.
              <br />
              LOUD.
              <br />
              PURE.
            </p>
          </div>
          <div className="col-span-4 flex justify-center">
            <svg
              viewBox="0 0 90 150"
              className="w-20 sm:w-24 h-auto transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105"
              fill="none"
              aria-hidden="true"
            >
              <rect x="28" y="8" width="34" height="12" rx="2" fill="#111111" />
              <path
                d="M28 20L18 46V134C18 139.5 22.5 144 28 144H62C67.5 144 72 139.5 72 134V46L62 20H28Z"
                fill="#111111"
              />
              <rect x="24" y="64" width="42" height="52" fill="#F4F1EB" />
              <circle cx="45" cy="90" r="11" fill="#C6F35A" />
            </svg>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] pt-3 border-t border-[#111111]/20">
          <span>BOTANICAL SPARKLING</span>
          <span className="bg-[#111111] text-[#C6F35A] px-2.5 py-0.5 font-bold">
            BATCH 26
          </span>
        </div>
      </div>
    );
  }

  // "mono-architecture"
  return (
    <div
      className={`relative overflow-hidden bg-[#EAE5DB] text-[#111111] grid grid-cols-12 ${className}`}
    >
      <div className="col-span-8 h-full overflow-hidden">
        <img
          src={agencyMedia.cafeLightPhoto}
          alt="MONO Minimalist Architecture Studio Concept"
          loading="lazy"
          className="ag-proj-img w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="col-span-4 bg-[#F4F1EB] p-4 sm:p-6 flex flex-col justify-between border-l border-[#111111]/15">
        <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#666]">
          ELEVATION 05
        </span>
        <div>
          <p className="agency-display text-2xl sm:text-3xl font-bold tracking-tight">
            MONO
          </p>
          <p className="text-[11px] text-[#555] mt-1 leading-snug">
            Concrete &amp; Light Archive
          </p>
        </div>
        <svg viewBox="0 0 80 44" className="w-full h-auto" fill="none" aria-hidden="true">
          <rect x="2" y="18" width="54" height="24" stroke="#111111" strokeWidth="1.4" />
          <rect x="28" y="4" width="50" height="22" stroke="#111111" strokeWidth="1.4" />
        </svg>
      </div>
    </div>
  );
}
