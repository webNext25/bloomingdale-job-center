
import React, { useState } from 'react';
import { User, ServiceRequest, ServiceStatus } from '../types';

const MOCK_CANDIDATES: User[] = [
  { id: '1', name: 'Zohaib Hassan', email: 'zohaib@example.com', role: 'CANDIDATE', profileComplete: 85 },
  { id: '2', name: 'Ayesha Khan', email: 'ayesha@example.com', role: 'CANDIDATE', profileComplete: 40 },
  { id: '3', name: 'Mohsin Ali', email: 'mohsin@example.com', role: 'CANDIDATE', profileComplete: 100 },
  { id: '4', name: 'Fatima Zahra', email: 'fatima@demo.com', role: 'CANDIDATE', profileComplete: 72 },
  { id: '5', name: 'Umar Farooq', email: 'umar@dev.com', role: 'CANDIDATE', profileComplete: 95 },
];

const MOCK_PAYMENTS: ServiceRequest[] = [
  { id: 'p1', userId: '1', serviceType: 'CV Writing', amount: 5000, status: ServiceStatus.PENDING, createdAt: '2024-05-20' },
  { id: 'p2', userId: '2', serviceType: 'Visa Consultation', amount: 10000, status: ServiceStatus.PAID, createdAt: '2024-05-19' },
  { id: 'p3', userId: '4', serviceType: 'Study Visa', amount: 15000, status: ServiceStatus.PENDING, createdAt: '2024-05-21' },
];

const AdminDashboard: React.FC = () => {
  const [view, setView] = useState<'candidates' | 'payments' | 'employers'>('candidates');

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Control Center</h1>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Platform Administration</p>
        </div>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
          {(['candidates', 'payments', 'employers'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setView(tab)}
              className={`px-6 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${view === tab ? 'bg-white shadow-lg shadow-slate-200 text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Metric Sidebar */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-slate-900 p-6 rounded-[2rem] shadow-xl text-white border border-slate-800 relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Total Assets</div>
              <div className="text-3xl font-black">1,245</div>
              <div className="text-[10px] text-slate-400 mt-2 font-bold uppercase">Verified Candidates</div>
            </div>
            <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl"></div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Pending Audit</div>
            <div className="text-3xl font-black text-orange-500">12</div>
            <div className="text-[10px] text-slate-400 mt-2 font-bold uppercase">Payment Proofs</div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Revenue</div>
            <div className="text-xl font-black text-emerald-500">Rs. 450k</div>
            <div className="text-[10px] text-slate-400 mt-2 font-bold uppercase">This Month</div>
          </div>
        </div>

        {/* Dynamic Table Area */}
        <div className="md:col-span-3">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h2 className="font-black text-slate-800 text-lg uppercase tracking-tight">
                {view === 'candidates' ? 'Candidate Pipeline' : view === 'payments' ? 'Verification Queue' : 'Employer Partners'}
              </h2>
              <div className="relative w-full sm:w-auto">
                <svg className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                <input type="text" placeholder="Global search..." className="w-full sm:w-64 pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-indigo-50 text-xs font-bold transition-all" />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-50 bg-slate-50/30 text-[10px] text-slate-400 font-black uppercase tracking-widest">
                    <th className="px-8 py-5">Profile Entity</th>
                    <th className="px-8 py-5">Metric / Status</th>
                    <th className="px-8 py-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {view === 'candidates' ? MOCK_CANDIDATES.map(c => (
                    <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-black text-sm">{c.name.charAt(0)}</div>
                          <div>
                            <div className="font-black text-slate-800 text-sm">{c.name}</div>
                            <div className="text-[10px] text-slate-400 font-bold tracking-tight">{c.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-2 bg-slate-100 rounded-full max-w-[80px]">
                            <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${c.profileComplete}%` }}></div>
                          </div>
                          <span className="text-[10px] font-black text-slate-500 tracking-tighter">{c.profileComplete}%</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-indigo-600 transition-all shadow-lg shadow-slate-100 hover:shadow-indigo-100">
                          Audit
                        </button>
                      </td>
                    </tr>
                  )) : view === 'payments' ? MOCK_PAYMENTS.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-6">
                        <div className="font-black text-slate-800 text-sm">{p.serviceType}</div>
                        <div className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-tighter">{p.createdAt}</div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <span className="font-black text-slate-900 text-sm">Rs. {p.amount.toLocaleString()}</span>
                          <span className={`px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-tighter ${p.status === 'PENDING' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                            {p.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-2.5 bg-white border border-slate-100 rounded-xl hover:bg-indigo-600 hover:text-white transition-all text-slate-400 shadow-sm" title="View Documentation">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                          </button>
                          <button className="p-2.5 bg-white border border-slate-100 rounded-xl hover:bg-emerald-500 hover:text-white transition-all text-slate-400 shadow-sm" title="Approve Payment">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  )) : null}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
