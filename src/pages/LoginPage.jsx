import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Building2, Mail, Lock, ArrowRight, Eye, EyeOff, Hexagon, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const userRole = await login(email, password);
      
      // Redirect based on actual role from database
      if (userRole === 'admin') navigate('/dashboard/admin');
      else if (userRole === 'staff') navigate('/dashboard/staff');
      else navigate('/dashboard/citizen');
      
    } catch (err) {
      console.error(err);
      setError(err.message || 'Invalid email or password');
      setLoading(false);
    }
  };

  const demoAccounts = [
    { role: 'Citizen', email: 'user@example.com', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { role: 'Staff', email: 'staff@gov.org', color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { role: 'Admin', email: 'admin@gov.org', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  ];

  return (
    <div className="min-h-screen flex antialiased">
      {/* Left Brand Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center p-16 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 30% 40%, #4f46e5 0%, transparent 50%), radial-gradient(circle at 80% 70%, #3b82f6 0%, transparent 40%)' }} />
        
        <div className="relative z-10 max-w-md text-center">
          <div className="w-16 h-16 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mx-auto mb-8 shadow-xl">
            <Hexagon size={32} className="text-white fill-white/20" strokeWidth={2} />
          </div>
          <h1 className="text-4xl font-black text-white mb-4 leading-tight">
            Empowering Citizens, <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-blue-300">One Report at a Time</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            A modern platform connecting citizens with their municipality for faster, more transparent service.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-4 text-center">
            {[
              { n: '12K+', l: 'Reports Resolved' },
              { n: '98%', l: 'Satisfaction' },
              { n: '<24h', l: 'Avg Response' },
            ].map(s => (
              <div key={s.l} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                <div className="text-2xl font-black text-white">{s.n}</div>
                <div className="text-xs text-slate-400 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Login Form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 lg:px-16 bg-white">
        {/* Mobile Logo */}
        <div className="lg:hidden flex items-center gap-2.5 mb-10">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-200">
            <Hexagon size={18} className="text-white fill-white/20" strokeWidth={2.5} />
          </div>
          <span className="font-black text-2xl text-slate-900 bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent">GovConnect</span>
        </div>

        <div className="w-full max-w-md mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-black text-slate-900 mb-2">Welcome back</h2>
            <p className="text-slate-500">Sign in to your GovConnect account</p>
          </div>

          {error && (
            <div className="mb-6 flex items-start gap-3 p-4 rounded-xl bg-rose-50 border border-rose-200">
              <AlertCircle size={20} className="text-rose-500 shrink-0 mt-0.5" />
              <p className="text-sm font-semibold text-rose-700">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Email address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all text-sm"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-slate-700">Password</label>
                <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">Forgot password?</a>
              </div>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white transition-all text-sm"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0 mt-2">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <ArrowRight size={18} /></>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/register" className="font-semibold text-indigo-600 hover:text-indigo-700">Create one free →</Link>
          </p>

          {/* Demo Hint */}
          <div className="mt-10 p-5 rounded-2xl bg-slate-50 border border-slate-100">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Demo Access — type any of these emails:</p>
            <div className="flex flex-wrap gap-2">
              {demoAccounts.map(a => (
                <button key={a.role} type="button"
                  onClick={() => setEmail(a.email)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all hover:shadow-sm ${a.color}`}>
                  {a.role}: {a.email}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
