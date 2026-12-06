
import { Routes, Route, Navigate } from "react-router-dom";
import HospitalPatients from "../pages/hospital/HospitalPatients";
import ProtectedRoute from "./ProtectedRoute";
import HospitalDashboardLayout from "../layouts/HospitalDashboardLayout";
import HospitalOverview from "../pages/hospital/HospitalOverview";
import HospitalQueue from "../pages/hospital/HospitalQueue";
import HospitalAppointments from "../pages/hospital/HospitalAppointments";
import HospitalDoctors from "../pages/hospital/HospitalDoctors";
import HospitalServices from "../pages/hospital/HospitalServices";
import HospitalAnalytics from "../pages/hospital/HospitalAnalytics";
import HospitalSettings from "../pages/hospital/HospitalSettings";
import SuperAdminDashboardLayout from "../layouts/SuperAdminDashboardLayout";
import SuperAdminOverview from "../pages/super-admin/SuperAdminOverview";
import SuperAdminAnalytics from "../pages/super-admin/SuperAdminAnalytics";
import SuperAdminHospitals from "../pages/super-admin/SuperAdminHospitals";
import SuperAdminUsers from "../pages/super-admin/SuperAdminUsers";
import SuperAdminSubscriptions from "../pages/super-admin/SuperAdminSubscriptions";
import SuperAdminSettings from "../pages/super-admin/SuperAdminSettings";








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
   {/* Super Admin */}
<Route element={<ProtectedRoute allowedRoles={["super_admin"]} />}>
  <Route element={<SuperAdminDashboardLayout />}>
    <Route
      path="/super-admin/dashboard"
      element={<SuperAdminOverview />}
    />

    <Route
      path="/super-admin/analytics"
      element={<SuperAdminAnalytics />}
    />
    <Route
  path="/super-admin/hospitals"
  element={<SuperAdminHospitals />}
/>
    <Route
      path="/super-admin/users"
      element={<SuperAdminUsers />}
    />

    <Route
  path="/super-admin/subscriptions"
  element={<SuperAdminSubscriptions />}
/>
<Route
  path="/super-admin/settings"
  element={<SuperAdminSettings />}
/>

  </Route>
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

          <Route path="/hospital/patients" element={<HospitalPatients />} />


        <Route path="/hospital/doctors" element={<HospitalDoctors />} />

         <Route path="/hospital/services" element={<HospitalServices />} />

         <Route path="/hospital/analytics" element={<HospitalAnalytics />} />
         <Route path="/hospital/settings" element={<HospitalSettings />} />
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
