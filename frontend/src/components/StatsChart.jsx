import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

export default function StatsChart({ data = [] }) {
  return (
    <div className="glass rounded-[28px] p-5">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="font-display text-xl font-bold text-white">Task Flow</h3>
        <span className="text-xs uppercase tracking-[0.24em] text-slate-400">Weekly</span>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: -16, right: 8, top: 10 }}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={12} />
            <YAxis axisLine={false} tickLine={false} stroke="#94a3b8" fontSize={12} />
            <Tooltip
              contentStyle={{ background: 'rgba(15,23,42,0.95)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, color: '#fff' }}
              cursor={{ fill: 'rgba(56,189,248,0.08)' }}
            />
            <Bar dataKey="value" radius={[16, 16, 4, 4]} fill="url(#barGrad)" />
            <defs>
              <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="1" />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="1" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
