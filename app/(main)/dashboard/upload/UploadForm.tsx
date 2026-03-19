"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";

export default function UploadForm() {
  const router = useRouter();
  const [patientId, setPatientId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f?.type === "application/pdf") setFile(f);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f?.type === "application/pdf") setFile(f);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="patient-id"
          className="mb-1.5 block text-sm font-semibold text-gray-800"
        >
          Patient ID <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            <IdCardIcon />
          </span>
          <input
            id="patient-id"
            type="text"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            placeholder="e.g. CCAH-99283-X"
            className="w-full rounded-lg border border-gray-200 bg-[#F9FAFB] py-2.5 pl-10 pr-4 text-gray-800 placeholder:text-gray-400 focus:border-brand focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand"
          />
        </div>
        <p className="mt-1.5 text-xs text-gray-500">
          Enter the unique identifier from the Health Plan management system.
        </p>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-gray-800">
          Assessment Document (PDF) <span className="text-red-500">*</span>
        </label>
        <label
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`flex min-h-[180px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition ${
            isDragging
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200 bg-[#F9FAFB] hover:border-gray-300 hover:bg-gray-100"
          }`}
        >
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={handleFileChange}
          />
          <CloudUploadIcon className="mb-3 h-12 w-12 text-blue-500" />
          <p className="mb-1 text-sm font-semibold text-gray-700">
            Click to upload or drag and drop
          </p>
          <p className="text-xs text-gray-500">
            Only PDF files are supported (Max 25MB)
          </p>
          {file && (
            <p className="mt-2 text-xs font-medium text-brand">{file.name}</p>
          )}
        </label>
      </div>

      <button
        type="button"
        onClick={() => router.push("/dashboard/upload/generating")}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-cta px-4 py-3.5 font-semibold text-white transition hover:bg-cta-hover sm:w-auto sm:min-w-[220px]"
      >
        <LightningIcon />
        Generate AI Summary
      </button>

      <p className="flex items-center gap-2 text-sm font-medium text-green-600">
        <CheckIcon />
        HIPAA Compliant Processing • End-to-End Encryption
      </p>
    </div>
  );
}

function IdCardIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M8 12h8M8 16h4" />
      <circle cx="12" cy="8" r="2" />
    </svg>
  );
}

function CloudUploadIcon({ className }: { className?: string }) {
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
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M17 8l-5-5-5 5" />
      <path d="M12 3v12" />
      <path d="M4 12a8 8 0 0 1 16 0" />
    </svg>
  );
}

function LightningIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="20"
      height="20"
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
