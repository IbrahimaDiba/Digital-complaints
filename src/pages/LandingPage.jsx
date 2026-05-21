import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, ShieldCheck, Clock, FileText, BarChart3,
  Building2, MapPin, Search, CheckCircle2, MessageSquare,
  Star, Users, Zap, Mail, Phone, Globe, ShieldAlert,
  Hexagon, ChevronRight, MapPinned, Camera, BellRing, Network, Rocket, TrendingUp
} from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  const stats = [
    { value: '12,400+', label: 'Requests Handled' },
    { value: '98%', label: 'Satisfaction Rate' },
    { value: '<24h', label: 'Avg. Resolution' },
    { value: '150+', label: 'Staff Members' },
  ];

  const features = [
    {
      icon: MapPinned, color: 'bg-indigo-50 text-indigo-600',
      border: 'hover:border-indigo-300',
      glow: 'shadow-[inset_0_0_0_1px_rgba(79,70,229,0.2)]',
      title: 'Location Pinpointing',
      desc: 'Use GPS to mark the exact location of an issue so field workers can find and fix it fast.'
    },
    {
      icon: Camera, color: 'bg-blue-50 text-blue-600',
      border: 'hover:border-blue-300',
      glow: 'shadow-[inset_0_0_0_1px_rgba(59,130,246,0.2)]',
      title: 'Photo Evidence',
      desc: 'Attach photos of potholes, broken lights, or waste to provide clear context to staff.'
    },
    {
      icon: BellRing, color: 'bg-emerald-50 text-emerald-600',
      border: 'hover:border-emerald-300',
      glow: 'shadow-[inset_0_0_0_1px_rgba(16,185,129,0.2)]',
      title: 'Live Status Updates',
      desc: 'Receive notifications at each step — from submission to resolution.'
    },
    {
      icon: Network, color: 'bg-purple-50 text-purple-600',
      border: 'hover:border-purple-300',
      glow: 'shadow-[inset_0_0_0_1px_rgba(168,85,247,0.2)]',
      title: 'Smart Department Routing',
      desc: 'Complaints are automatically routed to the correct department.'
    },
    {
      icon: Rocket, color: 'bg-amber-50 text-amber-600',
      border: 'hover:border-amber-300',
      glow: 'shadow-[inset_0_0_0_1px_rgba(245,158,11,0.2)]',
      title: 'Fast Resolutions',
      desc: 'Priority management ensures urgent issues are flagged and resolved first.'
    },
    {
      icon: TrendingUp, color: 'bg-rose-50 text-rose-600',
      border: 'hover:border-rose-300',
      glow: 'shadow-[inset_0_0_0_1px_rgba(244,63,94,0.2)]',
      title: 'Analytics Dashboard',
      desc: 'Admins track trends, resolution rates, and department performance in real time.'
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased overflow-x-hidden">

      {/* ── NAVIGATION ───────────────────────────────────── */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between h-[72px]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-200">
              <Hexagon size={18} className="text-white fill-white/20" strokeWidth={2.5} />
            </div>
            <span className="font-black text-2xl tracking-tight text-slate-900">GovConnect</span>
          </div>

          <div className="hidden md:flex items-center gap-1">
            {['Features', 'How it works', 'Impact'].map(item => (
              <a key={item} href={`#${item.toLowerCase().replace(/ /g, '-')}`}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/login')}
              className="hidden sm:block px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-indigo-600 hover:bg-slate-50 rounded-xl transition-all">
              Log in
            </button>
            <button onClick={() => navigate('/register')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-lg shadow-indigo-200 transition-all hover:shadow-indigo-300 hover:-translate-y-0.5">
              Get Started →
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-indigo-50 to-transparent rounded-full -translate-y-1/2 translate-x-1/4 opacity-70" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-blue-50 to-transparent rounded-full translate-y-1/2 -translate-x-1/4 opacity-60" />
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNlMmU4ZjAiIG9wYWNpdHk9IjAuNCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            {/* Pill Badge */}
            <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-semibold mb-8 shadow-sm">
              Smart Municipality Platform 2026
            </div>

            <h1 className="animate-fade-in-up-delay-1 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-slate-900 leading-[1.1] mb-8 py-2">
              Your City,{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-500 bg-clip-text text-transparent">
                  Connected
                </span>
                <svg className="absolute -bottom-3 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 8.5C50 3.5 100 1 150 1C200 1 250 3.5 298 8.5" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="animate-fade-in-up-delay-2 text-lg sm:text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12">
              A digital bridge between citizens and their municipality.
              Report issues, track progress, and see your city improve — in real time.
            </p>

            <div className="animate-fade-in-up-delay-2 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 relative z-20">
              <button onClick={() => navigate('/register')}
                className="w-full sm:w-auto group flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-2xl shadow-xl shadow-indigo-200/60 transition-all hover:-translate-y-1 hover:shadow-indigo-300/60 cursor-pointer pointer-events-auto">
                Report an Issue
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => navigate('/login')}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl shadow-sm transition-all hover:-translate-y-1 cursor-pointer pointer-events-auto">
                Staff Login
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-sm text-slate-500 mb-10">
              <div className="flex -space-x-2">
                {['bg-indigo-400', 'bg-blue-400', 'bg-emerald-400', 'bg-amber-400'].map((c, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white flex items-center justify-center text-white text-xs font-bold`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span>Trusted by <strong className="text-slate-700 font-semibold">5,400+ citizens</strong> across the municipality</span>
            </div>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-16 relative max-w-5xl mx-auto z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white z-10 pointer-events-none h-full rounded-3xl" style={{ background: 'linear-gradient(to bottom, transparent 60%, white 100%)' }} />
            <div className="rounded-3xl border border-slate-200/80 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.12)] overflow-hidden bg-white animate-float">
              {/* Window Chrome */}
              <div className="h-11 bg-slate-50 border-b border-slate-100 flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="mx-auto flex items-center gap-2 w-1/2 max-w-sm bg-white rounded-md border border-slate-200 px-3 py-1 text-xs text-slate-400">
                  <Search size={11} />
                  govconnect.city/dashboard
                </div>
              </div>
              {/* Mock Dashboard */}
              <div className="p-6 bg-slate-50/80">
                <div className="grid grid-cols-4 gap-4 mb-6">
                  {[
                    { n: '1,248', l: 'Total Requests', c: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { n: '892', l: 'Resolved', c: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { n: '245', l: 'Pending', c: 'text-amber-600', bg: 'bg-amber-50' },
                    { n: '5,432', l: 'Active Users', c: 'text-blue-600', bg: 'bg-blue-50' },
                  ].map((s, i) => (
                    <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                      <div className={`text-2xl font-black ${s.c} mb-1`}>{s.n}</div>
                      <div className="text-xs text-slate-500 font-medium">{s.l}</div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="h-4 w-32 bg-slate-200 rounded-full" />
                    <div className="h-6 w-20 bg-indigo-50 rounded-full border border-indigo-100" />
                  </div>
                  {[
                    { w: '3/4', status: 'Resolved', sc: 'bg-emerald-50 text-emerald-700' },
                    { w: '1/2', status: 'In Progress', sc: 'bg-blue-50 text-blue-700' },
                    { w: '5/6', status: 'Pending', sc: 'bg-amber-50 text-amber-700' },
                  ].map((row, i) => (
                    <div key={i} className="flex items-center gap-4 py-2.5 border-b border-slate-50 last:border-0">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                        <MapPin size={14} className="text-indigo-500" />
                      </div>
                      <div className={`h-3 bg-slate-100 rounded-full flex-1 w-${row.w}`} />
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${row.sc}`}>{row.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────── */}
      <section className="py-16 border-y border-slate-100 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-4xl font-black text-slate-900 mb-2 bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">{s.value}</div>
                <div className="text-sm font-medium text-slate-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────── */}
      <section id="features" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-20">
            <p className="text-indigo-600 font-bold text-sm uppercase tracking-widest mb-3">What we offer</p>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-5">Built for every role</h2>
            <p className="text-lg text-slate-500 leading-relaxed">
              From citizens reporting a pothole to administrators generating monthly reports — GovConnect works for everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title}
                  className={`group p-7 rounded-3xl border border-slate-100 bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${f.border}`}>
                  <div className={`w-14 h-14 rounded-2xl ${f.color} ${f.glow} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={26} strokeWidth={2} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <section id="how-it-works" className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #4f46e5 0%, transparent 50%), radial-gradient(circle at 80% 20%, #3b82f6 0%, transparent 40%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-20">
            <p className="text-indigo-400 font-bold text-sm uppercase tracking-widest mb-3">Simple process</p>
            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-5">Three steps to a better city</h2>
            <p className="text-lg text-slate-400 leading-relaxed">Getting a problem fixed has never been simpler.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: FileText, title: 'Submit a Report', desc: 'Fill out a quick form with a description, photo, and location of the issue.' },
              { step: '02', icon: Users, title: 'Staff Gets Notified', desc: 'The right department is automatically notified and the task is assigned to a field agent.' },
              { step: '03', icon: CheckCircle2, title: 'Issue Resolved', desc: 'You get notified when the issue is resolved and can rate the service provided.' },
            ].map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.step} className="relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="text-7xl font-black text-white/5 absolute top-6 right-6">{step.step}</div>
                  <div className="w-14 h-14 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mb-6">
                    <Icon size={26} className="text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                  {i < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                      <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center shadow-lg">
                        <ArrowRight size={16} className="text-white" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-20">
            <p className="text-indigo-600 font-bold text-sm uppercase tracking-widest mb-3">Testimonials</p>
            <h2 className="text-4xl font-black text-slate-900 mb-5">Citizens love it</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { quote: 'I reported a pothole and it was fixed within 48 hours. I was amazed!', name: 'Aïda Sow', role: 'Resident, Dakar' },
              { quote: 'GovConnect makes managing complaints so much easier for our department.', name: 'Mamadou Ndiaye', role: 'Municipal Staff' },
              { quote: 'Finally, a way for citizens to actually be heard. This is a game-changer.', name: 'Fatou Diallo', role: 'Community Leader' },
            ].map((t) => (
              <div key={t.name} className="p-8 rounded-3xl border border-slate-100 bg-slate-50 flex flex-col gap-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-amber-400 text-amber-400" />)}
                </div>
                <p className="text-slate-700 leading-relaxed flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-2 border-t border-slate-200">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 text-sm">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-24 bg-gradient-to-br from-indigo-600 to-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='2' cy='2' r='2'/%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to make your city better?</h2>
          <p className="text-xl text-indigo-100 mb-10 leading-relaxed">Join thousands of citizens and municipal workers using GovConnect to build better communities.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={() => navigate('/register')}
              className="group flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-indigo-600 bg-white hover:bg-indigo-50 rounded-2xl shadow-xl transition-all hover:-translate-y-1">
              Create Free Account
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => navigate('/login')}
              className="flex items-center justify-center px-8 py-4 text-base font-bold text-white border-2 border-white/30 hover:bg-white/10 rounded-2xl transition-all hover:-translate-y-1">
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="bg-slate-950 text-slate-400 pt-20 pb-10 border-t border-slate-900 relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-radial from-indigo-500/5 to-transparent rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-slate-900">
            
            {/* Column 1: Brand & Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                  <Hexagon size={22} className="text-white fill-white/20" strokeWidth={2.5} />
                </div>
                <span className="font-black text-2xl text-white tracking-tight">GovConnect</span>
              </div>
              <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
                Empowering communities with smart digital service requests, real-time geolocated reporting, and streamlined municipal workflow automation.
              </p>
              <div className="space-y-3.5 pt-2">
                <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                  <MapPin size={16} className="text-indigo-500 shrink-0" />
                  <span>Dakar Plateau, Immeuble municipal, Sénégal</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                  <Phone size={16} className="text-indigo-500 shrink-0" />
                  <span>+221 33 824 00 00</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                  <Mail size={16} className="text-indigo-500 shrink-0" />
                  <span>support@govconnect.sn</span>
                </div>
              </div>
              
              {/* Premium Social Icons (SVG-based for fast compiling & high-fidelity graphics) */}
              <div className="flex items-center gap-3 pt-4">
                {[
                  {
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    ),
                    href: '#',
                    label: 'X (Twitter)',
                    color: 'hover:text-sky-400 hover:bg-sky-950/40 hover:border-sky-900/50'
                  },
                  {
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                      </svg>
                    ),
                    href: '#',
                    label: 'Facebook',
                    color: 'hover:text-blue-500 hover:bg-blue-950/40 hover:border-blue-900/50'
                  },
                  {
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    ),
                    href: '#',
                    label: 'LinkedIn',
                    color: 'hover:text-indigo-400 hover:bg-indigo-950/40 hover:border-indigo-900/50'
                  },
                  {
                    icon: (
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    ),
                    href: '#',
                    label: 'GitHub',
                    color: 'hover:text-white hover:bg-slate-900 hover:border-slate-800'
                  }
                ].map((social, index) => {
                  return (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className={`w-9 h-9 rounded-xl border border-slate-900 bg-slate-950 flex items-center justify-center text-slate-500 transition-all duration-300 hover:-translate-y-1 ${social.color}`}
                    >
                      {social.icon}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Platform Links */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Platform</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#features" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ChevronRight size={14} className="text-indigo-500 group-hover:translate-x-1 transition-transform"/> Features</a></li>
                <li><a href="#how-it-works" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ChevronRight size={14} className="text-indigo-500 group-hover:translate-x-1 transition-transform"/> How it Works</a></li>
                <li><a href="/login" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ChevronRight size={14} className="text-indigo-500 group-hover:translate-x-1 transition-transform"/> Citizen Portal</a></li>
                <li><a href="/login?role=staff" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ChevronRight size={14} className="text-indigo-500 group-hover:translate-x-1 transition-transform"/> Municipal Staff Area</a></li>
                <li><a href="/login?role=admin" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ChevronRight size={14} className="text-indigo-500 group-hover:translate-x-1 transition-transform"/> Admin Console</a></li>
              </ul>
            </div>

            {/* Column 3: Resources & Support */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Resources</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ChevronRight size={14} className="text-indigo-500 group-hover:translate-x-1 transition-transform"/> Help Center</a></li>
                <li><a href="#" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ChevronRight size={14} className="text-indigo-500 group-hover:translate-x-1 transition-transform"/> API Reference</a></li>
                <li><a href="#" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ChevronRight size={14} className="text-indigo-500 group-hover:translate-x-1 transition-transform"/> Developer Portal</a></li>
                <li><a href="#" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ChevronRight size={14} className="text-indigo-500 group-hover:translate-x-1 transition-transform"/> System Status</a></li>
                <li><a href="#" className="group flex items-center gap-2 text-slate-400 hover:text-white transition-colors"><ChevronRight size={14} className="text-indigo-500 group-hover:translate-x-1 transition-transform"/> Open Data Catalog</a></li>
              </ul>
            </div>

            {/* Column 4: Newsletter Sign-up */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Stay Updated</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                Receive weekly town hall reports, service schedule changes, and civic announcements.
              </p>
              <form className="space-y-2 pt-2" onSubmit={(e) => e.preventDefault()}>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-300 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm py-2.5 rounded-xl transition-all shadow-md shadow-indigo-900/30 hover:shadow-indigo-800/40 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            </div>

          </div>

          {/* Bottom Strip */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 text-xs text-slate-600">
            <div className="flex flex-wrap justify-center gap-6 md:order-2">
              <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Cookie Preferences</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Accessibility Statement</a>
            </div>
            
            <div className="flex items-center gap-2 md:order-1">
              <span>© 2026 GovConnect.sn. All rights reserved.</span>
              <span>•</span>
              <span className="flex items-center gap-1 hover:text-slate-400 transition-colors cursor-pointer">
                <Globe size={12} />
                <span>Français (Sénégal)</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
