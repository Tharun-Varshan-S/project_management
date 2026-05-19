import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';
import CommandPalette from './CommandPalette.jsx';
import MobileDock from './MobileDock.jsx';

export default function Layout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(() => localStorage.getItem('flowsync_sidebar') === 'collapsed');
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('flowsync_sidebar', sidebarCollapsed ? 'collapsed' : 'expanded');
  }, [sidebarCollapsed]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen(true);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="aurora-bg pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.14]" />
      <div className="mx-auto flex min-h-screen max-w-[1700px] gap-4 px-3 py-3 lg:gap-6 lg:px-6 lg:py-4">
        <Sidebar collapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed((current) => !current)} />
        <div className="flex min-w-0 flex-1 flex-col gap-4 pb-24 lg:pb-0">
          <Topbar onOpenCommandPalette={() => setCommandOpen(true)} onToggleSidebar={() => setSidebarCollapsed((current) => !current)} sidebarCollapsed={sidebarCollapsed} />
          <main className="min-h-0 flex-1 overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/45 shadow-glass backdrop-blur-2xl">
            <Outlet />
          </main>
        </div>
      </div>
      <MobileDock />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
  );
}
