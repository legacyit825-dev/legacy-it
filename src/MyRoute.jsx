
import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";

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
import BrewBloomLanding from "./demos/cafe/pages/BrewBloomLanding";
import AgencyLayout from "./demos/agency/AgencyLayout";
import AgencyLanding from "./demos/agency/pages/AgencyLanding";
import AgencyProjectDetail from "./demos/agency/pages/AgencyProjectDetail";
import CoachLayout from "./demos/coach/CoachLayout";
import CoachHome from "./demos/coach/pages/CoachHome";
import CoachAbout from "./demos/coach/pages/CoachAbout";
import CoachPrograms from "./demos/coach/pages/CoachPrograms";
import CoachProgramDetail from "./demos/coach/pages/CoachProgramDetail";
import CoachResources from "./demos/coach/pages/CoachResources";
import CoachResourceDetail from "./demos/coach/pages/CoachResourceDetail";
import CoachBooking from "./demos/coach/pages/CoachBooking";
import CoachContact from "./demos/coach/pages/CoachContact";

const MyRoute = () => {
  return (
    <Routes>
      {/* Main Pages */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/services" element={<Services />} />
      <Route path="/portfolio" element={<Portfolio />} />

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

      {/* Isolated Specialty Café Template Demo (BREW & BLOOM) */}
      <Route path="/portfolio/cafe-demo" element={<BrewBloomLanding />} />
      <Route path="/portfolio/cafe-demo/*" element={<Navigate to="/portfolio/cafe-demo" replace />} />

      {/* Isolated Creative Agency Portfolio Demo (FORME STUDIO) */}
      <Route path="/portfolio/agency-demo" element={<AgencyLayout />}>
        <Route index element={<AgencyLanding />} />
        <Route path="work/:projectId" element={<AgencyProjectDetail />} />
        <Route path="*" element={<Navigate to="/portfolio/agency-demo" replace />} />
      </Route>

      {/* Isolated Personal Brand & Coaching Demo (ELEVATE) */}
      <Route path="/portfolio/coach-demo" element={<CoachLayout />}>
        <Route index element={<CoachHome />} />
        <Route path="about" element={<CoachAbout />} />
        <Route path="coaching" element={<CoachPrograms />} />
        <Route path="coaching/:programId" element={<CoachProgramDetail />} />
        <Route path="resources" element={<CoachResources />} />
        <Route path="resources/:slug" element={<CoachResourceDetail />} />
        <Route path="book" element={<CoachBooking />} />
        <Route path="contact" element={<CoachContact />} />
        <Route path="*" element={<Navigate to="/portfolio/coach-demo" replace />} />
      </Route>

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
