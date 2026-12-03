import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowUpRight,
  LuShoppingBag,
  LuSearch,
} from "react-icons/lu";
import "../../demos/modora/modora.css";
import { modoraMedia, modoraProducts } from "../../demos/modora/data/products";
import "../../demos/cafe/cafe.css";
import { cafeMedia, cafeMenuItems } from "../../demos/cafe/data/cafeData";
import "../../demos/agency/agency.css";
import { agencyMedia } from "../../demos/agency/data/agencyData";
import "../../demos/coach/coach.css";
import { coachMedia, coachPrograms } from "../../demos/coach/data/coachData";

/* ============================================================================
   1. FEATURED E-COMMERCE INTERACTIVE DESKTOP + MOBILE SHOWCASE MOCKUP
   ============================================================================ */
export function ModoraShowcaseMockup() {
  const { t } = useTranslation();
  const [activeView, setActiveView] = useState("home");

  const tabs = [
    {
      id: "home",
      label: t("portfolioPage.featured.previewTabs.home", "Homepage"),
      livePath: "/portfolio/ecommerce-demo",
    },
    {
      id: "listing",
      label: t("portfolioPage.featured.previewTabs.listing", "Product Listing"),
      livePath: "/portfolio/ecommerce-demo/shop",
    },
    {
      id: "detail",
      label: t("portfolioPage.featured.previewTabs.detail", "Product Detail"),
      livePath: "/portfolio/ecommerce-demo/product/structured-wool-overcoat",
    },
    {
      id: "cart",
      label: t("portfolioPage.featured.previewTabs.cart", "Shopping Cart"),
      livePath: "/portfolio/ecommerce-demo/cart",
    },
  ];

  const currentTab = tabs.find((tab) => tab.id === activeView) || tabs[0];
  const sampleProducts = modoraProducts.slice(0, 4);
  const heroProd = modoraProducts[0];

  return (
    <div className="space-y-5">
      {/* Interactive View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-white/[0.04] border border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${activeView === tab.id
                ? "bg-cyan-400 text-slate-950 font-semibold shadow-sm"
                : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          to={currentTab.livePath}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <span>{t("portfolioPage.featured.openView", "Open Live View")}</span>
          <LuArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Desktop + Overlapping Mobile Mockup Stage */}
      <div className="relative pb-6 lg:pb-8 lg:pr-10">
        {/* DESKTOP BROWSER MOCKUP */}
        <div className="rounded-2xl border border-white/15 bg-[#0e1424] shadow-[0_25px_70px_rgba(0,0,0,0.65)] overflow-hidden">
          {/* Browser Chrome */}
          <div className="px-4 py-2.5 bg-[#0a0f1d] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="px-3 py-1 rounded-md bg-white/[0.05] text-[10px] font-mono text-slate-400 truncate max-w-[220px] sm:max-w-xs">
              modora.store{currentTab.livePath.replace("/portfolio/ecommerce-demo", "") || "/"}
            </div>
            <span className="text-[10px] font-mono text-cyan-400/80 hidden sm:inline">
              {t("portfolioPage.featured.desktopLabel", "Desktop Storefront")}
            </span>
          </div>

          {/* Scoped Warm Minimalist MODORA Screen */}
          <div className="bg-[#FAF8F5] text-[#161513] min-h-[340px] sm:min-h-[390px] flex flex-col">
            {/* Mini MODORA Navbar */}
            <div className="px-4 sm:px-6 h-11 border-b border-[#E6DFD3] flex items-center justify-between text-[10px]">
              <div className="hidden sm:flex items-center gap-3 uppercase tracking-wider text-[#6C665D]">
                <span className={activeView === "home" ? "text-[#161513] font-semibold" : ""}>
                  Home
                </span>
                <span className={activeView === "listing" ? "text-[#161513] font-semibold" : ""}>
                  Shop
                </span>
                <span>Collections</span>
              </div>
              <span className="modora-serif text-base font-semibold tracking-[0.18em]">
                MODORA
              </span>
              <div className="flex items-center gap-2.5 text-[#161513]">
                <LuSearch className="w-3.5 h-3.5" />
                <span className="inline-flex items-center gap-1">
                  <LuShoppingBag className="w-3.5 h-3.5" />
                  <span className="px-1.5 py-0.2 rounded-full bg-[#161513] text-[#FAF8F5] text-[9px]">
                    2
                  </span>
                </span>
              </div>
            </div>

            {/* Active View Body */}
            {activeView === "home" && (
              <div className="flex-1 flex flex-col">
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img
                    src={modoraMedia.heroEditorial}
                    alt="MODORA Storefront Hero"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#161513]/65 via-[#161513]/25 to-transparent flex items-center px-6">
                    <div className="text-[#FAF8F5] max-w-xs">
                      <p className="text-[8px] uppercase tracking-[0.2em] text-[#E6DFD3] mb-1">
                        Style That Moves With You
                      </p>
                      <h4 className="modora-serif text-xl sm:text-2xl font-medium leading-tight mb-2">
                        Everyday Apparel, Footwear &amp; Home Objects.
                      </h4>
                      <span className="inline-block bg-[#FAF8F5] text-[#161513] px-3 py-1.5 text-[9px] uppercase tracking-wider font-semibold">
                        Shop Collection
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-4 sm:p-5 grid grid-cols-4 gap-3 bg-[#FAF8F5]">
                  {sampleProducts.map((p) => (
                    <div key={p.id} className="space-y-1">
                      <div className="aspect-[3/4] bg-[#F2EDE5] overflow-hidden">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="text-[9px] font-medium truncate">{p.name}</p>
                      <p className="text-[9px] text-[#6C665D]">${p.price}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === "listing" && (
              <div className="p-4 sm:p-6 flex-1 space-y-4">
                <div className="flex items-center justify-between border-b border-[#E6DFD3] pb-2.5">
                  <div>
                    <p className="modora-serif text-lg font-medium">All Products</p>
                    <p className="text-[9px] text-[#6C665D]">Curated minimalist capsule</p>
                  </div>
                  <div className="flex gap-1.5 text-[9px]">
                    {["All", "Clothing", "Accessories", "Footwear"].map((c, i) => (
                      <span
                        key={c}
                        className={`px-2 py-1 border ${i === 0
                          ? "bg-[#161513] text-[#FAF8F5] border-[#161513]"
                          : "border-[#E6DFD3] text-[#6C665D]"
                          }`}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {sampleProducts.map((p) => (
                    <div key={p.id} className="space-y-1.5">
                      <div className="relative aspect-[3/4] bg-[#F2EDE5] overflow-hidden">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-full h-full object-cover"
                        />
                        {p.badge && (
                          <span className="absolute top-1.5 left-1.5 bg-[#161513] text-white text-[7px] px-1.5 py-0.5 uppercase tracking-wider">
                            {p.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] font-medium truncate">{p.name}</p>
                      <div className="flex items-center justify-between text-[9px]">
                        <span className="text-[#6C665D]">${p.price}</span>
                        <span className="px-1.5 py-0.5 border border-[#161513] text-[8px] uppercase">
                          + Add
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === "detail" && (
              <div className="p-5 sm:p-6 flex-1 grid grid-cols-12 gap-5 items-center">
                <div className="col-span-5 aspect-[3/4] bg-[#F2EDE5] overflow-hidden">
                  <img
                    src={heroProd.images[0]}
                    alt={heroProd.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-7 space-y-3">
                  <p className="text-[9px] uppercase tracking-[0.16em] text-[#8E7B62]">
                    {heroProd.category}
                  </p>
                  <h4 className="modora-serif text-xl sm:text-2xl font-medium leading-tight">
                    {heroProd.name}
                  </h4>
                  <p className="text-sm font-semibold">${heroProd.price}</p>
                  <p className="text-[10px] text-[#5E584F] leading-relaxed line-clamp-3">
                    {heroProd.description}
                  </p>
                  <div className="flex gap-1.5 pt-1">
                    {heroProd.sizes.map((s, idx) => (
                      <span
                        key={s}
                        className={`px-2 py-1 text-[9px] border ${idx === 1
                          ? "bg-[#161513] text-white border-[#161513]"
                          : "border-[#DFD7C9] text-[#161513]"
                          }`}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                  <div className="pt-1">
                    <span className="inline-block bg-[#161513] text-[#FAF8F5] px-5 py-2 text-[9px] uppercase tracking-[0.14em] font-semibold">
                      Add to Cart — ${heroProd.price}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeView === "cart" && (
              <div className="p-5 sm:p-6 flex-1 grid grid-cols-12 gap-5">
                <div className="col-span-7 space-y-3">
                  <h4 className="modora-serif text-lg font-medium border-b border-[#E6DFD3] pb-2">
                    Shopping Bag (2)
                  </h4>
                  {modoraProducts.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 pb-2.5 border-b border-[#EFEAE2]"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-11 h-14 object-cover bg-[#F2EDE5]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-medium truncate">{item.name}</p>
                        <p className="text-[9px] text-[#6C665D]">Size M · Qty 1</p>
                      </div>
                      <p className="text-[10px] font-semibold">${item.price}</p>
                    </div>
                  ))}
                </div>
                <div className="col-span-5 bg-[#F2EDE5] border border-[#E6DFD3] p-4 flex flex-col justify-between">
                  <div className="space-y-2 text-[10px]">
                    <p className="modora-serif text-base font-medium">Summary</p>
                    <div className="flex justify-between text-[#5E584F]">
                      <span>Subtotal</span>
                      <span>$413</span>
                    </div>
                    <div className="flex justify-between text-[#5E584F]">
                      <span>Shipping</span>
                      <span>Complimentary</span>
                    </div>
                    <div className="flex justify-between font-semibold pt-2 border-t border-[#DCD3C4]">
                      <span>Total</span>
                      <span>$413</span>
                    </div>
                  </div>
                  <span className="mt-4 block text-center bg-[#161513] text-[#FAF8F5] py-2 text-[9px] uppercase tracking-wider font-semibold">
                    Proceed to Checkout
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE WEBSITE MOCKUP (Overlapping Bottom Right on Desktop, Stacked on Mobile) */}
        <div className="mt-5 lg:mt-0 lg:absolute lg:-bottom-2 lg:right-0 w-48 sm:w-52 mx-auto lg:mx-0 rounded-[24px] border-[3px] border-slate-700/90 bg-[#0b101d] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
          <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-1.5" />
          <div className="rounded-[18px] overflow-hidden bg-[#FAF8F5] text-[#161513]">
            <div className="px-3 py-2 border-b border-[#E6DFD3] flex items-center justify-between">
              <span className="modora-serif text-xs font-semibold tracking-[0.16em]">
                MODORA
              </span>
              <span className="inline-flex items-center gap-1 text-[9px]">
                <LuShoppingBag className="w-3 h-3" />
                <span>2</span>
              </span>
            </div>

            {activeView === "cart" ? (
              <div className="p-2.5 space-y-2">
                <p className="modora-serif text-xs font-medium">Your Bag</p>
                <div className="flex gap-2 items-center bg-[#F2EDE5] p-1.5">
                  <img
                    src={heroProd.images[0]}
                    alt={heroProd.name}
                    className="w-8 h-10 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[8px] font-medium truncate">{heroProd.name}</p>
                    <p className="text-[8px] text-[#6C665D]">${heroProd.price}</p>
                  </div>
                </div>
                <div className="bg-[#161513] text-[#FAF8F5] text-center py-1.5 text-[8px] uppercase tracking-wider">
                  Checkout · $413
                </div>
              </div>
            ) : activeView === "detail" ? (
              <div className="p-2.5 space-y-2">
                <div className="aspect-[4/4] bg-[#F2EDE5] overflow-hidden">
                  <img
                    src={heroProd.images[0]}
                    alt={heroProd.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[9px] font-medium truncate">{heroProd.name}</p>
                <div className="bg-[#161513] text-[#FAF8F5] text-center py-1.5 text-[8px] uppercase tracking-wider">
                  Add to Bag · ${heroProd.price}
                </div>
              </div>
            ) : (
              <div>
                <div className="relative h-24 overflow-hidden">
                  <img
                    src={modoraMedia.heroEditorial}
                    alt="MODORA Mobile"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/35 flex items-end p-2">
                    <span className="modora-serif text-xs text-white leading-tight">
                      Everyday Essentials.
                    </span>
                  </div>
                </div>
                <div className="p-2 grid grid-cols-2 gap-1.5">
                  {sampleProducts.slice(0, 2).map((p) => (
                    <div key={p.id}>
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full aspect-[3/4] object-cover bg-[#F2EDE5]"
                      />
                      <p className="text-[8px] truncate mt-0.5">{p.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   2. FEATURED SAAS LANDING PAGE INTERACTIVE DESKTOP + MOBILE SHOWCASE (NEXORA)
   ============================================================================ */
export function NexoraShowcaseMockup() {
  const { t } = useTranslation();
  const [activeView, setActiveView] = useState("hero");

  const tabs = [
    {
      id: "hero",
      label: t("portfolioPage.saasFeatured.previewTabs.hero", "Hero & Dashboard"),
    },
    {
      id: "showcase",
      label: t("portfolioPage.saasFeatured.previewTabs.showcase", "Workspace Views"),
    },
    {
      id: "pricing",
      label: t("portfolioPage.saasFeatured.previewTabs.pricing", "Sample Pricing"),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Interactive View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-white/[0.04] border border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${activeView === tab.id
                ? "bg-cyan-400 text-slate-950 font-semibold shadow-sm"
                : "text-slate-300 hover:text-white hover:bg-white/[0.05]"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          to="/portfolio/saas-demo"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <span>{t("portfolioPage.featured.openView", "Open Live View")}</span>
          <LuArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Desktop + Overlapping Mobile Mockup Stage */}
      <div className="relative pb-6 lg:pb-8 lg:pr-10">
        {/* DESKTOP BROWSER MOCKUP */}
        <div className="rounded-2xl border border-white/15 bg-[#0e1424] shadow-[0_25px_70px_rgba(0,0,0,0.65)] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#0a0f1d] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="px-3 py-1 rounded-md bg-white/[0.05] text-[10px] font-mono text-slate-400 truncate max-w-[220px] sm:max-w-xs">
              nexora-saas.demo/
            </div>
            <span className="text-[10px] font-mono text-cyan-400/80 hidden sm:inline">
              {t("portfolioPage.saasFeatured.desktopLabel", "Desktop SaaS Landing")}
            </span>
          </div>

          {/* Scoped Clean Light NEXORA Screen */}
          <div className="bg-white text-slate-900 min-h-[340px] sm:min-h-[390px] flex flex-col">
            {/* Mini NEXORA Navbar */}
            <div className="px-4 sm:px-6 h-11 border-b border-slate-200 flex items-center justify-between text-[10px]">
              <div className="flex items-center gap-1.5 font-extrabold tracking-tight text-slate-900">
                <span className="w-4 h-4 rounded bg-indigo-600 text-white flex items-center justify-center text-[9px]">
                  N
                </span>
                <span>NEXORA</span>
              </div>
              <div className="hidden sm:flex items-center gap-3 text-slate-500 font-medium">
                <span>Product</span>
                <span>Features</span>
                <span>Pricing</span>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold text-[9px]">
                Start Free Trial
              </span>
            </div>

            {activeView === "hero" && (
              <div className="p-4 sm:p-5 flex-1 bg-gradient-to-b from-slate-50 to-white space-y-4">
                <div className="text-center max-w-md mx-auto space-y-1.5">
                  <h4 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                    Everything Your Team Needs to Work Together.
                  </h4>
                  <div className="flex justify-center gap-2 pt-1">
                    <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-[9px] font-semibold">
                      Start Free Trial
                    </span>
                    <span className="px-3 py-1 rounded-lg border border-slate-200 text-slate-700 text-[9px] font-semibold">
                      Explore Features
                    </span>
                  </div>
                </div>

                {/* Mini Dashboard Card */}
                <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-xs grid grid-cols-12 gap-2.5">
                  <div className="col-span-3 bg-slate-50 rounded-lg p-2 space-y-1.5 text-[8px] text-slate-600">
                    <div className="px-1.5 py-1 rounded bg-indigo-600 text-white font-semibold">
                      Overview
                    </div>
                    <div className="px-1.5 py-0.5">Projects</div>
                    <div className="px-1.5 py-0.5">Analytics</div>
                    <div className="px-1.5 py-0.5">Team</div>
                  </div>
                  <div className="col-span-9 space-y-2">
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { l: "Projects", v: "14" },
                        { l: "Tasks Done", v: "128" },
                        { l: "Velocity", v: "+18%" },
                      ].map((k) => (
                        <div key={k.l} className="bg-slate-50 border border-slate-100 rounded p-1.5">
                          <p className="text-[7px] text-slate-500">{k.l}</p>
                          <p className="text-[11px] font-bold text-slate-900">{k.v}</p>
                        </div>
                      ))}
                    </div>
                    <div className="h-16 bg-slate-50 border border-slate-100 rounded p-2 flex items-end gap-1.5">
                      {[45, 65, 55, 80, 72, 92].map((h, idx) => (
                        <div
                          key={idx}
                          className="flex-1 rounded-t bg-gradient-to-t from-indigo-600 to-violet-400"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeView === "showcase" && (
              <div className="p-4 sm:p-5 flex-1 bg-slate-50 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-slate-900">
                    Workspace &amp; Kanban Roadmap
                  </p>
                  <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[9px] font-semibold">
                    3 Modules
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { col: "Planned", item: "Onboarding Checklist", tag: "Design" },
                    { col: "In Progress", item: "Analytics CSV Export", tag: "Frontend" },
                    { col: "Completed", item: "Workspace Search", tag: "UI/UX" },
                  ].map((c) => (
                    <div key={c.col} className="bg-white border border-slate-200 rounded-lg p-2.5 space-y-2">
                      <p className="text-[9px] font-bold text-slate-700 border-b border-slate-100 pb-1">
                        {c.col}
                      </p>
                      <div className="bg-slate-50 border border-slate-100 rounded p-2 space-y-1">
                        <p className="text-[9px] font-semibold text-slate-900">{c.item}</p>
                        <span className="inline-block px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[8px]">
                          {c.tag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === "pricing" && (
              <div className="p-4 sm:p-5 flex-1 bg-slate-50 space-y-3">
                <div className="text-center">
                  <p className="text-xs font-bold text-slate-900">
                    Sample SaaS Pricing Tiers
                  </p>
                  <p className="text-[9px] text-slate-500">
                    Monthly / Yearly billing toggle
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { name: "Starter", price: "Free", highlight: false },
                    { name: "Professional", price: "$19/mo", highlight: true },
                    { name: "Business", price: "$49/mo", highlight: false },
                  ].map((plan) => (
                    <div
                      key={plan.name}
                      className={`rounded-xl bg-white p-3 space-y-2 ${plan.highlight
                        ? "border-2 border-indigo-600 shadow-sm"
                        : "border border-slate-200"
                        }`}
                    >
                      <p className="text-[10px] font-bold text-slate-900">{plan.name}</p>
                      <p className="text-sm font-extrabold text-indigo-600">{plan.price}</p>
                      <div className="h-1.5 w-3/4 bg-slate-100 rounded" />
                      <div className="h-1.5 w-1/2 bg-slate-100 rounded" />
                      <div
                        className={`text-center py-1 rounded text-[8px] font-semibold ${plan.highlight
                          ? "bg-indigo-600 text-white"
                          : "bg-slate-900 text-white"
                          }`}
                      >
                        Select
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE WEBSITE MOCKUP */}
        <div className="mt-5 lg:mt-0 lg:absolute lg:-bottom-2 lg:right-0 w-48 sm:w-52 mx-auto lg:mx-0 rounded-[24px] border-[3px] border-slate-700/90 bg-[#0b101d] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
          <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-1.5" />
          <div className="rounded-[18px] overflow-hidden bg-white text-slate-900">
            <div className="px-3 py-2 border-b border-slate-200 flex items-center justify-between">
              <span className="text-[10px] font-extrabold text-slate-900">NEXORA</span>
              <span className="px-1.5 py-0.5 rounded bg-indigo-600 text-white text-[8px] font-semibold">
                Trial
              </span>
            </div>
            {activeView === "pricing" ? (
              <div className="p-2.5 space-y-2">
                <p className="text-[9px] font-bold text-slate-900">Professional</p>
                <p className="text-sm font-extrabold text-indigo-600">$19/mo</p>
                <div className="bg-indigo-600 text-white text-center py-1.5 rounded text-[8px] font-semibold">
                  Start Free Trial
                </div>
              </div>
            ) : (
              <div className="p-2.5 space-y-2">
                <p className="text-[10px] font-extrabold leading-tight text-slate-900">
                  Work Smarter Together.
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="bg-slate-50 border border-slate-200 rounded p-1.5">
                    <p className="text-[7px] text-slate-500">Projects</p>
                    <p className="text-[10px] font-bold">14</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded p-1.5">
                    <p className="text-[7px] text-slate-500">Velocity</p>
                    <p className="text-[10px] font-bold text-indigo-600">+18%</p>
                  </div>
                </div>
                <div className="bg-indigo-600 text-white text-center py-1.5 rounded text-[8px] font-semibold">
                  Explore Features
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. FEATURED CAFÉ CONCEPT INTERACTIVE DESKTOP + MOBILE SHOWCASE (BREW & BLOOM)
   ============================================================================ */
export function BrewBloomShowcaseMockup() {
  const { t } = useTranslation();
  const [activeView, setActiveView] = useState("hero");

  const tabs = [
    {
      id: "hero",
      label: t("portfolioPage.cafeFeatured.previewTabs.hero", "Hero & Story"),
    },
    {
      id: "menu",
      label: t("portfolioPage.cafeFeatured.previewTabs.menu", "Signature Menu"),
    },
    {
      id: "gallery",
      label: t("portfolioPage.cafeFeatured.previewTabs.gallery", "Atmosphere"),
    },
  ];

  const sampleCoffee = cafeMenuItems.filter((i) => i.category === "coffee").slice(0, 3);

  return (
    <div className="space-y-5">
      {/* Interactive View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-white/[0.04] border border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${activeView === tab.id
                ? "bg-cyan-400 text-slate-950 font-semibold shadow-sm"
                : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          to="/portfolio/cafe-demo"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
        >
          <span>{t("portfolioPage.featured.openView", "Open Live View")}</span>
          <LuArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Layered Desktop + Mobile Device Stage */}
      <div className="relative pb-6 lg:pb-10 lg:pr-12">
        {/* DESKTOP BROWSER MOCKUP */}
        <div className="rounded-2xl border border-white/15 bg-[#0e1424] shadow-[0_30px_80px_rgba(0,0,0,0.65)] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#12192c] border-b border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex-1 max-w-xs mx-auto bg-white/[0.06] rounded-md px-3 py-1 text-[11px] text-slate-300 text-center truncate font-mono">
              legacyit.demo/brew-and-bloom
            </div>
            <span className="text-[10px] uppercase tracking-widest text-cyan-400/90 font-semibold hidden sm:inline">
              Desktop
            </span>
          </div>

          <div className="bg-[#F5F0E8] text-[#382820] min-h-[340px] sm:min-h-[380px] flex flex-col">
            {/* Mock Café Header */}
            <div className="px-5 py-3 border-b border-[#E4DACB] bg-[#211915] text-[#FFFDF8] flex items-center justify-between">
              <span className="cafe-serif text-sm tracking-[0.06em] font-semibold">
                BREW &amp; BLOOM
              </span>
              <div className="hidden sm:flex gap-4 text-[10px] uppercase tracking-[0.14em] text-[#E4DACB]">
                <span>Home</span>
                <span>Our Story</span>
                <span>Menu</span>
                <span>Gallery</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#B98255] text-[#FFFDF8] text-[9px] font-semibold uppercase tracking-wider">
                Find a Table
              </span>
            </div>

            {activeView === "hero" && (
              <div className="flex-1 flex flex-col">
                <div className="relative h-48 sm:h-52 overflow-hidden">
                  <img
                    src={cafeMedia.heroMorningCoffee}
                    alt="BREW & BLOOM Morning Hero"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#211915]/80 via-[#211915]/45 to-transparent flex items-center px-6">
                    <div className="max-w-xs text-[#FFFDF8]">
                      <p className="text-[8px] uppercase tracking-[0.22em] text-[#E4DACB] mb-1">
                        A Little Moment · A Better Brew
                      </p>
                      <h4 className="cafe-serif text-xl sm:text-2xl font-medium leading-tight mb-2">
                        Slow Mornings. Beautiful Coffee.
                      </h4>
                      <span className="inline-block bg-[#FFFDF8] text-[#211915] px-3 py-1 rounded-full text-[9px] uppercase tracking-wider font-semibold">
                        Explore Menu
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-4 grid grid-cols-3 gap-2.5 bg-[#FFFDF8] border-t border-[#E4DACB]">
                  {[
                    { k: "01", label: "Thoughtful Origin" },
                    { k: "02", label: "Crafted Pour by Pour" },
                    { k: "03", label: "Freshly Prepared" },
                  ].map((s) => (
                    <div
                      key={s.k}
                      className="rounded-xl bg-[#F5F0E8] border border-[#E4DACB] p-2.5"
                    >
                      <span className="cafe-serif text-sm text-[#B98255] font-semibold">
                        {s.k}
                      </span>
                      <p className="text-[10px] font-semibold text-[#382820] mt-0.5 truncate">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === "menu" && (
              <div className="p-4 sm:p-5 space-y-3 flex-1 bg-[#FFFDF8]">
                <div className="flex items-center justify-between border-b border-[#E4DACB] pb-2">
                  <div>
                    <p className="text-[9px] uppercase tracking-widest text-[#89917A] font-semibold">
                      Sample Menu · NPR
                    </p>
                    <p className="cafe-serif text-base font-medium text-[#382820]">
                      Made with Care. Served with Love.
                    </p>
                  </div>
                  <span className="text-[9px] px-2.5 py-1 rounded-full bg-[#382820] text-[#FFFDF8] uppercase tracking-wider">
                    Signature Coffee
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {sampleCoffee.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[#F5F0E8] border border-[#E4DACB] overflow-hidden"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-2">
                        <p className="cafe-serif text-xs font-medium text-[#382820] truncate">
                          {item.name}
                        </p>
                        <p className="text-[9px] font-semibold text-[#B98255]">
                          NPR {item.priceNpr}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === "gallery" && (
              <div className="p-4 sm:p-5 grid grid-cols-12 gap-2.5 flex-1 bg-[#F5F0E8]">
                <div className="col-span-7 rounded-xl overflow-hidden h-56 relative">
                  <img
                    src={cafeMedia.cafeCounterAmbiance}
                    alt="Café Counter"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-[#211915]/80 to-transparent text-[#FFFDF8]">
                    <p className="cafe-serif text-xs">A Space to Stay a Little Longer.</p>
                  </div>
                </div>
                <div className="col-span-5 grid grid-rows-2 gap-2.5 h-56">
                  <div className="rounded-xl overflow-hidden">
                    <img
                      src={cafeMedia.latteArtCloseup}
                      alt="Latte Art"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-xl overflow-hidden">
                    <img
                      src={cafeMedia.bakeryCroissant}
                      alt="Artisan Croissants"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE WEBSITE MOCKUP */}
        <div className="mt-5 lg:mt-0 lg:absolute lg:-bottom-2 lg:right-0 w-48 sm:w-52 mx-auto lg:mx-0 rounded-[24px] border-[3px] border-slate-700/90 bg-[#0b101d] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
          <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-1.5" />
          <div className="rounded-[18px] overflow-hidden bg-[#F5F0E8] text-[#382820]">
            <div className="px-3 py-2 bg-[#211915] text-[#FFFDF8] flex items-center justify-between">
              <span className="cafe-serif text-[10px] font-semibold">
                BREW &amp; BLOOM
              </span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#B98255] text-white text-[7px] uppercase font-semibold">
                Table
              </span>
            </div>
            {activeView === "menu" ? (
              <div className="p-2.5 space-y-2">
                <p className="cafe-serif text-[11px] font-medium">Signature Coffee</p>
                {sampleCoffee.slice(0, 2).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-[#FFFDF8] border border-[#E4DACB] rounded-lg px-2 py-1.5 text-[8px]"
                  >
                    <span className="font-medium truncate">{item.name}</span>
                    <span className="text-[#B98255] font-semibold shrink-0 ml-1">
                      NPR {item.priceNpr}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div className="relative h-24 overflow-hidden">
                  <img
                    src={cafeMedia.storyCafeInterior}
                    alt="BREW & BLOOM Mobile"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#211915]/45 flex items-end p-2">
                    <span className="cafe-serif text-[11px] text-[#FFFDF8] leading-tight">
                      Slow Mornings. Beautiful Coffee.
                    </span>
                  </div>
                </div>
                <div className="p-2.5 space-y-1.5">
                  <div className="bg-[#382820] text-[#FFFDF8] text-center py-1.5 rounded-full text-[8px] uppercase tracking-wider font-semibold">
                    Explore Menu
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. FEATURED CREATIVE AGENCY INTERACTIVE DESKTOP + MOBILE SHOWCASE (FORME STUDIO)
   ============================================================================ */
export function FormeStudioShowcaseMockup() {
  const { t } = useTranslation();
  const [activeView, setActiveView] = useState("hero");

  const tabs = [
    {
      id: "hero",
      label: t("portfolioPage.agencyFeatured.previewTabs.hero", "Hero & Manifesto"),
    },
    {
      id: "work",
      label: t("portfolioPage.agencyFeatured.previewTabs.work", "Selected Work"),
    },
    {
      id: "services",
      label: t("portfolioPage.agencyFeatured.previewTabs.services", "Capabilities"),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Interactive View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-white/[0.04] border border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${activeView === tab.id
                ? "bg-cyan-400 text-slate-950 font-semibold shadow-sm"
                : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          to="/portfolio/agency-demo"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
        >
          <span>{t("portfolioPage.featured.openView", "Open Live View")}</span>
          <LuArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Layered Desktop + Mobile Device Stage */}
      <div className="relative pb-6 lg:pb-10 lg:pr-12">
        {/* DESKTOP BROWSER MOCKUP */}
        <div className="rounded-2xl border border-white/15 bg-[#0e1424] shadow-[0_30px_80px_rgba(0,0,0,0.65)] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#12192c] border-b border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex-1 max-w-xs mx-auto bg-white/[0.06] rounded-md px-3 py-1 text-[11px] text-slate-300 text-center truncate font-mono">
              legacyit.demo/forme-studio
            </div>
            <span className="text-[10px] uppercase tracking-widest text-cyan-400/90 font-semibold hidden sm:inline">
              Desktop
            </span>
          </div>

          <div className="bg-[#111111] text-[#FFFFFF] min-h-[340px] sm:min-h-[380px] flex flex-col">
            {/* Mock Studio Header */}
            <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 bg-[#C6F35A] text-[#111111] text-[9px] font-bold flex items-center justify-center">
                  F
                </span>
                <span className="agency-display text-xs font-bold tracking-wider uppercase">
                  FORME STUDIO
                </span>
              </div>
              <div className="hidden sm:flex gap-4 text-[10px] font-mono uppercase text-[#929292]">
                <span>Work</span>
                <span>Services</span>
                <span>About</span>
              </div>
              <span className="bg-[#C6F35A] text-[#111111] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider">
                Let&apos;s Talk
              </span>
            </div>

            {activeView === "hero" && (
              <div className="p-6 flex-1 grid grid-cols-12 gap-5 items-center">
                <div className="col-span-7 space-y-3">
                  <h4 className="agency-display text-2xl sm:text-3xl font-bold tracking-tight leading-[0.95]">
                    WE TURN IDEAS INTO{" "}
                    <span className="text-[#C6F35A]">DIGITAL EXPERIENCES.</span>
                  </h4>
                  <p className="text-[11px] text-[#929292] leading-relaxed">
                    Independent digital design studio concept pairing oversized display typography with precision interactive motion.
                  </p>
                  <div className="flex gap-2 pt-1">
                    <span className="bg-[#C6F35A] text-[#111111] px-3 py-1.5 text-[9px] font-bold uppercase">
                      View Work
                    </span>
                    <span className="border border-white/25 text-[#F4F1EB] px-3 py-1.5 text-[9px] font-semibold uppercase">
                      Let&apos;s Talk
                    </span>
                  </div>
                </div>
                <div className="col-span-5 h-56 border border-white/15 bg-[#181818] flex items-center justify-center relative">
                  <svg viewBox="0 0 140 140" className="w-28 h-28" fill="none" aria-hidden="true">
                    <circle cx="70" cy="70" r="56" stroke="#FFFFFF" strokeOpacity="0.18" strokeDasharray="4 4" />
                    <circle cx="70" cy="70" r="38" stroke="#C6F35A" strokeWidth="1.5" />
                    <circle cx="70" cy="70" r="14" fill="#C6F35A" />
                  </svg>
                  <span className="absolute bottom-2.5 right-3 font-mono text-[9px] text-[#929292]">
                    05 CONCEPTS
                  </span>
                </div>
              </div>
            )}

            {activeView === "work" && (
              <div className="p-5 bg-[#F4F1EB] text-[#111111] flex-1 space-y-3">
                <div className="flex items-center justify-between border-b border-[#111111]/15 pb-2">
                  <p className="agency-display text-sm font-bold uppercase">
                    Selected Work · Fictional Concepts
                  </p>
                  <span className="text-[9px] font-mono text-[#666]">01 — 05</span>
                </div>
                <div className="grid grid-cols-12 gap-3 h-56">
                  <div className="col-span-7 border border-[#111111]/15 overflow-hidden relative">
                    <img
                      src={agencyMedia.novaBrandPhoto}
                      alt="NOVA Concept"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 bg-[#111111] text-[#C6F35A] px-2 py-0.5 text-[9px] font-mono font-bold">
                      01 · NOVA
                    </span>
                  </div>
                  <div className="col-span-5 flex flex-col gap-2.5">
                    <div className="flex-1 bg-[#111111] text-[#F4F1EB] p-3 flex flex-col justify-between">
                      <span className="text-[8px] font-mono text-[#C6F35A]">
                        03 · ORBIT
                      </span>
                      <p className="agency-display text-sm font-bold">SaaS Platform UI</p>
                    </div>
                    <div className="flex-1 bg-[#C6F35A] text-[#111111] p-3 flex flex-col justify-between">
                      <span className="text-[8px] font-mono font-bold">
                        04 · VERVE
                      </span>
                      <p className="agency-display text-sm font-bold">Digital Campaign</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeView === "services" && (
              <div className="p-5 flex-1 space-y-2.5">
                <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#C6F35A]">
                  What We Bring to the Table
                </p>
                {[
                  { n: "01", label: "Brand Identity & Strategy" },
                  { n: "02", label: "Website Design & Development" },
                  { n: "03", label: "UI/UX Design & Motion Systems" },
                  { n: "04", label: "Creative Direction" },
                ].map((srv) => (
                  <div
                    key={srv.n}
                    className="flex items-center justify-between border-b border-white/15 py-2.5 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[#C6F35A] text-[10px]">
                        {srv.n}
                      </span>
                      <span className="agency-display font-bold text-[#F4F1EB]">
                        {srv.label}
                      </span>
                    </div>
                    <span className="text-[#929292]">↗</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* MOBILE WEBSITE MOCKUP */}
        <div className="mt-5 lg:mt-0 lg:absolute lg:-bottom-2 lg:right-0 w-48 sm:w-52 mx-auto lg:mx-0 rounded-[24px] border-[3px] border-slate-700/90 bg-[#0b101d] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
          <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-1.5" />
          <div className="rounded-[18px] overflow-hidden bg-[#111111] text-[#FFFFFF]">
            <div className="px-3 py-2 border-b border-white/10 flex items-center justify-between">
              <span className="agency-display text-[9px] font-bold tracking-wider">
                FORME STUDIO
              </span>
              <span className="px-1.5 py-0.5 bg-[#C6F35A] text-[#111111] text-[7px] font-bold uppercase">
                Menu
              </span>
            </div>
            {activeView === "work" ? (
              <div className="p-2.5 bg-[#F4F1EB] text-[#111111] space-y-2">
                <p className="agency-display text-[10px] font-bold">SELECTED WORK</p>
                <div className="aspect-[16/10] overflow-hidden border border-[#111111]/15">
                  <img
                    src={agencyMedia.novaBrandPhoto}
                    alt="NOVA Mobile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[8px] font-mono">01 · NOVA Brand Identity</p>
              </div>
            ) : (
              <div className="p-3 space-y-2.5">
                <p className="agency-display text-xs font-bold leading-tight">
                  WE TURN IDEAS INTO{" "}
                  <span className="text-[#C6F35A]">EXPERIENCES.</span>
                </p>
                <div className="bg-[#C6F35A] text-[#111111] text-center py-1.5 text-[8px] font-bold uppercase tracking-wider">
                  View Selected Work
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   5. FEATURED PERSONAL BRAND & COACHING SHOWCASE MOCKUP (ELEVATE)
   ============================================================================ */
export function ElevateShowcaseMockup() {
  const { t } = useTranslation();
  const [activeView, setActiveView] = useState("hero");

  const tabs = [
    {
      id: "hero",
      label: t("portfolioPage.coachFeatured.previewTabs.hero", "Hero & Coach"),
    },
    {
      id: "programs",
      label: t("portfolioPage.coachFeatured.previewTabs.programs", "Coaching Programs"),
    },
    {
      id: "booking",
      label: t("portfolioPage.coachFeatured.previewTabs.booking", "Discovery Booking"),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Interactive View Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-white/[0.04] border border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveView(tab.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${activeView === tab.id
                ? "bg-cyan-400 text-slate-950 font-semibold shadow-sm"
                : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          to="/portfolio/coach-demo"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
        >
          <span>{t("portfolioPage.featured.openView", "Open Live View")}</span>
          <LuArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Layered Desktop + Mobile Device Stage */}
      <div className="relative pb-6 lg:pb-10 lg:pr-12">
        {/* DESKTOP BROWSER MOCKUP */}
        <div className="rounded-2xl border border-white/15 bg-[#0e1424] shadow-[0_30px_80px_rgba(0,0,0,0.65)] overflow-hidden">
          <div className="px-4 py-2.5 bg-[#12192c] border-b border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="flex-1 max-w-xs mx-auto bg-white/[0.06] rounded-md px-3 py-1 text-[11px] text-slate-300 text-center truncate font-mono">
              legacyit.demo/elevate-coaching
            </div>
            <span className="text-[10px] uppercase tracking-widest text-cyan-400/90 font-semibold hidden sm:inline">
              Desktop
            </span>
          </div>

          <div className="bg-[#F7F4EE] text-[#22211F] min-h-[340px] sm:min-h-[380px] flex flex-col">
            {/* Mock ELEVATE Header */}
            <div className="px-5 py-3 border-b border-[#E9E2D7] bg-[#F7F4EE] flex items-center justify-between">
              <span className="coach-serif text-sm font-semibold tracking-[0.18em] uppercase text-[#22211F]">
                ELEVATE
              </span>
              <div className="hidden sm:flex gap-4 text-[10px] uppercase tracking-wider text-[#77736D]">
                <span>About</span>
                <span>Coaching</span>
                <span>Resources</span>
              </div>
              <span className="bg-[#22211F] text-[#F7F4EE] px-2.5 py-1 text-[9px] font-medium uppercase tracking-wider rounded-sm">
                Book Call
              </span>
            </div>

            {activeView === "hero" && (
              <div className="p-5 sm:p-6 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-7 space-y-3">
                  <h4 className="coach-serif text-xl sm:text-2xl md:text-3xl font-medium leading-[1.08] text-[#22211F]">
                    Personal &amp; Business Coaching Built Around Clear Decisions.
                  </h4>
                  <p className="text-[11px] text-[#77736D] leading-relaxed">
                    Personalized mentorship helping founders and leaders build clarity, confidence, and calm execution.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span className="bg-[#22211F] text-[#F7F4EE] px-3 py-1.5 text-[9px] uppercase tracking-wider rounded-sm">
                      Explore Coaching
                    </span>
                    <span className="border border-[#22211F]/25 text-[#22211F] px-3 py-1.5 text-[9px] uppercase tracking-wider rounded-sm">
                      Meet Your Coach
                    </span>
                  </div>
                </div>
                <div className="sm:col-span-5 flex justify-center">
                  <div className="h-44 sm:h-48 w-full max-w-[165px] overflow-hidden rounded-sm border border-[#E9E2D7] shadow-sm">
                    <img
                      src={coachMedia.heroPortrait}
                      alt="ELEVATE editorial portrait preview"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            )}

            {activeView === "programs" && (
              <div className="p-5 flex-1 space-y-3">
                <div className="flex items-center justify-between border-b border-[#E9E2D7] pb-2">
                  <span className="coach-serif text-base font-medium text-[#22211F]">
                    Coaching Programs
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.16em] text-[#B69A68] font-semibold">
                    3 Tailored Tracks
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {coachPrograms.map((prog) => (
                    <div
                      key={prog.id}
                      className="bg-white border border-[#E9E2D7] rounded-sm overflow-hidden flex flex-col"
                    >
                      <div className="h-24 sm:h-28 overflow-hidden">
                        <img
                          src={prog.image}
                          alt={prog.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-2.5 space-y-1">
                        <p className="text-[8px] uppercase tracking-wider text-[#B69A68] font-semibold">
                          {prog.shortLabel}
                        </p>
                        <p className="coach-serif text-xs font-medium text-[#22211F] leading-tight">
                          {prog.title}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeView === "booking" && (
              <div className="p-5 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 space-y-2">
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#B69A68] font-semibold">
                    Discovery Call
                  </p>
                  <h4 className="coach-serif text-xl font-medium text-[#22211F] leading-tight">
                    30-Minute Consultation Flow
                  </h4>
                  <p className="text-[10px] text-[#77736D] leading-relaxed">
                    Clients select a coaching track, date, and time slot with an instant demo confirmation state.
                  </p>
                </div>
                <div className="sm:col-span-7 bg-white border border-[#E9E2D7] p-3.5 rounded-sm space-y-2.5">
                  <div className="grid grid-cols-2 gap-2 text-[9px]">
                    <div className="bg-[#F7F4EE] border border-[#E9E2D7] px-2.5 py-1.5 rounded-sm text-[#22211F]">
                      Track: 1-on-1 Coaching
                    </div>
                    <div className="bg-[#F7F4EE] border border-[#E9E2D7] px-2.5 py-1.5 rounded-sm text-[#22211F]">
                      11:00 AM EST
                    </div>
                  </div>
                  <div className="bg-[#22211F] text-[#F7F4EE] text-center py-2 text-[9px] uppercase tracking-[0.14em] rounded-sm">
                    Confirm Discovery Call
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE WEBSITE MOCKUP */}
        <div className="mt-5 lg:mt-0 lg:absolute lg:-bottom-2 lg:right-0 w-48 sm:w-52 mx-auto lg:mx-0 rounded-[24px] border-[3px] border-slate-700/90 bg-[#0b101d] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.75)]">
          <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-1.5" />
          <div className="rounded-[18px] overflow-hidden bg-[#F7F4EE] text-[#22211F]">
            <div className="px-3 py-2 border-b border-[#E9E2D7] flex items-center justify-between">
              <span className="coach-serif text-[10px] font-semibold tracking-[0.16em]">
                ELEVATE
              </span>
              <span className="px-1.5 py-0.5 bg-[#22211F] text-[#F7F4EE] text-[7px] uppercase tracking-wider rounded-sm">
                Book
              </span>
            </div>
            {activeView === "programs" ? (
              <div className="p-2.5 space-y-2">
                <p className="coach-serif text-[11px] font-medium">Coaching Programs</p>
                <div className="h-20 overflow-hidden rounded-sm border border-[#E9E2D7]">
                  <img
                    src={coachPrograms[0].image}
                    alt="One-on-One Mobile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[8px] text-[#77736D]">01 · One-on-One Coaching</p>
              </div>
            ) : (
              <div className="p-3 space-y-2">
                <p className="coach-serif text-xs font-medium leading-tight">
                  Personal &amp; Business Coaching Built Around Clear Decisions.
                </p>
                <div className="bg-[#22211F] text-[#F7F4EE] text-center py-1.5 text-[8px] uppercase tracking-wider rounded-sm">
                  Book Discovery Call
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
