import { useState } from "react";
import { useAdmin } from "../../contexts/AdminContext";
import AssignTaskModal from "../../components/AssignTaskModal";

const TasksPage = () => {
  const { employees, tasks, setTasks } = useAdmin();
  const [showTaskModal, setShowTaskModal] = useState(false);

  const handleAddTask = (taskData) => {
    const assignedEmployee = employees.find(
      (emp) => emp.name === taskData.assignedTo,
    );
    const task = {
      id: tasks.length + 1,
      ...taskData,
      assignedBy: "Admin",
      status: "todo",
      createdDate: new Date().toISOString().split("T")[0],
      avatar: assignedEmployee?.avatar || "?",
      progress: 0,
      timeSpent: "0h",
    };
    setTasks([...tasks, task]);
    setShowTaskModal(false);
  };

  const handleDeleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  const handleUpdateTaskStatus = (id, newStatus) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status: newStatus,
              progress:
                newStatus === "done"
                  ? 100
                  : newStatus === "in-progress"
                    ? 50
                    : 0,
            }
          : task,
      ),
    );
  };

  return (
    <div className="tasks-view">
      <div className="view-header">
        <div>
          <h1>Task Management</h1>
          <p className="view-subtitle">
            Assign and track tasks across your team
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowTaskModal(true)}>
          + Create Task
        </button>
      </div>

      <div className="content-area">
        <div className="tasks-table">
          <table>
            <thead>
              <tr>
                <th>Task</th>
                <th>Assigned To</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Progress</th>
                <th>Due Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <div className="task-cell">
                      <div className="task-cell-title">{task.title}</div>
                      <div className="task-cell-desc">{task.description}</div>
                    </div>
                  </td>
                  <td>
                    <div className="assignee-cell">
                      <div className="avatar-tiny">{task.avatar}</div>
                      <span>{task.assignedTo}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`priority-tag ${task.priority}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    <select
                      className={`status-select ${task.status}`}
                      value={task.status}
                      onChange={(e) =>
                        handleUpdateTaskStatus(task.id, e.target.value)
                      }
                    >
                      <option value="todo">To Do</option>
                      <option value="in-progress">In Progress</option>
                      <option value="done">Done</option>
                    </select>
                  </td>
                  <td>
                    <div className="progress-cell">
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${task.progress}%` }}
                        ></div>
                      </div>
                      <span className="progress-text">{task.progress}%</span>
                    </div>
                  </td>
                  <td>
                    <span className="date-cell">{task.dueDate}</span>
                  </td>
                  <td>
                    <button
                      className="btn-icon"
                      onClick={() => handleDeleteTask(task.id)}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Task Modal */}
      {showTaskModal && (
        <AssignTaskModal
          employees={employees}
          tasks={tasks}
          onClose={() => setShowTaskModal(false)}
          onSubmit={handleAddTask}
        />
      )}
    </div>
  );
};

export default TasksPage;
