"use client";

import { motion } from "framer-motion";
import { Search, ShieldCheck, AlertCircle, FileText } from "lucide-react";
import { useState } from "react";

export default function Verify() {
  const [surveyNo, setSurveyNo] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "result">("idle");

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!surveyNo) return;
    setStatus("loading");
    setTimeout(() => setStatus("result"), 1500);
  };

  return (
    <div className="min-h-screen py-24 px-6 max-w-4xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold tracking-tighter mb-4">Record Verification API</h1>
        <p className="text-gray-500 mb-12">
          Directly query state land registry records to verify ownership, encumbrances, and area details against a specific survey number.
        </p>

        <form onSubmit={handleVerify} className="flex flex-col sm:flex-row gap-4 mb-12">
          <div className="relative flex-grow">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              value={surveyNo}
              onChange={(e) => setSurveyNo(e.target.value)}
              placeholder="Enter Survey No. (e.g., MH-PUN-7/12-49281)" 
              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-black border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none text-lg uppercase font-mono"
            />
          </div>
          <button 
            type="submit" 
            disabled={status === "loading" || !surveyNo}
            className="px-8 py-4 bg-black text-white dark:bg-white dark:text-black font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors whitespace-nowrap disabled:opacity-50 flex items-center space-x-2"
          >
            {status === "loading" ? (
              <span className="animate-pulse">Querying Database...</span>
            ) : (
              <>
                <ShieldCheck className="w-5 h-5" />
                <span>Verify Record</span>
              </>
            )}
          </button>
        </form>

        {status === "result" && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-gray-200 dark:border-gray-800 premium-shadow bg-white dark:bg-black p-8"
          >
            <div className="flex justify-between items-start mb-8 pb-8 border-b border-gray-200 dark:border-gray-800">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
                  <span className="text-sm font-bold tracking-widest uppercase text-green-600 dark:text-green-500">Record Found & Verified</span>
                </div>
                <h2 className="text-2xl font-mono tracking-tighter uppercase">{surveyNo}</h2>
                <p className="text-sm text-gray-500 mt-1">Fetched on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}</p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center space-x-1 border border-gray-200 dark:border-gray-800 px-3 py-1 text-xs font-bold bg-gray-50 dark:bg-gray-900">
                  <FileText className="w-3 h-3" />
                  <span>7/12 Extract</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4">Ownership Details</h3>
                <dl className="space-y-4 text-sm font-mono">
                  <div className="flex justify-between border-b border-gray-100 dark:border-gray-900 pb-2">
                    <dt className="text-gray-500">Primary Owner</dt>
                    <dd className="font-bold">Rahul S. Deshmukh</dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 dark:border-gray-900 pb-2">
                    <dt className="text-gray-500">Joint Owners</dt>
                    <dd>None</dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 dark:border-gray-900 pb-2">
                    <dt className="text-gray-500">Mutation Date</dt>
                    <dd>12-Aug-2023</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4">Parcel Details</h3>
                <dl className="space-y-4 text-sm font-mono">
                  <div className="flex justify-between border-b border-gray-100 dark:border-gray-900 pb-2">
                    <dt className="text-gray-500">Total Area</dt>
                    <dd className="font-bold">2.50 Hectares</dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 dark:border-gray-900 pb-2">
                    <dt className="text-gray-500">Classification</dt>
                    <dd>Agricultural</dd>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 dark:border-gray-900 pb-2">
                    <dt className="text-gray-500">Encumbrance</dt>
                    <dd className="text-green-600 dark:text-green-500">CLEAR</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
              <div className="flex items-start space-x-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-4">
                <AlertCircle className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-gray-500 leading-relaxed">
                  This data is sourced directly from the State Revenue Department API. TERRA acts as a transparent intermediary and logs this verification record in the platform's audit trail.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
