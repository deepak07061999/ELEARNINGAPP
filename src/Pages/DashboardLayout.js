import React from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const DashboardLayout = ({ searchTerm, setSearchTerm, setIsLoggedIn }) => {
  return (
    <>
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setIsLoggedIn={setIsLoggedIn}
      />
      <Sidebar />
      <div
        style={{
          minHeight: "100vh",
          background: "var(--bg)",
          marginLeft: "260px",
          paddingTop: "70px",
          paddingBottom: "20px",
        }}
      >
        <Outlet />
      </div>
    </>
  );
};

export default DashboardLayout;