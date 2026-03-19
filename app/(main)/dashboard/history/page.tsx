import Link from "next/link";

type Action = "view" | "download" | "send" | "refresh" | "retry";

const rows = [
  {
    runId: "RUN-98234-X-2024",
    patientId: "#CCA-8842-X",
    assessmentDate: "Oct 24, 2024",
    risk: { label: "HIGH RISK", className: "bg-red-50 text-red-600" },
    generatedOn: { date: "Oct 25, 2024", time: "09:42 AM" },
    status: { label: "Completed", className: "text-green-600", dot: "bg-green-500" },
    actions: ["view", "download", "send", "refresh"] as Action[],
  },
  {
    runId: "RUN-9120-B-2024",
    patientId: "#CCA-9120-B",
    assessmentDate: "Oct 22, 2024",
    risk: { label: "MEDIUM RISK", className: "bg-orange-50 text-orange-600" },
    generatedOn: { date: "Oct 22, 2024", time: "02:15 PM" },
    status: { label: "Completed", className: "text-green-600", dot: "bg-green-500" },
    actions: ["view", "download", "send", "refresh"] as Action[],
  },
  {
    runId: "RUN-7731-M-2024",
    patientId: "#CCA-7731-M",
    assessmentDate: "Oct 20, 2024",
    risk: { label: "N/A", className: "bg-gray-100 text-gray-600" },
    generatedOn: { date: "Oct 20, 2024", time: "11:05 AM" },
    status: { label: "Failed", className: "text-red-600", dot: "bg-red-500" },
    actions: ["retry"] as Action[],
  },
  {
    runId: "RUN-4452-L-2024",
    patientId: "#CCA-4452-L",
    assessmentDate: "Oct 18, 2024",
    risk: { label: "LOW RISK", className: "bg-blue-50 text-blue-600" },
    generatedOn: { date: "Oct 18, 2024", time: "04:30 PM" },
    status: { label: "Completed", className: "text-green-600", dot: "bg-green-500" },
    actions: ["view", "download", "send", "refresh"] as Action[],
  },
];

