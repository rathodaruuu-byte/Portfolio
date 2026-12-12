import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaJsSquare,
  FaBootstrap,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaGitAlt,
  FaLaptopCode,
  FaCode,
  FaExternalLinkAlt,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";

const AboutStyles = React.memo(() => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

    @keyframes aboutBeacon {
      0% { transform: scale(1); opacity: 0.75; }
      75%, 100% { transform: scale(2.5); opacity: 0; }
    }

    .apple-about,
    .apple-about * {
      box-sizing: border-box;
    }

    .apple-about {
      --blue: #0071E3;
      --cyan: #38BDF8;
      --ink: #0F172A;
      --muted: #64748B;
      position: relative;
      width: 100%;
      padding: 96px 24px 72px;
      background: #FFFFFF;
      color: var(--ink);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    .apple-about-container {
      max-width: 1240px;
      margin: auto;
    }

    /* =========================
       TOP LINE & SECTION HEADER
    ========================= */
    .apple-top-line {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 16px;
      margin-bottom: 42px;
      border-bottom: 1px solid rgba(15, 23, 42, 0.08);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.6px;
      color: var(--muted);
    }

    .apple-top-line span:first-child {
      color: var(--blue);
    }

    .apple-about-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 24px;
      margin-bottom: 48px;
    }

    .apple-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 11.5px;
      font-weight: 800;
      letter-spacing: 2px;
      color: var(--blue);
      margin-bottom: 12px;
    }

    .apple-about-header h1,
    .apple-skills-heading h2 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0;
      font-size: clamp(40px, 5vw, 64px);
      font-weight: 800;
      line-height: 1.04;
      letter-spacing: -2.2px;
      color: var(--ink);
    }

    .apple-about-header h1 span,
    .apple-skills-heading h2 span {
      background: linear-gradient(135deg, #0071E3, #38BDF8);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .apple-about-header p,
    .apple-skills-heading p {
      max-width: 390px;
      margin: 0;
      font-size: 15px;
      line-height: 1.65;
      color: var(--muted);
    }

    /* =========================
       MAIN BENTO LAYOUT (GPU CARDS)
    ========================= */
    .apple-about-main {
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      gap: 24px;
      margin-bottom: 80px;
    }

    .apple-bento-card {
      position: relative;
      background: linear-gradient(145deg, rgba(248, 250, 252, 0.96), rgba(241, 245, 249, 0.88));
      border-radius: 28px;
      border: 1px solid rgba(15, 23, 42, 0.07);
      box-shadow: 0 14px 32px -14px rgba(15, 23, 42, 0.07);
      transform: translate3d(0, 0, 0);
      transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                  border-color 0.25s ease;
    }

    .apple-bento-card::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      box-shadow: 0 24px 50px -14px rgba(15, 23, 42, 0.13);
      opacity: 0;
      pointer-events: none;
      z-index: -1;
      transition: opacity 0.32s ease;
    }

    .apple-bento-card:hover {
      transform: translate3d(0, -4px, 0);
      border-color: rgba(0, 113, 227, 0.2);
    }

    .apple-bento-card:hover::after {
      opacity: 1;
    }

    /* =========================
       LEFT STORY CARD
    ========================= */
    .apple-intro-box {
      padding: 48px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .apple-card-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.8px;
      color: var(--muted);
      margin-bottom: 24px;
    }

    .apple-accent-dot {
      position: relative;
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--blue);
    }

    .apple-accent-dot::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: var(--blue);
      animation: aboutBeacon 2.4s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    .apple-intro-box h2 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 16px;
      font-size: clamp(34px, 4vw, 48px);
      font-weight: 800;
      line-height: 1.06;
      letter-spacing: -1.8px;
      color: var(--ink);
    }

    .apple-intro-box h2 span {
      color: var(--blue);
    }

    .apple-lead {
      margin: 0 0 22px;
      font-size: 18px;
      font-weight: 600;
      line-height: 1.5;
      color: #1E293B;
    }

    .apple-divider {
      width: 100%;
      height: 1px;
      background: rgba(15, 23, 42, 0.08);
      margin-bottom: 22px;
    }

    .apple-desc {
      margin: 0 0 15px;
      font-size: 15px;
      line-height: 1.72;
      color: var(--muted);
    }

    /* =========================
       BUTTONS (MATCHING NAVBAR & HOME)
    ========================= */
    .apple-about-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin: 26px 0 28px;
    }

    .apple-btn-primary {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1.5px;
      border-radius: 999px;
      text-decoration: none;
      overflow: hidden;
      background: linear-gradient(135deg, #0071E3, #38BDF8, #6366F1);
      transform: translate3d(0, 0, 0);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
      -webkit-tap-highlight-color: transparent;
    }

    .btn-primary-bg {
      position: absolute;
      inset: 1.5px;
      border-radius: 999px;
      background: var(--ink);
      transition: opacity 0.25s ease;
      z-index: 0;
    }

    .btn-primary-content {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 12px 24px;
      border-radius: 999px;
      color: #FFFFFF;
      font-size: 14px;
      font-weight: 600;
      overflow: hidden;
    }

    .btn-primary-content::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 55%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.28), transparent);
      transform: translateX(-160%) skewX(-22deg);
      transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
      pointer-events: none;
    }

    .btn-download-icon {
      display: inline-flex;
      font-size: 13px;
      color: var(--cyan);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s ease;
    }

    .apple-btn-primary:hover {
      transform: translate3d(0, -2px, 0) scale(1.015);
    }

    .apple-btn-primary:hover .btn-primary-bg {
      opacity: 0;
    }

    .apple-btn-primary:hover .btn-primary-content::before {
      transform: translateX(280%) skewX(-22deg);
    }

    .apple-btn-primary:hover .btn-download-icon {
      color: #FFFFFF;
      transform: translateY(2px);
    }

    .apple-btn-primary:active {
      transform: scale(0.98);
    }

    .apple-btn-secondary {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 13px 24px;
      border-radius: 999px;
      background: #FFFFFF;
      color: var(--ink);
      font-size: 14px;
      font-weight: 600;
      border: 1px solid rgba(15, 23, 42, 0.1);
      cursor: pointer;
      transform: translate3d(0, 0, 0);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  border-color 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }

    .btn-secondary-arrow {
      font-size: 12px;
      color: var(--blue);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .apple-btn-secondary:hover {
      background: #F1F5F9;
      border-color: rgba(0, 113, 227, 0.25);
      transform: translate3d(0, -2px, 0);
    }

    .apple-btn-secondary:hover .btn-secondary-arrow {
      transform: translateX(3px);
    }

    .apple-btn-secondary:active {
      transform: scale(0.98);
    }

    .apple-status-note {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.3px;
      color: #334155;
    }

    .apple-pulse-dot {
      position: relative;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10B981;
    }

    .apple-pulse-dot::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: #10B981;
      animation: aboutBeacon 2.1s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    /* =========================
       RIGHT COLUMN
    ========================= */
    .apple-about-right {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .apple-profile-card {
      padding: 26px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .apple-profile-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.4px;
      color: var(--muted);
      margin-bottom: 16px;
    }

    .apple-year-pill {
      background: #FFFFFF;
      color: var(--blue);
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      border: 1px solid rgba(0, 113, 227, 0.12);
    }

    .apple-profile-visual {
      position: relative;
      height: 280px;
      background: linear-gradient(160deg, #FFFFFF, #EFF6FF);
      border-radius: 22px;
      border: 1px solid rgba(255, 255, 255, 0.9);
      overflow: hidden;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      margin-bottom: 18px;
    }

    .apple-watermark {
      position: absolute;
      top: 14px;
      left: 18px;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 62px;
      font-weight: 800;
      color: rgba(0, 113, 227, 0.08);
      user-select: none;
    }

    .apple-profile-visual img {
      position: relative;
      z-index: 1;
      height: 92%;
      object-fit: contain;
      transform: translate3d(0, 0, 0) scale(1);
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .apple-profile-card:hover .apple-profile-visual img {
      transform: translate3d(0, 0, 0) scale(1.04);
    }

    .apple-profile-visual.img-fallback {
      background: linear-gradient(145deg, #0071E3, #38BDF8);
      align-items: center;
    }

    .apple-profile-visual.img-fallback::after {
      content: "AR";
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 72px;
      font-weight: 800;
      color: rgba(255, 255, 255, 0.9);
    }

    .apple-profile-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .apple-profile-bottom h3 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 2px;
      font-size: 18px;
      font-weight: 800;
      color: var(--ink);
    }

    .apple-profile-bottom span {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1px;
      color: var(--muted);
    }

    .apple-icon-circle {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: #FFFFFF;
      color: var(--blue);
      border: 1px solid rgba(15, 23, 42, 0.07);
      display: grid;
      place-items: center;
      font-size: 13px;
      cursor: pointer;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  color 0.2s ease;
    }

    .apple-profile-card:hover .apple-icon-circle {
      background: var(--blue);
      color: #FFFFFF;
      transform: translate3d(2px, -2px, 0);
    }

    /* STATS GRID */
    .apple-stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
    }

    .apple-stat-card {
      padding: 20px 14px;
      text-align: center;
      border-radius: 22px;
    }

    .apple-stat-icon {
      display: inline-grid;
      place-items: center;
      width: 38px;
      height: 38px;
      border-radius: 11px;
      background: #FFFFFF;
      color: var(--blue);
      font-size: 15px;
      margin-bottom: 10px;
      border: 1px solid rgba(15, 23, 42, 0.05);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  color 0.2s ease;
    }

    .apple-stat-card:hover .apple-stat-icon {
      background: var(--blue);
      color: #FFFFFF;
      transform: scale(1.08) rotate(-4deg);
    }

    .apple-stat-card h3 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 3px;
      font-size: 21px;
      font-weight: 800;
      color: var(--ink);
    }

    .apple-stat-card p {
      margin: 0;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1px;
      color: var(--muted);
    }

    /* QUOTE CARD */
    .apple-quote-card {
      padding: 26px 28px;
      background:
        radial-gradient(circle at 92% 15%, rgba(0, 113, 227, 0.28), transparent 55%),
        linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
      border-color: rgba(255, 255, 255, 0.08);
      color: #FFFFFF;
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .apple-quote-card:hover {
      border-color: rgba(56, 189, 248, 0.35);
    }

    .quote-symbol {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 46px;
      font-weight: 800;
      line-height: 1;
      color: var(--cyan);
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .apple-quote-card:hover .quote-symbol {
      transform: scale(1.1) rotate(-6deg);
    }

    .apple-quote-card p {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0;
      font-size: 18px;
      font-weight: 700;
      line-height: 1.3;
    }

    .apple-quote-card p span {
      color: var(--cyan);
    }

    /* =========================
       SKILLS SECTION (BRAND INTERACTIVE)
    ========================= */
    .apple-skills-section {
      margin-bottom: 52px;
    }

    .apple-skills-heading {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 24px;
      margin-bottom: 36px;
    }

    .apple-skills-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 16px;
    }

    .apple-skill-card {
      position: relative;
      background: linear-gradient(145deg, rgba(248, 250, 252, 0.96), rgba(241, 245, 249, 0.88));
      border-radius: 22px;
      padding: 22px;
      border: 1px solid rgba(15, 23, 42, 0.07);
      display: flex;
      align-items: center;
      gap: 15px;
      transform: translate3d(0, 0, 0);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.25s ease,
                  border-color 0.25s ease;
    }

    .apple-skill-card::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      box-shadow: 0 16px 34px -12px rgba(15, 23, 42, 0.12);
      opacity: 0;
      pointer-events: none;
      z-index: -1;
      transition: opacity 0.28s ease;
    }

    .apple-skill-card:hover {
      background: #FFFFFF;
      border-color: rgba(0, 113, 227, 0.28);
      transform: translate3d(0, -4px, 0);
    }

    .apple-skill-card:hover::after {
      opacity: 1;
    }

    .apple-skill-top {
      display: flex;
      align-items: center;
    }

    .apple-skill-icon {
      width: 48px;
      height: 48px;
      border-radius: 14px;
      background: #FFFFFF;
      color: var(--skill-color, #0071E3);
      display: grid;
      place-items: center;
      font-size: 22px;
      border: 1px solid rgba(15, 23, 42, 0.06);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  color 0.2s ease;
    }

    .apple-skill-card:hover .apple-skill-icon {
      background: var(--skill-color, #0071E3);
      color: #FFFFFF;
      transform: scale(1.08) rotate(-4deg);
    }

    .apple-skill-info {
      flex: 1;
      min-width: 0;
    }

    .apple-skill-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 2px;
    }

    .apple-skill-num {
      font-size: 10px;
      font-weight: 800;
      color: var(--blue);
      background: rgba(0, 113, 227, 0.08);
      padding: 2px 7px;
      border-radius: 999px;
    }

    .apple-skill-info h4 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0;
      font-size: 16.5px;
      font-weight: 700;
      color: var(--ink);
    }

    .apple-skill-info span.skill-cat {
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 1px;
      color: var(--muted);
    }

    .apple-skill-arrow {
      font-size: 13px;
      color: #94A3B8;
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s ease;
    }

    .apple-skill-card:hover .apple-skill-arrow {
      color: var(--blue);
      transform: translate3d(4px, 0, 0);
    }

    /* =========================
       BOTTOM BAR
    ========================= */
    .apple-about-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 22px;
      border-top: 1px solid rgba(15, 23, 42, 0.08);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.6px;
      color: var(--muted);
    }

    .apple-about-bottom span:last-child {
      color: var(--blue);
    }

    /* =========================
       RESPONSIVE
    ========================= */
    @media (max-width: 960px) {
      .apple-about-main {
        grid-template-columns: 1fr;
      }

      .apple-about-header,
      .apple-skills-heading {
        flex-direction: column;
        align-items: flex-start;
      }

      .apple-skills-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 600px) {
      .apple-about {
        padding: 68px 14px 44px;
      }

      .apple-intro-box {
        padding: 30px 22px;
      }

      .apple-about-buttons {
        flex-direction: column;
      }

      .apple-btn-primary,
      .btn-primary-content,
      .apple-btn-secondary {
        width: 100%;
        justify-content: center;
      }

      .apple-stats-grid {
        grid-template-columns: 1fr;
      }

      .apple-skills-grid {
        grid-template-columns: 1fr;
      }

      .apple-about-bottom {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .apple-about *,
      .apple-about *::before,
      .apple-about *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `}</style>
));

const About = () => {
  const skills = [
    { name: "React.js", icon: <FaReact />, category: "FRONTEND", color: "#0EA5E9" },
    { name: "Node.js", icon: <FaNodeJs />, category: "BACKEND", color: "#16A34A" },
    { name: "MongoDB", icon: <FaDatabase />, category: "DATABASE", color: "#15803D" },
    { name: "JavaScript", icon: <FaJsSquare />, category: "LANGUAGE", color: "#CA8A04" },
    { name: "Bootstrap", icon: <FaBootstrap />, category: "FRAMEWORK", color: "#7C3AED" },
    { name: "HTML5", icon: <FaHtml5 />, category: "STRUCTURE", color: "#EA580C" },
    { name: "CSS3", icon: <FaCss3Alt />, category: "STYLING", color: "#2563EB" },
    { name: "Git", icon: <FaGitAlt />, category: "VERSION CONTROL", color: "#DC2626" },
    { name: "GitHub", icon: <FaGithub />, category: "CODE HOSTING", color: "#0F172A" },
  ];

  const stats = [
    { number: "MERN", label: "TECH STACK", icon: <FaLaptopCode /> },
    { number: "09", label: "CORE SKILLS", icon: <FaCode /> },
    { number: "WEB", label: "DEVELOPMENT", icon: <FaDatabase /> },
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <AboutStyles />

      <section className="apple-about" id="about">
        <div className="apple-about-container">
          {/* TOP HEADER */}
          <div className="apple-top-line">
            <span>02 / ABOUT ME</span>
            <span>THE PERSON BEHIND THE PIXELS</span>
          </div>

          {/* SECTION HEADING */}
          <div className="apple-about-header">
            <div>
              <span className="apple-eyebrow">GET TO KNOW ME</span>
              <h1>
                Behind the <br />
                <span>Code.</span>
              </h1>
            </div>

            <p>
              A little about who I am, what I do and what inspires me to create
              modern web applications.
            </p>
          </div>

          {/* MAIN BENTO GRID */}
          <div className="apple-about-main">
            {/* LEFT STORY CARD */}
            <div className="apple-bento-card apple-intro-box">
              <div>
                <div className="apple-card-top">
                  <span>01 — MY STORY</span>
                  <span className="apple-accent-dot" aria-hidden="true" />
                </div>

                <h2>
                  Hello, <br />
                  I&apos;m <span>Aryan.</span>
                </h2>

                <p className="apple-lead">
                  A passionate MERN Stack Developer who loves turning creative
                  ideas into meaningful digital experiences.
                </p>

                <div className="apple-divider" />

                <p className="apple-desc">
                  I&apos;m a developer focused on building modern, scalable and
                  responsive web applications. I enjoy creating intuitive
                  frontend experiences and developing reliable backend
                  functionality.
                </p>

                <p className="apple-desc">
                  I work with React, Node.js, Express and MongoDB. I continuously
                  explore new technologies and improve my development skills by
                  building practical projects.
                </p>

                <p className="apple-desc">
                  My goal is simple: combine thoughtful design with clean code to
                  create digital products that look great and work smoothly.
                </p>
              </div>

              <div>
                {/* BUTTONS */}
                <div className="apple-about-buttons">
                  <a
                    href="/rathod%20aryan%20_cv.pdf"
                    download
                    className="apple-btn-primary"
                  >
                    <span className="btn-primary-bg" aria-hidden="true" />
                    <span className="btn-primary-content">
                      <span>Download Resume</span>
                      <span className="btn-download-icon">
                        <FaDownload />
                      </span>
                    </span>
                  </a>

                  <button
                    type="button"
                    className="apple-btn-secondary"
                    onClick={() => scrollToSection("contact")}
                  >
                    <span>Let&apos;s Connect</span>
                    <FaArrowRight className="btn-secondary-arrow" />
                  </button>
                </div>

                <div className="apple-status-note">
                  <span className="apple-pulse-dot" aria-hidden="true" />
                  ALWAYS LEARNING. ALWAYS BUILDING.
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="apple-about-right">
              {/* PROFILE CARD */}
              <div className="apple-bento-card apple-profile-card">
                <div className="apple-profile-top">
                  <span>THE DEVELOPER</span>
                  <span className="apple-year-pill">AR / 2026</span>
                </div>

                <div className="apple-profile-visual">
                  <span className="apple-watermark" aria-hidden="true">
                    AR.
                  </span>
                  <img
                    src="/person2.png"
                    alt="Aryan Rathod - MERN Stack Developer"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      e.currentTarget.parentElement.classList.add("img-fallback");
                    }}
                  />
                </div>

                <div className="apple-profile-bottom">
                  <div>
                    <h3>Aryan Rathod</h3>
                    <span>MERN STACK DEVELOPER</span>
                  </div>

                  <button
                    type="button"
                    className="apple-icon-circle"
                    onClick={() => scrollToSection("projects")}
                    aria-label="View Projects"
                    title="View Projects"
                  >
                    <FaExternalLinkAlt />
                  </button>
                </div>
              </div>

              {/* STATS GRID */}
              <div className="apple-stats-grid">
                {stats.map((item) => (
                  <div className="apple-bento-card apple-stat-card" key={item.label}>
                    <span className="apple-stat-icon">{item.icon}</span>
                    <h3>{item.number}</h3>
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>

              {/* QUOTE CARD */}
              <div className="apple-bento-card apple-quote-card">
                <span className="quote-symbol" aria-hidden="true">
                  “
                </span>
                <p>
                  Great ideas deserve <br />
                  <span>great execution.</span>
                </p>
              </div>
            </div>
          </div>

          {/* SKILLS SECTION */}
          <div className="apple-skills-section">
            <div className="apple-skills-heading">
              <div>
                <span className="apple-eyebrow">03 / MY EXPERTISE</span>
                <h2>
                  Tools of <br />
                  <span>My Trade.</span>
                </h2>
              </div>

              <p>
                The technologies and tools I use to transform ideas into
                functional, user-friendly digital experiences.
              </p>
            </div>

            <div className="apple-skills-grid">
              {skills.map((skill, index) => (
                <div
                  className="apple-skill-card"
                  key={skill.name}
                  style={{ "--skill-color": skill.color }}
                >
                  <div className="apple-skill-top">
                    <span className="apple-skill-icon">{skill.icon}</span>
                  </div>

                  <div className="apple-skill-info">
                    <div className="apple-skill-meta">
                      <h4>{skill.name}</h4>
                      <span className="apple-skill-num">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span className="skill-cat">{skill.category}</span>
                  </div>

                  <FaArrowRight className="apple-skill-arrow" />
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div className="apple-about-bottom">
            <span>CREATIVITY MEETS TECHNOLOGY.</span>
            <span>LET&apos;S BUILD SOMETHING GREAT.</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;