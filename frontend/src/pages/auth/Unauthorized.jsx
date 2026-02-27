import { useNavigate } from "react-router-dom";
import "./Unauthorized.css";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="unauthorized-container">
      <div className="unauthorized-card">
        <div className="unauthorized-icon">🚫</div>
        <h1>Access Denied</h1>
        <p>You don't have permission to access this page.</p>
        <div className="unauthorized-actions">
          <button onClick={() => navigate(-1)} className="back-btn">
            Go Back
          </button>
          <button onClick={() => navigate("/login")} className="login-btn">
            Login Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
