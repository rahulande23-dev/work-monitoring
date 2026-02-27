import { useState } from "react";
import "./EmployeePages.css";

const EmployeeTasksPage = () => {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Complete project documentation",
      description: "Write comprehensive docs for the new feature",
      status: "in-progress",
      priority: "high",
      dueDate: "2026-02-28",
      assignedBy: "John Manager",
    },
    {
      id: 2,
      title: "Fix bug in login module",
      description: "Users unable to reset password",
      status: "todo",
      priority: "high",
      dueDate: "2026-02-26",
      assignedBy: "Sarah Lead",
    },
    {
      id: 3,
      title: "Update UI components",
      description: "Implement new design system",
      status: "todo",
      priority: "medium",
      dueDate: "2026-03-01",
      assignedBy: "John Manager",
    },
    {
      id: 4,
      title: "Code review for PR #234",
      description: "Review authentication changes",
      status: "done",
      priority: "low",
      dueDate: "2026-02-25",
      assignedBy: "Sarah Lead",
    },
    {
      id: 5,
      title: "Database optimization",
      description: "Improve query performance",
      status: "todo",
      priority: "medium",
      dueDate: "2026-03-05",
      assignedBy: "John Manager",
    },
  ]);

  const [filter, setFilter] = useState("all");

  const handleStatusChange = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "all") return true;
    return task.status === filter;
  });

  return (
    <div className="employee-tasks-page">
      <div className="view-header">
        <div>
          <h1>My Tasks</h1>
          <p className="view-subtitle">Manage and update your assigned tasks</p>
        </div>
      </div>

      <div className="content-area">
        {/* Filter Tabs */}
        <div className="filter-tabs-employee">
          <button
            className={`filter-tab-employee ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All Tasks ({tasks.length})
          </button>
          <button
            className={`filter-tab-employee ${filter === "todo" ? "active" : ""}`}
            onClick={() => setFilter("todo")}
          >
            To Do ({tasks.filter((t) => t.status === "todo").length})
          </button>
          <button
            className={`filter-tab-employee ${filter === "in-progress" ? "active" : ""}`}
            onClick={() => setFilter("in-progress")}
          >
            In Progress (
            {tasks.filter((t) => t.status === "in-progress").length})
          </button>
          <button
            className={`filter-tab-employee ${filter === "done" ? "active" : ""}`}
            onClick={() => setFilter("done")}
          >
            Completed ({tasks.filter((t) => t.status === "done").length})
          </button>
        </div>

        {/* Tasks List */}
        <div className="tasks-container-employee">
          {filteredTasks.map((task) => (
            <div key={task.id} className="task-card-employee">
              <div className="task-card-header-employee">
                <div className="task-card-title-employee">
                  <h3>{task.title}</h3>
                  <span className={`priority-badge-employee ${task.priority}`}>
                    {task.priority}
                  </span>
                </div>
                <select
                  className={`status-select-employee ${task.status}`}
                  value={task.status}
                  onChange={(e) => handleStatusChange(task.id, e.target.value)}
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <p className="task-card-description-employee">
                {task.description}
              </p>
              <div className="task-card-footer-employee">
                <div className="task-card-meta-employee">
                  <span className="meta-item-employee">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect
                        x="2"
                        y="3"
                        width="12"
                        height="11"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M11 2v2M5 2v2M2 7h12"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    Due: {task.dueDate}
                  </span>
                  <span className="meta-item-employee">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <circle
                        cx="8"
                        cy="5"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M2 14c0-2.21 2.69-4 6-4s6 1.79 6 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    {task.assignedBy}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmployeeTasksPage;
