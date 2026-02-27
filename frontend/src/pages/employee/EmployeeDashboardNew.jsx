import { useState } from "react";
import { getUserData } from "../../utils/auth";
import "./EmployeePages.css";

const EmployeeDashboardNew = () => {
  const userData = getUserData();
  const userName = userData?.email?.split("@")[0] || "User";

  const [activeTab, setActiveTab] = useState("all");

  const [tasks] = useState([
    {
      id: 1,
      title: "Prepare Weekly Report",
      description: "Data team needs completed",
      priority: "urgent",
      deadline: "May 24, 2024",
      status: "pending",
      // icon: "📄",
      // color: "#5B7FFF",
    },
    {
      id: 2,
      title: "Client Follow-up",
      description: "Team 6 request client plan at",
      priority: "high",
      deadline: "May 25, 2024",
      status: "in-progress",
      // icon: "💼",
      // color: "#F59E0B",
    },
    {
      id: 3,
      title: "Review Design Mockups",
      description: "UI/UX team design review",
      priority: "medium",
      deadline: "May 27, 2024",
      status: "pending",
      // icon: "🎨",
      // color: "#8B5CF6",
    },
    {
      id: 4,
      title: "Complete Project Documentation",
      description: "Final documentation review",
      priority: "medium",
      deadline: "May 28, 2024",
      status: "completed",
      // icon: "📋",
      // color: "#10B981",
    },
  ]);

  const upcomingDeadlines = [
    {
      id: 1,
      title: "Prepare Weekly Report",
      description: "Data team needs completed",
      date: "May 24",
      // icon: "📄",
      // color: "#5B7FFF",
    },
    {
      id: 2,
      title: "Client Follow-up",
      description: "Team 6 request client plan at",
      date: "May 25",
      // icon: "💼",
      // color: "#F59E0B",
    },
  ];

  const recentActivity = [
    {
      id: 1,
      action: "You completed",
      task: "Complete Project Documentation",
      time: "1 hr ago",
      avatar: userName.charAt(0),
    },
    {
      id: 2,
      action: "Mark assigned you a new task",
      task: "Prepare Weekly Report",
      time: "3 hrs ago",
      avatar: "M",
    },
    {
      id: 3,
      action: "You clocked in",
      task: "9:00 AM",
      time: "9:00 AM",
      avatar: userName.charAt(0),
    },
  ];

  const taskCounts = {
    all: tasks.length,
    pending: tasks.filter((t) => t.status === "pending").length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  const filteredTasks =
    activeTab === "all"
      ? tasks
      : tasks.filter((t) => {
          if (activeTab === "pending") return t.status === "pending";
          if (activeTab === "in-progress") return t.status === "in-progress";
          if (activeTab === "completed") return t.status === "completed";
          return true;
        });

  return (
    <div className="employee-dashboard-new">
      {/* Hero Banner */}
      <div className="hero-banner-modern">
        <div className="hero-content-modern">
          <h1 className="hero-title-modern">Good Morning {userName}</h1>
          <p className="hero-subtitle-modern">
            Here is a quick overview of your work for today!
          </p>
          <button className="btn-view-all-hero">View All ›</button>
        </div>
        <div className="hero-illustration-modern">
          <svg
            viewBox="0 0 300 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse
              cx="150"
              cy="185"
              rx="80"
              ry="10"
              fill="#E0E7FF"
              opacity="0.5"
            />
            <rect
              x="100"
              y="130"
              width="100"
              height="60"
              rx="3"
              fill="#F3F4F6"
            />
            <rect
              x="105"
              y="135"
              width="90"
              height="45"
              rx="2"
              fill="#FFFFFF"
            />
            <rect
              x="110"
              y="140"
              width="80"
              height="35"
              fill="#5B7FFF"
              opacity="0.1"
            />
            <rect x="85" y="190" width="130" height="5" rx="2" fill="#D1D5DB" />
            <circle cx="150" cy="90" r="25" fill="#FFD4A3" />
            <path
              d="M150 115 Q135 140 125 155 L175 155 Q165 140 150 115Z"
              fill="#5B7FFF"
            />
            <path
              d="M130 90 Q130 70 145 67 Q155 65 165 67 Q180 70 180 90 L180 98 Q180 112 150 115 Q120 112 120 98 Z"
              fill="#2D3748"
            />
            <path
              d="M125 125 Q110 135 105 145"
              stroke="#FFD4A3"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M175 125 Q190 135 195 145"
              stroke="#FFD4A3"
              strokeWidth="8"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-main-grid">
        {/* Left Column */}
        <div className="dashboard-left-column">
          {/* Task Overview */}
          <div className="task-overview-card">
            <div className="card-header-modern">
              <h2>Task Overview</h2>
              <div className="header-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>

            {/* Task Tabs */}
            <div className="task-tabs">
              <button
                className={`task-tab ${activeTab === "all" ? "active" : ""}`}
                onClick={() => setActiveTab("all")}
              >
                All
              </button>
              <button
                className={`task-tab ${activeTab === "pending" ? "active" : ""}`}
                onClick={() => setActiveTab("pending")}
              >
                 {taskCounts.pending} Pending
              </button>
              <button
                className={`task-tab ${activeTab === "in-progress" ? "active" : ""}`}
                onClick={() => setActiveTab("in-progress")}
              >
                 {taskCounts.inProgress} In Progress
              </button>
              <button
                className={`task-tab ${activeTab === "completed" ? "active" : ""}`}
                onClick={() => setActiveTab("completed")}
              >
                Completed
              </button>
            </div>

            {/* Task List */}
            <div className="task-list-modern">
              <div className="task-list-header">
                <span>Task</span>
                <span>Priority</span>
                <span>Deadline</span>
                <span>Status</span>
              </div>
              {filteredTasks.map((task) => (
                <div key={task.id} className="task-item-modern">
                  <div className="task-info-col">
                    <div
                      className="task-icon-modern"
                      style={{ backgroundColor: task.color }}
                    >
                      {task.icon}
                    </div>
                    <div className="task-details">
                      <h4>{task.title}</h4>
                      <p>{task.description}</p>
                    </div>
                  </div>
                  <div className="task-priority-col">
                    <span className={`priority-badge-modern ${task.priority}`}>
                      {task.priority === "urgent"
                        ? " Urgent"
                        : task.priority === "high"
                          ? " High"
                          : " Medium"}
                    </span>
                  </div>
                  <div className="task-deadline-col">{task.deadline}</div>
                  <div className="task-status-col">
                    <span className={`status-badge-modern ${task.status}`}>
                      {task.status === "pending"
                        ? "Pending"
                        : task.status === "in-progress"
                          ? "In progress"
                          : "Completed"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Overall Progress */}
            <div className="overall-progress">
              <span>Overall Progress</span>
              <div className="progress-bar-container">
                <div className="progress-bar-modern">
                  <div
                    className="progress-fill-modern"
                    style={{ width: "62%" }}
                  ></div>
                </div>
                <span className="progress-percentage">62%</span>
              </div>
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="upcoming-deadlines-card">
            <div className="card-header-modern">
              <h2>Upcoming Deadlines</h2>
              <div className="header-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <div className="deadlines-list">
              {upcomingDeadlines.map((item) => (
                <div key={item.id} className="deadline-item">
                  <div
                    className="deadline-icon"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.icon}
                  </div>
                  <div className="deadline-info">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                  <div className="deadline-date">{item.date}</div>
                  <button className="btn-menu-dots">⋮</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="dashboard-right-column">
          {/* Productivity Overview */}
          <div className="productivity-card">
            <div className="card-header-modern">
              <h3>Productivity Overview</h3>
              <button className="btn-calendar">📅 ›</button>
            </div>
            <div className="calendar-mini">
              <div className="calendar-days">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, i) => (
                  <div key={i} className="calendar-day-item">
                    <span className="day-label">{day}</span>
                    <span className={`day-number ${i === 2 ? "active" : ""}`}>
                      {22 + i}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Weekly Activity */}
          <div className="weekly-activity-card">
            <h3>Weekly Activity</h3>
            <div className="activity-chart">
              <svg viewBox="0 0 300 120" fill="none">
                <defs>
                  <linearGradient
                    id="activityGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#5B7FFF" stopOpacity="0.3" />
                    <stop
                      offset="100%"
                      stopColor="#5B7FFF"
                      stopOpacity="0.05"
                    />
                  </linearGradient>
                </defs>
                <path
                  d="M 10 80 L 50 60 L 90 70 L 130 45 L 170 55 L 210 35 L 250 40 L 290 30"
                  stroke="#5B7FFF"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M 10 80 L 50 60 L 90 70 L 130 45 L 170 55 L 210 35 L 250 40 L 290 30 L 290 120 L 10 120 Z"
                  fill="url(#activityGradient)"
                />
                <circle cx="50" cy="60" r="4" fill="#5B7FFF" />
                <circle cx="90" cy="70" r="4" fill="#5B7FFF" />
                <circle cx="130" cy="45" r="4" fill="#5B7FFF" />
                <circle cx="170" cy="55" r="4" fill="#5B7FFF" />
                <circle cx="210" cy="35" r="4" fill="#5B7FFF" />
                <circle cx="250" cy="40" r="4" fill="#5B7FFF" />
                <circle
                  cx="290"
                  cy="30"
                  r="5"
                  fill="#5B7FFF"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
              </svg>
              <div className="chart-labels">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                  (day) => (
                    <span key={day}>{day}</span>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Upcoming Deadlines Sidebar */}
          <div className="deadlines-sidebar-card">
            <h3>Upcoming Deadlines</h3>
            <div className="deadlines-sidebar-list">
              {upcomingDeadlines.map((item) => (
                <div key={item.id} className="deadline-sidebar-item">
                  <div
                    className="deadline-sidebar-icon"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.icon}
                  </div>
                  <div className="deadline-sidebar-info">
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                  <div className="deadline-sidebar-date">{item.date}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="recent-activity-card">
            <h3>Recent Activity</h3>
            <div className="activity-list">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="activity-item">
                  <div className="activity-avatar">{activity.avatar}</div>
                  <div className="activity-content">
                    <p>
                      <strong>{activity.action}</strong>
                    </p>
                    <p className="activity-task">{activity.task}</p>
                  </div>
                  <span className="activity-time">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboardNew;
