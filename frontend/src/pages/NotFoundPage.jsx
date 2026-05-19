import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <div className="glass max-w-xl rounded-[32px] p-8 shadow-glass">
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/60">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-white">Page not found</h1>
        <p className="mt-3 text-sm text-slate-300">The route you tried to open does not exist in FlowSync.</p>
        <Link to="/dashboard" className="mt-6 inline-flex rounded-2xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950">
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
