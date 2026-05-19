import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Workflow } from 'lucide-react';
import api from '../api/client.js';
import { useData } from '../context/DataContext.jsx';
import LoadingScreen from '../components/LoadingScreen.jsx';

export default function AdminPage() {
  const { workspaces, loadWorkspaces } = useData();
  const [workspaceId, setWorkspaceId] = useState('');
  const [workspace, setWorkspace] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [role, setRole] = useState('member');

  useEffect(() => {
    loadWorkspaces();
  }, []);

  useEffect(() => {
    if (workspaces[0] && !workspaceId) {
      setWorkspaceId(workspaces[0]._id);
    }
  }, [workspaces]);

  useEffect(() => {
    const load = async () => {
      if (!workspaceId) return;
      const { data } = await api.get('/admin/workspace', { params: { workspaceId } });
      setWorkspace(data.workspace);
    };

    load();
  }, [workspaceId]);

  const memberOptions = useMemo(() => workspace?.members || [], [workspace]);

  const submitRole = async (event) => {
    event.preventDefault();
    await api.put('/admin/role', { userId: selectedUserId, role });
    const { data } = await api.get('/admin/workspace', { params: { workspaceId } });
    setWorkspace(data.workspace);
  };

  if (!workspace) {
    return <LoadingScreen label="Loading admin tools..." />;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="scrollbar-thin h-full overflow-y-auto px-4 py-4 md:px-6">
      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={submitRole} className="glass rounded-[28px] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-400/10 text-rose-300">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-cyan-200/60">Admin settings</p>
              <h2 className="font-display text-3xl font-bold text-white">Role governance</h2>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <select value={workspaceId} onChange={(event) => setWorkspaceId(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none">
              {workspaces.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}
            </select>
            <select value={selectedUserId} onChange={(event) => setSelectedUserId(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none">
              <option value="">Select a member</option>
              {memberOptions.map((member) => <option key={member.userId} value={member.userId}>{member.user?.name || member.userId}</option>)}
            </select>
            <select value={role} onChange={(event) => setRole(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none">
              <option value="member">Member</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
            <button className="w-full rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Update role</button>
          </div>
        </form>

        <div className="glass rounded-[28px] p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-bold text-white">Workspace members</h3>
            <Workflow className="h-5 w-5 text-cyan-300" />
          </div>
          <div className="mt-4 space-y-3">
            {memberOptions.map((member) => (
              <div key={member.userId} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <p className="text-sm font-semibold text-white">{member.user?.name || 'Unknown member'}</p>
                <p className="mt-1 text-xs text-slate-400">{member.user?.email}</p>
                <div className="mt-3 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-100">{member.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
