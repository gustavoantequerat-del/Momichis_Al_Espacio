import React from 'react';
import { motion } from 'motion/react';

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Aurora-like background effects */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full opacity-20"
        animate={{
          background: [
            'linear-gradient(45deg, #00f5ff20 0%, #8a2be220 25%, #00bfff20 50%, #9370db20 75%, #00f5ff20 100%)',
            'linear-gradient(45deg, #8a2be220 0%, #00bfff20 25%, #9370db20 50%, #00f5ff20 75%, #8a2be220 100%)',
            'linear-gradient(45deg, #00bfff20 0%, #9370db20 25%, #00f5ff20 50%, #8a2be220 75%, #00bfff20 100%)',
          ]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating space debris/particles */}
      {Array.from({ length: 50 }).map((_, i) => (
        <motion.div
          key={`debris-${i}`}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 4 + 1,
            height: Math.random() * 4 + 1,
            backgroundColor: ['#00f5ff', '#8a2be2', '#00bfff', '#9370db', '#40e0d0'][Math.floor(Math.random() * 5)],
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.6 + 0.2,
          }}
          animate={{
            y: [0, -Math.random() * 100 - 50, 0],
            x: [0, Math.random() * 50 - 25, 0],
            rotate: [0, 360],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: Math.random() * 8 + 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Large floating orbs */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full blur-sm"
          style={{
            width: Math.random() * 60 + 30,
            height: Math.random() * 60 + 30,
            background: `radial-gradient(circle, ${['#00f5ff', '#8a2be2', '#00bfff', '#9370db'][Math.floor(Math.random() * 4)]}40, transparent)`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -Math.random() * 200 - 100, 0],
            x: [0, Math.random() * 100 - 50, 0],
            scale: [0.8, 1.2, 0.8],
            opacity: [0.1, 0.4, 0.1],
          }}
          transition={{
            duration: Math.random() * 12 + 8,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Energy streams */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={`stream-${i}`}
          className="absolute opacity-30"
          style={{
            width: '2px',
            height: Math.random() * 200 + 100,
            background: `linear-gradient(to bottom, transparent, ${['#00f5ff', '#8a2be2', '#40e0d0'][Math.floor(Math.random() * 3)]}, transparent)`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
          animate={{
            opacity: [0, 0.6, 0],
            scaleY: [0.5, 1, 0.5],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: Math.random() * 6 + 4,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Microgravity effect - slowly rotating elements */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={`micro-${i}`}
          className="absolute w-3 h-3 rounded-full border border-cyan-400/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            rotate: [0, 360],
            y: [0, -Math.random() * 50 - 20, 0],
            x: [0, Math.random() * 30 - 15, 0],
            scale: [0.5, 1, 0.5],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: Math.random() * 10 + 8,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: "linear",
          }}
        />
      ))}

      {/* Aurora curtains */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, #00f5ff10 20%, #8a2be210 40%, #00bfff10 60%, #9370db10 80%, transparent 100%)',
        }}
        animate={{
          x: [-100, window.innerWidth + 100],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatDelay: 5,
          ease: "linear",
        }}
      />

      {/* Distant stars twinkling */}
      {Array.from({ length: 100 }).map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute w-0.5 h-0.5 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [0.5, 1.5, 0.5],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}