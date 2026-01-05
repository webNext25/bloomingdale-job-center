
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { User, UserRole } from '../types';

interface AuthPageProps {
  onLogin: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const initialRole = (params.get('role') as UserRole) || 'CANDIDATE';

  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<UserRole>(initialRole);
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [formData, setFormData] = useState({ name: '', companyName: '', email: '', phone: '', password: '' });

  useEffect(() => {
    if (params.get('role')) {
      setRole(params.get('role') as UserRole);
    }
  }, [location.search]);

  const handleDemoLogin = (targetRole: UserRole) => {
    const demoUsers: Record<UserRole, User> = {
      CANDIDATE: { id: 'demo-cand', name: 'Zohaib Hassan', email: 'candidate@demo.com', role: 'CANDIDATE', profileComplete: 85 },
      EMPLOYER: { id: 'demo-empl', name: 'Sarah Ahmed', email: 'hr@techcorp.com', role: 'EMPLOYER', profileComplete: 100, companyName: 'TechCorp International' },
      ADMIN: { id: 'demo-admin', name: 'Master Admin', email: 'admin@bloomingdale.com', role: 'ADMIN', profileComplete: 100 }
    };
    onLogin(demoUsers[targetRole]);
    navigate('/dashboard');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin({
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || (role === 'EMPLOYER' ? 'Hiring Manager' : 'John Doe'),
      email: formData.email || 'user@example.com',
      phone: formData.phone,
      companyName: role === 'EMPLOYER' ? formData.companyName : undefined,
      role: role,
      profileComplete: role === 'CANDIDATE' ? 20 : 100
    });
    navigate('/dashboard');
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      {/* Visual Side */}
      <div className="hidden lg:block space-y-8">
        <h2 className="text-5xl font-black text-slate-900 leading-[1.1]">
          The global bridge to your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">next career</span> move.
        </h2>
        <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-lg">
          Join 10,000+ professionals who found their dream jobs in the Middle East, Europe, and Asia.
        </p>
        
        {/* Demo Access Area */}
        <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-200 text-white border border-slate-800">
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-indigo-400 mb-6">Quick Demo Access</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button onClick={() => handleDemoLogin('CANDIDATE')} className="group p-4 bg-slate-800 rounded-2xl hover:bg-indigo-600 transition-all text-left">
              <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400 group-hover:text-white/80 mb-1">Entry One</div>
              <div className="font-bold text-sm">Candidate</div>
            </button>
            <button onClick={() => handleDemoLogin('EMPLOYER')} className="group p-4 bg-slate-800 rounded-2xl hover:bg-indigo-600 transition-all text-left">
              <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400 group-hover:text-white/80 mb-1">Entry Two</div>
              <div className="font-bold text-sm">Employer</div>
            </button>
            <button onClick={() => handleDemoLogin('ADMIN')} className="group p-4 bg-slate-800 rounded-2xl hover:bg-indigo-600 transition-all text-left">
              <div className="text-[10px] font-black uppercase tracking-widest text-indigo-400 group-hover:text-white/80 mb-1">Entry Three</div>
              <div className="font-bold text-sm">Admin</div>
            </button>
          </div>
        </div>
      </div>

      {/* Auth Form Side */}
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border border-slate-100 max-w-md mx-auto w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black text-slate-900 mb-2">
            {isLogin ? 'Welcome back' : 'Start your journey'}
          </h2>
          <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">
            Secure Entry Portal
          </p>
        </div>

        {/* Demo Mobile Access (Visible only on small screens) */}
        <div className="lg:hidden bg-slate-50 p-4 rounded-2xl mb-8 flex flex-col gap-2">
           <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Quick Demo Login</span>
           <div className="flex gap-2">
             <button onClick={() => handleDemoLogin('CANDIDATE')} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg text-[10px] font-bold uppercase">Candidate</button>
             <button onClick={() => handleDemoLogin('EMPLOYER')} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg text-[10px] font-bold uppercase">Employer</button>
             <button onClick={() => handleDemoLogin('ADMIN')} className="flex-1 py-2 bg-slate-900 text-white rounded-lg text-[10px] font-bold uppercase">Admin</button>
           </div>
        </div>

        {/* Auth Method Toggle */}
        <div className="flex bg-slate-50 p-1.5 rounded-2xl mb-8 border border-slate-100">
          <button 
            onClick={() => setMethod('email')}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${method === 'email' ? 'bg-white shadow-lg shadow-slate-200 text-indigo-600' : 'text-slate-400'}`}
          >
            Email
          </button>
          <button 
            onClick={() => setMethod('phone')}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${method === 'phone' ? 'bg-white shadow-lg shadow-slate-200 text-indigo-600' : 'text-slate-400'}`}
          >
            OTP
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && role === 'EMPLOYER' && (
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-[0.1em]">Company</label>
              <input 
                type="text" 
                required 
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none text-sm font-bold transition-all placeholder:text-slate-300" 
                placeholder="TechSoft Pakistan"
                value={formData.companyName}
                onChange={e => setFormData({...formData, companyName: e.target.value})}
              />
            </div>
          )}

          {!isLogin && (
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-[0.1em]">Name</label>
              <input 
                type="text" 
                required 
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none text-sm font-bold transition-all placeholder:text-slate-300" 
                placeholder="Ahmed Ali"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}

          {method === 'email' ? (
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-[0.1em]">Email</label>
              <input 
                type="email" 
                required 
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none text-sm font-bold transition-all placeholder:text-slate-300" 
                placeholder="name@example.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
          ) : (
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-[0.1em]">Phone</label>
              <input 
                type="tel" 
                required 
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none text-sm font-bold transition-all placeholder:text-slate-300" 
                placeholder="0300 1234567"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
          )}

          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase mb-2 ml-1 tracking-[0.1em]">Password</label>
            <input 
              type="password" 
              required 
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-100 outline-none text-sm font-bold transition-all placeholder:text-slate-300" 
              placeholder="••••••••"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-[1.5rem] font-black text-base hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 mt-4 group">
            <span className="flex items-center justify-center gap-2">
              {isLogin ? 'Sign In' : 'Create Account'}
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </span>
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-slate-400 font-bold uppercase tracking-widest">
          {isLogin ? "New user?" : "Existing user?"}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 font-black text-indigo-600 hover:text-indigo-700 underline underline-offset-4 decoration-2"
          >
            {isLogin ? 'Join Now' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
