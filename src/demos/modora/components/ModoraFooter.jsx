import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import { FaInstagram, FaPinterestP, FaFacebookF } from "react-icons/fa";
import { useGsapStagger } from "../animations/useModoraAnimations";

export default function ModoraFooter() {
  const { t } = useTranslation();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const footerGridRef = useRef(null);

  useGsapStagger(footerGridRef, ".modora-footer-col", {
    y: 18,
    stagger: 0.08,
    duration: 0.65,
    start: "top 90%",
  });

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#EFEAE2] text-[#161513] border-t border-[#E1D8CA] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <div
          ref={footerGridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DCD3C4]"
        >
          {/* About MODORA */}
          <div className="lg:col-span-4 space-y-4 modora-footer-col">
            <Link
              to="/portfolio/ecommerce-demo"
              className="modora-serif text-2xl font-semibold tracking-[0.18em] text-[#161513] inline-block"
            >
              MODORA
            </Link>
            <p className="text-xs uppercase tracking-[0.14em] text-[#8E7B62] font-medium">
              {t("modoraDemo.footer.tagline", "Style That Moves With You.")}
            </p>
            <p className="text-sm text-[#5E584F] leading-relaxed max-w-sm">
              {t(
                "modoraDemo.footer.aboutDesc",
                "Thoughtfully curated essentials crafted from natural fibers, full-grain leathers, and tactile ceramics for modern everyday living."
              )}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram-demo"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram (Demo)"
                className="w-8 h-8 rounded-full border border-[#D4C9B8] flex items-center justify-center text-[#161513] hover:bg-[#161513] hover:text-[#FAF8F5] transition-all duration-200 hover:scale-105 text-xs"
              >
                <FaInstagram />
              </a>
              <a
                href="#pinterest-demo"
                onClick={(e) => e.preventDefault()}
                aria-label="Pinterest (Demo)"
                className="w-8 h-8 rounded-full border border-[#D4C9B8] flex items-center justify-center text-[#161513] hover:bg-[#161513] hover:text-[#FAF8F5] transition-all duration-200 hover:scale-105 text-xs"
              >
                <FaPinterestP />
              </a>
              <a
                href="#facebook-demo"
                onClick={(e) => e.preventDefault()}
                aria-label="Facebook (Demo)"
                className="w-8 h-8 rounded-full border border-[#D4C9B8] flex items-center justify-center text-[#161513] hover:bg-[#161513] hover:text-[#FAF8F5] transition-all duration-200 hover:scale-105 text-xs"
              >
                <FaFacebookF />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2 modora-footer-col">
            <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#161513] mb-4">
              {t("modoraDemo.footer.shopTitle", "Shop")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#5E584F]">
              <li>
                <Link
                  to="/portfolio/ecommerce-demo/shop"
                  className="modora-nav-link inline-block py-0.5 hover:text-[#161513] transition-colors"
                >
                  {t("modoraDemo.footer.allProducts", "All Products")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio/ecommerce-demo/shop?category=Clothing"
                  className="modora-nav-link inline-block py-0.5 hover:text-[#161513] transition-colors"
                >
                  {t("modoraDemo.categories.Clothing", "Clothing")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio/ecommerce-demo/shop?category=Accessories"
                  className="modora-nav-link inline-block py-0.5 hover:text-[#161513] transition-colors"
                >
                  {t("modoraDemo.categories.Accessories", "Accessories")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio/ecommerce-demo/shop?category=Footwear"
                  className="modora-nav-link inline-block py-0.5 hover:text-[#161513] transition-colors"
                >
                  {t("modoraDemo.categories.Footwear", "Footwear")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio/ecommerce-demo/shop?category=Lifestyle"
                  className="modora-nav-link inline-block py-0.5 hover:text-[#161513] transition-colors"
                >
                  {t("modoraDemo.categories.Lifestyle", "Lifestyle")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-2 modora-footer-col">
            <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#161513] mb-4">
              {t("modoraDemo.footer.supportTitle", "Support")}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#5E584F]">
              <li>
                <Link
                  to="/portfolio/ecommerce-demo/shop?filter=new"
                  className="modora-nav-link inline-block py-0.5 hover:text-[#161513] transition-colors"
                >
                  {t("modoraDemo.nav.newArrivals", "New Arrivals")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio/ecommerce-demo/cart"
                  className="modora-nav-link inline-block py-0.5 hover:text-[#161513] transition-colors"
                >
                  {t("modoraDemo.nav.bag", "Shopping Bag")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio/ecommerce-demo/checkout"
                  className="modora-nav-link inline-block py-0.5 hover:text-[#161513] transition-colors"
                >
                  {t("modoraDemo.footer.checkoutDemo", "Checkout Demo")}
                </Link>
              </li>
              <li>
                <Link
                  to="/portfolio"
                  className="modora-nav-link inline-block py-0.5 hover:text-[#161513] transition-colors font-medium text-[#161513]"
                >
                  {t("modoraDemo.footer.legacyPortfolio", "Legacy IT Portfolio")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4 space-y-4 modora-footer-col">
            <h4 className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#161513]">
              {t("modoraDemo.footer.newsletterTitle", "Newsletter")}
            </h4>
            <p className="text-sm text-[#5E584F] leading-relaxed">
              {t(
                "modoraDemo.footer.newsletterDesc",
                "Receive seasonal lookbooks, early collection access, and quiet studio notes."
              )}
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-[#161513] bg-[#FAF8F5] border border-[#D4C9B8] px-4 py-3">
                <LuCheck className="w-4 h-4 text-[#8E7B62] shrink-0" />
                <span>
                  {t(
                    "modoraDemo.footer.newsletterSuccess",
                    "Thank you for subscribing to MODORA updates (demo)."
                  )}
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("modoraDemo.footer.emailPlaceholder", "Your email address")}
                  className="modora-input flex-1 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="modora-btn-primary px-4 py-2.5 inline-flex items-center justify-center cursor-pointer active:scale-95"
                >
                  <LuArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal / Demo Attribution */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6C665D]">
          <p>
            {t(
              "modoraDemo.footer.copyright",
              "© 2026 MODORA — E-Commerce Storefront Template Demonstration."
            )}
          </p>
          <p>
            {t("modoraDemo.footer.designedBy", "Designed & Developed by")}{" "}
            <Link to="/portfolio" className="underline text-[#161513] font-medium">
              Legacy IT
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
