import { useNavigate } from "react-router-dom";
import { logout, getUserRole, getUserData } from "../utils/auth";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const userRole = getUserRole();
  const currentUser = getUserData();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Get user initials for avatar
  const getInitials = () => {
    if (currentUser?.email) {
      const name = currentUser.email.split("@")[0];
      return name.substring(0, 2).toUpperCase();
    }
    return userRole?.substring(0, 2).toUpperCase() || "U";
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="app-logo">
          {/* <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#3B82F6" />
            <path
              d="M16 8L22 12V20L16 24L10 20V12L16 8Z"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg> */}
          <span className="app-name">Work Monitor</span>
        </div>
        {/* <div className="navbar-search">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle
              cx="7"
              cy="7"
              r="5"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M11 11L14 14"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <input type="text" placeholder="Search tasks, projects, people..." />
        </div> */}
      </div>
      <div className="navbar-right">
        {/* <button className="notification-btn">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M15 6.66667C15 5.34058 14.4732 4.06881 13.5355 3.13113C12.5979 2.19345 11.3261 1.66667 10 1.66667C8.67392 1.66667 7.40215 2.19345 6.46447 3.13113C5.52678 4.06881 5 5.34058 5 6.66667C5 12.5 2.5 14.1667 2.5 14.1667H17.5C17.5 14.1667 15 12.5 15 6.66667Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11.4417 17.5C11.2952 17.7526 11.0849 17.9622 10.8319 18.1079C10.5789 18.2537 10.292 18.3304 10 18.3304C9.70802 18.3304 9.42112 18.2537 9.16814 18.1079C8.91515 17.9622 8.70486 17.7526 8.55835 17.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button> */}
        <div className="user-info">
          <div className="user-avatar">{getInitials()}</div>
          <div className="user-details">
            <span className="user-email">Alex Rivera</span>
            <span className="user-role-badge">Admin Account</span>
          </div>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
          >
            <path
              d="M6 14H3C2.44772 14 2 13.5523 2 13V3C2 2.44772 2.44772 2 3 2H6"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M11 11L14 8M14 8L11 5M14 8H6"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
