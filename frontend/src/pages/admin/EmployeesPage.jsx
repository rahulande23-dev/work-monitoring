import { useState } from "react";
import { useAdmin } from "../../contexts/AdminContext";

const EmployeesPage = () => {
  const { employees, setEmployees } = useAdmin();
  const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    role: "employee",
  });

  const handleAddEmployee = (e) => {
    e.preventDefault();
    const initials = newEmployee.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
    const employee = {
      id: employees.length + 1,
      ...newEmployee,
      status: "active",
      avatar: initials,
      tasksAssigned: 0,
      tasksCompleted: 0,
      tasksInProgress: 0,
      tasksPending: 0,
      productivity: 0,
      lastActive: "Just now",
    };
    setEmployees([...employees, employee]);
    setNewEmployee({ name: "", email: "", role: "employee" });
    setShowEmployeeModal(false);
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to remove this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  // Filter employees based on search query
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.role.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="employees-view">
      <div className="view-header">
        <div>
          <h1>Employee Management</h1>
          <p className="view-subtitle">Manage and monitor your team members</p>
        </div>
        <button
          className="btn-primary"
          onClick={() => setShowEmployeeModal(true)}
        >
          + Add Employee
        </button>
      </div>

      <div className="content-area">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search employees by name, email, or role..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => setSearchQuery("")}>
              ×
            </button>
          )}
        </div>

        {filteredEmployees.length === 0 ? (
          <div className="empty-state">
            <p>No employees found matching "{searchQuery}"</p>
          </div>
        ) : (
          <div className="employees-grid">
            {filteredEmployees.map((emp) => (
              <div key={emp.id} className="employee-card">
                <div className="employee-card-header">
                  <div className="avatar-large">{emp.avatar}</div>
                  <span className={`status-indicator ${emp.status}`}></span>
                </div>
                <div className="employee-card-body">
                  <h3>{emp.name}</h3>
                  <p className="employee-email">{emp.email}</p>
                  <span className={`role-badge ${emp.role}`}>{emp.role}</span>
                </div>
                <div className="employee-card-stats">
                  <div className="stat-mini">
                    <span className="stat-mini-value">{emp.tasksAssigned}</span>
                    <span className="stat-mini-label">Assigned</span>
                  </div>
                  <div className="stat-mini">
                    <span className="stat-mini-value">
                      {emp.tasksCompleted}
                    </span>
                    <span className="stat-mini-label">Completed</span>
                  </div>
                  <div className="stat-mini">
                    <span className="stat-mini-value">{emp.productivity}%</span>
                    <span className="stat-mini-label">Productivity</span>
                  </div>
                </div>
                <div className="employee-card-footer">
                  <span className="last-active">
                    Last active: {emp.lastActive}
                  </span>
                  <button
                    className="btn-icon-danger"
                    onClick={() => handleDeleteEmployee(emp.id)}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Employee Modal */}
      {showEmployeeModal && (
        <div
          className="modal-backdrop"
          onClick={() => setShowEmployeeModal(false)}
        >
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Employee</h2>
              <button
                className="modal-close"
                onClick={() => setShowEmployeeModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleAddEmployee}>
              <div className="modal-body">
                <div className="form-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter full name"
                    value={newEmployee.name}
                    onChange={(e) =>
                      setNewEmployee({ ...newEmployee, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    value={newEmployee.email}
                    onChange={(e) =>
                      setNewEmployee({ ...newEmployee, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Role</label>
                  <select
                    value={newEmployee.role}
                    onChange={(e) =>
                      setNewEmployee({ ...newEmployee, role: e.target.value })
                    }
                  >
                    <option value="employee">Employee</option>
                    <option value="hr">HR</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowEmployeeModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Add Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeesPage;
