import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!form.username || !form.email || !form.password || !form.confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      await axios.post("http://localhost:8081/api/register", form);
      setSuccess("Registration successful. Redirecting to login...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      const backendMsg = err.response?.data?.error ||
                         err.response?.data?.message ||
                         err.response?.data ||
                         "Registration failed";
      setError(backendMsg);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center min-vh-100 position-relative overflow-hidden"
      style={{
        background:
          "linear-gradient(-45deg, #0c1528, #0f172a, #1e293b, #0c1528)",
        backgroundSize: "400% 400%",
        animation: "gradient 12s ease infinite",
        padding: "20px",
      }}
    >
      {/* Background stars / glow (same as Login) */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at 10% 20%, rgba(106,17,203,0.15), transparent 30%), radial-gradient(circle at 90% 80%, rgba(59,130,246,0.15), transparent 30%)",
          opacity: 0.8,
        }}
      />

      <div
        className="card shadow-lg border-0 overflow-hidden"
        style={{
          maxWidth: "950px",
          width: "100%",
          borderRadius: "24px",
          animation: "slideUp 0.8s ease forwards",
        }}
      >
        <div className="row g-0">
          {/* Left side – same purple anime‑style side */}
          <div
            className="col-md-6 d-flex flex-column justify-content-center p-5 text-white position-relative"
            style={{
              background: "linear-gradient(135deg, #7e55a9 0%, #4c1d95 100%)",
              borderRadius: "24px 0 0 24px",
            }}
          >
            {/* Anime‑style image overlay (same as Login) */}
            <div
              style={{
                position: "absolute",
                top: "5%",
                right: "-20%",
                width: "180px",
                height: "180px",
                borderRadius: "100%",
                background:
                  "linear-gradient(135deg, #c084fc, #a855f7, #6a11cb)",
                opacity: 0.25,
                boxShadow: "0 0 40px rgba(192,132,252,0.4)",
              }}
            />
            <div
              style={{
                position: "absolute",
                top: "10%",
                right: "-10%",
                width: "160px",
                height: "160px",
                borderRadius: "100%",
                background:
                  "linear-gradient(135deg, #e367a8, #d83888, #d946ef)",
                opacity: 0.35,
              }}
            />

            <h1
              className="fw-bold mb-3"
              style={{
                textShadow:
                  "0 0 16px rgba(255, 255, 255, 0.7), 0 0 32px rgba(104, 79, 154, 0.6)",
                animation: "fadeInGlow 1.2s ease forwards",
                position: "relative",
                zIndex: 1,
              }}
            >
              Create Account
            </h1>
            <p
              className="mb-0"
              style={{
                fontSize: "1.05rem",
                lineHeight: "1.7",
                textShadow: "0 0 6px rgba(147, 58, 231, 0.5)",
                position: "relative",
                zIndex: 1,
              }}
            >
              Join the platform and get access to your learning dashboard.
            </p>
          </div>

          {/* Right side – form */}
          <div className="col-md-6 p-5 ">


              <Link
  to="/"
  className="d-inline-block text-decoration-none fw-semibold mb-3"
  style={{ color: "#6b7280" }}
>
  ← Back to Home
</Link>









            <h3
              className="fw-bold mb-3"
              style={{
                color: "#233762",
                textShadow: "0 1px 4px rgba(0,0,0,0.15)",
              }}
            >
              Register
            </h3>
            {/* <p
              className="text-muted mb-4"
              style={{ lineHeight: "1.5" }}
            >
              Fill in your details below
            </p> */}

            {error && (
              <div className="alert alert-danger py-2 mb-3 rounded-3">
                {error}
              </div>
            )}
            {success && (
              <div className="alert alert-success py-2 mb-3 rounded-3">
                {success}
              </div>
            )}

            <form onSubmit={handleRegister}>
              <div className="mb-3">
                <label className="form-label fw-semibold">Username</label>
                <input
                  type="text"
                  name="username"
                  className="form-control form-control-lg"
                  value={form.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control form-control-lg"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control form-control-lg"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  className="form-control form-control-lg"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                className="btn btn-primary btn-lg w-100 mt-2"
                style={{
                  background: "linear-gradient(135deg, #cb59cb, #6c1fbe)",
                  border: "none",
                  textShadow: "0 1px 2px rgba(0,0,0,0.2)",
                }}
              >
                Sign Up
              </button>
            </form>

            <div className="text-center mt-4">
              <span
                className="text-muted small"
                style={{ lineHeight: "1.6" }}
              >
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="text-decoration-none text-primary fw-semibold"
                >
                  Login
                </Link>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;