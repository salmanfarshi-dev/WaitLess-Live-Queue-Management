import { useState } from "react";
import {
  FiUsers,
  FiUserPlus,
  FiUserCheck,
  FiSearch,
  FiFilter,
  FiDownload,
  FiArrowUpRight,
} from "react-icons/fi";

const patientStats = [
  {
    title: "Total Patients",
    value: "—",
    description: "Registered patients",
    icon: FiUsers,
    iconStyle: "bg-blue-50 text-blue-600",
  },
  {
    title: "New Patients",
    value: "—",
    description: "Recently registered",
    icon: FiUserPlus,
    iconStyle: "bg-teal-50 text-teal-600",
  },
  {
    title: "Active Patients",
    value: "—",
    description: "Patients with ongoing care",
    icon: FiUserCheck,
    iconStyle: "bg-emerald-50 text-emerald-600",
  },
];

function HospitalPatients() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Hospital</span>
            <span>/</span>
            <span className="text-blue-600">Patients</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#102A43]">
            Patient Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            View and manage your hospital's patient records.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled
            title="Patient export will be available after backend integration"
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-500 opacity-60"
          >
            <FiDownload size={16} />
            Export
          </button>

          <button
            type="button"
            disabled
            title="Patient registration will be enabled after backend integration"
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white opacity-60"
          >
            <FiUserPlus size={16} />
            Add Patient
          </button>
        </div>
      </div>

      {/* Patient Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {patientStats.map((stat) => {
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

      {/* Patient Directory */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">
              Patient Directory
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Search and view registered patient information.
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
                placeholder="Search by name or phone..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 sm:w-72"
              />
            </div>

            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-500 opacity-60"
            >
              <FiFilter size={16} />
              Filter
            </button>
          </div>
        </div>

        {/* Patient Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-6 py-4">Patient</th>
                <th className="px-6 py-4">Patient ID</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Last Visit</th>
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
                    {searchTerm
                      ? "No patients found"
                      : "No patient records yet"}
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    {searchTerm
                      ? "Try searching with a different patient name or phone number."
                      : "Registered patients will appear here when patient records become available."}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                    <FiArrowUpRight size={14} />
                    Waiting for patient data
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-400">
            Patient records will be loaded from your hospital's database.
          </p>
        </div>
      </div>
    </div>
  );
}

export default HospitalPatients;
