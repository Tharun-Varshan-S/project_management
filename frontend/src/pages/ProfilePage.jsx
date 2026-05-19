import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { UserCircle2, ShieldCheck, ClipboardList } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import LoadingScreen from '../components/LoadingScreen.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { loadTasks } = useData();
  const [form, setForm] = useState({ name: '', avatar: '', password: '' });
  const [assignedTasks, setAssignedTasks] = useState([]);

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', avatar: user.avatar || '', password: '' });
      loadTasks({ assignedTo: user._id }).then(setAssignedTasks);
    }
  }, [user]);

  if (!user) {
    return <LoadingScreen label="Loading profile..." />;
  }

  const submit = async (event) => {
    event.preventDefault();
    await updateProfile({ ...form });
    setForm((current) => ({ ...current, password: '' }));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="scrollbar-thin h-full overflow-y-auto px-4 py-4 md:px-6">
      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={submit} className="glass rounded-[28px] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
              <UserCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-cyan-200/60">Profile</p>
              <h2 className="font-display text-3xl font-bold text-white">Edit your identity</h2>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Full name" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
            <input value={form.avatar} onChange={(event) => setForm((current) => ({ ...current, avatar: event.target.value }))} placeholder="Avatar URL" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
            <input value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} type="password" placeholder="New password" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
            <button className="w-full rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Save changes</button>
          </div>

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
              <div>
                <p className="text-sm font-semibold text-white">Access level</p>
                <p className="text-xs text-slate-400">{user.role}</p>
              </div>
            </div>
          </div>
        </form>

        <div className="space-y-4">
          <div className="glass rounded-[28px] p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-white">Assigned tasks</h3>
              <ClipboardList className="h-5 w-5 text-cyan-300" />
            </div>
            <div className="mt-4 space-y-3">
              {assignedTasks.length ? assignedTasks.map((task) => (
                <div key={task._id} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">{task.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{task.priority} priority • {task.status.replace('_', ' ')}</p>
                </div>
              )) : <EmptyState title="No assigned tasks" description="Assigned tasks and activity history will appear here." />}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
