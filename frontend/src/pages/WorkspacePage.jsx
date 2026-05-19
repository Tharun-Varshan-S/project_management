import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BriefcaseBusiness, MailPlus, ShieldCheck, Users2 } from 'lucide-react';
import { useData } from '../context/DataContext.jsx';
import ActivityFeed from '../components/ActivityFeed.jsx';
import EmptyState from '../components/EmptyState.jsx';
import LoadingScreen from '../components/LoadingScreen.jsx';

export default function WorkspacePage() {
  const { workspaceId } = useParams();
  const { loadWorkspace, loadWorkspaceProjects, inviteMember, createProject } = useData();
  const [workspace, setWorkspace] = useState(null);
  const [projects, setProjects] = useState([]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('member');
  const [projectForm, setProjectForm] = useState({ title: '', description: '' });

  const refresh = async () => {
    const nextWorkspace = await loadWorkspace(workspaceId);
    const nextProjects = await loadWorkspaceProjects(workspaceId);
    setWorkspace(nextWorkspace);
    setProjects(nextProjects);
  };

  useEffect(() => {
    refresh();
  }, [workspaceId]);

  const submitInvite = async (event) => {
    event.preventDefault();
    if (!inviteEmail.trim()) return;
    await inviteMember({ workspaceId, email: inviteEmail, role: inviteRole });
    setInviteEmail('');
    refresh();
  };

  const submitProject = async (event) => {
    event.preventDefault();
    if (!projectForm.title.trim()) return;
    await createProject({ ...projectForm, workspaceId });
    setProjectForm({ title: '', description: '' });
    refresh();
  };

  if (!workspace) {
    return <LoadingScreen label="Opening workspace..." />;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="scrollbar-thin h-full overflow-y-auto px-4 py-4 md:px-6">
      <div className="grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          <div className="glass rounded-[28px] p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                <BriefcaseBusiness className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-cyan-200/60">Workspace overview</p>
                <h2 className="font-display text-3xl font-bold text-white">{workspace.name}</h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-300">{workspace.description || 'No description available.'}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <Users2 className="h-4 w-4 text-cyan-300" />
                <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-400">Members</p>
                <p className="mt-2 text-2xl font-bold text-white">{workspace.members?.length || 0}</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <ShieldCheck className="h-4 w-4 text-emerald-300" />
                <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-400">Admin role</p>
                <p className="mt-2 text-2xl font-bold text-white">Flow</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <MailPlus className="h-4 w-4 text-amber-300" />
                <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-400">Invites</p>
                <p className="mt-2 text-2xl font-bold text-white">Realtime</p>
              </div>
            </div>
          </div>

          <form onSubmit={submitInvite} className="glass rounded-[28px] p-5">
            <h3 className="font-display text-xl font-bold text-white">Invite a member</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_140px_auto]">
              <input value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} placeholder="team@company.com" className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
              <select value={inviteRole} onChange={(event) => setInviteRole(event.target.value)} className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none">
                <option value="member">Member</option>
                <option value="manager">Manager</option>
                <option value="admin">Admin</option>
              </select>
              <button className="rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Invite</button>
            </div>
          </form>

          <form onSubmit={submitProject} className="glass rounded-[28px] p-5">
            <h3 className="font-display text-xl font-bold text-white">Create project</h3>
            <div className="mt-4 space-y-3">
              <input value={projectForm.title} onChange={(event) => setProjectForm((current) => ({ ...current, title: event.target.value }))} placeholder="Project title" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
              <textarea value={projectForm.description} onChange={(event) => setProjectForm((current) => ({ ...current, description: event.target.value }))} rows={4} placeholder="Project description" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
              <button className="w-full rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Create project</button>
            </div>
          </form>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-[28px] p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-white">Projects</h3>
              <span className="text-xs uppercase tracking-[0.24em] text-slate-400">{projects.length} active</span>
            </div>

            <div className="mt-4 space-y-3">
              {projects.length ? projects.map((project) => (
                <Link key={project._id} to={`/projects/${project._id}`} className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:bg-white/10">
                  <div>
                    <p className="text-sm font-semibold text-white">{project.title}</p>
                    <p className="mt-1 text-xs text-slate-400">{project.description || 'No description'}</p>
                  </div>
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200">Open board</span>
                </Link>
              )) : <EmptyState title="No projects yet" description="Create the first project to start planning delivery." />}
            </div>
          </div>

          <ActivityFeed items={workspace.activity || []} />
        </div>
      </div>
    </motion.div>
  );
}
