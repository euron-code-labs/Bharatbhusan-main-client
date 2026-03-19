import Link from "next/link";

const recentGenerations = [
  { id: "PID-88219", time: "2m ago" },
  { id: "PID-77301", time: "1h ago" },
];

export default function DashboardSidebar() {
  return (
    <aside className="w-full space-y-4 lg:w-80 lg:shrink-0">
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="mb-3 flex items-center gap-2">
          <InfoIcon className="h-5 w-5 text-blue-400" />
          <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-700">
            Submission Guidelines
          </h3>
        </div>
        <ul className="space-y-3 text-sm">
          <li className="flex gap-2">
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
            <span>
              <strong className="text-gray-800">Supported Formats:</strong>{" "}
              Standard PDF assessment forms, scanned clinical notes, and EHR
              exports.
            </span>
          </li>
          <li className="flex gap-2">
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
            <span>
              <strong className="text-gray-800">Language Support:</strong>{" "}
              English language documents are currently optimized for clinical
              accuracy.
            </span>
          </li>
          <li className="flex gap-2">
            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
            <span>
              <strong className="text-gray-800">AI Processing:</strong> System
              uses Amazon Bedrock Nova for production-grade clinical reasoning.
            </span>
          </li>
        </ul>
      </div>

      <div className="rounded-xl bg-card-teal p-4 text-white">
        <div className="mb-3 flex items-center gap-2">
          <LockIcon className="h-5 w-5" />
          <h3 className="text-xs font-semibold uppercase tracking-wide">
            Privacy & Security
          </h3>
        </div>
        <p className="mb-4 text-sm text-white/90">
          All patient data is processed in real-time. No data is used for model
          training or stored beyond the session requirements.
        </p>
        <Link
          href="#"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-white underline-offset-2 hover:underline"
        >
          View Security Architecture
          <ExternalLinkIcon className="h-4 w-4" />
        </Link>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-700">
          Recent Generations
        </h3>
        <ul className="space-y-2">
          {recentGenerations.map(({ id, time }) => (
            <li
              key={id}
              className="flex items-center gap-2 text-sm text-gray-700"
            >
              <DocumentIcon className="h-4 w-4 shrink-0 text-green-300" />
              <span className="font-medium">{id}</span>
              <span className="text-gray-500">{time}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function InfoIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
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

function LockIcon({ className }: { className?: string }) {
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
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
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
      aria-hidden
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
      aria-hidden
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
    </svg>
  );
}
