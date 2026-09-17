import { Routes, Route } from "react-router-dom";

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

const Portfolio = () => {
  return (
    <>
      <Navbar />

      <main>
        <section id="home">
          <Home />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>
    </>
  );
};

const App = () => {
  return (
    <Routes>
      {/* Portfolio Home */}
      <Route path="/" element={<Portfolio />} />

      {/* Project Detail Pages */}
      <Route path="/ecommerce" element={<ECommerceApp />} />
      <Route path="/portfolio" element={<PortfolioWebsite />} />
      <Route path="/blog" element={<BlogPlatform />} />
      <Route path="/food-delivery" element={<FoodDeliveryApp />} />
      <Route path="/chat-app" element={<ChatApplication />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
    </Routes>
  );
};

export default App;