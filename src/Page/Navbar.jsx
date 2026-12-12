
import React, { useState, useEffect } from "react";
import { Link } from "react-scroll";
import {
  FaHouse,
  FaUser,
  FaCode,
  FaEnvelope,
  FaBars,
  FaXmark,
  FaArrowUpRightFromSquare,
  FaTerminal,
} from "react-icons/fa6";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const links = [
    { name: "Home", to: "home", icon: <FaHouse /> },
    { name: "About", to: "about", icon: <FaUser /> },
    { name: "Projects", to: "projects", icon: <FaCode /> },
    { name: "Contact", to: "contact", icon: <FaEnvelope /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollProgress(
        totalHeight > 0
          ? Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100))
          : 0
      );
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth > 1024) setMenuOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div
        className={`apple-nav-backdrop ${menuOpen ? "is-visible" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <header className={`apple-nav-wrapper ${scrolled ? "is-scrolled" : ""}`}>
        <nav
          className={`apple-navbar ${scrolled ? "apple-navbar-scrolled" : ""}`}
          aria-label="Primary Navigation"
        >
          <div className="apple-scroll-track">
            <div
              className="apple-scroll-progress"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          <div className="apple-nav-inner">

            {/* LOGO */}
            <Link
              to="home"
              smooth
              duration={500}
              offset={-80}
              className="apple-logo"
              onClick={closeMenu}
            >
              <div className="apple-logo-badge">
                <span className="logo-letter">A</span>
                <FaTerminal className="logo-hover-icon" />
                <span className="logo-pulse-ring" aria-hidden="true" />
              </div>

              <div className="apple-logo-text">
                <span className="apple-logo-name">
                  Aryan Rathod<span className="logo-dot">.</span>
                </span>

                <small className="apple-logo-sub">
                  <span className="status-beacon" aria-hidden="true" />
                  MERN DEVELOPER
                </small>
              </div>
            </Link>

            {/* NAVIGATION MENU */}
            <div
              className={`apple-nav-menu ${menuOpen ? "apple-menu-open" : ""}`}
              id="apple-navigation"
              aria-hidden={window.innerWidth <= 1024 ? !menuOpen : undefined}
            >
              <div className="apple-nav-links">
                {links.map((item, idx) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    smooth
                    duration={500}
                    offset={-80}
                    spy
                    activeClass="apple-nav-active"
                    className="apple-nav-link"
                    style={{ "--i": idx }}
                    onClick={closeMenu}
                    tabIndex={menuOpen || window.innerWidth > 1024 ? 0 : -1}
                  >
                    <span className="apple-link-icon">{item.icon}</span>
                    <span className="apple-link-label">{item.name}</span>
                    <span className="apple-link-dot" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              <Link
                to="contact"
                smooth
                duration={500}
                offset={-80}
                className="apple-talk-btn"
                onClick={closeMenu}
                tabIndex={menuOpen || window.innerWidth > 1024 ? 0 : -1}
              >
                <span className="apple-talk-bg" aria-hidden="true" />

                <span className="apple-talk-content">
                  <span>Let's Talk</span>
                  <span className="apple-talk-arrow">
                    <FaArrowUpRightFromSquare />
                  </span>
                </span>
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              className={`apple-mobile-toggle ${menuOpen ? "is-active" : ""}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="apple-navigation"
            >
              <span className="toggle-icon-wrap">
                {menuOpen ? <FaXmark /> : <FaBars />}
              </span>
            </button>
          </div>
        </nav>
      </header>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

        .apple-nav-wrapper,
        .apple-nav-wrapper *,
        .apple-nav-backdrop {
          box-sizing: border-box;
        }

        .apple-nav-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 9999;
          padding: 0;
          pointer-events: none;
          font-family: 'Inter', sans-serif;
          transition: padding 0.4s ease;
        }

        .apple-nav-wrapper.is-scrolled {
          padding: 12px 20px 0;
        }

        .apple-navbar {
          position: relative;
          width: 100%;
          max-width: 100%;
          margin: auto;
          pointer-events: auto;
          background: rgba(255,255,255,.72);
          backdrop-filter: saturate(180%) blur(24px);
          -webkit-backdrop-filter: saturate(180%) blur(24px);
          border-bottom: 1px solid rgba(15,23,42,.07);
          box-shadow: 0 1px 0 rgba(255,255,255,.6) inset;
          transition: all .4s ease;
        }

        .apple-navbar-scrolled {
          max-width: 1120px;
          border-radius: 999px;
          background: rgba(255,255,255,.86);
          border: 1px solid rgba(15,23,42,.08);
          box-shadow: 0 16px 40px -12px rgba(15,23,42,.12),
                      0 4px 12px -2px rgba(0,113,227,.06);
        }

        .apple-scroll-track {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          overflow: hidden;
          border-radius: inherit;
          pointer-events: none;
        }

        .apple-navbar-scrolled .apple-scroll-track {
          left: 26px;
          right: 26px;
          height: 2px;
        }

        .apple-scroll-progress {
          height: 100%;
          background: linear-gradient(90deg,#0071E3,#38BDF8,#6366F1);
          background-size: 200% 100%;
          animation: gradientShift 3s ease infinite;
          transition: width .12s ease-out;
          border-radius: 999px;
        }

        @keyframes gradientShift {
          0%,100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .apple-nav-inner {
          max-width: 1280px;
          height: 76px;
          margin: auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          transition: height .4s ease, padding .4s ease;
        }

        .apple-navbar-scrolled .apple-nav-inner {
          height: 62px;
          padding: 0 16px 0 20px;
        }

        /* LOGO */

        .apple-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          cursor: pointer;
          user-select: none;
          flex-shrink: 0;
          min-width: 0;
        }

        .apple-logo-badge {
          position: relative;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border-radius: 14px;
          background: linear-gradient(145deg,#18181B,#27272A);
          color: white;
          display: grid;
          place-items: center;
          overflow: hidden;
          box-shadow: 0 8px 18px -4px rgba(0,0,0,.2);
          transition: all .4s ease;
        }

        .apple-navbar-scrolled .apple-logo-badge {
          width: 38px;
          height: 38px;
          border-radius: 12px;
        }

        .logo-letter {
          font-family: 'Plus Jakarta Sans',sans-serif;
          font-size: 19px;
          font-weight: 800;
          transition: .3s ease;
        }

        .logo-hover-icon {
          position: absolute;
          font-size: 15px;
          transform: translateY(18px);
          opacity: 0;
          transition: .3s ease;
        }

        .logo-pulse-ring {
          position: absolute;
          inset: -2px;
          border-radius: 16px;
          border: 1.5px solid rgba(0,113,227,.45);
          opacity: 0;
          pointer-events: none;
        }

        .apple-logo:hover .apple-logo-badge {
          background: linear-gradient(135deg,#0071E3,#38BDF8);
          transform: rotate(-8deg) scale(1.06);
        }

        .apple-logo:hover .logo-letter {
          transform: translateY(-18px);
          opacity: 0;
        }

        .apple-logo:hover .logo-hover-icon {
          transform: translateY(0);
          opacity: 1;
        }

        .apple-logo:hover .logo-pulse-ring {
          animation: badgePulse 1.4s ease infinite;
        }

        @keyframes badgePulse {
          0% { opacity: .85; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.38); }
        }

        .apple-logo-text {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .apple-logo-name {
          font-family: 'Plus Jakarta Sans',sans-serif;
          color: #0F172A;
          font-size: 21px;
          font-weight: 800;
          letter-spacing: -.6px;
          line-height: 1.1;
          white-space: nowrap;
        }

        .logo-dot {
          color: #0071E3;
        }

        .apple-logo-sub {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.5px;
          color: #64748B;
          margin-top: 3px;
          white-space: nowrap;
        }

        .status-beacon {
          width: 6px;
          height: 6px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #10B981;
          animation: beaconPing 2.2s infinite;
        }

        @keyframes beaconPing {
          0%,100% { box-shadow: 0 0 0 0 rgba(16,185,129,.45); }
          60% { box-shadow: 0 0 0 5px rgba(16,185,129,0); }
        }

        /* DESKTOP NAVIGATION */

        .apple-nav-menu {
          display: flex;
          align-items: center;
          gap: 16px;
          min-width: 0;
        }

        .apple-nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
          background: rgba(241,245,249,.85);
          padding: 4px;
          border-radius: 999px;
          border: 1px solid rgba(15,23,42,.05);
          box-shadow: inset 0 1px 2px rgba(15,23,42,.03);
        }

        .apple-nav-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 16px;
          border-radius: 999px;
          color: #475569;
          font-size: 13.5px;
          font-weight: 500;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          transition: all .28s ease;
        }

        .apple-link-icon {
          font-size: 12px;
          color: #94A3B8;
          display: inline-flex;
          transition: .3s ease;
        }

        .apple-link-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #0071E3;
          opacity: 0;
          transform: scale(0);
          transition: .3s ease;
        }

        .apple-nav-link:hover {
          color: #0F172A;
          background: rgba(255,255,255,.75);
        }

        .apple-nav-link:hover .apple-link-icon {
          color: #0071E3;
          transform: translateY(-2px);
        }

        .apple-nav-link.apple-nav-active {
          background: white;
          color: #0071E3;
          font-weight: 600;
          box-shadow: 0 4px 12px -2px rgba(15,23,42,.08);
        }

        .apple-nav-link.apple-nav-active .apple-link-icon {
          color: #0071E3;
        }

        .apple-nav-link.apple-nav-active .apple-link-dot {
          opacity: 1;
          transform: scale(1);
        }

        /* CTA */

        .apple-talk-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 2px;
          border-radius: 999px;
          text-decoration: none;
          cursor: pointer;
          overflow: hidden;
          flex-shrink: 0;
          background: linear-gradient(135deg,#0071E3,#38BDF8,#6366F1);
          box-shadow: 0 8px 20px -6px rgba(0,113,227,.45);
          transition: .3s ease;
        }

        .apple-talk-bg {
          position: absolute;
          inset: 1.5px;
          border-radius: 999px;
          background: linear-gradient(135deg,#0F172A,#1E293B);
          transition: opacity .35s ease;
        }

        .apple-talk-content {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 20px;
          border-radius: 999px;
          color: white;
          font-size: 13.5px;
          font-weight: 600;
          white-space: nowrap;
        }

        .apple-talk-arrow {
          display: inline-flex;
          font-size: 11px;
          color: #38BDF8;
          transition: .3s ease;
        }

        .apple-talk-btn:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 12px 26px -6px rgba(0,113,227,.55);
        }

        .apple-talk-btn:hover .apple-talk-bg {
          opacity: 0;
        }

        .apple-talk-btn:hover .apple-talk-arrow {
          color: white;
          transform: translate(3px,-3px);
        }

        /* MOBILE BUTTON */

        .apple-mobile-toggle {
          display: none;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border: 1px solid rgba(15,23,42,.08);
          border-radius: 14px;
          background: rgba(241,245,249,.9);
          color: #0F172A;
          font-size: 17px;
          cursor: pointer;
          transition: .3s ease;
        }

        .toggle-icon-wrap {
          display: grid;
          place-items: center;
          transition: transform .3s ease;
        }

        .apple-mobile-toggle.is-active {
          background: #0F172A;
          color: white;
          border-color: #0F172A;
        }

        .apple-mobile-toggle.is-active .toggle-icon-wrap {
          transform: rotate(90deg);
        }

        .apple-nav-backdrop {
          display: none;
        }

        /* TABLET AND MOBILE */

        @media (max-width: 1024px) {

          .apple-nav-wrapper.is-scrolled {
            padding: 10px 12px 0;
          }

          .apple-navbar-scrolled {
            border-radius: 22px;
          }

          .apple-mobile-toggle {
            display: grid;
            place-items: center;
          }

          .apple-nav-backdrop {
            display: block;
            position: fixed;
            inset: 0;
            z-index: 9998;
            background: rgba(15,23,42,.28);
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: .3s ease;
          }

          .apple-nav-backdrop.is-visible {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
          }

          .apple-nav-menu {
            position: absolute;
            top: calc(100% + 10px);
            left: 12px;
            right: 12px;
            width: auto;
            max-height: calc(100dvh - 110px);
            overflow-y: auto;
            overscroll-behavior: contain;
            flex-direction: column;
            align-items: stretch;
            gap: 14px;
            padding: 16px;
            border-radius: 26px;
            background: rgba(255,255,255,.97);
            backdrop-filter: saturate(180%) blur(24px);
            -webkit-backdrop-filter: saturate(180%) blur(24px);
            border: 1px solid rgba(15,23,42,.08);
            box-shadow: 0 28px 56px -12px rgba(15,23,42,.18);
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transform: translateY(-14px) scale(.97);
            transform-origin: top center;
            transition: all .3s ease;
          }

          .apple-nav-menu.apple-menu-open {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0) scale(1);
          }

          .apple-nav-links {
            width: 100%;
            flex-direction: column;
            align-items: stretch;
            background: transparent;
            border: none;
            box-shadow: none;
            padding: 0;
            gap: 6px;
          }

          .apple-nav-link {
            width: 100%;
            padding: 13px 16px;
            border-radius: 16px;
            font-size: 15px;
            opacity: 0;
            transform: translateX(-10px);
            transition: opacity .3s ease,
                        transform .3s ease,
                        background .25s ease;
            transition-delay: calc(var(--i) * 45ms);
          }

          .apple-nav-menu.apple-menu-open .apple-nav-link {
            opacity: 1;
            transform: translateX(0);
          }

          .apple-nav-link.apple-nav-active {
            background: #F1F5F9;
            box-shadow: none;
          }

          .apple-link-dot {
            margin-left: auto;
          }

          .apple-talk-btn {
            width: 100%;
          }

          .apple-talk-content {
            width: 100%;
            justify-content: center;
            padding: 13px;
            font-size: 15px;
          }
        }

        /* SMALL MOBILE */

        @media (max-width: 480px) {

          .apple-nav-inner {
            height: 66px;
            padding: 0 15px;
            gap: 10px;
          }

          .apple-navbar-scrolled .apple-nav-inner {
            height: 58px;
            padding: 0 12px;
          }

          .apple-logo {
            gap: 9px;
          }

          .apple-logo-badge {
            width: 38px;
            height: 38px;
            border-radius: 12px;
          }

          .apple-logo-name {
            font-size: clamp(16px, 4.5vw, 19px);
            letter-spacing: -.5px;
          }

          .apple-logo-sub {
            font-size: 8px;
            letter-spacing: 1.1px;
          }

          .apple-mobile-toggle {
            width: 39px;
            height: 39px;
            border-radius: 12px;
          }

          .apple-nav-wrapper.is-scrolled {
            padding: 8px 8px 0;
          }

          .apple-navbar-scrolled {
            border-radius: 18px;
          }

          .apple-nav-menu {
            left: 8px;
            right: 8px;
            border-radius: 20px;
            padding: 14px;
          }

          .apple-navbar-scrolled .apple-scroll-track {
            left: 18px;
            right: 18px;
          }
        }

        /* EXTRA SMALL MOBILE */

        @media (max-width: 350px) {

          .apple-nav-inner {
            padding: 0 10px;
            gap: 7px;
          }

          .apple-logo {
            gap: 7px;
          }

          .apple-logo-badge {
            width: 34px;
            height: 34px;
            border-radius: 10px;
          }

          .apple-logo-name {
            font-size: 15px;
          }

          .apple-logo-sub {
            font-size: 7px;
            letter-spacing: .9px;
          }

          .apple-mobile-toggle {
            width: 36px;
            height: 36px;
          }
        }

        /* LARGE DESKTOP */

        @media (min-width: 1025px) {
          .apple-nav-menu {
            opacity: 1;
            visibility: visible;
            transform: none;
          }

          .apple-mobile-toggle {
            display: none;
          }
        }

        /* ACCESSIBILITY */

        .apple-logo:focus-visible,
        .apple-nav-link:focus-visible,
        .apple-talk-btn:focus-visible,
        .apple-mobile-toggle:focus-visible {
          outline: 3px solid #38BDF8;
          outline-offset: 4px;
        }

        @media (prefers-reduced-motion: reduce) {
          .apple-nav-wrapper *,
          .apple-nav-backdrop {
            animation: none !important;
            transition-duration: .01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
