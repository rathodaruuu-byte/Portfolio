import React from "react";
import { Link } from "react-scroll";
import {
  FaHome,
  FaUserAlt,
  FaCode,
  FaEnvelope,
} from "react-icons/fa";

const Navbar = () => {
  const linkStyle = {
    color: "#fff",
    fontWeight: "500",
    cursor: "pointer",
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    textDecoration: "none",
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 999,
        padding: "15px 0",
        background: "rgba(0,0,0,0.85)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
      }}
    >
      <div className="container d-flex justify-content-between align-items-center">

        {/* LOGO */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {/* ROUND LOGO */}
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #ff9800, #ffc107)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: "bold",
              color: "#000",
              boxShadow: "0 4px 10px rgba(255,152,0,0.4)",
            }}
          >
            K
          </div>

          {/* NAME */}
          <span
            style={{
              fontSize: "22px",
              fontWeight: "bold",
              color: "#fff",
              letterSpacing: "1px",
            }}
          >
            <span style={{ color: "#ff9800" }}>kaushal</span>
          </span>
        </div>

        {/* NAV LINKS */}
        <div className="d-flex align-items-center gap-4">

          <Link
            to="home"
            smooth
            duration={500}
            offset={-70}
            style={linkStyle}
          >
            <FaHome />
            Home
          </Link>

          <Link
            to="about"
            smooth
            duration={500}
            offset={-70}
            style={linkStyle}
          >
            <FaUserAlt />
            About
          </Link>

          <Link
            to="projects"
            smooth
            duration={500}
            offset={-70}
            style={linkStyle}
          >
            <FaCode />
            Projects
          </Link>

          <Link
            to="contact"
            smooth
            duration={500}
            offset={-70}
            style={linkStyle}
          >
            <FaEnvelope />
            Contact
          </Link>

          {/* BUTTON */}
          <Link
            to="contact"
            smooth
            duration={500}
            offset={-70}
            style={{
              background: "linear-gradient(45deg, #ffc107, #ff9800)",
              padding: "8px 18px",
              borderRadius: "25px",
              color: "#000",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              cursor: "pointer",
            }}
          >
            <FaEnvelope />
            Hire Me
          </Link>

        </div>
      </div>

      {/* HOVER EFFECT */}
      <style>
        {`
          a, span {
            transition: 0.3s;
          }

          a:hover {
            color: #ff9800 !important;
            transform: translateY(-2px);
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;