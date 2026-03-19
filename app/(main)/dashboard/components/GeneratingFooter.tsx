export default function GeneratingFooter() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 text-xs text-gray-500 sm:flex-row">
        <span className="flex items-center gap-1.5">
          <BuildingIcon className="h-4 w-4" />
          Central California Alliance for Health • Clinical Informatics
        </span>
        <span>© 2024 AI Patient Summarization System. Confidential PHI Interface.</span>
      </div>
    </footer>
  );
}

function BuildingIcon({ className }: { className?: string }) {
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
      <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
    </svg>
  );
}
