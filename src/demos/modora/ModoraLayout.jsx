import React, { useEffect } from "react";
import { Link, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LuCheck, LuX } from "react-icons/lu";
import "./modora.css";
import { ModoraCartProvider, useModoraCart } from "./context/ModoraCartContext";
import ModoraNavbar from "./components/ModoraNavbar";
import ModoraFooter from "./components/ModoraFooter";

function ModoraToast() {
  const { t } = useTranslation();
  const { toast, dismissToast } = useModoraCart();
  if (!toast) return null;

  const productName = toast.productId
    ? t(`modoraDemo.products.${toast.productId}.name`, toast.fallbackName)
    : toast.fallbackName;

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#161513] text-[#FAF8F5] px-4 py-3.5 shadow-xl border border-white/10 flex items-center gap-3 modora-animate-in">
      <LuCheck className="w-4 h-4 text-[#C7B9A5] shrink-0" />
      <div className="text-xs flex-1">
        <p className="font-medium">
          {t("modoraDemo.toast.addedPrefix", "Added")} &ldquo;{productName}&rdquo;{" "}
          {t("modoraDemo.toast.addedSuffix", "to your bag")}
        </p>
        <Link
          to="/portfolio/ecommerce-demo/cart"
          className="inline-block mt-1 underline text-[#D6CBB8] hover:text-white"
        >
          {t("modoraDemo.toast.viewBag", "View Shopping Bag")}
        </Link>
      </div>
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Close notification"
        className="text-[#9C9489] hover:text-white cursor-pointer"
      >
        <LuX className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function ModoraLayout() {
  useEffect(() => {
    document.title = "MODORA — Style That Moves With You | Legacy IT Demo";
    return () => {
      document.title = "Legacy IT - Technology & Digital Solutions";
    };
  }, []);

  return (
    <ModoraCartProvider>
      <div className="modora-root">
        <ModoraNavbar />
        <main className="flex-1">
          <Outlet />
        </main>
        <ModoraFooter />
        <ModoraToast />
      </div>
    </ModoraCartProvider>
  );
}
