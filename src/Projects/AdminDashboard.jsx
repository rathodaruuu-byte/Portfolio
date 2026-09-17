import React from "react";

const AdminDashboard = () => {
  const features = [
    "Secure Admin Login",
    "Analytics Dashboard",
    "User Management",
    "Product Management",
    "Order Tracking",
    "Sales Reports",
    "Charts & Graphs",
    "Role Based Access",
  ];

  const technologies = [
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Bootstrap",
    "JWT",
    "REST API",
    "Chart.js",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#2563eb)",
        padding: "60px 0",
      }}
    >
      <div className="container">

        {/* Hero */}
        <div
          className="text-center text-white p-5 mb-5 shadow-lg"
          style={{
            borderRadius: "25px",
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(15px)",
          }}
        >
          <h1 className="display-3 fw-bold mb-4">
            📊 Admin Dashboard
          </h1>

          <p className="fs-5 mx-auto" style={{ maxWidth: "900px" }}>
            A professional Admin Dashboard built using the MERN Stack to
            efficiently manage users, products, orders, analytics and business
            operations through an elegant, responsive and secure interface.
          </p>

          <div className="mt-4">
            <button className="btn btn-warning btn-lg rounded-pill px-5 me-3">
              🚀 Live Demo
            </button>

            <button className="btn btn-outline-light btn-lg rounded-pill px-5">
              💻 GitHub
            </button>
          </div>
        </div>

        {/* Statistics */}

        <div className="row text-center mb-5">

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow h-100 p-4 rounded-4">
              <h1>25K+</h1>
              <h5>Users</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow h-100 p-4 rounded-4">
              <h1>1500+</h1>
              <h5>Orders</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow h-100 p-4 rounded-4">
              <h1>350+</h1>
              <h5>Products</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow h-100 p-4 rounded-4">
              <h1>99%</h1>
              <h5>Performance</h5>
            </div>
          </div>

        </div>

        <div className="row">

          {/* Left */}

          <div className="col-lg-7">

            <div
              className="p-4 shadow-lg"
              style={{
                borderRadius: "20px",
                background: "white",
              }}
            >
              <h2 className="fw-bold mb-4">
                🚀 Project Overview
              </h2>

              <p className="text-muted fs-5">
                The Admin Dashboard is a modern business management application
                developed using the MERN Stack. It enables administrators to
                manage users, products, orders, categories, reports and overall
                business activities from one centralized dashboard.
              </p>

              <p className="text-muted fs-5">
                Interactive charts, tables, authentication, role-based access,
                analytics, reporting and responsive UI make this application
                suitable for enterprise-level management systems.
              </p>

              <p className="text-muted fs-5">
                The project focuses on clean architecture, reusable components,
                REST APIs, secure authentication and an intuitive user
                experience.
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
                    style={{
                      fontSize: "22px",
                    }}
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
                  background: "#2563eb",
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
              "linear-gradient(135deg,#2563eb,#0ea5e9)",
          }}
        >
          <h2 className="fw-bold mb-4">
            ⭐ Project Highlights
          </h2>

          <div className="row">

            <div className="col-md-4">
              <h4>🔐</h4>
              <h5>Secure Authentication</h5>
            </div>

            <div className="col-md-4">
              <h4>📈</h4>
              <h5>Live Analytics</h5>
            </div>

            <div className="col-md-4">
              <h4>⚡</h4>
              <h5>High Performance</h5>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;