import { useState } from "react";
import "../admin/AdminDashboard.css";

const HrReportsPage = () => {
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
    <div className="reports-view">
      <div className="view-header">
        <div>
          <h1>Team Reports</h1>
          <p className="view-subtitle">Track team performance</p>
        </div>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-value">{teamMembers.length}</div>
          <div className="metric-label">Team Members</div>
          <div className="metric-change neutral">Active</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">
            {teamMembers.reduce((sum, m) => sum + m.tasksAssigned, 0)}
          </div>
          <div className="metric-label">Total Tasks</div>
          <div className="metric-change positive">+5 this week</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">
            {teamMembers.reduce((sum, m) => sum + m.tasksCompleted, 0)}
          </div>
          <div className="metric-label">Completed</div>
          <div className="metric-change positive">On track</div>
        </div>
        <div className="metric-card">
          <div className="metric-value">
            {Math.round(
              (teamMembers.reduce((sum, m) => sum + m.tasksCompleted, 0) /
                teamMembers.reduce((sum, m) => sum + m.tasksAssigned, 0)) *
                100,
            )}
            %
          </div>
          <div className="metric-label">Completion Rate</div>
          <div className="metric-change positive">+8% from last week</div>
        </div>
      </div>
    </div>
  );
};

export default HrReportsPage;
