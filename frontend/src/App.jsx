import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import EmployeeDashboardNew from "./pages/employee/EmployeeDashboardNew";
import EmployeeTasksPage from "./pages/employee/EmployeeTasksPage";
import EmployeeAttendancePage from "./pages/employee/EmployeeAttendancePage";
import EmployeeProfilePage from "./pages/employee/EmployeeProfilePage";
import EmployeeLayout from "./components/EmployeeLayout";
import HrDashboard from "./pages/hr/HrDashboard";
import AdminLayout from "./components/AdminLayout";
import DashboardOverview from "./pages/admin/DashboardOverview";
import EmployeesPage from "./pages/admin/EmployeesPage";
import TasksPage from "./pages/admin/TasksPage";
import ReportsPage from "./pages/admin/ReportsPage";
import Unauthorized from "./pages/auth/Unauthorized";
import ProtectedRoute from "./routes/ProtectedRoute";
import { AdminProvider } from "./contexts/AdminContext";
import { isAuthenticated, getUserRole } from "./utils/auth";
import useAutoLogout from "./utils/onAutoLogout";

// Component to handle default routing
function DefaultRoute() {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  const role = getUserRole();
  switch (role) {
    case "admin":
      return <Navigate to="/admin/dashboard" replace />;
    case "hr":
      return <Navigate to="/hr" replace />;
    case "employee":
      return <Navigate to="/employee/dashboard" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
}

// Component to handle login route
function LoginRoute() {
  if (!isAuthenticated()) {
    return <Login />;
  }

  const role = getUserRole();
  switch (role) {
    case "admin":
      return <Navigate to="/admin/dashboard" replace />;
    case "hr":
      return <Navigate to="/hr" replace />;
    case "employee":
      return <Navigate to="/employee/dashboard" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
}

function App() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    console.log("you are logged out");
    navigate("/login", { replace: true });
  };

  useAutoLogout(handleLogout);

  return (
    <Routes>
      <Route path="/login" element={<LoginRoute />} />
      <Route path="/signup" element={<Signup />} />

      {/* Employee routes */}
      <Route
        path="/employee"
        element={
          <ProtectedRoute requiredRole="employee">
            <EmployeeLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/employee/dashboard" replace />} />
        <Route path="dashboard" element={<EmployeeDashboardNew />} />
        <Route path="tasks" element={<EmployeeTasksPage />} />
        <Route path="attendance" element={<EmployeeAttendancePage />} />
        <Route path="profile" element={<EmployeeProfilePage />} />
      </Route>

      <Route
        path="/hr"
        element={
          <ProtectedRoute requiredRole="hr">
            <HrDashboard />
          </ProtectedRoute>
        }
      />
      {/* Admin routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminProvider>
              <AdminLayout />
            </AdminProvider>
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardOverview />} />
        <Route path="employees" element={<EmployeesPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="reports" element={<ReportsPage />} />
      </Route>

      <Route path="/unauthorized" element={<Unauthorized />} />

      <Route path="/" element={<DefaultRoute />} />

      <Route path="*" element={<DefaultRoute />} />
    </Routes>
  );
}

export default App;
