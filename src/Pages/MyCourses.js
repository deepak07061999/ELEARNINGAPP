import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const MyCourses = ({ searchTerm = "" }) => {
  const [myCourses, setMyCourses] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("myCourses")) || [];
    setMyCourses(saved);
  }, []);

  const removeCourse = (courseId) => {
    const updated = myCourses.filter((course) => course.id !== courseId);
    setMyCourses(updated);
    localStorage.setItem("myCourses", JSON.stringify(updated));

    const enrolledIds = JSON.parse(localStorage.getItem("enrolledCourseIds")) || [];
    const updatedIds = enrolledIds.filter((id) => String(id) !== String(courseId));
    localStorage.setItem("enrolledCourseIds", JSON.stringify(updatedIds));

    window.dispatchEvent(new Event("storage"));
  };

  const filteredCourses = myCourses.filter((course) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      String(course.title || "").toLowerCase().includes(term) ||
      String(course.description || "").toLowerCase().includes(term) ||
      String(course.price || "").toLowerCase().includes(term)
    );
  });

  if (myCourses.length === 0) {
    return (
      <div className="container my-5 py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <div
              className="card border-0 shadow-lg"
              style={{
                borderRadius: "20px",
                background: "#0f172a",
                color: "#f9fafb",
                border: "1px solid rgba(168, 85, 247, 0.22)",
                boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
              }}
            >
              <div className="card-body py-5">
                <h3 style={{ color: "#f9fafb", marginBottom: "1.5rem" }}>
                  No courses enrolled yet!
                </h3>
                <Link
                  to="/courses"
                  className="btn btn-primary btn-lg px-4"
                  style={{
                    background: "linear-gradient(135deg, #a855f7, #8b5cf6)",
                    border: "none",
                    color: "#f9f5ff",
                    boxShadow: "0 6px 20px rgba(168, 85, 247, 0.35)",
                    padding: "12px 24px",
                  }}
                >
                  🛒 Browse All Courses
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold" style={{ color: "#f9fafb" }}>
          My Courses ({filteredCourses.length})
        </h2>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="alert alert-warning">No matching course found.</div>
      ) : (
        <div className="row g-4">
          {filteredCourses.map((course) => {
            const imageSrc =
              course.img || "https://via.placeholder.com/400x220?text=Course+Image";

            return (
              <div key={course.id} className="col-md-6 col-lg-4 col-xl-3">
                <div
                  className="card h-100 shadow-lg border-0"
                  style={{
                    borderRadius: "20px",
                    background: "linear-gradient(135deg, #0f172a, #0b101e)",
                    border: "1px solid rgba(168, 85, 247, 0.22)",
                    boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
                    color: "#f9fafb",
                  }}
                >
                  <img
                    src={imageSrc}
                    className="card-img-top"
                    alt={course.title}
                    style={{
                      height: "200px",
                      objectFit: "cover",
                      borderTopLeftRadius: "20px",
                      borderTopRightRadius: "20px",
                    }}
                  />
                  <div className="card-body d-flex flex-column p-4">
                    <h5
                      className="card-title fw-bold mb-2"
                      style={{
                        color: "#f9fafb",
                        fontSize: "1.1rem",
                        lineHeight: 1.3,
                      }}
                    >
                      {course.title}
                    </h5>

                    <p
                      className="card-text small mb-3 flex-grow-1"
                      style={{
                        color: "#cbd5e1",
                        fontSize: "0.9rem",
                        margin: "4px 0 12px 0",
                        lineHeight: 1.5,
                      }}
                    >
                      {course.description}
                    </p>

                    <div
                      className="mt-auto pt-3 pb-2 px-2 border-top"
                      style={{ borderTop: "1px solid rgba(255,255,255,0.12)" }}
                    >
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span
                          className="fw-bold h6 mb-0"
                          style={{
                            color: "#fdba74",
                            fontSize: "1.1rem",
                          }}
                        >
                          {course.price}
                        </span>
                      </div>

                      <div className="d-flex gap-2">
                        <Link
                          to={`/course-learn/${course.id}`}
                          state={{ course }}
                          className="btn fw-bold flex-grow-1 py-2"
                          style={{
                            borderRadius: "25px",
                            fontSize: "0.9rem",
                            background: "linear-gradient(135deg, #a855f7, #9333ea)",
                            border: "none",
                            color: "#f9f5ff",
                            boxShadow: "0 6px 16px rgba(168, 85, 247, 0.28)",
                          }}
                        >
                          🚀 Continue Learning
                        </Link>

                        <button
                          onClick={() => removeCourse(course.id)}
                          className="btn btn-sm fw-bold px-3 py-2"
                          style={{
                            background: "rgba(239,68,68,0.15)",
                            border: "1px solid rgba(239,68,68,0.4)",
                            color: "#f87171",
                            borderRadius: "20px",
                            backdropFilter: "blur(10px)",
                            minWidth: "85px",
                          }}
                        >
                          🗑️ Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyCourses;