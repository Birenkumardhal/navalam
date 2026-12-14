import { useNavigate } from "react-router-dom";
import Link from "@/components/ui/Link";

function LostPathMark() {
  return (
    <div className="relative mx-auto h-[168px] w-[168px]" aria-hidden="true">
      <span className="not-found-ring absolute inset-3 rounded-full border border-green/40" />
      <span className="absolute inset-0 rounded-full bg-[#80b230]/10" />
      <div className="not-found-float absolute inset-0 grid place-items-center">
        <svg viewBox="0 0 120 120" className="h-[132px] w-[132px]">
          <circle cx="60" cy="60" r="46" fill="#fff" stroke="#80b230" strokeWidth="2" />
          <path d="M60 86c0-14 16-16 16-28a16 16 0 1 0-32 0c0 12 16 14 16 28" fill="none" stroke="#f18405" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="40" r="5" fill="#80b230" />
          <path d="M60 78v12" stroke="#5f8f22" strokeWidth="3" strokeLinecap="round" />
          <path d="M52 96h16" stroke="#5f8f22" strokeWidth="3" strokeLinecap="round" />
          <path d="M60 78c-10 1-16-6-16-12 10 1 16 7 16 12zm0 0c10 1 16-6 16-12-10 1-16 7-16 12z" fill="#80b230" />
        </svg>
      </div>
    </div>
  );
}

export function NotFoundPage() {
  const navigate = useNavigate();
  const canGoBack = (window.history.state?.idx ?? 0) > 0;

  return (
    <main className="bg-[#fafafa]">
      <section className="mx-auto flex min-h-[68vh] max-w-[760px] flex-col items-center justify-center px-6 py-16 text-center sm:px-8 sm:py-20">
        <LostPathMark />
        <p className="mt-8 font-[family-name:var(--font-poppins)] text-sm font-medium uppercase tracking-[0.22em] text-green">
          Error 404
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-poppins)] text-[36px] font-medium leading-tight text-[#232222] sm:text-[48px]">
          404 – Page Not Found
        </h1>
        <p className="mt-4 max-w-[520px] font-[family-name:var(--font-poppins)] text-[16px] font-light leading-7 text-[#555]">
          Oops! The page you're looking for doesn't exist or may have been moved.
        </p>
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/"
            className="gradient-orange inline-flex h-12 w-full items-center justify-center rounded-full px-8 font-[family-name:var(--font-lato)] text-base text-white sm:w-auto sm:min-w-[180px]"
          >
            Back to Home
          </Link>
          {canGoBack ? (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full border border-green bg-white px-8 font-[family-name:var(--font-lato)] text-base text-green transition-colors hover:bg-[#80b230]/10 sm:w-auto sm:min-w-[180px]"
            >
              Go Back
            </button>
          ) : null}
        </div>
      </section>
    </main>
  );
}
