'use client';

import { motion } from 'framer-motion';

// Fixed values: Math.random() here would differ between server and client and break hydration.
const colors = ['bg-blue-300', 'bg-purple-300', 'bg-indigo-300', 'bg-sky-300'];
const particles = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 7) % 100,
  size: (i % 4) + 2,
  delay: i % 5,
  duration: 10 + ((i * 7) % 12),
  color: colors[i % colors.length],
}));

export default function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full ${p.color} opacity-15`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            opacity: [0.05, 0.2, 0.05],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
