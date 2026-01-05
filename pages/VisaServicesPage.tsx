
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VISA_SERVICES, PAYMENT_METHODS } from '../constants';
import { User, ServiceStatus } from '../types';

const VisaServicesPage: React.FC<{ user: User }> = ({ user }) => {
  // Initialize useNavigate hook for programmatic navigation
  const navigate = useNavigate();
  const [selectedVisa, setSelectedVisa] = useState<typeof VISA_SERVICES[0] | null>(null);
  const [step, setStep] = useState<'select' | 'payment' | 'upload'>('select');
  const [paymentVerified, setPaymentVerified] = useState(false);
  const [uploadedDocs, setUploadedDocs] = useState<string[]>([]);

  const handleApply = () => setStep('payment');
  
  const handlePayment = () => {
    // Simulated instant verification for demo
    setPaymentVerified(true);
    setStep('upload');
  };

  const toggleDoc = (doc: string) => {
    setUploadedDocs(prev => prev.includes(doc) ? prev.filter(d => d !== doc) : [...prev, doc]);
  };

  if (step === 'select') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-black text-gray-900 mb-2">Global Visa Center</h1>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Pakistan & Overseas Support</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {VISA_SERVICES.map(visa => (
            <div 
              key={visa.id}
              onClick={() => setSelectedVisa(visa)}
              className={`p-6 rounded-[2.5rem] border-2 transition-all cursor-pointer flex flex-col justify-between ${selectedVisa?.id === visa.id ? 'border-blue-600 bg-white shadow-2xl shadow-blue-100 translate-y-[-4px]' : 'border-gray-100 bg-white hover:border-blue-200'}`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-extrabold text-lg text-gray-800 leading-tight">{visa.name}</h3>
                  <div className="w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                </div>
                <p className="text-xs text-gray-400 font-medium leading-relaxed mb-6">{visa.description}</p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">Consultation</span>
                  <span className="text-sm font-black text-blue-600">Rs. {visa.price.toLocaleString()}</span>
                </div>
                <button 
                  disabled={selectedVisa?.id !== visa.id}
                  onClick={(e) => { e.stopPropagation(); handleApply(); }}
                  className={`px-6 py-2.5 rounded-2xl text-xs font-black uppercase tracking-widest shadow-sm transition-all ${selectedVisa?.id === visa.id ? 'bg-blue-600 text-white shadow-blue-100 hover:scale-105' : 'bg-gray-100 text-gray-400 opacity-50'}`}
                >
                  Start Case
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (step === 'payment') {
    return (
      <div className="max-w-md mx-auto px-4 py-8">
        <button onClick={() => setStep('select')} className="text-sm font-bold text-blue-600 mb-6 flex items-center gap-1">
           <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"></path></svg>
           Back to Visas
        </button>

        <div className="bg-white p-8 rounded-[2rem] shadow-2xl shadow-gray-100 border border-gray-100">
           <h2 className="text-xl font-black mb-6">Case Activation</h2>
           <div className="flex justify-between items-center mb-8 p-4 bg-gray-50 rounded-2xl border border-gray-100">
             <span className="text-sm font-bold text-gray-500 uppercase">{selectedVisa?.name} Fee</span>
             <span className="text-xl font-black text-gray-900">Rs. {selectedVisa?.price}</span>
           </div>

           <div className="space-y-3 mb-8">
              {PAYMENT_METHODS.map(m => (
                <div key={m.id} className="p-4 rounded-2xl border border-gray-100 hover:bg-gray-50 cursor-pointer group transition-all">
                  <div className="text-xs font-black uppercase text-gray-400 mb-1 group-hover:text-blue-600 transition-colors">{m.name}</div>
                  <div className="text-xs font-medium text-gray-600 break-all">{m.details}</div>
                </div>
              ))}
           </div>

           <button onClick={handlePayment} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-base shadow-xl shadow-blue-100 hover:bg-blue-700">
             I've Made the Payment
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900">{selectedVisa?.name} Documents</h2>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Case ID: BL-{Math.floor(1000 + Math.random() * 9000)}</p>
        </div>
        <div className="px-4 py-1.5 bg-green-100 text-green-600 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
           <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
           Active
        </div>
      </div>

      <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div className="space-y-4 mb-8">
          {[
            'Original Passport Scan',
            'NIC Color Copy',
            '4 Photographs (Digital)',
            '6 Months Bank Statement',
            'Job / Business Proof'
          ].map((doc, idx) => {
            const isDone = uploadedDocs.includes(doc);
            return (
              <div key={idx} className={`p-5 rounded-2xl border transition-all flex items-center justify-between ${isDone ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-100 hover:border-blue-200'}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shadow-sm ${isDone ? 'bg-green-500 text-white' : 'bg-white text-gray-300'}`}>
                    {isDone ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg> : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>}
                  </div>
                  <div>
                    <span className={`text-sm font-bold ${isDone ? 'text-green-700' : 'text-gray-700'}`}>{doc}</span>
                    <p className="text-[10px] font-medium text-gray-400 uppercase tracking-tighter">{isDone ? 'Verified for review' : 'Click to upload'}</p>
                  </div>
                </div>
                {!isDone && (
                  <button onClick={() => toggleDoc(doc)} className="px-3 py-1.5 bg-white border border-gray-100 rounded-xl text-[10px] font-black text-blue-600 uppercase hover:bg-blue-50">
                    Upload
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3">
          <svg className="w-6 h-6 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <p className="text-[11px] font-medium text-blue-700 leading-relaxed">
            Once all documents are uploaded, a Bloomingdale Case Officer will be assigned to your file for final embassy submission prep.
          </p>
        </div>

        {/* Fix for navigate error on line 152: Use the initialized navigate hook */}
        <button 
          onClick={() => navigate('/dashboard')}
          className="w-full mt-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-base shadow-xl hover:bg-black transition-all"
        >
          Submit Application
        </button>
      </div>
    </div>
  );
};

export default VisaServicesPage;
