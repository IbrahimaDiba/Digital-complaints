import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PlusCircle, Clock, CheckCircle2, AlertCircle, ArrowUpRight,
  MapPin, Calendar, ChevronRight, FileText, Flame, Inbox,
  Star, TrendingUp, Bell, X, Activity,
  Construction, Zap, Trash2, Trees, ShieldAlert, ClipboardList,
  RefreshCw, CirclePlus, Pencil, Hand
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

// ─── Constants ────────────────────────────────────────────────────────────────

const STATUS_CONFIG = {
  'Resolved':    { color: 'text-emerald-700', bg: 'bg-emerald-50', ring: 'ring-emerald-200', dot: 'bg-emerald-500' },
  'In Progress': { color: 'text-blue-700',    bg: 'bg-blue-50',    ring: 'ring-blue-200',    dot: 'bg-blue-500'    },
  'Pending':     { color: 'text-amber-700',   bg: 'bg-amber-50',   ring: 'ring-amber-200',   dot: 'bg-amber-500'   },
  'Assigned':    { color: 'text-violet-700',  bg: 'bg-violet-50',  ring: 'ring-violet-200',  dot: 'bg-violet-500'  },
  'Closed':      { color: 'text-slate-500',   bg: 'bg-slate-100',  ring: 'ring-slate-200',   dot: 'bg-slate-400'   },
};

