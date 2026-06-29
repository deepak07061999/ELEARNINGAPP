import React from "react";
import { Link } from "react-router-dom";
import courses from "../Data/Courses.json";

const Courses = ({ searchTerm = "" }) => {
  const term = searchTerm.toLowerCase().trim();

  const filteredCourses = courses.filter((c) =>
    `${c.title || ""} ${c.subtitle || ""} ${c.cat || ""} ${c.description || ""}`
      .toLowerCase()
      .includes(term)
  );

  return (
    <div
      className="container-fluid"
      style={{
        background: "#0b0f14",
        minHeight: "100vh",
        padding: "1rem 0 2rem 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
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
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div
        className="page-section"
        style={{
          position: "relative",
          zIndex: 2,
          padding: "1.5rem 0.8rem 0 0.8rem",
        }}
      >
        <div className="mb-4">
          <h3
            className="fw-bold glow-text mb-1"
            style={{
              color: "#d1d5db",
              textShadow: "0 0 10px rgba(168,85,247,0.3)",
            }}
          >
            Available Courses
          </h3>
          <p
            className="muted mb-0"
            style={{
              color: "#9ca3af",
            }}
          >
            Explore detailed courses designed for practical learning and career growth.
          </p>
        </div>

        <div className="row g-4">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((c) => {
              const imageSrc =
                c.img || "https://via.placeholder.com/400x220?text=Course+Image";

              return (
                <div key={c.id} className="col-md-6 col-lg-4 col-xl-3">
                  <div
                    className="course-card h-100 d-flex flex-column border-0 shadow-sm"
                    style={{
                      background: "#1e293b",
                      borderRadius: "18px",
                      overflow: "hidden",
                      transition: "transform 0.25s ease, box-shadow 0.25s ease",
                      color: "#f1f5f9",
                    }}
                    onMouseEnter={(e) =>
                      e.currentTarget.style.transform = "translateY(-6px)"
                    }
                    onMouseLeave={(e) =>
                      e.currentTarget.style.transform = "translateY(0)"
                    }
                  >
                    <div
                      style={{
                        height: "170px",
                        backgroundColor: "#0f172a",
                        position: "relative",
                      }}
                    >
                      <img
                        src={imageSrc}
                        className="w-100 h-100"
                        alt={c.title}
                        style={{
                          objectFit: "cover",
                          borderRadius: "0",
                        }}
                      />
                    </div>

                    <div className="p-3 d-flex flex-column flex-grow-1">
                      <span
                        className="badge text-bg-primary mb-2"
                        style={{
                          fontSize: "0.75rem",
                          padding: "4px 8px",
                          borderRadius: "6px",
                          background: "#6a11cb",
                          color: "#ffffff",
                        }}
                      >
                        {c.cat}
                      </span>

                      <h6
                        className="fw-bold mb-1"
                        style={{
                          minHeight: "42px",
                          color: "#e4e9f0",
                          fontSize: "1rem",
                        }}
                      >
                        {c.title}
                      </h6>

                      <p
                        className="soft-muted small mb-2"
                        style={{
                          color: "#cbd5e1",
                          lineHeight: "1.4",
                        }}
                      >
                        {c.subtitle}
                      </p>

                      <div className="d-flex flex-wrap gap-2 mb-3">
                        <span
                          className="badge text-bg-light border"
                          style={{
                            fontSize: "0.7rem",
                            padding: "4px 8px",
                            borderColor: "#374151",
                            color: "#e4e9f0",
                          }}
                        >
                          {c.level}
                        </span>
                        <span
                          className="badge text-bg-light border"
                          style={{
                            fontSize: "0.7rem",
                            padding: "4px 8px",
                            borderColor: "#374151",
                            color: "#e4e9f0",
                          }}
                        >
                          {c.duration}
                        </span>
                        <span
                          className="badge text-bg-light border"
                          style={{
                            fontSize: "0.7rem",
                            padding: "4px 8px",
                            borderColor: "#374151",
                            color: "#e4e9f0",
                          }}
                        >
                          {c.lessons} Lessons
                        </span>
                      </div>

                      <p
                        className="soft-muted small mb-3"
                        style={{
                          minHeight: "66px",
                          color: "#a3b8d0",
                          lineHeight: "1.4",
                        }}
                      >
                        {c.description}
                      </p>

                      <div className="mt-auto d-flex justify-content-between align-items-center">
                        <p
                          className="fw-bold text-success mb-0"
                          style={{
                            fontSize: "1rem",
                            color: "#10b981",
                          }}
                        >
                          {c.price}
                        </p>
                        <Link
                          to={`/courses/${c.id}`}
                          state={{ course: c }}
                          className="btn btn-primary btn-sm"
                          style={{
                            background:
                              "linear-gradient(135deg, #6a11cb, #6366f1)",
                            border: "none",
                            fontSize: "0.85rem",
                          }}
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-muted" style={{ color: "#9ca3af" }}>
              No courses found matching "{searchTerm}"
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Courses;