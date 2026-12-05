
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FiActivity,
  FiBarChart2,
  FiBell,
  FiCalendar,
  FiChevronDown,
  FiClipboard,
  FiGrid,
  FiHeart,
  FiMenu,
  FiSettings,
  FiUsers,
  FiX,
} from "react-icons/fi";

const navigation = [
  {
    title: "OVERVIEW",
    items: [
      {
        label: "Dashboard",
        path: "/hospital/dashboard",
        icon: FiGrid,
        end: true,
      },
      {
        label: "Live Queue",
        path: "/hospital/queue",
        icon: FiActivity,
      },
      {
        label: "Appointments",
        path: "/hospital/appointments",
        icon: FiCalendar,
      },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      {
        label: "Patients",
        path: "/hospital/patients",
        icon: FiUsers,
      },
      {
        label: "Doctors & Staff",
        path: "/hospital/doctors",
        icon: FiHeart,
      },
      {
        label: "Services",
        path: "/hospital/services",
        icon: FiClipboard,
      },
    ],
  },
  {
    title: "INSIGHTS",
    items: [
      {
        label: "Analytics",
        path: "/hospital/analytics",
        icon: FiBarChart2,
      },
      {
        label: "Settings",
        path: "/hospital/settings",
        icon: FiSettings,
      },
    ],
  },
];

function HospitalDashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = useSelector((state) => state.auth.user);

  const userName = user?.name || user?.fullName || "Hospital Admin";
  const userEmail = user?.email || "admin@waitless.com";

  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#102A43]">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
              <FiHeart className="h-5 w-5" />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-[#102A43]">
                WaitLess
              </h1>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                Hospital Portal
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close navigation"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.15em] text-slate-400">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.end}
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-all ${
                          isActive
                            ? "bg-blue-50 text-blue-700"
                            : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            size={18}
                            className={
                              isActive ? "text-blue-600" : "text-slate-400"
                            }
                          />
                          <span>{item.label}</span>
                          {isActive && (
                            <span className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-600" />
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

        {/* Sidebar Footer */}
        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl bg-blue-50/70 p-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-teal-500" />
              <span className="text-xs font-semibold text-slate-700">
                System Connected
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500">
              WaitLess Healthcare Platform
            </p>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <div className="min-h-screen lg:pl-[260px]">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <FiMenu size={20} />
            </button>

            <div>
              <p className="text-sm font-bold text-[#102A43]">
                Hospital Administration
              </p>
              <p className="hidden text-xs text-slate-400 sm:block">
                Manage your hospital operations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50"
            >
              <FiBell size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
            </button>

            <div className="hidden h-8 w-px bg-slate-200 sm:block" />

            <div className="flex items-center gap-2 sm:gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                {initials || "HA"}
              </div>

              <div className="hidden min-w-0 sm:block">
                <p className="max-w-[140px] truncate text-xs font-bold text-slate-800">
                  {userName}
                </p>
                <p className="max-w-[140px] truncate text-[10px] text-slate-400">
                  {userEmail}
                </p>
              </div>

              <FiChevronDown className="hidden text-slate-400 sm:block" size={15} />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-76px)] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default HospitalDashboardLayout;
