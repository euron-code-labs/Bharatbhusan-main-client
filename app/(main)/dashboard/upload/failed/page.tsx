"use client";

import { useState } from "react";
import Link from "next/link";
import GeneratingFooter from "../../components/GeneratingFooter";

const fixes = [
  "Ensure PDF is not password protected.",
  "Use a high-quality digital export (non-scanned).",
  "Verify Patient ID matches the document content.",
];

const issues = [
  {
    title: "Missing Patient ID",
    description: "System could not find a valid ID in the metadata.",
  },
  {
    title: "Extraction Error",
    description: "AI agents failed to parse structured clinical data.",
  },
  {
    title: "Service Timeout",
    description: "The LLM provider (Bedrock) took too long to respond.",
  },
];

export default function GenerationFailedPage() {
  const [showTech, setShowTech] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-57px)] flex-col bg-[#F8FAFC]">
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-3xl">
          <div className="mb-6 flex flex-col items-center text-center">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <AlertIcon className="h-7 w-7" />
            </span>
            <h1 className="text-2xl font-bold text-gray-800">Generation Failed</h1>
            <p className="mt-2 max-w-xl text-sm text-gray-500">
              We encountered an issue while processing the patient assessment.
              Please review the details below to resolve the problem.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="grid gap-0 md:grid-cols-2">
              <div className="border-b border-gray-100 p-6 md:border-b-0 md:border-r">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Detected Issue
                </p>
                <div className="mt-4 flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                    <PdfIcon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="font-semibold text-gray-800">
                      Unsupported Document Format
                    </p>
                    <p className="mt-1 text-sm text-gray-600">
                      The uploaded PDF contains scanned images without a text
                      layer, or the file is password protected.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  Suggested Fixes
                </p>
                <ul className="mt-4 space-y-3">
                  {fixes.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-50 text-green-600">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-gray-100 bg-[#F9FAFB] p-5 sm:flex-row sm:items-center sm:justify-center">
              <Link
                href="/dashboard/upload/generating"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
              >
                <RefreshIcon className="h-4 w-4" />
                Retry Processing
              </Link>
              <Link
                href="/dashboard/upload"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-6 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
              >
                <UploadIcon className="h-4 w-4" />
                Upload Different File
              </Link>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {issues.map((i) => (
              <div key={i.title} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="mb-2 flex items-center gap-2 text-gray-600">
                  <SmallDocIcon className="h-4 w-4" />
                  <p className="text-sm font-semibold text-gray-800">{i.title}</p>
                </div>
                <p className="text-sm text-gray-500">{i.description}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowTech((v) => !v)}
            className="mt-5 flex w-full items-center justify-between rounded-xl bg-slate-900 px-4 py-3 text-left text-sm font-semibold text-white shadow-sm hover:bg-slate-800"
          >
            <span className="flex items-center gap-2">
              <CodeIcon className="h-4 w-4" />
              Technical Admin Details
            </span>
            <ChevronDownIcon className={`h-4 w-4 transition ${showTech ? "rotate-180" : ""}`} />
          </button>
          {showTech && (
            <div className="rounded-b-xl border border-t-0 border-gray-200 bg-white p-4 font-mono text-xs text-gray-600">
              <p>[run] id=RUN-7731-M-2024</p>
              <p>[error] code=UNSUPPORTED_DOCUMENT_FORMAT</p>
              <p>[textract] text_layer=false password_protected=unknown</p>
              <p>[hint] re-upload digitally exported PDF or remove password protection</p>
            </div>
          )}
        </div>
      </div>

      <GeneratingFooter />
    </div>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v5" />
      <path d="M12 16h.01" />
    </svg>
  );
}
function PdfIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h5" />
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
function UploadIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M17 8l-5-5-5 5" />
      <path d="M12 3v12" />
    </svg>
  );
}
function SmallDocIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  );
}
function CodeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m16 18 6-6-6-6" />
      <path d="m8 6-6 6 6 6" />
    </svg>
  );
}
function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
