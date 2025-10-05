import React, { useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Satellite, Sun, ArrowRight, Info } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EarthZoomTransitionProps {
  onComplete: () => void;
}

export function EarthZoomTransition({ onComplete }: EarthZoomTransitionProps) {
  // Pasar automáticamente a la siguiente fase tras ~11 segundos
  useEffect(() => {
    const timer = setTimeout(onComplete, 6000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      <AnimatePresence>
        {/* --- Fase 1: Cúpula --- */}
        <motion.img
          key="cupola"
          src="/assets/cupola1.png"
          alt="Vista interior de la cúpula de observación"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1, opacity: 1 }}
          animate={{ scale: 1.1, opacity: 1 }}
          exit={{ scale: 2, opacity: 0 }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />

        {/* --- Fase 2: Tierra --- */}
        <motion.img
          key="earth"
          src="/assets/tierra1.png"
          alt="Vista de la Tierra desde la ISS"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ scale: 1, opacity: 0 }}
          animate={{ scale: 1.1, opacity: 1 }}
          transition={{ duration: 4, delay: 4.5 }}
        />
        
      </AnimatePresence>

      {/* --- Texto inspiracional (más arriba, con sombra real) --- */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 2 }}
      >
        {/* Contenedor ajustado más arriba */}
        <div className="flex flex-col items-center -translate-y-24">
          {/* Capa doble: sombra y texto principal */}
          <div className="relative inline-block mb-4">
            {/* Capa trasera — sombra suave */}
            <motion.h2
              className="absolute inset-0 text-5xl font-orbitron font-bold text-black"
              style={{
                opacity: 0.35,
                filter: 'blur(6px)',
              }}
            >
              Así ve la NASA nuestro planeta
            </motion.h2>

            {/* Capa frontal — texto degradado */}
            <motion.h2
              className="relative text-4xl font-orbitron font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent"
              style={{
                opacity: 0.98,
              }}
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              Así ve la NASA nuestro planeta
            </motion.h2>
          </div>

          {/* Subtítulo debajo */}
          <motion.p
            className="text-lg font-exo text-gray-200 leading-relaxed mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1.5 }}
          >
            desde la Estación Espacial Internacional
          </motion.p>
        </div>
      </motion.div>

      {/* --- Datos ISS (centrados abajo) --- */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 3, delay: 3 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center text-white p-6 bg-black/40 rounded-2xl border border-white/20 backdrop-blur-md z-40"
      >
        <div className="flex items-center justify-center gap-2 mb-3">
          <Info className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-orbitron">Datos de la Estación Espacial Internacional</h3>
        </div>
        <p className="text-sm font-rajdhani text-gray-200 leading-relaxed max-w-lg mx-auto">
          La ISS orbita la Tierra a unos 408 km de altitud a una velocidad de 27,600 km/h,
          completando una vuelta al planeta cada 90 minutos.
        </p>
      </motion.div>

      {/* --- Indicadores orbitales --- */}
      <motion.div
        className="absolute top-10 left-1/2 -translate-x-1/2 flex gap-6 z-40"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 3 }}
      >
        <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md border border-blue-400/30 rounded-full px-4 py-2">
          <Globe className="w-4 h-4 text-blue-400" />
          <span className="text-gray-300 text-sm">Vista Completa</span>
        </div>
        <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md border border-cyan-400/30 rounded-full px-4 py-2">
          <Satellite className="w-4 h-4 text-cyan-400" />
          <span className="text-gray-300 text-sm">408 km Altitud</span>
        </div>
        <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md border border-yellow-400/30 rounded-full px-4 py-2">
          <Sun className="w-4 h-4 text-yellow-400" />
          <span className="text-gray-300 text-sm">16 Amaneceres/Día</span>
        </div>
      </motion.div>

      {/* --- Partículas flotantes --- */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-cyan-300/60 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -60, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 8 + 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* --- Indicador de transición --- */}
      <motion.div
        className="absolute bottom-8 right-8 bg-black/70 backdrop-blur-md border border-cyan-400/50 rounded-xl p-3 text-cyan-300 text-sm font-rajdhani z-40 flex items-center gap-2"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 9, duration: 1 }}
      >
        <Satellite className="w-4 h-4 animate-spin-slow" />
        <span>Conectando con galería espacial...</span>
        <ArrowRight className="w-3 h-3" />
      </motion.div>

      {/* --- Degradado atmosférico --- */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/60 pointer-events-none" />
    </div>
  );
}
