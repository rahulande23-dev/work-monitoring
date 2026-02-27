import { useState } from "react";
import { useAdmin } from "../../contexts/AdminContext";
import AssignTaskModal from "../../components/AssignTaskModal";
import "./ModernDashboard.css";

const DashboardOverview = () => {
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

  // Statistics
  const stats = {
    totalProjects: 12,
    activeTasks: tasks.filter((t) => t.status !== "done").length,
    teamCapacity: 84,
    timeLogged: "1,240h",
  };

  // Mock projects data
  const projects = [
    {
      id: 1,
      name: "Product Launch 2024",
      openTasks: 24,
      progress: 65,
      color: "#3B82F6",
    },
    {
      id: 2,
      name: "Brand Identity Redesign",
      openTasks: 12,
      progress: 88,
      color: "#A855F7",
    },
    {
      id: 3,
      name: "Mobile App Development",
      openTasks: 48,
      progress: 15,
      color: "#F59E0B",
    },
    {
      id: 4,
      name: "Market Research",
      openTasks: 8,
      progress: 100,
      color: "#10B981",
    },
    {
      id: 5,
      name: "Website Redesign",
      openTasks: 16,
      progress: 42,
      color: "#EF4444",
    },
    {
      id: 6,
      name: "Customer Portal",
      openTasks: 20,
      progress: 55,
      color: "#8B5CF6",
    },
    {
      id: 7,
      name: "Analytics Dashboard",
      openTasks: 14,
      progress: 78,
      color: "#06B6D4",
    },
    {
      id: 8,
      name: "API Integration",
      openTasks: 10,
      progress: 30,
      color: "#F97316",
    },
  ];

  return (
    <div className="dashboard-modern">
      <div className="view-header-modern">
        <div>
          <h1>Tasks Overview</h1>
          {/* <p className="view-subtitle-modern">
            Welcome back, Alex. Here's what's happening today.
          </p> */}
        </div>
        <div className="header-actions-modern">
          {/* <button className="btn-filter">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 4h12M4 8h8M6 12h4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            Filter
          </button> */}
          <button
            className="btn-primary-modern"
            onClick={() => setShowTaskModal(true)}
          >
            + New Project
          </button>
        </div>
      </div>

      <div className="dashboard-content-modern">
        {/* Stats Cards */}
        <div className="stats-grid-modern">
          <div className="stat-card-modern">
            <div className="stat-icon-modern blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 7h18M3 12h18M3 17h18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="stat-content-modern">
              <div className="stat-value-modern">{stats.totalProjects}</div>
              <div className="stat-label-modern">Total Tasks</div>
              <div className="stat-change-modern positive">+2.4%</div>
            </div>
          </div>

          <div className="stat-card-modern">
            <div className="stat-icon-modern green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M9 11l3 3L22 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="stat-content-modern">
              <div className="stat-value-modern">{stats.activeTasks}</div>
              <div className="stat-label-modern">Active Tasks</div>
              <div className="stat-change-modern positive">+12%</div>
            </div>
          </div>

          <div className="stat-card-modern">
            <div className="stat-icon-modern purple">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="stat-content-modern">
              <div className="stat-value-modern">{stats.teamCapacity}%</div>
              <div className="stat-label-modern">Team Capacity</div>
              <div className="stat-change-modern negative">-3.1%</div>
            </div>
          </div>

          <div className="stat-card-modern">
            <div className="stat-icon-modern orange">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M12 6v6l4 2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="stat-content-modern">
              <div className="stat-value-modern">{stats.timeLogged}</div>
              <div className="stat-label-modern">Time Logged</div>
              <div className="stat-change-modern positive">+8.2%</div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="main-grid-modern">
          {/* Active Tasks */}
          <div className="projects-section-modern">
            <div className="section-header-modern">
              <h2>Active Tasks</h2>
              <button className="btn-link-modern">View All</button>
            </div>

            <div className="projects-grid-modern">
              {projects.map((project) => (
                <div key={project.id} className="project-card-modern">
                  <h3 className="project-title-modern">{project.name}</h3>
                  <p className="project-tasks-modern">
                    {project.openTasks} open tasks
                  </p>
                  <div className="project-progress-modern">
                    <div className="progress-header-modern">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="progress-bar-modern">
                      <div
                        className="progress-fill-modern"
                        style={{
                          width: `${project.progress}%`,
                          backgroundColor: project.color,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Tasks */}
            <div className="recent-tasks-section">
              <div className="section-header-modern">
                <h2>Recent Tasks</h2>
                <button className="btn-link-modern">→</button>
              </div>
              <div className="tasks-list-modern">
                {tasks.slice(0, 3).map((task) => (
                  <div key={task.id} className="task-item-modern">
                    {/* <input type="checkbox" className="task-checkbox-modern" /> */}
                    <div className="task-info-modern">
                      <div className="task-title-modern">{task.title}</div>
                      <div className="task-meta-modern">
                        {task.description} • Due {task.dueDate}
                      </div>
                    </div>
                    <span className={`priority-badge-modern ${task.priority}`}>
                      {task.priority.toUpperCase()}
                    </span>
                    <div className="task-avatar-modern">{task.avatar}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="sidebar-modern">
            {/* Team Section */}
            <div className="team-section-modern">
              <div className="section-header-modern">
                <h3>Team</h3>
                <button className="btn-link-modern">Manage</button>
              </div>
              <div className="team-list-modern">
                {employees.slice(0, 4).map((emp) => (
                  <div key={emp.id} className="team-member-modern">
                    <div className="member-avatar-modern">{emp.avatar}</div>
                    <div className="member-info-modern">
                      <div className="member-name-modern">{emp.name}</div>
                      <div className="member-role-modern">{emp.role}</div>
                    </div>
                    <div className="member-status-modern active"></div>
                  </div>
                ))}
              </div>
              <button className="btn-invite-modern">+ Invite Team</button>
            </div>

            {/* Schedule Section */}
            {/* <div className="schedule-section-modern">
              <div className="section-header-modern">
                <h3>Schedule</h3>
                <span className="schedule-month-modern">August 2024</span>
              </div>
              <div className="calendar-mini-modern">
                <div className="calendar-days-modern">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                    <div key={i} className="calendar-day-label-modern">
                      {day}
                    </div>
                  ))}
                </div>
                <div className="calendar-dates-modern">
                  {[21, 22, 23, 24, 25, 26, 27].map((date) => (
                    <div
                      key={date}
                      className={`calendar-date-modern ${date === 24 ? "active" : ""}`}
                    >
                      {date}
                    </div>
                  ))}
                </div>
              </div>
              <div className="schedule-event-modern">
                <div className="event-indicator-modern"></div>
                <div className="event-info-modern">
                  <div className="event-title-modern">Sprint Review</div>
                  <div className="event-time-modern">9:00 AM - 11:30 AM</div>
                </div>
              </div>
            </div> */}
          </div>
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

export default DashboardOverview;
