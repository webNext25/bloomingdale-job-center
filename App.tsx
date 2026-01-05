
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import ProfilePage from './pages/ProfilePage';
import ServicesPage from './pages/ServicesPage';
import VisaServicesPage from './pages/VisaServicesPage';
import AdminDashboard from './pages/AdminDashboard';
import EmployerDashboard from './pages/EmployerDashboard';
import SubmitVacancyPage from './pages/SubmitVacancyPage';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('user', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-[#F8FAFC]">
        {/* Navigation Bar */}
        <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg border-b border-slate-200/60 shadow-sm">
          <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 bg-gradient-to-tr from-indigo-600 to-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100 group-hover:scale-105 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl tracking-tight text-slate-800 leading-none">BLOOMINGDALE</span>
                <span className="text-[10px] font-bold text-indigo-500 tracking-[0.2em] uppercase mt-1">International</span>
              </div>
            </Link>
            
            <div className="flex items-center gap-8">
              {user ? (
                <div className="flex items-center gap-6">
                  <Link to="/dashboard" className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors">Dashboard</Link>
                  <button onClick={handleLogout} className="text-sm font-bold text-rose-500 hover:text-rose-600 px-4 py-2 rounded-full border border-rose-100 hover:bg-rose-50 transition-all">Logout</button>
                </div>
              ) : (
                <div className="flex items-center gap-4">
                  <Link to="/auth?role=CANDIDATE" className="text-sm font-bold text-slate-600 hover:text-indigo-600">Candidates</Link>
                  <Link to="/auth?role=EMPLOYER" className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-xs font-black hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 uppercase tracking-widest">
                    Employers
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <AuthPage onLogin={handleLogin} />} />
            <Route path="/dashboard" element={
              user ? (
                user.role === 'ADMIN' ? <AdminDashboard /> : 
                user.role === 'EMPLOYER' ? <EmployerDashboard user={user} /> :
                <Dashboard user={user} />
              ) : <Navigate to="/auth" />
            } />
            <Route path="/profile" element={user ? <ProfilePage user={user} /> : <Navigate to="/auth" />} />
            <Route path="/services" element={user ? <ServicesPage user={user} /> : <Navigate to="/auth" />} />
            <Route path="/visa-services" element={user ? <VisaServicesPage user={user} /> : <Navigate to="/auth" />} />
            <Route path="/submit-vacancy" element={user?.role === 'EMPLOYER' ? <SubmitVacancyPage user={user} /> : <Navigate to="/dashboard" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer className="bg-white border-t border-slate-100 py-16 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">B</span>
              </div>
              <span className="font-bold text-slate-800 tracking-tight">Bloomingdale Group</span>
            </div>
            <div className="flex gap-8">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-indigo-600 transition-colors">Privacy</span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-indigo-600 transition-colors">Terms</span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:text-indigo-600 transition-colors">Careers</span>
            </div>
            <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">© 2024 International Recruitment</p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;
