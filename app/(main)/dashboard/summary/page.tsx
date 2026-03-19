"use client";

import { useState } from "react";
import Link from "next/link";

export default function PatientSummaryPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="min-h-[calc(100vh-57px)] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
          Patients &gt; Summary
        </p>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-gray-800">
              Patient AI Summary
            </h1>
            <span className="rounded-full bg-gray-100 px-3 py-0.5 text-xs font-medium text-gray-600">
              v2.4 Generative
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/dashboard/summary/evidence"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
            >
              View Evidence
            </Link>
            <Link
              href="/dashboard/summary/actions"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
            >
              Task &amp; Action Plan
            </Link>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
            >
              <RefreshIcon className="h-4 w-4" />
              Regenerate
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50"
            >
              <DownloadIcon className="h-4 w-4" />
              Download PDF
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0176d3] px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#0160a3]"
            >
              <CloudIcon className="h-4 w-4" />
              Send to Salesforce
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            {/* Patient Overview */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
                  <PersonIcon className="h-5 w-5 text-blue-500" />
                  Patient Overview
                </h2>
                <span className="rounded-md bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
                  High Risk Level
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Patient ID
                  </p>
                  <p className="mt-0.5 font-medium text-gray-800">#CCA-8842-X</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Assessment Date
                  </p>
                  <p className="mt-0.5 font-medium text-gray-800">Oct 24, 2024</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Assigned LCM
                  </p>
                  <p className="mt-0.5 font-medium text-gray-800">Sarah Jenkins</p>
                </div>
              </div>
            </div>

            {/* Clinical Conditions */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                <StethoscopeIcon className="h-5 w-5 text-blue-500" />
                Clinical Conditions
              </h2>
              <div className="space-y-3">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Primary Diagnosis
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800">
                      Diabetes Type II
                    </span>
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-800">
                      Cardiac Risk (High)
                    </span>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                      COPD
                    </span>
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Pulmonary Issues
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-800">
                      Shortness of Breath
                    </span>
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-800">
                      O2 Dependency
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Behavioral Health */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                <BrainIcon className="h-5 w-5 text-purple-500" />
                Behavioral Health
              </h2>
              <div className="space-y-3">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Psychosocial Status
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800">
                      Depression Risk (PHQ-9: 14)
                    </span>
                    <span className="rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800">
                      Substance Use History
                    </span>
                  </div>
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Cognitive Indicators
                  </p>
                  <p className="text-sm italic text-gray-600">
                    Mild cognitive impairment noted during assessment interviews.
                  </p>
                </div>
              </div>
            </div>

            {/* Social Risk Factors (SDOH) */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
                <HouseIcon className="h-5 w-5 text-orange-500" />
                Social Risk Factors (SDOH)
              </h2>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1.5 text-sm font-medium text-red-800">
                  <HouseIcon className="h-4 w-4 text-red-600" />
                  Instability Reported
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1.5 text-sm font-medium text-orange-800">
                  <AppleIcon className="h-4 w-4 text-orange-600" />
                  Food Insecurity
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-3 py-1.5 text-sm font-medium text-sky-800">
                  <CarIcon className="h-4 w-4 text-sky-600" />
                  Transportation Issues
                </span>
              </div>
            </div>
          </div>

          {/* Recommended Actions */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
              <div className="bg-slate-800 px-4 py-3">
                <h2 className="flex items-center gap-2 text-base font-bold text-white">
                  <ListIcon className="h-5 w-5" />
                  Recommended Actions
                </h2>
                <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-white/80">
                  Priority Care Plan Tasks
                </p>
              </div>
              <div className="space-y-0 bg-white p-4">
                {[
                  {
                    id: "followup",
                    title: "Schedule Follow-up Call",
                    desc: "Contact patient within 48 hours to confirm assessment accuracy.",
                    tag: "HIGH PRIORITY",
                    tagClass: "bg-red-50 text-red-600",
                  },
                  {
                    id: "nutrition",
                    title: "Nutrition Counseling",
                    desc: "Refer to SDOH specialist for food bank coordination.",
                    tag: "SOCIAL REFERRAL",
                    tagClass: "bg-blue-50 text-blue-600",
                  },
                  {
                    id: "medication",
                    title: "Medication Review",
                    desc: "Pharmacist reconciliation needed for new COPD inhalers.",
                    tag: "CLINICAL TASK",
                    tagClass: "bg-gray-100 text-gray-700",
                  },
                ].map((item) => (
                  <label
                    key={item.id}
                    className="flex cursor-pointer gap-3 border-b border-gray-100 py-3 last:border-0"
                  >
                    <input
                      type="checkbox"
                      checked={!!checked[item.id]}
                      onChange={() => toggle(item.id)}
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-brand"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-gray-800">{item.title}</p>
                      <p className="mt-0.5 text-sm text-gray-600">{item.desc}</p>
                      <span
                        className={`mt-1.5 inline-block rounded px-2 py-0.5 text-xs font-semibold ${item.tagClass}`}
                      >
                        {item.tag}
                      </span>
                    </div>
                  </label>
                ))}
                <button
                  type="button"
                  className="mt-3 w-full rounded-lg border border-blue-200 bg-transparent py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
                >
                  Add Custom Action
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PersonIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function StethoscopeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 2v2M5 2v2a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3V2" />
      <path d="M5 8v12a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V8" />
      <path d="M9 14h6M12 11v6" />
    </svg>
  );
}

function BrainIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.04 2.5 2.5 0 0 1-2.96-3.04A2.5 2.5 0 0 1 2 14.5V9a2.5 2.5 0 0 1 4.58-1.38 2.5 2.5 0 0 1 2.96-3.04A2.5 2.5 0 0 1 9.5 2Z" />
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.04 2.5 2.5 0 0 0 2.96-3.04A2.5 2.5 0 0 0 22 14.5V9a2.5 2.5 0 0 0-4.58-1.38 2.5 2.5 0 0 0-2.96-3.04A2.5 2.5 0 0 0 14.5 2Z" />
    </svg>
  );
}

function HouseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </svg>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2c.5 2 2 4 4 4 0 2-1 4-4 6-2 2-3 4-3 6a4 4 0 0 0 8 0c0-2-1-4-3-6-3-2-4-4-4-6 2 0 3.5-2 4-4Z" />
    </svg>
  );
}

function CarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
      <path d="M5 12h14l-1.5-4.5A2 2 0 0 0 16 6H8a2 2 0 0 0-1.5 1.5L5 12z" />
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

function RefreshIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M21 21v-5h-5" />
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

function CloudIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path d="M12 12v9" />
      <path d="m16 16-4-4-4 4M12 21V16" />
    </svg>
  );
}
