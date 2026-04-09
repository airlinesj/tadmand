'use client';

import { motion } from 'framer-motion';
import { RibbonIcon } from '@/components/ui/RibbonIcon';
import { useState } from 'react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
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

export function ContactPortal() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend service
    console.log('Form submitted:', formData);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <section className="relative w-full py-24 md:py-32 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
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
            <span className="text-gradient">Let's Connect</span>
          </h2>
          <p className="text-rose-gold/70 max-w-xl mx-auto">
            Have a project in mind or just want to chat? I'd love to hear from you.
            Drop a message below and I'll get back to you as soon as possible.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          className="glass-lg p-8 md:p-12 rounded-3xl glow-rose"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <motion.div variants={itemVariants}>
              <label className="block text-rose-gold font-semibold mb-2">
                Your Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/20 border border-blush-pink/30 rounded-xl text-slate-900 placeholder-rose-gold/50 focus:outline-none focus:ring-2 focus:ring-blush-pink focus:border-transparent transition-all duration-300"
                placeholder="Tadiwa Mandaza"
              />
            </motion.div>

            {/* Email Field */}
            <motion.div variants={itemVariants}>
              <label className="block text-rose-gold font-semibold mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-white/20 border border-blush-pink/30 rounded-xl text-slate-900 placeholder-rose-gold/50 focus:outline-none focus:ring-2 focus:ring-blush-pink focus:border-transparent transition-all duration-300"
                placeholder="hello@example.com"
              />
            </motion.div>

            {/* Message Field */}
            <motion.div variants={itemVariants}>
              <label className="block text-rose-gold font-semibold mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 bg-white/20 border border-blush-pink/30 rounded-xl text-slate-900 placeholder-rose-gold/50 focus:outline-none focus:ring-2 focus:ring-blush-pink focus:border-transparent transition-all duration-300 resize-none"
                placeholder="Tell me about your project or just say hi!"
              />
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants} className="pt-4">
              <motion.button
                type="submit"
                disabled={isSubmitted}
                className="w-full py-3 px-6 text-white font-semibold rounded-lg bg-gradient-to-r from-rose-gold to-blush-pink relative overflow-hidden group transition-all duration-300 disabled:opacity-70"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Bow animation on button */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
                  }}
                  animate={{ scale: [1, 1.5, 1], opacity: [0, 0.3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />

                <span className="relative flex items-center justify-center gap-2">
                  {isSubmitted ? (
                    <>
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Message Sent!
                    </>
                  ) : (
                    <>
                      Send Message
                      <RibbonIcon
                        size={18}
                        className="group-hover:animate-bow-tie"
                        variant="bow"
                      />
                    </>
                  )}
                </span>
              </motion.button>
            </motion.div>
          </form>

          {/* Additional contact info */}
          <motion.div
            className="mt-12 pt-8 border-t border-blush-pink/20 grid grid-cols-1 md:grid-cols-2 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemVariants}>
              <p className="text-rose-gold font-semibold mb-1">Email</p>
              <a
                href="mailto:hello@tadiwamandaza.com"
                className="text-slate-600 hover:text-blush-pink transition-colors"
              >
                hello@tadiwamandaza.com
              </a>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-rose-gold font-semibold mb-1">Location</p>
              <p className="text-slate-600">Available for remote collaboration worldwide</p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-rose-gold font-semibold mb-1">Response Time</p>
              <p className="text-slate-600">Typically within 24-48 hours</p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <p className="text-rose-gold font-semibold mb-1">Social Links</p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-slate-600 hover:text-blush-pink transition-colors"
                >
                  Twitter
                </a>
                <a
                  href="#"
                  className="text-slate-600 hover:text-blush-pink transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-rose-gold/60 text-sm">
            Or connect with me on social media for daily design inspiration
          </p>
        </motion.div>
      </div>
    </section>
  );
}
