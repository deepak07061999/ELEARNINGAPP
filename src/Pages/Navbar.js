// src/Pages/Navbar.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = ({ searchTerm, setSearchTerm, setIsLoggedIn }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    const confirmed = window.confirm("Are you sure you want to log out?");
    if (confirmed) {
      localStorage.removeItem("token");
      localStorage.removeItem("enrolledCourses");
      setIsLoggedIn(false);
      navigate("/login", { replace: true });
    }
  };

  return (
    <nav className="navbar">
      <div
        className="container-fluid d-flex align-items-center justify-content-between"
        style={{ height: "50px" }}
      >
        {/* LEFT – LOGO + BRAND (logo slightly right) */}
        <div
          className="d-flex align-items-center gap-2"
          style={{ marginLeft: "100px" }}   // 👈 keeps your current
        >
          {/* ENHANCED PINK BOOK LOGO */}
          <div className="navbar-logo">📚</div>

          <span className="navbar-brand text-white fw-bold">
            <b>E‑Stud</b>
          </span>
        </div>

        {/* MIDDLE – SEARCH BAR + COURSES (closer to logo) */}
        <div
          className="d-flex align-items-center gap-2 flex-grow-1"
          style={{ maxWidth: "400px", marginLeft: "-500px" }}  // 👈 keeps your current
        >
          {/* ENGAGING, MODERN SEARCH BAR */}
          <div className="input-group flex-grow-1">
            <span
              className="input-group-text bg-transparent border-end-0 text-muted"
              style={{
                background: "rgba(255,255,255,0.04)",
                borderRadius: "8px 0 0 8px",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              🔍
            </span>
           <input
  type="text"
  className="form-control border-start-0"
  placeholder="Search courses..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  style={{
    padding: "0.375rem 0.75rem",
    borderRadius: "0 8px 8px 0",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.12)",
    boxShadow: "inset 0 2px 6px rgba(0,0,0,0.1)",
    fontWeight: "500",
    color: "#ffffff",
  }}
/>
          </div>

          <button
            className="btn btn-outline-light btn-sm"
            style={{
              borderRadius: "8px",
              fontSize: "0.85rem",
            }}
          >
            Courses
          </button>
        </div>

        {/* RIGHT – UPGRADE + LOGOUT */}
        <div
          className="d-flex align-items-center gap-4"   // 👈 gap smaller (Upgrade closer to Logout)
          style={{ marginRight: "40px" }}              // 👈 both buttons nudged left from right edge
        >
          {/* SMALL BLUE UPGRADE BUTTON */}
          <button
            className="btn btn-primary btn-sm"
            style={{
              background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
              border: "none",
              borderRadius: "8px",
              fontSize: "0.75rem",
              fontWeight: "500",
              padding: "0.375rem 0.875rem",
              boxShadow: "0 2px 6px rgba(59, 130, 246, 0.3)",
            }}
          >
            🚀 Upgrade
          </button>

          {/* UPGRADED LOGOUT BUTTON (with ⚙️) */}
          <button
            className="btn btn-outline-light btn-sm"
            style={{
              color: "#fbbf24",
              borderColor: "#fbbf24",
              borderRadius: "8px",
              fontSize: "0.85rem",
              fontWeight: "600",
              padding: "0.275rem 0.875rem",
              boxShadow: "0 2px 6px rgba(251,191,36,0.25)",
            }}
            onClick={handleLogout}
          >
            ⚙️ Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;