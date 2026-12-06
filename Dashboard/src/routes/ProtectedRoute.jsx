
import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const PUBLIC_APP_URL =
  import.meta.env.VITE_PUBLIC_APP_URL || "http://localhost:5173";

const roleDashboardRoutes = {
  super_admin: "/super-admin/dashboard",
  hospital_admin: "/hospital/dashboard",
  receptionist: "/hospital/dashboard",
  doctor: "/doctor/dashboard",
};

function ProtectedRoute({ allowedRoles = [] }) {
  const { isAuthenticated, user, initialized } = useSelector(
    (state) => state.auth
  );

  const userRole = user?.role;
console.log("Logged in user:", user);
console.log("User role:", userRole);


  useEffect(() => {
    if (initialized && !isAuthenticated) {
      window.location.replace(`${PUBLIC_APP_URL}/login`);
    }
  }, [initialized, isAuthenticated]);

  if (!initialized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm font-medium text-slate-500">
          Loading your session...
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    const destination = roleDashboardRoutes[userRole];

    if (destination) {
      return <Navigate to={destination} replace />;
    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm font-medium text-red-600">
          You do not have permission to access this page.
        </p>
      </div>
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;

