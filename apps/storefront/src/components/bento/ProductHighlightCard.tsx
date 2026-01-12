import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function ProductHighlightCard() {
  return (
    <motion.div
      className="relative col-span-1 row-span-2 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 overflow-hidden group"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Product Image */}
      <div className="relative h-[60%] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=800&fit=crop"
          alt="Performance Exhaust System"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/50 to-transparent" />

        {/* Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-neon-red/90 backdrop-blur-sm">
          <span className="font-header text-xs font-bold text-white">NEW</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative h-[40%] p-6 flex flex-col justify-between hover:border-neon-red/50 transition-all duration-300">
        <div>
          <h3 className="font-header text-xl font-bold text-white mb-2">
            Titanium Exhaust
          </h3>
          <p className="font-body text-sm text-white/70 line-clamp-3">
            Premium titanium construction for maximum performance and weight reduction
          </p>
        </div>

        {/* View Details Button */}
        <motion.button
          className="flex items-center gap-2 text-neon-red font-header font-semibold group/btn"
          whileHover={{ x: 5 }}
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* Glow Effect on Hover */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-neon-red/50 pointer-events-none transition-all duration-300" />
    </motion.div>
  );
}