import React, { useEffect, useState } from "react";
import { useLocation, useParams, Link, useNavigate } from "react-router-dom";
import coursesData from "../Data/Courses.json";

const CourseDetails = () => {
  const location = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();

  const courseFromState = location.state?.course;
  const courseFromJson = coursesData.find((c) => String(c.id) === id);
  const course = courseFromState || courseFromJson;

  const [paymentDone, setPaymentDone] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadScript = () => {
      return new Promise((resolve) => {
        if (document.getElementById("razorpay-checkout-js")) {
          resolve(true);
          return;
        }

        const script = document.createElement("script");
        script.id = "razorpay-checkout-js";
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    };

    loadScript();
  }, []);

  const handlePayment = async () => {
    if (!course || loading) return;

    setLoading(true);

    const scriptLoaded = await new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.getElementById("razorpay-checkout-js");
      if (script) {
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
      } else {
        resolve(false);
      }
    });

    if (!scriptLoaded) {
      alert("Razorpay SDK failed to load. Please check your internet connection.");
      setLoading(false);
      return;
    }

    const priceNum = Number(course.price);
    if (isNaN(priceNum)) {
      alert("Invalid course price. Please check the course data.");
      setLoading(false);
      return;
    }

    const amountInPaise = Math.round(priceNum * 100);

    const options = {
      key: "rzp_test_Sm0R0hWe9XLpKd",
      amount: amountInPaise,
      currency: "INR",
      name: "Learning Platform",
      description: course.title,
      image: course.img,
      handler: function () {
        const existingMyCourses = JSON.parse(localStorage.getItem("myCourses")) || [];
        const alreadyExists = existingMyCourses.some((c) => c.id === course.id);

        if (!alreadyExists) {
          const updatedMyCourses = [...existingMyCourses, course];
          localStorage.setItem("myCourses", JSON.stringify(updatedMyCourses));
        }

        const enrolledIds = JSON.parse(localStorage.getItem("enrolledCourseIds")) || [];
        if (!enrolledIds.includes(course.id)) {
          enrolledIds.push(course.id);
          localStorage.setItem("enrolledCourseIds", JSON.stringify(enrolledIds));
        }

        window.dispatchEvent(new Event("storage"));
        setPaymentDone(true);
        setLoading(false);
        navigate("/my-courses");
      },
      prefill: {
        name: "Student",
        email: "student@example.com",
        contact: "9999999999",
      },
      theme: {
        color: "#0d6efd",
      },
      modal: {
        ondismiss: function () {
          setLoading(false);
        },
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  if (!course) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">
          Course details not found. Please go back and select a course again.
        </div>
        <Link to="/courses" className="btn btn-primary">
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      <div className="page-section">
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="soft-card overflow-hidden h-100">
              <img
                src={course.img}
                alt={course.title}
                className="w-100"
                style={{ height: "360px", objectFit: "cover" }}
              />
              <div className="p-4">
                <div className="d-flex flex-wrap gap-2 mb-3">
                  <span className="badge text-bg-primary">{course.cat}</span>
                  <span className="badge text-bg-primary">{course.level}</span>
                  <span className="badge text-bg-primary">{course.duration}</span>
                  <span className="badge text-bg-primary">{course.lessons} Lessons</span>
                  <span className="badge text-bg-primary">{course.projects} Projects</span>
                </div>

                <h2 className="fw-bold mb-2">{course.title}</h2>
                <p className="text-primary fw-semibold mb-3">{course.subtitle}</p>

                <p className="soft-muted mb-4" style={{ lineHeight: "1.8" }}>
                  {course.description}
                </p>

                <h5 className="fw-bold mb-3">What You Will Learn</h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <div className="soft-card p-3 h-100">
                      Understand the core concepts in a structured way.
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="soft-card p-3 h-100">
                      Build practical projects with guided learning.
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="soft-card p-3 h-100">
                      Improve problem-solving and real-world implementation.
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="soft-card p-3 h-100">
                      Prepare for interviews and career development.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="soft-card p-4 h-100">
              <h5 className="fw-bold mb-3">Course Summary</h5>

              <div className="d-flex justify-content-between border-bottom py-2">
                <span className="soft-muted">Category</span>
                <strong>{course.cat}</strong>
              </div>
              <div className="d-flex justify-content-between border-bottom py-2">
                <span className="soft-muted">Level</span>
                <strong>{course.level}</strong>
              </div>
              <div className="d-flex justify-content-between border-bottom py-2">
                <span className="soft-muted">Duration</span>
                <strong>{course.duration}</strong>
              </div>
              <div className="d-flex justify-content-between border-bottom py-2">
                <span className="soft-muted">Lessons</span>
                <strong>{course.lessons}</strong>
              </div>
              <div className="d-flex justify-content-between border-bottom py-2 mb-3">
                <span className="soft-muted">Projects</span>
                <strong>{course.projects}</strong>
              </div>

              <div
                className="p-3 rounded-4 mb-3"
                style={{ background: "#131415", border: "1px solid #e5e7eb" }}
              >
                <div className="soft-muted small">Price</div>
                <h3 className="fw-bold text-success mb-0">{course.price}</h3>
              </div>

              {!paymentDone ? (
                <button
                  type="button"
                  onClick={handlePayment}
                  className="btn btn-primary w-100 mb-2"
                  disabled={loading}
                >
                  {loading ? "Opening Razorpay..." : "Pay and Enroll"}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-success w-100 mb-2"
                  disabled
                >
                  Payment Successful
                </button>
              )}

              <Link to="/courses" className="btn btn-outline-light w-100">
                Back to Courses
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;