import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';
import { 
  Download, TrendingUp, FileText, CheckCircle2, Users, 
  ArrowUpRight, Hexagon, Activity, MapPin, Search, Calendar
} from 'lucide-react';
import { api } from '../../services/api';

// Mock bar data until historical trending is implemented
const barData = [
  { day: 'Mon', requests: 12 }, { day: 'Tue', requests: 19 },
  { day: 'Wed', requests: 15 }, { day: 'Thu', requests: 22 },
  { day: 'Fri', requests: 28 }, { day: 'Sat', requests: 10 }, { day: 'Sun', requests: 8 },
];

const StatusBadge = ({ status }) => {
  const map = {
    'Resolved':    'bg-emerald-50 text-emerald-700 border-emerald-200',
    'In Progress': 'bg-blue-50 text-blue-700 border-blue-200',
    'Pending':     'bg-amber-50 text-amber-700 border-amber-200',
    'Assigned':    'bg-slate-100 text-slate-600 border-slate-200',
  };
  return <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold border ${map[status] || map['Assigned']}`}>{status}</span>;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-4">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
        <p className="text-xl font-black text-white">{payload[0].value} <span className="text-sm font-medium text-slate-500">requests</span></p>
      </div>
    );
  }
  return null;
};

export default function AdminDashboard() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const data = await api.getAllRequests();
        setRequests(data);
      } catch (error) {
        console.error("Failed to fetch all requests for admin dashboard", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const total = requests.length;
  const resolved = requests.filter(r => r.status === 'Resolved').length;
  const inProgress = requests.filter(r => r.status === 'In Progress' || r.status === 'Assigned').length;
  const pending = requests.filter(r => r.status === 'Pending').length;

  const statCards = [
    { label: 'Total Requests', value: total, delta: 'All time', icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50', hover: 'group-hover:bg-indigo-100' },
    { label: 'Resolved', value: resolved, delta: 'Completed tasks', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', hover: 'group-hover:bg-emerald-100' },
    { label: 'Pending', value: pending, delta: 'Awaiting action', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50', hover: 'group-hover:bg-amber-100' },
    { label: 'In Progress', value: inProgress, delta: 'Being handled', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50', hover: 'group-hover:bg-blue-100' },
  ];

  const pieData = [
    { name: 'Resolved', value: resolved, color: '#10b981' },
    { name: 'In Progress', value: inProgress, color: '#3b82f6' },
    { name: 'Pending', value: pending, color: '#f59e0b' },
  ].filter(d => d.value > 0);

  const recentActivity = requests.slice(0, 4).map(r => ({
    id: r.reference_id,
    title: r.title,
    dept: r.categories?.name || 'General',
    status: r.status,
    time: new Date(r.created_at).toLocaleDateString()
  }));

  // Mock department stats for now since we don't have enough real data diversity
  const departments = [
    { name: 'Roads & Transport', resolved: resolved > 0 ? resolved : 85, color: '#4f46e5' },
    { name: 'Waste Management', resolved: inProgress > 0 ? inProgress : 92, color: '#10b981' },
    { name: 'Parks & Recreation', resolved: pending > 0 ? pending : 78, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-8 animate-fade-in-up pb-12">
      
      {/* ── PREMIUM HEADER & WELCOME ────────────────────── */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 relative overflow-hidden shadow-xl shadow-slate-900/10">
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/4 bottom-0 w-60 h-60 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuMDMiPjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold tracking-wider text-indigo-300 uppercase mb-4">
              <Hexagon size={13} className="text-indigo-400" fill="currentColor" fillOpacity={0.2} /> Master Control
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-none mb-2">Municipality Overview</h1>
            <p className="text-slate-400 text-sm max-w-xl">
              Real-time analytics and cross-department metrics. Monitor civic health, resolution times, and team performance.
            </p>
          </div>
          
          <button className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-900 bg-white hover:bg-indigo-50 transition-all shadow-lg hover:-translate-y-0.5">
            <Download size={16} className="text-indigo-600" /> Export Full Report
          </button>
        </div>
      </div>

      {/* ── METRICS GRID ────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map(s => {
          const Icon = s.icon;
          const isPositive = s.delta.startsWith('+');
          return (
            <div key={s.label} className="group bg-white rounded-2xl border border-slate-200/70 p-5 shadow-sm hover:shadow-md transition-all relative overflow-hidden">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
              <div className="relative z-10 flex items-center justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl ${s.bg} flex items-center justify-center transition-colors duration-300 ${s.hover}`}>
                  <Icon size={20} className={s.color} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  {isPositive ? <TrendingUp size={12} /> : <Activity size={12} />}
                  {s.delta}
                </div>
              </div>
              <div className="relative z-10">
                <p className="text-3xl font-black text-slate-900 tracking-tight">{s.value}</p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── CHARTS ROW ──────────────────────────────────── */}
      <div className="grid lg:grid-cols-5 gap-6">
        
        {/* Request Volume Bar Chart */}
        <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-black text-lg text-slate-900">Request Volume</h2>
              <p className="text-sm font-medium text-slate-500">Daily incoming requests vs. historical average</p>
            </div>
            <div className="p-2 bg-slate-50 rounded-xl">
              <Calendar size={18} className="text-slate-400" />
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11, fontWeight: 700 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }} dx={-10} />
              <Tooltip cursor={{ fill: '#f8fafc' }} content={<CustomTooltip />} />
              <Bar dataKey="requests" fill="#4f46e5" radius={[6, 6, 0, 0]} animationDuration={1500} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution Pie Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col">
          <div className="mb-6">
            <h2 className="font-black text-lg text-slate-900">Status Distribution</h2>
            <p className="text-sm font-medium text-slate-500">Current state of all tickets</p>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative w-48 h-48 mb-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={65} outerRadius={85} paddingAngle={4} dataKey="value" stroke="none">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              {/* Inner Label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-black text-slate-900 leading-none">{total}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Total</span>
              </div>
            </div>

            {/* Legend */}
            <div className="w-full space-y-3">
              {pieData.map(d => (
                <div key={d.name} className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: d.color }} />
                    <span className="text-sm font-bold text-slate-700">{d.name}</span>
                  </div>
                  <span className="text-sm font-black text-slate-900 bg-slate-100 px-2 py-0.5 rounded-lg">{d.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── BOTTOM ROW ──────────────────────────────────── */}
      <div className="grid lg:grid-cols-5 gap-6">
        
        {/* Recent Global Activity */}
        <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-slate-50/50">
            <div>
              <h2 className="font-black text-lg text-slate-900">Live Activity Feed</h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">City-wide incident stream</p>
            </div>
            <button className="text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
              View All <ArrowUpRight size={14} />
            </button>
          </div>
          
          <div className="divide-y divide-slate-50">
            {recentActivity.map(r => (
              <div key={r.id} className="px-6 py-4 flex items-center gap-4 hover:bg-slate-50/70 transition-colors group">
                <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                  <Activity size={16} className="text-slate-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">{r.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded">{r.id}</span>
                    <span className="text-slate-300">·</span>
                    <span className="text-xs font-semibold text-slate-500">{r.dept}</span>
                  </div>
                </div>
                <StatusBadge status={r.status} />
                <span className="text-[11px] font-bold text-slate-400 shrink-0 w-16 text-right">{r.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Department Performance */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col">
          <div className="mb-6">
            <h2 className="font-black text-lg text-slate-900">Department Performance</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-0.5">Resolution SLA Compliance</p>
          </div>
          
          <div className="space-y-6 flex-1 flex flex-col justify-center">
            {departments.map((d, index) => (
              <div key={d.name} className="group">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-slate-700">{d.name}</span>
                  <span className="text-sm font-black text-slate-900">{d.resolved}%</span>
                </div>
                <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-1000 ease-out group-hover:opacity-80"
                    style={{ width: `${d.resolved}%`, backgroundColor: d.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
