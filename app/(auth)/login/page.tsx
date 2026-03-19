import Link from "next/link";
import LoginForm from "./LoginForm";

const LEFT_BG = "#13385B";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <div className="flex w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl">
        {/* Left column - branding */}
        <div
          className="flex w-full flex-col justify-between p-8 text-white md:w-[42%] md:p-10"
          style={{ backgroundColor: LEFT_BG }}
        >
          <div>
            <Link href="/" className="mb-8 flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10">
                <ClockLogoIcon />
              </span>
              <span className="text-lg font-semibold">AI Patient Summarization</span>
            </Link>
            <h1 className="mb-4 text-2xl font-bold leading-tight md:text-3xl">
              Intelligent Care Workflow Automation
            </h1>
            <p className="mb-8 max-w-sm text-sm leading-relaxed text-white/90">
              Transform complex patient assessments into actionable clinical summaries in seconds.
              Designed for Lead Care Managers and Nurses.
            </p>
            <ul className="space-y-5">
              <li className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <ShieldIcon />
                </span>
                <div>
                  <p className="font-semibold">HIPAA Compliant</p>
                  <p className="text-sm text-white/80">
                    Enterprise-grade security for PHI protection.
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <LightningIcon />
                </span>
                <div>
                  <p className="font-semibold">Direct Processing</p>
                  <p className="text-sm text-white/80">
                    No RAG or embeddings. Pure document intelligence.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Right column - form */}
        <div className="flex w-full flex-col justify-between p-8 md:w-[58%] md:p-10">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-slate-900">Welcome Back</h2>
            <p className="mb-6 text-sm text-slate-600">
              Access your clinical dashboard to review patient assessments.
            </p>
            <LoginForm />
          </div>
          <div
            className="mt-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900"
            role="alert"
          >
            Security Notice: This system contains Protected Health Information
          </div>
        </div>
      </div>
    </div>
  );
}

function ClockLogoIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function LightningIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}
