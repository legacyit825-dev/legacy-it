import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowUpRight,
  LuShoppingBag,
  LuSearch,
  LuPlay,
  LuSlidersHorizontal,
  LuTrendingUp,
  LuMapPin,
  LuSparkles,
  LuLayers,
  LuFilm,
} from "react-icons/lu";
import "../../demos/modora/modora.css";
import { modoraMedia, modoraProducts } from "../../demos/modora/data/products";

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
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeView === tab.id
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
                        Everyday Essentials. Elevated.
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
                        className={`px-2 py-1 border ${
                          i === 0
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
                        className={`px-2 py-1 text-[9px] border ${
                          idx === 1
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
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                activeView === tab.id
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
                  <p className="text-[8px] font-semibold uppercase tracking-widest text-indigo-600">
                    Work Smarter. Build Faster. Grow Better.
                  </p>
                  <h4 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                    Everything Your Team Needs to Work Smarter.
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
                      className={`rounded-xl bg-white p-3 space-y-2 ${
                        plan.highlight
                          ? "border-2 border-indigo-600 shadow-sm"
                          : "border border-slate-200"
                      }`}
                    >
                      <p className="text-[10px] font-bold text-slate-900">{plan.name}</p>
                      <p className="text-sm font-extrabold text-indigo-600">{plan.price}</p>
                      <div className="h-1.5 w-3/4 bg-slate-100 rounded" />
                      <div className="h-1.5 w-1/2 bg-slate-100 rounded" />
                      <div
                        className={`text-center py-1 rounded text-[8px] font-semibold ${
                          plan.highlight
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
   3. GENERIC CARD & DETAIL DEVICE PREVIEW FOR ALL PORTFOLIO CATEGORIES
   ============================================================================ */
export function ProjectDevicePreview({ previewType, variant = "card" }) {
  const isDetail = variant === "detail";

  if (previewType === "modora") {
    return (
      <div
        className={`w-full h-full bg-[#FAF8F5] text-[#161513] flex flex-col overflow-hidden ${
          isDetail ? "min-h-[300px]" : ""
        }`}
      >
        <div className="px-3.5 py-2 border-b border-[#E6DFD3] flex items-center justify-between text-[9px]">
          <span className="modora-serif font-semibold tracking-[0.18em] text-xs">
            MODORA
          </span>
          <span className="text-[#6C665D]">Shop · Bag (2)</span>
        </div>
        <div className="relative flex-1 min-h-[150px]">
          <img
            src={modoraMedia.heroEditorial}
            alt="MODORA Storefront Preview"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161513]/65 via-transparent to-transparent flex items-end p-4">
            <div className="text-[#FAF8F5]">
              <p className="text-[8px] uppercase tracking-[0.18em] text-[#E6DFD3]">
                Live E-commerce Store
              </p>
              <p className="modora-serif text-lg font-medium">
                Everyday Essentials. Elevated.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (previewType === "saas") {
    return (
      <div className="w-full h-full bg-[#090e1c] text-white p-4 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="text-[10px] font-semibold tracking-tight">
              Vertex Telemetry
            </span>
          </div>
          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
            99.98% Uptime
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "Active Nodes", v: "1,284" },
            { k: "Latency", v: "18ms" },
            { k: "Throughput", v: "42k/s" },
          ].map((stat) => (
            <div
              key={stat.k}
              className="rounded-lg bg-white/[0.04] border border-white/10 p-2"
            >
              <p className="text-[8px] text-slate-400">{stat.k}</p>
              <p className="text-xs font-bold text-cyan-300 mt-0.5">{stat.v}</p>
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5 flex items-end gap-1.5 h-16">
          {[35, 55, 42, 72, 60, 88, 76, 95].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-blue-500/40 to-cyan-400/90"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (previewType === "fintech") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0b1327] to-[#070a14] p-4 flex items-center justify-center gap-3">
        {/* Phone Frame 1 */}
        <div className="w-32 rounded-2xl border border-white/15 bg-[#0f172a] p-3 space-y-2.5 shadow-xl">
          <div className="flex justify-between items-center text-[8px] text-slate-400">
            <span>PulsePay</span>
            <span className="text-cyan-400">●</span>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 p-2.5 text-slate-950">
            <p className="text-[7px] uppercase font-semibold opacity-75">
              Total Balance
            </p>
            <p className="text-sm font-extrabold mt-0.5">$12,480.00</p>
          </div>
          <div className="space-y-1.5 text-[8px]">
            <div className="flex justify-between text-slate-300">
              <span>Transfers</span>
              <span className="text-cyan-400">+12%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="w-3/4 h-full bg-cyan-400 rounded-full" />
            </div>
          </div>
        </div>
        {/* Phone Frame 2 */}
        <div className="w-28 rounded-2xl border border-white/10 bg-[#0c1222] p-2.5 space-y-2 hidden sm:block">
          <div className="flex items-center gap-1 text-[8px] text-cyan-300">
            <LuTrendingUp className="w-3 h-3" />
            <span>Weekly Spend</span>
          </div>
          <div className="space-y-1.5">
            {["Dining", "Transit", "Cloud"].map((tag, idx) => (
              <div
                key={tag}
                className="flex justify-between items-center text-[8px] bg-white/[0.04] px-2 py-1 rounded"
              >
                <span className="text-slate-300">{tag}</span>
                <span className="text-white font-semibold">
                  ${(idx + 1) * 42}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (previewType === "travel") {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#0d1526] to-[#070b14] p-4 flex items-center justify-center gap-3">
        <div className="w-36 rounded-2xl border border-white/15 bg-[#10192d] p-3 space-y-2.5 shadow-xl">
          <div className="flex items-center justify-between text-[8px] text-sky-300">
            <span className="inline-flex items-center gap-1 font-semibold">
              <LuMapPin className="w-2.5 h-2.5" /> Kyoto, JP
            </span>
            <span className="text-slate-400">Day 02</span>
          </div>
          <div className="space-y-1.5">
            {[
              { time: "09:00", spot: "Arashiyama Bamboo" },
              { time: "13:30", spot: "Nishiki Market" },
              { time: "18:00", spot: "Gion Evening Walk" },
            ].map((item) => (
              <div
                key={item.time}
                className="flex items-center gap-2 rounded-lg bg-white/[0.05] px-2 py-1.5 text-[8px]"
              >
                <span className="font-mono text-cyan-400">{item.time}</span>
                <span className="text-slate-200 truncate">{item.spot}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (previewType === "branding") {
    return (
      <div className="w-full h-full bg-[#F5F0E8] text-[#1A1816] p-4 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between border-b border-[#DFD6C7] pb-2">
          <span className="modora-serif text-base font-semibold tracking-[0.18em]">
            SOLIS ATELIER
          </span>
          <span className="text-[8px] uppercase tracking-widest text-[#7A7164]">
            Brand Guidelines
          </span>
        </div>
        <div className="grid grid-cols-12 gap-2.5 items-center flex-1">
          <div className="col-span-6 bg-[#1A1816] text-[#F5F0E8] p-3 rounded-lg flex flex-col justify-between h-24">
            <LuSparkles className="w-3.5 h-3.5 text-[#D2B99B]" />
            <div>
              <p className="modora-serif text-sm tracking-widest">S / A</p>
              <p className="text-[8px] text-[#B8AE9F]">Primary Monogram</p>
            </div>
          </div>
          <div className="col-span-6 space-y-1.5">
            <div className="flex gap-1.5">
              <span className="flex-1 h-7 rounded bg-[#1A1816]" />
              <span className="flex-1 h-7 rounded bg-[#C4A882]" />
              <span className="flex-1 h-7 rounded bg-[#E6DDD0]" />
            </div>
            <div className="bg-white border border-[#E5DDD0] rounded p-2 text-[8px]">
              <p className="font-semibold">Typography Scale</p>
              <p className="text-[#7A7164]">Cormorant · Inter</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Video Editing ("video")
  return (
    <div className="w-full h-full bg-[#090d18] text-white p-4 flex flex-col justify-between gap-3">
      {/* Video Monitor */}
      <div className="relative rounded-lg bg-gradient-to-tr from-[#0f172a] via-[#13233d] to-[#0b1324] border border-white/10 h-24 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(56,189,248,0.22),transparent_60%)]" />
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center">
            <LuPlay className="w-3.5 h-3.5 ml-0.5" />
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-wide uppercase">
              Horizon Launch Cut
            </p>
            <p className="text-[8px] font-mono text-cyan-300">
              00:42:18 · 4K 60fps
            </p>
          </div>
        </div>
      </div>

      {/* Multi-Track Timeline */}
      <div className="space-y-1.5 bg-white/[0.03] border border-white/10 rounded-lg p-2">
        <div className="flex items-center justify-between text-[8px] text-slate-400 font-mono">
          <span className="inline-flex items-center gap-1">
            <LuFilm className="w-2.5 h-2.5 text-cyan-400" /> V1 // Grade
          </span>
          <span className="inline-flex items-center gap-1">
            <LuLayers className="w-2.5 h-2.5 text-sky-400" /> Motion
          </span>
          <span className="inline-flex items-center gap-1">
            <LuSlidersHorizontal className="w-2.5 h-2.5 text-blue-400" /> Mix
          </span>
        </div>
        <div className="flex gap-1 h-2">
          <div className="w-1/3 rounded bg-cyan-500/70" />
          <div className="w-1/2 rounded bg-sky-400/70" />
          <div className="w-1/6 rounded bg-blue-500/70" />
        </div>
        <div className="flex gap-1 h-1.5">
          <div className="w-1/2 rounded bg-emerald-400/50" />
          <div className="w-1/2 rounded bg-emerald-400/35" />
        </div>
      </div>
    </div>
  );
}
