
import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import HospitalDashboardLayout from "../layouts/HospitalDashboardLayout";
import HospitalOverview from "../pages/hospital/HospitalOverview";
import HospitalQueue from "../pages/hospital/HospitalQueue";
import HospitalAppointments from "../pages/hospital/HospitalAppointments";


function DashboardHome({ title }) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-[#102A43]">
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
        <Route element={<HospitalDashboardLayout />}>
          <Route
            path="/hospital/dashboard"
            element={<HospitalOverview />}
          />

         <Route path="/hospital/queue" element={<HospitalQueue />} />

         <Route path="/hospital/appointments" element={<HospitalAppointments />} />

          <Route
            path="/hospital/patients"
            element={<DashboardHome title="Patients" />}
          />

          <Route
            path="/hospital/doctors"
            element={<DashboardHome title="Doctors & Staff" />}
          />

          <Route
            path="/hospital/services"
            element={<DashboardHome title="Services" />}
          />

          <Route
            path="/hospital/analytics"
            element={<DashboardHome title="Analytics" />}
          />

          <Route
            path="/hospital/settings"
            element={<DashboardHome title="Settings" />}
          />
        </Route>
      </Route>

      {/* Doctor */}
      <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}>
        <Route
          path="/doctor/dashboard"
          element={<DashboardHome title="Doctor Dashboard" />}
        />
      </Route>

      {/* Default Route */}
      <Route
        path="/"
        element={<Navigate to="/hospital/dashboard" replace />}
      />

      {/* 404 */}
      <Route
        path="*"
        element={<DashboardHome title="404 - Page Not Found" />}
      />
    </Routes>
  );
}

export default AppRoutes;
