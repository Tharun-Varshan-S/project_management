export default function LoadingScreen({ label = 'Loading FlowSync...' }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="glass rounded-3xl px-8 py-6 shadow-glass">
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 animate-pulse rounded-full bg-cyan-400" />
          <div className="h-3 w-3 animate-pulse rounded-full bg-teal-400 [animation-delay:120ms]" />
          <div className="h-3 w-3 animate-pulse rounded-full bg-sky-400 [animation-delay:240ms]" />
        </div>
        <p className="mt-4 text-sm text-slate-300">{label}</p>
      </div>
    </div>
  );
}
