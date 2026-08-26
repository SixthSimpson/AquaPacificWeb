import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import BackgroundScene from "./components/BackgroundScene.jsx";

import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
// TEMPORARILY DISABLED — re-enable Pricing / Gallery / Reviews by uncommenting
// import Pricing from "./pages/Pricing.jsx";
// import Gallery from "./pages/Gallery.jsx";
// import Reviews from "./pages/Reviews.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <BackgroundScene />
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          {/* TEMPORARILY DISABLED — these paths fall through to the catch-all below
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/reviews" element={<Reviews />} />
          */}
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
