import React, { useMemo, useState } from "react";
import { useLocation, useParams, Link } from "react-router-dom";
import coursesData from "../Data/Courses.json";

const CourseLearnPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const stateCourse = location.state?.course;

  const course = useMemo(() => {
    if (stateCourse) return stateCourse;
    return coursesData.find((c) => String(c.id) === String(id));
  }, [stateCourse, id]);

  const [currentLesson, setCurrentLesson] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState({});

  const realLessons = useMemo(() => {
    if (!course) return [];

    const lessonsByCourse = {
      1: [  // UI/UX Design
        {
          id: 1,
          title: "Design Thinking Intro",
          content:
            "Learn the core principles of human‑centered design. Understand empathy maps, user personas, and how to define user problems before you start designing. This lesson introduces you to the end‑to‑end design thinking process and real‑world project examples.",
          video: "https://www.youtube.com/embed/1iWYP5U5i6o",
          quiz: true,
        },
        {
          id: 2,
          title: "Wireframing Basics",
          content:
            "Practice low‑fidelity wireframing techniques using pen‑and‑paper and Figma. You will create layout structures for dashboards, landing pages, and forms, and learn how to translate user stories into visual flows.",
          video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          quiz: true,
        },
        {
          id: 3,
          title: "Prototyping",
          content:
            "Turn your wireframes into interactive prototypes using Figma. Add transitions, hover states, and click‑to‑click flows to simulate a real user experience and test your designs with stakeholders.",
          video: "https://www.youtube.com/embed/YOUR_3RD_VIDEO_ID",
          quiz: true,
        },
      ],
      2: [  // React Full Stack
        {
          id: 1,
          title: "React Components",
          content:
            "Understand functional components, props, and state. Build a small counter and a todo‑style component to see how data flows from parent to child. This lesson lays the foundation for building reusable UI in React.",
          video: "https://www.youtube.com/embed/Ke90Tje7VS0",
          quiz: true,
        },
        {
          id: 2,
          title: "Hooks Deep Dive",
          content:
            "Master React Hooks including useState, useEffect, and how to build custom hooks. You will create a weather‑or‑data‑fetching component that updates automatically when the input changes.",
          video: "https://www.youtube.com/embed/Dorf8i6lCuk",
          quiz: true,
        },
        {
          id: 3,
          title: "Routing & API Calls",
          content:
            "Integrate React Router for navigation and Axios to call APIs. You will create a small user‑list page that fetches data from a JSON endpoint and handles loading and error states gracefully.",
          video: "https://www.youtube.com/embed/YOUR_3RD_VIDEO_ID",
          quiz: true,
        },
      ],
      3: [  // Java Spring Boot
        {
          id: 1,
          title: "Spring Boot Setup",
          content:
            "Set up a new Spring Boot project using Maven. Learn about starters, annotations, and how to build a simple REST controller that returns JSON responses.",
          video: "https://www.youtube.com/embed/BV4qbR4hzto",
          quiz: true,
        },
        {
          id: 2,
          title: "REST APIs",
          content:
            "Build full CRUD endpoints (GET, POST, PUT, DELETE) for a simple Course or User API. Understand request/response flow, status codes, and how to test APIs with Postman.",
          video: "https://www.youtube.com/embed/9SGDpanrc8A",
          quiz: true,
        },
        {
          id: 3,
          title: "JPA & Databases",
          content:
            "Create entities, repositories, and relationships with JPA and Hibernate. You will design a library‑style schema with Course ↔ Enrollment ↔ User models and learn how to query and save data efficiently.",
          video: "https://www.youtube.com/embed/YOUR_3RD_VIDEO_ID",
          quiz: true,
        },
      ],
    };

    return (
      lessonsByCourse[course.id] ||
      Array.from({ length: course.lessons || 1 }, (_, index) => ({
        id: index + 1,
        title: `Lesson ${index + 1}: ${course.title}`,
        content: `${course.description?.slice(0, 100)}...`,
        video: null,
      }))
    );
  }, [course]);

  if (!course) {
    return (
      <div className="container py-5">
        <div
          className="alert alert-warning"
          style={{ color: "#f9fafb", background: "#1f2937" }}
        >
          Course not found. Please go back to your enrolled courses.
        </div>
        <Link
          to="/my-courses"
          className="btn btn-primary"
          style={{
            background: "linear-gradient(135deg, #a855f7, #8b5cf6)",
            border: "none",
            color: "#f9f5ff",
          }}
        >
          Go to My Courses
        </Link>
      </div>
    );
  }

  const activeLesson = realLessons[currentLesson - 1];

  const handleQuizAnswer = (questionId, answer) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const getQuizResult = () => {
    const correctAnswers = { lesson1: "A", lesson2: "B" };
    return quizAnswers.lesson1 === correctAnswers.lesson1 &&
      quizAnswers.lesson2 === correctAnswers.lesson2
      ? "✅ Correct!"
      : "❌ Try again!";
  };

  return (
  <div
  className="container-fluid py-4 course-learn-page"
  style={{
    background: "linear-gradient(135deg, #fff8ef 0%, #fef3c7 100%)",
    minHeight: "calc(100vh - 80px)",
  }}
>
      <div className="page-section">
        <div className="mb-4">
          <h3
            className="fw-bold text-dark mb-1"
            style={{ textShadow: "0 2px 4px rgba(0,0,0,0.1)" }}
          >
            {course.title}
          </h3>
          <p
            className="text-muted mb-0 fs-6"
            style={{ color: "#111827" }}
          >
            {course.subtitle} | {course.duration} | Level: {course.level}
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            <div
              className="card shadow-lg border-0 mb-4"
              style={{
                borderRadius: "16px",
                background: "white",
                color: "#111827",
                border: "1px solid #fbbf24",
              }}
            >
              <div
                className="card-header"
                style={{
                  background: "linear-gradient(135deg, #f59e0b, #d97706)",
                  borderRadius: "16px 16px 0 0",
                }}
              >
                <h4
                  className="mb-0 fw-bold text-white"
                  style={{ fontSize: "1.1rem" }}
                >
                  📚 Lesson {currentLesson} / {realLessons.length}
                </h4>
              </div>

              <div className="card-body p-4">
                <img
                  src={course.img}
                  alt={course.title}
                  className="img-fluid rounded mb-4"
                  style={{
                    width: "100%",
                    height: "240px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />

                <div className="d-flex flex-wrap gap-2 mb-4">
                  <span
                    className="badge text-bg-warning fs-6 px-3 py-2"
                    style={{ borderRadius: "50px" }}
                  >
                    {course.cat}
                  </span>
                  <span
                    className="badge text-bg-warning fs-6 text-dark border px-3 py-2"
                    style={{ borderRadius: "50px" }}
                  >
                    {course.level}
                  </span>
                  <span
                    className="badge text-bg-warning fs-6 text-dark border px-3 py-2"
                    style={{ borderRadius: "50px" }}
                  >
                    {course.duration}
                  </span>
                  <span
                    className="badge text-bg-warning fs-6 text-dark border px-3 py-2"
                    style={{ borderRadius: "50px" }}
                  >
                    {course.lessons} Lessons
                  </span>
                </div>

                <h5
                  className="fw-bold mb-4 fs-5"
                  style={{ color: "#111827" }}
                >
                  {activeLesson.title}
                </h5>

                {activeLesson.video ? (
                  <div className="video-container mb-4">
                    <iframe
                      className="w-100 rounded"
                      height="315"
                      src={activeLesson.video.replace("watch?v=", "embed/")}
                      title={activeLesson.title}
                      allowFullScreen
                      style={{
                        borderRadius: "12px",
                        border: "1px solid #f59e0b",
                      }}
                    />
                  </div>
                ) : (
                  <div
                    className="lesson-text bg-white p-4 rounded-3 mb-4"
                    style={{
                      background: "white",
                      border: "1px solid #fbbf24",
                      color: "#111827",
                      borderRadius: "12px",
                      minHeight: "200px",
                    }}
                  >
                    <p className="mb-3" style={{ color: "#111827" }}>
                      {activeLesson.content}
                    </p>
                    <div
                      className="text-muted"
                      style={{ color: "#6b7280" }}
                    >
                      📝 Key takeaways, code examples, and practice exercises go here...
                    </div>
                  </div>
                )}

                {/* QUIZ */}
                {activeLesson.quiz && (
                  <div
                    className="quiz-card mt-4 p-4 rounded-3 border"
                    style={{
                      background: "white",
                      border: "1px solid #fbbf24",
                    }}
                  >
                    <h6
                      className="fw-bold mb-4"
                      style={{ color: "#111827" }}
                    >
                      🧠 Quick Quiz: {activeLesson.title}
                    </h6>

                    <div className="mb-3">
                      <div className="form-check mb-2">
                        <input
                          className="form-check-input"
                          type="radio"
                          name={`quiz-${currentLesson}`}
                          id={`q1-${currentLesson}`}
                          onChange={() =>
                            handleQuizAnswer(`lesson${currentLesson}`, "A")
                          }
                        />
                        <label
                          className="form-check-label fw-semibold"
                          htmlFor={`q1-${currentLesson}`}
                          style={{ color: "#111827" }}
                        >
                          A) {course.id === 2
                            ? "Virtual DOM improves performance"
                            : "Empathy maps identify user needs"}
                        </label>
                      </div>

                      <div className="form-check mb-2">
                        <input
                          className="form-check-input"
                          type="radio"
                          name={`quiz-${currentLesson}`}
                          id={`q2-${currentLesson}`}
                          onChange={() =>
                            handleQuizAnswer(`lesson${currentLesson}`, "B")
                          }
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`q2-${currentLesson}`}
                          style={{ color: "#111827" }}
                        >
                          B) {course.id === 2
                            ? "Real DOM manipulation is faster"
                            : "User interviews are unnecessary"}
                        </label>
                      </div>
                    </div>

                    <button
                      className="btn btn-warning btn-sm px-4"
                      style={{
                        background: "linear-gradient(135deg, #f59e0b, #d97706)",
                        border: "none",
                        color: "#ffffff",
                      }}
                      onClick={() => alert(getQuizResult())}
                    >
                      ✅ Check Answer
                    </button>
                  </div>
                )}

                {/* PROGRESS BAR */}
                <div
                  className="progress mb-4"
                  style={{
                    height: "10px",
                    borderRadius: "10px",
                    background: "#fef3c7",
                    border: "1px solid #fbbf24",
                  }}
                >
                  <div
                    className="progress-bar"
                    style={{
                      width: `${((currentLesson) / realLessons.length) * 100}%`,
                      background: "#f59e0b",
                      borderRadius: "10px",
                    }}
                  />
                </div>

                {/* NAV BUTTONS – NO BLUE */}
                <div className="d-flex justify-content-between align-items-center">
                  <button
                    className="btn btn-outline-secondary px-4 py-2 fs-6"
                    disabled={currentLesson === 1}
                    style={{
                      color: "#111827",
                      borderColor: "#fbbf24",
                      background: "white",
                    }}
                    onClick={() =>
                      setCurrentLesson((prev) => Math.max(1, prev - 1))
                    }
                  >
                    ← Previous Lesson
                  </button>

                  <span
                    className="fw-semibold text-muted fs-6"
                    style={{ color: "#6b7280" }}
                  >
                    Progress: {Math.round((currentLesson / realLessons.length) * 100)}%
                  </span>

                  <button
                    className="btn text-white px-4 py-2 fs-6"
                    style={{
                      background: "linear-gradient(135deg, #f59e0b, #d97706)",
                      border: "none",
                    }}
                    disabled={currentLesson === realLessons.length}
                    onClick={() =>
                      setCurrentLesson((prev) => Math.min(realLessons.length, prev + 1))
                    }
                  >
                    Next Lesson →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* SIDE‑BAR */}
          <div className="col-lg-4">
            <div
              className="card shadow-lg"
              style={{
                borderRadius: "16px",
                border: "1px solid #fbbf24",
                background: "white",
                color: "#111827",
              }}
            >
              <div
                className="card-header"
                style={{
                  background: "linear-gradient(135deg, #f59e0b, #d97706)",
                  borderRadius: "16px 16px 0 0",
                }}
              >
                <h6
                  className="fw-bold mb-0 text-white"
                  style={{ fontSize: "0.95rem" }}
                >
                  📋 All Lessons ({realLessons.length})
                </h6>
              </div>

              <div
                className="list-group list-group-flush rounded-bottom"
                style={{
                  maxHeight: "420px",
                  overflowY: "auto",
                }}
              >
                {realLessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    type="button"
                    className={`list-group-item list-group-item-action px-4 py-3 border-0 ${
                      currentLesson === lesson.id ? "bg-warning text-dark fw-bold" : ""
                    }`}
                    onClick={() => setCurrentLesson(lesson.id)}
                    style={{
                      color: currentLesson === lesson.id ? "#111827" : "#111827",
                      background: currentLesson === lesson.id
                        ? "rgba(245, 158, 11, 0.12)"
                        : "white",
                      borderRadius: "12px",
                      margin: "4px 12px",
                      border: "1px solid rgba(245, 158, 11, 0.12)",
                      transition: "all 0.2s",
                    }}
                  >
                    <div className="d-flex align-items-center">
                      <span
                        className="me-3 p-1 rounded-circle"
                        style={{
                          background: currentLesson === lesson.id
                            ? "white"
                            : "rgba(245, 158, 11, 0.12)",
                          color: currentLesson === lesson.id
                            ? "#111827"
                            : "#f59e0b",
                          width: "24px",
                          height: "24px",
                          fontSize: "12px",
                          border: "1px solid rgba(245, 158, 11, 0.4)",
                        }}
                      >
                        {lesson.id}
                      </span>
                      <div>
                        <div
                          className="fw-semibold"
                          style={{ color: "#111827" }}
                        >
                          {lesson.title}
                        </div>
                        <small
                          className="muted"
                          style={{ color: "#070809" }}
                        >
                          {lesson.content?.slice(0, 50)}...
                        </small>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div
             className="card mt-4 shadow-lg border-0 course-summary"
              style={{
                borderRadius: "16px",
                border: "1px solid #fbbf24",
                background: "white",
              }}
            >
              <div className="card-body p-4">
              <h6
  className="fw-bold text-white mb-3"
  style={{ color: "#f9fafb" }}
>
  📊 Course Summary
</h6>
                  <div className="row text-center">
                    <div
                      className="col-6 border-end"
                      style={{ borderColor: "rgba(255,255,255,0.12)" }}
                    >
                      <div
                        className="h5 fw-bold text-dark mb-0"
                        style={{ color: "#8a60c1" }}
                      >
                        {course.price}
                      </div>
                      <small
                        className="text-muted"
                        style={{ color: "#f1f5f9" }}
                      >
                        Price
                      </small>
                    </div>
                    <div className="col-6">
                      <div
                        className="h5 fw-bold text-warning mb-0"
                        style={{ color: "#fdba74" }}
                      >
                        {course.projects}
                      </div>
                      <small
                        className="text-muted"
                        style={{ color: "#8092a4" }}
                      >
                        Projects
                      </small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    
  );
};

export default CourseLearnPage;