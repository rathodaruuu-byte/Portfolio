import React, { useState, useRef, useEffect } from "react";
import {
  FaEnvelope,
  FaLocationDot,
  FaGithub,
  FaLinkedin,
  FaArrowUpRightFromSquare,
  FaPaperPlane,
  FaCopy,
  FaCheck,
} from "react-icons/fa6";

const ContactStyles = React.memo(() => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

    @keyframes contactBeacon {
      0% { transform: scale(1); opacity: 0.75; }
      75%, 100% { transform: scale(2.5); opacity: 0; }
    }

    @keyframes alertFade {
      from { opacity: 0; transform: translate3d(0, 6px, 0); }
      to   { opacity: 1; transform: translate3d(0, 0, 0); }
    }

    .apple-contact-section,
    .apple-contact-section * {
      box-sizing: border-box;
    }

    .apple-contact-section {
      --blue: #0071E3;
      --cyan: #38BDF8;
      --ink: #0F172A;
      --muted: #64748B;
      width: 100%;
      min-height: 100vh;
      padding: 96px 24px 56px;
      background: #FFFFFF;
      color: var(--ink);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    .apple-contact-container {
      max-width: 1240px;
      margin: auto;
    }

    /* =========================
       TOP BAR & HEADING
    ========================= */
    .apple-contact-top {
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

    .apple-contact-status {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      color: var(--ink);
    }

    .status-dot {
      position: relative;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10B981;
      display: inline-block;
    }

    .status-dot::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: #10B981;
      animation: contactBeacon 2.2s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    .apple-contact-heading {
      margin-bottom: 48px;
    }

    .apple-contact-eyebrow {
      display: inline-block;
      font-size: 11.5px;
      font-weight: 800;
      letter-spacing: 2px;
      color: var(--blue);
      margin-bottom: 12px;
    }

    .apple-contact-heading h1 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 16px;
      font-size: clamp(42px, 5.5vw, 66px);
      font-weight: 800;
      line-height: 1.04;
      letter-spacing: -2.2px;
      color: var(--ink);
    }

    .apple-contact-heading h1 span {
      background: linear-gradient(135deg, #0071E3, #38BDF8);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .apple-contact-heading p {
      max-width: 500px;
      margin: 0;
      font-size: 15.5px;
      line-height: 1.65;
      color: var(--muted);
    }

    /* =========================
       MAIN BENTO PANEL
    ========================= */
    .apple-contact-panel {
      display: grid;
      grid-template-columns: 0.95fr 1.05fr;
      gap: 24px;
      margin-bottom: 52px;
    }

    .apple-contact-info,
    .apple-contact-form-card {
      position: relative;
      background: linear-gradient(145deg, rgba(248, 250, 252, 0.96), rgba(241, 245, 249, 0.88));
      border-radius: 28px;
      padding: 46px 40px;
      border: 1px solid rgba(15, 23, 42, 0.07);
      box-shadow: 0 14px 32px -14px rgba(15, 23, 42, 0.07);
      transform: translate3d(0, 0, 0);
      transition: border-color 0.25s ease;
    }

    .apple-contact-info:hover,
    .apple-contact-form-card:hover {
      border-color: rgba(0, 113, 227, 0.16);
    }

    /* LEFT INFO CARD */
    .apple-contact-info {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 36px;
    }

    .apple-info-label {
      display: inline-block;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.8px;
      color: var(--blue);
      margin-bottom: 14px;
    }

    .apple-contact-info h2 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 16px;
      font-size: clamp(30px, 3.5vw, 42px);
      font-weight: 800;
      line-height: 1.08;
      letter-spacing: -1.4px;
      color: var(--ink);
    }

    .apple-contact-info h2 span {
      color: var(--blue);
    }

    .apple-info-desc {
      margin: 0 0 30px;
      font-size: 15px;
      line-height: 1.65;
      color: var(--muted);
    }

    /* CONTACT DETAILS */
    .apple-contact-details {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .apple-detail-card {
      position: relative;
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 17px 18px;
      background: #FFFFFF;
      border-radius: 20px;
      border: 1px solid rgba(15, 23, 42, 0.06);
      text-decoration: none;
      color: var(--ink);
      transform: translate3d(0, 0, 0);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  border-color 0.25s ease;
    }

    a.apple-detail-card:hover {
      transform: translate3d(0, -3px, 0);
      border-color: rgba(0, 113, 227, 0.28);
    }

    .apple-detail-icon {
      width: 44px;
      height: 44px;
      border-radius: 13px;
      background: #F1F5F9;
      color: var(--blue);
      display: grid;
      place-items: center;
      font-size: 17px;
      flex-shrink: 0;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  color 0.2s ease;
    }

    a.apple-detail-card:hover .apple-detail-icon {
      background: var(--blue);
      color: #FFFFFF;
      transform: scale(1.06) rotate(-4deg);
    }

    .apple-detail-text {
      flex: 1;
      min-width: 0;
    }

    .apple-detail-text small {
      display: block;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1.1px;
      color: var(--muted);
      margin-bottom: 2px;
    }

    .apple-detail-text h4 {
      margin: 0;
      font-size: 14.5px;
      font-weight: 700;
      color: var(--ink);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .apple-detail-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .apple-copy-btn {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      border: 1px solid rgba(15, 23, 42, 0.08);
      background: #F8FAFC;
      color: var(--muted);
      display: grid;
      place-items: center;
      font-size: 13px;
      cursor: pointer;
      transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }

    .apple-copy-btn:hover {
      background: var(--ink);
      color: #FFFFFF;
      transform: scale(1.06);
    }

    .apple-copy-btn.is-copied {
      background: #10B981;
      color: #FFFFFF;
      border-color: #10B981;
    }

    .apple-detail-arrow {
      font-size: 13px;
      color: #94A3B8;
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s ease;
    }

    a.apple-detail-card:hover .apple-detail-arrow {
      color: var(--blue);
      transform: translate3d(2px, -2px, 0);
    }

    /* SOCIAL AREA */
    .apple-contact-social-area span {
      display: block;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.6px;
      color: var(--muted);
      margin-bottom: 14px;
    }

    .apple-contact-socials {
      display: flex;
      gap: 10px;
    }

    .apple-contact-socials a {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: #FFFFFF;
      color: var(--ink);
      display: grid;
      place-items: center;
      font-size: 17px;
      text-decoration: none;
      border: 1px solid rgba(15, 23, 42, 0.08);
      transform: translate3d(0, 0, 0);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  color 0.2s ease,
                  border-color 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }

    .apple-contact-socials a:hover {
      background: var(--blue);
      color: #FFFFFF;
      border-color: var(--blue);
      transform: translate3d(0, -3px, 0) rotate(6deg);
    }

    /* =========================
       RIGHT FORM CARD
    ========================= */
    .apple-form-heading {
      margin-bottom: 26px;
    }

    .apple-form-heading span {
      display: inline-block;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.8px;
      color: var(--blue);
      margin-bottom: 8px;
    }

    .apple-form-heading h3 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 6px;
      font-size: 26px;
      font-weight: 800;
      color: var(--ink);
      letter-spacing: -0.6px;
    }

    .apple-form-heading p {
      margin: 0;
      font-size: 14px;
      color: var(--muted);
    }

    .apple-input-group {
      margin-bottom: 18px;
    }

    .apple-input-group label {
      display: block;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.1px;
      color: #334155;
      margin-bottom: 8px;
    }

    .apple-input-group input,
    .apple-input-group textarea {
      width: 100%;
      padding: 14px 16px;
      border-radius: 15px;
      border: 1.5px solid rgba(15, 23, 42, 0.09);
      background: #FFFFFF;
      color: var(--ink);
      font-family: inherit;
      font-size: 14.5px;
      outline: none;
      transition: border-color 0.2s ease, background-color 0.2s ease;
    }

    .apple-input-group input::placeholder,
    .apple-input-group textarea::placeholder {
      color: #94A3B8;
    }

    .apple-input-group input:hover,
    .apple-input-group textarea:hover {
      border-color: rgba(15, 23, 42, 0.2);
    }

    .apple-input-group input:focus,
    .apple-input-group textarea:focus {
      border-color: var(--blue);
      background: #FFFFFF;
    }

    .apple-input-group textarea {
      resize: vertical;
      min-height: 120px;
    }

    .apple-contact-error,
    .apple-contact-success {
      padding: 11px 14px;
      border-radius: 12px;
      font-size: 13px;
      font-weight: 600;
      margin: 0 0 16px;
      animation: alertFade 0.25s ease forwards;
    }

    .apple-contact-error {
      background: rgba(220, 38, 38, 0.08);
      color: #DC2626;
      border: 1px solid rgba(220, 38, 38, 0.18);
    }

    .apple-contact-success {
      background: rgba(16, 185, 129, 0.1);
      color: #059669;
      border: 1px solid rgba(16, 185, 129, 0.22);
    }

    /* =========================
       NEXT-GEN SUBMIT CTA
    ========================= */
    .apple-contact-submit {
      position: relative;
      width: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 1.5px;
      border-radius: 999px;
      border: none;
      background: linear-gradient(135deg, #0071E3, #38BDF8, #6366F1);
      cursor: pointer;
      overflow: hidden;
      transform: translate3d(0, 0, 0);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }

    .submit-bg {
      position: absolute;
      inset: 1.5px;
      border-radius: 999px;
      background: var(--ink);
      transition: opacity 0.25s ease;
      z-index: 0;
    }

    .submit-content {
      position: relative;
      z-index: 1;
      width: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 14px 24px;
      border-radius: 999px;
      color: #FFFFFF;
      font-family: inherit;
      font-size: 15px;
      font-weight: 600;
      overflow: hidden;
    }

    .submit-content::before {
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

    .submit-icon {
      display: inline-flex;
      font-size: 13px;
      color: var(--cyan);
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s ease;
    }

    .apple-contact-submit:hover:not(:disabled) {
      transform: translate3d(0, -2px, 0);
    }

    .apple-contact-submit:hover:not(:disabled) .submit-bg {
      opacity: 0;
    }

    .apple-contact-submit:hover:not(:disabled) .submit-content::before {
      transform: translateX(280%) skewX(-22deg);
    }

    .apple-contact-submit:hover:not(:disabled) .submit-icon {
      color: #FFFFFF;
      transform: translate3d(3px, -3px, 0);
    }

    .apple-contact-submit:active:not(:disabled) {
      transform: scale(0.98);
    }

    .apple-contact-submit:disabled {
      opacity: 0.65;
      cursor: not-allowed;
    }

    .apple-form-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid rgba(15, 23, 42, 0.08);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1.3px;
      color: var(--muted);
    }

    /* =========================
       BOTTOM BAR
    ========================= */
    .apple-contact-bottom {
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

    .apple-contact-bottom span:last-child {
      color: var(--blue);
    }

   
/* =========================================
   RESPONSIVE DESIGN - ALL DEVICES
========================================= */

/* LAPTOP AND SMALL DESKTOP */
@media (max-width: 1200px) {
  .apple-contact-container {
    width: 100%;
    max-width: 1100px;
  }

  .apple-contact-info,
  .apple-contact-form-card {
    padding: 36px 30px;
  }

  .apple-contact-panel {
    gap: 20px;
  }
}

/* TABLET LANDSCAPE */
@media (max-width: 960px) {
  .apple-contact-section {
    min-height: auto;
    padding: 85px 24px 45px;
  }

  .apple-contact-container {
    width: 100%;
    max-width: 760px;
  }

  .apple-contact-panel {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
    margin-bottom: 38px;
  }

  .apple-contact-info,
  .apple-contact-form-card {
    width: 100%;
    min-width: 0;
    padding: 36px;
  }

  .apple-contact-heading {
    margin-bottom: 36px;
  }
}

/* TABLET PORTRAIT */
@media (max-width: 768px) {
  .apple-contact-section {
    padding: 76px 20px 40px;
  }

  .apple-contact-top {
    flex-wrap: wrap;
    gap: 12px;
    font-size: 10px;
    letter-spacing: 1px;
  }

  .apple-contact-status {
    font-size: 10px;
  }

  .apple-contact-heading h1 {
    font-size: clamp(38px, 7vw, 54px);
    letter-spacing: -1.7px;
  }

  .apple-contact-heading p {
    font-size: 14px;
  }

  .apple-contact-info,
  .apple-contact-form-card {
    padding: 30px 26px;
    border-radius: 24px;
  }

  .apple-contact-info h2 {
    font-size: clamp(29px, 5vw, 38px);
  }

  .apple-form-heading h3 {
    font-size: 24px;
  }

  .apple-contact-bottom {
    gap: 12px;
    flex-wrap: wrap;
  }
}

/* MOBILE */
@media (max-width: 600px) {
  .apple-contact-section {
    width: 100%;
    min-height: auto;
    padding: 65px 14px 32px;
  }

  .apple-contact-container {
    width: 100%;
    max-width: 100%;
    min-width: 0;
  }

  /* TOP BAR */
  .apple-contact-top {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding-bottom: 14px;
    margin-bottom: 30px;
    font-size: 9px;
    letter-spacing: 1px;
  }

  .apple-contact-status {
    gap: 7px;
    font-size: 9px;
  }

  /* HEADING */
  .apple-contact-heading {
    margin-bottom: 30px;
  }

  .apple-contact-eyebrow {
    font-size: 10px;
    letter-spacing: 1.5px;
  }

  .apple-contact-heading h1 {
    font-size: clamp(36px, 9vw, 48px);
    line-height: 1.08;
    letter-spacing: -1.6px;
    margin-bottom: 14px;
  }

  .apple-contact-heading h1 br {
    display: none;
  }

  .apple-contact-heading h1 span {
    display: block;
  }

  .apple-contact-heading p {
    max-width: 100%;
    font-size: 14px;
    line-height: 1.65;
  }

  /* MAIN PANEL */
  .apple-contact-panel {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
    margin-bottom: 30px;
  }

  /* CARDS */
  .apple-contact-info,
  .apple-contact-form-card {
    width: 100%;
    min-width: 0;
    padding: 25px 19px;
    border-radius: 22px;
  }

  .apple-contact-info {
    gap: 30px;
  }

  .apple-info-label {
    font-size: 10px;
    margin-bottom: 12px;
  }

  .apple-contact-info h2 {
    font-size: clamp(27px, 7vw, 34px);
    line-height: 1.12;
    letter-spacing: -1px;
  }

  .apple-info-desc {
    font-size: 13.5px;
    line-height: 1.65;
    margin-bottom: 22px;
  }

  /* CONTACT DETAILS */
  .apple-contact-details {
    width: 100%;
    gap: 11px;
  }

  .apple-detail-card {
    width: 100%;
    min-width: 0;
    padding: 13px 11px;
    gap: 10px;
    border-radius: 16px;
  }

  .apple-detail-icon {
    width: 38px;
    height: 38px;
    min-width: 38px;
    font-size: 15px;
    border-radius: 11px;
  }

  .apple-detail-text {
    flex: 1;
    min-width: 0;
  }

  .apple-detail-text small {
    font-size: 9px;
    letter-spacing: 0.8px;
  }

  .apple-detail-text h4 {
    font-size: 12px;
    line-height: 1.4;
    white-space: normal;
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  .apple-detail-actions {
    gap: 5px;
  }

  .apple-copy-btn {
    width: 30px;
    height: 30px;
    min-width: 30px;
    font-size: 11px;
    border-radius: 8px;
  }

  .apple-detail-arrow {
    font-size: 11px;
  }

  /* SOCIAL */
  .apple-contact-social-area span {
    font-size: 10px;
    letter-spacing: 1.2px;
  }

  .apple-contact-socials {
    gap: 9px;
  }

  .apple-contact-socials a {
    width: 41px;
    height: 41px;
    font-size: 16px;
  }

  /* FORM */
  .apple-form-heading {
    margin-bottom: 22px;
  }

  .apple-form-heading span {
    font-size: 10px;
  }

  .apple-form-heading h3 {
    font-size: 22px;
    line-height: 1.25;
  }

  .apple-form-heading p {
    font-size: 13px;
    line-height: 1.55;
  }

  .apple-input-group {
    width: 100%;
    min-width: 0;
    margin-bottom: 16px;
  }

  .apple-input-group label {
    font-size: 10px;
  }

  .apple-input-group input,
  .apple-input-group textarea {
    width: 100%;
    min-width: 0;
    padding: 13px 13px;
    font-size: 14px;
    border-radius: 12px;
  }

  .apple-input-group textarea {
    min-height: 110px;
  }

  /* SUBMIT BUTTON */
  .apple-contact-submit {
    width: 100%;
  }

  .submit-content {
    padding: 14px 16px;
    font-size: 14px;
  }

  /* FORM FOOTER */
  .apple-form-footer {
    flex-wrap: wrap;
    gap: 10px;
    font-size: 9px;
    letter-spacing: 0.8px;
    line-height: 1.5;
  }

  /* BOTTOM FOOTER */
  .apple-contact-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 9px;
    padding-top: 18px;
    font-size: 9px;
    letter-spacing: 1px;
  }
}

/* SMALL MOBILE */
@media (max-width: 380px) {
  .apple-contact-section {
    padding-left: 11px;
    padding-right: 11px;
  }

  .apple-contact-info,
  .apple-contact-form-card {
    padding: 22px 15px;
    border-radius: 19px;
  }

  .apple-contact-heading h1 {
    font-size: 35px;
  }

  .apple-contact-info h2 {
    font-size: 27px;
  }

  .apple-detail-card {
    gap: 8px;
    padding: 12px 9px;
  }

  .apple-detail-icon {
    width: 34px;
    height: 34px;
    min-width: 34px;
  }

  .apple-detail-text h4 {
    font-size: 11px;
  }

  .apple-copy-btn {
    width: 27px;
    height: 27px;
    min-width: 27px;
  }

  .apple-form-heading h3 {
    font-size: 20px;
  }
}

/* VERY SMALL MOBILE */
@media (max-width: 320px) {
  .apple-contact-section {
    padding-left: 9px;
    padding-right: 9px;
  }

  .apple-contact-info,
  .apple-contact-form-card {
    padding: 19px 12px;
  }

  .apple-contact-heading h1 {
    font-size: 32px;
  }

  .apple-detail-card {
    gap: 6px;
  }

  .apple-detail-text h4 {
    font-size: 10px;
  }
}

/* ACCESSIBILITY */
@media (prefers-reduced-motion: reduce) {
  .apple-contact-section *,
  .apple-contact-section *::before,
  .apple-contact-section *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}

  `}</style>
));

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [copied, setCopied] = useState(false);

  const submitTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();

    navigator.clipboard?.writeText("rathodaruuu@gmail.com");
    setCopied(true);

    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please complete all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    const subject = encodeURIComponent(`Portfolio Contact - ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:rathodaruuu@gmail.com?subject=${subject}&body=${body}`;

    if (submitTimerRef.current) clearTimeout(submitTimerRef.current);
    submitTimerRef.current = setTimeout(() => {
      setLoading(false);
      setSuccess("Email client opened! Feel free to send your message.");
      setForm({ name: "", email: "", message: "" });
    }, 800);
  };

  return (
    <>
      <ContactStyles />

      <section className="apple-contact-section" id="contact">
        <div className="apple-contact-container">
          {/* TOP BAR */}
          <div className="apple-contact-top">
            <span>ARYAN RATHOD / PORTFOLIO</span>
            <span className="apple-contact-status">
              <span className="status-dot" aria-hidden="true" />
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>

          {/* HEADING */}
          <div className="apple-contact-heading">
            <span className="apple-contact-eyebrow">04 / LET&apos;S CONNECT</span>

            <h1>
              Have a project <br />
              <span>in mind?</span>
            </h1>

            <p>
              Have an idea, an opportunity or just want to say hello? Let&apos;s
              create something meaningful together.
            </p>
          </div>

          {/* MAIN BENTO PANEL */}
          <div className="apple-contact-panel">
            {/* LEFT INFORMATION CARD */}
            <div className="apple-contact-info">
              <div>
                <span className="apple-info-label">GET IN TOUCH</span>

                <h2>
                  Let&apos;s create <br />
                  something <span>great.</span>
                </h2>

                <p className="apple-info-desc">
                  I&apos;m always interested in exploring new ideas, collaborating
                  on creative projects and building useful digital experiences.
                </p>

                {/* DETAILS */}
                <div className="apple-contact-details">
                  <a
                    href="mailto:rathodaruuu@gmail.com"
                    className="apple-detail-card"
                  >
                    <div className="apple-detail-icon">
                      <FaEnvelope />
                    </div>

                    <div className="apple-detail-text">
                      <small>EMAIL ME</small>
                      <h4>rathodaruuu@gmail.com</h4>
                    </div>

                    <div className="apple-detail-actions">
                      <button
                        type="button"
                        className={`apple-copy-btn ${copied ? "is-copied" : ""}`}
                        onClick={handleCopyEmail}
                        aria-label={copied ? "Email copied" : "Copy email"}
                        title={copied ? "Copied!" : "Copy email"}
                      >
                        {copied ? <FaCheck /> : <FaCopy />}
                      </button>
                      <FaArrowUpRightFromSquare className="apple-detail-arrow" />
                    </div>
                  </a>

                  <div className="apple-detail-card">
                    <div className="apple-detail-icon">
                      <FaLocationDot />
                    </div>

                    <div className="apple-detail-text">
                      <small>LOCATION</small>
                      <h4>Ahmedabad, Gujarat, India</h4>
                    </div>
                  </div>
                </div>
              </div>

              {/* SOCIAL LINKS */}
              <div className="apple-contact-social-area">
                <span>FOLLOW MY JOURNEY</span>

                <div className="apple-contact-socials">
                  <a
                    href="https://github.com/rathodaruuu-byte"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    title="GitHub"
                  >
                    <FaGithub />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/aryan-rathod-80121936b"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT FORM CARD */}
            <div className="apple-contact-form-card">
              <div className="apple-form-heading">
                <span>01 — SEND A MESSAGE</span>
                <h3>Tell me about your project.</h3>
                <p>Fill in the details below and let&apos;s start a conversation.</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="apple-input-group">
                  <label htmlFor="contact-name">YOUR NAME</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="apple-input-group">
                  <label htmlFor="contact-email">EMAIL ADDRESS</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="apple-input-group">
                  <label htmlFor="contact-message">YOUR MESSAGE</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your idea..."
                    rows="5"
                    required
                  />
                </div>

                {error && <p className="apple-contact-error">{error}</p>}
                {success && <p className="apple-contact-success">{success}</p>}

                <button
                  type="submit"
                  className="apple-contact-submit"
                  disabled={loading}
                >
                  <span className="submit-bg" aria-hidden="true" />
                  <span className="submit-content">
                    <span>{loading ? "OPENING EMAIL..." : "Send Message"}</span>
                    <span className="submit-icon">
                      <FaPaperPlane />
                    </span>
                  </span>
                </button>
              </form>

              <div className="apple-form-footer">
                <span>LET&apos;S BUILD SOMETHING AMAZING.</span>
                <span>© 2026</span>
              </div>
            </div>
          </div>

          {/* BOTTOM FOOTER STRIP */}
          <div className="apple-contact-bottom">
            <span>ARYAN RATHOD — DEVELOPER</span>
            <span>THANK YOU FOR VISITING.</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;