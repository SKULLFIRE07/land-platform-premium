"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, UploadCloud } from "lucide-react";
import { useState } from "react";

export default function Sell() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setStep(4);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen py-24 px-6 max-w-3xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tighter mb-4">List Your Parcel</h1>
        <p className="text-gray-500">
          Submit your land details. All submissions undergo our strict API title verification before going live.
        </p>
      </div>

      <div className="flex items-center justify-between mb-12 border-b border-gray-200 dark:border-gray-800 pb-4">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
              step >= s ? "bg-black text-white dark:bg-white dark:text-black" : "bg-gray-100 text-gray-400 dark:bg-gray-900 dark:text-gray-600"
            }`}>
              {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
            </div>
            {s < 3 && <div className={`w-16 h-px mx-4 ${step > s ? "bg-black dark:bg-white" : "bg-gray-200 dark:bg-gray-800"}`}></div>}
          </div>
        ))}
      </div>

      <motion.div 
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white dark:bg-black border border-gray-200 dark:border-gray-800 premium-shadow p-8"
      >
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold tracking-tighter border-b border-gray-100 dark:border-gray-900 pb-4 mb-6">Basic Information</h2>
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2">Survey / Gat Number</label>
              <input type="text" placeholder="e.g., 49281/2" className="w-full px-4 py-3 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2">Total Area</label>
                <input type="number" placeholder="2.5" className="w-full px-4 py-3 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none" />
              </div>
              <div>
                <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2">Unit</label>
                <select className="w-full px-4 py-3 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none appearance-none">
                  <option>Acres</option>
                  <option>Hectares</option>
                  <option>Guntha</option>
                  <option>Sq. Ft.</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2">Asking Price (₹)</label>
              <input type="text" placeholder="1,50,00,000" className="w-full px-4 py-3 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none" />
            </div>
            <button onClick={handleNext} className="w-full mt-6 px-8 py-4 bg-black text-white dark:bg-white dark:text-black font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2">
              <span>Continue to Location</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-bold tracking-tighter border-b border-gray-100 dark:border-gray-900 pb-4 mb-6">Location Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2">State</label>
                <select className="w-full px-4 py-3 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none appearance-none">
                  <option>Maharashtra</option>
                  <option>Karnataka</option>
                  <option>Gujarat</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2">District</label>
                <input type="text" placeholder="Pune" className="w-full px-4 py-3 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2">Village / Taluka</label>
              <input type="text" placeholder="Haveli" className="w-full px-4 py-3 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none" />
            </div>
            <div className="flex space-x-4">
              <button onClick={handlePrev} className="w-1/3 px-8 py-4 border border-gray-200 dark:border-gray-800 font-medium hover:bg-gray-50 dark:hover:bg-[#111] transition-colors">
                Back
              </button>
              <button onClick={handleNext} className="w-2/3 px-8 py-4 bg-black text-white dark:bg-white dark:text-black font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2">
                <span>Continue to Documents</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleSubmit} className="space-y-6">
            <h2 className="text-xl font-bold tracking-tighter border-b border-gray-100 dark:border-gray-900 pb-4 mb-6">Document Upload</h2>
            <p className="text-sm text-gray-500 mb-4">Please upload a clear copy of the 7/12 extract or Title Deed for automated verification.</p>
            
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-[#0a0a0a] p-12 text-center hover:bg-gray-100 dark:hover:bg-[#111] transition-colors cursor-pointer flex flex-col items-center">
              <UploadCloud className="w-8 h-8 text-gray-400 mb-4" />
              <div className="text-sm font-bold mb-1">Click to upload or drag and drop</div>
              <div className="text-xs text-gray-500">PDF, JPG, or PNG (max. 10MB)</div>
            </div>

            <div className="flex space-x-4 mt-8">
              <button type="button" onClick={handlePrev} className="w-1/3 px-8 py-4 border border-gray-200 dark:border-gray-800 font-medium hover:bg-gray-50 dark:hover:bg-[#111] transition-colors">
                Back
              </button>
              <button type="submit" disabled={loading} className="w-2/3 px-8 py-4 bg-black text-white dark:bg-white dark:text-black font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50">
                <span>{loading ? "Submitting..." : "Submit Listing"}</span>
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </form>
        )}

        {step === 4 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-black text-white dark:bg-white dark:text-black rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold tracking-tighter mb-4">Listing Submitted</h2>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">
              Your parcel details have been sent to our verification engine. You will be notified once the government records match and the listing goes live.
            </p>
            <a href="/land-bank" className="inline-block px-8 py-4 border border-gray-200 dark:border-gray-800 font-medium hover:bg-gray-50 dark:hover:bg-[#111] transition-colors">
              Return to Dashboard
            </a>
          </div>
        )}
      </motion.div>
    </div>
  );
}
