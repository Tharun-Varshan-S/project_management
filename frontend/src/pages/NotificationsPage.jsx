import { useEffect } from 'react';
import { BellRing, CheckCheck, CircleAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext.jsx';
import LoadingScreen from '../components/LoadingScreen.jsx';

export default function NotificationsPage() {
  const { notifications, loadNotifications, readNotifications } = useData();

  useEffect(() => {
    loadNotifications();
  }, []);

  if (!notifications) {
    return <LoadingScreen label="Loading notifications..." />;
  }

  const unreadCount = notifications.filter((item) => !item.isRead).length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="scrollbar-thin h-full overflow-y-auto px-4 py-4 md:px-6">
      <div className="glass rounded-[28px] p-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/60">Notifications</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">Activity center</h2>
          </div>
          <button onClick={readNotifications} className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
            <CheckCheck className="h-4 w-4" /> Mark all read
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
          <BellRing className="h-4 w-4" />
          {unreadCount} unread notifications
        </div>

        <div className="mt-5 space-y-3">
          {notifications.length ? notifications.map((notification) => (
            <div key={notification._id} className={`rounded-3xl border p-4 ${notification.isRead ? 'border-white/10 bg-white/5' : 'border-cyan-400/20 bg-cyan-400/10'}`}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950/50 text-cyan-300">
                    <CircleAlert className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{notification.message}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-slate-400">{notification.type}</p>
                  </div>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${notification.isRead ? 'bg-white/5 text-slate-300' : 'bg-cyan-400/20 text-cyan-100'}`}>
                  {notification.isRead ? 'Read' : 'New'}
                </span>
              </div>
            </div>
          )) : <p className="text-sm text-slate-400">No notifications yet.</p>}
        </div>
      </div>
    </motion.div>
  );
}
