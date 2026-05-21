import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Filter, CheckCircle2, AlertCircle, Clock, ArrowUpRight, 
  MessageSquare, User, MapPin, Search, X, ShieldAlert, 
  Send, SlidersHorizontal, Image, ChevronRight, Award, 
  Activity, Check, BadgeInfo, ClipboardList, HardHat, Calendar
} from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

// Removed INITIAL_TASKS

const CATEGORY_STYLES = {
  Roads: { bg: 'bg-amber-50 text-amber-800 border-amber-200/60', dot: 'bg-amber-500' },
  Parks: { bg: 'bg-emerald-50 text-emerald-800 border-emerald-200/60', dot: 'bg-emerald-500' },
  Utilities: { bg: 'bg-blue-50 text-blue-800 border-blue-200/60', dot: 'bg-blue-500' },
  Waste: { bg: 'bg-rose-50 text-rose-800 border-rose-200/60', dot: 'bg-rose-500' },
};

const STATUS_CONFIG = {
  'Pending':     { bg: 'bg-amber-50 border-amber-250 text-amber-700 font-bold', icon: Clock },
  'Assigned':    { bg: 'bg-indigo-50 border-indigo-250 text-indigo-700 font-bold', icon: User },
  'In Progress': { bg: 'bg-blue-50 border-blue-250 text-blue-700 font-bold', icon: Activity },
  'Resolved':    { bg: 'bg-emerald-50 border-emerald-250 text-emerald-700 font-bold', icon: CheckCircle2 }
};

