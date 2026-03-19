"use client";

import { useState } from "react";

const recommendations = [
  {
    id: "nutrition",
    title: "Schedule Nutrition Counseling",
    description:
      "Patient reports difficulty managing diet for Type 2 Diabetes. Recommend referral to registered dietitian for meal planning.",
    priority: "HIGH PRIORITY",
    priorityClass: "bg-red-50 text-red-600",
    assignee: "Sarah Jenkins, RN",
    dueDate: "30-10-2024",
  },
  {
    id: "medication",
    title: "Medication Adherence Review",
    description:
      "Metformin non-compliance noted due to side effects. Needs clinical assessment for alternative dosage or medication.",
    priority: "MEDIUM PRIORITY",
    priorityClass: "bg-blue-50 text-blue-600",
    assignee: "Clinical Team Pool",
    dueDate: "05-11-2024",
  },
];

const timelineItems = [
  {
    type: "clinical" as const,
    title: "Urgent Nutrition Counseling Referral",
    detail: "Due Oct 30 • Assigned to Sarah Jenkins",
    badge: "TODAY",
  },
  {
    type: "social" as const,
    title: "Housing Stability Assessment Call",
    detail: "Due Nov 02 • Assigned to Mark Thompson",
    badge: "IN 3 DAYS",
  },
  {
    type: "behavioral" as const,
    title: "Depression Screening (PHQ-9) Follow-up",
    detail: "Due Nov 08 • Unassigned",
    badge: "NEXT WEEK",
  },
];

