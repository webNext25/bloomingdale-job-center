
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Vacancy } from '../types';

const MOCK_VACANCIES: Vacancy[] = [
  { id: 'v1', title: 'Senior Full Stack Developer', companyId: 'e1', companyName: 'TechSoft', industry: 'IT', location: 'Islamabad', type: 'Full-time', positions: 2, experience: '5+ Years', status: 'ACTIVE', createdAt: '2024-05-15', description: '...' },
  { id: 'v2', title: 'Project Manager', companyId: 'e1', companyName: 'TechSoft', industry: 'IT', location: 'Dubai', type: 'Contract', positions: 1, experience: '8 Years', status: 'DRAFT', createdAt: '2024-05-18', description: '...' },
];

const EmployerDashboard: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Employer Panel</h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{user.companyName || 'Corporate Partner'}</p>
        </div>
        <Link to="/submit-vacancy" className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-sm font-bold shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
          Post Job
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm text-center">
          <div className="text-2xl font-black text-blue-600">02</div>
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">Active Jobs</div>
        </div>
        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm text-center">
          <div className="text-2xl font-black text-indigo-600">45</div>
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">Total Applicants</div>
        </div>
        <div className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm text-center">
          <div className="text-2xl font-black text-green-500">08</div>
          <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">Shortlisted</div>
        </div>
      </div>

      {/* Vacancy Management */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-50 bg-gray-50 flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-gray-800 uppercase tracking-wider">Your Vacancies</h2>
          <button className="text-[10px] font-bold text-blue-600 uppercase hover:underline">View All</button>
        </div>
        <div className="divide-y divide-gray-50">
          {MOCK_VACANCIES.map(v => (
            <div key={v.id} className="p-6 hover:bg-gray-50 transition-colors flex items-center justify-between">
              <div>
                <h3 className="font-bold text-gray-900">{v.title}</h3>
                <div className="flex gap-3 mt-1.5 items-center">
                  <span className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
                    {v.location}
                  </span>
                  <span className="text-[10px] font-bold text-gray-400 uppercase flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    {v.createdAt}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-black tracking-tighter uppercase ${v.status === 'ACTIVE' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                    {v.status}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                 <button className="p-2 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition-all shadow-sm">
                   <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                 </button>
                 <button className="p-2 bg-white border border-gray-100 rounded-xl hover:bg-gray-50 transition-all shadow-sm">
                   <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                 </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Talent Sourcing (Mini View) */}
      <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-3xl text-white shadow-2xl overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-xl font-black mb-2">Find Overseas Talent</h2>
          <p className="text-gray-400 text-sm mb-6 max-w-xs leading-relaxed">Browse pre-screened candidates from across the globe, verified by Bloomingdale consultants.</p>
          <button className="px-8 py-3 bg-blue-600 rounded-2xl text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-900">
            Open Candidate Pool
          </button>
        </div>
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
