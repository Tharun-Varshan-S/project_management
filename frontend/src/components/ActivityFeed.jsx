import { CalendarClock, MessageSquareMore, ArrowRightLeft } from 'lucide-react';
import { formatDateTime } from '../utils/format.js';

const iconMap = {
  workspace_created: CalendarClock,
  comment_added: MessageSquareMore,
  status_changed: ArrowRightLeft,
  created: CalendarClock,
  member_added: ArrowRightLeft
};

export default function ActivityFeed({ items = [] }) {
  return (
    <div className="glass rounded-[28px] p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-xl font-bold text-white">Activity</h3>
        <span className="text-xs uppercase tracking-[0.24em] text-slate-400">Live</span>
      </div>
      <div className="space-y-4">
        {items.length ? items.map((item, index) => {
          const Icon = iconMap[item.type] || MessageSquareMore;
          return (
            <div key={`${item._id || item.message || index}`} className="flex gap-3 rounded-2xl border border-white/5 bg-white/5 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{item.message}</p>
                <p className="mt-1 text-xs text-slate-400">{formatDateTime(item.createdAt)}</p>
              </div>
            </div>
          );
        }) : <p className="text-sm text-slate-400">No activity yet.</p>}
      </div>
    </div>
  );
}
