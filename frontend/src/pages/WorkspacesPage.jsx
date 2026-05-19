import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Users2, Layers3 } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function WorkspacesPage() {
  const navigate = useNavigate();
  const { workspaces, loadWorkspaces, createWorkspace } = useData();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadWorkspaces();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    if (!name.trim()) return;
    await createWorkspace({ name, description });
    setName('');
    setDescription('');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="scrollbar-thin h-full overflow-y-auto px-4 py-4 md:px-6">
      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={submit} className="glass rounded-[28px] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
              <Plus className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-cyan-200/60">Workspace</p>
              <h3 className="font-display text-2xl font-bold text-white">Create a new space</h3>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Workspace name" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
            <textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={5} placeholder="Workspace description" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
            <button className="w-full rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Create workspace</button>
          </div>
        </form>

        <div className="grid gap-4">
          {workspaces.length ? workspaces.map((workspace) => (
            <button key={workspace._id} onClick={() => navigate(`/workspaces/${workspace._id}`)} className="glass rounded-[28px] p-5 text-left transition hover:-translate-y-1 hover:bg-white/10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{workspace.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{workspace.description || 'No description available.'}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-cyan-300">
                  <Layers3 className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-400">
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
                  <Users2 className="h-4 w-4" />
                  {workspace.members?.length || 0} members
                </span>
                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-cyan-200">Open workspace</span>
              </div>
            </button>
          )) : <EmptyState title="No workspaces yet" description="Create your first workspace to begin organizing projects and boards." actionLabel="Create one" onAction={() => document.querySelector('input')?.focus()} />}
        </div>
      </div>
    </motion.div>
  );
}
