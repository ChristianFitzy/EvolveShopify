import { motion } from 'framer-motion';
import { Star, Users } from 'lucide-react';

export default function SocialProofCard() {
  return (
    <motion.div
      className="relative col-span-1 row-span-1 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-6 group"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Icon */}
      <div className="inline-flex items-center justify-center p-3 rounded-full bg-neon-red/10 mb-4">
        <Users className="w-6 h-6 text-neon-red" />
      </div>

      {/* Star Rating */}
      <div className="flex gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Star className="w-5 h-5 fill-neon-red text-neon-red" />
          </motion.div>
        ))}
      </div>

      {/* Text */}
      <h4 className="font-header text-2xl font-bold text-white mb-2">
        10,000+
      </h4>
      <p className="font-body text-sm text-white/70">
        Trusted by enthusiasts worldwide
      </p>

      {/* Additional Stats */}
      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="flex items-center justify-between text-xs font-body">
          <span className="text-white/50">Satisfaction</span>
          <span className="text-neon-red font-semibold">99.2%</span>
        </div>
      </div>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-neon-red/50 pointer-events-none transition-all duration-300" />
    </motion.div>
  );
}