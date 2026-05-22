"use client";

import { motion } from "framer-motion";
import { Search, MapPin, Maximize, ShieldCheck, Filter } from "lucide-react";
import Link from "next/link";

const DUMMY_PARCELS = [
  { id: "P-1042", title: "Prime Commercial Plot", location: "Kharadi, Pune", area: "2.5 Acres", price: "₹12.5 Cr", verified: true, status: "LIVE" },
  { id: "P-0891", title: "Agricultural Land Bank", location: "Saswad, Pune", area: "12 Acres", price: "₹3.2 Cr", verified: true, status: "OFFER_RECEIVED" },
  { id: "P-1120", title: "Industrial Zone Parcel", location: "Chakan, Pune", area: "5 Acres", price: "₹8.0 Cr", verified: false, status: "UNDER_REVIEW" },
  { id: "P-1145", title: "Highway Facing Land", location: "Shirwal, Pune", area: "1.5 Acres", price: "₹4.5 Cr", verified: true, status: "LIVE" },
  { id: "P-1202", title: "Future Development Plot", location: "Hinjewadi, Pune", area: "10 Acres", price: "₹25.0 Cr", verified: true, status: "LIVE" },
  { id: "P-1288", title: "Lakeview Farm Land", location: "Mulshi, Pune", area: "3 Acres", price: "₹1.8 Cr", verified: false, status: "UNDER_REVIEW" }
];

export default function LandBank() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a]">
      {/* Search Header */}
      <div className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-lg flex-shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search locations, IDs, or features..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-[#111] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white rounded-none text-sm"
            />
          </div>
          <div className="flex space-x-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            {['All Status', 'Verified Only', 'Commercial', 'Agricultural', 'Industrial'].map((filter) => (
              <button key={filter} className="px-4 py-2 border border-gray-200 dark:border-gray-800 text-sm font-medium whitespace-nowrap hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-8">
          <div>
            <h3 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4 flex items-center"><Filter className="w-3 h-3 mr-2"/> Filters</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold mb-2 block">Price Range</label>
                <div className="flex items-center space-x-2">
                  <input type="text" placeholder="Min" className="w-1/2 px-3 py-2 text-sm bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-none focus:outline-none" />
                  <span className="text-gray-400">-</span>
                  <input type="text" placeholder="Max" className="w-1/2 px-3 py-2 text-sm bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-none focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="text-sm font-bold mb-2 block">Area (Acres)</label>
                <div className="flex items-center space-x-2">
                  <input type="text" placeholder="Min" className="w-1/2 px-3 py-2 text-sm bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-none focus:outline-none" />
                  <span className="text-gray-400">-</span>
                  <input type="text" placeholder="Max" className="w-1/2 px-3 py-2 text-sm bg-white dark:bg-black border border-gray-200 dark:border-gray-800 rounded-none focus:outline-none" />
                </div>
              </div>
              <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 border-gray-300 rounded-none text-black focus:ring-black" />
                  <span className="text-sm">Verified Title Only</span>
                </label>
              </div>
              <div>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 border-gray-300 rounded-none text-black focus:ring-black" />
                  <span className="text-sm">Clear Encumbrance</span>
                </label>
              </div>
            </div>
            <button className="w-full mt-6 px-4 py-2 bg-black text-white dark:bg-white dark:text-black text-sm font-bold transition-colors">Apply Filters</button>
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-bold tracking-tighter">Available Parcels</h2>
            <span className="text-sm text-gray-500">{DUMMY_PARCELS.length} Results</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {DUMMY_PARCELS.map((parcel, idx) => (
              <Link href={`/land-bank/${parcel.id}`} key={parcel.id}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  className="group border border-gray-200 dark:border-gray-800 bg-white dark:bg-black overflow-hidden hover:premium-shadow transition-shadow h-full flex flex-col"
                >
                  <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-900 relative">
                    <div className="absolute inset-0 flex items-center justify-center text-gray-300 dark:text-gray-800">
                      <MapPin className="w-8 h-8" />
                    </div>
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {parcel.verified && (
                        <div className="bg-black text-white dark:bg-white dark:text-black text-[10px] uppercase tracking-widest font-bold px-2 py-1 flex items-center space-x-1 w-max">
                          <ShieldCheck className="w-3 h-3" />
                          <span>Verified</span>
                        </div>
                      )}
                      {parcel.status === "OFFER_RECEIVED" && (
                        <div className="bg-gray-200 text-black dark:bg-gray-800 dark:text-white text-[10px] uppercase tracking-widest font-bold px-2 py-1 w-max">
                          Offer Pending
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">{parcel.id}</div>
                      <h3 className="text-lg font-bold tracking-tight mb-4 group-hover:underline underline-offset-4">{parcel.title}</h3>
                      
                      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
                        <div className="flex items-center space-x-3">
                          <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                          <span className="truncate">{parcel.location}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Maximize className="w-4 h-4 text-gray-400 shrink-0" />
                          <span>{parcel.area}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 dark:border-gray-900 flex justify-between items-center">
                      <div className="font-bold text-xl tracking-tighter">{parcel.price}</div>
                      <div className="text-xs font-bold uppercase tracking-widest text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors">Details</div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
