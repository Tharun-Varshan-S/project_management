import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, X } from 'lucide-react';
import { quickActions } from '../constants/navigation.js';

export default function CommandPalette({ open, onOpenChange }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (open) {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const actions = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    return quickActions.filter((action) => action.label.toLowerCase().includes(normalized));
  }, [query]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-start justify-center bg-slate-950/70 px-4 pt-20 backdrop-blur-lg sm:pt-28">
      <div className="glass w-full max-w-2xl overflow-hidden rounded-[28px] shadow-glass">
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search actions and routes..."
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
          <button onClick={() => onOpenChange(false)} className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 text-slate-300 transition hover:bg-white/10">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto p-2">
          <div className="mb-2 flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-500">
            <Sparkles className="h-3.5 w-3.5" />
            Quick navigation
          </div>
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.label}
                onClick={() => {
                  navigate(action.to);
                  onOpenChange(false);
                }}
                className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition hover:bg-white/5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-200">
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{action.label}</span>
                  <span className="block text-xs text-slate-400">Go to {action.to}</span>
                </span>
              </button>
            );
          })}
          {!actions.length ? <p className="px-4 py-6 text-sm text-slate-400">No matching actions.</p> : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
