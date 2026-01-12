import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function HeroTile() {
  return (
    <motion.div
      className="relative col-span-1 md:col-span-4 row-span-2 rounded-2xl overflow-hidden group"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Video Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-black">
        {/* Placeholder for video - replace with actual video element */}
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200')] bg-cover bg-center opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      {/* Glassmorphism Card */}
      <div className="relative h-full bg-white/5 backdrop-blur-lg border border-white/10 p-8 md:p-12 flex flex-col justify-end hover:border-neon-red/50 transition-all duration-300">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="font-header text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 text-white">
            EVOLVE YOUR DRIVE
          </h1>
          <p className="font-body text-lg md:text-xl text-white/70 mb-8 max-w-2xl">
            Premium automotive performance parts engineered for enthusiasts who demand excellence
          </p>

          {/* Neumorphic Button */}
          <motion.button
            className="group/btn relative inline-flex items-center gap-3 px-8 py-4 rounded-full font-header text-lg font-semibold"
            style={{
              background: 'linear-gradient(145deg, #1a1a1a, #0d0d0d)',
              boxShadow: '8px 8px 16px #050505, -8px -8px 16px #0f0f0f',
            }}
            whileHover={{
              boxShadow: '12px 12px 24px #050505, -12px -12px 24px #0f0f0f, 0 0 30px rgba(239, 68, 68, 0.3)',
            }}
            whileTap={{
              boxShadow: 'inset 4px 4px 8px #050505, inset -4px -4px 8px #0f0f0f',
            }}
          >
            <span className="text-neon-red">Enter Garage</span>
            <ArrowRight className="w-5 h-5 text-neon-red group-hover/btn:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>

      {/* Animated Border Glow */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-neon-red/50 pointer-events-none transition-colors duration-300" />
    </motion.div>
  );
}