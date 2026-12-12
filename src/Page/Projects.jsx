import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowUpRightFromSquare,
  FaGithub,
  FaCode,
  FaLayerGroup,
} from "react-icons/fa6";

const ProjectsStyles = React.memo(() => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@700;800&display=swap');

    @keyframes projectBeacon {
      0% { transform: scale(1); opacity: 0.75; }
      75%, 100% { transform: scale(2.5); opacity: 0; }
    }

    @keyframes cardPopIn {
      from { opacity: 0; transform: translate3d(0, 14px, 0) scale(0.98); }
      to   { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
    }

    .apple-projects,
    .apple-projects * {
      box-sizing: border-box;
    }

    .apple-projects {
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

    .apple-projects-wrapper {
      width: 100%;
      max-width: 1240px;
      margin: auto;
    }

    /* =========================
       TOP BAR
    ========================= */
    .apple-projects-top {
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

    .apple-projects-availability {
      display: inline-flex;
      align-items: center;
      gap: 9px;
      color: var(--ink);
    }

    .availability-dot {
      position: relative;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--blue);
      display: inline-block;
    }

    .availability-dot::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: 50%;
      background: var(--blue);
      animation: projectBeacon 2.2s cubic-bezier(0, 0, 0.2, 1) infinite;
    }

    /* =========================
       HEADING & SIDE NOTE
    ========================= */
    .apple-projects-heading {
      margin-bottom: 36px;
    }

    .apple-projects-eyebrow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 7px 14px;
      border-radius: 999px;
      background: #F8FAFC;
      border: 1px solid rgba(15, 23, 42, 0.07);
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.4px;
      color: var(--blue);
      margin-bottom: 18px;
    }

    .apple-projects-title-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 24px;
      margin-bottom: 20px;
    }

    .apple-projects-title-row h1 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0;
      font-size: clamp(42px, 5.5vw, 66px);
      font-weight: 800;
      line-height: 1.04;
      letter-spacing: -2.2px;
      color: var(--ink);
    }

    .apple-projects-title-row h1 span {
      background: linear-gradient(135deg, #0071E3, #38BDF8);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .apple-projects-side-note {
      background: linear-gradient(145deg, rgba(248, 250, 252, 0.96), rgba(241, 245, 249, 0.9));
      border: 1px solid rgba(15, 23, 42, 0.07);
      padding: 18px 24px;
      border-radius: 22px;
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .note-count {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 18px;
      font-weight: 800;
      color: var(--blue);
      padding-right: 16px;
      border-right: 1px solid rgba(15, 23, 42, 0.1);
      white-space: nowrap;
    }

    .apple-projects-side-note p {
      margin: 0;
      font-size: 12px;
      font-weight: 600;
      line-height: 1.45;
      color: #334155;
    }

    .apple-projects-description {
      max-width: 560px;
      margin: 0;
      font-size: 15.5px;
      line-height: 1.65;
      color: var(--muted);
    }

    /* =========================
       TECH FILTER PILLS
    ========================= */
    .apple-filter-bar {
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      padding: 5px;
      background: rgba(241, 245, 249, 0.9);
      border: 1px solid rgba(15, 23, 42, 0.06);
      border-radius: 999px;
      margin-bottom: 34px;
    }

    .apple-filter-btn {
      padding: 8px 18px;
      border-radius: 999px;
      border: none;
      background: transparent;
      color: #475569;
      font-family: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }

    .apple-filter-btn:hover {
      color: var(--ink);
      background: rgba(255, 255, 255, 0.7);
    }

    .apple-filter-btn.is-active {
      background: #FFFFFF;
      color: var(--blue);
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
    }

    /* =========================
       PROJECT GRID & GPU CARDS
    ========================= */
    .apple-projects-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
      margin-bottom: 48px;
    }

    .apple-project-card {
      position: relative;
      background: linear-gradient(145deg, rgba(248, 250, 252, 0.96), rgba(241, 245, 249, 0.88));
      border-radius: 26px;
      overflow: hidden;
      border: 1px solid rgba(15, 23, 42, 0.07);
      box-shadow: 0 12px 28px -14px rgba(15, 23, 42, 0.08);
      display: flex;
      flex-direction: column;
      transform: translate3d(0, 0, 0);
      transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.25s ease,
                  border-color 0.25s ease;
      animation: cardPopIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) backwards;
    }

    .apple-project-card::after {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      box-shadow: 0 24px 48px -14px rgba(15, 23, 42, 0.15);
      opacity: 0;
      pointer-events: none;
      z-index: -1;
      transition: opacity 0.32s ease;
    }

    .apple-project-card:hover {
      background: #FFFFFF;
      transform: translate3d(0, -6px, 0);
      border-color: rgba(0, 113, 227, 0.25);
    }

    .apple-project-card:hover::after {
      opacity: 1;
    }

    /* CARD IMAGE */
    .apple-project-image {
      position: relative;
      height: 215px;
      background: linear-gradient(135deg, #E2E8F0, #EFF6FF);
      overflow: hidden;
      cursor: pointer;
    }

    .apple-project-image::after {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(15, 23, 42, 0.35), transparent 55%);
      opacity: 0.65;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }

    .apple-project-card:hover .apple-project-image::after {
      opacity: 0.85;
    }

    .apple-project-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transform: translate3d(0, 0, 0) scale(1);
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .apple-project-card:hover .apple-project-image img {
      transform: translate3d(0, 0, 0) scale(1.06);
    }

    .apple-project-image.img-fallback {
      background: linear-gradient(135deg, #0F172A, #1E3A8A);
      display: grid;
      place-items: center;
    }

    .apple-project-image.img-fallback::before {
      content: attr(data-title);
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 20px;
      font-weight: 800;
      color: rgba(255, 255, 255, 0.85);
      padding: 0 20px;
      text-align: center;
    }

    .apple-project-index {
      position: absolute;
      top: 14px;
      left: 14px;
      z-index: 2;
      background: rgba(255, 255, 255, 0.94);
      color: var(--ink);
      font-size: 11px;
      font-weight: 800;
      padding: 5px 11px;
      border-radius: 999px;
      box-shadow: 0 2px 8px rgba(15, 23, 42, 0.1);
    }

    .apple-project-category {
      position: absolute;
      bottom: 14px;
      left: 14px;
      z-index: 2;
      background: rgba(15, 23, 42, 0.88);
      color: #FFFFFF;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.9px;
      padding: 5px 12px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.14);
    }

    /* CARD CONTENT */
    .apple-project-info {
      padding: 24px;
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .apple-card-title-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
    }

    .apple-card-title-row h3 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0;
      font-size: 20px;
      font-weight: 800;
      color: var(--ink);
      letter-spacing: -0.4px;
    }

    .apple-card-arrow {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: rgba(0, 113, 227, 0.08);
      display: grid;
      place-items: center;
      font-size: 14px;
      font-weight: 700;
      color: var(--blue);
      flex-shrink: 0;
      transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  color 0.2s ease;
    }

    .apple-project-card:hover .apple-card-arrow {
      background: var(--blue);
      color: #FFFFFF;
      transform: translate3d(2px, -2px, 0);
    }

    .apple-project-info p {
      margin: 0 0 18px;
      font-size: 14px;
      line-height: 1.62;
      color: var(--muted);
      flex: 1;
    }

    /* TECH STACK TAGS */
    .apple-project-tech {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      margin-bottom: 20px;
    }

    .apple-project-tech span {
      background: #FFFFFF;
      color: #334155;
      font-size: 11px;
      font-weight: 600;
      padding: 5px 11px;
      border-radius: 999px;
      border: 1px solid rgba(15, 23, 42, 0.07);
      transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
    }

    .apple-project-card:hover .apple-project-tech span {
      background: #F8FAFC;
      border-color: rgba(0, 113, 227, 0.16);
      color: var(--ink);
    }

    /* EXPLORE BUTTON (GPU GRADIENT + SHINE) */
    .apple-project-btn {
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
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
      -webkit-tap-highlight-color: transparent;
    }

    .project-btn-bg {
      position: absolute;
      inset: 1.5px;
      border-radius: 999px;
      background: var(--ink);
      transition: opacity 0.25s ease;
      z-index: 0;
    }

    .project-btn-content {
      position: relative;
      z-index: 1;
      width: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 11px 18px;
      border-radius: 999px;
      color: #FFFFFF;
      font-family: inherit;
      font-size: 13px;
      font-weight: 600;
      overflow: hidden;
    }

    .project-btn-content::before {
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

    .project-btn-icon {
      display: inline-flex;
      font-size: 11px;
      color: var(--cyan);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), color 0.2s ease;
    }

    .apple-project-card:hover .project-btn-bg,
    .apple-project-btn:hover .project-btn-bg {
      opacity: 0;
    }

    .apple-project-btn:hover .project-btn-content::before {
      transform: translateX(280%) skewX(-22deg);
    }

    .apple-project-card:hover .project-btn-icon,
    .apple-project-btn:hover .project-btn-icon {
      color: #FFFFFF;
      transform: translate3d(2px, -2px, 0);
    }

    .apple-project-btn:active {
      transform: scale(0.98);
    }

    /* =========================
       GITHUB OBSIDIAN BANNER
    ========================= */
    .apple-github-banner {
      background:
        radial-gradient(circle at 88% 20%, rgba(0, 113, 227, 0.3), transparent 52%),
        linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
      border-radius: 28px;
      padding: 34px 38px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 24px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 20px 44px -16px rgba(15, 23, 42, 0.35);
    }

    .apple-github-left {
      display: flex;
      align-items: center;
      gap: 18px;
    }

    .apple-github-icon {
      width: 54px;
      height: 54px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: var(--cyan);
      display: grid;
      place-items: center;
      font-size: 22px;
      flex-shrink: 0;
      transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .apple-github-banner:hover .apple-github-icon {
      transform: rotate(-6deg) scale(1.06);
    }

    .apple-github-left h3 {
      font-family: 'Plus Jakarta Sans', sans-serif;
      margin: 0 0 4px;
      font-size: 21px;
      font-weight: 800;
      color: #FFFFFF;
    }

    .apple-github-left p {
      margin: 0;
      font-size: 14px;
      color: #94A3B8;
    }

    .apple-github-btn {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 14px 26px;
      border-radius: 999px;
      background: #FFFFFF;
      color: var(--ink);
      font-size: 14px;
      font-weight: 700;
      text-decoration: none;
      white-space: nowrap;
      overflow: hidden;
      transform: translate3d(0, 0, 0);
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
                  background-color 0.2s ease,
                  color 0.2s ease;
      -webkit-tap-highlight-color: transparent;
    }

    .apple-github-btn:hover {
      background: var(--blue);
      color: #FFFFFF;
      transform: translate3d(0, -2px, 0);
    }

    .github-launch-icon {
      font-size: 11px;
      transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .apple-github-btn:hover .github-launch-icon {
      transform: translate3d(2px, -2px, 0);
    }

    /* =========================
       FOOTER
    ========================= */
    .apple-projects-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 38px;
      padding-top: 22px;
      border-top: 1px solid rgba(15, 23, 42, 0.08);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.6px;
      color: var(--muted);
    }

    .apple-projects-footer span:last-child {
      color: var(--blue);
    }

    /* =========================
       RESPONSIVE
    ========================= */
    @media (max-width: 1024px) {
      .apple-projects-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 768px) {
      .apple-projects {
        padding: 68px 14px 40px;
      }

      .apple-projects-title-row,
      .apple-github-banner {
        flex-direction: column;
        align-items: flex-start;
      }

      .apple-filter-bar {
        border-radius: 18px;
        width: 100%;
      }

      .apple-projects-grid {
        grid-template-columns: 1fr;
      }

      .apple-github-banner {
        padding: 26px 22px;
      }

      .apple-github-btn {
        width: 100%;
        justify-content: center;
      }

      .apple-projects-footer {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .apple-projects *,
      .apple-projects *::before,
      .apple-projects *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `}</style>
));

const Projects = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("All");

  const projects = [
    {
      title: "E-Commerce App",
      category: "FULL STACK DEVELOPMENT",
      desc: "A complete shopping experience with authentication, cart, wishlist and payment functionality.",
      image: "/commerce.jpg",
      tech: ["React", "Node.js", "MongoDB"],
      route: "/ecommerce",
    },
    {
      title: "Portfolio Website",
      category: "PERSONAL BRANDING",
      desc: "A modern responsive portfolio presenting my development skills, projects and creative journey.",
      image: "/pothfolio.png",
      tech: ["React", "Bootstrap"],
      route: "/pothfolio",
    },
    {
      title: "Blog Platform",
      category: "CONTENT MANAGEMENT",
      desc: "A dynamic blogging platform with content creation, editing, deletion and admin management.",
      image: "/Blog.png",
      tech: ["React", "Express", "MongoDB"],
      route: "/blog",
    },
    {
      title: "Food Delivery App",
      category: "FOOD & DELIVERY",
      desc: "An online food ordering experience with restaurant listings, menus and order management.",
      image: "/food.jpg",
      tech: ["React", "Node.js", "MongoDB"],
      route: "/food-delivery",
    },
    {
      title: "Chat Application",
      category: "REAL-TIME APPLICATION",
      desc: "A messaging application designed for smooth communication and an intuitive user experience.",
      image: "/chat.jpg",
      tech: ["React", "Node.js", "Socket.io"],
      route: "/chat-app",
    },
    {
      title: "Admin Dashboard",
      category: "DASHBOARD & ANALYTICS",
      desc: "A management dashboard for organizing users, monitoring application data and viewing analytics.",
      image: "/dashboard.jpg",
      tech: ["React", "Bootstrap"],
      route: "/admin-dashboard",
    },
  ];

  const filters = ["All", "Node.js", "MongoDB", "Bootstrap", "Socket.io"];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.tech.includes(activeFilter));

  return (
    <>
      <ProjectsStyles />

      <section className="apple-projects" id="projects">
        <div className="apple-projects-wrapper">
          {/* TOP BAR */}
          <div className="apple-projects-top">
            <span>ARYAN RATHOD / PORTFOLIO</span>
            <span className="apple-projects-availability">
              <span className="availability-dot" aria-hidden="true" />
              SELECTED WORKS
            </span>
          </div>

          {/* MAIN CONTAINER */}
          <main className="apple-projects-main">
            {/* HEADING */}
            <div className="apple-projects-heading">
              <div className="apple-projects-eyebrow">
                <FaCode />
                <span>MY CREATIVE JOURNEY / 2026</span>
              </div>

              <div className="apple-projects-title-row">
                <h1>
                  Selected <br />
                  <span>Projects.</span>
                </h1>

                <div className="apple-projects-side-note">
                  <span className="note-count">
                    {String(filteredProjects.length).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                  <p>
                    Turning ideas into <br />
                    meaningful digital <br />
                    experiences.
                  </p>
                </div>
              </div>

              <p className="apple-projects-description">
                A collection of web applications built with creativity,
                problem-solving and modern technologies. Every project
                represents another step in my development journey.
              </p>
            </div>

            {/* TECH FILTER PILLS */}
            <div className="apple-filter-bar" role="tablist" aria-label="Filter projects by technology">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`apple-filter-btn ${
                    activeFilter === filter ? "is-active" : ""
                  }`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* PROJECT CARDS GRID */}
            <div className="apple-projects-grid">
              {filteredProjects.map((project, index) => (
                <article
                  className="apple-project-card"
                  key={project.title}
                  style={{ animationDelay: `${index * 45}ms` }}
                >
                  {/* IMAGE AREA */}
                  <div
                    className="apple-project-image"
                    data-title={project.title}
                    onClick={() => navigate(project.route)}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                        e.currentTarget.parentElement.classList.add("img-fallback");
                      }}
                    />

                    <span className="apple-project-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="apple-project-category">
                      {project.category}
                    </span>
                  </div>

                  {/* CONTENT AREA */}
                  <div className="apple-project-info">
                    <div className="apple-card-title-row">
                      <h3>{project.title}</h3>
                      <span className="apple-card-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </div>

                    <p>{project.desc}</p>

                    {/* TECH TAGS */}
                    <div className="apple-project-tech">
                      {project.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    {/* ACTION BUTTON */}
                    <button
                      type="button"
                      className="apple-project-btn"
                      onClick={() => navigate(project.route)}
                    >
                      <span className="project-btn-bg" aria-hidden="true" />
                      <span className="project-btn-content">
                        <span>Explore Project</span>
                        <span className="project-btn-icon">
                          <FaArrowUpRightFromSquare />
                        </span>
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* GITHUB BANNER */}
            <div className="apple-github-banner">
              <div className="apple-github-left">
                <div className="apple-github-icon">
                  <FaLayerGroup />
                </div>

                <div>
                  <h3>More than just projects.</h3>
                  <p>More ideas. More code. More possibilities on GitHub.</p>
                </div>
              </div>

              <a
                href="https://github.com/rathodaruuu-byte"
                target="_blank"
                rel="noopener noreferrer"
                className="apple-github-btn"
              >
                <FaGithub />
                <span>Visit My GitHub</span>
                <FaArrowUpRightFromSquare className="github-launch-icon" />
              </a>
            </div>
          </main>

          {/* FOOTER STRIP */}
          <footer className="apple-projects-footer">
            <span>BASED IN AHMEDABAD, INDIA</span>
            <span>© 2026 ARYAN RATHOD</span>
            <span>BUILT WITH PASSION</span>
          </footer>
        </div>
      </section>
    </>
  );
};

export default Projects;