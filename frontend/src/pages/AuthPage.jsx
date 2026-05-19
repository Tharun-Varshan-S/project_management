import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthPage({ mode }) {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [form, setForm] = useState({
    name: mode === 'register' ? 'Jordan Lee' : '',
    email: mode === 'register' ? 'jordan@flowsync.dev' : '',
    password: mode === 'register' ? 'Member123!' : ''
  });
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      if (mode === 'register') {
        await register(form);
      } else {
        await login(form);
      }

      navigate('/dashboard');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="glass w-full max-w-lg rounded-[32px] p-8 shadow-glass">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-200/60">FlowSync access</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-white">{mode === 'register' ? 'Create your workspace account' : 'Welcome back'}</h1>
          <p className="mt-3 text-sm text-slate-300">{mode === 'register' ? 'Build a recruiter-ready SaaS project portfolio.' : 'Continue managing boards, tasks, and collaboration.'}</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          {mode === 'register' ? (
            <input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Full name" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
          ) : null}
          <input value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} type="email" placeholder="Email address" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
          <input value={form.password} onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))} type="password" placeholder="Password" className="w-full rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none placeholder:text-slate-500" />
          <button disabled={submitting} className="w-full rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70">
            {submitting ? 'Please wait...' : mode === 'register' ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          {mode === 'register' ? 'Already have an account?' : 'Need a workspace?'}{' '}
          <Link to={mode === 'register' ? '/login' : '/register'} className="font-semibold text-cyan-300 hover:text-cyan-200">
            {mode === 'register' ? 'Sign in' : 'Register'}
          </Link>
        </p>

        <div className="mt-6 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
          Demo users: ava@flowsync.dev / Admin123!, noah@flowsync.dev / Manager123!, maya@flowsync.dev / Member123!
        </div>
      </motion.div>
    </div>
  );
}
