import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import "./AdminLayout.css";

const EmployeeLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="admin-wrapper">
      <Navbar />
      <div className="admin-layout">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          {/* <div className="sidebar-header">
            <h2>My Workspace</h2>
          </div> */}
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${isActive("/employee") || isActive("/employee/dashboard") ? "active" : ""}`}
              onClick={() => navigate("/employee/dashboard")}
            >
              {/* <span className="nav-icon">📊</span> */}
              <span>Dashboard</span>
            </button>
            <button
              className={`nav-item ${isActive("/employee/tasks") ? "active" : ""}`}
              onClick={() => navigate("/employee/tasks")}
            >
              {/* <span className="nav-icon">✓</span> */}
              <span>My Tasks</span>
            </button>
            <button
              className={`nav-item ${isActive("/employee/attendance") ? "active" : ""}`}
              onClick={() => navigate("/employee/attendance")}
            >
              {/* <span className="nav-icon">📅</span> */}
              <span>Attendance</span>
            </button>
            <button
              className={`nav-item ${isActive("/employee/profile") ? "active" : ""}`}
              onClick={() => navigate("/employee/profile")}
            >
              {/* <span className="nav-icon">👤</span> */}
              <span>Profile</span>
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

export default EmployeeLayout;
