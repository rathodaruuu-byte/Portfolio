import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaGithub,
  FaArrowUpRightFromSquare,
  FaCircleCheck,
  FaBolt,
  FaShieldHalved,
  FaMobileScreen,
} from "react-icons/fa6";

const ChatApplicationStyles = React.memo(() => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

    @keyframes pdFadeUp {
      from { opacity: 0; transform: translate3d(0, 16px, 0); }
      to   { opacity: 1; transform: translate3d(0, 0, 0); }
    }

    .apple-project-detail,
    .apple-project-detail * {
      box-sizing: border-box;
    }

    .apple-project-detail {
      --blue: #0071E3;
      --cyan: #38BDF8;
      --ink: #0F172A;
      --muted: #64748B;
      min-height: 100vh;
      padding: 48px 24px 80px;
      background: #FFFFFF;
      color: var(--ink);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    .apple-pd-container {
      max-width: 1180px;
      margin: auto;
    }

    /* =========================
       TOP BAR
    ========================= */
    .apple-pd-topbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 18px;
      margin-bottom: 32px;
      border-bottom: 1px solid rgba(15, 23, 42, 0.08);
    }

    .apple-back-pill {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 10px 20px;
      border-radius: 999px;
      border: 1px solid rgba(15, 23, 42, 0.08);
      background: #F8FAFC;
      color: var(--ink);
      font-family: inherit;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      transform: translate3d(0, 0, 0);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  border-color 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }

    .back-arrow-icon {
      font-size: 12px;
      color: var(--blue);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .apple-back-pill:hover {
      background: #FFFFFF;
      border-color: rgba(0, 113, 227, 0.28);
      transform: translate3d(-2px, 0, 0);
    }

    .apple-back-pill:hover .back-arrow-icon {
      transform: translate3d(-3px, 0, 0);
    }

    .apple-back-pill:active {
      transform: scale(0.97);
    }

    .apple-pd-crumb {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.6px;
      color: var(--muted);
    }

    /* =========================
       HERO BENTO CARD
    ========================= */
    .apple-pd-hero {
      position: relative;
      background:
        radial-gradient(circle at 85% 15%, rgba(0, 113, 227, 0.08), transparent 50%),
        linear-gradient(145deg, rgba(248, 250, 252, 0.96), rgba(241, 245, 249, 0.88));
      border-radius: 30px;
      padding: 58px 48px;
      text-align: center;
      margin-bottom: 24px;
      border: 1px solid rgba(15, 23, 42, 0.07);
      box-shadow: 0 16px 36px -16px rgba(15, 23, 42, 0.08);
      animation: pdFadeUp 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .apple-pd-eyebrow {
      display: inline-block;
      padding: 7px 15px;
      border-radius: 999px;
      background: #FFFFFF;
      border: 1px solid rgba(0, 113, 227, 0.14);
      color: var(--blue);
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.6px;
      margin-bottom: 18px;
    }

    .apple-pd-hero h1 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 18px;
      font-size: clamp(38px, 5vw, 62px);
      font-weight: 800;
      line-height: 1.05;
      letter-spacing: -2.2px;
      color: var(--ink);
    }

    .apple-pd-hero h1 span {
      color: var(--blue);
    }

    .apple-pd-hero p {
      max-width: 720px;
      margin: 0 auto 32px;
      font-size: 16.5px;
      line-height: 1.68;
      color: var(--muted);
    }

    .apple-pd-actions {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 14px;
    }

    /* NEXT-GEN PRIMARY BUTTON */
    .apple-pd-btn-primary {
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

    .pd-btn-bg {
      position: absolute;
      inset: 1.5px;
      border-radius: 999px;
      background: var(--ink);
      transition: opacity 0.25s ease;
      z-index: 0;
    }

    .pd-btn-content {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 13px 26px;
      border-radius: 999px;
      color: #FFFFFF;
      font-size: 14px;
      font-weight: 600;
      overflow: hidden;
    }

    .pd-btn-content::before {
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

    .pd-btn-icon {
      display: inline-flex;
      font-size: 12px;
      color: var(--cyan);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s ease;
    }

    .apple-pd-btn-primary:hover {
      transform: translate3d(0, -2px, 0) scale(1.015);
    }

    .apple-pd-btn-primary:hover .pd-btn-bg {
      opacity: 0;
    }

    .apple-pd-btn-primary:hover .pd-btn-content::before {
      transform: translateX(280%) skewX(-22deg);
    }

    .apple-pd-btn-primary:hover .pd-btn-icon {
      color: #FFFFFF;
      transform: translate3d(2px, -2px, 0);
    }

    .apple-pd-btn-primary:active {
      transform: scale(0.98);
    }

    .apple-pd-btn-secondary {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 14px 26px;
      border-radius: 999px;
      background: #FFFFFF;
      color: var(--ink);
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      border: 1px solid rgba(15, 23, 42, 0.1);
      transform: translate3d(0, 0, 0);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  border-color 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }

    .apple-pd-btn-secondary:hover {
      background: #F1F5F9;
      border-color: rgba(15, 23, 42, 0.2);
      transform: translate3d(0, -2px, 0);
    }

    .apple-pd-btn-secondary:active {
      transform: scale(0.98);
    }

    /* =========================
       STATS GRID (GPU LIFT)
    ========================= */
    .apple-pd-stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 18px;
      margin-bottom: 24px;
    }

    .apple-pd-stat-card {
      position: relative;
      background: linear-gradient(145deg, rgba(248, 250, 252, 0.96), rgba(241, 245, 249, 0.88));
      border-radius: 24px;
      padding: 28px 20px;
      text-align: center;
      border: 1px solid rgba(15, 23, 42, 0.07);
      transform: translate3d(0, 0, 0);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  border-color 0.25s ease,
                  background-color 0.25s ease;
    }

    .apple-pd-stat-card::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      box-shadow: 0 18px 34px -12px rgba(15, 23, 42, 0.12);
      opacity: 0;
      pointer-events: none;
      z-index: -1;
      transition: opacity 0.28s ease;
    }

    .apple-pd-stat-card:hover {
      background: #FFFFFF;
      border-color: rgba(0, 113, 227, 0.24);
      transform: translate3d(0, -4px, 0);
    }

    .apple-pd-stat-card:hover::after {
      opacity: 1;
    }

    .apple-pd-stat-card h2 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 6px;
      font-size: 32px;
      font-weight: 800;
      background: linear-gradient(135deg, #0071E3, #38BDF8);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      letter-spacing: -1px;
    }

    .apple-pd-stat-card span {
      font-size: 12px;
      font-weight: 600;
      color: var(--muted);
      letter-spacing: 0.4px;
    }

    /* =========================
       MAIN GRID (OVERVIEW & FEATURES)
    ========================= */
    .apple-pd-main-grid {
      display: grid;
      grid-template-columns: 1.25fr 0.85fr;
      gap: 24px;
      margin-bottom: 24px;
    }

    .apple-pd-card {
      position: relative;
      background: linear-gradient(145deg, rgba(248, 250, 252, 0.96), rgba(241, 245, 249, 0.88));
      border-radius: 28px;
      padding: 40px;
      border: 1px solid rgba(15, 23, 42, 0.07);
      transition: border-color 0.25s ease;
    }

    .apple-pd-card:hover {
      border-color: rgba(0, 113, 227, 0.18);
    }

    .apple-card-tag {
      display: inline-block;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.7px;
      color: var(--blue);
      margin-bottom: 10px;
    }

    .apple-pd-card h2 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 20px;
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -0.6px;
      color: var(--ink);
    }

    .apple-pd-card p {
      margin: 0 0 16px;
      font-size: 15px;
      line-height: 1.72;
      color: #475569;
    }

    .apple-pd-card p:last-child {
      margin-bottom: 0;
    }

    .apple-feature-list {
      display: flex;
      flex-direction: column;
      gap: 11px;
    }

    .apple-feature-item {
      display: flex;
      align-items: center;
      gap: 12px;
      background: #FFFFFF;
      padding: 12px 16px;
      border-radius: 14px;
      font-size: 14px;
      font-weight: 600;
      color: var(--ink);
      border: 1px solid rgba(15, 23, 42, 0.06);
      transform: translate3d(0, 0, 0);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                  border-color 0.2s ease;
    }

    .apple-feature-item svg {
      color: var(--blue);
      font-size: 16px;
      flex-shrink: 0;
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .apple-feature-item:hover {
      border-color: rgba(0, 113, 227, 0.28);
      transform: translate3d(4px, 0, 0);
    }

    .apple-feature-item:hover svg {
      transform: scale(1.12);
    }

    /* =========================
       TECH STACK CARD
    ========================= */
    .apple-pd-tech-card {
      background: linear-gradient(145deg, rgba(248, 250, 252, 0.96), rgba(241, 245, 249, 0.88));
      border-radius: 28px;
      padding: 40px;
      text-align: center;
      margin-bottom: 24px;
      border: 1px solid rgba(15, 23, 42, 0.07);
    }

    .apple-pd-tech-card h2 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 24px;
      font-size: 26px;
      font-weight: 800;
      color: var(--ink);
    }

    .apple-tech-pills {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
    }

    .apple-tech-pill {
      background: #FFFFFF;
      color: var(--ink);
      padding: 10px 20px;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 600;
      border: 1px solid rgba(15, 23, 42, 0.08);
      transform: translate3d(0, 0, 0);
      transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
                  border-color 0.2s ease,
                  color 0.2s ease,
                  background-color 0.2s ease;
    }

    .apple-tech-pill:hover {
      border-color: var(--blue);
      color: var(--blue);
      background: #EFF6FF;
      transform: translate3d(0, -2px, 0);
    }

    /* =========================
       OBSIDIAN HIGHLIGHTS
    ========================= */
    .apple-pd-highlights {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    .apple-highlight-box {
      position: relative;
      background:
        radial-gradient(circle at 88% 15%, rgba(0, 113, 227, 0.24), transparent 55%),
        linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
      color: #FFFFFF;
      border-radius: 26px;
      padding: 32px 26px;
      text-align: center;
      border: 1px solid rgba(255, 255, 255, 0.08);
      transform: translate3d(0, 0, 0);
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                  border-color 0.25s ease;
    }

    .apple-highlight-box:hover {
      transform: translate3d(0, -4px, 0);
      border-color: rgba(56, 189, 248, 0.35);
    }

    .apple-hl-icon {
      width: 50px;
      height: 50px;
      border-radius: 15px;
      background: rgba(56, 189, 248, 0.14);
      border: 1px solid rgba(56, 189, 248, 0.22);
      color: var(--cyan);
      display: inline-grid;
      place-items: center;
      font-size: 20px;
      margin-bottom: 16px;
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.25s ease;
    }

    .apple-highlight-box:hover .apple-hl-icon {
      background: rgba(0, 113, 227, 0.32);
      transform: scale(1.08) rotate(-5deg);
    }

    .apple-highlight-box h4 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 8px;
      font-size: 18px;
      font-weight: 700;
    }

    .apple-highlight-box p {
      margin: 0;
      font-size: 13.5px;
      line-height: 1.55;
      color: #94A3B8;
    }

    /* =========================
       RESPONSIVE
    ========================= */
    @media (max-width: 900px) {
      .apple-pd-stats {
        grid-template-columns: repeat(2, 1fr);
      }

      .apple-pd-main-grid,
      .apple-pd-highlights {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 600px) {
      .apple-project-detail {
        padding: 32px 14px 60px;
      }

      .apple-pd-hero {
        padding: 38px 22px;
        border-radius: 24px;
      }

      .apple-pd-card,
      .apple-pd-tech-card {
        padding: 28px 20px;
        border-radius: 22px;
      }

      .apple-pd-actions {
        flex-direction: column;
      }

      .apple-pd-btn-primary,
      .pd-btn-content,
      .apple-pd-btn-secondary {
        width: 100%;
        justify-content: center;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .apple-project-detail *,
      .apple-project-detail *::before,
      .apple-project-detail *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `}</style>
));

const ChatApplication = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    "Secure User Authentication",
    "Real-Time Messaging",
    "Private One-to-One Chat",
    "Group Chat Support",
    "Online / Offline Status",
    "Instant Notifications",
    "Chat History",
    "Responsive UI",
  ];

  const technologies = [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Socket.io",
    "JWT",
    "Bootstrap",
    "REST API",
  ];

  const stats = [
    { value: "20K+", label: "Messages Sent" },
    { value: "5K+", label: "Active Users" },
    { value: "500+", label: "Chat Groups" },
    { value: "99%", label: "Server Uptime" },
  ];

  return (
    <>
      <ChatApplicationStyles />

      <section className="apple-project-detail">
        <div className="apple-pd-container">
          {/* TOP NAVIGATION */}
          <div className="apple-pd-topbar">
            <button
              type="button"
              className="apple-back-pill"
              onClick={() => navigate("/")}
            >
              <FaArrowLeft className="back-arrow-icon" />
              <span>Back to Portfolio</span>
            </button>

            <span className="apple-pd-crumb">PROJECTS / 05</span>
          </div>

          {/* HERO BENTO CARD */}
          <div className="apple-pd-hero">
            <span className="apple-pd-eyebrow">REAL-TIME APPLICATION</span>
            <h1>
              Chat Application<span>.</span>
            </h1>
            <p>
              A real-time messaging application built using the MERN Stack and
              Socket.io. Users can communicate instantly, manage conversations,
              share messages securely, and enjoy a fast, responsive chatting
              experience across all devices.
            </p>

            <div className="apple-pd-actions">
              <a
                href="https://chat-app-demo.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="apple-pd-btn-primary"
              >
                <span className="pd-btn-bg" aria-hidden="true" />
                <span className="pd-btn-content">
                  <span>Live Demo</span>
                  <span className="pd-btn-icon">
                    <FaArrowUpRightFromSquare />
                  </span>
                </span>
              </a>

              <a
                href="https://github.com/rathodaruuu-byte"
                target="_blank"
                rel="noopener noreferrer"
                className="apple-pd-btn-secondary"
              >
                <FaGithub />
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>

          {/* STATISTICS GRID */}
          <div className="apple-pd-stats">
            {stats.map((item) => (
              <div className="apple-pd-stat-card" key={item.label}>
                <h2>{item.value}</h2>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          {/* OVERVIEW & KEY FEATURES */}
          <div className="apple-pd-main-grid">
            {/* LEFT: PROJECT OVERVIEW */}
            <div className="apple-pd-card">
              <span className="apple-card-tag">01 — OVERVIEW</span>
              <h2>Project Overview</h2>
              <p>
                This Chat Application enables users to communicate instantly
                using WebSocket technology powered by Socket.io. It provides a
                secure and responsive messaging experience with real-time
                updates.
              </p>
              <p>
                Users can create accounts, manage profiles, send private
                messages, join group chats, receive notifications, and access
                previous conversations. Authentication is handled securely using
                JWT.
              </p>
              <p>
                The backend is built with Node.js, Express.js, and MongoDB,
                ensuring scalable performance and reliable message storage.
              </p>
            </div>

            {/* RIGHT: KEY FEATURES */}
            <div className="apple-pd-card">
              <span className="apple-card-tag">02 — CAPABILITIES</span>
              <h2>Key Features</h2>
              <div className="apple-feature-list">
                {features.map((feature) => (
                  <div className="apple-feature-item" key={feature}>
                    <FaCircleCheck />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TECHNOLOGIES USED */}
          <div className="apple-pd-tech-card">
            <span className="apple-card-tag">03 — TECH STACK</span>
            <h2>Technologies Used</h2>
            <div className="apple-tech-pills">
              {technologies.map((tech) => (
                <span key={tech} className="apple-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* PROJECT HIGHLIGHTS */}
          <div className="apple-pd-highlights">
            <div className="apple-highlight-box">
              <div className="apple-hl-icon">
                <FaBolt />
              </div>
              <h4>Real-Time Messaging</h4>
              <p>Instant bidirectional communication powered by Socket.io.</p>
            </div>

            <div className="apple-highlight-box">
              <div className="apple-hl-icon">
                <FaShieldHalved />
              </div>
              <h4>Secure Authentication</h4>
              <p>JWT-protected user sessions and private chat rooms.</p>
            </div>

            <div className="apple-highlight-box">
              <div className="apple-hl-icon">
                <FaMobileScreen />
              </div>
              <h4>Responsive Design</h4>
              <p>Seamless chatting across desktop, tablet, and mobile.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ChatApplication;