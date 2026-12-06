import { useState } from "react";
import {
  FiActivity,
  FiClock,
  FiUsers,
  FiCheckCircle,
  FiSearch,
  FiFilter,
  FiRefreshCw,
  FiCalendar,
  FiArrowUpRight,
} from "react-icons/fi";

const queueStats = [
  {
    title: "Total in Queue",
    value: "—",
    description: "Patients currently waiting",
    icon: FiUsers,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    title: "Currently Serving",
    value: "—",
    description: "Patients being attended",
    icon: FiActivity,
    iconStyle: "bg-teal-50 text-teal-600",
  },
  {
    title: "Completed Today",
    value: "—",
    description: "Successfully served patients",
    icon: FiCheckCircle,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Estimated Wait",
    value: "—",
    description: "Average waiting time",
    icon: FiClock,
    iconStyle: "bg-amber-50 text-amber-600",
  },
];

function HospitalQueue() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Hospital</span>
            <span>/</span>
            <span className="text-blue-600">Live Queue</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#102A43]">
            Live Queue Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor patient flow and manage your hospital queue.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
          >
            <FiCalendar size={16} />
            Today
          </button>

          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <FiRefreshCw size={16} />
            Refresh
          </button>
        </div>
      </div>

      {/* Queue Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {queueStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>
                  <h2 className="mt-3 text-3xl font-bold text-[#102A43]">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconStyle}`}
                >
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-400">{stat.description}</p>
            </div>
          );
        })}
      </div>

      {/* Queue Overview */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">Queue Overview</h2>
            <p className="mt-1 text-sm text-slate-500">
              Current patient queue status
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Live Monitoring
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl bg-blue-50/70 p-4">
            <p className="text-sm font-medium text-blue-700">Waiting</p>
            <p className="mt-2 text-2xl font-bold text-[#102A43]">—</p>
          </div>

          <div className="rounded-xl bg-teal-50/70 p-4">
            <p className="text-sm font-medium text-teal-700">Serving</p>
            <p className="mt-2 text-2xl font-bold text-[#102A43]">—</p>
          </div>

          <div className="rounded-xl bg-emerald-50/70 p-4">
            <p className="text-sm font-medium text-emerald-700">Completed</p>
            <p className="mt-2 text-2xl font-bold text-[#102A43]">—</p>
          </div>
        </div>
      </div>

      {/* Patient Queue Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">Patient Queue</h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage patients in the queue.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <FiSearch
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={17}
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search patients..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 sm:w-60"
              />
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <FiFilter size={16} />
              Filter
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Queue Number</th>
                <th className="px-6 py-4">Doctor</th>
                <th className="px-6 py-4">Appointment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td colSpan="6" className="px-6 py-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <FiUsers size={25} />
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-[#102A43]">
                    No patients in the queue
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    {searchTerm
                      ? "No patients found. Try another search term."
                      : "Patients will appear here when appointments are added to the queue."}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                    <FiArrowUpRight size={14} />
                    Waiting for queue data
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-400">
            Queue information will appear here once connected to the backend.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HospitalQueue;
