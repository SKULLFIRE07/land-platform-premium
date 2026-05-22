"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

export default function Login() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      window.location.href = "/land-bank";
    }, 1000);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md border border-gray-200 dark:border-gray-800 p-8 premium-shadow bg-white dark:bg-black"
      >
        <h1 className="text-3xl font-bold tracking-tighter mb-2">Welcome Back</h1>
        <p className="text-gray-500 mb-8 text-sm">Sign in to your TERRA account to continue.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-3 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-xs font-bold tracking-widest uppercase text-gray-500">Password</label>
              <a href="#" className="text-xs text-gray-400 hover:text-black dark:hover:text-white">Forgot?</a>
            </div>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full mt-6 px-8 py-4 bg-black text-white dark:bg-white dark:text-black font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <span>{loading ? "Authenticating..." : "Sign In"}</span>
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm">
          <span className="text-gray-500">Don't have an account? </span>
          <a href="/signup" className="font-medium hover:underline underline-offset-4">Apply for Access</a>
        </div>
      </motion.div>
    </div>
  );
}
