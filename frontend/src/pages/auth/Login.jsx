import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { setAuthToken, setUserRole, setUserData } from "../../utils/auth";
import { login } from "../../utils/api";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  // Carousel slides
  const slides = [
    {
      title: "Capturing Moments,",
      subtitle: "Creating Memories",
    },
    {
      title: "Streamline Your",
      subtitle: "Workflow",
    },
    {
      title: "Boost Team",
      subtitle: "Productivity",
    },
  ];

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Default credentials for different roles
  const defaultCredentials = {
    admin: { email: "admin@example.com", password: "admin123" },
    hr: { email: "hr@example.com", password: "hr123" },
    employee: { email: "employee@example.com", password: "employee123" },
  };

  const fillCredentials = (role) => {
    setEmail(defaultCredentials[role].email);
    setPassword(defaultCredentials[role].password);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login(email, password);

      setAuthToken(data.token);
      setUserRole(data.role);
      if (data.user) {
        setUserData(data.user);
      }

      if (data.role === "admin") {
        navigate("/admin");
      } else if (data.role === "hr") {
        navigate("/hr");
      } else if (data.role === "employee") {
        navigate("/employee");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Left Side - Carousel */}
        <div className="login-left-panel">
          <div className="carousel-header">
            <div className="logo">
              {/* <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                <rect
                  width="40"
                  height="40"
                  rx="8"
                  fill="white"
                  fillOpacity="0.2"
                />
                <path d="M20 10L28 16V24L20 30L12 24V16L20 10Z" fill="white" />
              </svg> */}
              <span>Work management</span>
            </div>
            {/* <button className="back-to-website">
              Back to website
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M6 12L10 8L6 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button> */}
          </div>

          {/* <div className="carousel-content">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`carousel-slide ${index === currentSlide ? "active" : ""}`}
              >
                <h2>{slide.title}</h2>
                <h2>{slide.subtitle}</h2>
              </div>
            ))}
          </div> */}

          <div className="carousel-indicators">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? "active" : ""}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="login-right-panel">
          <div className="login-form-wrapper">
            <div className="form-header">
              <h1>Welcome back</h1>
              <p>
                Don't have an account?{" "}
                <button
                  type="button"
                  className="link-button"
                  onClick={() => navigate("/signup")}
                >
                  Sign up
                </button>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="login-form-modern">
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-input"
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M2 10C2 10 5 4 10 4C15 4 18 10 18 10C18 10 15 16 10 16C5 16 2 10 2 10Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="10"
                          cy="10"
                          r="3"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    ) : (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <path
                          d="M3 3L17 17M10 7C11.66 7 13 8.34 13 10C13 10.35 12.94 10.69 12.83 11M7 10C7 8.34 8.34 7 10 7M10 13C8.34 13 7 11.66 7 10"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="error-message">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle
                      cx="8"
                      cy="8"
                      r="7"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M8 4V8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <circle cx="8" cy="11" r="0.5" fill="currentColor" />
                  </svg>
                  {error}
                </div>
              )}

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Signing in..." : "Sign in"}
              </button>

              {/* <div className="divider-modern">
                <span>Or sign in with</span>
              </div>

              <div className="social-buttons">
                <button type="button" className="social-btn">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M18.17 8.36H10V11.82H14.71C14.36 13.5 12.87 14.64 10 14.64C6.73 14.64 4.09 12 4.09 8.73C4.09 5.46 6.73 2.82 10 2.82C11.45 2.82 12.73 3.36 13.73 4.27L16.36 1.64C14.82 0.27 12.82 -0.45 10 -0.45C4.48 -0.45 0 4.03 0 9.55C0 15.07 4.48 19.55 10 19.55C15.07 19.55 19.09 15.82 19.09 9.55C19.09 9.09 19.05 8.73 18.17 8.36Z"
                      fill="#4285F4"
                    />
                  </svg>
                  Google
                </button>
                <button type="button" className="social-btn">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M16.36 10.91C16.35 9.5 16.97 8.15 18.05 7.23C17.32 6.14 16.13 5.46 14.84 5.42C13.45 5.27 12.1 6.26 11.39 6.26C10.67 6.26 9.57 5.43 8.4 5.45C6.85 5.49 5.42 6.36 4.65 7.73C3.03 10.54 4.23 14.68 5.79 17C6.57 18.16 7.49 19.46 8.66 19.42C9.81 19.37 10.23 18.68 11.61 18.68C12.98 18.68 13.37 19.42 14.56 19.4C15.79 19.37 16.59 18.22 17.35 17.05C17.93 16.21 18.38 15.28 18.68 14.3C17.35 13.73 16.36 12.4 16.36 10.91Z"
                      fill="currentColor"
                    />
                    <path
                      d="M14.23 3.86C14.89 3.06 15.23 2.02 15.17 0.97C14.15 1.06 13.2 1.56 12.53 2.36C11.87 3.14 11.52 4.16 11.57 5.19C12.6 5.2 13.57 4.68 14.23 3.86Z"
                      fill="currentColor"
                    />
                  </svg>
                  Apple
                </button>
              </div> */}

              <div className="quick-login-section">
                <p className="quick-login-label">Quick login as:</p>
                <div className="role-buttons">
                  <button
                    type="button"
                    // className="role-btn admin-btn"
                    onClick={() => fillCredentials("admin")}
                  >
                    Admin
                  </button>
                  <button
                    type="button"
                    // className="role-btn hr-btn"
                    onClick={() => fillCredentials("hr")}
                  >
                    HR
                  </button>
                  <button
                    type="button"
                    // className="role-btn employee-btn"
                    onClick={() => fillCredentials("employee")}
                  >
                    Employee
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
