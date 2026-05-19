import { CalendarDays, Flag, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDate } from '../utils/format.js';

const priorityStyles = {
  low: 'bg-emerald-400/15 text-emerald-200 border-emerald-400/20',
  medium: 'bg-sky-400/15 text-sky-200 border-sky-400/20',
  high: 'bg-amber-400/15 text-amber-200 border-amber-400/20',
  critical: 'bg-rose-400/15 text-rose-200 border-rose-400/20'
};

export default function TaskCard({ task, onOpen, draggable = true, onDragStart }) {
  return (
    <motion.div
      layout
      draggable={draggable}
      onDragStart={(event) => onDragStart?.(event, task)}
      whileHover={{ y: -4 }}
      className="glass-soft cursor-grab rounded-3xl border p-4 shadow-lg transition active:cursor-grabbing"
    >
      <div className="flex items-start justify-between gap-3">
        <button onClick={() => onOpen(task)} className="text-left">
          <h4 className="font-semibold text-white">{task.title}</h4>
          <p className="mt-1 line-clamp-2 text-sm text-slate-300">{task.description}</p>
        </button>
        <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${priorityStyles[task.priority] || priorityStyles.medium}`}>
          <Flag className="mr-1 inline h-3 w-3" />
          {task.priority}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-400">
        <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
          <CalendarDays className="h-3.5 w-3.5" />
          {formatDate(task.dueDate)}
        </span>
        <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
          <MessageSquare className="h-3.5 w-3.5" />
          {task.comments?.length || 0}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(task.labels || []).slice(0, 3).map((label) => (
          <span key={label} className="rounded-full bg-cyan-400/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-200">
            {label}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
