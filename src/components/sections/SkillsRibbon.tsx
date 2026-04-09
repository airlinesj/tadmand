'use client';

import { motion } from 'framer-motion';
import { RibbonIcon } from '@/components/ui/RibbonIcon';

const skills = [
  'UI/UX Design',
  'Web Development',
  'Brand Strategy',
  'Animation',
  'Frontend Development',
  'Interaction Design',
  'Content Strategy',
  'Mobile Design',
  'Figma',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Framer Motion',
  'Product Design',
  'Visual Design',
];

export function SkillsRibbon() {
  // Duplicate skills for seamless loop
  const allSkills = [...skills, ...skills];

  return (
    <section className="relative w-full py-24 md:py-32 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-blush-pink" />
            <RibbonIcon size={24} className="text-blush-pink" variant="bow" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blush-pink" />
          </div>

          <h2 className="text-4xl md:text-5xl font-light mb-4">
            <span className="text-gradient">Core Skills & Expertise</span>
          </h2>
          <p className="text-rose-gold/70 max-w-2xl mx-auto">
            A diverse toolkit spanning creative design, technical development, and strategic thinking.
          </p>
        </motion.div>

        {/* Marquee Ribbon */}
        <div className="relative w-full overflow-hidden">
          {/* Left fade gradient */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />

          {/* Right fade gradient */}
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Scrolling ribbon */}
          <motion.div
            className="flex gap-4 py-6"
            animate={{ x: [-1000, 0] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            {allSkills.map((skill, index) => (
              <motion.div
                key={`${skill}-${index}`}
                className="glass-lg px-6 py-3 rounded-full flex-shrink-0 whitespace-nowrap"
                whileHover={{
                  scale: 1.1,
                  boxShadow:
                    '0 0 30px rgba(255, 209, 220, 0.4), 0 0 60px rgba(183, 110, 121, 0.2)',
                }}
              >
                <span className="text-rose-gold font-semibold text-sm md:text-base">
                  {skill}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Skill Categories Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="glass p-8 rounded-2xl glow-pink">
            <div className="flex items-center gap-3 mb-4">
              <RibbonIcon size={32} className="text-blush-pink" variant="bow" />
              <h3 className="text-xl font-semibold text-rose-gold">Design</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              UI/UX design, brand identity, visual design, interaction design, and creative direction for premium digital experiences.
            </p>
          </div>

          <div className="glass p-8 rounded-2xl glow-rose">
            <div className="flex items-center gap-3 mb-4">
              <RibbonIcon size={32} className="text-rose-gold" variant="scroll" />
              <h3 className="text-xl font-semibold text-rose-gold">Development</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Frontend development with React, Next.js, TypeScript, and modern web technologies for high-performance applications.
            </p>
          </div>

          <div className="glass p-8 rounded-2xl glow-pink">
            <div className="flex items-center gap-3 mb-4">
              <RibbonIcon size={32} className="text-blush-pink" variant="simple" />
              <h3 className="text-xl font-semibold text-rose-gold">Strategy</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Brand strategy, user research, product thinking, and business-aligned design solutions for sustainable growth.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
