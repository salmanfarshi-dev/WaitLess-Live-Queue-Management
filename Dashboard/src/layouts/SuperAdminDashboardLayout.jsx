
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FiGrid,
  FiUsers,
  FiActivity,
  FiHome,
  FiCreditCard,
  FiSettings,
  FiBell,
  FiMenu,
  FiX,
  FiShield,
  FiLogOut,
  FiChevronRight,
} from "react-icons/fi";
import { logoutUserAccount } from "../features/auth/authSlice";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      { label: "Dashboard", path: "/super-admin/dashboard", icon: FiGrid },
      { label: "Platform Analytics", path: "/super-admin/analytics", icon: FiActivity },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { label: "Hospitals", path: "/super-admin/hospitals", icon: FiHome },
      { label: "Users", path: "/super-admin/users", icon: FiUsers },
    ],
  },
  {
    title: "PLATFORM",
    items: [
      { label: "Subscriptions", path: "/super-admin/subscriptions", icon: FiCreditCard },
      { label: "Settings", path: "/super-admin/settings", icon: FiSettings },
    ],
  },
];

function SuperAdminDashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const displayName = user?.name || "Super Admin";
  const displayEmail = user?.email || "Administrator";

  const closeSidebar = () => setSidebarOpen(false);

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    try {
      await dispatch(logoutUserAccount()).unwrap();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <FiActivity size={21} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#102A43]">
                WaitLess
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-slate-400">
                Super Admin
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeSidebar}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
            aria-label="Close menu"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="mx-4 mt-5 rounded-2xl bg-gradient-to-br from-[#102A43] to-[#1D4ED8] p-4 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
              <FiShield size={20} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold">Platform Admin</p>
              <p className="mt-0.5 text-xs text-blue-100">
                Full platform access
              </p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-slate-400">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={closeSidebar}
                      className={({ isActive }) =>
                        `group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                          isActive
                            ? "bg-blue-50 text-blue-700"
                            : "text-slate-500 hover:bg-slate-50 hover:text-[#102A43]"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span className="flex items-center gap-3">
                            <Icon
                              size={18}
                              className={
                                isActive
                                  ? "text-blue-600"
                                  : "text-slate-400 group-hover:text-blue-600"
                              }
                            />
                            {item.label}
                          </span>

                          {isActive && (
                            <FiChevronRight size={16} className="text-blue-500" />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-[#102A43]">
                {displayName}
              </p>
              <p className="truncate text-xs text-slate-400">
                {displayEmail}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiLogOut size={18} />
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      <div className="min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
              aria-label="Open menu"
            >
              <FiMenu size={20} />
            </button>

            <div>
              <h2 className="text-sm font-bold text-[#102A43] sm:text-base">
                Platform Administration
              </h2>
              <p className="hidden text-xs text-slate-400 sm:block">
                Manage your WaitLess platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50"
              aria-label="Notifications"
              title="Notifications"
            >
              <FiBell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />

            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-[#102A43]">
                {displayName}
              </p>
              <p className="text-xs text-slate-400">Super Administrator</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
              {displayName.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default SuperAdminDashboardLayout;
