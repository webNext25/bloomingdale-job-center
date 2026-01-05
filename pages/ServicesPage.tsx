
import React, { useState } from 'react';
import { CV_SERVICES, PAYMENT_METHODS } from '../constants';
import { User, ServiceStatus } from '../types';

const ServicesPage: React.FC<{ user: User }> = ({ user }) => {
  const [selectedService, setSelectedService] = useState<typeof CV_SERVICES[0] | null>(null);
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Select, 2: Payment, 3: Confirmation
  const [selectedMethod, setSelectedMethod] = useState<typeof PAYMENT_METHODS[0] | null>(null);

  const handleRequest = () => setStep(2);
  const handleProofSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  if (step === 3) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
        </div>
        <h2 className="text-2xl font-bold mb-2">Request Submitted!</h2>
        <p className="text-gray-500 mb-8">We have received your payment proof. Our consultant will verify it and contact you within 24 hours.</p>
        <button onClick={() => setStep(1)} className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold">Back to Services</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {step === 1 ? (
        <>
          <h1 className="text-2xl font-bold mb-2">Premium Career Services</h1>
          <p className="text-sm text-gray-500 mb-8">Enhance your professional brand and get hired faster.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CV_SERVICES.map(service => (
              <div 
                key={service.id} 
                onClick={() => setSelectedService(service)}
                className={`p-6 rounded-3xl border-2 transition-all cursor-pointer ${selectedService?.id === service.id ? 'border-blue-600 bg-blue-50' : 'border-gray-100 bg-white hover:border-blue-200'}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-lg">{service.name}</h3>
                  <div className="text-blue-600 font-bold">Rs. {service.price}</div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mb-6">{service.description}</p>
                <button 
                  disabled={selectedService?.id !== service.id}
                  onClick={(e) => { e.stopPropagation(); handleRequest(); }}
                  className={`w-full py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${selectedService?.id === service.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-gray-100 text-gray-400'}`}
                >
                  Continue
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="max-w-md mx-auto">
          <button onClick={() => setStep(1)} className="text-sm font-bold text-blue-600 mb-6 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            Change Service
          </button>
          
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-4">Payment Details</h2>
            <div className="flex justify-between text-sm mb-6 pb-4 border-b border-gray-100">
              <span className="text-gray-500">{selectedService?.name}</span>
              <span className="font-bold">Rs. {selectedService?.price}</span>
            </div>

            <p className="text-xs font-bold text-gray-400 uppercase mb-4">Select Payment Method</p>
            <div className="space-y-2 mb-8">
              {PAYMENT_METHODS.map(method => (
                <div 
                  key={method.id} 
                  onClick={() => setSelectedMethod(method)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedMethod?.id === method.id ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-100'}`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm">{method.name}</span>
                    <div className={`w-4 h-4 rounded-full border-2 ${selectedMethod?.id === method.id ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}></div>
                  </div>
                  {selectedMethod?.id === method.id && (
                    <div className="mt-2 text-xs text-blue-700 bg-blue-100 p-2 rounded-lg break-all">
                      {method.details}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {selectedMethod && (
              <form onSubmit={handleProofSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Upload Screenshot (Proof)</label>
                  <div className="w-full p-6 border-2 border-dashed border-gray-200 rounded-2xl text-center hover:border-blue-300 cursor-pointer">
                    <input type="file" className="hidden" id="proof-upload" required />
                    <label htmlFor="proof-upload" className="cursor-pointer">
                      <svg className="w-8 h-8 text-gray-300 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                      <span className="text-xs font-bold text-gray-400">Click to upload screenshot</span>
                    </label>
                  </div>
                </div>
                <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold">
                  Confirm Payment
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
