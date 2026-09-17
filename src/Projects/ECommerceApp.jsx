import React from "react";

const ECommerceApp = () => {
  const features = [
    "User Authentication",
    "Product Search & Filter",
    "Shopping Cart",
    "Wishlist",
    "Online Payments",
    "Order Tracking",
    "Customer Reviews",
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
    "Stripe",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e3a8a,#3b82f6)",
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
            🛒 E-Commerce Application
          </h1>

          <p
            className="fs-5 mx-auto"
            style={{ maxWidth: "900px" }}
          >
            A complete MERN Stack E-Commerce platform where users can browse
            products, manage shopping carts, make secure online payments,
            track orders, and enjoy a fast, responsive, and user-friendly
            shopping experience.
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
              <h1>5K+</h1>
              <h5>Products</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>10K+</h1>
              <h5>Customers</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>2500+</h1>
              <h5>Orders</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>99%</h1>
              <h5>Customer Satisfaction</h5>
            </div>
          </div>

        </div>

        <div className="row">

          {/* Project Overview */}

          <div className="col-lg-7">

            <div
              className="shadow-lg p-4"
              style={{
                borderRadius: "20px",
                background: "white",
              }}
            >
              <h2 className="fw-bold mb-4">
                🛍 Project Overview
              </h2>

              <p className="text-muted fs-5">
                This E-Commerce application provides a complete online shopping
                experience where users can browse products, search by category,
                manage carts, place orders, and complete secure payments.
              </p>

              <p className="text-muted fs-5">
                Customers can create accounts, save favorite products, read
                reviews, apply discount coupons, and monitor order status from
                a personalized dashboard.
              </p>

              <p className="text-muted fs-5">
                The project is developed using the MERN Stack with REST APIs,
                JWT authentication, MongoDB database, and responsive Bootstrap
                UI for an enterprise-level shopping experience.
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
                    🛒
                  </span>

                  <h6 className="mb-0">{feature}</h6>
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
            background: "linear-gradient(135deg,#3b82f6,#1d4ed8)",
          }}
        >
          <h2 className="fw-bold mb-4">
            🚀 Project Highlights
          </h2>

          <div className="row">

            <div className="col-md-4">
              <h2>🛒</h2>
              <h5>Smart Shopping</h5>
            </div>

            <div className="col-md-4">
              <h2>💳</h2>
              <h5>Secure Payments</h5>
            </div>

            <div className="col-md-4">
              <h2>🚚</h2>
              <h5>Fast Delivery</h5>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ECommerceApp;