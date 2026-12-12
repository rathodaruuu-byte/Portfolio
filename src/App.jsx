import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import Navbar from "./Page/Navbar";
import Home from "./Page/Home";
import About from "./Page/About";
import Projects from "./Page/Projects";
import Contact from "./Page/Contact";

// Project Pages
import ECommerceApp from "./Projects/ECommerceApp";
import PortfolioWebsite from "./Projects/PortfolioWebsite";
import BlogPlatform from "./Projects/BlogPlatform";
import FoodDeliveryApp from "./Projects/FoodDeliveryApp";
import ChatApplication from "./Projects/ChatApplication";
import AdminDashboard from "./Projects/AdminDashboard";

// Page change hone par instantly top par scroll kare
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

const Portfolio = () => {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Projects />
        <Contact />
      </main>
    </>
  );
};

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Portfolio Home */}
        <Route path="/" element={<Portfolio />} />

        {/* Project Detail Pages */}
        <Route path="/ecommerce" element={<ECommerceApp />} />
        <Route path="/portfolio" element={<PortfolioWebsite />} />
        <Route path="/pothfolio" element={<Navigate to="/portfolio" replace />} />
        <Route path="/blog" element={<BlogPlatform />} />
        <Route path="/food-delivery" element={<FoodDeliveryApp />} />
        <Route path="/chat-app" element={<ChatApplication />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        {/* Fallback for unknown routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
};

export default App;