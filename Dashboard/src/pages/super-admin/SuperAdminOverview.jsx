
import {
  FiActivity,
  FiArrowUpRight,
FiHome,
  FiCalendar,
  FiClock,
  FiUsers,
  FiServer,
  FiTrendingUp,
} from "react-icons/fi";

const overviewCards = [
  {
    title: "Total Hospitals",
    value: "—",
    description: "Registered healthcare facilities",
    icon: FiHome,
    color: "blue",
  },
  {
    title: "Total Users",
    value: "—",
    description: "Across the entire platform",
    icon: FiUsers,
    color: "teal",
  },
  {
    title: "Total Appointments",
    value: "—",
    description: "Platform-wide appointments",
    icon: FiCalendar,
    color: "purple",
  },
  {
    title: "Active Queues",
    value: "—",
    description: "Currently running queues",
    icon: FiActivity,
    color: "amber",
  },
];

const cardColors = {
  blue: "bg-blue-50 text-blue-600",
  teal: "bg-teal-50 text-teal-600",
  purple: "bg-purple-50 text-purple-600",
  amber: "bg-amber-50 text-amber-600",
};

function OverviewCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold text-[#102A43]">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${cardColors[color]}`}>
          <Icon size={21} />
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 text-center">
      <div className="rounded-2xl bg-blue-50 p-4 text-blue-500">
        <Icon size={26} />
      </div>

      <p className="mt-4 text-sm font-semibold text-slate-700">{title}</p>

      <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default function SuperAdminOverview() {
  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>Platform</span>
            <span>/</span>
            <span className="text-blue-600">Overview</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-[#102A43]">
            Platform Overview
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor and manage your entire WaitLess ecosystem.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-500 shadow-sm">
          <FiClock size={15} />
          Platform-wide overview
        </div>
      </section>

      {/* Platform Status */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#102A43] via-[#164477] to-[#1D4ED8] p-6 text-white shadow-lg shadow-blue-900/10 sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-blue-100">
            <FiServer size={14} />
            Platform Administration
          </div>

          <h2 className="text-2xl font-bold sm:text-3xl">
            Welcome to WaitLess Control Center
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
            Manage healthcare facilities, monitor platform activity, and
            oversee the complete queue management ecosystem from one place.
          </p>
        </div>

        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-32 right-24 h-64 w-64 rounded-full border-[35px] border-white/5" />
      </section>

      {/* Summary Cards */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#102A43]">
            Platform Statistics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Key metrics across all registered hospitals.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map((card) => (
            <OverviewCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* Platform Activity */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#102A43]">
                Platform Activity
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Overall platform usage and activity trends
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <FiTrendingUp size={19} />
            </div>
          </div>

          <div className="mt-6">
            <EmptyState
              icon={FiActivity}
              title="Activity data is not available"
              description="Platform activity trends will appear here after analytics integration."
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-[#102A43]">Hospital Status</h2>
              <p className="mt-1 text-xs text-slate-500">
                Hospital availability overview
              </p>
            </div>

            <div className="rounded-xl bg-teal-50 p-2.5 text-teal-600">
              <FiHome  size={19} />
            </div>
          </div>

          <div className="mt-6">
            <EmptyState
              icon={FiHome}
              title="No hospital data yet"
              description="Registered hospital status will be displayed here."
            />
          </div>
        </div>
      </section>

      {/* System Activity */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-bold text-[#102A43]">Recent System Activity</h2>
            <p className="mt-1 text-xs text-slate-500">
              Important events and activities across the platform.
            </p>
          </div>

          <button
            type="button"
            disabled
            className="inline-flex cursor-not-allowed items-center gap-2 text-xs font-semibold text-slate-400"
          >
            View all activity
            <FiArrowUpRight size={15} />
          </button>
        </div>

        <div className="mt-5">
          <EmptyState
            icon={FiActivity}
            title="No recent activity"
            description="System events will appear here when platform activity logging is connected."
          />
        </div>
      </section>
    </div>
  );
}
