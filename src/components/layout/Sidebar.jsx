import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FileText, PlusCircle, Users,
  Settings, LogOut, Hexagon, ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const roleConfig = {
  citizen: {
    label: 'Citizen',
    color: 'bg-emerald-100 text-emerald-700',
    avatar: 'bg-gradient-to-br from-emerald-400 to-teal-500',
    name: 'John Citizen',
    links: [
      { name: 'Dashboard',      path: '/dashboard/citizen',        icon: LayoutDashboard },
      { name: 'Submit Request', path: '/dashboard/citizen/submit',  icon: PlusCircle },
    ]
  },
  staff: {
    label: 'Municipal Staff',
    color: 'bg-blue-100 text-blue-700',
    avatar: 'bg-gradient-to-br from-blue-400 to-indigo-500',
    name: 'Mamadou Ndiaye',
    links: [
      { name: 'Dashboard',      path: '/dashboard/staff',          icon: LayoutDashboard },
      { name: 'Assigned Tasks', path: '/dashboard/staff/tasks',    icon: FileText },
    ]
  },
  admin: {
    label: 'Administrator',
    color: 'bg-indigo-100 text-indigo-700',
    avatar: 'bg-gradient-to-br from-indigo-400 to-purple-500',
    name: 'Admin User',
    links: [
      { name: 'Overview',      path: '/dashboard/admin',           icon: LayoutDashboard },
      { name: 'All Requests',  path: '/dashboard/admin/requests',  icon: FileText },
      { name: 'Manage Users',  path: '/dashboard/admin/users',     icon: Users },
      { name: 'Settings',      path: '/dashboard/admin/settings',  icon: Settings },
    ]
  }
};

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, role, logout } = useAuth();

  // Fallback to route-based if context is slow/loading, but prefer real role
  let activeRole = role || 'citizen';
  if (!role) {
    if (location.pathname.includes('/staff')) activeRole = 'staff';
    if (location.pathname.includes('/admin')) activeRole = 'admin';
  }

  const config = roleConfig[activeRole];
  const userName = user?.profile?.name || config.name;
  
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <aside className="flex h-full w-64 flex-col bg-white border-r border-slate-100 select-none">
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-100">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center shadow-md shadow-indigo-200">
          <Hexagon size={18} className="text-white fill-white/20" strokeWidth={2.5} />
        </div>
        <span className="font-black text-xl text-slate-900 tracking-tight">GovConnect</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-1">
        <p className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Menu</p>
        {config.links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <NavLink
              key={link.name}
              to={link.path}
              className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}>
              <Icon size={17} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'} />
              <span className="flex-1">{link.name}</span>
              {isActive && <ChevronRight size={14} className="text-white/70" />}
            </NavLink>
          );
        })}
      </nav>

      {/* User Profile Footer */}
      <div className="p-3 border-t border-slate-100">
        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer mb-1">
          <div className={`w-9 h-9 rounded-xl ${config.avatar} flex items-center justify-center text-white text-sm font-black shadow-sm shrink-0`}>
            {userName[0]}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 truncate">{userName}</p>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${config.color}`}>{config.label}</span>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all">
          <LogOut size={17} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
