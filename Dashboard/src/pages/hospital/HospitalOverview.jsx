import {
  FiUsers,
  FiCalendar,
  FiActivity,
  FiHeart,
  FiArrowUpRight,
  FiArrowRight,
  FiClock,
  FiPlus,
  FiUserPlus,
  FiClipboard,
 
} from "react-icons/fi";

const stats = [
  {
    title: "Total Patients",
    value: "—",
    change: "Patient records",
    icon: FiUsers,
    color: "blue",
    bg: "bg-blue-50",
    text: "text-blue-600",
  },
  {
    title: "Today's Appointments",
    value: "—",
    change: "Today's bookings",
    icon: FiCalendar,
    color: "purple",
    bg: "bg-purple-50",
    text: "text-purple-600",
  },
  {
    title: "Active Queue",
    value: "—",
    change: "Currently waiting",
    icon: FiActivity,
    color: "teal",
    bg: "bg-teal-50",
    text: "text-teal-600",
  },
  {
    title: "Available Doctors",
    value: "—",
    change: "Doctor availability",
    icon: FiHeart,
    color: "orange",
    bg: "bg-orange-50",
    text: "text-orange-600",
  },
];

const quickActions = [
  {
    title: "Add Patient",
    description: "Register a new patient",
    icon: FiUserPlus,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "New Appointment",
    description: "Schedule an appointment",
    icon: FiCalendar,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Manage Queue",
    description: "View current patient queue",
    icon: FiClipboard,
    color: "bg-teal-50 text-teal-600",
  },
];

function HospitalOverview() {
  const currentDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="mx-auto max-w-[1600px] space-y-7">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
            Hospital Overview
          </p>

          <h1 className="text-2xl font-extrabold tracking-tight text-[#102A43] sm:text-3xl">
            Welcome back!
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Here's what's happening with your hospital today.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 shadow-sm sm:self-auto">
          <FiCalendar className="text-blue-600" />
          {currentDate}
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-[#102A43]">
            Today's Overview
          </h2>
          <span className="text-xs text-slate-400">
            Live data will appear here
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg} ${stat.text}`}
                  >
                    <Icon size={21} />
                  </div>

                  <FiArrowUpRight className="text-slate-300" size={19} />
                </div>

                <p className="mt-5 text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-[#102A43]">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-slate-400">{stat.change}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Content */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        {/* Appointment Overview */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#102A43]">Appointment Overview</h2>
              <p className="mt-1 text-xs text-slate-400">
                Your hospital appointment activity
              </p>
            </div>

            <FiCalendar className="text-blue-600" size={20} />
          </div>

          <div className="flex min-h-[230px] flex-col items-center justify-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FiCalendar size={26} />
            </div>

            <h3 className="mt-4 text-sm font-bold text-slate-700">
              No appointment data yet
            </h3>

            <p className="mt-2 max-w-xs text-xs leading-6 text-slate-400">
              Appointment statistics and activity will appear here when your
              hospital starts receiving bookings.
            </p>
          </div>
        </div>

        {/* Queue Status */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#102A43]">Live Queue Status</h2>
              <p className="mt-1 text-xs text-slate-400">
                Current waiting patients
              </p>
            </div>

            <span className="flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[10px] font-bold text-teal-700">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
              LIVE
            </span>
          </div>

          <div className="flex min-h-[230px] flex-col items-center justify-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
              <FiActivity size={26} />
            </div>

            <h3 className="mt-4 text-sm font-bold text-slate-700">
              No active queue
            </h3>

            <p className="mt-2 max-w-xs text-xs leading-6 text-slate-400">
              Active patient tokens and waiting times will be displayed here.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Quick Actions */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h2 className="font-bold text-[#102A43]">Quick Actions</h2>

          <p className="mt-1 text-xs text-slate-400">
            Frequently used hospital operations
          </p>

          <div className="mt-5 space-y-3">
            {quickActions.map((action) => {
              const Icon = action.icon;

              return (
                <div
                  key={action.title}
                  className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-blue-100 hover:bg-blue-50/30"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${action.color}`}
                  >
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-slate-700">
                      {action.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {action.description}
                    </p>
                  </div>

                  <FiArrowRight className="text-slate-300" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#102A43]">Recent Activity</h2>
              <p className="mt-1 text-xs text-slate-400">
                Latest hospital updates
              </p>
            </div>

            <FiClock className="text-slate-400" size={19} />
          </div>

          <div className="flex min-h-[230px] flex-col items-center justify-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
              <FiActivity size={25} />
            </div>

            <h3 className="mt-4 text-sm font-bold text-slate-700">
              No recent activity
            </h3>

            <p className="mt-2 max-w-xs text-xs leading-6 text-slate-400">
              Patient registrations, appointments and queue updates will appear
              here.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row">
        <p>© {new Date().getFullYear()} WaitLess. All rights reserved.</p>
        <p>Smart Healthcare Queue Management</p>
      </footer>
    </div>
  );
}

export default HospitalOverview;
