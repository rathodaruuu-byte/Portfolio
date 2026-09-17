import React from "react";

const PortfolioWebsite = () => {
  const features = [
    "Responsive Design",
    "Modern Hero Section",
    "About Me",
    "Skills Showcase",
    "Projects Gallery",
    "Resume Download",
    "Contact Form",
    "Smooth Animations",
  ];

  const technologies = [
    "React",
    "JavaScript",
    "Bootstrap",
    "HTML5",
    "CSS3",
    "React Router",
    "EmailJS",
    "AOS Animation",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#111827,#0f766e,#14b8a6)",
        padding: "60px 0",
      }}
    >
      <div className="container">

        {/* Hero Section */}

        <div
          className="text-center text-white shadow-lg p-5 mb-5"
          style={{
            borderRadius: "25px",
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(15px)",
          }}
        >
          <h1 className="display-3 fw-bold mb-4">
            🌐 Portfolio Website
          </h1>

          <p
            className="fs-5 mx-auto"
            style={{ maxWidth: "900px" }}
          >
            A modern, elegant and fully responsive Portfolio Website
            designed to showcase my projects, technical skills,
            experience, certifications and contact information with
            beautiful UI, animations and professional layouts.
          </p>

          <div className="mt-4">
            <button className="btn btn-warning btn-lg rounded-pill px-5 me-3">
              🌐 Live Demo
            </button>

            <button className="btn btn-outline-light btn-lg rounded-pill px-5">
              💻 GitHub
            </button>
          </div>
        </div>

        {/* Statistics */}

        <div className="row text-center mb-5">

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>20+</h1>
              <h5>Projects</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>15+</h1>
              <h5>Skills</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>5+</h1>
              <h5>Certificates</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>100%</h1>
              <h5>Responsive</h5>
            </div>
          </div>

        </div>

        <div className="row">

          {/* Overview */}

          <div className="col-lg-7">

            <div
              className="shadow-lg p-4"
              style={{
                borderRadius: "20px",
                background: "white",
              }}
            >
              <h2 className="fw-bold mb-4">
                💼 Project Overview
              </h2>

              <p className="text-muted fs-5">
                This Portfolio Website serves as my professional online
                presence where visitors can explore my background,
                technical skills, completed projects, certifications and
                contact information.
              </p>

              <p className="text-muted fs-5">
                It includes modern UI sections such as Home, About,
                Skills, Featured Projects, Resume and Contact with smooth
                navigation and responsive layouts for all screen sizes.
              </p>

              <p className="text-muted fs-5">
                Built using React and Bootstrap, the portfolio focuses on
                clean design, reusable components, optimized performance
                and an engaging user experience.
              </p>

            </div>

          </div>

          {/* Features */}

          <div className="col-lg-5">

            <div
              className="shadow-lg p-4"
              style={{
                borderRadius: "20px",
                background: "white",
              }}
            >
              <h3 className="fw-bold mb-4">
                ✨ Key Features
              </h3>

              {features.map((feature, index) => (
                <div
                  key={index}
                  className="d-flex align-items-center mb-3"
                >
                  <span
                    className="me-3"
                    style={{ fontSize: "22px" }}
                  >
                    🌟
                  </span>

                  <h6 className="mb-0">
                    {feature}
                  </h6>
                </div>
              ))}

            </div>

          </div>

        </div>

        {/* Technologies */}

        <div
          className="shadow-lg mt-5 p-5"
          style={{
            borderRadius: "20px",
            background: "white",
          }}
        >
          <h2 className="fw-bold text-center mb-5">
            🛠 Technologies Used
          </h2>

          <div className="d-flex flex-wrap justify-content-center gap-3">

            {technologies.map((tech, index) => (
              <span
                key={index}
                className="badge px-4 py-3"
                style={{
                  fontSize: "16px",
                  background: "#0f766e",
                  borderRadius: "50px",
                }}
              >
                {tech}
              </span>
            ))}

          </div>

        </div>

        {/* Highlights */}

        <div
          className="mt-5 text-white p-5 text-center shadow-lg"
          style={{
            borderRadius: "25px",
            background:
              "linear-gradient(135deg,#14b8a6,#0f766e)",
          }}
        >
          <h2 className="fw-bold mb-4">
            🚀 Project Highlights
          </h2>

          <div className="row">

            <div className="col-md-4">
              <h2>🎨</h2>
              <h5>Modern UI/UX</h5>
            </div>

            <div className="col-md-4">
              <h2>📱</h2>
              <h5>Fully Responsive</h5>
            </div>

            <div className="col-md-4">
              <h2>⚡</h2>
              <h5>Fast Performance</h5>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default PortfolioWebsite;