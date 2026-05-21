import React, { useState, useEffect } from 'react';
import { 
  Search, Filter, Download, MoreHorizontal, ShieldAlert, 
  CheckCircle2, AlertCircle, HardHat, Zap, Trash2, MapPin, 
  Calendar, Clock, ChevronLeft, ChevronRight, Inbox, Eye
} from 'lucide-react';
import { api } from '../../services/api';

// Removed ALL_REQUESTS array

const DEPT_ICONS = {
  'Roads': { icon: HardHat, color: 'text-orange-500', bg: 'bg-orange-50' },
  'Utilities': { icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-50' },
  'Waste': { icon: Trash2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  'Parks': { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-50' },
  'default': { icon: AlertCircle, color: 'text-slate-500', bg: 'bg-slate-50' }
};

const STATUS_COLORS = {
  'Resolved': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'In Progress': 'bg-blue-50 text-blue-700 border-blue-200',
  'Assigned': 'bg-violet-50 text-violet-700 border-violet-200',
  'Pending': 'bg-amber-50 text-amber-700 border-amber-200',
};

const PRIORITY_COLORS = {
  'High': 'text-rose-600 bg-rose-50 border-rose-100',
  'Medium': 'text-amber-600 bg-amber-50 border-amber-100',
  'Low': 'text-slate-600 bg-slate-100 border-slate-200',
};

export default function AdminRequests() {
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('All');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const data = await api.getAllRequests();
        setRequests(data);
      } catch (error) {
        console.error("Failed to fetch all requests", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const depts = ['All', 'Roads', 'Utilities', 'Waste', 'Parks'];

  const filtered = requests.filter(r => {
    const catName = r.categories?.name || '';
    const matchSearch = r.title?.toLowerCase().includes(search.toLowerCase()) || r.reference_id?.toLowerCase().includes(search.toLowerCase());
    const matchDept = filterDept === 'All' || catName === filterDept;
    return matchSearch && matchDept;
  });

  return (
    <div className="space-y-6 animate-fade-in-up pb-12">
      
      {/* ── HEADER ───────────────────────────────────────── */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 relative overflow-hidden shadow-xl shadow-slate-900/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold tracking-wider text-indigo-300 uppercase mb-4">
            <Inbox size={13} className="text-indigo-400" /> Master Directory
          </div>
          <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-none mb-2">All Service Requests</h1>
          <p className="text-slate-400 text-sm max-w-xl">
            Browse, filter, and audit every complaint submitted across all municipal departments in real-time.
          </p>
        </div>

        <button className="relative z-10 shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-900 bg-white hover:bg-indigo-50 transition-all shadow-lg hover:-translate-y-0.5">
          <Download size={16} className="text-indigo-600" /> Export CSV Data
        </button>
      </div>

      {/* ── TOOLBAR ──────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {depts.map(d => (
            <button 
              key={d}
              onClick={() => setFilterDept(d)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterDept === d ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}>
              {d}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by ID or Keyword..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
            />
          </div>
          <button className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* ── DATA TABLE ───────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/80 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-wider">Request ID & Title</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-wider">Department</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-wider">Location / Date</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-black text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="6" className="py-12 text-center"><div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto" /></td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan="6" className="py-8 text-center text-slate-500 text-sm">No requests found.</td></tr>
              ) : filtered.map(req => {
                const catName = req.categories?.name || 'default';
                const dept = DEPT_ICONS[catName] || DEPT_ICONS['default'];
                const DeptIcon = dept.icon;
                const statusColor = STATUS_COLORS[req.status] || 'bg-slate-100 text-slate-600';
                const prioColor = PRIORITY_COLORS[req.priority?.charAt(0).toUpperCase() + req.priority?.slice(1).toLowerCase()] || 'bg-slate-100 text-slate-600';
                const dateStr = new Date(req.created_at).toLocaleDateString();

                return (
                  <tr key={req.id} className="hover:bg-slate-50/50 transition-colors group">
                    
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{req.title}</p>
                      <p className="text-[11px] font-mono font-bold text-slate-400 mt-0.5">{req.reference_id}</p>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${dept.bg}`}>
                          <DeptIcon size={14} className={dept.color} />
                        </div>
                        <span className="font-semibold text-slate-700 text-xs">{catName}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5 text-slate-600 mb-1">
                        <MapPin size={12} className="text-slate-400" /> <span className="text-xs font-medium">{req.location_address}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <Calendar size={12} /> <span className="text-[10px] font-bold">{dateStr}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-0.5 rounded-md border text-[10px] font-black uppercase tracking-wider ${prioColor}`}>
                        {req.priority}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2.5 py-1 rounded-full border text-xs font-bold ${statusColor}`}>
                        {req.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-indigo-600 transition-colors">
                        <Eye size={16} />
                      </button>
                      <button className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors ml-1">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
          <p className="text-xs font-bold text-slate-500">Showing 1 to {filtered.length} of {requests.length} results</p>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:bg-slate-50 disabled:opacity-50" disabled>
              <ChevronLeft size={16} />
            </button>
            <button className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold shadow-sm">1</button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-600 text-xs font-bold hover:bg-slate-50">2</button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:bg-slate-50">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
