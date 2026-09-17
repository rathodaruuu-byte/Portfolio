import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaJsSquare,
  FaBootstrap,
  FaHtml5,
  FaCss3Alt,
  FaGithub,
  FaGitAlt,
  FaLaptopCode,
  FaCode,
} from "react-icons/fa";

const About = () => {
  const skills = [
    { name: "React", icon: <FaReact />, color: "#61DBFB" },
    { name: "Node.js", icon: <FaNodeJs />, color: "#68A063" },
    { name: "MongoDB", icon: <FaDatabase />, color: "#4DB33D" },
    { name: "JavaScript", icon: <FaJsSquare />, color: "#f7df1e" },
    { name: "Bootstrap", icon: <FaBootstrap />, color: "#7952b3" },

    // Added Skills
    { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26" },
    { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
    { name: "Git", icon: <FaGitAlt />, color: "#F05032" },
    { name: "GitHub", icon: <FaGithub />, color: "#ffffff" },
  ];

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #DFD0B8, #F8EDE3)",
        color: "#000",
        padding: "90px 0",
        overflow: "hidden",
      }}
    >
      <div className="container">
        
        {/* HEADING */}
        <div className="text-center mb-5">
          <h1
            style={{
              fontWeight: "800",
              fontSize: "3rem",
            }}
          >
            About <span style={{ color: "#ff9800" }}>Me</span>
          </h1>

          <p
            style={{
              opacity: 0.7,
              maxWidth: "600px",
              margin: "auto",
            }}
          >
            Passionate Full Stack Developer creating modern web experiences with
            clean UI & powerful backend systems.
          </p>
        </div>

        <div className="row align-items-center g-5">

          {/* LEFT SIDE */}
          <div className="col-lg-6">

            <div
              style={{
                background: "rgba(255,255,255,0.4)",
                padding: "40px",
                borderRadius: "30px",
                backdropFilter: "blur(12px)",
                boxShadow: "0 10px 40px rgba(0,0,0,0.15)",
              }}
            >
              <h2
                style={{
                  fontWeight: "700",
                  marginBottom: "20px",
                }}
              >
                Hello! 👋
              </h2>

              <p
                style={{
                  opacity: 0.85,
                  lineHeight: "1.9",
                  fontSize: "16px",
                }}
              >
                I'm a passionate Full Stack Developer specializing in MERN stack
                development. I love building scalable, responsive, and visually
                attractive web applications.
              </p>

              <p
                style={{
                  opacity: 0.75,
                  lineHeight: "1.8",
                }}
              >
                My focus is creating smooth user experiences with clean code,
                modern design, and optimized performance.
              </p>

              {/* STATS */}
              <div className="row text-center mt-5">
                
                <div className="col-4">
                  <div className="stat-box">
                    <FaLaptopCode size={30} color="#ff9800" />
                    <h3>10+</h3>
                    <p>Projects</p>
                  </div>
                </div>

                <div className="col-4">
                  <div className="stat-box">
                    <FaCode size={30} color="#ff9800" />
                    <h3>2+</h3>
                    <p>Years</p>
                  </div>
                </div>

                <div className="col-4">
                  <div className="stat-box">
                    <FaGithub size={30} color="#ff9800" />
                    <h3>9+</h3>
                    <p>Skills</p>
                  </div>
                </div>

              </div>

              {/* BUTTONS */}
              <div className="mt-5 d-flex flex-wrap gap-3">
                <button className="custom-btn">
                  Download CV
                </button>

                <button className="custom-btn dark-btn">
                  Contact Me
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-6">

            <div className="skill-card">

              <h3
                style={{
                  fontWeight: "700",
                  marginBottom: "30px",
                }}
              >
                My Skills 🚀
              </h3>

              <div className="d-flex flex-wrap gap-3">

                {skills.map((skill, index) => (
                  <div
                    className="skill-item"
                    key={index}
                    style={{
                      border: `1px solid ${skill.color}`,
                      color: skill.color,
                    }}
                  >
                    <span className="icon">{skill.icon}</span>
                    {skill.name}
                  </div>
                ))}

              </div>

              {/* EXTRA BOX */}
              <div className="mt-5">

                <h5 style={{ fontWeight: "700" }}>
                  Why Work With Me?
                </h5>

                <p
                  style={{
                    opacity: 0.75,
                    lineHeight: "1.8",
                  }}
                >
                  I build responsive, scalable, and user-friendly applications
                  with modern technologies and attention to detail.
                </p>

              </div>

            </div>

          </div>

        </div>
      </div>

      {/* CSS */}
      <style>
        {`
          .stat-box{
            padding:20px 10px;
            border-radius:20px;
            background:#fff;
            box-shadow:0 5px 20px rgba(0,0,0,0.08);
            transition:0.3s;
          }

          .stat-box:hover{
            transform:translateY(-8px);
          }

          .stat-box h3{
            margin-top:10px;
            font-weight:700;
          }

          .stat-box p{
            opacity:0.7;
            margin:0;
          }

          .custom-btn{
            border:none;
            padding:12px 28px;
            border-radius:40px;
            background:#ff9800;
            color:#fff;
            font-weight:600;
            transition:0.3s;
          }

          .custom-btn:hover{
            transform:translateY(-3px);
            background:#000;
          }

          .dark-btn{
            background:#000;
          }

          .dark-btn:hover{
            background:#ff9800;
          }

          .skill-card{
            background:#0f172a;
            padding:40px;
            border-radius:30px;
            color:#fff;
            box-shadow:0 10px 40px rgba(0,0,0,0.2);
          }

          .skill-item{
            display:flex;
            align-items:center;
            gap:10px;
            padding:12px 20px;
            border-radius:40px;
            background:rgba(255,255,255,0.05);
            cursor:pointer;
            transition:0.4s;
            font-weight:600;
          }

          .skill-item:hover{
            transform:scale(1.08);
            background:#fff;
            color:#000 !important;
          }

          .icon{
            font-size:22px;
          }

          @media(max-width:768px){

            .skill-card{
              padding:25px;
            }

            .stat-box{
              margin-bottom:15px;
            }

            .custom-btn{
              width:100%;
            }
          }
        `}
      </style>
    </section>
  );
};

export default About;