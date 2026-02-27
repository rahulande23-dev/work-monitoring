import { createContext, useContext, useState } from "react";

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within AdminProvider");
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      role: "employee",
      status: "active",
      avatar: "JD",
      tasksAssigned: 8,
      tasksCompleted: 5,
      tasksInProgress: 2,
      tasksPending: 1,
      productivity: 85,
      lastActive: "2 hours ago",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      role: "hr",
      status: "active",
      avatar: "JS",
      tasksAssigned: 6,
      tasksCompleted: 4,
      tasksInProgress: 2,
      tasksPending: 0,
      productivity: 92,
      lastActive: "30 mins ago",
    },
    {
      id: 3,
      name: "Bob Wilson",
      email: "bob@example.com",
      role: "employee",
      status: "inactive",
      avatar: "BW",
      tasksAssigned: 5,
      tasksCompleted: 2,
      tasksInProgress: 1,
      tasksPending: 2,
      productivity: 65,
      lastActive: "1 day ago",
    },
  ]);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Complete project documentation",
      description: "Write comprehensive docs for the new feature",
      assignedTo: "John Doe",
      assignedBy: "Admin",
      status: "in-progress",
      priority: "high",
      dueDate: "2026-02-20",
      createdDate: "2026-02-15",
      avatar: "JD",
      progress: 60,
      timeSpent: "4h 30m",
    },
    {
      id: 2,
      title: "Review code changes",
      description: "Review PR #234 for authentication module",
      assignedTo: "Jane Smith",
      assignedBy: "Admin",
      status: "done",
      priority: "medium",
      dueDate: "2026-02-18",
      createdDate: "2026-02-16",
      avatar: "JS",
      progress: 100,
      timeSpent: "2h 15m",
    },
    {
      id: 3,
      title: "Update database schema",
      description: "Add new tables for reporting module",
      assignedTo: "Bob Wilson",
      assignedBy: "Admin",
      status: "todo",
      priority: "high",
      dueDate: "2026-02-25",
      createdDate: "2026-02-17",
      avatar: "BW",
      progress: 0,
      timeSpent: "0h",
    },
    {
      id: 4,
      title: "Client meeting preparation",
      description: "Prepare slides and demo for client presentation",
      assignedTo: "John Doe",
      assignedBy: "Admin",
      status: "todo",
      priority: "medium",
      dueDate: "2026-02-22",
      createdDate: "2026-02-17",
      avatar: "JD",
      progress: 0,
      timeSpent: "0h",
    },
  ]);

  const value = {
    employees,
    setEmployees,
    tasks,
    setTasks,
  };

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
};
