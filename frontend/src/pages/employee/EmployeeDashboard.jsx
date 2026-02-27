import { useState } from "react";
import Navbar from "../../components/Navbar";
import { getUserData } from "../../utils/auth";
import "../admin/AdminDashboard.css";

const EmployeeDashboard = () => {
  const userData = getUserData();
  const [activeView, setActiveView] = useState("board");

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Complete project documentation",
      description: "Write comprehensive docs for the new feature",
      assignedTo: "Self",
      status: "in-progress",
      priority: "high",
      dueDate: "2026-02-20",
      avatar: "ME",
    },
    {
      id: 2,
      title: "Fix bug in login module",
      description: "Users unable to reset password",
      assignedTo: "Self",
      status: "todo",
      priority: "high",
      dueDate: "2026-02-19",
      avatar: "ME",
    },
    {
      id: 3,
      title: "Update UI components",
      description: "Implement new design system",
      assignedTo: "Self",
      status: "todo",
      priority: "medium",
      dueDate: "2026-02-25",
      avatar: "ME",
    },
    {
      id: 4,
      title: "Code review for PR #234",
      description: "Review authentication changes",
      assignedTo: "Self",
      status: "done",
      priority: "low",
      dueDate: "2026-02-17",
      avatar: "ME",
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
            <h2>My Workspace</h2>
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
              className={`nav-item ${activeView === "calendar" ? "active" : ""}`}
              onClick={() => setActiveView("calendar")}
            >
              <span className="nav-icon">📅</span>
              <span>Calendar</span>
            </button>
            <button
              className={`nav-item ${activeView === "activity" ? "active" : ""}`}
              onClick={() => setActiveView("activity")}
            >
              <span className="nav-icon">📊</span>
              <span>Activity</span>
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

          {activeView === "calendar" && (
            <div className="calendar-view">
              <div className="view-header">
                <div>
                  <h1>Calendar</h1>
                  <p className="view-subtitle">View your schedule</p>
                </div>
              </div>

              <div className="tasks-list">
                {tasks
                  .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
                  .map((task) => (
                    <div key={task.id} className="task-row">
                      <div className="task-row-left">
                        <span
                          className={`priority-indicator ${task.priority}`}
                        ></span>
                        <div className="task-row-content">
                          <h4>{task.title}</h4>
                          <p>{task.description}</p>
                        </div>
                      </div>
                      <div className="task-row-right">
                        <select
                          className={`status-badge-select ${task.status}`}
                          value={task.status}
                          onChange={(e) =>
                            handleUpdateTaskStatus(task.id, e.target.value)
                          }
                        >
                          <option value="todo">To Do</option>
                          <option value="in-progress">In Progress</option>
                          <option value="done">Done</option>
                        </select>
                        <span className="task-due">📅 {task.dueDate}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {activeView === "activity" && (
            <div className="reports-view">
              <div className="view-header">
                <div>
                  <h1>My Activity</h1>
                  <p className="view-subtitle">Track your progress</p>
                </div>
              </div>

              <div className="metrics-grid">
                <div className="metric-card">
                  <div className="metric-value">{tasks.length}</div>
                  <div className="metric-label">Total Tasks</div>
                  <div className="metric-change neutral">Assigned to you</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">{doneTasks.length}</div>
                  <div className="metric-label">Completed</div>
                  <div className="metric-change positive">Great work!</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">{inProgressTasks.length}</div>
                  <div className="metric-label">In Progress</div>
                  <div className="metric-change neutral">Keep going</div>
                </div>
                <div className="metric-card">
                  <div className="metric-value">
                    {Math.round((doneTasks.length / tasks.length) * 100)}%
                  </div>
                  <div className="metric-label">Completion Rate</div>
                  <div className="metric-change positive">Above average</div>
                </div>
              </div>

              <div className="chart-placeholder">
                <h3>Recent Activity</h3>
                <div className="activity-timeline">
                  <div className="activity-item">
                    <div className="activity-dot done"></div>
                    <div className="activity-content">
                      <p>
                        <strong>Completed:</strong> Code review for PR #234
                      </p>
                      <small>2 hours ago</small>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-dot in-progress"></div>
                    <div className="activity-content">
                      <p>
                        <strong>Started:</strong> Complete project documentation
                      </p>
                      <small>5 hours ago</small>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="activity-dot todo"></div>
                    <div className="activity-content">
                      <p>
                        <strong>Assigned:</strong> Fix bug in login module
                      </p>
                      <small>1 day ago</small>
                    </div>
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

export default EmployeeDashboard;