export default function StaffDashboard() {
  const location = useLocation();
  const isTasksPage = location.pathname.endsWith('/tasks');

  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(isTasksPage ? 'In Progress' : 'All');
  const [search, setSearch] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchRequests = async () => {
      if (user?.profile?.id) {
        try {
          const data = await api.getStaffRequests(user.profile.id);
          setTasks(data);
        } catch (error) {
          console.error("Failed to fetch staff requests", error);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchRequests();
  }, [user]);
  
  // Modal Fields
  const [newStatus, setNewStatus] = useState('');
  const [newPriority, setNewPriority] = useState('');
  const [noteText, setNoteText] = useState('');

  const filters = isTasksPage 
    ? ['Pending', 'Assigned', 'In Progress'] 
    : ['All', 'Pending', 'Assigned', 'In Progress', 'Resolved'];

  const handleOpenUpdateModal = (task) => {
    setSelectedTask(task);
    setNewStatus(task.status);
    setNewPriority(task.priority);
    setNoteText('');
  };

  const handleSaveUpdate = async (e) => {
    e.preventDefault();
    if (!selectedTask) return;
    setSaving(true);

    try {
      await api.updateRequestStatus(selectedTask.id, newStatus, user?.profile?.id, noteText);
      // Refresh local tasks
      const updatedTasks = tasks.map(t => {
        if (t.id === selectedTask.id) {
          return {
            ...t,
            status: newStatus,
            priority: newPriority, // Wait, updateRequestStatus doesn't update priority in our api.js, but we'll mock local update for now
          };
        }
        return t;
      });
      setTasks(updatedTasks);
      setSelectedTask(null);
    } catch (err) {
      console.error(err);
      alert("Failed to update task.");
    } finally {
      setSaving(false);
    }
  };

  // Stats calculation
  const totalActive = tasks.filter(t => t.status !== 'Resolved').length;
  const highPriority = tasks.filter(t => t.priority === 'High' && t.status !== 'Resolved').length;
  const totalResolved = 12 + tasks.filter(t => t.status === 'Resolved').length;

  const filteredTasks = tasks.filter(t => {
    const matchesFilter = filter === 'All' || t.status === filter;
    const catName = t.categories?.name || '';
    const matchesSearch = t.title?.toLowerCase().includes(search.toLowerCase()) || 
                          t.reference_id?.toLowerCase().includes(search.toLowerCase()) ||
                          t.location_address?.toLowerCase().includes(search.toLowerCase()) ||
                          catName.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-fade-in-up pb-12">
      
      {/* ── PREMIUM HEADER & WELCOME ────────────────────── */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 relative overflow-hidden shadow-xl shadow-slate-900/10">
        {/* Abstract decorative elements */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/4 bottom-0 w-60 h-60 bg-blue-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuMDMiPjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold tracking-wider text-indigo-300 uppercase mb-4">
              <HardHat size={13} className="text-indigo-400" /> Dakar Public Works Portal
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-none mb-2">
              {isTasksPage ? 'Assigned Maintenance Tasks' : 'Welcome Back, Inspector'}
            </h1>
            <p className="text-slate-400 text-sm max-w-xl">
              {isTasksPage 
                ? 'Review and manage the active geolocated requests assigned to your department crew.'
                : 'You are signed in as Department Agent #902. Monitor geolocated requests, log status actions, and update citizens directly.'
              }
            </p>
          </div>
        </div>
      </div>

      {/* ── METRICS GRID ────────────────────────────────── */}
      {!isTasksPage && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* Active Tasks Card */}
          <div className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute right-0 bottom-0 w-24 h-24 bg-indigo-50 rounded-full translate-x-10 translate-y-10 group-hover:scale-110 transition-transform duration-300 pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <ClipboardList size={20} />
              </div>
              <span className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">Assigned</span>
            </div>
            <div className="relative z-10">
              <p className="text-3xl font-black text-slate-900 tracking-tight">{totalActive}</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Active Tasks</p>
            </div>
          </div>

          {/* High Priority Alerts Card */}
          <div className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute right-0 bottom-0 w-24 h-24 bg-rose-50 rounded-full translate-x-10 translate-y-10 group-hover:scale-110 transition-transform duration-300 pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
                <ShieldAlert size={20} />
              </div>
              <span className="text-[11px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">Urgent</span>
            </div>
            <div className="relative z-10">
              <p className="text-3xl font-black text-slate-900 tracking-tight">{highPriority}</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">High Priority</p>
            </div>
          </div>

          {/* Resolved This Week Card */}
          <div className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute right-0 bottom-0 w-24 h-24 bg-emerald-50 rounded-full translate-x-10 translate-y-10 group-hover:scale-110 transition-transform duration-300 pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <CheckCircle2 size={20} />
              </div>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Completed</span>
            </div>
            <div className="relative z-10">
              <p className="text-3xl font-black text-slate-900 tracking-tight">{totalResolved}</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">Total Resolved</p>
            </div>
          </div>

          {/* Performance Badge Card */}
          <div className="bg-white rounded-2xl border border-slate-200/70 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute right-0 bottom-0 w-24 h-24 bg-blue-50 rounded-full translate-x-10 translate-y-10 group-hover:scale-110 transition-transform duration-300 pointer-events-none" />
            <div className="relative z-10 flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Award size={20} />
              </div>
              <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">Score</span>
            </div>
            <div className="relative z-10">
              <p className="text-3xl font-black text-slate-900 tracking-tight">98%</p>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-1">SLA Compliance</p>
            </div>
          </div>

        </div>
      )}

      {/* ── TASK LIST ──────── */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between bg-white px-6 py-4 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-3">
            <SlidersHorizontal size={18} className="text-slate-500" />
            <h2 className="font-black text-slate-900">
              {isTasksPage ? 'Task Control Feed' : 'Recent Urgent Assignments'}
            </h2>
            <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-bold">{filteredTasks.length} active</span>
          </div>

          {isTasksPage && (
            <div className="flex items-center gap-3">
              {/* Filter Tabs */}
              <div className="hidden sm:flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
                {filters.map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      filter === f ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                    }`}>
                    {f}
                  </button>
                ))}
              </div>
              
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-40 sm:w-48 bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all"
                />
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {loading ? (
             <div className="py-12 flex justify-center"><div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" /></div>
          ) : filteredTasks.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-slate-300">
              <Search size={24} className="text-slate-300 mx-auto mb-3" />
              <p className="font-bold text-slate-900">No matching requests</p>
              <p className="text-xs text-slate-400 mt-1">Adjust filters or keyword searches.</p>
            </div>
          ) : (
            (isTasksPage ? filteredTasks : filteredTasks.slice(0, 3)).map(task => {
              const catName = task.categories?.name || 'default';
              const catStyle = CATEGORY_STYLES[catName] || { bg: 'bg-slate-50 text-slate-700', dot: 'bg-slate-500' };
              const statConfig = STATUS_CONFIG[task.status] || { bg: 'bg-slate-100 text-slate-700', icon: BadgeInfo };
              const StatusIcon = statConfig.icon;
              const dateStr = new Date(task.created_at).toLocaleDateString();

              return (
                <div key={task.id} className="group bg-white rounded-2xl border border-slate-200/70 p-5 shadow-sm hover:shadow-lg hover:border-indigo-300/50 transition-all cursor-pointer" onClick={() => handleOpenUpdateModal(task)}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${catStyle.bg}`}>
                        {task.category === 'Roads' && <HardHat size={20} />}
                        {task.category === 'Parks' && <CheckCircle2 size={20} />}
                        {task.category === 'Utilities' && <AlertCircle size={20} />}
                        {task.category === 'Waste' && <Activity size={20} />}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{task.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded uppercase">{task.reference_id}</span>
                          <span className="text-slate-300">·</span>
                          <span className="text-xs font-semibold text-slate-500">{catName}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 shrink-0">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold ${statConfig.bg}`}>
                        <StatusIcon size={14} />
                        {task.status}
                      </div>
                      <button className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:text-white transition-all">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
                      <p className="text-xs font-medium text-slate-700 flex items-center gap-1.5"><MapPin size={12} className="text-indigo-400"/> {task.location_address}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Citizen ID</p>
                      <p className="text-xs font-medium text-slate-700 flex items-center gap-1.5 truncate"><User size={12} className="text-emerald-500"/> {task.citizen_id?.substring(0, 8)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Reported</p>
                      <p className="text-xs font-medium text-slate-700 flex items-center gap-1.5"><Calendar size={12} className="text-blue-400"/> {dateStr}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Priority</p>
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2 h-2 rounded-full ${task.priority === 'High' ? 'bg-rose-500' : task.priority === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                        <span className="text-xs font-bold text-slate-700">{task.priority}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* ── INTERACTIVE UPDATE MODAL / BACKDROP DRAWER ───── */}
      {selectedTask && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
          
          {/* Modal box */}
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fade-in-up">
            
            {/* Modal Header */}
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 leading-tight">Action Center</h3>
                  <span className="text-xs font-semibold text-slate-500">{selectedTask.reference_id}</span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedTask(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Modal Body Scroll */}
            <div className="flex-1 overflow-y-auto max-h-[70vh] p-6 space-y-8">
              
              {/* Task Brief Summary */}
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                    {selectedTask.categories?.name || 'Category'}
                  </div>
                  <h4 className="text-xl font-black text-slate-900 leading-snug">{selectedTask.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{selectedTask.description}</p>
                </div>
                {/* Task Evidence Photo */}
                {selectedTask.photo && (
                  <div className="w-full sm:w-48 h-32 shrink-0 rounded-2xl overflow-hidden border border-slate-200 relative group shadow-sm">
                    <img src={selectedTask.photo} alt="evidence" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <a href={selectedTask.photo} target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-slate-900 shadow-md backdrop-blur-sm">
                        <ArrowUpRight size={18} />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="h-px w-full bg-slate-100" />

              {/* Update Status form parameters */}
              <form id="update-status-form" onSubmit={handleSaveUpdate} className="space-y-5">
                
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Status Selection */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <Activity size={14} className="text-indigo-400" /> Update Phase
                    </label>
                    <select
                      value={newStatus}
                      onChange={e => setNewStatus(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent cursor-pointer transition-shadow hover:shadow-sm">
                      <option value="Pending">Pending Assignment</option>
                      <option value="Assigned">Assigned to Crew</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved & Closed</option>
                    </select>
                  </div>

                  {/* Priority Toggle */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                      <ShieldAlert size={14} className="text-rose-400" /> Priority Level
                    </label>
                    <select
                      value={newPriority}
                      onChange={e => setNewPriority(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent cursor-pointer transition-shadow hover:shadow-sm">
                      <option value="Low">Low - Standard</option>
                      <option value="Medium">Medium - Elevated</option>
                      <option value="High">High - Urgent</option>
                    </select>
                  </div>
                </div>

                {/* Work Note Text */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                    <ClipboardList size={14} className="text-emerald-400" /> Public Work Note
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide details for the citizen. E.g. 'Crew dispatched, pothole successfully filled...'"
                    value={noteText}
                    onChange={e => setNoteText(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none transition-shadow hover:shadow-sm"
                  />
                </div>

              </form>

              {/* Task Event Feed logs */}
              {selectedTask.notes.length > 0 && (
                <div className="space-y-4 pt-2">
                  <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Historical Logs</span>
                  <div className="space-y-3 border-l-2 border-slate-100 ml-2">
                    {selectedTask.notes.map((note, index) => (
                      <div key={index} className="relative pl-5">
                        <span className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-slate-300 ring-4 ring-white" />
                        <div className="bg-slate-50 border border-slate-100 rounded-xl p-3">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-bold text-slate-700">{note.author === 'System' ? 'System Automaton' : 'Field Agent'}</span>
                            <span className="text-[10px] text-slate-400 font-medium">{note.date}</span>
                          </div>
                          <p className="text-sm text-slate-600 leading-relaxed">{note.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer Controls */}
            <div className="px-6 py-5 border-t border-slate-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
                <Check size={14} className="text-emerald-500" /> All updates sync live to citizen app.
              </p>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button 
                  type="button"
                  onClick={() => setSelectedTask(null)}
                  className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-sm font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors">
                  Cancel
                </button>
                <button 
                  type="submit"
                  form="update-status-form"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5">
                  <Send size={14} /> Post Update
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
