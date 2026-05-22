import Hero from "@/components/Hero";
import FeaturedParcels from "@/components/FeaturedParcels";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedParcels />
      
      {/* Information / Process Section */}
      <section className="py-32 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold tracking-tighter mb-6">Transact with <br/> Absolute Certainty.</h2>
            <p className="text-lg text-gray-500 mb-8">
              Every parcel on TERRA undergoes rigorous multi-layer verification. We cross-reference listing data directly with state government APIs and registry records.
            </p>
            <ul className="space-y-6">
              {[
                { title: "API Title Verification", desc: "Automated cross-checking against 7/12 extracts and property cards." },
                { title: "Encumbrance Checks", desc: "Detection of active loans, disputes, or legal stays on the parcel." },
                { title: "Secure Transactions", desc: "Bank-grade escrow and structured best-offer negotiation timelines." },
              ].map((feature, i) => (
                <li key={i} className="flex space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center border border-gray-200 dark:border-gray-800 rounded-full font-bold text-sm">
                    {i + 1}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-500">{feature.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-square bg-gray-100 dark:bg-[#111] border border-gray-200 dark:border-gray-800 relative p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="h-4 w-1/3 bg-gray-200 dark:bg-gray-800 rounded-none animate-pulse"></div>
              <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-800 rounded-none animate-pulse"></div>
              <div className="h-4 w-1/4 bg-gray-200 dark:bg-gray-800 rounded-none animate-pulse"></div>
            </div>
            
            <div className="border border-gray-200 dark:border-gray-800 bg-white dark:bg-black p-6 premium-shadow">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="text-sm font-bold tracking-widest uppercase">Verified Match</div>
              </div>
              <div className="text-xs text-gray-500 font-mono mb-2">RECORD: 7/12 EXTRACT #49281</div>
              <div className="text-xs text-gray-500 font-mono mb-2">OWNER: MATCH CONFIRMED</div>
              <div className="text-xs text-gray-500 font-mono">AREA: EXACT MATCH (2.5 ACRES)</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
