
import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";

// Temporary dashboard pages
function DashboardHome({ title }) {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900">
        {title}
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Welcome to WaitLess Dashboard.
      </p>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Super Admin */}
      <Route element={<ProtectedRoute allowedRoles={["super_admin"]} />}>
        <Route
          path="/super-admin/dashboard"
          element={<DashboardHome title="Super Admin Dashboard" />}
        />
      </Route>

      {/* Hospital Admin and Receptionist */}
      <Route
        element={
          <ProtectedRoute
            allowedRoles={["hospital_admin", "receptionist"]}
          />
        }
      >
        <Route
          path="/hospital/dashboard"
          element={<DashboardHome title="Hospital Dashboard" />}
        />
      </Route>

      {/* Doctor */}
      <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}>
        <Route
          path="/doctor/dashboard"
          element={<DashboardHome title="Doctor Dashboard" />}
        />
      </Route>

      {/* Default Route */}
      <Route path="/" element={<Navigate to="/hospital/dashboard" replace />} />

      {/* 404 */}
      <Route
        path="*"
        element={<DashboardHome title="404 - Page Not Found" />}
      />
    </Routes>
  );
}

export default AppRoutes;
