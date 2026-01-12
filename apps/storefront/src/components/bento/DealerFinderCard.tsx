import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

export default function DealerFinderCard() {
  return (
    <motion.div
      className="relative col-span-1 row-span-1 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 overflow-hidden group cursor-pointer"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Mini Map Background */}
      <div className="absolute inset-0">
        <img
          src="https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/-73.9876,40.7661,10,0/600x400@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4M29iazA2Z2gycXA4N2pmbDZmangifQ.-g_vE53SD2WrJ6tFX7QHmA"
          alt="Dealer Map"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon/90 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full p-6 flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-red/20 backdrop-blur-sm mb-3">
            <MapPin className="w-4 h-4 text-neon-red" />
            <span className="font-body text-xs font-semibold text-white">Find Dealer</span>
          </div>
          <h4 className="font-header text-lg font-bold text-white">
            Authorized Dealers
          </h4>
          <p className="font-body text-sm text-white/70 mt-1">
            150+ locations nationwide
          </p>
        </div>

        {/* Locate Button */}
        <motion.div
          className="flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-white/10 hover:bg-neon-red/20 transition-colors"
          whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.2)' }}
        >
          <MapPin className="w-4 h-4 text-neon-red" />
          <span className="font-header text-sm font-semibold text-white">Locate</span>
        </motion.div>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-neon-red/50 pointer-events-none transition-all duration-300" />
    </motion.div>
  );
}