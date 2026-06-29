import React, { useState } from "react";

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "Student",
    email: "student@example.com",
    theme: "Light",
    notifications: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    alert("Settings saved successfully!");
  };

  return (
    <div
      className="container-fluid py-4"
      style={{
        background: "#0b0f14",
        minHeight: "calc(100vh - 80px)",
      }}
    >
      <div className="page-section">
        <div className="mb-4">
          <h3
            className="fw-bold mb-1"
            style={{ color: "#f9fafb" }}
          >
            Settings
          </h3>
<p
  className="muted mb-0"
  style={{ color: "#f1f5f9" }}
>
  Manage your profile and app preferences.
</p> 

 </div>

        <div className="row g-4">
          <div className="col-lg-8">
            <div
              className="soft-card p-4"
              style={{
                background: "#1f2937",
                color: "#f9fafb",
                border: "1px solid rgba(168, 85, 247, 0.22)",
                borderRadius: "16px",
                boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
              }}
            >
              <form onSubmit={handleSave}>
                <div className="mb-3">
                  <label
                    className="form-label fw-semibold"
                    style={{ color: "#f9fafb" }}
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    style={{
                      background: "#0f172a",
                      color: "#f9fafb",
                      border: "1px solid rgba(168, 85, 247, 0.22)",
                      borderRadius: "12px",
                      padding: "0.6rem 0.8rem",
                    }}
                  />
                </div>

                <div className="mb-3">
                  <label
                    className="form-label fw-semibold"
                    style={{ color: "#f9fafb" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    style={{
                      background: "#0f172a",
                      color: "#f9fafb",
                      border: "1px solid rgba(168, 85, 247, 0.22)",
                      borderRadius: "12px",
                      padding: "0.6rem 0.8rem",
                    }}
                  />
                </div>

                <div className="mb-3">
                  <label
                    className="form-label fw-semibold"
                    style={{ color: "#f9fafb" }}
                  >
                    Theme
                  </label>
                  <select
                    className="form-control"
                    name="theme"
                    value={profile.theme}
                    onChange={handleChange}
                    style={{
                      background: "#0f172a",
                      color: "#f9fafb",
                      border: "1px solid rgba(168, 85, 247, 0.22)",
                      borderRadius: "12px",
                      padding: "0.6rem 0.8rem",
                    }}
                  >
                    <option>Light</option>
                    <option>Dark</option>
                  </select>
                </div>

                <div className="form-check mb-4">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    name="notifications"
                    checked={profile.notifications}
                    onChange={handleChange}
                    id="notifications"
                    style={{
                      background: "#0f172a",
                      border: "1px solid rgba(168, 85, 247, 0.4)",
                    }}
                  />
                  <label
                    className="form-check-label"
                    htmlFor="notifications"
                    style={{ color: "#f9fafb" }}
                  >
                    Enable notifications
                  </label>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{
                    background: "linear-gradient(135deg, #a855f7, #8b5cf6)",
                    border: "none",
                    color: "#f9f5ff",
                    padding: "0.8rem 1.2rem",
                    borderRadius: "12px",
                    boxShadow: "0 6px 20px rgba(168, 85, 247, 0.35)",
                  }}
                >
                  Save Settings
                </button>
              </form>
            </div>
          </div>

          <div className="col-lg-4">
            <div
              className="soft-card p-4"
              style={{
                background: "#1f2937",
                color: "#f9fafb",
                border: "1px solid rgba(168, 85, 247, 0.22)",
                borderRadius: "16px",
                boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
              }}
            >
              <h5
                className="fw-bold mb-3"
                style={{ color: "#f9fafb" }}
              >
                Account Info
              </h5>
              <p
                className="mb-2"
                style={{ color: "#f9fafb" }}
              >
                <strong>Role:</strong> Learner
              </p>
              <p
                className="mb-2"
                style={{ color: "#f9fafb" }}
              >
                <strong>Membership:</strong> Free Plan
              </p>
              <p
                className="mb-0"
                style={{ color: "#f9fafb" }}
              >
                <strong>Status:</strong> Active
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;