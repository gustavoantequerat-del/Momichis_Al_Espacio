import React from 'react';
import { motion } from 'motion/react';
import { MousePointer2, Eye, Orbit } from 'lucide-react';
import { CupolaFrame } from './CupolaFrame';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CupolaInteriorViewProps {
  onZoomOut: () => void;
}

export function CupolaInteriorView({ onZoomOut }: CupolaInteriorViewProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Space background with stars */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-900 to-black">
        {/* Distant stars */}
        {Array.from({ length: 200 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.8 + 0.2,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Earth view through cupola windows */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 0.9, opacity: 0.8 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
      >
        <ImageWithFallback
          src="../public/assets/portada.webp"
          alt="Vista de la Tierra desde la ISS"
          className="w-full h-full object-cover"
        />
        
        {/* Atmospheric glow effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-transparent to-black/30" />
        
        {/* Subtle movement effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/5 to-transparent"
          animate={{
            x: [-100, window.innerWidth + 100],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </motion.div>

      {/* Cupola frame overlay */}
      <div className="absolute inset-0">
        <CupolaFrame>
          <div className="w-full h-full" />
        </CupolaFrame>
        
        {/* Interior lighting effects */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Top lighting */}
          <div className="absolute top-0 left-1/4 right-1/4 h-16 bg-gradient-to-b from-blue-200/20 to-transparent" />
          
          {/* Side panel lighting */}
          <div className="absolute left-0 top-1/4 bottom-1/4 w-12 bg-gradient-to-r from-gray-300/15 to-transparent" />
          <div className="absolute right-0 top-1/4 bottom-1/4 w-12 bg-gradient-to-l from-gray-300/15 to-transparent" />
          
          {/* Control panel indicators */}
          <div className="absolute bottom-8 left-8 flex gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
            <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          </div>
        </div>
      </div>

      {/* Central interactive zone */}
      <motion.button
        onClick={onZoomOut}
        className="absolute inset-0 bg-transparent cursor-pointer group focus:outline-none"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Central activation indicator */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 4, duration: 1.5 }}
        >
          {/* Pulsing activation ring */}
          <motion.div
            className="relative w-24 h-24 rounded-full border-2 border-cyan-400/60 bg-cyan-400/10 backdrop-blur-sm flex items-center justify-center"
            animate={{ 
              scale: [1, 1.15, 1],
              borderColor: ['#22d3ee60', '#06b6d4', '#22d3ee60'],
            }}
            transition={{ 
              duration: 2.5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Eye className="w-8 h-8 text-cyan-300" />
            
            {/* Expanding rings */}
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                className="absolute inset-0 rounded-full border border-cyan-400/40"
                animate={{ 
                  scale: [1, 2.5, 4],
                  opacity: [0.6, 0.3, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: ring * 0.6,
                  ease: "easeOut"
                }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Interaction hint */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-20 bg-black/80 backdrop-blur-md border border-cyan-400/30 rounded-xl px-6 py-3 pointer-events-none"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 5, duration: 1 }}
        >
          <div className="flex items-center gap-3 text-sm text-cyan-300">
            <MousePointer2 className="w-4 h-4" />
            <span className="font-rajdhani">Haz clic para salir de la Cúpula</span>
          </div>
        </motion.div>
      </motion.button>

      {/* Introductory floating text */}
      <motion.div
        className="absolute top-12 left-12 right-12 text-center pointer-events-none"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 2 }}
      >
      <motion.h1
  className="text-2xl md:text-3xl font-orbitron font-semibold mb-3 text-center leading-tight bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] tracking-wide"
  animate={{
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
  }}
  transition={{
    duration: 6,
    repeat: Infinity,
    ease: 'easeInOut',
  }}
>
  <span className="block text-3xl md:text-4xl">La Cúpula</span>
  <span className="block text-lg md:text-xl text-cyan-200">La mirada humana desde la órbita</span>
</motion.h1>

<motion.p
  className="text-sm md:text-base font-rajdhani text-gray-200 leading-relaxed max-w-1xl mx-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] tracking-wide"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 3, duration: 1.5 }}
>
  Desde este observatorio único, los astronautas contemplan la Tierra girando bajo ellos.  
</motion.p>



      </motion.div>

      {/* ISS status info */}
      <motion.div
        className="absolute bottom-12 right-12 bg-black/70 backdrop-blur-md border border-gray-500/50 rounded-xl p-4 max-w-xs"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3.5, duration: 1 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <Orbit className="w-5 h-5 text-blue-400" />
          <h3 className="font-rajdhani font-medium text-blue-300">Estado Orbital</h3>
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Altitud:</span>
            <span className="text-green-400 font-rajdhani">408 km</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Velocidad:</span>
            <span className="text-green-400 font-rajdhani">27.6 km/s</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Tripulación:</span>
            <span className="text-green-400 font-rajdhani">7 personas</span>
          </div>
        </div>
      </motion.div>

      {/* Floating particles inside cupola */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`interior-particle-${i}`}
          className="absolute w-1.5 h-1.5 bg-cyan-300/40 rounded-full pointer-events-none"
          style={{
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
          }}
          animate={{
            y: [0, -40, 0],
            x: [0, Math.random() * 30 - 15, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 6 + 5,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}
    </div>
  );
}