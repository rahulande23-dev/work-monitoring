import { useState, useEffect } from "react";
import "./AssignTaskModal.css";

const AssignTaskModal = ({ employees, tasks, onClose, onSubmit }) => {
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    assignedTo: "",
    priority: "medium",
    dueDate: "",
  });

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  // Get incomplete tasks for selected employee
  const getEmployeeIncompleteTasks = (employeeName) => {
    return tasks.filter(
      (task) => task.assignedTo === employeeName && task.status !== "done",
    );
  };

  // Filter employees based on search query
  const filteredEmployees = employees.filter((emp) => {
    const query = searchQuery.toLowerCase();
    return (
      emp.status === "active" &&
      (emp.name.toLowerCase().includes(query) ||
        emp.id.toString().includes(query) ||
        emp.email.toLowerCase().includes(query))
    );
  });

  // Handle employee selection from suggestions
  const handleEmployeeSelect = (employee) => {
    setSearchQuery(employee.name);
    setNewTask({ ...newTask, assignedTo: employee.name });
    setSelectedEmployee(employee.name);
    setShowSuggestions(false);
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setShowSuggestions(true);
    if (!value) {
      setSelectedEmployee("");
      setNewTask({ ...newTask, assignedTo: "" });
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(newTask);
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      onWheel={(e) => e.stopPropagation()}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Assign New Task</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-grid">
              <div className="form-field">
                <label>Task Title</label>
                <input
                  type="text"
                  placeholder="Enter task title"
                  value={newTask.title}
                  onChange={(e) =>
                    setNewTask({ ...newTask, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-field">
                <label>Assign To</label>
                <div className="search-container">
                  <input
                    type="text"
                    placeholder="Search by name, ID, or email..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={() => setShowSuggestions(true)}
                    required
                  />
                  {showSuggestions && searchQuery && (
                    <div className="suggestions-dropdown">
                      {filteredEmployees.length > 0 ? (
                        filteredEmployees.map((emp) => (
                          <div
                            key={emp.id}
                            className="suggestion-item"
                            onClick={() => handleEmployeeSelect(emp)}
                          >
                            <div className="suggestion-avatar">
                              {emp.avatar}
                            </div>
                            <div className="suggestion-info">
                              <div className="suggestion-name">{emp.name}</div>
                              <div className="suggestion-meta">
                                ID: {emp.id} • {emp.email}
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="no-results">No employees found</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="form-field">
              <label>Description</label>
              <textarea
                placeholder="Add task description"
                value={newTask.description}
                onChange={(e) =>
                  setNewTask({ ...newTask, description: e.target.value })
                }
                rows="2"
              />
            </div>

            {/* Show incomplete tasks for selected employee */}
            {selectedEmployee && (
              <div className="employee-tasks-section">
                <div className="section-header-small">
                  <h4>Current Tasks for {selectedEmployee}</h4>
                  <span className="task-count-badge">
                    {getEmployeeIncompleteTasks(selectedEmployee).length}{" "}
                    incomplete
                  </span>
                </div>
                <div className="employee-tasks-list">
                  {getEmployeeIncompleteTasks(selectedEmployee).length > 0 ? (
                    getEmployeeIncompleteTasks(selectedEmployee).map((task) => (
                      <div key={task.id} className="mini-task-card">
                        <div className="mini-task-header">
                          <span
                            className={`mini-priority ${task.priority}`}
                          ></span>
                          <span className="mini-task-title">{task.title}</span>
                        </div>
                        <div className="mini-task-footer">
                          <span className={`mini-status ${task.status}`}>
                            {task.status === "todo" ? "To Do" : "In Progress"}
                          </span>
                          <span className="mini-due">Due: {task.dueDate}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="no-tasks-message">
                      ✓ No incomplete tasks - Ready for new assignment
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="form-row">
              <div className="form-field">
                <label>Priority</label>
                <select
                  value={newTask.priority}
                  onChange={(e) =>
                    setNewTask({ ...newTask, priority: e.target.value })
                  }
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div className="form-field">
                <label>Due Date</label>
                <input
                  type="date"
                  value={newTask.dueDate}
                  onChange={(e) =>
                    setNewTask({ ...newTask, dueDate: e.target.value })
                  }
                  required
                />
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Assign Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssignTaskModal;
