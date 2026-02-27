import { useState } from "react";
import Navbar from "../../components/Navbar";
import "../admin/AdminDashboard.css";

const HrDashboard = () => {
  const [activeView, setActiveView] = useState("board");

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Review team performance",
      description: "Quarterly review",
      assignedTo: "Self",
      status: "in-progress",
      priority: "high",
      dueDate: "2026-02-20",
      avatar: "ME",
    },
    {
      id: 2,
      title: "Approve budget requests",
      description: "Q1 budget planning",
      assignedTo: "Self",
      status: "todo",
      priority: "high",
      dueDate: "2026-02-22",
      avatar: "ME",
    },
    {
      id: 3,
      title: "Team meeting preparation",
      description: "Weekly sync agenda",
      assignedTo: "Self",
      status: "done",
      priority: "medium",
      dueDate: "2026-02-18",
      avatar: "ME",
    },
  ]);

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

  const handleUpdateTaskStatus = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    );
  };

  const todoTasks = tasks.filter((t) => t.status === "todo");
  const inProgressTasks = tasks.filter((t) => t.status === "in-progress");
  const doneTasks = tasks.filter((t) => t.status === "done");

  return (
    <div className="admin-wrapper">
      <Navbar />
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="sidebar-header">
            <h2>HR View</h2>
          </div>
          <nav className="sidebar-nav">
            <button
              className={`nav-item ${activeView === "board" ? "active" : ""}`}
              onClick={() => setActiveView("board")}
            >
              <span className="nav-icon">📋</span>
              <span>My Tasks</span>
            </button>
            <button
              className={`nav-item ${activeView === "team" ? "active" : ""}`}
              onClick={() => setActiveView("team")}
            >
              <span className="nav-icon">👥</span>
              <span>Team</span>
            </button>
            <button
              className={`nav-item ${activeView === "reports" ? "active" : ""}`}
              onClick={() => setActiveView("reports")}
            >
              <span className="nav-icon">📊</span>
              <span>Reports</span>
            </button>
          </nav>
        </aside>

        <main className="admin-main">
          {activeView === "board" && (
            <div className="board-view">
              <div className="view-header">
                <div>
                  <h1>My Tasks</h1>
                  <p className="view-subtitle">Manage your work</p>
                </div>
              </div>

              <div className="kanban-board">
                <div className="kanban-column">
                  <div className="column-header">
                    <h3>TO DO</h3>
                    <span className="task-count">{todoTasks.length}</span>
                  </div>
                  <div className="column-content">
                    {todoTasks.map((task) => (
                      <div key={task.id} className="task-card">
                        <div className="task-header">
                          <span
                            className={`priority-dot ${task.priority}`}
                          ></span>
                        </div>
                        <h4 className="task-title">{task.title}</h4>
                        <p className="task-description">{task.description}</p>
                        <div className="task-footer">
                          <div className="task-meta">
                            <span className="task-date">📅 {task.dueDate}</span>
                          </div>
                          <div className="task-avatar">{task.avatar}</div>
                        </div>
                        <select
                          className="task-status-select"
                          value={task.status}
                          onChange={(e) =>
                            handleUpdateTaskStatus(task.id, e.target.value)
                          }
                        >
                          <option value="todo">To Do</option>
                          <option value="in-progress">In Progress</option>
                          <option value="done">Done</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="kanban-column">
                  <div className="column-header">
                    <h3>IN PROGRESS</h3>
                    <span className="task-count">{inProgressTasks.length}</span>
                  </div>
                  <div className="column-content">
                    {inProgressTasks.map((task) => (
                      <div key={task.id} className="task-card">
                        <div className="task-header">
                          <span
                            className={`priority-dot ${task.priority}`}
                          ></span>
                        </div>
                        <h4 className="task-title">{task.title}</h4>
                        <p className="task-description">{task.description}</p>
                        <div className="task-footer">
                          <div className="task-meta">
                            <span className="task-date">📅 {task.dueDate}</span>
                          </div>
                          <div className="task-avatar">{task.avatar}</div>
                        </div>
                        <select
                          className="task-status-select"
                          value={task.status}
                          onChange={(e) =>
                            handleUpdateTaskStatus(task.id, e.target.value)
                          }
                        >
                          <option value="todo">To Do</option>
                          <option value="in-progress">In Progress</option>
                          <option value="done">Done</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="kanban-column">
                  <div className="column-header">
                    <h3>DONE</h3>
                    <span className="task-count">{doneTasks.length}</span>
                  </div>
                  <div className="column-content">
                    {doneTasks.map((task) => (
                      <div key={task.id} className="task-card done">
                        <div className="task-header">
                          <span
                            className={`priority-dot ${task.priority}`}
                          ></span>
                        </div>
                        <h4 className="task-title">{task.title}</h4>
                        <p className="task-description">{task.description}</p>
                        <div className="task-footer">
                          <div className="task-meta">
                            <span className="task-date">📅 {task.dueDate}</span>
                          </div>
                          <div className="task-avatar">{task.avatar}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === "team" && (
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
                      <span className={`role-badge ${member.role}`}>
                        {member.role}
                      </span>
                    </div>
                    <div className="team-stats">
                      <div className="stat-item">
                        <span className="stat-value">
                          {member.tasksAssigned}
                        </span>
                        <span className="stat-label">Assigned</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-value">
                          {member.tasksCompleted}
                        </span>
                        <span className="stat-label">Completed</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === "reports" && (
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
                      (teamMembers.reduce(
                        (sum, m) => sum + m.tasksCompleted,
                        0,
                      ) /
                        teamMembers.reduce(
                          (sum, m) => sum + m.tasksAssigned,
                          0,
                        )) *
                        100,
                    )}
                    %
                  </div>
                  <div className="metric-label">Completion Rate</div>
                  <div className="metric-change positive">
                    +8% from last week
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default HrDashboard;
