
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

    /* =====================================
       GLOBAL RESPONSIVE FOUNDATION
    ===================================== */

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    html {
      width: 100%;
      max-width: 100%;
      overflow-x: clip;
      scroll-behavior: smooth;
    }

    body,
    #root {
      width: 100%;
      max-width: 100%;
      min-width: 0;
      margin: 0;
    }

    img,
    svg {
      max-width: 100%;
    }

    /* =====================================
       ANIMATIONS
    ===================================== */

    @keyframes fadeUp {
      from {
        opacity: 0;
        transform: translateY(22px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeRight {
      from {
        opacity: 0;
        transform: translateX(-18px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    @keyframes beaconScale {
      0% {
        transform: scale(1);
        opacity: .75;
      }
      100% {
        transform: scale(2.5);
        opacity: 0;
      }
    }

    @keyframes floatY {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-9px);
      }
    }

    @keyframes spinSlow {
      to {
        transform: rotate(360deg);
      }
    }

    @keyframes marquee {
      from {
        transform: translateX(0);
      }
      to {
        transform: translateX(-50%);
      }
    }

    @keyframes bounceDown {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(5px);
      }
    }

    /* =====================================
       MAIN SECTION
    ===================================== */

    .apple-home {
      --blue: #0071E3;
      --cyan: #38BDF8;
      --ink: #0F172A;
      --muted: #64748B;

      position: relative;
      isolation: isolate;

      width: 100%;
      max-width: 100%;
      min-width: 0;
      min-height: 100vh;

      padding: clamp(100px, 8vw, 125px)
        clamp(12px, 3vw, 40px)
        45px;

      display: flex;
      align-items: center;

      background: #FFFFFF;
      color: var(--ink);
      font-family: 'Inter', sans-serif;

      overflow: hidden;
      overflow: clip;
    }

    .apple-home *,
    .apple-home *::before,
    .apple-home *::after {
      box-sizing: border-box;
    }

    /* =====================================
       MAIN WRAPPER
    ===================================== */

    .apple-wrapper {
      position: relative;
      z-index: 2;

      width: 100%;
      max-width: 1600px;
      min-width: 0;

      margin-inline: auto;
    }

    /* =====================================
       BACKGROUND
    ===================================== */

    .apple-bg-orb {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      z-index: -1;
    }

    .orb-one {
      width: min(620px, 75vw);
      aspect-ratio: 1;

      background: radial-gradient(
        circle,
        rgba(0,113,227,.13),
        rgba(56,189,248,.05) 45%,
        transparent 70%
      );

      top: -180px;
      right: -140px;

      animation: floatY 10s ease-in-out infinite;
    }

    .orb-two {
      width: min(560px, 75vw);
      aspect-ratio: 1;

      background: radial-gradient(
        circle,
        rgba(99,102,241,.10),
        rgba(0,113,227,.04) 45%,
        transparent 70%
      );

      bottom: -180px;
      left: -150px;

      animation: floatY 12s ease-in-out infinite reverse;
    }

    .apple-grid-overlay {
      position: absolute;
      inset: 0;

      background-image:
        linear-gradient(rgba(15,23,42,.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(15,23,42,.025) 1px, transparent 1px);

      background-size: 44px 44px;

      pointer-events: none;
      z-index: -1;
    }

    /* =====================================
       HERO GRID
    ===================================== */

    .apple-bento-hero {
      display: grid;

      grid-template-columns:
        minmax(0, 1.2fr)
        minmax(0, .8fr);

      gap: clamp(16px, 2.2vw, 32px);

      width: 100%;
      max-width: 100%;
      min-width: 0;

      margin-inline: auto;

      align-items: stretch;
    }

    .apple-bento-hero > * {
      min-width: 0;
      max-width: 100%;
    }

    /* =====================================
       COMMON CARD
    ===================================== */

    .apple-card {
      position: relative;
      min-width: 0;

      background: linear-gradient(
        145deg,
        rgba(248,250,252,.97),
        rgba(241,245,249,.90)
      );

      border: 1px solid rgba(15,23,42,.07);
      border-radius: 30px;

      box-shadow: 0 18px 40px -16px rgba(15,23,42,.10);

      opacity: 0;
      animation: fadeUp .75s ease forwards;

      transition:
        transform .35s ease,
        border-color .3s ease,
        box-shadow .3s ease;
    }

    .apple-card:hover {
      transform: translateY(-5px);
      border-color: rgba(0,113,227,.20);
      box-shadow: 0 24px 48px -18px rgba(15,23,42,.15);
    }

    /* =====================================
       INTRO CARD
    ===================================== */

    .apple-intro-card {
      padding: clamp(24px, 4vw, 65px);

      display: flex;
      flex-direction: column;
      justify-content: center;

      min-width: 0;
    }

    .apple-badge {
      display: inline-flex;
      align-items: center;
      gap: 9px;

      width: fit-content;
      max-width: 100%;

      padding: 8px 14px;

      background: #FFFFFF;
      border: 1px solid rgba(15,23,42,.07);
      border-radius: 999px;

      font-size: 11px;
      font-weight: 700;
      letter-spacing: .5px;
      color: #334155;

      margin-bottom: 26px;

      animation: fadeUp .6s ease forwards;
    }

    .apple-dot {
      position: relative;
      flex-shrink: 0;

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

      animation: beaconScale 2s infinite;
    }

    .badge-spark {
      color: var(--blue);
      flex-shrink: 0;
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

      animation: fadeRight .6s ease forwards;
    }

    .eyebrow-line {
      width: 34px;
      height: 2px;

      flex-shrink: 0;

      background: linear-gradient(
        90deg,
        var(--blue),
        var(--cyan)
      );

      border-radius: 2px;
    }

    /* =====================================
       NAME
    ===================================== */

    .apple-name {
      font-family: 'Plus Jakarta Sans', sans-serif;

      margin: 0 0 16px;

      font-size: clamp(38px, 5.2vw, 86px);
      font-weight: 900;

      line-height: 1.08;
      letter-spacing: clamp(-2.8px, -.2vw, -1px);

      overflow-wrap: anywhere;

      background: linear-gradient(
        135deg,
        #0F172A 15%,
        #1E293B 55%,
        #0071E3 100%
      );

      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;

      animation: fadeUp .7s ease forwards;
    }

    .apple-name span {
      -webkit-text-fill-color: var(--blue);
    }

    /* =====================================
       ROLE
    ===================================== */

    .apple-role {
      display: flex;
      align-items: center;
      gap: 12px;

      margin: 0 0 18px;

      font-size: clamp(15px, 1.8vw, 21px);
      font-weight: 700;
      line-height: 1.4;

      color: #1E293B;

      animation: fadeUp .7s ease forwards;

      min-width: 0;
    }

    .role-chip {
      width: 36px;
      height: 36px;

      flex-shrink: 0;

      display: grid;
      place-items: center;

      border-radius: 11px;

      background: rgba(0,113,227,.10);
      color: var(--blue);
    }

    /* =====================================
       DESCRIPTION
    ===================================== */

    .apple-description {
      margin: 0 0 25px;

      max-width: 590px;

      font-size: clamp(13px, 1.2vw, 15.5px);
      line-height: 1.8;

      color: var(--muted);

      overflow-wrap: break-word;

      animation: fadeUp .7s ease forwards;
    }

    /* =====================================
       STATS
    ===================================== */

    .apple-stat-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 9px;

      margin-bottom: 27px;

      animation: fadeUp .7s ease forwards;
    }

    .stat-chip {
      display: inline-flex;
      align-items: center;
      gap: 7px;

      padding: 9px 12px;

      background: #FFFFFF;
      border: 1px solid rgba(15,23,42,.07);
      border-radius: 999px;

      font-size: 11px;
      color: var(--muted);

      white-space: nowrap;

      transition: .25s ease;
    }

    .stat-chip:hover {
      transform: translateY(-2px);
      border-color: rgba(0,113,227,.35);
    }

    .stat-chip svg {
      color: var(--blue);
      flex-shrink: 0;
    }

    .stat-chip strong {
      color: var(--ink);
      font-weight: 800;
    }

    /* =====================================
       BUTTONS
    ===================================== */

    .apple-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;

      margin-bottom: 30px;

      animation: fadeUp .7s ease forwards;
    }

    .apple-btn-primary {
      position: relative;

      display: inline-flex;
      align-items: center;
      justify-content: center;

      padding: 2px;

      border-radius: 999px;
      text-decoration: none;

      background: linear-gradient(
        135deg,
        #0071E3,
        #38BDF8,
        #6366F1
      );

      overflow: hidden;
      transition: .3s ease;

      -webkit-tap-highlight-color: transparent;
    }

    .btn-primary-bg {
      position: absolute;
      inset: 2px;

      border-radius: inherit;
      background: #0F172A;
    }

    .btn-primary-content {
      position: relative;
      z-index: 1;

      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;

      padding: 13px 24px;

      border-radius: 999px;

      color: #FFFFFF;
      font-size: 14px;
      font-weight: 600;

      white-space: nowrap;
    }

    .btn-primary-arrow {
      display: inline-flex;
      color: var(--cyan);
    }

    .apple-btn-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 25px rgba(0,113,227,.25);
    }

    .apple-btn-secondary {
      display: inline-flex;
      align-items: center;
      justify-content: center;

      padding: 14px 24px;

      border-radius: 999px;

      background: #FFFFFF;
      color: var(--ink);

      border: 1px solid rgba(15,23,42,.10);

      font-size: 14px;
      font-weight: 600;

      text-decoration: none;
      white-space: nowrap;

      transition: .3s ease;

      -webkit-tap-highlight-color: transparent;
    }

    .apple-btn-secondary:hover {
      background: #F1F5F9;
      transform: translateY(-3px);
    }

    /* =====================================
       SOCIAL LINKS
    ===================================== */

    .apple-socials {
      display: flex;
      flex-wrap: wrap;
      gap: 11px;

      animation: fadeUp .7s ease forwards;
    }

    .apple-socials a {
      width: 43px;
      height: 43px;

      flex-shrink: 0;

      display: grid;
      place-items: center;

      border-radius: 50%;

      background: #FFFFFF;
      color: #334155;

      border: 1px solid rgba(15,23,42,.08);

      font-size: 16px;
      text-decoration: none;

      transition: .3s ease;

      -webkit-tap-highlight-color: transparent;
    }

    .apple-socials a:hover {
      background: var(--blue);
      color: #FFFFFF;
      border-color: var(--blue);
      transform: translateY(-4px);
    }

    /* =====================================
       PHOTO CARD
    ===================================== */

    .apple-photo-card {
      position: relative;

      min-width: 0;
      min-height: 540px;

      padding: 36px 28px 0;

      display: flex;
      align-items: flex-end;
      justify-content: center;

      overflow: hidden;
    }

    .apple-photo-ring {
      position: absolute;

      top: 50%;
      left: 50%;

      width: min(410px, 90%);
      aspect-ratio: 1;

      margin: 0;

      transform: translate(-50%, -50%);

      border: 1.5px dashed rgba(0,113,227,.25);
      border-radius: 50%;

      animation: spinSlow 30s linear infinite;

      pointer-events: none;
    }

    .ring-two {
      width: min(480px, 105%);

      border-color: rgba(56,189,248,.17);

      animation-direction: reverse;
      animation-duration: 40s;
    }

    .apple-photo-arch {
      position: relative;
      z-index: 2;

      width: 100%;
      max-width: 390px;

      height: min(465px, 85%);
      min-height: 300px;

      background: linear-gradient(160deg,#FFFFFF,#EFF6FF);

      border-radius: 175px 175px 0 0;

      padding: 12px 12px 0;

      border: 1px solid rgba(255,255,255,.9);

      box-shadow: 0 18px 40px -12px rgba(15,23,42,.12);

      display: flex;
      align-items: flex-end;
      justify-content: center;

      overflow: hidden;

      animation: floatY 8s ease-in-out infinite;
    }

    .apple-photo-arch img {
      width: 100%;
      height: 100%;

      object-fit: cover;
      object-position: top center;

      display: block;

      border-radius: 160px 160px 0 0;

      transition: transform .45s ease;
    }

    .apple-photo-card:hover .apple-photo-arch img {
      transform: scale(1.04);
    }

    .apple-photo-arch.img-fallback {
      background: linear-gradient(145deg,#0071E3,#38BDF8);

      align-items: center;
      justify-content: center;
    }

    .apple-photo-arch.img-fallback::after {
      content: "AR";

      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 86px;
      font-weight: 900;

      color: #FFFFFF;
    }

    .apple-floating-tag {
      position: absolute;
      z-index: 3;

      bottom: 22px;
      right: 20px;

      background: rgba(255,255,255,.94);

      padding: 12px 17px;

      border-radius: 15px;

      box-shadow: 0 12px 26px rgba(15,23,42,.10);

      display: flex;
      flex-direction: column;
      gap: 3px;

      max-width: calc(100% - 30px);
    }

    .tag-num {
      font-size: 11px;
      font-weight: 800;
      color: var(--blue);
    }

    .tag-title {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: .8px;
      color: var(--ink);
    }

    .apple-corner-label {
      position: absolute;
      top: 25px;
      left: 25px;

      z-index: 3;

      display: flex;
      align-items: center;
      gap: 8px;

      font-size: 10px;
      font-weight: 800;
      letter-spacing: 2px;

      color: var(--muted);
    }

    .corner-dot {
      width: 7px;
      height: 7px;

      flex-shrink: 0;

      border-radius: 50%;
      background: #10B981;
    }

    /* =====================================
       TECH STACK MARQUEE
    ===================================== */

    .apple-marquee-wrap {
      display: flex;
      align-items: center;
      gap: 20px;

      width: 100%;
      min-width: 0;

      margin-top: 28px;
      padding: 17px 0;

      border-top: 1px solid rgba(15,23,42,.07);
      border-bottom: 1px solid rgba(15,23,42,.07);

      animation: fadeUp .7s ease forwards;
    }

    .marquee-label {
      flex-shrink: 0;

      font-size: 10px;
      font-weight: 900;
      letter-spacing: 2px;

      color: var(--blue);

      padding-right: 18px;

      border-right: 1px solid rgba(15,23,42,.10);
    }

    .apple-marquee {
      flex: 1;
      min-width: 0;

      overflow: hidden;

      mask-image: linear-gradient(
        90deg,
        transparent,
        #000 8%,
        #000 92%,
        transparent
      );
    }

    .marquee-track {
      display: flex;
      align-items: center;
      gap: 35px;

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

      font-size: 13px;
      font-weight: 600;

      color: var(--muted);
      white-space: nowrap;
    }

    .marquee-icon {
      display: grid;
      place-items: center;

      font-size: 19px;
    }

    /* =====================================
       SCROLL INDICATOR
    ===================================== */

    .apple-scroll-hint {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;

      width: fit-content;

      margin: 25px auto 0;

      text-decoration: none;

      color: var(--muted);

      font-size: 10px;
      font-weight: 800;
      letter-spacing: 3px;
    }

    .scroll-wheel {
      width: 35px;
      height: 35px;

      display: grid;
      place-items: center;

      border: 1.5px solid rgba(15,23,42,.14);
      border-radius: 50%;

      color: var(--blue);

      animation: bounceDown 2s infinite;
    }

    /* =====================================
       SMALL DESKTOP / LAPTOP
    ===================================== */

    @media (max-width: 1200px) {
      .apple-wrapper {
        max-width: 1100px;
      }

      .apple-bento-hero {
        grid-template-columns:
          minmax(0, 1.1fr)
          minmax(0, .9fr);
      }

      .apple-intro-card {
        padding: clamp(25px, 3vw, 42px);
      }

      .apple-photo-card {
        min-height: 490px;
      }

      .apple-name {
        font-size: clamp(42px, 5vw, 65px);
      }
    }

    /* =====================================
       TABLET
    ===================================== */

    @media (max-width: 900px) {
      .apple-home {
        min-height: auto;
        padding-top: 110px;
        padding-bottom: 45px;
      }

      .apple-wrapper {
        max-width: 750px;
      }

      .apple-bento-hero {
        grid-template-columns: minmax(0, 1fr);
        gap: 20px;
      }

      .apple-intro-card {
        padding: clamp(30px, 6vw, 48px);
      }

      .apple-name {
        font-size: clamp(52px, 9vw, 78px);
      }

      .apple-description {
        max-width: 650px;
      }

      .apple-photo-card {
        min-height: 480px;
      }

      .apple-photo-arch {
        width: min(75%, 370px);
        height: 420px;
      }
    }

    /* =====================================
       MOBILE
    ===================================== */

    @media (max-width: 600px) {
      .apple-home {
        width: 100%;
        min-height: auto;

        padding: 100px 14px 32px;

        display: block;
      }

      .apple-wrapper {
        width: 100%;
        max-width: 100%;
      }

      .apple-bento-hero {
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
      }

      .apple-card {
        border-radius: 24px;
      }

      .apple-card:hover {
        transform: none;
      }

      .apple-intro-card {
        padding: 30px 21px;
      }

      .apple-badge {
        font-size: 9px;
        padding: 8px 11px;

        margin-bottom: 22px;
        gap: 7px;
        letter-spacing: .25px;
      }

      .apple-eyebrow {
        font-size: 10px;
        letter-spacing: 2.5px;
        margin-bottom: 11px;
      }

      .apple-name {
        font-size: clamp(42px, 11vw, 61px);

        letter-spacing: -2px;
        line-height: 1.06;

        margin-bottom: 15px;
      }

      .apple-role {
        font-size: 17px;
        margin-bottom: 15px;
      }

      .role-chip {
        width: 34px;
        height: 34px;
      }

      .apple-description {
        font-size: 14px;
        line-height: 1.8;
        margin-bottom: 21px;
      }

      .apple-stat-chips {
        gap: 8px;
        margin-bottom: 23px;
      }

      .stat-chip {
        padding: 8px 10px;
        font-size: 10px;
        white-space: normal;
      }

      .apple-actions {
        flex-direction: column;
        gap: 10px;
        margin-bottom: 25px;
      }

      .apple-btn-primary,
      .apple-btn-secondary {
        width: 100%;
        min-height: 49px;
      }

      .btn-primary-content {
        width: 100%;
        padding: 13px 15px;
        font-size: 14px;
      }

      .apple-btn-secondary {
        font-size: 14px;
      }

      .apple-socials {
        gap: 10px;
      }

      .apple-socials a {
        width: 43px;
        height: 43px;
      }

      .apple-photo-card {
        min-height: 390px;
        padding: 35px 18px 0;
      }

      .apple-photo-arch {
        width: 80%;
        max-width: 290px;

        height: 345px;
        min-height: 280px;

        border-radius: 150px 150px 0 0;
      }

      .apple-photo-arch img {
        border-radius: 140px 140px 0 0;
      }

      .apple-photo-ring {
        width: min(290px, 90%);
      }

      .ring-two {
        width: min(340px, 105%);
      }

      .apple-corner-label {
        top: 19px;
        left: 17px;

        font-size: 9px;
        letter-spacing: 1.4px;
      }

      .apple-floating-tag {
        bottom: 15px;
        right: 13px;
        padding: 9px 12px;
      }

      .tag-num,
      .tag-title {
        font-size: 9px;
      }

      .apple-marquee-wrap {
        flex-direction: column;
        align-items: flex-start;

        gap: 13px;

        margin-top: 23px;
        padding: 15px 0;
      }

      .marquee-label {
        border: none;
        padding: 0;
      }

      .apple-marquee {
        width: 100%;
      }

      .marquee-track {
        gap: 25px;
      }

      .marquee-item {
        font-size: 12px;
      }

      .apple-scroll-hint {
        margin-top: 22px;
      }
    }

    /* =====================================
       SMALL MOBILE
    ===================================== */

    @media (max-width: 380px) {
      .apple-home {
        padding-left: 11px;
        padding-right: 11px;
      }

      .apple-intro-card {
        padding: 25px 17px;
      }

      .apple-name {
        font-size: clamp(36px, 10.5vw, 43px);
        letter-spacing: -1.8px;
      }

      .apple-badge {
        font-size: 8px;
        padding: 7px 9px;
      }

      .apple-role {
        font-size: 15px;
      }

      .apple-description {
        font-size: 13px;
      }

      .stat-chip {
        font-size: 9px;
        padding: 8px;
      }

      .apple-photo-card {
        min-height: 350px;
      }

      .apple-photo-arch {
        height: 305px;
      }

      .apple-photo-ring {
        width: min(250px, 85%);
      }

      .ring-two {
        width: min(290px, 100%);
      }

      .apple-corner-label {
        font-size: 8px;
        letter-spacing: 1px;
      }
    }

    /* =====================================
       EXTRA SMALL MOBILE
    ===================================== */

    @media (max-width: 340px) {
      .apple-name {
        font-size: 35px;
      }

      .apple-intro-card {
        padding: 22px 14px;
      }

      .apple-stat-chips {
        gap: 6px;
      }

      .stat-chip {
        font-size: 8px;
      }

      .apple-badge {
        font-size: 7px;
        gap: 5px;
      }

      .apple-role {
        font-size: 14px;
      }

      .apple-photo-card {
        min-height: 330px;
        padding-left: 10px;
        padding-right: 10px;
      }

      .apple-photo-arch {
        width: 82%;
        height: 285px;
      }

      .apple-floating-tag {
        right: 9px;
        bottom: 12px;
        padding: 8px 10px;
      }
    }

    /* =====================================
       LARGE DESKTOP
    ===================================== */

    @media (min-width: 1500px) {
      .apple-home {
        padding-top: 125px;
      }

      .apple-wrapper {
        max-width: 1600px;
      }

      .apple-intro-card {
        padding: clamp(45px, 4vw, 75px);
      }

      .apple-photo-card {
        min-height: 590px;
      }

      .apple-photo-arch {
        max-width: 420px;
        height: 500px;
      }

      .apple-name {
        font-size: clamp(72px, 5vw, 92px);
      }
    }

    /* =====================================
       ULTRA WIDE SCREENS
    ===================================== */

    @media (min-width: 1800px) {
      .apple-wrapper {
        max-width: 1700px;
      }

      .apple-bento-hero {
        gap: 32px;
      }
    }

    /* =====================================
       TOUCH DEVICES
    ===================================== */

    @media (hover: none) {
      .apple-card:hover,
      .apple-socials a:hover,
      .apple-btn-primary:hover,
      .apple-btn-secondary:hover {
        transform: none;
      }

      .apple-marquee:hover .marquee-track {
        animation-play-state: running;
      }
    }

    /* =====================================
       ACCESSIBILITY
    ===================================== */

    @media (prefers-reduced-motion: reduce) {
      .apple-home *,
      .apple-home *::before,
      .apple-home *::after {
        animation: none !important;
        transition: none !important;
        scroll-behavior: auto !important;
      }

      .apple-card,
      .apple-badge,
      .apple-name,
      .apple-role,
      .apple-description,
      .apple-stat-chips,
      .apple-actions,
      .apple-socials,
      .apple-marquee-wrap,
      .apple-scroll-hint {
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
    {
      icon: <FaGithub />,
      label: "GitHub",
      url: "https://github.com/rathodaruuu-byte",
    },
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      url: "https://linkedin.com/in/aryan-rathod",
    },
    {
      icon: <FaInstagram />,
      label: "Instagram",
      url: "https://instagram.com/aryanrathod",
    },
    {
      icon: <FaXTwitter />,
      label: "X",
      url: "https://x.com",
    },
  ];

  return (
    <>
      <HomeStyles />

      <section className="apple-home" id="home">

        <div
          className="apple-bg-orb orb-one"
          aria-hidden="true"
        />

        <div
          className="apple-bg-orb orb-two"
          aria-hidden="true"
        />

        <div
          className="apple-grid-overlay"
          aria-hidden="true"
        />

        <div className="apple-wrapper">

          {/* INTRO + PHOTO */}

          <div className="apple-bento-hero">

            {/* INTRO CARD */}

            <div className="apple-card apple-intro-card">

              <div className="apple-badge">
                <span className="apple-dot" />

                <FaWandMagicSparkles className="badge-spark" />

                AVAILABLE FOR OPPORTUNITIES • 2026
              </div>

              <div className="apple-eyebrow">
                <span className="eyebrow-line" />
                HELLO, I'M
              </div>

              <h1 className="apple-name">
                Aryan <br />
                Rathod<span>.</span>
              </h1>

              <h2 className="apple-role">
                <span className="role-chip">
                  <FaCode />
                </span>

                MERN Stack Developer
              </h2>

              <p className="apple-description">
                I create modern, responsive, and user-friendly web applications.
                Passionate about building creative digital experiences using
                React, Node.js, and MongoDB.
              </p>

              {/* STATS */}

              <div className="apple-stat-chips">

                <div className="stat-chip">
                  <FaRocket />
                  <span>
                    <strong>6+</strong> Projects
                  </span>
                </div>

                <div className="stat-chip">
                  <FaCircleCheck />
                  <span>
                    <strong>2+</strong> Years Coding
                  </span>
                </div>

                <div className="stat-chip">
                  <FaWandMagicSparkles />
                  <span>
                    <strong>100%</strong> Responsive
                  </span>
                </div>

              </div>

              {/* BUTTONS */}

              <div className="apple-actions">

                <a
                  href="#projects"
                  className="apple-btn-primary"
                >
                  <span
                    className="btn-primary-bg"
                    aria-hidden="true"
                  />

                  <span className="btn-primary-content">
                    Explore My Work

                    <span className="btn-primary-arrow">
                      <FaArrowUpRightFromSquare />
                    </span>
                  </span>
                </a>

                <a
                  href="#contact"
                  className="apple-btn-secondary"
                >
                  Contact Me
                </a>

              </div>

              {/* SOCIAL LINKS */}

              <div className="apple-socials">

                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                  >
                    {s.icon}
                  </a>
                ))}

              </div>

            </div>

            {/* PROFILE PHOTO */}

            <div
              className="apple-card apple-photo-card"
              style={{ animationDelay: "0.2s" }}
            >

              <div
                className="apple-photo-ring"
                aria-hidden="true"
              />

              <div
                className="apple-photo-ring ring-two"
                aria-hidden="true"
              />

              <div className="apple-photo-arch">

                <img
                  src="/person2.png"
                  alt="Aryan Rathod"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";

                    e.currentTarget.parentElement.classList.add(
                      "img-fallback"
                    );
                  }}
                />

              </div>

              <div className="apple-floating-tag">
                <span className="tag-num">
                  01 / 01
                </span>

                <span className="tag-title">
                  THE DEVELOPER
                </span>
              </div>

              <div className="apple-corner-label">
                AHMEDABAD, INDIA

                <span className="corner-dot" />
              </div>

            </div>

          </div>

          {/* TECH STACK */}

          <div className="apple-marquee-wrap">

            <div className="marquee-label">
              TECH STACK
            </div>

            <div className="apple-marquee">

              <div className="marquee-track">

                {[...techStack, ...techStack].map((t, i) => (
                  <div
                    className="marquee-item"
                    key={i}
                  >
                    <span
                      className="marquee-icon"
                      style={{ color: t.color }}
                    >
                      {t.icon}
                    </span>

                    <span>{t.name}</span>
                  </div>
                ))}

              </div>

            </div>

          </div>

          {/* SCROLL INDICATOR */}

          <a
            href="#projects"
            className="apple-scroll-hint"
          >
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
