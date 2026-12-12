import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaXTwitter,
  FaArrowUpRightFromSquare,
  FaArrowDown,
  FaWandMagicSparkles,
  FaCode,
  FaRocket,
  FaCircleCheck,
} from "react-icons/fa6";
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiBootstrap,
} from "react-icons/si";

const HomeStyles = React.memo(() => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@700;800;900&display=swap');

    /* ===== GPU KEYFRAMES ===== */
    @keyframes fadeUp {
      from { opacity: 0; transform: translate3d(0, 22px, 0); }
      to   { opacity: 1; transform: translate3d(0, 0, 0); }
    }
    @keyframes fadeRight {
      from { opacity: 0; transform: translate3d(-18px, 0, 0); }
      to   { opacity: 1; transform: translate3d(0, 0, 0); }
    }
    @keyframes beaconScale {
      0% { transform: scale(1); opacity: 0.75; }
      75%, 100% { transform: scale(2.5); opacity: 0; }
    }
    @keyframes floatY {
      0%, 100% { transform: translate3d(0, 0, 0); }
      50%      { transform: translate3d(0, -10px, 0); }
    }
    @keyframes spinSlow {
      to { transform: rotate(360deg); }
    }
    @keyframes marquee {
      from { transform: translate3d(0, 0, 0); }
      to   { transform: translate3d(-50%, 0, 0); }
    }
    @keyframes lineScale {
      from { transform: scaleX(0); }
      to   { transform: scaleX(1); }
    }
    @keyframes bounceDown {
      0%, 100% { transform: translate3d(0, 0, 0); }
      50%      { transform: translate3d(0, 5px, 0); }
    }

    .apple-home,
    .apple-home * {
      box-sizing: border-box;
    }

    .apple-home {
      --blue: #0071E3;
      --cyan: #38BDF8;
      --ink: #0F172A;
      --muted: #64748B;
      --surface: #F8FAFC;
      position: relative;
      width: 100%;
      min-height: 100vh;
      padding: 108px 24px 44px;
      background: #FFFFFF;
      color: var(--ink);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      display: flex;
      align-items: center;
      overflow: hidden;
    }

    /* ===== LIGHTWEIGHT BACKGROUND ORNAMENTS (NO HEAVY BLUR) ===== */
    .apple-bg-orb {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      z-index: 0;
      will-change: transform;
    }

    .orb-one {
      width: 620px;
      height: 620px;
      background: radial-gradient(
        circle,
        rgba(0, 113, 227, 0.14) 0%,
        rgba(56, 189, 248, 0.06) 42%,
        transparent 70%
      );
      top: -180px;
      right: -140px;
      animation: floatY 10s ease-in-out infinite;
    }

    .orb-two {
      width: 560px;
      height: 560px;
      background: radial-gradient(
        circle,
        rgba(99, 102, 241, 0.11) 0%,
        rgba(0, 113, 227, 0.05) 45%,
        transparent 70%
      );
      bottom: -200px;
      left: -160px;
      animation: floatY 12s ease-in-out infinite reverse;
    }

    .apple-grid-overlay {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(15, 23, 42, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(15, 23, 42, 0.03) 1px, transparent 1px);
      background-size: 44px 44px;
      -webkit-mask-image: radial-gradient(ellipse 78% 68% at 50% 42%, #000 35%, transparent 100%);
      mask-image: radial-gradient(ellipse 78% 68% at 50% 42%, #000 35%, transparent 100%);
      pointer-events: none;
      z-index: 0;
    }

    .apple-wrapper {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 1240px;
      margin: auto;
    }

    .apple-bento-hero {
      display: grid;
      grid-template-columns: 1.24fr 0.86fr;
      gap: 24px;
    }

    /* ===== BENTO CARDS (GPU SHADOW OPACITY) ===== */
    .apple-card {
      position: relative;
      background: linear-gradient(145deg, rgba(248, 250, 252, 0.95), rgba(241, 245, 249, 0.85));
      border-radius: 30px;
      border: 1px solid rgba(15, 23, 42, 0.07);
      box-shadow: 0 18px 40px -16px rgba(15, 23, 42, 0.08);
      transform: translate3d(0, 0, 0);
      transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
                  border-color 0.25s ease;
      opacity: 0;
      animation: fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .apple-card::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      box-shadow: 0 28px 60px -14px rgba(15, 23, 42, 0.14);
      opacity: 0;
      pointer-events: none;
      z-index: -1;
      transition: opacity 0.35s ease;
    }

    .apple-card:hover {
      transform: translate3d(0, -5px, 0);
      border-color: rgba(0, 113, 227, 0.18);
    }

    .apple-card:hover::after {
      opacity: 1;
    }

    /* ===== LEFT INTRO CARD ===== */
    .apple-intro-card {
      padding: 58px 54px;
      display: flex;
      flex-direction: column;
      justify-content: center;
    }

    .apple-badge {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      width: fit-content;
      padding: 7px 15px;
      background: #FFFFFF;
      border: 1px solid rgba(15, 23, 42, 0.07);
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.6px;
      color: #334155;
      box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
      margin-bottom: 24px;
      opacity: 0;
      animation: fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      transition: transform 0.25s ease, border-color 0.25s ease;
    }

    .apple-badge:hover {
      transform: translate3d(0, -1px, 0);
      border-color: rgba(0, 113, 227, 0.25);
    }

    .badge-spark {
      color: var(--blue);
      font-size: 12px;
    }

    .apple-dot {
      position: relative;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #10B981;
    }

    .apple-dot::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: #10B981;
      animation: beaconScale 2s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    .apple-eyebrow {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 3px;
      color: var(--muted);
      margin-bottom: 12px;
      opacity: 0;
      animation: fadeRight 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .eyebrow-line {
      width: 34px;
      height: 2px;
      background: linear-gradient(90deg, var(--blue), var(--cyan));
      border-radius: 2px;
      transform-origin: left center;
      animation: lineScale 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .apple-name {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 14px;
      font-size: clamp(50px, 5.8vw, 82px);
      font-weight: 900;
      line-height: 1.02;
      letter-spacing: -2.8px;
      background: linear-gradient(135deg, #0F172A 15%, #1E293B 55%, #0071E3 100%);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      opacity: 0;
      animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .apple-name span {
      -webkit-text-fill-color: var(--blue);
    }

    .apple-role {
      display: flex;
      align-items: center;
      gap: 12px;
      margin: 0 0 18px;
      font-size: 20px;
      font-weight: 700;
      letter-spacing: -0.3px;
      color: #1E293B;
      opacity: 0;
      animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .role-chip {
      width: 34px;
      height: 34px;
      display: grid;
      place-items: center;
      border-radius: 10px;
      background: rgba(0, 113, 227, 0.1);
      color: var(--blue);
      font-size: 14px;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease;
    }

    .apple-intro-card:hover .role-chip {
      transform: rotate(-6deg) scale(1.06);
      background: rgba(0, 113, 227, 0.16);
    }

    .apple-description {
      margin: 0 0 26px;
      max-width: 480px;
      font-size: 15.5px;
      line-height: 1.7;
      color: var(--muted);
      opacity: 0;
      animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    /* STAT CHIPS */
    .apple-stat-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 28px;
      opacity: 0;
      animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .stat-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      background: #FFFFFF;
      border: 1px solid rgba(15, 23, 42, 0.07);
      border-radius: 999px;
      font-size: 12px;
      color: var(--muted);
      transform: translate3d(0, 0, 0);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                  border-color 0.2s ease,
                  color 0.2s ease;
    }

    .stat-chip:hover {
      border-color: rgba(0, 113, 227, 0.35);
      color: var(--ink);
      transform: translate3d(0, -2px, 0);
    }

    .stat-chip svg {
      color: var(--blue);
      font-size: 12px;
    }

    .stat-chip strong {
      color: var(--ink);
      font-weight: 800;
    }

    /* ===== ACTIONS (MATCHING NAVBAR CTA) ===== */
    .apple-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-bottom: 32px;
      opacity: 0;
      animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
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
      background: #0F172A;
      transition: opacity 0.25s ease;
      z-index: 0;
    }

    .btn-primary-content {
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 13px 26px;
      border-radius: 999px;
      color: #FFFFFF;
      font-size: 14.5px;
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

    .btn-primary-arrow {
      display: inline-flex;
      font-size: 12px;
      color: #38BDF8;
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

    .apple-btn-primary:hover .btn-primary-arrow {
      color: #FFFFFF;
      transform: translate3d(2px, -2px, 0);
    }

    .apple-btn-primary:active {
      transform: scale(0.98);
    }

    .apple-btn-secondary {
      display: inline-flex;
      align-items: center;
      padding: 14px 26px;
      border-radius: 999px;
      background: #FFFFFF;
      color: var(--ink);
      font-size: 14.5px;
      font-weight: 600;
      text-decoration: none;
      border: 1px solid rgba(15, 23, 42, 0.1);
      transform: translate3d(0, 0, 0);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  border-color 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }

    .apple-btn-secondary:hover {
      background: #F1F5F9;
      border-color: rgba(15, 23, 42, 0.2);
      transform: translate3d(0, -2px, 0);
    }

    .apple-btn-secondary:active {
      transform: scale(0.98);
    }

    /* ===== SOCIALS ===== */
    .apple-socials {
      display: flex;
      gap: 10px;
      opacity: 0;
      animation: fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .apple-socials a {
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: #FFFFFF;
      color: #334155;
      display: grid;
      place-items: center;
      font-size: 16px;
      text-decoration: none;
      border: 1px solid rgba(15, 23, 42, 0.08);
      transform: translate3d(0, 0, 0);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  color 0.2s ease,
                  border-color 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }

    .apple-socials a:hover {
      background: var(--blue);
      color: #FFFFFF;
      border-color: var(--blue);
      transform: translate3d(0, -3px, 0) rotate(6deg);
    }

    /* ===== RIGHT PHOTO CARD ===== */
    .apple-photo-card {
      position: relative;
      padding: 36px 36px 0;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      overflow: hidden;
      min-height: 540px;
    }

    .apple-photo-ring {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 410px;
      height: 410px;
      margin: -205px 0 0 -205px;
      border: 1.5px dashed rgba(0, 113, 227, 0.28);
      border-radius: 50%;
      animation: spinSlow 30s linear infinite;
      will-change: transform;
      pointer-events: none;
    }

    .ring-two {
      width: 480px;
      height: 480px;
      margin: -240px 0 0 -240px;
      border-color: rgba(56, 189, 248, 0.16);
      animation-direction: reverse;
      animation-duration: 40s;
    }

    .apple-photo-arch {
      position: relative;
      z-index: 2;
      width: 100%;
      max-width: 350px;
      height: 465px;
      background: linear-gradient(160deg, #FFFFFF, #EFF6FF);
      border-radius: 175px 175px 0 0;
      padding: 14px 14px 0;
      border: 1px solid rgba(255, 255, 255, 0.9);
      box-shadow: 0 18px 40px -12px rgba(15, 23, 42, 0.12);
      display: flex;
      align-items: flex-end;
      justify-content: center;
      overflow: hidden;
      animation: floatY 8s ease-in-out infinite;
      will-change: transform;
    }

    .apple-photo-arch img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
      display: block;
      border-radius: 160px 160px 0 0;
      transform: translate3d(0, 0, 0) scale(1);
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .apple-photo-card:hover .apple-photo-arch img {
      transform: translate3d(0, 0, 0) scale(1.04);
    }

    .apple-photo-arch.img-fallback {
      background: linear-gradient(145deg, #0071E3, #38BDF8);
      align-items: center;
      justify-content: center;
    }

    .apple-photo-arch.img-fallback::after {
      content: "AR";
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 86px;
      font-weight: 900;
      color: rgba(255, 255, 255, 0.92);
    }

    .apple-floating-tag {
      position: absolute;
      bottom: 24px;
      right: 24px;
      z-index: 3;
      background: rgba(255, 255, 255, 0.9);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      padding: 12px 18px;
      border-radius: 16px;
      box-shadow: 0 12px 26px -6px rgba(15, 23, 42, 0.12);
      border: 1px solid rgba(15, 23, 42, 0.06);
      display: flex;
      flex-direction: column;
      gap: 2px;
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .apple-photo-card:hover .apple-floating-tag {
      transform: translate3d(0, -4px, 0);
    }

    .tag-num {
      font-size: 11px;
      font-weight: 800;
      color: var(--blue);
    }

    .tag-title {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.8px;
      color: var(--ink);
    }

    .apple-corner-label {
      position: absolute;
      top: 26px;
      left: 30px;
      z-index: 3;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 2px;
      color: var(--muted);
    }

    .corner-dot {
      position: relative;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #10B981;
    }

    .corner-dot::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: #10B981;
      animation: beaconScale 2.2s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    /* ===== TECH MARQUEE ===== */
    .apple-marquee-wrap {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-top: 28px;
      padding: 15px 0;
      border-top: 1px solid rgba(15, 23, 42, 0.06);
      border-bottom: 1px solid rgba(15, 23, 42, 0.06);
      opacity: 0;
      animation: fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.55s forwards;
    }

    .marquee-label {
      flex-shrink: 0;
      font-size: 10px;
      font-weight: 900;
      letter-spacing: 2.5px;
      color: var(--blue);
      padding-right: 20px;
      border-right: 1px solid rgba(15, 23, 42, 0.08);
    }

    .apple-marquee {
      flex: 1;
      overflow: hidden;
      -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
      mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
    }

    .marquee-track {
      display: flex;
      gap: 44px;
      width: max-content;
      animation: marquee 24s linear infinite;
      will-change: transform;
    }

    .apple-marquee:hover .marquee-track {
      animation-play-state: paused;
    }

    .marquee-item {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 600;
      color: var(--muted);
      white-space: nowrap;
      transition: color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;
    }

    .marquee-item:hover {
      color: var(--ink);
      background: #F1F5F9;
      transform: translate3d(0, -1px, 0);
    }

    .marquee-icon {
      font-size: 19px;
      display: grid;
      place-items: center;
    }

    /* ===== SCROLL HINT ===== */
    .apple-scroll-hint {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      margin: 26px auto 0;
      width: fit-content;
      text-decoration: none;
      color: var(--muted);
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 3px;
      opacity: 0;
      animation: fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.7s forwards;
      transition: color 0.2s ease;
    }

    .apple-scroll-hint:hover {
      color: var(--ink);
    }

    .scroll-wheel {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1.5px solid rgba(15, 23, 42, 0.14);
      display: grid;
      place-items: center;
      font-size: 12px;
      color: var(--blue);
      animation: bounceDown 2s ease-in-out infinite;
      transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
    }

    .apple-scroll-hint:hover .scroll-wheel {
      background: var(--blue);
      color: #FFFFFF;
      border-color: var(--blue);
    }

    /* ===== RESPONSIVE ===== */
    @media (max-width: 960px) {
      .apple-bento-hero { grid-template-columns: 1fr; }
      .apple-intro-card { padding: 44px 32px; }
      .apple-photo-card { min-height: 450px; }
      .apple-photo-ring { width: 340px; height: 340px; margin: -170px 0 0 -170px; }
      .ring-two { width: 400px; height: 400px; margin: -200px 0 0 -200px; }
      .apple-marquee-wrap { flex-direction: column; align-items: stretch; gap: 12px; }
      .marquee-label { border-right: none; padding-right: 0; }
    }

    @media (max-width: 600px) {
      .apple-home { padding: 92px 14px 28px; }
      .apple-intro-card { padding: 32px 22px; border-radius: 24px; }
      .apple-photo-card { border-radius: 24px; min-height: 390px; padding: 28px 24px 0; }
      .apple-photo-arch { height: 350px; }
      .apple-name { letter-spacing: -2px; }
      .apple-floating-tag { padding: 10px 14px; bottom: 16px; right: 16px; }
      .apple-corner-label { top: 18px; left: 20px; font-size: 9px; }
      .apple-actions { flex-direction: column; }
      .apple-btn-primary, .btn-primary-content, .apple-btn-secondary {
        width: 100%;
        justify-content: center;
      }
    }

    /* ===== ACCESSIBILITY ===== */
    @media (prefers-reduced-motion: reduce) {
      .apple-home *,
      .apple-home *::before,
      .apple-home *::after {
        animation: none !important;
        transition: none !important;
        opacity: 1 !important;
      }
    }
  `}</style>
));

const Home = () => {
  const techStack = [
    { icon: <SiReact />, name: "React", color: "#61DAFB" },
    { icon: <SiNodedotjs />, name: "Node.js", color: "#339933" },
    { icon: <SiExpress />, name: "Express", color: "#0F172A" },
    { icon: <SiMongodb />, name: "MongoDB", color: "#47A248" },
    { icon: <SiJavascript />, name: "JavaScript", color: "#F7DF1E" },
    { icon: <SiBootstrap />, name: "Bootstrap", color: "#7952B3" },
  ];

  const socials = [
    { icon: <FaGithub />, label: "GitHub", url: "https://github.com/rathodaruuu-byte" },
    { icon: <FaLinkedin />, label: "LinkedIn", url: "https://linkedin.com/in/aryan-rathod" },
    { icon: <FaInstagram />, label: "Instagram", url: "https://instagram.com/aryanrathod" },
    { icon: <FaXTwitter />, label: "X", url: "https://x.com" },
  ];

  return (
    <>
      <HomeStyles />

      <section className="apple-home" id="home">
        {/* LIGHTWEIGHT BACKGROUND */}
        <div className="apple-bg-orb orb-one" aria-hidden="true" />
        <div className="apple-bg-orb orb-two" aria-hidden="true" />
        <div className="apple-grid-overlay" aria-hidden="true" />

        <div className="apple-wrapper">
          <div className="apple-bento-hero">
            {/* LEFT CARD */}
            <div className="apple-card apple-intro-card">
              <div className="apple-badge" style={{ animationDelay: "0.05s" }}>
                <span className="apple-dot" aria-hidden="true" />
                <FaWandMagicSparkles className="badge-spark" />
                AVAILABLE FOR OPPORTUNITIES • 2026
              </div>

              <div className="apple-eyebrow" style={{ animationDelay: "0.12s" }}>
                <span className="eyebrow-line" aria-hidden="true" />
                HELLO, I&apos;M
              </div>

              <h1 className="apple-name" style={{ animationDelay: "0.18s" }}>
                Aryan <br />
                Rathod<span>.</span>
              </h1>

              <h2 className="apple-role" style={{ animationDelay: "0.24s" }}>
                <span className="role-chip">
                  <FaCode />
                </span>
                MERN Stack Developer
              </h2>

              <p className="apple-description" style={{ animationDelay: "0.3s" }}>
                I create modern, responsive, and user-friendly web applications.
                Passionate about building creative digital experiences using
                React, Node.js, and MongoDB.
              </p>

              {/* STAT CHIPS */}
              <div className="apple-stat-chips" style={{ animationDelay: "0.36s" }}>
                <div className="stat-chip">
                  <FaRocket />
                  <span><strong>6+</strong> Projects</span>
                </div>
                <div className="stat-chip">
                  <FaCircleCheck />
                  <span><strong>2+</strong> Years Coding</span>
                </div>
                <div className="stat-chip">
                  <FaWandMagicSparkles />
                  <span><strong>100%</strong> Responsive</span>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="apple-actions" style={{ animationDelay: "0.42s" }}>
                <a href="#projects" className="apple-btn-primary">
                  <span className="btn-primary-bg" aria-hidden="true" />
                  <span className="btn-primary-content">
                    <span>Explore My Work</span>
                    <span className="btn-primary-arrow">
                      <FaArrowUpRightFromSquare />
                    </span>
                  </span>
                </a>

                <a href="#contact" className="apple-btn-secondary">
                  Contact Me
                </a>
              </div>

              {/* SOCIALS */}
              <div className="apple-socials" style={{ animationDelay: "0.48s" }}>
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    title={s.label}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* RIGHT CARD */}
            <div className="apple-card apple-photo-card" style={{ animationDelay: "0.22s" }}>
              <div className="apple-photo-ring" aria-hidden="true" />
              <div className="apple-photo-ring ring-two" aria-hidden="true" />

              <div className="apple-photo-arch">
                <img
                  src="/person2.png"
                  alt="Aryan Rathod"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement.classList.add("img-fallback");
                  }}
                />
              </div>

              <div className="apple-floating-tag">
                <span className="tag-num">01 / 01</span>
                <span className="tag-title">THE DEVELOPER</span>
              </div>

              <div className="apple-corner-label">
                AHMEDABAD, INDIA <span className="corner-dot" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* TECH MARQUEE STRIP */}
          <div className="apple-marquee-wrap">
            <div className="marquee-label">TECH STACK</div>
            <div className="apple-marquee">
              <div className="marquee-track">
                {[...techStack, ...techStack].map((t, i) => (
                  <div className="marquee-item" key={i}>
                    <span className="marquee-icon" style={{ color: t.color }}>
                      {t.icon}
                    </span>
                    <span>{t.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* SCROLL INDICATOR */}
          <a href="#projects" className="apple-scroll-hint">
            <span>SCROLL</span>
            <div className="scroll-wheel">
              <FaArrowDown />
            </div>
          </a>
        </div>
      </section>
    </>
  );
};

export default Home;