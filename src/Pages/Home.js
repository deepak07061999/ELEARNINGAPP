import React from "react";
import { Link } from "react-router-dom";
import HomeNavbar from "./HomeNavbar";
import "./Home.css";

const Home = () => {
  const features = [
    {
      title: "Smart Courses",
      desc: "Browse structured courses built for practical learning and career growth.",
      icon: "📚",
    },
    {
      title: "Track Progress",
      desc: "See your learning journey clearly with interactive progress and analytics.",
      icon: "📈",
    },
    {
      title: "Seamless Access",
      desc: "Login, enroll, and continue learning with a smooth user experience.",
      icon: "⚡",
    },
  ];

  return (
    <div className="home-page">
      <div className="home-glow home-glow-1" />
      <div className="home-glow home-glow-2" />

      <HomeNavbar />

      <div className="container py-5 position-relative" style={{ zIndex: 2 }}>
        <div className="row align-items-center min-vh-100 py-5">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="home-badge mb-3">
              Innovative Learning Platform
            </div>

            <h1 className="home-title mb-3">
              Learn with a modern
              <span> e-learning experience</span>
            </h1>

            <p className="home-subtitle mb-4">
              A premium LMS interface designed for students who want a clean,
              focused, and visually rich way to explore courses, track progress,
              and continue learning.
            </p>

            <div className="d-flex flex-wrap gap-3 mb-4">
              <Link to="/login" className="home-btn-primary">
                Login
              </Link>
              <Link to="/register" className="home-btn-secondary">
                Create Account
              </Link>
            </div>

            <div className="home-mini-stats">
              <div>
                <strong>20+</strong>
                <span>Courses</span>
              </div>
              <div>
                <strong>Live</strong>
                <span>Search</span>
              </div>
              <div>
                <strong>Fast</strong>
                <span>Responsive</span>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="home-preview-card">
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <div className="home-preview-label">Student Dashboard</div>
                  <h3 className="mb-0">Track your learning in one place</h3>
                </div>
                <div className="home-preview-icon">📖</div>
              </div>

              <div className="row g-3">
                {features.map((item, index) => (
                  <div className="col-12" key={index}>
                    <div className="home-feature-card">
                      <div className="home-feature-icon">{item.icon}</div>
                      <div>
                        <h5 className="mb-1">{item.title}</h5>
                        <p className="mb-0">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="home-progress-card mt-4">
                <div className="d-flex justify-content-between mb-2">
                  <span>React Development</span>
                  <span>84%</span>
                </div>
                <div className="progress home-progress">
                  <div
                    className="progress-bar"
                    style={{ width: "84%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;