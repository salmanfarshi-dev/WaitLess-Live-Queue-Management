
import { useState } from "react";
import {
  FiSettings,
  FiUser,
  FiBell,
  FiShield,
  FiGlobe,
  FiLock,
  FiSave,
} from "react-icons/fi";

const SuperAdminSettings = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
  });

  const [notifications, setNotifications] = useState({
    platformUpdates: true,
    securityAlerts: true,
    emailNotifications: false,
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
  });

  const updateProfile = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const toggleNotification = (key) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const toggleSecurity = (key) => {
    setSecurity((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    // Settings API integration will be added later.
    alert("Settings API is not connected yet.");
  };

  const Toggle = ({ checked, onChange }) => (
    <button
      type="button"
      onClick={onChange}
      aria-pressed={checked}
      className={`relative h-6 w-11 rounded-full transition ${
        checked ? "bg-blue-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <p className="mb-1 text-sm font-medium text-blue-600">
          Platform Configuration
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Settings
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage your platform preferences and security settings.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Settings */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <FiUser size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Profile Information
              </h2>
              <p className="text-sm text-slate-500">
                Manage your administrator profile.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={updateProfile}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={updateProfile}
                placeholder="Enter your email address"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <FiBell size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Notifications
              </h2>
              <p className="text-sm text-slate-500">
                Choose which notifications you want to receive.
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-100 px-5">
            {[
              {
                key: "platformUpdates",
                title: "Platform Updates",
                description: "Receive updates about platform changes.",
              },
              {
                key: "securityAlerts",
                title: "Security Alerts",
                description: "Get notified about important security events.",
              },
              {
                key: "emailNotifications",
                title: "Email Notifications",
                description: "Receive platform notifications through email.",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 py-5"
              >
                <div>
                  <h3 className="text-sm font-medium text-slate-800">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {item.description}
                  </p>
                </div>

                <Toggle
                  checked={notifications[item.key]}
                  onChange={() => toggleNotification(item.key)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Security Settings */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <FiShield size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Security & Privacy
              </h2>
              <p className="text-sm text-slate-500">
                Manage your account security preferences.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 p-5">
            <div className="flex items-start gap-3">
              <FiLock className="mt-1 text-slate-400" size={18} />

              <div>
                <h3 className="text-sm font-medium text-slate-800">
                  Two-Factor Authentication
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Add an extra layer of protection to your account.
                </p>
              </div>
            </div>

            <Toggle
              checked={security.twoFactor}
              onChange={() => toggleSecurity("twoFactor")}
            />
          </div>
        </section>

        {/* Platform Preferences */}
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <FiGlobe size={20} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Platform Preferences
              </h2>
              <p className="text-sm text-slate-500">
                General platform configuration.
              </p>
            </div>
          </div>

          <div className="p-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Platform Name
              </label>

              <input
                type="text"
                value="WaitLess"
                readOnly
                className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500 sm:max-w-md"
              />

              <p className="mt-2 text-xs text-slate-400">
                Platform identity configuration will be managed through the
                backend.
              </p>
            </div>
          </div>
        </section>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <FiSave size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default SuperAdminSettings;
