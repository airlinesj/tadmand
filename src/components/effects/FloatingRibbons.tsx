'use client';

import { motion } from 'framer-motion';

export function FloatingRibbons() {
  const ribbons = Array.from({ length: 5 }).map((_, i) => ({
    id: i,
    duration: 8 + i * 2,
    delay: i * 0.5,
    size: 100 + i * 50,
  }));

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated mesh gradient background */}
      <div className="absolute inset-0 bg-mesh-gradient" />

      {/* Floating ribbon elements */}
      {ribbons.map((ribbon) => (
        <motion.div
          key={ribbon.id}
          className="absolute opacity-30"
          style={{
            width: ribbon.size,
            height: ribbon.size / 2,
            background: `radial-gradient(ellipse at center, rgba(255,209,220,0.4) 0%, transparent 70%)`,
            borderRadius: '50%',
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, 50, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: ribbon.duration,
            delay: ribbon.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          initial={{
            top: `${-50 + Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}

      {/* Additional decorative blobs */}
      <motion.div
        className="absolute w-96 h-96 opacity-20 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(183,110,121,0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          top: '10%',
          right: '-100px',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
      />

      <motion.div
        className="absolute w-80 h-80 opacity-15 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(255,228,233,0.3) 0%, transparent 70%)',
          borderRadius: '50%',
          bottom: '5%',
          left: '-80px',
        }}
        animate={{
          scale: [1, 0.9, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
      />
    </div>
  );
}
