import React from "react";

const FoodDeliveryApp = () => {
  const features = [
    "User Registration & Login",
    "Restaurant Listing",
    "Food Search & Filters",
    "Shopping Cart",
    "Wishlist",
    "Online Payment",
    "Order Tracking",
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
        background:
          "linear-gradient(135deg,#7c2d12,#ea580c,#f97316)",
        padding: "60px 0",
      }}
    >
      <div className="container">

        {/* Hero */}
        <div
          className="text-center text-white shadow-lg p-5 mb-5"
          style={{
            borderRadius: "25px",
            background: "rgba(255,255,255,0.08)",
            backdropFilter: "blur(15px)",
          }}
        >
          <h1 className="display-3 fw-bold mb-4">
            🍔 Food Delivery App
          </h1>

          <p
            className="fs-5 mx-auto"
            style={{ maxWidth: "900px" }}
          >
            A modern MERN Stack Food Delivery platform where users can
            browse restaurants, order delicious meals, make secure online
            payments, and track deliveries in real time with a fast,
            responsive, and user-friendly experience.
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
              <h1>500+</h1>
              <h5>Restaurants</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>25K+</h1>
              <h5>Orders</h5>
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
              <h1>99%</h1>
              <h5>Delivery Success</h5>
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
                🍽 Project Overview
              </h2>

              <p className="text-muted fs-5">
                This Food Delivery App allows users to discover restaurants,
                explore menus, customize meals, place online orders, and
                enjoy real-time order tracking through a modern interface.
              </p>

              <p className="text-muted fs-5">
                Customers can create accounts, manage addresses, apply
                discount coupons, save favorite restaurants, and complete
                secure online payments.
              </p>

              <p className="text-muted fs-5">
                Restaurant owners can manage menus, monitor incoming
                orders, update food availability, and analyze sales through
                an intuitive admin dashboard.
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
                    🍕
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
                  background: "#ea580c",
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
              "linear-gradient(135deg,#f97316,#ea580c)",
          }}
        >
          <h2 className="fw-bold mb-4">
            🚀 Project Highlights
          </h2>

          <div className="row">
            <div className="col-md-4">
              <h2>🍔</h2>
              <h5>Smart Ordering</h5>
            </div>

            <div className="col-md-4">
              <h2>💳</h2>
              <h5>Secure Payments</h5>
            </div>

            <div className="col-md-4">
              <h2>🚴</h2>
              <h5>Live Delivery Tracking</h5>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default FoodDeliveryApp;