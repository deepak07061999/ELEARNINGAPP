import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const HomeNavbar = () => {
  return (
    <nav className="home-navbar">
      <div className="container d-flex justify-content-between align-items-center">
        <Link to="/" className="home-brand">
          E-Stud 🎓
        </Link>

        <div className="home-nav-links">
          <Link to="/" className="home-nav-link">
            Home
          </Link>
          <Link to="/login" className="home-nav-link">
            Login
          </Link>
          <Link to="/register" className="home-nav-link home-nav-cta">
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default HomeNavbar;