"use client";

import { useMemo, useState } from "react";

type SettingsSection = "integrations" | "notifications" | "privacy" | "audit";

export default function SettingsPage() {
  const [section, setSection] = useState<SettingsSection>("integrations");

  const nav = useMemo(
    () =>
      [
        { id: "integrations", label: "Integrations" },
        { id: "notifications", label: "Notifications" },
        { id: "privacy", label: "Privacy & Compliance" },
        { id: "audit", label: "Audit Logs" },
      ] as const,
    [],
  );

  return (
    <div className="min-h-[calc(100vh-57px)] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">
          Configure your clinical workflow and system integrations.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
          {/* Left settings nav */}
          <aside className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
            <ul className="space-y-1">
              {nav.map((item) => {
                const active = section === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setSection(item.id)}
                      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                        active
                          ? "bg-blue-50 text-blue-700"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      {item.id === "integrations" && (
                        <PlugIcon className="h-4 w-4" />
                      )}
                      {item.id === "notifications" && (
                        <BellIcon className="h-4 w-4" />
                      )}
                      {item.id === "privacy" && (
                        <ShieldIcon className="h-4 w-4" />
                      )}
                      {item.id === "audit" && (
                        <ClipboardIcon className="h-4 w-4" />
                      )}
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Main content */}
          <main className="space-y-6">
            {/* Salesforce Connection */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#0176d3]">
                    <SalesforceIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-gray-800">
                      Salesforce Connection
                    </h2>
                    <p className="mt-0.5 text-sm text-gray-500">
                      Manage patient data synchronization and org mapping.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-sm font-semibold text-green-700">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  Connected
                </span>
              </div>

              <div className="grid gap-4 px-5 py-5 md:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Default Org Mapping
                  </label>
                  <select className="mt-2 w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-3 py-2.5 text-sm text-gray-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Production • CCAH Health Plan</option>
                    <option>Sandbox • CCAH Dev</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Sync Frequency
                  </label>
                  <select className="mt-2 w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-3 py-2.5 text-sm text-gray-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Real-time (Immediate)</option>
                    <option>Hourly</option>
                    <option>Daily</option>
                  </select>
                </div>
              </div>

              <div className="mx-5 mb-5 rounded-xl border border-gray-200 bg-[#F9FAFB] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <CloudIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-gray-800">
                        Automatic Push to Salesforce
                      </p>
                      <p className="mt-0.5 text-sm text-gray-500">
                        Automatically push generated summaries to patient records.
                      </p>
                    </div>
                  </div>
                  <Toggle defaultOn />
                </div>
              </div>
            </section>

            {/* Document Handling & Masking */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-4">
                <h2 className="text-base font-bold text-gray-800">
                  Document Handling &amp; Masking
                </h2>
                <p className="mt-0.5 text-sm text-gray-500">
                  Compliance settings for clinical assessment processing.
                </p>
              </div>

              <div className="grid gap-6 px-5 py-5 md:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Retention Period
                  </label>
                  <select className="mt-2 w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-3 py-2.5 text-sm text-gray-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500">
                    <option>Store for 7 days (Audit requirement)</option>
                    <option>Store for 30 days</option>
                    <option>Store for 90 days</option>
                  </select>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    PHI Masking Rules
                  </p>
                  <div className="mt-3 space-y-2">
                    <label className="flex items-center gap-2 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 rounded border-gray-300 text-blue-600"
                      />
                      Mask SSN and Drivers License
                    </label>
                    <label className="flex items-center gap-2 text-sm text-gray-700">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="h-4 w-4 rounded border-gray-300 text-blue-600"
                      />
                      Anonymize names in AI logs
                    </label>
                  </div>
                </div>
              </div>
            </section>

            {/* Notification Preferences */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-4">
                <h2 className="text-base font-bold text-gray-800">
                  Notification Preferences
                </h2>
                <p className="mt-0.5 text-sm text-gray-500">
                  Control how you receive alerts about processing status.
                </p>
              </div>

              <div className="px-5 py-4">
                <div className="grid grid-cols-[1fr_90px_90px] gap-2 border-b border-gray-100 pb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  <span>Event Type</span>
                  <span className="text-center">Email</span>
                  <span className="text-center">In-App</span>
                </div>

                {[
                  { label: "Summary Generation Success", email: false, app: true },
                  { label: "Critical Clinical Alerts Found", email: true, app: true },
                  { label: "Processing Errors", email: true, app: true },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[1fr_90px_90px] gap-2 border-b border-gray-100 py-3 last:border-0"
                  >
                    <span className="text-sm text-gray-700">{row.label}</span>
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        defaultChecked={row.email}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600"
                      />
                    </div>
                    <div className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        defaultChecked={row.app}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

function Toggle({ defaultOn }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <button
      type="button"
      onClick={() => setOn((v) => !v)}
      aria-pressed={on}
      className={`relative inline-flex h-7 w-12 items-center rounded-full transition ${
        on ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition ${
          on ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

function PlugIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22v-5" />
      <path d="M9 8V2" />
      <path d="M15 8V2" />
      <path d="M18 8v5a6 6 0 0 1-12 0V8Z" />
    </svg>
  );
}
function BellIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}
function ShieldIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function ClipboardIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <path d="M9 2h6v4H9z" />
    </svg>
  );
}
function CloudIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 17.5a4.5 4.5 0 0 0-1.8-8.64A6 6 0 0 0 6 10a4 4 0 0 0 0 8h14z" />
    </svg>
  );
}
function SalesforceIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M10.006 5.415a4.195 4.195 0 0 1 3.045-1.306c1.56 0 2.954.652 3.978 1.696a4.032 4.032 0 0 1 1.303 2.98c0 .557-.094 1.093-.266 1.597a4.346 4.346 0 0 0-1.567-.296c-2.298 0-4.177 1.878-4.177 4.177 0 .235.02.465.058.69a5.783 5.783 0 0 0-3.374-1.088c-3.143 0-5.692 2.549-5.692 5.692 0 3.142 2.55 5.691 5.692 5.691 2.586 0 4.817-1.726 5.642-4.21.868.497 1.875.78 2.948.78 2.733 0 4.95-2.217 4.95-4.95 0-.267-.022-.528-.063-.783a4.173 4.173 0 0 0 2.666-3.834c0-2.302-1.866-4.168-4.168-4.168a4.17 4.17 0 0 0-3.91 2.647z" />
    </svg>
  );
}
