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
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* MOBILE BACKDROP OVERLAY */}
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
          {/* TOP SCROLL PROGRESS LINE */}
          <div className="apple-scroll-track">
            <div
              className="apple-scroll-progress"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          <div className="apple-nav-inner">
            {/* ANIMATED STYLISH LOGO */}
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

            {/* NAV LINKS & CTA */}
            <div
              className={`apple-nav-menu ${menuOpen ? "apple-menu-open" : ""}`}
              id="apple-navigation"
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
              >
                <span className="apple-talk-bg" aria-hidden="true" />
                <span className="apple-talk-content">
                  <span>Let&apos;s Talk</span>
                  <span className="apple-talk-arrow">
                    <FaArrowUpRightFromSquare />
                  </span>
                </span>
              </Link>
            </div>

            {/* MOBILE BUTTON */}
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
        .apple-nav-wrapper * {
          box-sizing: border-box;
        }

        /* =========================
           FLOATING WRAPPER & GLASS
        ========================= */
        .apple-nav-wrapper {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 9999;
          padding: 0;
          pointer-events: none;
          transition: padding 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .apple-nav-wrapper.is-scrolled {
          padding: 12px 20px 0;
        }

        .apple-navbar {
          pointer-events: auto;
          position: relative;
          width: 100%;
          max-width: 100%;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: saturate(180%) blur(24px);
          -webkit-backdrop-filter: saturate(180%) blur(24px);
          border-bottom: 1px solid rgba(15, 23, 42, 0.07);
          box-shadow: 0 1px 0 rgba(255, 255, 255, 0.6) inset;
          transition: all 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Floating Island state when scrolled */
        .apple-navbar-scrolled {
          max-width: 1120px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.86);
          border: 1px solid rgba(15, 23, 42, 0.08);
          box-shadow:
            0 16px 40px -12px rgba(15, 23, 42, 0.12),
            0 4px 12px -2px rgba(0, 113, 227, 0.06),
            inset 0 1px 1px rgba(255, 255, 255, 0.9);
        }

        /* SCROLL PROGRESS BAR */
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
          background: linear-gradient(90deg, #0071E3 0%, #38BDF8 50%, #6366F1 100%);
          background-size: 200% 100%;
          animation: gradientShift 3s ease infinite;
          transition: width 0.12s ease-out;
          border-radius: 999px;
        }

        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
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
          transition: height 0.4s cubic-bezier(0.16, 1, 0.3, 1), padding 0.4s ease;
        }

        .apple-navbar-scrolled .apple-nav-inner {
          height: 62px;
          padding: 0 16px 0 20px;
        }

        /* =========================
           STYLISH ANIMATED LOGO
        ========================= */
        .apple-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          cursor: pointer;
          user-select: none;
        }

        .apple-logo-badge {
          position: relative;
          width: 42px;
          height: 42px;
          border-radius: 14px;
          background: linear-gradient(145deg, #18181B 0%, #27272A 100%);
          color: #FFFFFF;
          display: grid;
          place-items: center;
          overflow: visible;
          box-shadow:
            0 8px 18px -4px rgba(0, 0, 0, 0.2),
            inset 0 1px 1px rgba(255, 255, 255, 0.25);
          transition: all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .apple-navbar-scrolled .apple-logo-badge {
          width: 38px;
          height: 38px;
          border-radius: 12px;
        }

        .logo-pulse-ring {
          position: absolute;
          inset: -2px;
          border-radius: 16px;
          border: 1.5px solid rgba(0, 113, 227, 0.45);
          opacity: 0;
          transform: scale(0.95);
          pointer-events: none;
          transition: all 0.4s ease;
        }

        .apple-logo:hover .logo-pulse-ring {
          animation: badgePulse 1.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }

        @keyframes badgePulse {
          0% {
            opacity: 0.85;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(1.38);
          }
        }

        .logo-letter {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 19px;
          font-weight: 800;
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.25s ease;
        }

        .logo-hover-icon {
          position: absolute;
          font-size: 15px;
          color: #FFFFFF;
          transform: translateY(18px) scale(0.5) rotate(-15deg);
          opacity: 0;
          transition: all 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .apple-logo:hover .apple-logo-badge {
          background: linear-gradient(135deg, #0071E3 0%, #38BDF8 100%);
          transform: rotate(-8deg) scale(1.07);
          box-shadow: 0 10px 24px -4px rgba(0, 113, 227, 0.45);
        }

        .apple-logo:hover .logo-letter {
          transform: translateY(-18px) scale(0.7);
          opacity: 0;
        }

        .apple-logo:hover .logo-hover-icon {
          transform: translateY(0) scale(1) rotate(0deg);
          opacity: 1;
        }

        .apple-logo-text {
          display: flex;
          flex-direction: column;
        }

        .apple-logo-name {
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #0F172A;
          font-size: 21px;
          font-weight: 800;
          letter-spacing: -0.6px;
          line-height: 1.05;
        }

        .logo-dot {
          color: #0071E3;
          display: inline-block;
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .apple-logo:hover .logo-dot {
          transform: translateY(-3px) scale(1.3);
          color: #38BDF8;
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
        }

        .status-beacon {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #10B981;
          box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.5);
          animation: beaconPing 2.2s infinite;
        }

        @keyframes beaconPing {
          0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.45); }
          60% { box-shadow: 0 0 0 5px rgba(16, 185, 129, 0); }
        }

        /* =========================
           NAV LINKS & MICRO-INTERACTIONS
        ========================= */
        .apple-nav-menu {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .apple-nav-links {
          display: flex;
          align-items: center;
          gap: 4px;
          background: rgba(241, 245, 249, 0.85);
          padding: 4px;
          border-radius: 999px;
          border: 1px solid rgba(15, 23, 42, 0.05);
          box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.03);
        }

        .apple-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 8px 16px;
          border-radius: 999px;
          color: #475569;
          font-size: 13.5px;
          font-weight: 500;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .apple-link-icon {
          font-size: 12px;
          color: #94A3B8;
          display: inline-flex;
          transition: transform 0.32s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.25s ease;
        }

        .apple-link-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #0071E3;
          opacity: 0;
          transform: scale(0);
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .apple-nav-link:hover {
          color: #0F172A;
          background: rgba(255, 255, 255, 0.75);
        }

        .apple-nav-link:hover .apple-link-icon {
          color: #0071E3;
          transform: translateY(-2px) scale(1.15);
        }

        /* ACTIVE PILL STATE */
        .apple-nav-link.apple-nav-active {
          background: #FFFFFF;
          color: #0071E3;
          font-weight: 600;
          box-shadow:
            0 4px 12px -2px rgba(15, 23, 42, 0.08),
            0 1px 2px rgba(0, 113, 227, 0.08);
        }

        .apple-nav-link.apple-nav-active .apple-link-icon {
          color: #0071E3;
          transform: scale(1.08);
        }

        .apple-nav-link.apple-nav-active .apple-link-dot {
          opacity: 1;
          transform: scale(1);
        }

        /* =========================
           NEXT-GEN CTA BUTTON
        ========================= */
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
          background: linear-gradient(135deg, #0071E3, #38BDF8, #6366F1);
          box-shadow: 0 8px 20px -6px rgba(0, 113, 227, 0.45);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
                      box-shadow 0.3s ease;
        }

        .apple-talk-bg {
          position: absolute;
          inset: 1.5px;
          border-radius: 999px;
          background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
          transition: opacity 0.35s ease;
          z-index: 0;
        }

        .apple-talk-content {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 9px 20px;
          border-radius: 999px;
          color: #FFFFFF;
          font-size: 13.5px;
          font-weight: 600;
          letter-spacing: -0.1px;
          overflow: hidden;
        }

        /* Diagonal Glass Shine */
        .apple-talk-content::before {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 65%;
          height: 100%;
          background: linear-gradient(
            115deg,
            transparent,
            rgba(255, 255, 255, 0.35),
            transparent
          );
          transition: left 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .apple-talk-btn:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 12px 26px -6px rgba(0, 113, 227, 0.55);
        }

        .apple-talk-btn:hover .apple-talk-bg {
          opacity: 0;
        }

        .apple-talk-btn:hover .apple-talk-content::before {
          left: 140%;
        }

        .apple-talk-btn:active {
          transform: translateY(0) scale(0.97);
        }

        .apple-talk-arrow {
          display: inline-flex;
          font-size: 11px;
          color: #38BDF8;
          transition: transform 0.32s cubic-bezier(0.34, 1.56, 0.64, 1), color 0.3s ease;
        }

        .apple-talk-btn:hover .apple-talk-arrow {
          color: #FFFFFF;
          transform: translate(3px, -3px) scale(1.1);
        }

        /* =========================
           MOBILE MENU & BACKDROP
        ========================= */
        .apple-nav-backdrop {
          display: none;
        }

        .apple-mobile-toggle {
          display: none;
          width: 42px;
          height: 42px;
          border: 1px solid rgba(15, 23, 42, 0.08);
          border-radius: 14px;
          background: rgba(241, 245, 249, 0.9);
          color: #0F172A;
          font-size: 17px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .toggle-icon-wrap {
          display: grid;
          place-items: center;
          transition: transform 0.3s ease;
        }

        .apple-mobile-toggle:hover {
          background: #FFFFFF;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.08);
        }

        .apple-mobile-toggle.is-active {
          background: #0F172A;
          color: #FFFFFF;
          border-color: #0F172A;
        }

        .apple-mobile-toggle.is-active .toggle-icon-wrap {
          transform: rotate(90deg);
        }

        @media (max-width: 880px) {
          .apple-nav-wrapper.is-scrolled {
            padding: 10px 12px 0;
          }

          .apple-nav-backdrop {
            display: block;
            position: fixed;
            inset: 0;
            z-index: 9998;
            background: rgba(15, 23, 42, 0.25);
            backdrop-filter: blur(4px);
            -webkit-backdrop-filter: blur(4px);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
          }

          .apple-nav-backdrop.is-visible {
            opacity: 1;
            visibility: visible;
          }

          .apple-mobile-toggle {
            display: grid;
            place-items: center;
          }

          .apple-nav-menu {
            position: absolute;
            top: calc(100% + 10px);
            left: 12px;
            right: 12px;
            flex-direction: column;
            align-items: stretch;
            gap: 14px;
            padding: 16px;
            border-radius: 26px;
            background: rgba(255, 255, 255, 0.96);
            backdrop-filter: saturate(180%) blur(24px);
            -webkit-backdrop-filter: saturate(180%) blur(24px);
            border: 1px solid rgba(15, 23, 42, 0.08);
            box-shadow:
              0 28px 56px -12px rgba(15, 23, 42, 0.18),
              inset 0 1px 0 rgba(255, 255, 255, 0.9);
            opacity: 0;
            visibility: hidden;
            transform: translateY(-14px) scale(0.96);
            transform-origin: top center;
            transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .apple-nav-menu.apple-menu-open {
            opacity: 1;
            visibility: visible;
            transform: translateY(0) scale(1);
          }

          .apple-nav-links {
            flex-direction: column;
            align-items: stretch;
            background: transparent;
            border: none;
            box-shadow: none;
            padding: 0;
            gap: 6px;
          }

          .apple-nav-link {
            padding: 13px 16px;
            border-radius: 16px;
            font-size: 15px;
            opacity: 0;
            transform: translateX(-10px);
            transition:
              opacity 0.3s ease,
              transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              background 0.25s ease,
              color 0.25s ease;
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

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;