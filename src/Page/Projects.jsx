import React from "react";
import { useNavigate } from "react-router-dom";



const Projects = () => {
  const navigate = useNavigate();
    const projects = [
  {
    title: "E-Commerce App",
    desc: "Full MERN stack app with authentication, cart & payments.",
    image: "/commerce.jpg",
    tech: ["React", "Node", "MongoDB"],
    route: "/ecommerce",
  },
  {
    title: "Portfolio Website",
    desc: "Modern responsive portfolio with React & Bootstrap.",
    image: "/pothfolio.png",
    tech: ["React", "Bootstrap"],
    route: "/portfolio",
  },
  {
    title: "Blog Platform",
    desc: "CRUD blog system with admin panel.",
    image: "/Blog.png",
    tech: ["MERN"],
    route: "/blog",
  },
  {
    title: "Food Delivery App",
    desc: "Online food ordering app with live tracking and cart system.",
    image: "/food.jpg",
    tech: ["React", "Firebase", "Bootstrap"],
    route: "/food-delivery",
  },
  {
    title: "Chat Application",
    desc: "Realtime chat app using Socket.io and MERN stack.",
    image: "/chat.jpg",
    tech: ["React", "Node"],
    route: "/chat-app",
  },
  {
    title: "Admin Dashboard",
    desc: "Modern analytics dashboard with charts and tables.",
    image: "/dashboard.jpg",
    tech: ["React", "Bootstrap"],
    route: "/admin-dashboard",
  },
];

  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(135deg, #DFD0B8, #F8EDE3)",
        minHeight: "100vh",
      }}
    >
      <div className="container">

        {/* HEADING */}
        <div className="text-center mb-5">
          <h1 className="fw-bold display-4">
            My <span className="text-warning">Projects</span>
          </h1>

          <p className="text-muted w-75 mx-auto">
            Here are some of my latest and featured works built using modern
            technologies.
          </p>
        </div>

        {/* PROJECT CARDS */}
        <div className="row g-4">

          {projects.map((project, index) => (
            <div className="col-lg-4 col-md-6" key={index}>

              <div
                className="card border-0 shadow-lg h-100 overflow-hidden"
                style={{
                  borderRadius: "20px",
                  transition: "0.4s",
                }}
              >

                {/* IMAGE */}
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="card-img-top"
                    style={{
                      height: "230px",
                      objectFit: "cover",
                      transition: "0.5s",
                    }}
                  />
                </div>

                {/* BODY */}
                <div className="card-body p-4">

                  <h4 className="fw-bold mb-3">
                    {project.title}
                  </h4>

                  <p className="text-muted">
                    {project.desc}
                  </p>

                  {/* TECH TAGS */}
                  <div className="d-flex flex-wrap gap-2 mt-3">

                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="badge rounded-pill text-dark px-3 py-2"
                        style={{
                          background: "#f1f1f1",
                          fontSize: "12px",
                        }}
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                  {/* BUTTON */}
               <button
  className="btn btn-warning rounded-pill mt-4 px-4 fw-semibold"
  onClick={() => navigate(project.route)}
>
  View Project
</button>

                </div>

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* HOVER EFFECT */}
      <style>
        {`
          .card:hover{
            transform: translateY(-10px);
          }

          .card:hover img{
            transform: scale(1.08);
          }
        `}
      </style>
    </section>
  );
};

export default Projects;