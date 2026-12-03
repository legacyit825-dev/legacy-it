import React, { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  LuArrowLeft,
  LuArrowRight,
  LuMinus,
  LuPlus,
  LuShoppingBag,
  LuTrash2,
} from "react-icons/lu";
import { useModoraCart } from "../context/ModoraCartContext";
import {
  gsap,
  MODORA_EASE,
  MODORA_MM_QUERIES,
  prefersReducedMotion,
} from "../animations/gsapConfig";

export default function ModoraCart() {
  const { t } = useTranslation();
  const {
    items,
    updateQuantity,
    removeItem,
    subtotal,
    shipping,
    total,
    itemCount,
  } = useModoraCart();

  const cartPageRef = useRef(null);
  const emptyStateRef = useRef(null);
  const summaryRef = useRef(null);
  const subtotalRef = useRef(null);
  const totalRef = useRef(null);
  const rowRefs = useRef({});
  const qtyRefs = useRef({});
  const linePriceRefs = useRef({});
  const removingKeysRef = useRef(new Set());
  const prevTotalsRef = useRef({ subtotal, total, mounted: false });

  const isEmpty = items.length === 0;

  // Initial stagger entrance for cart rows + summary sidebar
  useLayoutEffect(() => {
    const root = cartPageRef.current;
    if (!root || isEmpty) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        gsap.from(".modora-cart-row", {
          y: 18,
          opacity: 0,
          duration: 0.52,
          stagger: 0.07,
          ease: MODORA_EASE.editorial,
          clearProps: "transform,opacity",
        });

        if (summaryRef.current) {
          gsap.from(summaryRef.current, {
            x: 18,
            opacity: 0,
            duration: 0.6,
            delay: 0.12,
            ease: MODORA_EASE.editorial,
            clearProps: "transform,opacity",
          });
        }
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [isEmpty]);

  // Gentle entrance for empty cart view
  useLayoutEffect(() => {
    const el = emptyStateRef.current;
    if (!el || !isEmpty) return undefined;

    const mm = gsap.matchMedia();
    mm.add(MODORA_MM_QUERIES.motionOk, () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: MODORA_EASE.editorial } });
        tl.fromTo(
          el,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, clearProps: "transform,opacity" }
        ).from(
          ".modora-empty-bag-icon",
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.5,
            ease: "back.out(1.7)",
            clearProps: "transform,opacity",
          },
          "-=0.4"
        );
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [isEmpty]);

  // Tactile highlight when subtotal or total changes
  useLayoutEffect(() => {
    if (!prevTotalsRef.current.mounted) {
      prevTotalsRef.current = { subtotal, total, mounted: true };
      return undefined;
    }

    const changed =
      prevTotalsRef.current.subtotal !== subtotal ||
      prevTotalsRef.current.total !== total;
    prevTotalsRef.current = { subtotal, total, mounted: true };

    if (!changed || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      [subtotalRef.current, totalRef.current].forEach((node) => {
        if (!node) return;
        gsap.fromTo(
          node,
          { scale: 1.07, color: "#8E7B62" },
          {
            scale: 1,
            color: "#161513",
            duration: 0.34,
            ease: MODORA_EASE.micro,
            clearProps: "transform,color",
          }
        );
      });
    });

    return () => ctx.revert();
  }, [subtotal, total]);

  const pulseQuantityFeedback = (cartKey) => {
    if (prefersReducedMotion()) return;
    const qtyEl = qtyRefs.current[cartKey];
    const priceEl = linePriceRefs.current[cartKey];

    if (qtyEl) {
      gsap.fromTo(
        qtyEl,
        { scale: 1.24 },
        { scale: 1, duration: 0.24, ease: MODORA_EASE.micro, clearProps: "scale" }
      );
    }
    if (priceEl) {
      gsap.fromTo(
        priceEl,
        { opacity: 0.6, scale: 1.06 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.28,
          ease: MODORA_EASE.micro,
          clearProps: "transform,opacity",
        }
      );
    }
  };

  const animateAndRemoveItem = (cartKey) => {
    if (removingKeysRef.current.has(cartKey)) return;
    const rowEl = rowRefs.current[cartKey];

    if (!rowEl || prefersReducedMotion()) {
      removeItem(cartKey);
      return;
    }

    removingKeysRef.current.add(cartKey);
    gsap.set(rowEl, { height: rowEl.offsetHeight, overflow: "hidden" });
    gsap.to(rowEl, {
      opacity: 0,
      x: -18,
      height: 0,
      paddingTop: 0,
      paddingBottom: 0,
      duration: 0.32,
      ease: "power2.inOut",
      onComplete: () => {
        removingKeysRef.current.delete(cartKey);
        removeItem(cartKey);
      },
    });
  };

  const handleStepQuantity = (item, nextQty) => {
    if (nextQty <= 0) {
      animateAndRemoveItem(item.cartKey);
      return;
    }
    updateQuantity(item.cartKey, nextQty);
    pulseQuantityFeedback(item.cartKey);
  };

  return (
    <div
      ref={cartPageRef}
      className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16"
    >
      {/* Header */}
      <div className="border-b border-[#E6DFD3] pb-6 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E7B62] font-medium mb-1.5">
            {t("modoraDemo.cart.eyebrow", "MODORA Checkout Flow")}
          </p>
          <h1 className="modora-serif text-3xl sm:text-5xl font-medium text-[#161513]">
            {t("modoraDemo.cart.heading", "Shopping Bag")}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-[#6C665D]">
          {itemCount}{" "}
          {itemCount === 1
            ? t("modoraDemo.cart.item", "item")
            : t("modoraDemo.cart.items", "items")}{" "}
          {t("modoraDemo.cart.inYourBag", "in your bag")}
        </p>
      </div>

      {isEmpty ? (
        <div
          ref={emptyStateRef}
          className="bg-[#F2EDE5] border border-[#E6DFD3] max-w-xl mx-auto py-16 px-6 text-center my-8"
        >
          <div className="modora-empty-bag-icon w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#E6DFD3] flex items-center justify-center mx-auto mb-5 text-[#6C665D]">
            <LuShoppingBag className="w-5 h-5" />
          </div>
          <h2 className="modora-serif text-2xl sm:text-3xl font-medium text-[#161513] mb-2">
            {t("modoraDemo.cart.emptyTitle", "Your shopping bag is empty")}
          </h2>
          <p className="text-sm text-[#6C665D] mb-8 max-w-sm mx-auto">
            {t(
              "modoraDemo.cart.emptyDesc",
              "Explore our latest collection of garments, leather accessories, footwear, and lifestyle objects."
            )}
          </p>
          <Link
            to="/portfolio/ecommerce-demo/shop"
            className="modora-btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold active:scale-[0.98]"
          >
            <span>{t("modoraDemo.cart.continueShopping", "Continue Shopping")}</span>
            <LuArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-8 divide-y divide-[#E6DFD3] border-t border-b border-[#E6DFD3]">
            {items.map((item) => {
              const itemName = t(`modoraDemo.products.${item.id}.name`, item.name);
              const itemCat = t(
                `modoraDemo.categories.${item.category}`,
                item.category
              );
              return (
                <div
                  key={item.cartKey}
                  ref={(el) => {
                    if (el) rowRefs.current[item.cartKey] = el;
                    else delete rowRefs.current[item.cartKey];
                  }}
                  className="modora-cart-row py-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                >
                  <Link
                    to={`/portfolio/ecommerce-demo/product/${item.id}`}
                    className="w-24 sm:w-28 aspect-[3/4] bg-[#F2EDE5] shrink-0 overflow-hidden group"
                  >
                    <img
                      src={item.image}
                      alt={itemName}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#8E7B62]">
                          {itemCat}
                        </p>
                        <Link
                          to={`/portfolio/ecommerce-demo/product/${item.id}`}
                          className="text-base font-medium text-[#161513] hover:text-[#6C665D] transition-colors"
                        >
                          {itemName}
                        </Link>
                        <p className="text-xs text-[#6C665D] mt-1">
                          {t("modoraDemo.cart.sizeLabel", "Size:")}{" "}
                          <span className="text-[#161513]">{item.size}</span> ·{" "}
                          {t("modoraDemo.cart.shadeLabel", "Shade:")}{" "}
                          <span className="text-[#161513]">{item.color}</span>
                        </p>
                      </div>
                      <p
                        ref={(el) => {
                          if (el) linePriceRefs.current[item.cartKey] = el;
                          else delete linePriceRefs.current[item.cartKey];
                        }}
                        className="text-sm font-semibold text-[#161513] shrink-0"
                      >
                        ${item.price * item.quantity}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#DFD7C9] bg-white">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            handleStepQuantity(item, item.quantity - 1)
                          }
                          className="px-3 py-1.5 text-[#161513] hover:bg-[#F2EDE5] transition-colors cursor-pointer active:scale-90"
                        >
                          <LuMinus className="w-3 h-3" />
                        </button>
                        <span
                          ref={(el) => {
                            if (el) qtyRefs.current[item.cartKey] = el;
                            else delete qtyRefs.current[item.cartKey];
                          }}
                          className="w-9 text-center text-xs font-medium text-[#161513] inline-block"
                        >
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            handleStepQuantity(item, item.quantity + 1)
                          }
                          className="px-3 py-1.5 text-[#161513] hover:bg-[#F2EDE5] transition-colors cursor-pointer active:scale-90"
                        >
                          <LuPlus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => animateAndRemoveItem(item.cartKey)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#6C665D] hover:text-[#161513] transition-colors cursor-pointer active:scale-95"
                      >
                        <LuTrash2 className="w-3.5 h-3.5" />
                        <span>{t("modoraDemo.cart.remove", "Remove")}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-4">
            <div
              ref={summaryRef}
              className="bg-[#F2EDE5] border border-[#E6DFD3] p-6 sm:p-8 sticky top-24"
            >
              <h2 className="modora-serif text-2xl font-medium text-[#161513] mb-6">
                {t("modoraDemo.cart.summaryTitle", "Order Summary")}
              </h2>

              <div className="space-y-3 text-sm pb-5 border-b border-[#DCD3C4]">
                <div className="flex justify-between text-[#5E584F]">
                  <span>{t("modoraDemo.cart.subtotal", "Subtotal")}</span>
                  <span
                    ref={subtotalRef}
                    className="font-medium text-[#161513] inline-block origin-right"
                  >
                    ${subtotal}
                  </span>
                </div>
                <div className="flex justify-between text-[#5E584F]">
                  <span>{t("modoraDemo.cart.shipping", "Estimated Shipping")}</span>
                  <span className="font-medium text-[#161513]">
                    {shipping === 0
                      ? t("modoraDemo.cart.complimentary", "Complimentary")
                      : `$${shipping}`}
                  </span>
                </div>
              </div>

              <div className="flex justify-between items-baseline py-5 text-base font-semibold text-[#161513]">
                <span>{t("modoraDemo.cart.total", "Total")}</span>
                <span
                  ref={totalRef}
                  className="inline-block origin-right"
                >
                  ${total}
                </span>
              </div>

              {subtotal < 200 && (
                <p className="text-xs text-[#6C665D] mb-5">
                  {t("modoraDemo.cart.freeShippingHintBefore", "Add $")}
                  {200 - subtotal}
                  {t(
                    "modoraDemo.cart.freeShippingHintAfter",
                    " more to qualify for complimentary express shipping."
                  )}
                </p>
              )}

              <div className="space-y-3">
                <Link
                  to="/portfolio/ecommerce-demo/checkout"
                  className="modora-btn-primary w-full py-3.5 px-6 text-xs uppercase tracking-[0.16em] font-semibold inline-flex items-center justify-center gap-2 active:scale-[0.99]"
                >
                  <span>{t("modoraDemo.cart.proceedCheckout", "Proceed to Checkout")}</span>
                  <LuArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/portfolio/ecommerce-demo/shop"
                  className="modora-btn-outline w-full py-3 px-6 text-xs uppercase tracking-[0.16em] font-medium inline-flex items-center justify-center gap-2 active:scale-[0.99]"
                >
                  <LuArrowLeft className="w-3.5 h-3.5" />
                  <span>{t("modoraDemo.cart.continueShopping", "Continue Shopping")}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
