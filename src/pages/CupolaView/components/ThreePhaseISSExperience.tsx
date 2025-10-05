import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { CupolaInteriorView } from './CupolaInteriorView';
import { EarthZoomTransition } from './EarthZoomTransition';
import { InteractiveCarousel } from './InteractiveCarousel';

type Phase = 'interior' | 'transition' | 'carousel';

export function ThreePhaseISSExperience() {
  const [currentPhase, setCurrentPhase] = useState<Phase>('interior');

  const goToTransition = () => {
    setCurrentPhase('transition');
  };

  const goToCarousel = () => {
    setCurrentPhase('carousel');
  };

  const resetToInterior = () => {
    setCurrentPhase('interior');
  };

  return (
    <div 
      className="relative bg-black overflow-hidden"
      style={{ width: '1024px', height: '535px' }}
    >
      {/* Phase indicator */}
      <motion.div
        className="absolute top-4 left-4 z-50 bg-black/70 backdrop-blur-md border border-gray-600/50 rounded-full px-4 py-2"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1 }}
      >
        <div className="flex items-center gap-2 text-sm font-rajdhani">
          <div className={`w-2 h-2 rounded-full ${
            currentPhase === 'interior' ? 'bg-cyan-400' : 
            currentPhase === 'transition' ? 'bg-blue-400' : 'bg-purple-400'
          }`} />
          <span className="text-gray-300">
            {currentPhase === 'interior' && 'Fase 1: Interior'}
            {currentPhase === 'transition' && 'Fase 2: Transición'}
            {currentPhase === 'carousel' && 'Fase 3: Galería'}
          </span>
        </div>
      </motion.div>

      {/* Reset button (only visible in carousel phase) */}
      <AnimatePresence>
        {currentPhase === 'carousel' && (
          <motion.button
            onClick={resetToInterior}
            className="absolute top-4 right-4 z-50 p-3 rounded-full bg-black/70 border border-gray-500/50 hover:bg-black/90 transition-all duration-300 backdrop-blur-sm group"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              className="w-5 h-5 border-2 border-cyan-400 rounded-full relative"
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Phase content */}
      <AnimatePresence mode="wait">
        {currentPhase === 'interior' && (
          <motion.div
            key="interior"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
          >
            <CupolaInteriorView onZoomOut={goToTransition} />
          </motion.div>
        )}

        {currentPhase === 'transition' && (
          <motion.div
            key="transition"
            className="absolute inset-0"
            initial={{ scale: 0.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
          >
            <EarthZoomTransition onComplete={goToCarousel} />
          </motion.div>
        )}

        {currentPhase === 'carousel' && (
          <motion.div
            key="carousel"
            className="absolute inset-0"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <InteractiveCarousel />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 flex gap-2">
        {['interior', 'transition', 'carousel'].map((phase, index) => (
          <motion.div
            key={phase}
            className={`w-8 h-1 rounded-full transition-all duration-500 ${
              currentPhase === phase 
                ? 'bg-cyan-400 scale-110' 
                : index < ['interior', 'transition', 'carousel'].indexOf(currentPhase)
                  ? 'bg-green-400/60'
                  : 'bg-gray-600/60'
            }`}
            whileHover={{ scale: 1.2 }}
          />
        ))}
      </div>

      {/* Global floating elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Cosmic dust particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={`cosmic-dust-${i}`}
            className="absolute w-0.5 h-0.5 bg-cyan-300/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -Math.random() * 100 - 50, 0],
              x: [0, Math.random() * 40 - 20, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: Math.random() * 8 + 6,
              repeat: Infinity,
              delay: Math.random() * 4,
            }}
          />
        ))}

        {/* Background energy streams */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            background: [
              'linear-gradient(45deg, transparent 0%, #00f5ff20 25%, transparent 50%, #8a2be220 75%, transparent 100%)',
              'linear-gradient(45deg, transparent 20%, #8a2be220 45%, transparent 70%, #00f5ff20 95%, transparent 100%)',
              'linear-gradient(45deg, transparent 10%, #00f5ff20 35%, transparent 60%, #8a2be220 85%, transparent 100%)',
            ]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Title overlay for initial phase */}
      <AnimatePresence>
        {currentPhase === 'interior' && (
          <motion.div
            className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-md border border-cyan-400/30 rounded-xl p-4 max-w-xs z-40"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 2, duration: 1 }}
          >
            <h4 className="text-cyan-300 font-orbitron font-medium mb-2">
              Desde la Cúpula – Explorando la Tierra
            </h4>
            <p className="text-gray-300 text-sm font-exo leading-relaxed">
              Una experiencia inmersiva en tres fases que te lleva desde el interior 
              de la Cúpula hasta una galería interactiva de fenómenos terrestres.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}