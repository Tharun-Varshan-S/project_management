import { Link } from 'react-router-dom';
import { ArrowRight, Bot, ChartNoAxesCombined, Layers3, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const highlights = [
  { icon: Layers3, title: 'Workspace orchestration', copy: 'Create spaces, projects, boards, and task flows that stay synchronized across your team.' },
  { icon: Users, title: 'Collaborative delivery', copy: 'Assignments, comments, mentions, realtime updates, and member activity in one place.' },
  { icon: ChartNoAxesCombined, title: 'Visibility and analytics', copy: 'Track throughput, deadlines, and progress with the metrics hiring teams expect.' },
  { icon: Bot, title: 'Productivity-grade UX', copy: 'Fast interactions, glassmorphism surfaces, responsive layouts, and polished motion.' }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-hero-glow text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="glass flex flex-col gap-4 rounded-[30px] px-6 py-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/60">FlowSync</p>
            <h1 className="font-display text-2xl font-bold text-white">Collaborative project management for teams that ship.</h1>
          </div>
          <div className="flex gap-3">
            <Link to="/login" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold transition hover:bg-white/10">Sign in</Link>
            <Link to="/register" className="rounded-2xl bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Get started</Link>
          </div>
        </header>

        <section className="grid gap-8 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
              Trello meets Jira meets Notion, built for recruiters
            </div>
            <h2 className="mt-6 max-w-3xl font-display text-5xl font-bold leading-tight text-white sm:text-6xl">
              A modern SaaS-style platform for boards, tasks, and realtime collaboration.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              FlowSync demonstrates full-stack engineering: JWT auth, role-based access, Socket.IO live sync, dashboards, analytics, notifications, and a polished React + Express architecture.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="inline-flex items-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">
                Launch demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10">
                Explore dashboard
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ['Realtime', 'Socket.IO synchronization'],
                ['SaaS UX', 'Glass cards and motion'],
                ['MERN', 'Express, Mongoose, React']
              ].map(([title, copy]) => (
                <div key={title} className="glass-soft rounded-3xl p-4">
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-1 text-xs text-slate-400">{copy}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.08 }} className="glass rounded-[32px] p-4 shadow-glass">
            <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/60">Product snapshot</p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">FlowSync board preview</h3>
                </div>
                <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">Live ready</div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                      <Icon className="h-5 w-5 text-cyan-300" />
                      <h4 className="mt-4 font-semibold text-white">{item.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{item.copy}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
