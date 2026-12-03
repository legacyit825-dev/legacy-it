import React, { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowLeft,
  LuCircleCheck,
  LuInfo,
  LuShieldCheck,
  LuCreditCard,
  LuWallet,
  LuBanknote,
} from "react-icons/lu";
import { useModoraCart } from "../context/ModoraCartContext";
import {
  gsap,
  MODORA_EASE,
  MODORA_MM_QUERIES,
} from "../animations/gsapConfig";

export default function ModoraCheckout() {
  const { t } = useTranslation();
  const { items, subtotal, shipping, total, clearCart } = useModoraCart();

  const [customer, setCustomer] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    country: "United States",
  });
  const [paymentMethod, setPaymentMethod] = useState("card-demo");
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  const checkoutPageRef = useRef(null);
  const confirmationRef = useRef(null);

  // Checkout form & Order Summary entrance
  useLayoutEffect(() => {
    const root = checkoutPageRef.current;
    if (!root || orderConfirmation) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        gsap.from(".modora-co-section", {
          y: 20,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
        });

        gsap.from(".modora-co-summary", {
          x: 20,
          opacity: 0,
          duration: 0.6,
          delay: 0.14,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
        });
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [orderConfirmation, items.length]);

  // Confirmation card entrance
  useLayoutEffect(() => {
    const el = confirmationRef.current;
    if (!el || !orderConfirmation) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: MODORA_EASE.editorial } });
        tl.fromTo(
          el,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity" }
        )
          .from(
            ".modora-confirm-badge",
            {
              scale: 0.65,
              opacity: 0,
              duration: 0.45,
              ease: "back.out(1.7)",
              clearProps: "transform,opacity",
            },
            0.12
          )
          .from(
            ".modora-confirm-item",
            {
              y: 12,
              opacity: 0,
              duration: 0.45,
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            0.18
          );
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [orderConfirmation]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceDemoOrder = (e) => {
    e.preventDefault();
    const reference = `MOD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderConfirmation({
      reference,
      customerName: customer.fullName,
      customerEmail: customer.email,
      totalPaid: total,
      paymentMethod,
      itemCount: items.reduce((acc, i) => acc + i.quantity, 0),
    });
    clearCart();
  };

  if (orderConfirmation) {
    return (
      <div
        ref={confirmationRef}
        className="max-w-2xl mx-auto px-4 sm:px-8 py-16 sm:py-24"
      >
        <div className="bg-[#F2EDE5] border border-[#DCD3C4] p-8 sm:p-12 text-center">
          <div className="modora-confirm-badge w-14 h-14 rounded-full bg-[#161513] text-[#FAF8F5] flex items-center justify-center mx-auto mb-6">
            <LuCircleCheck className="w-7 h-7" />
          </div>
          <p className="modora-confirm-item text-[11px] uppercase tracking-[0.2em] text-[#8E7B62] font-semibold mb-2">
            {t("modoraDemo.checkout.confirmedEyebrow", "Demo Order Completed")}
          </p>
          <h1 className="modora-confirm-item modora-serif text-3xl sm:text-4xl font-medium text-[#161513] mb-3">
            {t("modoraDemo.checkout.thankYou", "Thank you,")} {orderConfirmation.customerName}
          </h1>
          <p className="modora-confirm-item text-sm text-[#5E584F] leading-relaxed mb-7">
            {t(
              "modoraDemo.checkout.confirmedDesc",
              "This is a simulated order confirmation for the MODORA e-commerce storefront demonstration by Legacy IT. No real payment was processed and no order was dispatched."
            )}
          </p>

          <div className="modora-confirm-item bg-[#FAF8F5] border border-[#E6DFD3] p-5 text-left text-xs space-y-2.5 mb-8">
            <div className="flex justify-between">
              <span className="text-[#6C665D]">
                {t("modoraDemo.checkout.refLabel", "Demo Reference:")}
              </span>
              <span className="font-mono font-semibold text-[#161513]">
                {orderConfirmation.reference}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6C665D]">
                {t("modoraDemo.checkout.sentToLabel", "Confirmation Sent To (Simulated):")}
              </span>
              <span className="font-medium text-[#161513]">
                {orderConfirmation.customerEmail}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6C665D]">
                {t("modoraDemo.checkout.itemsOrderedLabel", "Items Ordered:")}
              </span>
              <span className="font-medium text-[#161513]">
                {orderConfirmation.itemCount}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#E6DFD3]">
              <span className="text-[#6C665D]">
                {t("modoraDemo.checkout.demoTotalLabel", "Demo Order Total:")}
              </span>
              <span className="font-semibold text-[#161513]">
                ${orderConfirmation.totalPaid}
              </span>
            </div>
          </div>

          <div className="modora-confirm-item flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/portfolio/ecommerce-demo/shop"
              className="modora-btn-primary px-7 py-3 text-xs uppercase tracking-[0.16em] font-semibold active:scale-[0.98]"
            >
              {t("modoraDemo.checkout.continueBrowsing", "Continue Browsing Store")}
            </Link>
            <Link
              to="/portfolio"
              className="modora-btn-outline px-7 py-3 text-xs uppercase tracking-[0.16em] font-medium active:scale-[0.98]"
            >
              {t("modoraDemo.checkout.backPortfolio", "Back to Legacy IT Portfolio")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={checkoutPageRef}
      className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16"
    >
      {/* Clear Demonstration Notice */}
      <div className="modora-co-section bg-[#EFEAE2] border border-[#D4C9B8] px-5 py-4 mb-10 flex items-start gap-3">
        <LuInfo className="w-5 h-5 text-[#8E7B62] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-[#161513]">
          <strong className="font-semibold">
            {t("modoraDemo.checkout.demoNoticeTitle", "Checkout Interface Demonstration Only:")}
          </strong>{" "}
          {t(
            "modoraDemo.checkout.demoNoticeBody",
            "This page illustrates MODORA's user experience and layout. Do not enter real payment card credentials — no payments or real transactions are processed."
          )}
        </div>
      </div>

      <div className="modora-co-section flex items-center justify-between border-b border-[#E6DFD3] pb-6 mb-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E7B62] font-medium mb-1">
            {t("modoraDemo.checkout.eyebrow", "MODORA Checkout")}
          </p>
          <h1 className="modora-serif text-3xl sm:text-4xl font-medium text-[#161513]">
            {t("modoraDemo.checkout.heading", "Complete Demo Order")}
          </h1>
        </div>
        <Link
          to="/portfolio/ecommerce-demo/cart"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#6C665D] hover:text-[#161513] transition-colors"
        >
          <LuArrowLeft className="w-3.5 h-3.5" />
          <span>{t("modoraDemo.checkout.returnToBag", "Return to Bag")}</span>
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="modora-co-section bg-[#F2EDE5] border border-[#E6DFD3] p-12 text-center max-w-lg mx-auto">
          <h2 className="modora-serif text-2xl font-medium text-[#161513] mb-2">
            {t("modoraDemo.checkout.emptyTitle", "Your bag is currently empty")}
          </h2>
          <p className="text-sm text-[#6C665D] mb-6">
            {t(
              "modoraDemo.checkout.emptyDesc",
              "Add at least one piece from the catalog to preview the checkout experience."
            )}
          </p>
          <Link
            to="/portfolio/ecommerce-demo/shop"
            className="modora-btn-primary inline-block px-7 py-3 text-xs uppercase tracking-[0.16em] font-semibold"
          >
            {t("modoraDemo.checkout.browseCatalog", "Browse Catalog")}
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handlePlaceDemoOrder}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
        >
          {/* Left: Form Sections */}
          <div className="lg:col-span-7 space-y-10">
            {/* 1. Customer Information */}
            <section className="modora-co-section">
              <h2 className="modora-serif text-2xl font-medium text-[#161513] mb-5">
                {t("modoraDemo.checkout.step1", "1. Customer Information")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#6C665D] mb-1.5">
                    {t("modoraDemo.checkout.fullName", "Full Name")}
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={customer.fullName}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    className="modora-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#6C665D] mb-1.5">
                    {t("modoraDemo.checkout.emailAddress", "Email Address")}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={customer.email}
                    onChange={handleChange}
                    placeholder="alex@example.com"
                    className="modora-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#6C665D] mb-1.5">
                    {t("modoraDemo.checkout.phoneNumber", "Phone Number")}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={customer.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 019-2834"
                    className="modora-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
            </section>

            {/* 2. Shipping Address */}
            <section className="modora-co-section pt-8 border-t border-[#E6DFD3]">
              <h2 className="modora-serif text-2xl font-medium text-[#161513] mb-5">
                {t("modoraDemo.checkout.step2", "2. Shipping Address")}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#6C665D] mb-1.5">
                    {t("modoraDemo.checkout.streetAddress", "Street Address")}
                  </label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={customer.address}
                    onChange={handleChange}
                    placeholder="420 Mercer Street, Apt 4B"
                    className="modora-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#6C665D] mb-1.5">
                    {t("modoraDemo.checkout.city", "City")}
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={customer.city}
                    onChange={handleChange}
                    placeholder="New York"
                    className="modora-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#6C665D] mb-1.5">
                    {t("modoraDemo.checkout.postalCode", "Postal Code")}
                  </label>
                  <input
                    type="text"
                    name="postalCode"
                    required
                    value={customer.postalCode}
                    onChange={handleChange}
                    placeholder="10013"
                    className="modora-input w-full px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-[0.12em] text-[#6C665D] mb-1.5">
                    {t("modoraDemo.checkout.country", "Country / Region")}
                  </label>
                  <select
                    name="country"
                    value={customer.country}
                    onChange={handleChange}
                    className="modora-input w-full px-3.5 py-2.5 text-sm bg-white"
                  >
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Nepal">Nepal</option>
                    <option value="Spain">Spain</option>
                    <option value="Portugal">Portugal</option>
                  </select>
                </div>
              </div>
            </section>

            {/* 3. Payment Method Selection (Demo UI Only) */}
            <section className="modora-co-section pt-8 border-t border-[#E6DFD3]">
              <h2 className="modora-serif text-2xl font-medium text-[#161513] mb-2">
                {t("modoraDemo.checkout.step3", "3. Payment Method (Demo Selection)")}
              </h2>
              <p className="text-xs text-[#6C665D] mb-5">
                {t(
                  "modoraDemo.checkout.paymentHint",
                  "Select a simulated payment option below. No card numbers or sensitive financial data are collected."
                )}
              </p>

              <div className="space-y-3">
                {[
                  {
                    id: "card-demo",
                    title: t(
                      "modoraDemo.checkout.paymentCardTitle",
                      "Credit / Debit Card (Simulated)"
                    ),
                    subtitle: t(
                      "modoraDemo.checkout.paymentCardSub",
                      "Demonstrates card checkout integration UI"
                    ),
                    icon: LuCreditCard,
                  },
                  {
                    id: "wallet-demo",
                    title: t(
                      "modoraDemo.checkout.paymentWalletTitle",
                      "Express Digital Wallet (Simulated)"
                    ),
                    subtitle: t(
                      "modoraDemo.checkout.paymentWalletSub",
                      "One-tap digital wallet selection flow"
                    ),
                    icon: LuWallet,
                  },
                  {
                    id: "cod-demo",
                    title: t(
                      "modoraDemo.checkout.paymentCodTitle",
                      "Cash on Delivery (Simulated)"
                    ),
                    subtitle: t(
                      "modoraDemo.checkout.paymentCodSub",
                      "Pay upon courier arrival"
                    ),
                    icon: LuBanknote,
                  },
                ].map((option) => {
                  const Icon = option.icon;
                  const active = paymentMethod === option.id;
                  return (
                    <label
                      key={option.id}
                      className={`flex items-start gap-3.5 p-4 border cursor-pointer transition-all duration-200 active:scale-[0.995] ${
                        active
                          ? "border-[#161513] bg-[#F2EDE5]"
                          : "border-[#E6DFD3] bg-white hover:border-[#B8A68E]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option.id}
                        checked={active}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="mt-1 accent-[#161513]"
                      />
                      <Icon className="w-5 h-5 text-[#161513] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-[#161513]">
                          {option.title}
                        </p>
                        <p className="text-xs text-[#6C665D]">{option.subtitle}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5">
            <div className="modora-co-summary bg-[#F2EDE5] border border-[#E6DFD3] p-6 sm:p-8 sticky top-24">
              <h2 className="modora-serif text-2xl font-medium text-[#161513] mb-6">
                {t("modoraDemo.checkout.summaryTitle", "Order Summary")}
              </h2>

              <div className="space-y-4 max-h-80 overflow-y-auto pr-1 pb-5 border-b border-[#DCD3C4]">
                {items.map((item) => {
                  const itemName = t(`modoraDemo.products.${item.id}.name`, item.name);
                  return (
                    <div key={item.cartKey} className="flex items-center gap-3.5">
                      <div className="w-14 aspect-[3/4] bg-[#FAF8F5] shrink-0 overflow-hidden">
                        <img
                          src={item.image}
                          alt={itemName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#161513] truncate">
                          {itemName}
                        </p>
                        <p className="text-xs text-[#6C665D]">
                          {item.size} · {item.color} · {t("modoraDemo.checkout.qty", "Qty")}{" "}
                          {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-medium text-[#161513] shrink-0">
                        ${item.price * item.quantity}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2.5 text-sm py-5 border-b border-[#DCD3C4]">
                <div className="flex justify-between text-[#5E584F]">
                  <span>{t("modoraDemo.checkout.subtotal", "Subtotal")}</span>
                  <span className="font-medium text-[#161513]">${subtotal}</span>
                </div>
                <div className="flex justify-between text-[#5E584F]">
                  <span>{t("modoraDemo.checkout.shipping", "Shipping")}</span>
                  <span className="font-medium text-[#161513]">
                    {shipping === 0
                      ? t("modoraDemo.checkout.complimentary", "Complimentary")
                      : `$${shipping}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline py-5 text-base font-semibold text-[#161513]">
                <span>{t("modoraDemo.checkout.total", "Total")}</span>
                <span>${total}</span>
              </div>

              <button
                type="submit"
                className="modora-btn-primary w-full py-4 px-6 text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer active:scale-[0.99]"
              >
                {t("modoraDemo.checkout.placeOrder", "Place Demo Order")}
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#6C665D]">
                <LuShieldCheck className="w-4 h-4 text-[#8E7B62]" />
                <span>
                  {t(
                    "modoraDemo.checkout.simulatedNote",
                    "Simulated Demo Checkout — No Real Charge"
                  )}
                </span>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
