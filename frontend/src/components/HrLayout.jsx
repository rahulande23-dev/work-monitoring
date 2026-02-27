import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import "./AdminLayout.css";

const HrLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="admin-wrapper">
      <Navbar />
      <div className="admin-layout">
        {/* Sidebar */}
        <aside className="admin-sidebar">
          <div className="sidebar-header">
            <h2>HR View</h2>
          </div>
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${isActive("/hr") || isActive("/hr/tasks") ? "active" : ""}`}
              onClick={() => navigate("/hr/tasks")}
            >
              <span className="nav-icon">📋</span>
              <span>My Tasks</span>
            </button>
            <button
              className={`nav-item ${isActive("/hr/team") ? "active" : ""}`}
              onClick={() => navigate("/hr/team")}
            >
              <span className="nav-icon">👥</span>
              <span>Team</span>
            </button>
            <button
              className={`nav-item ${isActive("/hr/reports") ? "active" : ""}`}
              onClick={() => navigate("/hr/reports")}
            >
              <span className="nav-icon">📊</span>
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

export default HrLayout;