const CATEGORY_ICON_MAP = {
  Roads:     { Icon: Construction, iconColor: 'text-orange-600',  bg: 'bg-orange-50  border-orange-100'  },
  Utilities: { Icon: Zap,          iconColor: 'text-yellow-600',  bg: 'bg-yellow-50  border-yellow-100'  },
  Waste:     { Icon: Trash2,        iconColor: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-100' },
  Parks:     { Icon: Trees,         iconColor: 'text-green-600',   bg: 'bg-green-50   border-green-100'   },
  Safety:    { Icon: ShieldAlert,   iconColor: 'text-red-600',     bg: 'bg-red-50     border-red-100'     },
  default:   { Icon: ClipboardList, iconColor: 'text-slate-500',   bg: 'bg-slate-50   border-slate-100'   },
};

// Mock activity for now, eventually this will come from request_updates
const ACTIVITY = [
  { text: 'Staff updated REQ-2026-001 to In Progress', time: '2h ago', type: 'update',   Icon: RefreshCw    },
  { text: 'REQ-2026-002 has been marked Resolved',      time: '1d ago', type: 'resolved', Icon: CheckCircle2 },
  { text: 'New request REQ-2026-003 submitted',         time: '3d ago', type: 'created',  Icon: CirclePlus   },
];

const STAT_CARDS = [
  { label: 'Total Submitted', value: 7, delta: '+2 this month', icon: FileText,     color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100' },
  { label: 'In Progress',     value: 1, delta: 'Since last week',  icon: Activity,     color: 'text-blue-600',   bg: 'bg-blue-50',   border: 'border-blue-100'   },
  { label: 'Resolved',        value: 5, delta: '71% resolution',   icon: CheckCircle2, color: 'text-emerald-600',bg: 'bg-emerald-50',border: 'border-emerald-100'},
  { label: 'Avg. Response',   value: '18h', delta: 'Better than avg', icon: TrendingUp,   color: 'text-violet-600', bg: 'bg-violet-50', border: 'border-violet-100' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

const StatusBadge = ({ status }) => {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG['Closed'];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ring-1 ${cfg.bg} ${cfg.color} ${cfg.ring}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {status}
    </span>
  );
};

const PriorityPill = ({ priority }) => {
  const map = {
    high:   'bg-red-50 text-red-600 ring-red-200',
    medium: 'bg-amber-50 text-amber-600 ring-amber-200',
    low:    'bg-slate-100 text-slate-500 ring-slate-200',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ring-1 ${map[priority]}`}>
      {priority === 'high' && <Flame size={10} className="mr-1" />}
      {priority}
    </span>
  );
};

const ProgressBar = ({ value, status }) => {
  const color = status === 'Resolved' ? 'bg-emerald-500' : status === 'In Progress' ? 'bg-blue-500' : 'bg-slate-300';
  return (
    <div className="h-1 w-24 bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${value}%` }} />
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function CitizenDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dismissedBanner, setDismissedBanner] = useState(false);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  useEffect(() => {
    const fetchRequests = async () => {
      if (user?.profile?.id) {
        try {
          const data = await api.getCitizenRequests(user.profile.id);
          setRequests(data);
        } catch (error) {
          console.error("Failed to fetch requests", error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchRequests();
  }, [user]);

  const activeCount = requests.filter(r => r.status !== 'Resolved' && r.status !== 'Closed').length;
  const resolvedCount = requests.filter(r => r.status === 'Resolved').length;

  return (
    <div className="min-h-full space-y-8 pb-12">

      {/* ── Notification Banner ────────────────────────────── */}
      {!dismissedBanner && (
        <div className="flex items-center justify-between gap-3 bg-indigo-600 text-white text-sm font-medium px-5 py-3 rounded-2xl shadow-lg shadow-indigo-200">
          <div className="flex items-center gap-2.5">
            <Bell size={16} className="shrink-0 animate-pulse" />
            <span>Your request <strong>REQ-2026-001</strong> has been assigned to a field team and is now In Progress.</span>
          </div>
          <button onClick={() => setDismissedBanner(true)} className="shrink-0 p-1 hover:bg-white/20 rounded-lg transition-colors">
            <X size={15} />
          </button>
        </div>
      )}

      {/* ── Page Header ────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div>
          <p className="text-xs font-semibold text-indigo-500 uppercase tracking-widest mb-1">{today}</p>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">Good afternoon, {user?.profile?.name?.split(' ')[0]} <Hand size={28} className="text-amber-400" /></h1>
          <p className="text-slate-500 mt-1">You have <span className="font-semibold text-slate-700">{activeCount} active request{activeCount !== 1 ? 's' : ''}</span> being processed right now.</p>
        </div>
        <button
          onClick={() => navigate('/dashboard/citizen/submit')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 active:translate-y-0">
          <PlusCircle size={18} />
          New Request
        </button>
      </div>

      {/* ── KPI Stat Cards ─────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Submitted', value: requests.length, delta: 'Total history', icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100' },
          { label: 'In Progress',     value: requests.filter(r=>r.status==='In Progress' || r.status==='Assigned').length, delta: 'Currently handled',  icon: Activity,     color: 'text-blue-600',   bg: 'bg-blue-50',   border: 'border-blue-100'   },
          { label: 'Resolved',        value: resolvedCount, delta: 'Finished tasks',   icon: CheckCircle2, color: 'text-emerald-600',bg: 'bg-emerald-50',border: 'border-emerald-100'},
          { label: 'Pending',         value: requests.filter(r=>r.status==='Pending').length, delta: 'Awaiting action', icon: Clock,   color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className={`group relative bg-white rounded-2xl border ${s.border} p-5 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden`}>
              <div className={`absolute -top-4 -right-4 w-20 h-20 ${s.bg} rounded-full opacity-60`} />
              <div className="relative">
                <div className={`w-10 h-10 rounded-xl ${s.bg} border ${s.border} flex items-center justify-center mb-4`}>
                  <Icon size={20} className={s.color} strokeWidth={2} />
                </div>
                <p className="text-2xl font-black text-slate-900 tracking-tight">{s.value}</p>
                <p className="text-sm font-semibold text-slate-600 mt-0.5">{s.label}</p>
                <p className="text-xs text-slate-400 mt-1.5">{s.delta}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Main Content Grid ──────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Request List — takes 2/3 width */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <Inbox size={18} className="text-slate-500" />
              <h2 className="font-bold text-slate-900">My Requests</h2>
              <span className="ml-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold">{requests.length}</span>
            </div>
            <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 transition-colors">
              View all <ChevronRight size={15} />
            </button>
          </div>

          {/* Table Header */}
          <div className="hidden md:grid grid-cols-12 px-6 py-2.5 bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            <span className="col-span-5">Request</span>
            <span className="col-span-2 text-center">Priority</span>
            <span className="col-span-2">Progress</span>
            <span className="col-span-2 text-center">Status</span>
            <span className="col-span-1" />
          </div>

          <div className="divide-y divide-slate-50">
            {loading ? (
              <div className="py-12 flex justify-center"><div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" /></div>
            ) : requests.length === 0 ? (
              <div className="py-8 text-center text-slate-500 text-sm">No requests found. Create one to get started!</div>
            ) : requests.map((r) => {
              const catName = r.categories?.name || 'default';
              const cat = CATEGORY_ICON_MAP[catName] || CATEGORY_ICON_MAP.default;
              const CatIcon = cat.Icon;
              return (
                <div key={r.id} className="group grid grid-cols-1 md:grid-cols-12 items-center gap-3 px-6 py-4 hover:bg-slate-50/70 transition-colors cursor-pointer">

                  {/* Title & Meta */}
                  <div className="md:col-span-5 flex items-center gap-3 min-w-0">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${cat.bg}`}>
                      <CatIcon size={18} className={cat.iconColor} strokeWidth={2} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-sm text-slate-900 truncate group-hover:text-indigo-600 transition-colors">{r.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[11px] font-mono font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">{r.reference_id}</span>
                        <span className="hidden sm:flex items-center gap-1 text-[11px] text-slate-400 truncate">
                          <MapPin size={11} className="shrink-0"/> {r.location_address}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Priority */}
                  <div className="md:col-span-2 flex justify-start md:justify-center">
                    <PriorityPill priority={r.priority?.toLowerCase() || 'medium'} />
                  </div>

                  {/* Progress */}
                  <div className="md:col-span-2 flex flex-col gap-1">
                    <ProgressBar value={r.status === 'Resolved' ? 100 : r.status === 'In Progress' ? 50 : 10} status={r.status} />
                    <span className="text-[11px] text-slate-400 font-medium">{new Date(r.created_at).toLocaleDateString()}</span>
                  </div>

                  {/* Status */}
                  <div className="md:col-span-2 flex justify-start md:justify-center">
                    <StatusBadge status={r.status} />
                  </div>

                  {/* Action */}
                  <div className="md:col-span-1 flex justify-end">
                    <div className="w-8 h-8 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:text-white transition-all shadow-sm">
                      <ArrowUpRight size={15} />
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Empty state placeholder row */}
          <div className="px-6 py-4 border-t border-dashed border-slate-100 flex items-center justify-center">
            <button
              onClick={() => navigate('/dashboard/citizen/submit')}
              className="flex items-center gap-2 text-sm font-semibold text-indigo-500 hover:text-indigo-700 transition-colors">
              <PlusCircle size={16} /> Submit another request
            </button>
          </div>
        </div>

        {/* Right Panel — Activity Feed */}
        <div className="xl:col-span-1 flex flex-col gap-6">

          {/* Activity Feed */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex-1">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
              <Activity size={16} className="text-slate-400" />
              <h3 className="font-bold text-slate-900 text-sm">Recent Activity</h3>
            </div>
            <div className="divide-y divide-slate-50">
              {ACTIVITY.map((a, i) => {
                const ActIcon = a.Icon;
                return (
                  <div key={i} className="px-5 py-4 flex gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      a.type === 'resolved' ? 'bg-emerald-100 text-emerald-600' : a.type === 'update' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <ActIcon size={12} strokeWidth={2.5} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-700 font-medium leading-relaxed">{a.text}</p>
                      <p className="text-[11px] text-slate-400 mt-1">{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Rate Card */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <Star size={16} className="text-amber-500 fill-amber-500" />
              <h3 className="font-bold text-slate-900 text-sm">Rate your experience</h3>
            </div>
            <p className="text-xs text-slate-500 mb-4">REQ-2026-002 was resolved. How was the service?</p>
            <div className="flex gap-1.5 mb-4">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} className="w-9 h-9 rounded-xl border border-slate-200 hover:bg-amber-50 hover:border-amber-300 flex items-center justify-center text-lg transition-all hover:scale-110">
                  {n <= 4 ? '⭐' : '🌟'}
                </button>
              ))}
            </div>
            <button className="w-full py-2.5 rounded-xl text-xs font-bold text-indigo-600 border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 transition-colors">
              Submit Rating
            </button>
          </div>

        </div>
      </div>

      {/* ── CTA Banner ─────────────────────────────────────── */}
      <div className="relative bg-slate-900 rounded-2xl p-8 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute -right-10 -top-10 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-20 bottom-0 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">Community Impact</p>
            <h3 className="font-black text-2xl mb-2">See an issue? Report it in 60 seconds.</h3>
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              Snap a photo, pin the location, describe the problem. Our team gets notified instantly.
            </p>
          </div>
          <button
            onClick={() => navigate('/dashboard/citizen/submit')}
            className="shrink-0 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-slate-900 bg-white hover:bg-indigo-50 transition-all shadow-2xl hover:-translate-y-0.5">
            <PlusCircle size={18} />
            Report an Issue
          </button>
        </div>
      </div>

    </div>
  );
}
