import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import StatCard from '../components/StatCard.jsx';
import StatsChart from '../components/StatsChart.jsx';
import ActivityFeed from '../components/ActivityFeed.jsx';
import EmptyState from '../components/EmptyState.jsx';
import LoadingScreen from '../components/LoadingScreen.jsx';
import { useData } from '../context/DataContext.jsx';
import { completionFromCounts, formatDate } from '../utils/format.js';

export default function DashboardPage() {
  const { dashboard, loadDashboard } = useData();

  useEffect(() => {
    loadDashboard();
  }, []);

  if (!dashboard) {
    return <LoadingScreen label="Building your dashboard..." />;
  }

  const { stats, recentTasks = [], upcoming = [], byStatus = [], activity = [] } = dashboard;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="scrollbar-thin h-full overflow-y-auto px-4 py-4 md:px-6">
      <div className="grid gap-4 lg:grid-cols-4">
        <StatCard label="Workspaces" value={stats.workspaces} helper="Active spaces" accent="cyan" />
        <StatCard label="Projects" value={stats.projects} helper="Boarded work" accent="teal" />
        <StatCard label="Tasks" value={stats.tasks} helper="Tracked items" accent="amber" />
        <StatCard label="Completion" value={`${stats.progress}%`} helper={`${stats.completed} done`} accent="rose" />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
        <StatsChart data={byStatus} />
        <div className="glass rounded-[28px] p-5">
          <h3 className="font-display text-xl font-bold text-white">Upcoming deadlines</h3>
          <div className="mt-4 space-y-3">
            {upcoming.length ? upcoming.map((task) => {
              const checklistDone = task.checklist?.filter((item) => item.done).length || 0;
              const progress = completionFromCounts(checklistDone, task.checklist?.length || 0);

              return (
                <div key={task._id} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">{task.title}</p>
                      <p className="mt-1 text-xs text-slate-400">Due {formatDate(task.dueDate)}</p>
                    </div>
                    <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200">{progress}%</span>
                  </div>
                </div>
              );
            }) : <EmptyState title="No deadlines soon" description="Upcoming work will appear here as tasks get a due date." />}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="glass rounded-[28px] p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-xl font-bold text-white">Recent tasks</h3>
            <Link to="/workspaces" className="text-sm font-semibold text-cyan-300 hover:text-cyan-200">View workspaces</Link>
          </div>
          <div className="mt-4 space-y-3">
            {recentTasks.length ? recentTasks.map((task) => (
              <div key={task._id} className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 p-4">
                <div>
                  <p className="text-sm font-semibold text-white">{task.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{task.priority} priority, {task.status.replace('_', ' ')}</p>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{formatDate(task.dueDate)}</span>
              </div>
            )) : <EmptyState title="Nothing recent yet" description="When tasks are created they will show here." />}
          </div>
        </div>

        <ActivityFeed items={activity} />
      </div>
    </motion.div>
  );
}
