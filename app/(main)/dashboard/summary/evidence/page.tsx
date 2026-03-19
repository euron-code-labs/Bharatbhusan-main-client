"use client";

import { useState } from "react";

const clinicalFindings = [
  {
    category: "DIABETES MANAGEMENT",
    quote:
      "Patient reports consistent fasting blood glucose levels between 140-160 mg/dL over the last 14 days. Non-compliance with evening metformin dose noted due to gastric upset.",
    source: "Source: Page 4, Section 2.1 (Clinical Assessment)",
  },
  {
    category: "CARDIAC RISK",
    quote:
      "Auscultation revealed bilateral rales in lower lobes. Patient complains of increased orthopnea requiring three pillows for sleep.",
    source: "Source: Page 6, Vital Signs Log",
  },
];

const socialFindings = [
  {
    category: "HOUSING INSTABILITY",
    quote:
      "Subject indicates that current living situation is month-to-month. Expressed concern regarding upcoming rent increase and potential eviction by end of November.",
    source: "Source: Page 12, Social Worker Interview",
  },
];

export default function ClinicalEvidencePage() {
  const [correction, setCorrection] = useState("");

  return (
    <div className="min-h-[calc(100vh-57px)] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
          Patient #CCA-8842-X &gt; Evidence &amp; Highlights
        </p>
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold text-gray-800">
            Clinical Evidence View
          </h1>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-sm font-medium text-blue-700">
            <CheckIcon className="h-4 w-4" />
            Source Verified
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
          {/* Left column: Findings */}
          <div className="space-y-6">
            {/* Clinical Agent Findings */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800">
                    <StethoscopeIcon className="h-5 w-5 text-blue-500" />
                    Clinical Agent Findings
                  </h2>
                  <p className="mt-0.5 text-sm text-gray-500">
                    3 Key Evidence Items Extracted
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Confidence
                  </span>
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-green-500"
                      style={{ width: "98%" }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">98%</span>
                </div>
              </div>
              <ul className="space-y-4">
                {clinicalFindings.map((item, i) => (
                  <li
                    key={i}
                    className="overflow-hidden rounded-lg border border-gray-100 bg-gray-50/50"
                  >
                    <div className="bg-[#FEE2E2] px-3 py-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wide text-[#B91C1C]">
                        {item.category}
                      </span>
                    </div>
                    <div className="p-3">
                      <p className="italic text-gray-700">{item.quote}</p>
                      <p className="mt-2 text-xs text-gray-500">{item.source}</p>
                      <a
                        href="#"
                        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
                      >
                        View in PDF
                        <ExternalLinkIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Agent (SDOH) Findings */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800">
                    <HouseIcon className="h-5 w-5 text-orange-500" />
                    Social Agent (SDOH) Findings
                  </h2>
                  <p className="mt-0.5 text-sm text-gray-500">
                    2 Key Evidence Items Extracted
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Confidence
                  </span>
                  <div className="h-2 w-24 overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full bg-blue-500"
                      style={{ width: "85%" }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">85%</span>
                </div>
              </div>
              <ul className="space-y-4">
                {socialFindings.map((item, i) => (
                  <li
                    key={i}
                    className="overflow-hidden rounded-lg border border-gray-100 bg-gray-50/50"
                  >
                    <div className="bg-[#FEE2E2] px-3 py-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wide text-[#B91C1C]">
                        {item.category}
                      </span>
                    </div>
                    <div className="p-3">
                      <p className="italic text-gray-700">{item.quote}</p>
                      <p className="mt-2 text-xs text-gray-500">{item.source}</p>
                      <a
                        href="#"
                        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline"
                      >
                        View in PDF
                        <ExternalLinkIcon className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column: PDF viewer + Correction form */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700"
              >
                <DocumentIcon className="h-4 w-4" />
                Open Original PDF
              </button>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
              >
                <CheckIcon className="h-4 w-4" />
                Verify All
              </button>
            </div>

            {/* PDF Viewer placeholder */}
            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between bg-slate-800 px-3 py-2">
                <span className="truncate text-sm font-medium text-white">
                  assessment_oct_2024.pdf
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    className="rounded p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
                    aria-label="Search"
                  >
                    <SearchIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="rounded p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
                    aria-label="Zoom out"
                  >
                    <ZoomOutIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    className="rounded p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
                    aria-label="Zoom in"
                  >
                    <ZoomInIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="relative flex min-h-[280px] items-center justify-center bg-slate-900">
                <div className="absolute left-0 top-0 h-full w-1 bg-orange-500" />
                <div className="flex flex-col items-center gap-2 text-white/90">
                  <EyeIcon className="h-14 w-14 text-white/40" />
                  <p className="text-sm font-medium">Interactive PDF Viewer</p>
                  <p className="text-xs text-white/60">Deep Link Active</p>
                </div>
              </div>
            </div>

            {/* Request Correction */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="flex items-center gap-2 text-base font-bold text-gray-800">
                <CheckIcon className="h-5 w-5 text-blue-500" />
                Request Correction
              </h3>
              <p className="mt-1.5 text-sm text-gray-500">
                Note any inaccuracies or missed context for the clinical AI
                agents to re-process.
              </p>
              <textarea
                value={correction}
                onChange={(e) => setCorrection(e.target.value)}
                placeholder="Explain what needs to be corrected..."
                rows={4}
                className="mt-3 w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="button"
                className="mt-3 w-full rounded-lg bg-blue-500 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                Submit for AI Re-evaluation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function StethoscopeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 2v2M5 2v2a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3V2" />
      <path d="M5 8v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V8" />
      <path d="M9 14h6M12 11v6" />
    </svg>
  );
}

function HouseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  );
}

function ExternalLinkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <path d="M15 3h6v6M10 14L21 3" />
    </svg>
  );
}

function DocumentIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function ZoomInIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
      <path d="M11 8v6M8 11h6" />
    </svg>
  );
}

function ZoomOutIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
      <path d="M8 11h6" />
    </svg>
  );
}

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