export default function HistoryPage() {
  return (
    <div className="min-h-[calc(100vh-57px)] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Summary History</h1>
            <p className="mt-1 text-sm text-gray-500">
              Review and manage previously generated AI patient summaries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
            >
              <DownloadIcon className="h-4 w-4" />
              Export Logs
            </button>
            <Link
              href="/dashboard/upload"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600"
            >
              <PlusIcon className="h-4 w-4" />
              New Assessment
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="grid gap-3 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.6fr]">
            <div className="relative">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by Patient ID (e.g. CCA-8842)..."
                className="w-full rounded-lg border border-gray-200 bg-[#F9FAFB] py-2.5 pl-9 pr-3 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <select className="w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-3 py-2.5 text-sm text-gray-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500">
              <option>Risk Level: All</option>
              <option>High Risk</option>
              <option>Medium Risk</option>
              <option>Low Risk</option>
            </select>
            <select className="w-full rounded-lg border border-gray-200 bg-[#F9FAFB] px-3 py-2.5 text-sm text-gray-800 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500">
              <option>Status: All</option>
              <option>Completed</option>
              <option>Failed</option>
              <option>In Progress</option>
            </select>
            <div className="relative">
              <input
                type="text"
                placeholder="dd-mm-yyyy"
                className="w-full rounded-lg border border-gray-200 bg-[#F9FAFB] py-2.5 pl-3 pr-9 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <CalendarIcon className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-[#F9FAFB] text-xs font-semibold uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-3">
                    <span className="inline-flex items-center gap-1">
                      Patient ID <SortIcon className="h-3.5 w-3.5" />
                    </span>
                  </th>
                  <th className="px-5 py-3">
                    <span className="inline-flex items-center gap-1">
                      Assessment Date <SortIcon className="h-3.5 w-3.5" />
                    </span>
                  </th>
                  <th className="px-5 py-3">Risk Level</th>
                  <th className="px-5 py-3">
                    <span className="inline-flex items-center gap-1">
                      Generated On <SortIcon className="h-3.5 w-3.5" />
                    </span>
                  </th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map((r) => (
                  <tr key={r.patientId} className="hover:bg-gray-50/50">
                    <td className="px-5 py-4 font-semibold text-gray-800">
                      {r.patientId}
                    </td>
                    <td className="px-5 py-4 text-gray-700">{r.assessmentDate}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${r.risk.className}`}
                      >
                        {r.risk.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">{r.generatedOn.date}</p>
                      <p className="text-xs text-gray-500">{r.generatedOn.time}</p>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-2 text-sm ${r.status.className}`}>
                        <span className={`h-2 w-2 rounded-full ${r.status.dot}`} />
                        {r.status.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-3 text-gray-400">
                        {r.actions.includes("view") && (
                          <Link
                            href={`/dashboard/history/run/${encodeURIComponent(r.runId)}`}
                            aria-label="View run details"
                            className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                          >
                            <EyeIcon className="h-4 w-4" />
                          </Link>
                        )}
                        {r.actions.includes("download") && (
                          <IconButton label="Download">
                            <DownloadMiniIcon className="h-4 w-4" />
                          </IconButton>
                        )}
                        {r.actions.includes("send") && (
                          <IconButton label="Send">
                            <CloudMiniIcon className="h-4 w-4" />
                          </IconButton>
                        )}
                        {r.actions.includes("refresh") && (
                          <IconButton label="Refresh">
                            <RefreshIcon className="h-4 w-4" />
                          </IconButton>
                        )}
                        {r.actions.includes("retry") && (
                          <button
                            type="button"
                            className="text-sm font-semibold text-blue-600 hover:underline"
                          >
                            Retry
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 bg-[#F9FAFB] px-5 py-3 text-sm">
            <span className="text-gray-500">Showing 1-4 of 128 summaries</span>
            <div className="flex items-center gap-1">
              <button className="rounded border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50">
                Previous
              </button>
              <button className="rounded bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white">
                1
              </button>
              <button className="rounded border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50">
                2
              </button>
              <button className="rounded border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50">
                3
              </button>
              <span className="px-1 text-gray-400">…</span>
              <button className="rounded border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50">
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Bottom cards */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                Processing Success
              </p>
              <GaugeIcon className="h-5 w-5 text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-gray-800">98.4%</p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-200">
              <div className="h-full w-[98.4%] rounded-full bg-green-500" />
            </div>
            <p className="mt-2 text-xs text-gray-500">2 failures in the last 30 days</p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                High Risk Alerts
              </p>
              <AlertIcon className="h-5 w-5 text-orange-500" />
            </div>
            <p className="text-2xl font-bold text-gray-800">24</p>
            <p className="mt-1 text-xs text-gray-500">Requiring immediate CM review</p>
            <div className="mt-3 flex -space-x-2">
              {["SJ", "MT", "CP"].map((x) => (
                <span
                  key={x}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gray-200 text-xs font-semibold text-gray-600"
                >
                  {x}
                </span>
              ))}
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gray-100 text-xs font-semibold text-gray-600">
                +21
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-card-teal p-5 text-white shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/80">
                Retention Policy
              </p>
              <ShieldIcon className="h-5 w-5 text-white/90" />
            </div>
            <p className="text-sm text-white/90">
              Summaries are stored for 90 days as per organizational HIPAA compliance guidelines.
            </p>
            <button
              type="button"
              className="mt-4 w-full rounded-lg bg-blue-600/80 py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
            >
              View Compliance Logs
            </button>
          </div>
        </div>
      </div>

      <footer className="mt-10 border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-gray-500 sm:flex-row sm:px-6 lg:px-8">
          <span className="flex items-center gap-1.5">
            <BuildingIcon className="h-4 w-4" />
            Central California Alliance for Health • Clinical Informatics
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="hover:underline">
              Privacy Policy
            </a>
            <a href="#" className="hover:underline">
              Audit Logs
            </a>
            <span>© 2024 AI Patient Summarization System.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function IconButton({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="rounded p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
    >
      {children}
    </button>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}
function SortIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5h10M11 9h7M11 13h4" />
      <path d="M7 7 5 5 3 7M5 5v14M3 17l2 2 2-2" />
    </svg>
  );
}
function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}
function EyeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
function DownloadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M7 10l5 5 5-5M12 15V3" />
    </svg>
  );
}
function DownloadMiniIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}
function CloudMiniIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 17.5a4.5 4.5 0 0 0-1.8-8.64A6 6 0 0 0 6 10a4 4 0 0 0 0 8h14z" />
    </svg>
  );
}
function RefreshIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M21 21v-5h-5" />
    </svg>
  );
}
function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
function GaugeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 14l3-3" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </svg>
  );
}
function AlertIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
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
function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
    </svg>
  );
}
