'use client';

import { motion } from 'framer-motion';
import { RibbonIcon } from '@/components/ui/RibbonIcon';

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
    },
  }),
};

export function AboutMe() {
  const highlights = [
    'Creative Design',
    'Frontend Development',
    'User Experience',
    'Brand Strategy',
  ];

  return (
    <section className="relative w-full py-24 md:py-32 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section header with decorative ribbon */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blush-pink" />
            <RibbonIcon size={24} className="text-blush-pink" variant="scroll" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blush-pink" />
          </div>

          <h2 className="text-4xl md:text-5xl font-light mb-4">
            <span className="text-gradient">About Me</span>
          </h2>
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left column - Bio text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-slate-700">
              <motion.span
                custom={0}
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="block"
              >
                Hello! I'm Tadiwa, a creative professional blending aesthetic
                design with strategic thinking. My work celebrates the
                intersection of beauty and functionality.
              </motion.span>
            </p>

            <p className="text-lg leading-relaxed text-slate-700">
              <motion.span
                custom={1}
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="block"
              >
                With a passion for "clean girl" aesthetics and meticulous
                attention to detail, I create digital experiences that feel
                both premium and approachable. Every project reflects a
                commitment to excellence and thoughtful design principles.
              </motion.span>
            </p>

            <p className="text-lg leading-relaxed text-slate-700">
              <motion.span
                custom={2}
                variants={textVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="block"
              >
                Whether designing an interface, developing a web application,
                or strategizing a brand experience, I bring creativity,
                precision, and passion to every endeavor.
              </motion.span>
            </p>
          </motion.div>

          {/* Right column - Highlights cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="glass p-6 rounded-xl hover:glass-sm transition-all duration-300 group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 text-blush-pink group-hover:animate-bow-tie">
                    <RibbonIcon size={28} variant="bow" />
                  </div>
                  <h3 className="text-lg font-semibold text-rose-gold">
                    {highlight}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Decorative section divider */}
        <motion.div
          className="flex justify-center items-center gap-3 my-16 md:my-20"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="h-px flex-grow max-w-xs bg-gradient-to-r from-transparent to-blush-pink" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          >
            <RibbonIcon size={20} className="text-soft-pink" variant="scroll" />
          </motion.div>
          <div className="h-px flex-grow max-w-xs bg-gradient-to-l from-transparent to-blush-pink" />
        </motion.div>

        {/* Stats or quote section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-lg p-8 md:p-12 rounded-2xl text-center glow-rose"
        >
          <p className="text-xl md:text-2xl font-light leading-relaxed text-slate-700 mb-4">
            "Design is not what it looks like and feels like. Design is how it
            works&mdash;combined with the confidence that every pixel serves a
            purpose."
          </p>
          <p className="text-rose-gold font-medium">
            — Philosophy on Thoughtful Design
          </p>
        </motion.div>
      </div>
    </section>
  );
}
