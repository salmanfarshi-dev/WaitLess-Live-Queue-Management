import { useState } from "react";
import {
  FiActivity,
  FiPlus,
  FiSearch,
  FiFilter,
  FiClock,
  FiArrowUpRight,
  FiHeart,
  FiLayers,
} from "react-icons/fi";

const serviceStats = [
  {
    title: "Total Services",
    value: "—",
    description: "Services offered by hospital",
    icon: FiLayers,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    title: "Active Services",
    value: "—",
    description: "Currently available services",
    icon: FiActivity,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Departments",
    value: "—",
    description: "Available medical departments",
    icon: FiHeart,
    iconStyle: "bg-teal-50 text-teal-600",
  },
];

function HospitalServices() {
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
            <span className="text-blue-600">Services</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#102A43]">
            Hospital Services
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your hospital's departments and medical services.
          </p>
        </div>

        <button
          type="button"
          disabled
          title="Service creation will be enabled after backend integration"
          className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white opacity-60"
        >
          <FiPlus size={17} />
          Add Service
        </button>
      </div>

      {/* Service Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {serviceStats.map((stat) => {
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

      {/* Service Directory */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">
              Service Directory
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage the services offered by your hospital.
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
                placeholder="Search services..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 sm:w-64"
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
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Service Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Department</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Availability</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td colSpan="6" className="px-6 py-16 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <FiLayers size={25} />
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-[#102A43]">
                    {searchTerm || selectedStatus !== "All"
                      ? "No services found"
                      : "No services configured"}
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    {searchTerm || selectedStatus !== "All"
                      ? "Try changing your search term or status filter."
                      : "Your hospital's departments and medical services will appear here once configured."}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                    <FiArrowUpRight size={14} />
                    Waiting for service data
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-400">
            Service information will be loaded from your hospital's database.
          </p>
        </div>
      </div>

      {/* Information Note */}
      <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
        <FiClock className="mt-0.5 shrink-0 text-blue-600" size={18} />
        <div>
          <h3 className="text-sm font-semibold text-blue-900">
            Service configuration
          </h3>
          <p className="mt-1 text-sm leading-6 text-blue-800/80">
            Service management will support department assignment, appointment
            duration, availability and queue configuration.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HospitalServices;
