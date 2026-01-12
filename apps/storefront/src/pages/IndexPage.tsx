import { motion } from 'framer-motion';
import HeroTile from '@/components/bento/HeroTile';
import VehicleSelectorCard from '@/components/bento/VehicleSelectorCard';
import ProductHighlightCard from '@/components/bento/ProductHighlightCard';
import DealerFinderCard from '@/components/bento/DealerFinderCard';
import SocialProofCard from '@/components/bento/SocialProofCard';

export default function IndexPage() {
  return (
    <div className="min-h-screen bg-carbon">
      {/* Navigation Header */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 bg-carbon/80 backdrop-blur-xl border-b border-white/10"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            className="font-header text-2xl font-bold text-white"
            whileHover={{ scale: 1.05 }}
          >
            EVOLVE
          </motion.div>
          <div className="flex items-center gap-8">
            <a href="#" className="font-body text-sm text-white/70 hover:text-neon-red transition-colors">
              Shop
            </a>
            <a href="#" className="font-body text-sm text-white/70 hover:text-neon-red transition-colors">
              Garage
            </a>
            <a href="#" className="font-body text-sm text-white/70 hover:text-neon-red transition-colors">
              About
            </a>
            <motion.button
              className="px-6 py-2 rounded-full bg-neon-red hover:bg-neon-red/90 text-white font-header text-sm font-semibold transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Main Content - Bento Grid */}
      <main className="container mx-auto px-6 pt-32 pb-20">
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[minmax(250px,auto)]">
          {/* Hero Tile - Spans 4 cols, 2 rows */}
          <HeroTile />

          {/* Vehicle Selector - Spans 2 cols, 2 rows */}
          <VehicleSelectorCard />

          {/* Product Highlight - Spans 1 col, 2 rows */}
          <ProductHighlightCard />

          {/* Dealer Finder - Spans 1 col, 1 row */}
          <DealerFinderCard />

          {/* Social Proof - Spans 1 col, 1 row */}
          <SocialProofCard />
        </div>

        {/* Additional Featured Section */}
        <motion.div
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {['Performance', 'Quality', 'Support'].map((feature, index) => (
            <motion.div
              key={feature}
              className="p-8 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-neon-red/50 transition-all duration-300 group"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
            >
              <div className="w-12 h-12 rounded-full bg-neon-red/10 flex items-center justify-center mb-4">
                <span className="font-header text-2xl font-bold text-neon-red">
                  {index + 1}
                </span>
              </div>
              <h3 className="font-header text-xl font-bold text-white mb-2">
                {feature}
              </h3>
              <p className="font-body text-sm text-white/70">
                Premium components engineered for maximum performance and reliability
              </p>
            </motion.div>
          ))}
        </motion.div>
      </main>

      {/* Footer */}
      <motion.footer
        className="border-t border-white/10 bg-carbon/50 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <h3 className="font-header text-xl font-bold text-white mb-4">EVOLVE</h3>
              <p className="font-body text-sm text-white/70">
                Premium automotive performance parts for enthusiasts
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-header text-sm font-bold text-white mb-4">Products</h4>
              <ul className="space-y-2">
                {['Exhaust Systems', 'Suspension', 'Brakes', 'Intakes'].map((item) => (
                  <li key={item}>
                    <a href="#" className="font-body text-sm text-white/70 hover:text-neon-red transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-header text-sm font-bold text-white mb-4">Support</h4>
              <ul className="space-y-2">
                {['Installation', 'Warranty', 'Shipping', 'Returns'].map((item) => (
                  <li key={item}>
                    <a href="#" className="font-body text-sm text-white/70 hover:text-neon-red transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-header text-sm font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                {['About', 'Dealers', 'Careers', 'Contact'].map((item) => (
                  <li key={item}>
                    <a href="#" className="font-body text-sm text-white/70 hover:text-neon-red transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-white/10 text-center">
            <p className="font-body text-sm text-white/50">
              &copy; 2025 EVOLVE. All rights reserved.
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
