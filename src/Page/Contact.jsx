import React, { useState } from "react";
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      alert("Message Sent 🚀");
      setForm({ name: "", email: "", message: "" });
      setLoading(false);
    }, 1500);
  };

  return (
    <section
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #DFD0B8, #F8EDE3)",
        padding: "80px 0",
      }}
    >
      <div className="container">
        <div className="row align-items-center g-5">

          {/* LEFT INFO */}
          <div className="col-md-5">

            <h2 style={{ fontWeight: "800" }}>
              Let's <span style={{ color: "#ff9800" }}>Connect</span>
            </h2>

            <p style={{ opacity: 0.7 }}>
              I'm always open to discussing new projects, ideas or opportunities.
            </p>

            <div className="mt-4">

              <p>
                <FaEnvelope /> your@email.com
              </p>

              <p>
                <FaMapMarkerAlt /> India
              </p>

            </div>

            {/* SOCIAL */}
            <div className="d-flex gap-3 mt-4">
              <FaGithub size={25} style={{ cursor: "pointer" }} />
              <FaLinkedin size={25} style={{ cursor: "pointer" }} />
            </div>

          </div>

          {/* RIGHT FORM */}
          <div className="col-md-7">
            <div
              style={{
                background: "rgba(255,255,255,0.6)",
                backdropFilter: "blur(15px)",
                borderRadius: "20px",
                padding: "30px",
                boxShadow: "0 10px 40px rgba(0, 0, 0, 0.2)",
              }}
            >
              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Your Email"
                    required
                  />
                </div>

                <div className="mb-3">
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    className="form-control"
                    rows="4"
                    placeholder="Your Message"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn w-100"
                  disabled={loading}
                  style={{
                    background: "linear-gradient(45deg, #ffc107, #ff9800)",
                    border: "none",
                    color: "#000",
                    fontWeight: "600",
                    borderRadius: "25px",
                    padding: "10px",
                  }}
                >
                  {loading ? "Sending..." : "Send Message 🚀"}
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;