
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User } from '../types';
import { getCareerAdvice } from '../services/geminiService';

const Dashboard: React.FC<{ user: User }> = ({ user }) => {
  const [advice, setAdvice] = useState<string>('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const fetchAdvice = async () => {
      setLoadingAdvice(true);
      const res = await getCareerAdvice(['Resume Writing', 'Communication', 'Technical Skills'], 'General Recruitment');
      setAdvice(res || '');
      setLoadingAdvice(false);
    };
    fetchAdvice();
  }, []);

  const handleCvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setTimeout(() => {
        setCvFile(file);
        setIsUploading(false);
      }, 1500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Dashboard</h1>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mt-1">Candidate Module</p>
        </div>
        <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg shadow-blue-100">
          {user.name.charAt(0)}
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Profile Progress */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Profile Score</span>
            <span className="text-blue-600 font-extrabold text-lg">{user.profileComplete}%</span>
          </div>
          <div className="w-full bg-gray-50 h-3 rounded-full overflow-hidden border border-gray-100 p-0.5">
            <div className="bg-blue-600 h-full rounded-full transition-all duration-700 ease-out shadow-sm" style={{ width: `${user.profileComplete}%` }}></div>
          </div>
          <Link to="/profile" className="mt-6 flex items-center justify-center gap-2 py-3 bg-gray-50 text-gray-700 rounded-2xl text-sm font-bold hover:bg-gray-100 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
            Complete Profile
          </Link>
        </div>

        {/* CV Management */}
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Your CV</span>
            {cvFile && <span className="text-[10px] font-bold text-green-500 uppercase flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              Live
            </span>}
          </div>
          
          {isUploading ? (
             <div className="flex flex-col items-center justify-center py-4">
               <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
               <span className="text-[10px] font-bold text-gray-400 mt-2 uppercase">Uploading...</span>
             </div>
          ) : cvFile ? (
            <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                 <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 24 24"><path d="M7 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-6-6H7zm6 1v5h5l-5-5z"></path></svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-gray-800 truncate">{cvFile.name}</div>
                <div className="text-[10px] text-gray-400 font-bold uppercase">Updated just now</div>
              </div>
              <label className="cursor-pointer p-2 hover:bg-white rounded-lg transition-colors">
                 <input type="file" className="hidden" onChange={handleCvUpload} />
                 <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"></path></svg>
              </label>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center py-6 bg-blue-50/30 border-2 border-dashed border-blue-100 rounded-2xl cursor-pointer hover:bg-blue-50 transition-all">
              <input type="file" className="hidden" onChange={handleCvUpload} />
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm mb-3">
                 <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
              </div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">Quick CV Upload</span>
              <span className="text-[9px] text-gray-400 mt-1">PDF or DOC (Max 5MB)</span>
            </label>
          )}
        </div>
      </div>

      {/* AI Guidance */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.657 15.657a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM16 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1z" /></svg>
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-100">AI Career Insights</span>
          </div>
          {loadingAdvice ? (
            <div className="space-y-3 opacity-50">
              <div className="h-2.5 bg-white/20 rounded w-full animate-pulse"></div>
              <div className="h-2.5 bg-white/20 rounded w-5/6 animate-pulse"></div>
              <div className="h-2.5 bg-white/20 rounded w-2/3 animate-pulse"></div>
            </div>
          ) : (
            <p className="text-sm leading-relaxed font-medium text-blue-50">
              {advice || "Complete your skill profile to unlock personalized career tips and international job matching insights."}
            </p>
          )}
        </div>
        <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Link to="/services" className="group bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:border-blue-300 transition-all text-center">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
          </div>
          <span className="font-bold text-sm text-gray-700 block">CV Services</span>
          <span className="text-[9px] font-bold text-gray-400 uppercase mt-1">Professional Writing</span>
        </Link>
        <Link to="/visa-services" className="group bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:border-blue-300 transition-all text-center">
          <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 group-hover:bg-orange-600 group-hover:text-white transition-all shadow-sm">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <span className="font-bold text-sm text-gray-700 block">Visa Assistance</span>
          <span className="text-[9px] font-bold text-gray-400 uppercase mt-1">Study & Work Visas</span>
        </Link>
      </div>

      {/* Notifications */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="font-extrabold text-sm mb-6 flex items-center justify-between">
          Updates Center
          <span className="w-5 h-5 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-[10px]">2</span>
        </h3>
        <div className="space-y-4">
          <div className="flex gap-4 group">
            <div className="w-1.5 h-10 bg-blue-600 rounded-full shadow-lg shadow-blue-100 transition-all group-hover:h-12"></div>
            <div>
              <div className="text-sm font-bold text-gray-800">Registration Complete</div>
              <div className="text-xs text-gray-400 font-medium">Welcome to the premium candidate circle.</div>
            </div>
          </div>
          <div className="flex gap-4 group">
            <div className="w-1.5 h-10 bg-gray-100 rounded-full transition-all group-hover:h-12"></div>
            <div>
              <div className="text-sm font-bold text-gray-400">Profile Reminder</div>
              <div className="text-xs text-gray-400 font-medium italic">Complete education details for 2x more visibility.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
