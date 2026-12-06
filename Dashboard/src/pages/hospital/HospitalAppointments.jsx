import { useState } from "react";
import {
  FiCalendar,
  FiClock,
  FiUsers,
  FiCheckCircle,
  FiSearch,
  FiFilter,
  FiPlus,
  FiArrowUpRight,
} from "react-icons/fi";

const appointmentStats = [
  {
    title: "Total Appointments",
    value: "—",
    description: "Appointments scheduled",
    icon: FiCalendar,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    title: "Waiting",
    value: "—",
    description: "Patients waiting",
    icon: FiClock,
    iconStyle: "bg-amber-50 text-amber-600",
  },
  {
    title: "Completed",
    value: "—",
    description: "Completed appointments",
    icon: FiCheckCircle,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Total Patients",
    value: "—",
    description: "Unique patients scheduled",
    icon: FiUsers,
    iconStyle: "bg-teal-50 text-teal-600",
  },
];

function HospitalAppointments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Hospital</span>
            <span>/</span>
            <span className="text-blue-600">Appointments</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#102A43]">
            Appointments
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Schedule and manage your hospital appointments.
          </p>
        </div>

        <button
          type="button"
          disabled
          title="Appointment creation will be enabled after backend integration"
          className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white opacity-60"
        >
          <FiPlus size={17} />
          New Appointment
        </button>
      </div>

      {/* Appointment Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {appointmentStats.map((stat) => {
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

      {/* Appointment List */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">
              Appointment List
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage scheduled appointments.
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
                placeholder="Search appointments..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 sm:w-60"
              />
            </div>

            <div className="relative">
              <FiFilter
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />
              <select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-600 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 sm:w-40"
              >
                <option value="All">All Status</option>
                <option value="Waiting">Waiting</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Doctor</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td colSpan="6" className="px-6 py-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <FiCalendar size={25} />
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-[#102A43]">
                    No appointments found
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    {searchTerm || selectedStatus !== "All"
                      ? "No appointments match your current search or filter."
                      : "Scheduled appointments will appear here once appointment data is available."}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                    <FiArrowUpRight size={14} />
                    Waiting for appointment data
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-400">
            Appointment information will appear here once connected to the
            backend.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HospitalAppointments;
