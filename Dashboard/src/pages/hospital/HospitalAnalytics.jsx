
import {
  FiActivity,
  FiCalendar,
  FiClock,
  FiDownload,
  FiUsers,
  FiTrendingUp,
  FiBarChart2,
  FiPieChart,
} from "react-icons/fi";

const summaryCards = [
  {
    title: "Total Appointments",
    value: "—",
    description: "Appointment activity",
    icon: FiCalendar,
    color: "blue",
  },
  {
    title: "Total Patients",
    value: "—",
    description: "Patient activity",
    icon: FiUsers,
    color: "teal",
  },
  {
    title: "Average Waiting Time",
    value: "—",
    description: "Queue performance",
    icon: FiClock,
    color: "amber",
  },
  {
    title: "Queue Completion",
    value: "—",
    description: "Service efficiency",
    icon: FiActivity,
    color: "purple",
  },
];

const colorStyles = {
  blue: "bg-blue-50 text-blue-600",
  teal: "bg-teal-50 text-teal-600",
  amber: "bg-amber-50 text-amber-600",
  purple: "bg-purple-50 text-purple-600",
};

function AnalyticsCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold text-[#102A43]">{value}</h3>
        </div>

        <div className={`rounded-xl p-3 ${colorStyles[color]}`}>
          <Icon size={21} />
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function EmptyChart({ title, subtitle, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div>
        <h3 className="font-semibold text-[#102A43]">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      </div>

      <div className="mt-6 flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 text-center">
        <div className="rounded-2xl bg-blue-50 p-4 text-blue-500">
          <Icon size={27} />
        </div>
        <p className="mt-4 text-sm font-semibold text-slate-700">
          No analytics data available
        </p>
        <p className="mt-1 max-w-xs text-xs leading-5 text-slate-400">
          Analytics will appear here when appointment and queue data becomes
          available.
        </p>
      </div>
    </div>
  );
}

export default function HospitalAnalytics() {
  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>Hospital</span>
            <span>/</span>
            <span className="text-blue-600">Analytics</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-[#102A43]">
            Hospital Analytics
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor your hospital's performance and service activity.
          </p>
        </div>

        <button
          type="button"
          disabled
          className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-400"
          title="Report export will be available later"
        >
          <FiDownload size={17} />
          Export Report
        </button>
      </div>

      {/* Date Filter */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <FiCalendar className="text-blue-600" />
          Report Period
        </div>

        <select
          disabled
          defaultValue="30"
          className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-400 outline-none"
        >
          <option value="7">Last 7 days</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
          <option value="365">This year</option>
        </select>

        <span className="text-xs text-slate-400">
          Date filtering will be enabled after analytics integration.
        </span>
      </div>

      {/* Summary Cards */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#102A43]">
            Performance Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            A summary of your hospital's key performance indicators.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => (
            <AnalyticsCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* Charts */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#102A43]">
            Activity & Performance
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Understand appointment trends and queue performance.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <EmptyChart
            title="Appointment Trends"
            subtitle="Appointment activity over time"
            icon={FiBarChart2}
          />

          <EmptyChart
            title="Queue Performance"
            subtitle="Patient flow and queue completion"
            icon={FiTrendingUp}
          />

          <EmptyChart
            title="Patient Overview"
            subtitle="Patient activity and growth"
            icon={FiUsers}
          />

          <EmptyChart
            title="Service Distribution"
            subtitle="Appointment distribution by service"
            icon={FiPieChart}
          />
        </div>
      </section>

      {/* Reports */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
            <FiBarChart2 size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#102A43]">Performance Reports</h2>
            <p className="mt-1 text-sm text-slate-500">
              Review detailed hospital performance reports.
            </p>
          </div>
        </div>

        <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-9 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Reports are not available yet
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Reports will be generated once analytics data integration is
            complete.
          </p>
        </div>
      </section>
    </div>
  );
}
