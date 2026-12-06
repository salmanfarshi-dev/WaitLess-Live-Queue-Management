import { useState } from "react";
import {
  FiSettings,
  FiSave,
  FiInfo,
  FiPhone,
  FiMapPin,
  FiClock,
  FiUsers,
  FiGlobe,
  FiShield,
} from "react-icons/fi";

const initialSettings = {
  hospitalName: "",
  email: "",
  phone: "",
  website: "",
  address: "",
  city: "",
  postalCode: "",
  queuePrefix: "WL",
  maxQueueSize: "",
  averageServiceTime: "",
  enableOnlineBooking: true,
  enableQueueTracking: true,
  enableNotifications: true,
};

function HospitalSettings() {
  const [settings, setSettings] = useState(initialSettings);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setSettings((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Settings persistence will be implemented with backend integration.
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#102A43] outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Hospital</span>
          <span>/</span>
          <span className="text-blue-600">Settings</span>
        </div>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#102A43]">
          Hospital Settings
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage your hospital profile and queue preferences.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Hospital Profile */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FiInfo size={19} />
            </div>
            <div>
              <h2 className="font-bold text-[#102A43]">Hospital Profile</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Basic information about your hospital
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Hospital Name
              <input
                name="hospitalName"
                value={settings.hospitalName}
                onChange={handleChange}
                placeholder="Enter hospital name"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-slate-700">
              Official Email
              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                placeholder="hospital@example.com"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-slate-700">
              <span className="inline-flex items-center gap-2">
                <FiPhone size={14} />
                Contact Number
              </span>
              <input
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                placeholder="Enter contact number"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-slate-700">
              <span className="inline-flex items-center gap-2">
                <FiGlobe size={14} />
                Website
              </span>
              <input
                name="website"
                value={settings.website}
                onChange={handleChange}
                placeholder="https://example.com"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        {/* Address */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <FiMapPin size={19} />
            </div>
            <div>
              <h2 className="font-bold text-[#102A43]">Location & Address</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Your hospital's location details
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-700 md:col-span-2">
              Street Address
              <input
                name="address"
                value={settings.address}
                onChange={handleChange}
                placeholder="Enter street address"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-slate-700">
              City
              <input
                name="city"
                value={settings.city}
                onChange={handleChange}
                placeholder="Enter city"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-slate-700">
              Postal Code
              <input
                name="postalCode"
                value={settings.postalCode}
                onChange={handleChange}
                placeholder="Enter postal code"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        {/* Queue Configuration */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <FiUsers size={19} />
            </div>
            <div>
              <h2 className="font-bold text-[#102A43]">Queue Configuration</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Configure your patient queue preferences
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 p-5 md:grid-cols-2">
            <label className="text-sm font-medium text-slate-700">
              Queue Number Prefix
              <input
                name="queuePrefix"
                value={settings.queuePrefix}
                onChange={handleChange}
                placeholder="WL"
                maxLength={5}
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-slate-700">
              Maximum Queue Size
              <input
                type="number"
                min="1"
                name="maxQueueSize"
                value={settings.maxQueueSize}
                onChange={handleChange}
                placeholder="Enter maximum queue size"
                className={inputClass}
              />
            </label>

            <label className="text-sm font-medium text-slate-700 md:col-span-2">
              <span className="inline-flex items-center gap-2">
                <FiClock size={14} />
                Average Service Time (Minutes)
              </span>
              <input
                type="number"
                min="1"
                name="averageServiceTime"
                value={settings.averageServiceTime}
                onChange={handleChange}
                placeholder="Enter average service time"
                className={inputClass}
              />
            </label>
          </div>
        </section>

        {/* Preferences */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <FiShield size={19} />
            </div>
            <div>
              <h2 className="font-bold text-[#102A43]">Platform Preferences</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Manage optional queue features
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100 px-5">
            {[
              {
                name: "enableOnlineBooking",
                title: "Online Queue Booking",
                description: "Allow patients to book a queue slot online.",
              },
              {
                name: "enableQueueTracking",
                title: "Live Queue Tracking",
                description: "Allow patients to track their queue position.",
              },
              {
                name: "enableNotifications",
                title: "Notifications",
                description: "Enable queue-related notifications.",
              },
            ].map((preference) => (
              <label
                key={preference.name}
                className="flex cursor-pointer items-center justify-between gap-4 py-5"
              >
                <div>
                  <p className="text-sm font-semibold text-[#102A43]">
                    {preference.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {preference.description}
                  </p>
                </div>

                <input
                  type="checkbox"
                  name={preference.name}
                  checked={settings[preference.name]}
                  onChange={handleChange}
                  className="h-5 w-5 shrink-0 cursor-pointer accent-blue-600"
                />
              </label>
            ))}
          </div>
        </section>

        {/* Save */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-4 sm:flex-row sm:items-center">
          <p className="text-xs leading-5 text-blue-800/80">
            Settings are currently local to this page. Backend persistence will
            be connected later.
          </p>

          <button
            type="submit"
            disabled
            title="Saving will be enabled after backend integration"
            className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white opacity-60"
          >
            <FiSave size={16} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default HospitalSettings;
