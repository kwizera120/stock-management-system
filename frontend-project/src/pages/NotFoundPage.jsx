import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="panel max-w-lg p-10 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-600">404</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-slate-950">Page not found</h1>
        <p className="mt-4 text-sm text-slate-500">
          The page you requested does not exist in this CRPMS workspace.
        </p>
        <Link to="/dashboard" className="primary-btn mt-8">
          Return to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
