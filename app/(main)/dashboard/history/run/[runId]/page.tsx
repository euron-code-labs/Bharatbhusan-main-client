"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function RunDetailsPage() {
  const params = useParams<{ runId: string }>();
  const runId = decodeURIComponent(params.runId ?? "RUN-98234-X-2024");

  return (
    <div className="min-h-[calc(100vh-57px)] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <p className="mb-3 text-xs font-medium uppercase tracking-wide text-gray-500">
          <Link href="/dashboard/history" className="hover:underline">
            History
          </Link>{" "}
          <span className="text-gray-300">›</span> Run #{runId}
        </p>

        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
              <CheckCircleIcon className="h-6 w-6" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-gray-800">Run Details</h1>
                <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-green-700">
                  Completed
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-500">
                Processed on Oct 25, 2024 at 09:42 AM
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50"
            >
              <FlagIcon className="h-4 w-4" />
              Report Issue
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-600"
            >
              <RefreshIcon className="h-4 w-4" />
              Retry Run
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Left column */}
          <div className="space-y-6">
            {/* Run Information */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-3">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <InfoIcon className="h-4 w-4 text-blue-500" />
                  Run Information
                </h2>
              </div>
              <div className="grid gap-6 px-5 py-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Run ID
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">{runId}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Patient ID
                  </p>
                  <p className="mt-1 text-sm font-semibold text-blue-600">#CCA-8842-X</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Total Duration
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">14.2 seconds</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Model Used
                  </p>
                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    Amazon Bedrock (Nova)
                  </p>
                </div>
              </div>
            </div>

            {/* Step-by-Step Status */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-3">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <ListIcon className="h-4 w-4 text-blue-500" />
                  Step-by-Step Status
                </h2>
              </div>

              <div className="px-5 py-4">
                <ol className="space-y-5">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-green-50 text-green-600">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-gray-800">Document Extraction</p>
                          <p className="mt-0.5 text-sm text-gray-500">
                            Successfully parsed 24-page PDF assessment document using Amazon Textract.
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-gray-400">0.8s</span>
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-green-50 text-green-600">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-semibold text-gray-800">Domain Agent Analysis</p>
                          <div className="mt-2 grid gap-2 sm:grid-cols-3">
                            <AgentChip label="CLINICAL" />
                            <AgentChip label="SOCIAL" />
                            <AgentChip label="BEHAVIORAL" />
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-gray-400">8.4s</span>
                      </div>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-green-50 text-green-600">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-gray-800">Summary Generation</p>
                          <p className="mt-0.5 text-sm text-gray-500">
                            Consolidated agent outputs into final structured summary and recommendations.
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-gray-400">5.0s</span>
                      </div>
                    </div>
                  </li>
                </ol>

                <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3">
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                      <AlertIcon className="h-4 w-4" />
                    </span>
                    <div className="text-sm">
                      <p className="font-semibold text-amber-900">Minor Warning</p>
                      <p className="mt-0.5 text-amber-900/80">
                        Partial data missing for &quot;Transportation Needs&quot;. Social agent inferred status from living situation.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-5 py-3">
                <h2 className="flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <DocumentIcon className="h-4 w-4 text-blue-500" />
                  Generated Outputs
                </h2>
              </div>
              <div className="p-4">
                <ul className="space-y-2">
                  <OutputRow title="Combined Summary" subtitle="Primary Report" active />
                  <OutputRow title="Task & Action Plan" subtitle="Recommendations" />
                </ul>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Specialized Agent Raw Logs
                </p>
                <ul className="mt-2 space-y-2 text-sm">
                  <LogRow label="Clinical Agent Log" />
                  <LogRow label="Social Agent Log" />
                  <LogRow label="Behavioral Agent Log" />
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl bg-card-teal text-white shadow-sm">
              <div className="px-5 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-white">
                      <SalesforceIcon className="h-5 w-5" />
                      Salesforce Sync
                    </p>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-white/80">
                      Integration Status
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                      Last Pushed
                    </p>
                    <p className="mt-1 text-sm font-semibold">Oct 25, 09:43 AM</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-xs font-semibold uppercase tracking-wide text-white/70">
                      Record ID
                    </p>
                    <p className="mt-1 text-sm font-semibold">SF-88234182</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-4 w-full rounded-lg bg-white/10 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
                >
                  Resync to Salesforce
                </button>
              </div>
            </div>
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

function AgentChip({ label }: { label: string }) {
  return (
    <div className="rounded-md border border-gray-200 bg-[#F9FAFB] px-3 py-2">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-500">
        {label}
      </p>
      <p className="text-xs font-semibold text-green-600">Success</p>
    </div>
  );
}

function OutputRow({
  title,
  subtitle,
  active,
}: {
  title: string;
  subtitle: string;
  active?: boolean;
}) {
  return (
    <li>
      <button
        type="button"
        className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left transition ${
          active
            ? "border-blue-200 bg-blue-50"
            : "border-gray-200 bg-white hover:bg-gray-50"
        }`}
      >
        <span className="flex items-center gap-2">
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-md ${
              active ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"
            }`}
          >
            <DocMiniIcon className="h-4 w-4" />
          </span>
          <span className="min-w-0">
            <p className="font-semibold text-gray-800">{title}</p>
            <p className="text-xs text-gray-500">{subtitle}</p>
          </span>
        </span>
        <ChevronRightIcon className="h-4 w-4 text-gray-400" />
      </button>
    </li>
  );
}

function LogRow({ label }: { label: string }) {
  return (
    <li className="flex items-center gap-2 text-gray-700">
      <LogIcon className="h-4 w-4 text-gray-500" />
      <span className="font-medium">{label}</span>
    </li>
  );
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}
function InfoIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  );
}
function ListIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
    </svg>
  );
}
function FlagIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 22V4" />
      <path d="M4 4h14l-2 5 2 5H4" />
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
function AlertIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}
function DocumentIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
  );
}
function DocMiniIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  );
}
function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
function LogIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v16H4z" />
      <path d="M8 8h8M8 12h8M8 16h6" />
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
function BuildingIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
    </svg>
  );
}
