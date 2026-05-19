export default function StatCard({ label, value, helper, accent = 'cyan' }) {
  const accentMap = {
    cyan: 'from-cyan-400/20 to-cyan-500/5 text-cyan-100',
    teal: 'from-teal-400/20 to-teal-500/5 text-teal-100',
    amber: 'from-amber-400/20 to-amber-500/5 text-amber-100',
    rose: 'from-rose-400/20 to-rose-500/5 text-rose-100'
  };

  return (
    <div className={`glass rounded-[28px] bg-gradient-to-br ${accentMap[accent]} p-5 shadow-glass`}>
      <p className="text-sm text-slate-300">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-4">
        <h3 className="font-display text-4xl font-bold text-white">{value}</h3>
        {helper ? <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{helper}</span> : null}
      </div>
    </div>
  );
}