export default function RecommendedActionsPage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="min-h-[calc(100vh-57px)] bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
          Patient #CCA-8842-X &gt; Task &amp; Action Plan
        </p>
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-bold text-gray-800">
            Recommended Actions
          </h1>
          <span className="rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-sm font-medium text-blue-700">
            3 New Suggestions
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          {/* Left column */}
          <div className="space-y-6">
            {/* Pending AI Recommendations */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800">
                <ChecklistIcon className="h-5 w-5 text-blue-500" />
                Pending AI Recommendations
              </h2>
              <ul className="space-y-4">
                {recommendations.map((rec) => (
                  <li
                    key={rec.id}
                    className="rounded-lg border border-gray-200 bg-gray-50/50 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <label className="flex cursor-pointer items-start pt-0.5">
                        <input
                          type="checkbox"
                          checked={!!checked[rec.id]}
                          onChange={() => toggle(rec.id)}
                          className="h-4 w-4 rounded border-gray-300 text-brand"
                        />
                      </label>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="font-semibold text-gray-800">
                            {rec.title}
                          </h3>
                          <span className="text-xs font-semibold text-blue-600">
                            REVIEW &amp; ASSIGN
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-gray-600">
                          {rec.description}
                        </p>
                        <span
                          className={`mt-2 inline-block rounded px-2 py-0.5 text-xs font-semibold ${rec.priorityClass}`}
                        >
                          {rec.priority}
                        </span>
                        <div className="mt-4 flex flex-wrap items-center gap-4">
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500">
                              Assignee
                            </label>
                            <select
                              className="mt-0.5 rounded border border-gray-200 bg-white px-2.5 py-1.5 text-sm text-gray-800"
                              defaultValue={rec.assignee}
                            >
                              <option>Sarah Jenkins, RN</option>
                              <option>Clinical Team Pool</option>
                              <option>Mark Thompson</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold uppercase tracking-wide text-gray-500">
                              Due Date
                            </label>
                            <div className="relative mt-0.5">
                              <input
                                type="text"
                                defaultValue={rec.dueDate}
                                className="w-full rounded border border-gray-200 bg-white py-1.5 pl-2.5 pr-8 text-sm text-gray-800"
                              />
                              <CalendarIcon className="absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            </div>
                          </div>
                          <div className="flex items-end">
                            <button
                              type="button"
                              className="rounded-lg bg-blue-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-blue-600"
                            >
                              Create Salesforce Task
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Upcoming Task Timeline */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-lg font-bold text-gray-800">
                Upcoming Task Timeline
              </h2>
              <div className="mb-4 flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  CLINICAL
                </span>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                  <span className="h-2 w-2 rounded-full bg-orange-500" />
                  SOCIAL
                </span>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                  <span className="h-2 w-2 rounded-full bg-purple-500" />
                  BEHAVIORAL
                </span>
              </div>
              <ul className="relative space-y-0">
                {timelineItems.map((item, i) => (
                  <li key={i} className="flex gap-4 pb-6 last:pb-0">
                    <div className="relative flex flex-col items-center">
                      <span
                        className={`h-3 w-3 shrink-0 rounded-full ${
                          item.type === "clinical"
                            ? "bg-red-500"
                            : item.type === "social"
                              ? "bg-orange-500"
                              : "bg-purple-500"
                        }`}
                      />
                      {i < timelineItems.length - 1 && (
                        <span className="absolute top-3 left-1/2 h-full w-0.5 -translate-x-1/2 bg-gray-200" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 rounded-lg border border-gray-100 bg-gray-50/50 p-3">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <p className="font-medium text-gray-800">
                          {item.title}
                        </p>
                        <span className="text-xs font-semibold text-gray-500">
                          {item.badge}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-gray-600">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-blue-500 bg-white px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
              >
                <SalesforceIcon className="h-5 w-5" />
                Sync to Salesforce
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                <PlusIcon className="h-5 w-5" />
                Custom Task
              </button>
            </div>

            {/* Communication Templates */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-base font-bold text-gray-800">
                Communication Templates
              </h3>
              <ul className="space-y-3">
                <li className="rounded-lg border border-gray-100 bg-gray-50/50 p-3">
                  <p className="font-semibold text-gray-800">
                    FOLLOW-UP CALL SCRIPT
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    &quot;Hello, I&apos;m calling from CCAH regarding your
                    recent assessment...&quot;
                  </p>
                </li>
                <li className="rounded-lg border border-gray-100 bg-gray-50/50 p-3">
                  <p className="font-semibold text-gray-800">
                    REFERRAL NOTIFICATION
                  </p>
                  <p className="mt-1 text-sm text-gray-600">
                    Template for notifying primary care physician of SDOH
                    barriers...
                  </p>
                </li>
              </ul>
            </div>

            {/* Quick Summary Export */}
            <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="mb-2 flex items-center gap-2 text-base font-bold text-gray-800">
                <LightningIcon className="h-5 w-5 text-blue-500" />
                Quick Summary Export
              </h3>
              <p className="mb-4 text-sm text-gray-600">
                Prepare a 2-page clinical summary including these tasks for the
                next multidisciplinary team meeting.
              </p>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
              >
                <DocumentIcon className="h-5 w-5" />
                Generate Meeting PDF
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bars */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3 rounded-lg border border-blue-100 bg-blue-50/50 px-4 py-3">
            <SalesforceIcon className="h-8 w-8 text-[#0176d3]" />
            <p className="text-sm font-medium text-gray-800">
              Connected as Sarah Jenkins • Last sync 4m ago
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-lg border border-green-100 bg-green-50/50 px-4 py-3">
            <CheckIcon className="h-8 w-8 text-green-600" />
            <p className="text-sm font-medium text-gray-800">
              All task assignments logged for HIPAA compliance
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChecklistIcon({ className }: { className?: string }) {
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
      <path d="M9 11l3 3L22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14" />
    </svg>
  );
}

function CalendarIcon({ className }: { className?: string }) {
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
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function SalesforceIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M10.006 5.415a4.195 4.195 0 0 1 3.045-1.306c1.56 0 2.954.652 3.978 1.696a4.032 4.032 0 0 1 1.303 2.98c0 .557-.094 1.093-.266 1.597a4.346 4.346 0 0 0-1.567-.296c-2.298 0-4.177 1.878-4.177 4.177 0 .235.02.465.058.69a5.783 5.783 0 0 0-3.374-1.088c-3.143 0-5.692 2.549-5.692 5.692 0 3.142 2.55 5.691 5.692 5.691 2.586 0 4.817-1.726 5.642-4.21.868.497 1.875.78 2.948.78 2.733 0 4.95-2.217 4.95-4.95 0-.267-.022-.528-.063-.783a4.173 4.173 0 0 0 2.666-3.834c0-2.302-1.866-4.168-4.168-4.168a4.17 4.17 0 0 0-3.91 2.647z" />
    </svg>
  );
}

function PlusIcon({ className }: { className?: string }) {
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
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function LightningIcon({ className }: { className?: string }) {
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
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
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
