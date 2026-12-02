import React from "react";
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16 modora-animate-in">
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

      {items.length === 0 ? (
        <div className="bg-[#F2EDE5] border border-[#E6DFD3] max-w-xl mx-auto py-16 px-6 text-center my-8">
          <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#E6DFD3] flex items-center justify-center mx-auto mb-5 text-[#6C665D]">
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
            className="modora-btn-primary inline-flex items-center gap-2 px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold"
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
                  className="py-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                >
                  <Link
                    to={`/portfolio/ecommerce-demo/product/${item.id}`}
                    className="w-24 sm:w-28 aspect-[3/4] bg-[#F2EDE5] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={itemName}
                      className="w-full h-full object-cover"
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
                      <p className="text-sm font-semibold text-[#161513] shrink-0">
                        ${item.price * item.quantity}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#DFD7C9] bg-white">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(item.cartKey, item.quantity - 1)
                          }
                          className="px-3 py-1.5 text-[#161513] hover:bg-[#F2EDE5] cursor-pointer"
                        >
                          <LuMinus className="w-3 h-3" />
                        </button>
                        <span className="w-9 text-center text-xs font-medium text-[#161513]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(item.cartKey, item.quantity + 1)
                          }
                          className="px-3 py-1.5 text-[#161513] hover:bg-[#F2EDE5] cursor-pointer"
                        >
                          <LuPlus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.cartKey)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#6C665D] hover:text-[#161513] transition-colors cursor-pointer"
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
            <div className="bg-[#F2EDE5] border border-[#E6DFD3] p-6 sm:p-8 sticky top-24">
              <h2 className="modora-serif text-2xl font-medium text-[#161513] mb-6">
                {t("modoraDemo.cart.summaryTitle", "Order Summary")}
              </h2>

              <div className="space-y-3 text-sm pb-5 border-b border-[#DCD3C4]">
                <div className="flex justify-between text-[#5E584F]">
                  <span>{t("modoraDemo.cart.subtotal", "Subtotal")}</span>
                  <span className="font-medium text-[#161513]">${subtotal}</span>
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
                <span>${total}</span>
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
                  className="modora-btn-primary w-full py-3.5 px-6 text-xs uppercase tracking-[0.16em] font-semibold inline-flex items-center justify-center gap-2"
                >
                  <span>{t("modoraDemo.cart.proceedCheckout", "Proceed to Checkout")}</span>
                  <LuArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/portfolio/ecommerce-demo/shop"
                  className="modora-btn-outline w-full py-3 px-6 text-xs uppercase tracking-[0.16em] font-medium inline-flex items-center justify-center gap-2"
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
