
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const DASHBOARD_APP_URL =
  import.meta.env.VITE_DASHBOARD_APP_URL || "http://localhost:5174";

const roleDashboardRoutes = {
  super_admin: "/super-admin/dashboard",
  hospital_admin: "/hospital/dashboard",
  receptionist: "/hospital/dashboard",
  doctor: "/doctor/dashboard",
};

function GuestRoute() {
  const { isAuthenticated, user } = useSelector(
    (state) => state.auth
  );

  if (isAuthenticated) {
    const destination = roleDashboardRoutes[user?.role];

    if (destination) {
      window.location.replace(`${DASHBOARD_APP_URL}${destination}`);
      return null;
    }

    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default GuestRoute;
