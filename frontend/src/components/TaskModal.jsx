import { X, CalendarDays, Paperclip, CheckSquare2, MessageSquare, ListTodo, Flag } from 'lucide-react';
import { useState } from 'react';
import { formatDateTime } from '../utils/format.js';

export default function TaskModal({ task, comments = [], onClose, onSubmitComment, onToggleChecklist }) {
  const [commentText, setCommentText] = useState('');

  if (!task) return null;

  const totalChecklist = task.checklist?.length || 0;
  const completedChecklist = task.checklist?.filter((item) => item.done).length || 0;

  const submitComment = async (event) => {
    event.preventDefault();
    if (!commentText.trim()) return;
    await onSubmitComment(commentText.trim());
    setCommentText('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 px-4 py-4 backdrop-blur-md md:items-center">
      <div className="glass max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-[32px] shadow-glass">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/60">Task details</p>
            <h3 className="font-display text-2xl font-bold text-white">{task.title}</h3>
          </div>
          <button onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition hover:bg-white/10">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid gap-0 lg:grid-cols-[1.3fr_0.9fr]">
          <div className="scrollbar-thin max-h-[calc(92vh-90px)] overflow-y-auto px-6 py-6">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                <Flag className="mr-1 inline h-3.5 w-3.5" />
                {task.priority}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                <CalendarDays className="mr-1 inline h-3.5 w-3.5" />
                {formatDateTime(task.dueDate)}
              </span>
            </div>

            <p className="mt-5 text-sm leading-7 text-slate-300">{task.description}</p>

            <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4">
              <div className="mb-4 flex items-center gap-2 text-white">
                <ListTodo className="h-4 w-4 text-cyan-300" />
                <h4 className="font-semibold">Checklist</h4>
                <span className="text-xs text-slate-400">{completedChecklist}/{totalChecklist}</span>
              </div>
              <div className="space-y-3">
                {(task.checklist || []).length ? task.checklist.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onToggleChecklist?.(item.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${item.done ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-100' : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'}`}
                  >
                    <span className={`h-4 w-4 rounded-md border ${item.done ? 'border-emerald-300 bg-emerald-300' : 'border-slate-500'}`} />
                    <span className="text-sm">{item.title}</span>
                  </button>
                )) : <p className="text-sm text-slate-400">No checklist items yet.</p>}
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4">
              <div className="mb-4 flex items-center gap-2 text-white">
                <Paperclip className="h-4 w-4 text-cyan-300" />
                <h4 className="font-semibold">Attachments</h4>
              </div>
              <div className="space-y-3">
                {(task.attachments || []).length ? task.attachments.map((attachment) => (
                  <a key={attachment.id} href={attachment.url} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/50 px-4 py-3 text-sm text-slate-200 transition hover:bg-white/5">
                    <span>{attachment.name}</span>
                    <span className="text-xs text-slate-400">Open</span>
                  </a>
                )) : <p className="text-sm text-slate-400">No attachments added.</p>}
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4">
              <div className="mb-4 flex items-center gap-2 text-white">
                <MessageSquare className="h-4 w-4 text-cyan-300" />
                <h4 className="font-semibold">Comments</h4>
              </div>
              <form onSubmit={submitComment} className="mb-4 flex gap-3">
                <input
                  value={commentText}
                  onChange={(event) => setCommentText(event.target.value)}
                  placeholder="Write a thoughtful update..."
                  className="flex-1 rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm outline-none placeholder:text-slate-500"
                />
                <button className="rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Send</button>
              </form>

              <div className="space-y-3">
                {comments.length ? comments.map((comment) => (
                  <div key={comment._id} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-white">{comment.user?.name || 'Team member'}</p>
                        <p className="text-xs text-slate-400">{formatDateTime(comment.createdAt)}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-slate-300">{comment.text}</p>
                  </div>
                )) : <p className="text-sm text-slate-400">No comments yet.</p>}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-slate-900/40 px-6 py-6 lg:border-l lg:border-t-0">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <h4 className="font-semibold text-white">Activity log</h4>
              <div className="mt-4 space-y-3">
                {(task.activityLogs || []).length ? task.activityLogs.map((log) => (
                  <div key={log._id} className="rounded-2xl bg-slate-950/40 p-3">
                    <p className="text-sm text-slate-200">{log.message}</p>
                    <p className="mt-1 text-xs text-slate-400">{formatDateTime(log.createdAt)}</p>
                  </div>
                )) : <p className="text-sm text-slate-400">No activity yet.</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
