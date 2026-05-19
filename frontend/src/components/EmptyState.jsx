import { Sparkles } from 'lucide-react';

export default function EmptyState({ title, description, actionLabel, onAction }) {
  return (
    <div className="glass flex min-h-[280px] flex-col items-center justify-center rounded-[28px] border-dashed border-white/10 p-8 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
        <Sparkles className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-2xl font-bold text-white">{title}</h3>
      <p className="mt-2 max-w-lg text-sm text-slate-300">{description}</p>
      {actionLabel ? (
        <button onClick={onAction} className="mt-6 rounded-2xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
