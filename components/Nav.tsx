import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold text-slate-800 hover:text-brand"
        >
          AI Patient Summarization
        </Link>
        <ul className="flex items-center gap-6">
          <li>
            <Link
              href="/"
              className="text-sm font-medium text-slate-600 hover:text-brand"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard"
              className="text-sm font-medium text-slate-600 hover:text-brand"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard/patients"
              className="text-sm font-medium text-slate-600 hover:text-brand"
            >
              Patients
            </Link>
          </li>
          <li>
            <Link
              href="/login"
              className="text-sm font-medium text-slate-600 hover:text-brand"
            >
              Log in
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
