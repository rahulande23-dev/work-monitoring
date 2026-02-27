import { useState } from "react";
import "./EmployeePages.css";

const EmployeeAttendancePage = () => {
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkOutTime, setCheckOutTime] = useState(null);

  const [attendanceHistory] = useState([
    {
      date: "2026-02-25",
      checkIn: "09:00 AM",
      checkOut: "06:00 PM",
      hours: "9h 0m",
      status: "present",
    },
    {
      date: "2026-02-24",
      checkIn: "09:15 AM",
      checkOut: "06:30 PM",
      hours: "9h 15m",
      status: "present",
    },
    {
      date: "2026-02-23",
      checkIn: "09:00 AM",
      checkOut: "05:45 PM",
      hours: "8h 45m",
      status: "present",
    },
    {
      date: "2026-02-22",
      checkIn: "-",
      checkOut: "-",
      hours: "-",
      status: "absent",
    },
    {
      date: "2026-02-21",
      checkIn: "09:30 AM",
      checkOut: "06:15 PM",
      hours: "8h 45m",
      status: "present",
    },
  ]);

  const handleCheckIn = () => {
    const now = new Date();
    const time = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setCheckInTime(time);
    setIsCheckedIn(true);
  };

  const handleCheckOut = () => {
    const now = new Date();
    const time = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setCheckOutTime(time);
    setIsCheckedIn(false);
  };

  const stats = {
    presentDays: attendanceHistory.filter((a) => a.status === "present").length,
    totalDays: attendanceHistory.length,
    avgHours: "8h 45m",
  };

  return (
    <div className="employee-attendance-page">
      <div className="view-header">
        <div>
          <h1>Attendance</h1>
          <p className="view-subtitle">Mark your attendance and view history</p>
        </div>
      </div>

      <div className="content-area">
        {/* Today's Attendance Card */}
        <div className="attendance-today-card">
          <div className="attendance-today-header">
            <div>
              <h2>Today's Attendance</h2>
              <p className="today-date">Thursday, February 26, 2026</p>
            </div>
            <div className="attendance-status-badge">
              {isCheckedIn ? (
                <span className="status-active">Active</span>
              ) : checkOutTime ? (
                <span className="status-completed">Completed</span>
              ) : (
                <span className="status-pending">Not Marked</span>
              )}
            </div>
          </div>

          <div className="attendance-actions">
            <div className="attendance-time-card">
              <div className="time-label">Check In</div>
              <div className="time-value">{checkInTime || "--:--"}</div>
              {!isCheckedIn && !checkInTime && (
                <button className="btn-check-in" onClick={handleCheckIn}>
                  Check In
                </button>
              )}
            </div>

            <div className="attendance-divider"></div>

            <div className="attendance-time-card">
              <div className="time-label">Check Out</div>
              <div className="time-value">{checkOutTime || "--:--"}</div>
              {isCheckedIn && !checkOutTime && (
                <button className="btn-check-out" onClick={handleCheckOut}>
                  Check Out
                </button>
              )}
            </div>
          </div>

          {checkInTime && checkOutTime && (
            <div className="total-hours">
              <span>Total Hours Today:</span>
              <strong>9h 0m</strong>
            </div>
          )}
        </div>

        {/* Stats Cards */}
        <div className="attendance-stats-grid">
          <div className="attendance-stat-card">
            <div className="stat-icon-attendance green">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M22 11.08V12a10 10 0 11-5.93-9.14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M22 4L12 14.01l-3-3"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="stat-value-attendance">{stats.presentDays}</div>
              <div className="stat-label-attendance">Present Days</div>
            </div>
          </div>

          <div className="attendance-stat-card">
            <div className="stat-icon-attendance blue">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect
                  x="3"
                  y="4"
                  width="18"
                  height="18"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M16 2v4M8 2v4M3 10h18"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <div className="stat-value-attendance">{stats.totalDays}</div>
              <div className="stat-label-attendance">Total Days</div>
            </div>
          </div>

          <div className="attendance-stat-card">
            <div className="stat-icon-attendance orange">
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
            <div>
              <div className="stat-value-attendance">{stats.avgHours}</div>
              <div className="stat-label-attendance">Avg Hours</div>
            </div>
          </div>
        </div>

        {/* Attendance History */}
        <div className="attendance-history-card">
          <h3>Attendance History</h3>
          <div className="attendance-table">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Check In</th>
                  <th>Check Out</th>
                  <th>Hours</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendanceHistory.map((record, index) => (
                  <tr key={index}>
                    <td>{record.date}</td>
                    <td>{record.checkIn}</td>
                    <td>{record.checkOut}</td>
                    <td>{record.hours}</td>
                    <td>
                      <span
                        className={`status-badge-attendance ${record.status}`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeAttendancePage;
