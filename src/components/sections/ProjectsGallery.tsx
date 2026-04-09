'use client';

import { motion } from 'framer-motion';
import { RibbonIcon } from '@/components/ui/RibbonIcon';
import { cn } from '@/lib/cn';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  placeholder: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Brand Identity Design',
    description: 'Comprehensive visual identity system including logo, color palette, and typography guidelines for luxury lifestyle brand.',
    tags: ['Design', 'Branding', 'Strategy'],
    placeholder: 'Design System',
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    description: 'Full-stack web application with seamless checkout experience and premium glassmorphic UI components.',
    tags: ['Development', 'React', 'Next.js'],
    placeholder: 'Web App',
  },
  {
    id: 3,
    title: 'Mobile Application',
    description: 'Cross-platform mobile app with stunning animations and intuitive navigation for iOS and Android.',
    tags: ['Mobile', 'UI/UX', 'Animation'],
    placeholder: 'Mobile',
  },
  {
    id: 4,
    title: 'Marketing Campaign',
    description: 'Conceptualized and executed viral social media campaign with 2M+ impressions and 45% engagement rate.',
    tags: ['Marketing', 'Creative', 'Social'],
    placeholder: 'Campaign',
  },
  {
    id: 5,
    title: 'Website Redesign',
    description: 'Modern rebrand of enterprise website with improved performance, accessibility, and conversion optimization.',
    tags: ['Design', 'Development', 'UX'],
    placeholder: 'Website',
  },
  {
    id: 6,
    title: 'Product Development',
    description: 'Led design and development of SaaS product from concept to launch, achieving 10K+ active users.',
    tags: ['SaaS', 'Product', 'Leadership'],
    placeholder: 'Product',
  },
];

export function ProjectsGallery() {
  return (
    <section className="relative w-full py-24 md:py-32 px-4 md:px-8">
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
            <RibbonIcon size={24} className="text-blush-pink" variant="scroll" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-blush-pink" />
          </div>

          <h2 className="text-4xl md:text-5xl font-light mb-4">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-rose-gold/70 max-w-2xl mx-auto">
            A curated selection of work spanning design, development, and strategic brand experiences.
          </p>
        </motion.div>

        {/* Projects Masonry Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -12, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="glass rounded-2xl overflow-hidden h-full flex flex-col glow-pink hover:glow-rose transition-all duration-300">
                {/* Project Image Placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-soft-pink via-cream-white to-blush-pink/30 overflow-hidden flex-shrink-0">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-rose-gold/40 text-sm font-light">
                      {project.placeholder}
                    </p>
                  </div>

                  {/* Decorative ribbon icon in corner */}
                  <motion.div
                    className="absolute top-3 right-3 text-blush-pink/60 group-hover:text-blush-pink transition-colors"
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <RibbonIcon size={24} variant="bow" />
                  </motion.div>

                  {/* Overlay on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-rose-gold/20 to-transparent opacity-0 group-hover:opacity-100"
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Project Info */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-semibold text-rose-gold mb-2 group-hover:text-gradient transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block glass-sm px-3 py-1 text-xs text-rose-gold rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Action */}
                <motion.div
                  className="px-6 pb-6 pt-4 border-t border-blush-pink/20"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <button className="w-full text-sm font-semibold text-rose-gold hover:text-gradient transition-colors flex items-center justify-center gap-2">
                    View Details
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16 md:mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-rose-gold/70 mb-6">
            Interested in collaborating on your next project?
          </p>
          <motion.button
            className={cn(
              'px-8 py-3 text-white font-semibold rounded-lg',
              'bg-gradient-to-r from-rose-gold to-blush-pink',
              'hover:shadow-lg hover:shadow-blush-pink/50',
              'transition-all duration-300'
            )}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start a Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
