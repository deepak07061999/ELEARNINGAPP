import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import coursesData from "../Data/Courses.json";
import { Chart } from "react-google-charts";

const Dashboard = () => {
  const [enrolledCourseIds, setEnrolledCourseIds] = useState([]);
  const [totalLessonsCompleted, setTotalLessonsCompleted] = useState(0);
  const [certificateCount, setCertificateCount] = useState(0);
  const [progressList, setProgressList] = useState([]);

  const loadEnrolled = () => {
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem("enrolledCourseIds") || "[]");
    } catch (error) {
      console.error("Invalid enrolledCourseIds:", error);
      saved = [];
    }

    const mockProgress = { 1: 8, 2: 12, 3: 6 };
    let total = 0;
    const safeCourses = Array.isArray(coursesData) ? coursesData : [];

    const list = safeCourses
      .filter((course) => saved.map(String).includes(String(course.id)))
      .map((course) => {
        const completed = mockProgress[course.id] || 0;
        total += completed;
        return {
          id: course.id,
          title: course.title || "Untitled Course",
          completed,
          total: course.lessons || 1,
        };
      });

    setEnrolledCourseIds(saved);
    setTotalLessonsCompleted(total);
    setCertificateCount(list.length);
    setProgressList(list);
  };

  useEffect(() => {
    loadEnrolled();
  }, []);

  useEffect(() => {
    const handleStorage = () => loadEnrolled();
    window.addEventListener("storage", handleStorage);
    const interval = setInterval(loadEnrolled, 1500);
    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  const pieData = [
    ["Category", "Count"],
    ["Enrolled", enrolledCourseIds.length],
    ["Lessons Done", totalLessonsCompleted],
    ["Certificates", certificateCount],
  ];

  const pieOptions = {
    pieHole: 0.72,
    backgroundColor: "transparent",
    legend: {
      position: "bottom",
      textStyle: { color: "#ddd6fe", fontSize: 12 },
    },
    colors: ["#a855f7", "#8b5cf6", "#c084fc"],
    pieSliceText: "percentage",
    pieStartAngle: 90,
    chartArea: { width: "88%", height: "78%" },
    tooltip: { textStyle: { color: "#0f172a" } },
  };

  const totalBase = enrolledCourseIds.length + totalLessonsCompleted + certificateCount;
  const progressPercent =
    totalBase > 0 ? Math.min(100, Math.round((totalLessonsCompleted / totalBase) * 100)) : 0;

  return (
    <div className="dashboard-page">
      <div className="dashboard-glow glow-1" />
      <div className="dashboard-glow glow-2" />

      <div className="col-lg-9 col-xl-10 p-4 dashboard-main">
        <div className="hero-glass mb-4">
          <div className="hero-left">
            <h2 className="fw-bold text-white mb-2">Welcome back 👋</h2>
            <p className="text-white-50 mb-0">
              Continue your learning journey with a rich, glowing dashboard.
            </p>
          </div>

          <div className="hero-right">
            <div className="status-chip">
              <div className="small text-white-50">Dashboard Status</div>
              <div className="fw-bold text-white">{progressPercent}% active</div>
            </div>
          </div>
        </div>

        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="glass-card stat-violet">
              <div className="small text-white-50">Enrolled Courses</div>
              <h2 className="mb-1">{enrolledCourseIds.length}</h2>
              <div className="small">Your active learning list</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="glass-card stat-indigo">
              <div className="small text-white-50">Lessons Completed</div>
              <h2 className="mb-1">{totalLessonsCompleted}</h2>
              <div className="small">Progress you have made</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="glass-card stat-rose">
              <div className="small text-white-50">Certificates</div>
              <h2 className="mb-1">{certificateCount}</h2>
              <div className="small">Courses ready to certify</div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            <div className="glass-panel chart-panel">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h5 className="fw-bold text-white mb-1">📊 Learning Statistics</h5>
                  <p className="text-white-50 mb-0 small">Dark violet analytics with active glow</p>
                </div>
                <span className="badge rounded-pill px-3 py-2 chart-badge">Live Analytics</span>
              </div>

              {enrolledCourseIds.length > 0 ? (
                <div className="chart-wrap">
                  <Chart
                    chartType="PieChart"
                    width="100%"
                    height="330px"
                    data={pieData}
                    options={pieOptions}
                  />
                  <div className="donut-center">
                    <div className="fw-bold text-white" style={{ fontSize: "2.4rem", lineHeight: 1 }}>
                      {enrolledCourseIds.length}
                    </div>
                    <div className="text-white-50 small">Active Courses</div>
                  </div>
                </div>
              ) : (
                <div className="text-white-50">Enroll in courses to see the donut chart here.</div>
              )}

              <div className="row g-3 mt-2">
                <div className="col-4">
                  <div className="mini-stat">
                    <div className="text-white-50 small">Enrolled</div>
                    <div className="fw-bold text-white">{enrolledCourseIds.length}</div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="mini-stat">
                    <div className="text-white-50 small">Lessons</div>
                    <div className="fw-bold text-white">{totalLessonsCompleted}</div>
                  </div>
                </div>
                <div className="col-4">
                  <div className="mini-stat">
                    <div className="text-white-50 small">Certificates</div>
                    <div className="fw-bold text-white">{certificateCount}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="glass-panel h-100">
              <h5 className="fw-bold text-white mb-4">✨ Learning Journey</h5>

              <div className="mb-4">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-white-50">Overall Progress</span>
                  <span className="text-white fw-semibold">{progressPercent}%</span>
                </div>
                <div className="progress glow-progress">
                  <div className="progress-bar glow-bar" style={{ width: `${progressPercent}%` }} />
                </div>
              </div>

              <div className="journey-list">
                {progressList.length > 0 ? (
                  progressList.slice(0, 4).map((item) => (
                    <div key={item.id} className="journey-item">
                      <div className="d-flex justify-content-between">
                        <span className="text-white">{item.title}</span>
                        <span className="text-white-50 small">
                          {item.completed}/{item.total}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-white-50 small">No enrolled courses yet.</div>
                )}
              </div>

              <div className="d-grid gap-2 mt-4">
                <Link to="/courses" className="btn glow-btn">🎓 Explore Courses</Link>
                <Link to="/my-courses" className="btn btn-outline-light">📚 Resume Learning</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mt-1">
          <div className="col-lg-8">
            <div className="glass-panel">
              <h5 className="fw-bold text-white mb-3">📌 Dashboard Notes</h5>
              <div className="bottom-note">
                <div className="note-item">Keep your streak active every day.</div>
                <div className="note-item">Complete one lesson before switching courses.</div>
                <div className="note-item">Certificates will appear here once you finish a course.</div>
                <div className="note-item">This section can scroll as you add more content.</div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="glass-panel student-illustration-panel">
              <div className="student-art">
                <div className="student-head" />
                <div className="student-body" />
                <div className="student-bag" />
                <div className="student-leg leg-a" />
                <div className="student-leg leg-b" />
              </div>
              <div className="text-center mt-3">
                <h6 className="text-white mb-1">Stay in Motion</h6>
                <p className="text-white-50 small mb-0">
                  Your learning journey keeps moving forward.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bottom-motion mt-4">
          <div className="motion-line" />
          <div className="motion-caption text-white-50 small">
            Keep moving forward — small steps build big progress.
          </div>
        </div>
      </div>

      <style>{`
        .dashboard-page{
          min-height: 100vh;
          background:
            radial-gradient(circle at top left, rgba(168,85,247,0.20), transparent 25%),
            radial-gradient(circle at top right, rgba(56,189,248,0.14), transparent 22%),
            linear-gradient(180deg, #090816 0%, #111827 55%, #0b1020 100%);
          position: relative;
          overflow-x: hidden;
          overflow-y: auto;
        }
        .dashboard-main{
          margin-left: 100px;
          position: relative;
          z-index: 2;
          padding-bottom: 50px;
        }
        .dashboard-glow{
          position: fixed;
          border-radius: 50%;
          filter: blur(40px);
          opacity: 0.5;
          pointer-events: none;
          z-index: 0;
        }
        .glow-1{ width: 280px; height: 280px; background: rgba(168,85,247,0.20); top: 40px; left: -80px; }
        .glow-2{ width: 240px; height: 240px; background: rgba(56,189,248,0.12); bottom: 120px; right: 40px; }
        .hero-glass,.glass-panel,.glass-card{
          background: rgba(17,24,39,0.86);
          backdrop-filter: blur(18px);
          border: 1px solid rgba(168,85,247,0.14);
          box-shadow: 0 14px 35px rgba(0,0,0,0.35);
        }
        .hero-glass{
          border-radius: 24px;
          padding: 1.5rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .status-chip{
          border-radius: 18px;
          padding: 0.85rem 1.1rem;
          min-width: 160px;
          background: rgba(168,85,247,0.12);
          border: 1px solid rgba(168,85,247,0.18);
        }
        .glass-card{
          border-radius: 22px;
          padding: 1.25rem;
          min-height: 140px;
          color: white;
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .glass-card:hover{ transform: translateY(-6px); box-shadow: 0 18px 38px rgba(0,0,0,0.42); }
        .stat-violet{ background: linear-gradient(135deg, rgba(139,92,246,0.86), rgba(168,85,247,0.72)); }
        .stat-indigo{ background: linear-gradient(135deg, rgba(79,70,229,0.86), rgba(99,102,241,0.72)); }
        .stat-rose{ background: linear-gradient(135deg, rgba(190,18,60,0.84), rgba(244,63,94,0.74)); }
        .glass-panel{
          border-radius: 24px;
          padding: 1.3rem;
          min-height: 100%;
        }
        .chart-panel{ position: relative; overflow: hidden; }
        .chart-badge{
          background: rgba(168,85,247,0.14);
          color: #ddd6fe;
          border: 1px solid rgba(168,85,247,0.20);
        }
        .chart-wrap{ position: relative; width: 100%; height: 330px; }
        .donut-center{
          position: absolute;
          top: 52%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          pointer-events: none;
        }
        .mini-stat{
          border-radius: 18px;
          padding: 0.9rem 1rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .glow-progress{
          height: 12px;
          border-radius: 999px;
          background: rgba(255,255,255,0.08);
          overflow: hidden;
        }
        .glow-bar{
          background: linear-gradient(90deg, #a855f7, #8b5cf6, #06b6d4);
          box-shadow: 0 0 18px rgba(168,85,247,0.45);
          border-radius: 999px;
        }
        .journey-list{ display: grid; gap: 10px; }
        .journey-item{
          border-radius: 16px;
          padding: 0.85rem 1rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
        }
        .glow-btn{
          background: linear-gradient(135deg, #8b5cf6, #a855f7);
          color: white;
          border: none;
          box-shadow: 0 10px 20px rgba(168,85,247,0.22);
        }
        .glow-btn:hover{ color: white; }
        .bottom-note{
          display: grid;
          gap: 10px;
          max-height: 220px;
          overflow-y: auto;
          padding-right: 4px;
        }
        .note-item{
          border-radius: 14px;
          padding: 0.85rem 1rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.06);
          color: #ddd6fe;
        }
        .student-illustration-panel{
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          min-height: 240px;
        }
        .student-art{
          position: relative;
          width: 150px;
          height: 120px;
          margin-top: 8px;
        }
        .student-head{
          position: absolute;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #f4b183;
          top: 8px;
          left: 58px;
          box-shadow: 0 0 16px rgba(244,177,131,0.2);
        }
        .student-body{
          position: absolute;
          width: 46px;
          height: 34px;
          border-radius: 18px;
          background: rgba(168,85,247,0.85);
          top: 38px;
          left: 48px;
          box-shadow: 0 0 18px rgba(168,85,247,0.35);
        }
        .student-bag{
          position: absolute;
          width: 18px;
          height: 22px;
          border-radius: 6px;
          background: rgba(56,189,248,0.8);
          top: 43px;
          right: 30px;
        }
        .student-leg{
          position: absolute;
          width: 36px;
          height: 4px;
          background: #ddd6fe;
          bottom: 20px;
          border-radius: 999px;
        }
        .leg-a{ left: 48px; transform: rotate(26deg); }
        .leg-b{ right: 34px; transform: rotate(-20deg); }
        .motion-line{
          height: 3px;
          border-radius: 999px;
          background: linear-gradient(90deg, transparent, rgba(168,85,247,0.9), rgba(56,189,248,0.65), transparent);
          box-shadow: 0 0 18px rgba(168,85,247,0.35);
          animation: pulseLine 2.8s ease-in-out infinite;
        }
        .motion-caption{ margin-top: 0.8rem; text-align: right; }
        @keyframes pulseLine{
          0%,100%{ opacity: 0.7; transform: scaleX(0.98); }
          50%{ opacity: 1; transform: scaleX(1.01); }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;