// src/Pages/Login.js

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

const Login = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    usernameOrEmail: "",
    password: "",
  });

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  /* =========================
     HANDLE INPUT
  ========================= */

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  /* =========================
     HANDLE LOGIN
  ========================= */

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8081/api/login",
        form
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      if (setIsLoggedIn) {
        setIsLoggedIn(true);
      }

      navigate("/dashboard");
    } catch (err) {
      const backendMsg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        err.response?.data ||
        "Invalid credentials";

      setError(backendMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* NAVBAR - moved OUTSIDE flex */}
      <div
        className="px-5 py-2 position-sticky top-0 z-index-1050"
        style={{
          backdropFilter: "blur(12px)",
          background: "rgba(255,255,255,0.12)",
          borderBottom: "1px solid rgba(255,255,255,0.18)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.15)",
            borderRadius: "18px",
        }}
      >
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-auto">
              <div className="d-flex align-items-center">
                {/* LOGO ICON */}
                <div
                  style={{
                    width: "40px",
                    height: "44px",
                    background: "linear-gradient(135deg, #6e607e, #beb9c6)",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginRight: "15px",
                    boxShadow: "0 8px 32px rgba(110, 96, 126, 0.3)",
                  }}
                >
                  <span
                    className="fw-bold fs-5"
                    style={{ color: "#fff", textShadow: "0 0 8px rgba(255,255,255,0.8)" }}
                  >
                    L
                  </span>
                </div>

                {/* BRAND NAME */}
                <h4
                  className="mb-0 fw-bold text-secondary"
                  style={{
                    background: "linear-gradient(135deg, #f1eeee, #f0e6ff)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    textShadow: "0 0 16px rgba(111, 96, 96, 0.4)",
                  }}
                >
                  E-Stud 🎓
                </h4>
              </div>
            </div>

            <div className="col d-flex justify-content-end">
              <Link
                to="/register"
                className="btn btn-outline-light btn-sm fw-semibold px-4"
                style={{
                  border: "2px solid rgba(255,255,255,0.3)",
                  backdropFilter: "blur(8px)",
                  borderRadius: "12px",
                  transition: "all 0.3s ease",
                }}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div
        className="d-flex align-items-center justify-content-center min-vh-100 position-relative overflow-hidden pt-2"
        style={{
          background:
            "linear-gradient(-15deg, #a8bccc, #5c656e, #091217, #130a04)",
          backgroundSize: "400% 400%",
          animation: "gradient 12s ease infinite",
          padding: "20px",
        }}
      >
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "radial-gradient(circle at 10% 20%, rgba(127, 36, 225, 0.16), transparent 30%), radial-gradient(circle at 90% 80%, rgba(59,130,246,0.15), transparent 30%)",
            opacity: 0.6,
          }}
        />






        {/* LOGIN CARD */}
        <div
          className="card shadow-lg border-0 overflow-hidden"
          style={{
            maxWidth: "950px",
            width: "100%",
            borderRadius: "24px",
          }}
        >
          <div className="row g-0">
            {/* LEFT SIDE */}
            <div
              className="col-md-6 d-flex flex-column justify-content-center p-5 text-white position-relative"
              style={{
                background:
                  "linear-gradient(135deg, #6e607e 0%, #beb9c6 100%)",
              }}
            >
              <h1
                className="fw-bold mb-3"
                style={{
                  textShadow:
                    "0 0 16px rgba(255,255,255,0.7)",
                }}
              >
                Welcome Back 
              </h1>

              <p
                style={{
                  lineHeight: "1.7",
                }}
              >
               📚 Sign in to continue your
                learning journey. 📚
              </p>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-md-6 p-5 bg-white">

              <Link
  to="/"
  className="d-inline-block text-decoration-none fw-semibold mb-3"
  style={{ color: "#6b7280" }}
>
  ← Back to Home
</Link>
              <h3 className="fw-bold mb-3 ">
                Login
              </h3>




              {/* <p className="text-muted mb-4">
                Enter your credentials
              </p> */}

              {/* ERROR */}
              {error && (
                <div className="alert alert-danger">
                  {error}
                </div>
              )}

              {/* FORM */}
              <form onSubmit={handleLogin}>
                {/* EMAIL */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email or Username
                  </label>

                  <input
                    type="text"
                    name="usernameOrEmail"
                    className="form-control form-control-lg"
                    value={form.usernameOrEmail}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* PASSWORD */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    className="form-control form-control-lg"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="btn btn-secondary btn-lg w-100"
                  disabled={loading}
                >
                  {loading
                    ? "Logging in..."
                    : "Login"}
                </button>
              </form>

              {/* REGISTER */}
              <div className="text-center mt-4">
                <span className="text-muted">
                  Don't have an account?{" "}
                </span>

                <Link
                  to="/register"
                  className="text-decoration-none fw-semibold"
                >
                  Register
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;