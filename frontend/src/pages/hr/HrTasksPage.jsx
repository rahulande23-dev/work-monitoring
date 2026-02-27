import { useState } from "react";
import "../admin/AdminDashboard.css";

const HrTasksPage = () => {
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
                  <span className={`priority-dot ${task.priority}`}></span>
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
                  <span className={`priority-dot ${task.priority}`}></span>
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
                  <span className={`priority-dot ${task.priority}`}></span>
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
  );
};

export default HrTasksPage;
