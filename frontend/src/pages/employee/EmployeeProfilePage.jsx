import { useState } from "react";
import "./EmployeePages.css";

const EmployeeProfilePage = () => {
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [profile] = useState({
    name: "Alex Rivera",
    email: "alex.rivera@company.com",
    employeeId: "EMP-2024-001",
    department: "Engineering",
    position: "Senior Developer",
    joinDate: "January 15, 2024",
    phone: "+1 (555) 123-4567",
    location: "New York, USA",
  });

  const handlePasswordChange = (e) => {
    e.preventDefault();
    // Handle password change logic
    console.log("Password change requested");
    setIsEditingPassword(false);
    setPasswordData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="employee-profile-page">
      <div className="view-header">
        <div>
          <h1>Profile</h1>
          <p className="view-subtitle">
            View and manage your personal information
          </p>
        </div>
      </div>

      <div className="content-area">
        <div className="profile-grid">
          {/* Profile Info Card */}
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar-large">
                {profile.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div className="profile-header-info">
                <h2>{profile.name}</h2>
                <p className="profile-position">{profile.position}</p>
                <span className="profile-id-badge">{profile.employeeId}</span>
              </div>
            </div>

            <div className="profile-details">
              <div className="profile-detail-item">
                <div className="detail-label">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2 4h12c.55 0 1 .45 1 1v6c0 .55-.45 1-1 1H2c-.55 0-1-.45-1-1V5c0-.55.45-1 1-1z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M14 4L8 9L2 4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Email
                </div>
                <div className="detail-value">{profile.email}</div>
              </div>

              <div className="profile-detail-item">
                <div className="detail-label">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M14.5 11.5v2a1 1 0 01-1.09 1A10.5 10.5 0 012 3.59 1 1 0 013 2.5h2a1 1 0 011 .86 6.5 6.5 0 00.35 1.4 1 1 0 01-.23 1.05l-.85.85a8 8 0 003.87 3.87l.85-.85a1 1 0 011.05-.23 6.5 6.5 0 001.4.35 1 1 0 01.86 1z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                  Phone
                </div>
                <div className="detail-value">{profile.phone}</div>
              </div>

              <div className="profile-detail-item">
                <div className="detail-label">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M13 6.5c0 3.5-5 7.5-5 7.5S3 10 3 6.5C3 3.5 5.24 1 8 1s5 2.5 5 5.5z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="8"
                      cy="6.5"
                      r="1.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                  Location
                </div>
                <div className="detail-value">{profile.location}</div>
              </div>

              <div className="profile-detail-item">
                <div className="detail-label">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M14 2H2v12h12V2z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M11 1v2M5 1v2M2 6h12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  Join Date
                </div>
                <div className="detail-value">{profile.joinDate}</div>
              </div>

              <div className="profile-detail-item">
                <div className="detail-label">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M2 14h12M2 10h12M2 6h12M2 2h12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  Department
                </div>
                <div className="detail-value">{profile.department}</div>
              </div>
            </div>
          </div>

          {/* Change Password Card */}
          <div className="password-card">
            <div className="password-card-header">
              <h3>Security</h3>
              {!isEditingPassword && (
                <button
                  className="btn-edit-password"
                  onClick={() => setIsEditingPassword(true)}
                >
                  Change Password
                </button>
              )}
            </div>

            {isEditingPassword ? (
              <form onSubmit={handlePasswordChange} className="password-form">
                <div className="form-group-profile">
                  <label>Current Password</label>
                  <input
                    type="password"
                    value={passwordData.currentPassword}
                    onChange={(e) =>
                      setPasswordData({
                        ...passwordData,
                        currentPassword: e.target.value,
                      })
                    }
                    placeholder="Enter current password"
                    required
                  />
                </div>

                <div className="form-group-profile">
                  <label>New Password</label>
                  <input
                    type="password"
                    value={passwordData.newPassword}
                    onChange={(e) =>
                      setPasswordData({
                        ...passwordData,
                        newPassword: e.target.value,
                      })
                    }
                    placeholder="Enter new password"
                    required
                  />
                </div>

                <div className="form-group-profile">
                  <label>Confirm New Password</label>
                  <input
                    type="password"
                    value={passwordData.confirmPassword}
                    onChange={(e) =>
                      setPasswordData({
                        ...passwordData,
                        confirmPassword: e.target.value,
                      })
                    }
                    placeholder="Confirm new password"
                    required
                  />
                </div>

                <div className="password-form-actions">
                  <button
                    type="button"
                    className="btn-cancel-password"
                    onClick={() => {
                      setIsEditingPassword(false);
                      setPasswordData({
                        currentPassword: "",
                        newPassword: "",
                        confirmPassword: "",
                      });
                    }}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-save-password">
                    Update Password
                  </button>
                </div>
              </form>
            ) : (
              <div className="password-info">
                <div className="password-info-icon">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      stroke="#3B82F6"
                      strokeWidth="2"
                    />
                    <path
                      d="M24 16v8M24 32h.01"
                      stroke="#3B82F6"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <p className="password-info-text">
                  Keep your account secure by using a strong password and
                  changing it regularly.
                </p>
                <div className="password-last-changed">
                  Last changed: January 15, 2026
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfilePage;
