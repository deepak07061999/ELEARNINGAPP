// src/App.js
import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

/* PAGES */
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import Courses from "./Pages/Courses";
import CourseDetails from "./Pages/CourseDetails";
import MyCourses from "./Pages/MyCourses";
import Analytics from "./Pages/Analytics";
import Settings from "./Pages/Settings";
import CourseLearnPage from "./Pages/CourseLearnPage";

/* COMPONENTS */
import DashboardLayout from "./Pages/DashboardLayout";

function Layout({ children }) {
  return (
    <div
      style={{
        background: "#0f172a",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      {children}
    </div>
  );
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/login"
        element={
          isLoggedIn ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Layout>
              <Login setIsLoggedIn={setIsLoggedIn} />
            </Layout>
          )
        }
      />

      <Route
        path="/register"
        element={
          <Layout>
            <Register />
          </Layout>
        }
      />

      <Route
        element={
          isLoggedIn ? (
            <DashboardLayout
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              setIsLoggedIn={setIsLoggedIn}
            />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses" element={<Courses searchTerm={searchTerm} />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/my-courses" element={<MyCourses searchTerm={searchTerm} />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/course-learn/:id" element={<CourseLearnPage />} />
      </Route>

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default App;