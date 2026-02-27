import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import "./AdminLayout.css";

const AdminLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="admin-wrapper">
      <Navbar />
      <div className="admin-layout">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${isActive("/admin") || isActive("/admin/dashboard") ? "active" : ""}`}
              onClick={() => navigate("/admin/dashboard")}
            >
              <span>Dashboard</span>
            </button>
            <button
              className={`nav-item ${isActive("/admin/employees") ? "active" : ""}`}
              onClick={() => navigate("/admin/employees")}
            >
              <span>Employees</span>
            </button>
            <button
              className={`nav-item ${isActive("/admin/tasks") ? "active" : ""}`}
              onClick={() => navigate("/admin/tasks")}
            >
              <span>Task Management</span>
            </button>
            <button
              className={`nav-item ${isActive("/admin/reports") ? "active" : ""}`}
              onClick={() => navigate("/admin/reports")}
            >
              <span>Reports</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
