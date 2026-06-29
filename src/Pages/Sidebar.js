// src/Pages/Sidebar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`;

  return (
    <div className="sidebar-wrapper">
      {/* TOP GOALS 1 – Today's Goal */}
      <div className="sidebar-menu-header py-2">
        <span className="soft-card goal-card"
       >
          <span className="goal-mini-badge"
           style={{ marginTop: "1px" }}>🎯 Today's Goal</span>
          <div className="goal-row">
            <div className="goal-icon">📚</div>
            <small>
              Complete 2 lessons and unlock your certificate.
            </small>
          </div>
        </span>
      </div>

      {/* TOP GOALS 2 – Mini goals */}
      <div className="sidebar-top-goals">
        <div className="mini-goal"
        style={{ marginTop: "-50px" }}>📅 1 of 3 day streak active</div>
        <div className="mini-progress">📊 65% weekly progress  🔥</div>
      </div>

      {/* NAVIGATION – centered, but slightly up */}
      <nav
        className="flex-grow-1 d-flex flex-column justify-content-center"
        style={{ marginTop: "-100px" }}
      >
        <NavLink to="/dashboard" className={linkClass}>
          📊 Dashboard
        </NavLink>
        <NavLink to="/courses" className={linkClass}>
          📚 Courses
        </NavLink>
        <NavLink to="/my-courses" className={linkClass}>
          🚀 My Courses
        </NavLink>
        <NavLink to="/analytics" className={linkClass}>
          📈 Analytics
        </NavLink>
        <NavLink to="/settings" className={linkClass}>
          ⚙️ Settings
        </NavLink>
      </nav>

      {/* EXTRA GOALS / QUOTES AFTER BUTTONS */}
      {/* <div className="sidebar-extra-goals p-2 border-top">
        <div className="sidebar-top-goals">
          <div className="mini-goal">
            🔥 2 more lessons to unlock next level
          </div>
          <div className="mini-progress">
            📊 80% road to next certificate
          </div>
        </div>
      </div> */}

      {/* FOOTER QUOTE AT BOTTOM */}
      <div className="sidebar-footer text-center text-muted small" style={{ marginbottom: "100px" }}>
        ✨ “Small steps today, 
        <br />
        <strong className="text-white">Big Success Tomorrow. 🌟</strong>”
      </div>
    </div>
  );
};

export default Sidebar;