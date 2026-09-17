import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

const Home = () => {

  const navigate = useNavigate();

  return (
    <section
      className="d-flex align-items-center position-relative"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #DFD0B8, #F8EDE3)",
        color: "#000",
        overflow: "hidden",
      }}
    >
      {/* BACKGROUND BLUR CIRCLES */}
      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "#ffc107",
          borderRadius: "50%",
          filter: "blur(120px)",
          top: "-50px",
          left: "-50px",
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "#ff9800",
          borderRadius: "50%",
          filter: "blur(120px)",
          bottom: "-50px",
          right: "-50px",
        }}
      ></div>

      <div className="container position-relative">
        <div className="row align-items-center">

          {/* LEFT */}
          <div className="col-md-6 text-center text-md-start">

            <h1 style={{ fontSize: "3.2rem", fontWeight: "800" }}>
              Hi, I'm <span style={{ color: "#222831" }}>kunj</span> 👋
            </h1>

            <h4 className="mt-3" style={{ opacity: 0.9 }}>
              Full Stack Developer 🚀
            </h4>

            <p
              className="mt-3"
              style={{
                opacity: 0.8,
                maxWidth: "500px",
              }}
            >
              I build modern, scalable web applications using the MERN stack.
              I love crafting beautiful UI and delivering smooth user
              experiences.
            </p>

            {/* BUTTONS */}
            <div className="mt-4 d-flex flex-wrap gap-3 justify-content-center justify-content-md-start">
              
              {/* HIRE ME */}
           <button
  className="btn"
  style={{
    background: "linear-gradient(45deg, #ffc107, #ff9800)",
    border: "none",
    color: "#000",
    padding: "10px 25px",
    borderRadius: "30px",
    fontWeight: "600",
    boxShadow: "0 4px 15px rgba(255,193,7,0.4)",
  }}
  onClick={() => {
    document
      .getElementById("contact")
      .scrollIntoView({ behavior: "smooth" });
  }}
>
  Hire Me
</button>

              {/* VIEW PROJECTS */}
             <button
  className="btn btn-dark"
  style={{
    padding: "10px 25px",
    borderRadius: "30px",
  }}
  onClick={() => {
    document
      .getElementById("projects")
      .scrollIntoView({ behavior: "smooth" });
  }}
>
  View Projects
</button>
            </div>

            {/* SOCIAL ICONS */}
            <div className="mt-4 d-flex gap-3 justify-content-center justify-content-md-start">
              
              <a href="https://github.com" target="_blank" rel="noreferrer">
                <FaGithub
                  size={25}
                  style={{
                    cursor: "pointer",
                    color: "#000",
                  }}
                />
              </a>

              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <FaLinkedin
                  size={25}
                  style={{
                    cursor: "pointer",
                    color: "#000",
                  }}
                />
              </a>

              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FaInstagram
                  size={25}
                  style={{
                    cursor: "pointer",
                    color: "#000",
                  }}
                />
              </a>

            </div>

            {/* STATS */}
            <div className="mt-5 d-flex gap-4 justify-content-center justify-content-md-start flex-wrap">
              
              <div>
                <h4>10+</h4>
                <small>Projects</small>
              </div>

              <div>
                <h4>2+</h4>
                <small>Years Learning</small>
              </div>

              <div>
                <h4>100%</h4>
                <small>Passion</small>
              </div>

            </div>
          </div>

          {/* RIGHT */}
          <div className="col-md-6 text-center mt-5 mt-md-0">

            <div
              style={{
                position: "relative",
                display: "inline-block",
              }}
            >
              {/* IMAGE */}
              <img
                src="/person2.png"
                alt="developer"
                style={{
                  width: "350px",
                  maxWidth: "100%",
                  borderRadius: "20px",
                  boxShadow:
                    "0 10px 30px rgba(0,0,0,0.3)",
                  animation:
                    "float 3s ease-in-out infinite",
                }}
              />

             
            </div>
          </div>

        </div>
      </div>

      {/* FLOAT ANIMATION */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </section>
  );
};

export default Home;