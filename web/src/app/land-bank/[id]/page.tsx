"use client";

import { motion } from "framer-motion";
import { ShieldCheck, MapPin, Maximize, ArrowLeft, CheckCircle2, FileText, IndianRupee } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";

export default function ParcelDetail() {
  const params = useParams();
  const id = params.id as string;
  const [offerAmount, setOfferAmount] = useState("");
  const [offerStatus, setOfferStatus] = useState<"idle" | "submitting" | "success">("idle");

  const submitOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offerAmount) return;
    setOfferStatus("submitting");
    setTimeout(() => setOfferStatus("success"), 1500);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Header Bar */}
      <div className="border-b border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-[#0a0a0a] sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/land-bank" className="text-sm font-medium text-gray-500 hover:text-black dark:hover:text-white flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Discovery</span>
          </Link>
          <div className="text-xs font-mono text-gray-400 uppercase">Listing {id}</div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content (Left) */}
          <div className="lg:col-span-2 space-y-12">
            {/* Hero Details */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-black text-white dark:bg-white dark:text-black text-[10px] uppercase tracking-widest font-bold px-3 py-1 flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Title Verified</span>
                </div>
                <div className="border border-gray-200 dark:border-gray-800 text-[10px] uppercase tracking-widest font-bold px-3 py-1">
                  Commercial
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">Prime Commercial Plot</h1>
              
              <div className="flex flex-wrap gap-6 text-sm text-gray-600 dark:text-gray-400 border-y border-gray-200 dark:border-gray-800 py-6">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>Kharadi, Pune, Maharashtra</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Maximize className="w-4 h-4" />
                  <span>2.5 Acres (Total)</span>
                </div>
              </div>
            </div>

            {/* Verification Block */}
            <div className="bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 p-8">
              <h3 className="text-lg font-bold tracking-tighter mb-6">Government Verification Report</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2">
                    <span className="text-gray-500">Survey No.</span>
                    <span className="font-bold">49281/2</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2">
                    <span className="text-gray-500">Owner Status</span>
                    <span className="text-green-600 dark:text-green-500 font-bold">Matched</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2">
                    <span className="text-gray-500">Area Match</span>
                    <span className="font-bold">Exact (2.5 Ac)</span>
                  </div>
                </div>
                <div className="space-y-4 font-mono text-sm">
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2">
                    <span className="text-gray-500">Encumbrance</span>
                    <span className="font-bold">None</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2">
                    <span className="text-gray-500">Last Mutation</span>
                    <span className="font-bold">14-Sep-2023</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 dark:border-gray-800 pb-2">
                    <span className="text-gray-500">Data Fetched</span>
                    <span className="font-bold">Today</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-bold tracking-tighter mb-4">Parcel Overview</h3>
              <div className="prose prose-gray dark:prose-invert text-gray-500 text-sm leading-relaxed">
                <p>
                  Exceptional commercial land parcel located directly on the main arterial road in Kharadi. 
                  Surrounded by Tier-1 IT parks and residential high-rises, making it ideal for a mixed-use 
                  development, corporate campus, or retail hub.
                </p>
                <p>
                  The title is crystal clear, directly held by the primary promoter with no disputes or joint 
                  family claims. Fully zoned for commercial activity with FSI benefits applicable under the latest 
                  state guidelines.
                </p>
              </div>
            </div>

            {/* Documents */}
            <div>
              <h3 className="text-lg font-bold tracking-tighter mb-4">Available Documents</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['7/12 Extract (Verified)', 'Encumbrance Certificate', 'Zoning Plan Map'].map((doc, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-800 bg-white dark:bg-black hover:bg-gray-50 dark:hover:bg-[#111] transition-colors cursor-pointer">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium">{doc}</span>
                    </div>
                    <span className="text-xs text-gray-400 uppercase font-bold tracking-widest">View</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sticky Sidebar (Right) */}
          <div className="lg:col-span-1">
            <div className="sticky top-40 border border-gray-200 dark:border-gray-800 bg-white dark:bg-black p-8 premium-shadow">
              <div className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Asking Price</div>
              <div className="text-4xl font-bold tracking-tighter mb-6 flex items-center">
                <span>₹12.5 Cr</span>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-800 pt-6 mt-6">
                <h4 className="font-bold mb-4">Negotiate an Offer</h4>
                
                {offerStatus === "success" ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                    <CheckCircle2 className="w-8 h-8 text-green-500 mx-auto mb-3" />
                    <div className="font-bold text-green-700 dark:text-green-400 mb-1">Offer Submitted</div>
                    <div className="text-xs text-green-600 dark:text-green-500">The seller has been notified.</div>
                  </motion.div>
                ) : (
                  <form onSubmit={submitOffer} className="space-y-4">
                    <div>
                      <div className="relative">
                        <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input 
                          type="text" 
                          required
                          value={offerAmount}
                          onChange={(e) => setOfferAmount(e.target.value)}
                          placeholder="Your offer (e.g., 12,00,00,000)" 
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none font-mono text-sm"
                        />
                      </div>
                    </div>
                    <button 
                      type="submit" 
                      disabled={offerStatus === "submitting" || !offerAmount}
                      className="w-full px-4 py-4 bg-black text-white dark:bg-white dark:text-black font-medium hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
                    >
                      <span>{offerStatus === "submitting" ? "Processing..." : "Submit Formal Offer"}</span>
                    </button>
                    <p className="text-[10px] text-center text-gray-400 uppercase tracking-widest mt-4">
                      Requires KYC verification prior to binding.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
