"use client";

import { useState } from "react";
import Link from "next/link";
import GeneratingFooter from "../../components/GeneratingFooter";

const steps = [
  {
    id: "extract",
    label: "Extracting patient data",
    status: "completed" as const,
  },
  {
    id: "agents",
    label: "Running clinical AI agents",
    status: "in_progress" as const,
  },
  {
    id: "summary",
    label: "Generating summary",
    status: "pending" as const,
  },
];

export default function GeneratingPage() {
  const [showLogs, setShowLogs] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-57px)] flex-col bg-[#F5F8FA]">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-6 flex justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-blue-500 text-blue-600">
              <BrainIcon className="h-7 w-7" />
            </span>
          </div>
          <h1 className="mb-2 text-center text-xl font-bold text-gray-800 sm:text-2xl">
            Generating AI Patient Summary
          </h1>
          <p className="mb-8 text-center text-sm text-gray-500">
            Please wait while our clinical agents analyze the assessment documents.
          </p>

          <ul className="space-y-0 overflow-hidden rounded-xl">
            {steps.map((step) => (
              <li
                key={step.id}
                className={`flex items-center gap-4 px-4 py-3 ${
                  step.status === "completed"
                    ? "bg-green-50"
                    : step.status === "in_progress"
                      ? "bg-blue-50"
                      : "bg-gray-50"
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                  {step.status === "completed" && (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <CheckIcon className="h-5 w-5" />
                    </span>
                  )}
                  {step.status === "in_progress" && (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <AgentIcon className="h-5 w-5" />
                    </span>
                  )}
                  {step.status === "pending" && (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 text-gray-400">
                      <HourglassIcon className="h-5 w-5" />
                    </span>
                  )}
                </span>
                <span
                  className={`flex-1 text-sm font-medium ${
                    step.status === "pending" ? "text-gray-400" : "text-gray-800"
                  }`}
                >
                  {step.label}
                </span>
                <span
                  className={`text-xs font-semibold uppercase tracking-wide ${
                    step.status === "completed"
                      ? "text-green-600"
                      : step.status === "in_progress"
                        ? "text-blue-600"
                        : "text-gray-400"
                  }`}
                >
                  {step.status === "completed"
                    ? "COMPLETED"
                    : step.status === "in_progress"
                      ? "IN PROGRESS"
                      : "PENDING"}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-4">
            <Link
              href="/dashboard/upload"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-200"
            >
              <XIcon className="h-4 w-4" />
              Cancel Generation
            </Link>
            <Link
              href="/dashboard/upload/failed"
              className="self-center text-xs font-semibold uppercase tracking-wide text-gray-400 hover:text-gray-600"
            >
              View failure example
            </Link>

            <button
              type="button"
              onClick={() => setShowLogs(!showLogs)}
              className="flex items-center gap-2 self-start text-left text-xs font-semibold uppercase tracking-wide text-gray-600 hover:text-gray-800"
            >
              <span
                className={`inline-block transition ${showLogs ? "rotate-90" : ""}`}
              >
                &gt;
              </span>
              View System Logs
            </button>
            {showLogs && (
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-xs text-gray-600">
                <p>[INFO] Loading assessment document...</p>
                <p>[INFO] Extracting patient data... Done.</p>
                <p>[INFO] Invoking clinical agents...</p>
              </div>
            )}
          </div>
        </div>
      </div>
      <GeneratingFooter />
    </div>
  );
}

function BrainIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.04 2.5 2.5 0 0 1-2.96-3.04A2.5 2.5 0 0 1 2 14.5V9a2.5 2.5 0 0 1 4.58-1.38 2.5 2.5 0 0 1 2.96-3.04A2.5 2.5 0 0 1 9.5 2Z" />
      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.04 2.5 2.5 0 0 0 2.96-3.04A2.5 2.5 0 0 0 22 14.5V9a2.5 2.5 0 0 0-4.58-1.38 2.5 2.5 0 0 0-2.96-3.04A2.5 2.5 0 0 0 14.5 2Z" />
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
      aria-hidden
    >
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function AgentIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function HourglassIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 22h14M5 2h14M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" />
      <path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}
