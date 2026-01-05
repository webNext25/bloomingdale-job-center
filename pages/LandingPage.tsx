
import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-white pt-24 pb-20 px-6 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto z-10 relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-10 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
            <span className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></span>
            Global Recruitment Excellence
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 leading-[1.05] mb-8 tracking-tight">
            Connect with Your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Global Potential</span>
          </h1>
          <p className="text-xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            The premier hub for professional opportunities in Pakistan, Middle East, and Europe. Dedicated to talent development and seamless relocation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/auth?role=CANDIDATE" className="px-10 py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-lg shadow-2xl shadow-indigo-100 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3">
              Upload Your CV
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" /></svg>
            </Link>
            <Link to="/auth" className="px-10 py-5 bg-white text-slate-900 rounded-[2rem] font-black text-lg border-2 border-slate-100 hover:border-indigo-600 hover:text-indigo-600 transition-all flex items-center justify-center gap-2">
              Login to Account
            </Link>
          </div>

          <div className="mt-20 pt-10 border-t border-slate-100 flex flex-wrap items-center justify-center gap-10 opacity-60 grayscale hover:grayscale-0 transition-all">
             <span className="font-black text-slate-400 text-lg italic tracking-tight">TRUSTED BY 500+ CORPORATIONS WORLDWIDE</span>
          </div>
        </div>
        
        {/* Abstract Background Decor */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-indigo-50 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-blue-50 rounded-full mix-blend-multiply filter blur-[150px] opacity-30 translate-x-1/2 translate-y-1/2"></div>
      </section>

      {/* Feature Section */}
      <section className="bg-[#F8FAFC] py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-black text-indigo-500 uppercase tracking-[0.3em] mb-4">Elite Services</h2>
            <h3 className="text-4xl font-black text-slate-900">Designed for Ambition</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'Talent Acquisition', desc: 'Direct access to verified high-performance candidates in South Asia.', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
              { title: 'Visa Consulting', desc: 'Expert navigational support for work, study, and business visa pathways.', icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
              { title: 'Career Strategy', desc: 'Premium CV rewriting and interview preparation for top-tier roles.', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' }
            ].map((f, i) => (
              <div key={i} className="group bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-indigo-100 hover:-translate-y-2 transition-all duration-500 border border-slate-100">
                <div className="w-16 h-16 bg-slate-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={f.icon} /></svg>
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-4">{f.title}</h4>
                <p className="text-slate-500 font-medium leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
