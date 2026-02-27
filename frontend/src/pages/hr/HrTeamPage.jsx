import { useState } from "react";
import "../admin/AdminDashboard.css";

const HrTeamPage = () => {
  const [teamMembers] = useState([
    {
      id: 1,
      name: "John Doe",
      role: "employee",
      tasksAssigned: 5,
      tasksCompleted: 3,
      avatar: "JD",
    },
    {
      id: 2,
      name: "Bob Wilson",
      role: "employee",
      tasksAssigned: 4,
      tasksCompleted: 2,
      avatar: "BW",
    },
  ]);

  return (
    <div className="users-view">
      <div className="view-header">
        <div>
          <h1>Team Overview</h1>
          <p className="view-subtitle">Monitor team performance</p>
        </div>
      </div>

      <div className="users-grid">
        {teamMembers.map((member) => (
          <div key={member.id} className="user-card">
            <div className="user-avatar-large">{member.avatar}</div>
            <h3>{member.name}</h3>
            <div className="user-badges">
              <span className={`role-badge ${member.role}`}>{member.role}</span>
            </div>
            <div className="team-stats">
              <div className="stat-item">
                <span className="stat-value">{member.tasksAssigned}</span>
                <span className="stat-label">Assigned</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">{member.tasksCompleted}</span>
                <span className="stat-label">Completed</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HrTeamPage;
