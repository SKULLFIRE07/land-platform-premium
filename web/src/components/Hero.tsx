"use client";

import { motion } from "framer-motion";
import { Search, ShieldCheck, Map, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-32 overflow-hidden flex flex-col items-center justify-center text-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl mx-auto"
      >
        <div className="inline-flex items-center space-x-2 border border-gray-200 dark:border-gray-800 rounded-full px-4 py-1.5 mb-8 text-sm">
          <ShieldCheck className="w-4 h-4" />
          <span>100% Government Record Verified Parcels</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight">
          The Intelligence Platform <br className="hidden md:block"/> for Land Transactions.
        </h1>
        
        <p className="text-lg md:text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
          Discover, verify, and acquire land with absolute certainty. We cross-reference listings with official government records to guarantee title safety.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 w-full max-w-2xl mx-auto">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by survey number, village, or district..." 
              className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none text-base"
            />
          </div>
          <button className="w-full sm:w-auto px-8 py-4 bg-black text-white dark:bg-white dark:text-black font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2 whitespace-nowrap">
            <span>Find Land</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>

      {/* Stats/Trust Bar */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-t border-gray-200 dark:border-gray-800 pt-12 w-full max-w-5xl"
      >
        <div className="text-center">
          <div className="text-3xl font-bold tracking-tighter mb-1">₹4K+ Cr</div>
          <div className="text-xs text-gray-500 uppercase tracking-widest">Land Value Listed</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold tracking-tighter mb-1">12,400+</div>
          <div className="text-xs text-gray-500 uppercase tracking-widest">Verified Parcels</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold tracking-tighter mb-1">API</div>
          <div className="text-xs text-gray-500 uppercase tracking-widest">Govt Integration</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold tracking-tighter mb-1">0</div>
          <div className="text-xs text-gray-500 uppercase tracking-widest">Title Disputes</div>
        </div>
      </motion.div>
    </section>
  );
}
