import { NavLink } from 'react-router-dom';
import { ChevronLeft, ChevronRight, FolderKanban } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { mainNavItems } from '../constants/navigation.js';

export default function Sidebar({ collapsed, onToggleCollapse }) {
  const { user } = useAuth();

  return (
    <aside className={`glass hidden shrink-0 flex-col rounded-[28px] p-5 lg:flex ${collapsed ? 'w-[92px]' : 'w-[280px]'}`}>
      <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/20 via-slate-900 to-teal-500/10 p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/15 text-cyan-300">
              <FolderKanban className="h-6 w-6" />
            </div>
            {!collapsed ? (
              <div>
                <p className="text-xs uppercase tracking-[0.32em] text-cyan-200/70">FlowSync</p>
                <h1 className="font-display text-2xl font-bold text-white">Workspace OS</h1>
              </div>
            ) : null}
          </div>
          <button onClick={onToggleCollapse} className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10" aria-label="Toggle sidebar">
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
        {!collapsed ? <p className="mt-4 text-sm leading-6 text-slate-300">Collaborative planning, delivery tracking, and realtime execution in one focused SaaS workspace.</p> : null}
      </div>

      <nav className="mt-6 space-y-2">
        {mainNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${isActive ? 'bg-cyan-400/15 text-cyan-200 ring-1 ring-cyan-400/20' : 'text-slate-300 hover:bg-white/5 hover:text-white'} ${collapsed ? 'justify-center' : ''}`
              }
              title={item.label}
            >
              <Icon className="h-4 w-4" />
              {!collapsed ? item.label : null}
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-4">
        {!collapsed ? <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Signed in as</p> : null}
        <div className="mt-3 flex items-center gap-3">
          <img src={user?.avatar || `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(user?.name || 'FlowSync')}`} alt={user?.name || 'User'} className="h-11 w-11 rounded-2xl border border-white/10 object-cover" />
          {!collapsed ? (
            <div>
            <p className="font-semibold text-white">{user?.name || 'FlowSync User'}</p>
            <p className="text-xs text-slate-400">{user?.role || 'member'}</p>
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
