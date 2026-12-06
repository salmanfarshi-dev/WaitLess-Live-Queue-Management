
import { useMemo, useState } from "react";
import {
  FiSearch,
  FiPlus,
  FiFilter,
  FiHome,
  FiRefreshCw,
} from "react-icons/fi";

const SuperAdminHospitals = () => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  // Hospital API integration will be added later.
  const hospitals = [];

  const filteredHospitals = useMemo(() => {
    return hospitals.filter((hospital) => {
      const matchesSearch =
        hospital.name?.toLowerCase().includes(search.toLowerCase()) ||
        hospital.email?.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "all" || hospital.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [hospitals, search, status]);

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <span>Platform</span>
            <span>/</span>
            <span className="text-blue-600">Hospitals</span>
          </div>

          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[#102A43] sm:text-3xl">
            Hospital Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage and monitor hospitals registered on the WaitLess platform.
          </p>
        </div>

        <button
          type="button"
          disabled
          title="Hospital registration will be available after API integration."
          className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white opacity-60 shadow-lg shadow-blue-600/15"
        >
          <FiPlus size={18} />
          Add Hospital
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: "Total Hospitals",
            value: "—",
            description: "Registered on the platform",
            icon: FiHome,
          },
          {
            title: "Active Hospitals",
            value: "—",
            description: "Currently active",
            icon: FiRefreshCw,
          },
          {
            title: "Pending Approval",
            value: "—",
            description: "Awaiting verification",
            icon: FiFilter,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>
                  <h2 className="mt-3 text-3xl font-extrabold text-[#102A43]">
                    {item.value}
                  </h2>
                  <p className="mt-2 text-xs text-slate-400">
                    {item.description}
                  </p>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={21} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Hospital List */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#102A43]">
              All Hospitals
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              View and manage registered healthcare organizations.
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
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search hospitals..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white sm:w-64"
              />
            </div>

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70 text-left">
                {[
                  "HOSPITAL",
                  "EMAIL",
                  "LOCATION",
                  "STATUS",
                  "ACTIONS",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-6 py-4 text-[10px] font-bold tracking-wider text-slate-400"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredHospitals.length > 0 ? (
                filteredHospitals.map((hospital) => (
                  <tr
                    key={hospital._id}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="px-6 py-4 font-semibold text-[#102A43]">
                      {hospital.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {hospital.email}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {hospital.location}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {hospital.status}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      —
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-6 py-16 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-500">
                      <FiHome size={28} />
                    </div>

                    <h3 className="mt-5 text-base font-bold text-[#102A43]">
                      {search
                        ? "No hospitals found"
                        : "No hospitals available yet"}
                    </h3>

                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
                      {search
                        ? "Try searching with a different hospital name or email."
                        : "Hospital records will appear here once the hospital management API is connected."}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-slate-100 px-5 py-4 sm:flex-row">
          <p className="text-xs text-slate-400">
            Showing {filteredHospitals.length} hospitals
          </p>

          <p className="text-xs font-medium text-slate-400">
            WaitLess Platform Management
          </p>
        </div>
      </section>
    </div>
  );
};

export default SuperAdminHospitals;
