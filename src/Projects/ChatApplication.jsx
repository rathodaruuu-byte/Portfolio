import React from "react";

const ChatApplication = () => {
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

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#1e1b4b,#4c1d95,#7c3aed)",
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
            💬 Chat Application
          </h1>

          <p className="fs-5 mx-auto" style={{ maxWidth: "900px" }}>
            A real-time messaging application built using the MERN Stack and
            Socket.io. Users can communicate instantly, manage conversations,
            share messages securely, and enjoy a fast, responsive chatting
            experience across all devices.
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
              <h1>20K+</h1>
              <h5>Messages</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>5K+</h1>
              <h5>Users</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>500+</h1>
              <h5>Groups</h5>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card border-0 shadow p-4 rounded-4">
              <h1>99%</h1>
              <h5>Uptime</h5>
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
                This Chat Application enables users to communicate instantly
                using WebSocket technology powered by Socket.io. It provides a
                secure and responsive messaging experience with real-time
                updates.
              </p>

              <p className="text-muted fs-5">
                Users can create accounts, manage profiles, send private
                messages, join group chats, receive notifications, and access
                previous conversations. Authentication is handled securely using
                JWT.
              </p>

              <p className="text-muted fs-5">
                The backend is built with Node.js, Express.js, and MongoDB,
                ensuring scalable performance and reliable message storage.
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

              {features.map((feature, index) => (
                <div
                  key={index}
                  className="d-flex align-items-center mb-3"
                >
                  <span
                    className="me-3"
                    style={{ fontSize: "22px" }}
                  >
                    💬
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
                  background: "#7c3aed",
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
              "linear-gradient(135deg,#7c3aed,#9333ea)",
          }}
        >
          <h2 className="fw-bold mb-4">
            🚀 Project Highlights
          </h2>

          <div className="row">

            <div className="col-md-4">
              <h2>⚡</h2>
              <h5>Real-Time Messaging</h5>
            </div>

            <div className="col-md-4">
              <h2>🔒</h2>
              <h5>Secure Authentication</h5>
            </div>

            <div className="col-md-4">
              <h2>📱</h2>
              <h5>Responsive Design</h5>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ChatApplication;