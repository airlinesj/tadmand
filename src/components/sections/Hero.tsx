'use client';

import { motion } from 'framer-motion';
import { RibbonIcon } from '@/components/ui/RibbonIcon';
import { cn } from '@/lib/cn';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export function Hero() {
  return (
    <section
      className={cn(
        'relative min-h-screen w-full flex items-center justify-center overflow-hidden',
        'bg-gradient-to-b from-cream-white/50 to-white'
      )}
    >
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center w-full px-4 md:px-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Decorative top ribbon */}
        <motion.div
          className="mb-8 md:mb-12"
          variants={itemVariants}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <RibbonIcon
            size={48}
            className="text-blush-pink"
            variant="bow"
          />
        </motion.div>

        {/* Glassomorphic portrait frame */}
        <motion.div
          className="relative mb-8 md:mb-12"
          variants={itemVariants}
        >
          {/* Animated outer bow-tie border */}
          <motion.div
            className="absolute inset-0 glass-lg rounded-3xl"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              background:
                'conic-gradient(from 0deg, rgba(255, 209, 220, 0.4), rgba(183, 110, 121, 0.3), rgba(255, 209, 220, 0.4))',
              padding: '3px',
            }}
          />

          {/* Portrait frame container */}
          <div className="relative glass rounded-3xl p-2 md:p-4 w-64 h-80 md:w-80 md:h-96 flex items-center justify-center overflow-hidden glow-pink">
            {/* Placeholder for portrait */}
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-soft-pink via-cream-white to-blush-pink/30 flex items-center justify-center relative overflow-hidden">
              {/* Decorative bow elements */}
              <motion.div
                className="absolute top-4 left-4 text-blush-pink"
                animate={{ rotate: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <RibbonIcon size={32} variant="bow" />
              </motion.div>

              <motion.div
                className="absolute bottom-4 right-4 text-rose-gold"
                animate={{ rotate: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.2 }}
              >
                <RibbonIcon size={28} variant="bow" />
              </motion.div>

              {/* Placeholder text */}
              <div className="text-center z-10">
                <p className="text-rose-gold text-sm md:text-base font-light">
                  [Portrait]
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Name with fade-in animation */}
        <motion.h1
          className="text-4xl md:text-6xl lg:text-7xl font-light text-center mb-4"
          variants={itemVariants}
        >
          <span className="block text-gradient font-semibold">
            Tadiwa Mandaza
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          className="text-center text-rose-gold text-lg md:text-xl max-w-2xl mb-8 font-light"
          variants={itemVariants}
        >
          Premium Creative Portfolio & Professional Showcase
        </motion.p>

        {/* Decorative ribbon divider */}
        <motion.div
          className="flex gap-3 items-center justify-center mb-8"
          variants={itemVariants}
        >
          <div className="h-px w-8 bg-gradient-to-r from-transparent to-blush-pink" />
          <RibbonIcon size={20} className="text-blush-pink" variant="scroll" />
          <div className="h-px w-8 bg-gradient-to-l from-transparent to-blush-pink" />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          variants={itemVariants}
        >
          <motion.button
            className={cn(
              'px-8 py-3 text-white font-semibold rounded-lg',
              'bg-gradient-to-r from-rose-gold to-blush-pink',
              'hover:shadow-lg hover:shadow-blush-pink/50',
              'transition-all duration-300',
              'active:scale-95'
            )}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Work
          </motion.button>

          <motion.button
            className="glass px-8 py-3 text-rose-gold font-semibold rounded-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get In Touch
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center gap-2">
            <p className="text-xs text-rose-gold/60 uppercase tracking-widest">
              Scroll to explore
            </p>
            <svg
              className="w-5 h-5 text-blush-pink"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </motion.div>
      </motion.div>

      {/* Background decorative bows */}
      <motion.div
        className="absolute top-20 left-10 text-blush-pink/10 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        <RibbonIcon size={120} variant="bow" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-10 text-rose-gold/5 pointer-events-none"
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
      >
        <RibbonIcon size={140} variant="bow" />
      </motion.div>
    </section>
  );
}
