"use client";

import { motion } from "framer-motion";
import { ShieldCheck, MapPin, Maximize, IndianRupee } from "lucide-react";

const DUMMY_PARCELS = [
  {
    id: "P-1042",
    title: "Prime Commercial Plot",
    location: "Kharadi, Pune, Maharashtra",
    area: "2.5 Acres",
    price: "₹12.5 Cr",
    verified: true,
    status: "LIVE"
  },
  {
    id: "P-0891",
    title: "Agricultural Land Bank",
    location: "Saswad, Pune, Maharashtra",
    area: "12 Acres",
    price: "₹3.2 Cr",
    verified: true,
    status: "OFFER_RECEIVED"
  },
  {
    id: "P-1120",
    title: "Industrial Zone Parcel",
    location: "Chakan, Pune, Maharashtra",
    area: "5 Acres",
    price: "₹8.0 Cr",
    verified: false,
    status: "UNDER_REVIEW"
  }
];

export default function FeaturedParcels() {
  return (
    <section className="py-24 border-t border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tighter mb-2">Featured Parcels</h2>
            <p className="text-gray-500">Premium verified land opportunities.</p>
          </div>
          <a href="/land-bank" className="text-sm font-medium hover:text-gray-500 underline underline-offset-4">View All</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DUMMY_PARCELS.map((parcel, idx) => (
            <motion.div 
              key={parcel.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="group border border-gray-200 dark:border-gray-800 bg-white dark:bg-black overflow-hidden hover:premium-shadow transition-shadow cursor-pointer"
            >
              <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-900 relative">
                {/* Placeholder for Map/Image */}
                <div className="absolute inset-0 flex items-center justify-center text-gray-300 dark:text-gray-800">
                  <MapPin className="w-8 h-8" />
                </div>
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex space-x-2">
                  {parcel.verified && (
                    <div className="bg-black text-white dark:bg-white dark:text-black text-[10px] uppercase tracking-widest font-bold px-2 py-1 flex items-center space-x-1">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Verified</span>
                    </div>
                  )}
                  {parcel.status === "OFFER_RECEIVED" && (
                    <div className="bg-gray-200 text-black dark:bg-gray-800 dark:text-white text-[10px] uppercase tracking-widest font-bold px-2 py-1">
                      Offer Pending
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6">
                <div className="text-xs text-gray-500 mb-2">{parcel.id}</div>
                <h3 className="text-lg font-bold tracking-tight mb-4 group-hover:underline underline-offset-4">{parcel.title}</h3>
                
                <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400 mb-6">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>{parcel.location}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Maximize className="w-4 h-4 text-gray-400" />
                    <span>{parcel.area}</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 dark:border-gray-900 flex justify-between items-center">
                  <div className="font-bold text-xl tracking-tighter">{parcel.price}</div>
                  <div className="text-sm font-medium">View Details &rarr;</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
