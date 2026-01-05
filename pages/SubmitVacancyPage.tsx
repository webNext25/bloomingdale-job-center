
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

const SubmitVacancyPage: React.FC<{ user: User }> = ({ user }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="text-sm font-bold text-blue-600 mb-6 flex items-center gap-1 group">
         <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
         Back to Dashboard
      </button>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
        <div className="mb-8">
          <h1 className="text-2xl font-black text-gray-900">Post New Vacancy</h1>
          <p className="text-sm text-gray-400 font-medium">Your listing will be reviewed by Bloomingdale admins before going live.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 ml-1">Job Title</label>
              <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-100" placeholder="e.g. Senior Backend Engineer" />
            </div>
            
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 ml-1">Industry</label>
              <select className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 text-sm">
                <option>Information Technology</option>
                <option>Engineering</option>
                <option>Healthcare</option>
                <option>Construction</option>
                <option>Hospitality</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 ml-1">Location</label>
              <input required type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-100" placeholder="City / Country" />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 ml-1">Positions</label>
              <input required type="number" min="1" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-100" placeholder="1" />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 ml-1">Salary Range (Optional)</label>
              <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-100" placeholder="e.g. 100k - 150k" />
            </div>

            <div className="col-span-2">
              <label className="block text-[10px] font-bold text-gray-400 uppercase mb-2 ml-1">Job Description</label>
              <textarea required rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-100 text-sm" placeholder="Roles, responsibilities, and requirements..."></textarea>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-base shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : 'Submit for Review'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SubmitVacancyPage;
