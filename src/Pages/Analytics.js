import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; // kept because we use it

const Analytics = () => {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [totalLessonsCompleted, setTotalLessonsCompleted] = useState(0);

  useEffect(() => {
   const saved = JSON.parse(localStorage.getItem("enrolledCourseIds") || "[]");
    setEnrolledCourses(saved);

    const mockProgress = {
      1: 8,  // UI/UX Design
      2: 12, // React Full Stack
      3: 6,  // Java Spring Boot
    };

    let total = 0;
    saved.forEach((id) => {
      total += mockProgress[id] || 0;
    });
    setTotalLessonsCompleted(total);
  }, []);

  // analytics dummy data
  const streak = { current: 7 };
  const completedCourses = JSON.parse(localStorage.getItem("completedCourses")) || [];
  const activity = [
    { title: "Watched React Lesson 5", time: "Yesterday, 9:12 PM" },
    { title: "Completed UI/UX Quiz", time: "2 days ago, 7:45 PM" },
    { title: "Started Java Spring Boot", time: "3 days ago, 10:00 PM" },
  ];

  return (
    <div
      className="container-fluid"
      style={{
        background: "#0b0f14",
        minHeight: "100vh",
        padding: "40px 20px 60px 40px", // more space on right
        position: "relative",
        color: "#e2e8f0",
      }}
    >
      {/* 1. Background graphics */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at 10% 20%, rgba(147,51,234,0.08), transparent 30%), " +
            "radial-gradient(circle at 90% 80%, rgba(59,130,246,0.06), transparent 30%)",
          opacity: 0.6,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, transparent, rgba(0,0,0,0.15) 40%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <div
        className="page-section"
        style={{
          position: "relative",
          zIndex: 2,
          padding: "1.5rem 0.8rem 0 0.8rem",
          maxWidth: "1600px",
          margin: "0 auto",
        }}
      >
        {/* 2. Welcome */}
        <div
          className="mb-4"
          style={{
            borderRadius: "18px",
            padding: "1.6rem 2rem 1.4rem 2.2rem",
            background: "#1e293b",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          }}
        >
          <h2 className="fw-bold mb-1 text-white">
            Analytics Dashboard
          </h2>
          <p className="text-muted mb-0 small text-white-50">
            Track your progress, streak, and activity.
          </p>
        </div>

        {/* 3. Analytics row */}
        <div className="row g-4 mb-4">
          {/* Streak */}
          <div className="col-md-3">
            <div
              className="card border-0 shadow-sm"
              style={{
                background:
                  "linear-gradient(135deg, #6a11cb, #8b5cf6)",
                color: "#ffffff",
                borderRadius: "16px",
              }}
            >
              <div className="card-body p-3">
                <h6 className="mb-0 text-white-75">Learning Streak</h6>
                <p className="mb-0 fw-bold text-white" style={{ fontSize: "1.6rem" }}>
                  {streak.current} days
                </p>
              </div>
            </div>
          </div>

          {/* Lessons Completed */}
          <div className="col-md-3">
            <div
              className="card border-0 shadow-sm"
              style={{
                background: "#1e293b",
                borderRadius: "16px",
                color: "#ffffff",
              }}
            >
              <div className="card-body p-3">
                <h6 className="mb-0 text-white-75">Lessons</h6>
                <p className="mb-0 fw-bold text-white" style={{ fontSize: "1.6rem" }}>
                  {totalLessonsCompleted}
                </p>
              </div>
            </div>
          </div>

          {/* Courses Enrolled */}
          <div className="col-md-3">
            <div
              className="card border-0 shadow-sm"
              style={{
                background: "#1e293b",
                borderRadius: "16px",
                color: "#ffffff",
              }}
            >
              <div className="card-body p-3">
                <h6 className="mb-0 text-white-75">Courses</h6>
                <p className="mb-0 fw-bold text-white" style={{ fontSize: "1.6rem" }}>
                  {enrolledCourses.length}
                </p>
              </div>
            </div>
          </div>

          {/* Certificates */}
          <div className="col-md-3">
            <div
              className="card border-0 shadow-sm"
              style={{
                background: "#1e293b",
                borderRadius: "16px",
                color: "#ffffff",
              }}
            >
              <div className="card-body p-3">
                <h6 className="mb-0 text-white-75">Certificates</h6>
                <p className="mb-0 fw-bold text-white" style={{ fontSize: "1.6rem" }}>
                  {completedCourses.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Completion ring + Recent Activity split */}
        <div className="row g-4 mb-4">
          {/* Left: Completion ring */}
          <div className="col-md-7">
            <div
              className="card border-0 shadow-sm"
              style={{
                background: "#1e293b",
                borderRadius: "18px",
                color: "#ffffff",
              }}
            >
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3 text-white">
                  Overall Completion
                </h5>
                <div
                  style={{
                    position: "relative",
                    width: "120px",
                    height: "120px",
                    margin: "0 auto",
                  }}
                >
                  <svg
                    viewBox="0 0 100 100"
                    style={{
                      width: "100%",
                      height: "100%",
                    }}
                  >
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="#374151"
                      strokeWidth="10"
                      fill="none"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      stroke="url(#progressGradient)"
                      strokeWidth="10"
                      fill="none"
                      strokeDasharray="301.44"
                      strokeDashoffset="72.3456"
                      transform="rotate(-90 50 50)"
                    />
                    <defs>
                      <linearGradient
                        id="progressGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                    }}
                  >
                    <span
                      className="fw-bold text-white"
                      style={{ fontSize: "0.95rem" }}
                    >
                      76%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Recent Activity */}
          <div className="col-md-5">
            <div
              className="card border-0 shadow-sm"
              style={{
                background: "#426091",
                borderRadius: "18px",
                color: "#684242",
              }}
            >
              <div className="card-body p-4">
                <h5 className="fw-bold mb-3 text-white">
                  Recent Activity
                </h5>


                
       <ul className="list-group list-group-flush">
  {activity.map((item, i) => (
<li
  key={i}
  className="list-group-item border-0 px-2"
  style={{
    borderBottom: "1px solid #334155",
    background: "linear-gradient(to right, rgba(20, 30, 50, 0.08), rgba(40, 30, 60, 0.04))",
    padding: "10px 0",
  }}
>
      <div className="d-flex justify-content-between align-items-center">
        <span
          className="text-white fw-medium"
          style={{ fontSize: "0.9rem" }}
        >
          🚀 {item.title}
        </span>
        <small
          className="text-white-50"
          style={{
            fontSize: "0.85rem",
            opacity: 0.8,
          }}
        >
          {item.time}
        </small>
      </div>
    </li>
  ))}
</ul>

                {/* Back to Dashboard */}
                <div className="mt-3 text-center">
                  <Link
                    to="/dashboard"
                    className="btn btn-sm btn-outline-light"
                  >
                    ← Back to Dashboard
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;