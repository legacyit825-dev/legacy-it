
import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import PortfolioProjectDetail from "./pages/PortfolioProjectDetail";

import WebDevelopment from "./pages/WebDevelopment";
import MobileDevelopment from "./pages/MobileDevelopment";
import GraphicDesigning from "./pages/GraphicDesigning";
import VideoEditing from "./pages/VideoEditing";
import DigitalMarketing from "./pages/DigitalMarketing";

import LegalPolicy from "./pages/LegalPolicy";
import LegalTerms from "./pages/LegalTerms";

import ModoraLayout from "./demos/modora/ModoraLayout";
import ModoraHome from "./demos/modora/pages/ModoraHome";
import ModoraShop from "./demos/modora/pages/ModoraShop";
import ModoraProductDetail from "./demos/modora/pages/ModoraProductDetail";
import ModoraCart from "./demos/modora/pages/ModoraCart";
import ModoraCheckout from "./demos/modora/pages/ModoraCheckout";

import NexoraLanding from "./demos/nexora/pages/NexoraLanding";

const MyRoute = () => {
  return (
    <Routes>
      {/* Main Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/services" element={<Services />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/portfolio/project/:projectId" element={<PortfolioProjectDetail />} />

      {/* Isolated E-Commerce Demo Store (MODORA) */}
      <Route path="/portfolio/ecommerce-demo" element={<ModoraLayout />}>
        <Route index element={<ModoraHome />} />
        <Route path="shop" element={<ModoraShop />} />
        <Route path="product/:id" element={<ModoraProductDetail />} />
        <Route path="cart" element={<ModoraCart />} />
        <Route path="checkout" element={<ModoraCheckout />} />
        <Route path="*" element={<Navigate to="/portfolio/ecommerce-demo" replace />} />
      </Route>

      {/* Isolated SaaS Startup Template Demo (NEXORA) */}
      <Route path="/portfolio/saas-demo" element={<NexoraLanding />} />

      {/* Individual Services */}
      <Route path="/services/web-development" element={<WebDevelopment />} />
      <Route path="/services/mobile-app-development" element={<MobileDevelopment />} />
      <Route path="/services/graphic-designing" element={<GraphicDesigning />} />
      <Route path="/services/video-editing" element={<VideoEditing />} />
      <Route path="/services/digital-marketing" element={<DigitalMarketing />} />

      {/* Legal Pages */}
      <Route path="/privacy-policy" element={<LegalPolicy />} />
      <Route path="/terms-and-conditions" element={<LegalTerms />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default MyRoute;
