import { useState } from "react";
import {
  FiCreditCard,
  FiDollarSign,
  FiCalendar,
  FiSearch,
  FiFilter,
  FiRefreshCw,
  FiLayers,
} from "react-icons/fi";

const SuperAdminSubscriptions = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Backend API integration will be added later.
  const subscriptions = [];

  const filteredSubscriptions = subscriptions.filter((subscription) => {
    const matchesSearch =
      subscription.hospitalName
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      subscription.planName?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || subscription.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const stats = [
    {
      title: "Total Subscriptions",
      value: "—",
      icon: FiLayers,
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "Active Subscriptions",
      value: "—",
      icon: FiCreditCard,
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
    {
      title: "Monthly Revenue",
      value: "—",
      icon: FiDollarSign,
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="mb-1 text-sm font-medium text-blue-600">
            Platform Management
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Subscriptions
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor hospital plans, subscription status and billing.
          </p>
        </div>

        <button
          type="button"
          disabled
          title="Available after subscription API integration"
          className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-500"
        >
          <FiCreditCard size={17} />
          Create Plan
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    {stat.value}
                  </h2>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}
                >
                  <Icon size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Subscription Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">All Subscriptions</h2>

            <p className="mt-1 text-sm text-slate-500">
              View hospital subscription plans and billing periods.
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
                placeholder="Search hospital or plan..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-60"
              />
            </div>

            <div className="relative">
              <FiFilter
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={16}
              />

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-40"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="expired">Expired</option>
                <option value="cancelled">Cancelled</option>
                <option value="pending">Pending</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("all");
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              <FiRefreshCw size={15} />
              Reset
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "Hospital",
                  "Plan",
                  "Amount",
                  "Billing Cycle",
                  "Start Date",
                  "End Date",
                  "Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredSubscriptions.length > 0 ? (
                filteredSubscriptions.map((subscription) => (
                  <tr
                    key={subscription._id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4 text-sm font-medium text-slate-800">
                      {subscription.hospitalName}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {subscription.planName}
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-slate-800">
                      {subscription.amount}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {subscription.billingCycle}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {subscription.startDate}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {subscription.endDate}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium capitalize text-emerald-700">
                        {subscription.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                      <FiCalendar size={25} />
                    </div>

                    <h3 className="mt-4 font-semibold text-slate-800">
                      No subscriptions found
                    </h3>

                    <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
                      {searchTerm || statusFilter !== "all"
                        ? "Try changing your search or status filter."
                        : "Subscription records will appear here once the subscription API is connected."}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-500">
            Showing {filteredSubscriptions.length} subscriptions
          </p>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminSubscriptions;
