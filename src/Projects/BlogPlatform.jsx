import React from "react";

const BlogPlatform = () => {
  const features = [
    "User Authentication",
    "Create & Publish Blogs",
    "Edit & Delete Posts",
    "Categories & Tags",
    "Search Blogs",
    "Image Upload",
    "Admin Dashboard",
    "Responsive Design",
  ];

  const technologies = [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Bootstrap",
    "JWT",
    "REST API",
    "Cloudinary",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#14532d,#16a34a)",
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
            📝 Blog Platform
          </h1>

          <p
            className="fs-5 mx-auto"
            style={{ maxWidth: "900px" }}
          >
            A modern MERN Stack Blog Platform where users can create,
            manage, edit and publish blogs with secure authentication,
            responsive UI and an intuitive writing experience.
          </p>

          <div className="mt-4">
            <button className="btn btn-success btn-lg rounded-pill px-5 me-3">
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
              <h1>5K+</h1>
              <h5>Articles</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>1500+</h1>
              <h5>Authors</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>30+</h1>
              <h5>Categories</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>99%</h1>
              <h5>Performance</h5>
            </div>
          </div>

        </div>

        <div className="row">

          {/* Left */}

          <div className="col-lg-7">

            <div
              className="shadow-lg p-4"
              style={{
                borderRadius: "20px",
                background: "white",
              }}
            >
              <h2 className="fw-bold mb-4">
                📖 Project Overview
              </h2>

              <p className="text-muted fs-5">
                This Blog Platform enables users to securely register,
                write articles, upload images, edit blogs and publish
                engaging content through a beautiful responsive
                interface.
              </p>

              <p className="text-muted fs-5">
                The project includes secure JWT authentication,
                protected routes, REST APIs, category management,
                search functionality and image uploading using modern
                web technologies.
              </p>

              <p className="text-muted fs-5">
                Built using the MERN Stack, the application focuses on
                scalability, performance, clean architecture and an
                excellent user experience.
              </p>

            </div>

          </div>

          {/* Right */}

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

              {features.map((item, index) => (
                <div
                  key={index}
                  className="d-flex align-items-center mb-3"
                >
                  <span
                    className="me-3"
                    style={{ fontSize: "22px" }}
                  >
                    ✅
                  </span>

                  <h6 className="mb-0">{item}</h6>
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
                  background: "#16a34a",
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
              "linear-gradient(135deg,#22c55e,#15803d)",
          }}
        >
          <h2 className="fw-bold mb-4">
            🚀 Project Highlights
          </h2>

          <div className="row">

            <div className="col-md-4">
              <h3>🔐</h3>
              <h5>Secure Authentication</h5>
            </div>

            <div className="col-md-4">
              <h3>📝</h3>
              <h5>Content Management</h5>
            </div>

            <div className="col-md-4">
              <h3>⚡</h3>
              <h5>Fast Performance</h5>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default BlogPlatform;