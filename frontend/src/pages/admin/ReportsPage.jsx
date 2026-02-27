import { useAdmin } from "../../contexts/AdminContext";

const ReportsPage = () => {
  const { employees, tasks } = useAdmin();

  const stats = {
    totalTasks: tasks.length,
    completedTasks: tasks.filter((t) => t.status === "done").length,
    inProgressTasks: tasks.filter((t) => t.status === "in-progress").length,
    pendingTasks: tasks.filter((t) => t.status === "todo").length,
  };

  return (
    <div className="reports-view">
      <div className="view-header">
        <div>
          <h1>Reports & Analytics</h1>
          <p className="view-subtitle">
            Comprehensive insights and performance metrics
          </p>
        </div>
      </div>

      <div className="content-area">
        <div className="reports-grid">
          <div className="report-card">
            <h3>Task Completion Rate</h3>
            <div className="report-chart">
              <div className="completion-chart">
                <div className="chart-bar">
                  <div
                    className="bar-fill"
                    style={{
                      height: `${(stats.completedTasks / stats.totalTasks) * 100}%`,
                    }}
                  >
                    <span>
                      {Math.round(
                        (stats.completedTasks / stats.totalTasks) * 100,
                      )}
                      %
                    </span>
                  </div>
                </div>
                <span className="chart-label">Completed</span>
              </div>
              <div className="completion-chart">
                <div className="chart-bar">
                  <div
                    className="bar-fill in-progress"
                    style={{
                      height: `${(stats.inProgressTasks / stats.totalTasks) * 100}%`,
                    }}
                  >
                    <span>
                      {Math.round(
                        (stats.inProgressTasks / stats.totalTasks) * 100,
                      )}
                      %
                    </span>
                  </div>
                </div>
                <span className="chart-label">In Progress</span>
              </div>
              <div className="completion-chart">
                <div className="chart-bar">
                  <div
                    className="bar-fill pending"
                    style={{
                      height: `${(stats.pendingTasks / stats.totalTasks) * 100}%`,
                    }}
                  >
                    <span>
                      {Math.round(
                        (stats.pendingTasks / stats.totalTasks) * 100,
                      )}
                      %
                    </span>
                  </div>
                </div>
                <span className="chart-label">Pending</span>
              </div>
            </div>
          </div>

          <div className="report-card">
            <h3>Team Productivity</h3>
            <div className="productivity-list">
              {employees
                .sort((a, b) => b.productivity - a.productivity)
                .map((emp) => (
                  <div key={emp.id} className="productivity-item">
                    <div className="productivity-item-left">
                      <div className="avatar-tiny">{emp.avatar}</div>
                      <span>{emp.name}</span>
                    </div>
                    <div className="productivity-bar-container">
                      <div className="productivity-bar">
                        <div
                          className="productivity-bar-fill"
                          style={{ width: `${emp.productivity}%` }}
                        ></div>
                      </div>
                      <span className="productivity-percentage">
                        {emp.productivity}%
                      </span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
