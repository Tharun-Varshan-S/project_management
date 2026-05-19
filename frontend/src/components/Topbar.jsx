import { Search, SunMedium, MoonStar, BellRing, LogOut, PanelLeftClose, Command } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';
import { useData } from '../context/DataContext.jsx';

export default function Topbar({ onOpenCommandPalette, onToggleSidebar, sidebarCollapsed }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { notifications } = useData();

  return (
    <header className="glass flex flex-col gap-4 rounded-[28px] px-4 py-4 md:flex-row md:items-center md:justify-between md:px-5">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/60">Collaborative delivery platform</p>
        <div className="mt-1 flex items-center gap-3">
          <h2 className="font-display text-2xl font-bold text-white">Ship work with clarity</h2>
          <button onClick={onToggleSidebar} className="hidden rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-200 transition hover:bg-white/10 lg:inline-flex" aria-label="Toggle sidebar">
            <PanelLeftClose className={`h-4 w-4 transition ${sidebarCollapsed ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      <div className="flex flex-1 items-center gap-3 md:max-w-3xl md:justify-end">
        <button onClick={onOpenCommandPalette} className="hidden flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-400 transition hover:bg-white/10 md:flex">
          <Search className="h-4 w-4" />
          <span className="w-full text-left text-sm outline-none placeholder:text-slate-500">Search projects, tasks, members</span>
          <span className="hidden items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-slate-300 xl:inline-flex">
            <Command className="h-3 w-3" /> K
          </span>
        </button>

        <button onClick={onOpenCommandPalette} className="flex h-12 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-slate-300 transition hover:bg-white/10 md:hidden">
          <Search className="h-4 w-4" />
          Search
        </button>

        <button onClick={toggleTheme} className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:bg-white/10">
          {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
        </button>

        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          <BellRing className="h-4 w-4 text-slate-200" />
          {notifications.filter((item) => !item.isRead).length > 0 ? <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-cyan-400" /> : null}
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-2">
          <img src={user?.avatar || `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(user?.name || 'FlowSync')}`} alt={user?.name || 'User'} className="h-9 w-9 rounded-xl object-cover" />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-white">{user?.name || 'Guest'}</p>
            <p className="text-xs text-slate-400">{user?.email || 'Signed in'}</p>
          </div>
        </div>

        <button onClick={logout} className="flex h-12 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 text-sm font-semibold text-slate-200 transition hover:bg-rose-500/10 hover:text-rose-200">
          <LogOut className="h-4 w-4" />
          Sign out
        </button>
      </div>
    </header>
  );
}
