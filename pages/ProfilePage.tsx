
import React, { useState } from 'react';
import { User } from '../types';

const ProfilePage: React.FC<{ user: User }> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'personal' | 'education' | 'skills'>('personal');

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Profile</h1>
        <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wide">
          80% Completed
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-gray-100">
          {(['personal', 'education', 'skills'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 text-sm font-bold capitalize transition-all ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-400'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'personal' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none" defaultValue={user.name} />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nationality</label>
                  <input type="text" className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none" placeholder="e.g. Pakistani" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Current City</label>
                  <input type="text" className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none" placeholder="e.g. Islamabad" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Passport Available?</label>
                  <select className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none">
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div className="space-y-6">
              <div className="p-4 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold">Masters in Computer Science</h4>
                    <p className="text-sm text-gray-500">NUST, Islamabad (2020)</p>
                  </div>
                  <button className="text-red-500 text-xs font-bold uppercase">Remove</button>
                </div>
              </div>
              <button className="w-full py-3 bg-blue-50 text-blue-600 rounded-xl font-bold text-sm">
                + Add Qualification
              </button>
            </div>
          )}

          {activeTab === 'skills' && (
             <div className="space-y-4">
               <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Top Skills</label>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {['React', 'TypeScript', 'Tailwind', 'Node.js'].map(skill => (
                      <span key={skill} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold flex items-center gap-2">
                        {skill}
                        <button className="text-blue-300 hover:text-blue-600">×</button>
                      </span>
                    ))}
                  </div>
                  <input type="text" className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none" placeholder="Type and press enter..." />
               </div>
               <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Total Experience (Years)</label>
                  <input type="number" className="w-full px-4 py-3 bg-gray-50 rounded-xl outline-none" placeholder="e.g. 5" />
               </div>
             </div>
          )}

          <div className="mt-8">
            <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg shadow-blue-100">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
