import {
  FiActivity,
  FiUsers,
  FiEye,
  FiHome,
  FiCalendar,
  FiTrendingUp,
  FiGlobe,
  FiClock,
  FiBarChart2,
  FiRadio,
} from "react-icons/fi";

const analyticsCards = [
  {
    title: "Total Visitors",
    value: "—",
    description: "Platform-wide visitors",
    icon: FiEye,
    color: "blue",
  },
  {
    title: "Active Users",
    value: "—",
    description: "Currently active users",
    icon: FiUsers,
    color: "teal",
  },
  {
    title: "Registered Hospitals",
    value: "—",
    description: "Total hospital accounts",
    icon: FiHome,
    color: "purple",
  },
  {
    title: "Total Appointments",
    value: "—",
    description: "Platform-wide appointments",
    icon: FiCalendar,
    color: "amber",
  },
];

const colors = {
  blue: "bg-blue-50 text-blue-600",
  teal: "bg-teal-50 text-teal-600",
  purple: "bg-purple-50 text-purple-600",
  amber: "bg-amber-50 text-amber-600",
};

function AnalyticsCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-3 text-3xl font-bold text-[#102A43]">{value}</h3>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={21} />
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400">{description}</p>
    </div>
  );
}

function AnalyticsEmptyState({ icon: Icon, title, description }) {
  return (
    <div className="flex min-h-56 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 text-center">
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

function AnalyticsPanel({ title, subtitle, icon: Icon, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-bold text-[#102A43]">{title}</h2>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>

        <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
          <Icon size={19} />
        </div>
      </div>

      <div className="mt-6">{children}</div>
    </div>
  );
}

export default function SuperAdminAnalytics() {
  return (
    <div className="space-y-7">
      {/* Page Header */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>Platform</span>
            <span>/</span>
            <span className="text-blue-600">Analytics</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-[#102A43]">
            Platform Analytics
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor traffic, user activity, and performance across WaitLess.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-500 shadow-sm">
          <FiGlobe className="text-blue-600" size={15} />
          Global Platform Data
        </div>
      </section>

      {/* Analytics Notice */}
      <section className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
        <div className="rounded-xl bg-white p-2 text-blue-600">
          <FiActivity size={19} />
        </div>

        <div>
          <h2 className="text-sm font-semibold text-[#102A43]">
            Platform-wide monitoring
          </h2>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            This dashboard is designed to display analytics across all
            registered hospitals and platform users. Actual metrics will appear
            after analytics tracking and API integration.
          </p>
        </div>
      </section>

      {/* Date Filter */}
      <section className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <FiClock className="text-blue-600" />
          Analytics Period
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
          Period filtering will be enabled after API integration.
        </span>
      </section>

      {/* Summary Cards */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#102A43]">
            Platform Performance
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Key metrics from the entire WaitLess ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {analyticsCards.map((card) => (
            <AnalyticsCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* Traffic Analytics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#102A43]">
            Traffic & User Analytics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Understand visitor activity and platform engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <AnalyticsPanel
            title="Website Traffic"
            subtitle="Visitor activity over time"
            icon={FiGlobe}
          >
            <AnalyticsEmptyState
              icon={FiEye}
              title="Traffic data is not available"
              description="Visitor trends and page traffic will appear here after tracking integration."
            />
          </AnalyticsPanel>

          <AnalyticsPanel
            title="User Engagement"
            subtitle="Active users and platform usage"
            icon={FiUsers}
          >
            <AnalyticsEmptyState
              icon={FiActivity}
              title="Engagement data is not available"
              description="User engagement metrics will appear here when activity tracking is connected."
            />
          </AnalyticsPanel>
        </div>
      </section>

      {/* Growth & Appointments */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#102A43]">
            Growth & Service Analytics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track hospital growth and appointment activity across the platform.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <AnalyticsPanel
            title="Hospital Registration Trends"
            subtitle="New hospital registrations over time"
            icon={FiTrendingUp}
          >
            <AnalyticsEmptyState
              icon={FiHome}
              title="Registration data is not available"
              description="Hospital registration trends will appear here when registration analytics is connected."
            />
          </AnalyticsPanel>

          <AnalyticsPanel
            title="Appointment Activity"
            subtitle="Appointment volume and service trends"
            icon={FiBarChart2}
          >
            <AnalyticsEmptyState
              icon={FiCalendar}
              title="Appointment data is not available"
              description="Appointment trends across all hospitals will appear here after integration."
            />
          </AnalyticsPanel>
        </div>
      </section>

      {/* Real-time Activity */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-[#102A43]">
                Real-Time Platform Activity
              </h2>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-600">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                NOT CONNECTED
              </span>
            </div>

            <p className="mt-1 text-xs text-slate-500">
              Monitor live visitors, user actions, and platform events.
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
            <FiRadio size={20} />
          </div>
        </div>

        <div className="mt-5">
          <AnalyticsEmptyState
            icon={FiRadio}
            title="Real-time monitoring is not connected"
            description="Live visitor counts, active sessions, and platform events will appear here after Socket.IO and activity tracking integration."
          />
        </div>
      </section>
    </div>
  );
}
