import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Home, Orbit } from 'lucide-react';
import { CupolaInterior } from './CupolaInterior';
import { EarthCarousel } from './EarthCarousel';
import { SpaceAudioControl } from './SpaceAudioControl';

type ExperienceMode = 'interior' | 'transitioning' | 'orbital';

export function EducationalISSExperience() {
  const [mode, setMode] = useState<ExperienceMode>('interior');

  const exitCupola = () => {
    setMode('transitioning');
    setTimeout(() => {
      setMode('orbital');
    }, 2000);
  };

  const returnToInterior = () => {
    setMode('transitioning');
    setTimeout(() => {
      setMode('interior');
    }, 1500);
  };

  return (
    <div 
      className="relative bg-black overflow-hidden"
      style={{ width: '1024px', height: '535px' }}
    >
      {/* Control de audio */}
      <SpaceAudioControl />

      {/* Botón de regreso (solo visible en modo orbital) */}
      <AnimatePresence>
        {mode === 'orbital' && (
          <motion.button
            onClick={returnToInterior}
            className="absolute top-6 left-6 p-3 rounded-full bg-black/60 border border-gray-500 hover:bg-black/80 transition-all duration-300 backdrop-blur-sm z-20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-5 h-5 text-blue-300" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Indicador de modo */}
      <motion.div
        className="absolute top-6 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-md border border-gray-600/50 rounded-full px-4 py-2 z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <div className="flex items-center gap-2 text-sm">
          {mode === 'interior' && (
            <>
              <Home className="w-4 h-4 text-blue-400" />
              <span className="text-gray-300">Interior de la Cúpula</span>
            </>
          )}
          {mode === 'transitioning' && (
            <>
              <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
              <span className="text-gray-300">Transicionando...</span>
            </>
          )}
          {mode === 'orbital' && (
            <>
              <Orbit className="w-4 h-4 text-green-400" />
              <span className="text-gray-300">Vista Orbital</span>
            </>
          )}
        </div>
      </motion.div>

      {/* Contenido principal */}
      <AnimatePresence mode="wait">
        {mode === 'interior' && (
          <motion.div
            key="interior"
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8 }}
          >
            <CupolaInterior onExitCupola={exitCupola} />
          </motion.div>
        )}

        {mode === 'transitioning' && (
          <motion.div
            key="transition"
            className="absolute inset-0 bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Animación de zoom/salida */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Efecto túnel */}
              <motion.div
                className="relative"
                initial={{ scale: 0.1, opacity: 0 }}
                animate={{ scale: 50, opacity: [0, 1, 0] }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                <div className="w-4 h-4 rounded-full border-2 border-blue-400/50" />
              </motion.div>

              {/* Partículas de transición */}
              {Array.from({ length: 30 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-blue-400/60 rounded-full"
                  style={{
                    left: `${50 + Math.random() * 20 - 10}%`,
                    top: `${50 + Math.random() * 20 - 10}%`,
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0],
                    x: (Math.random() - 0.5) * 1000,
                    y: (Math.random() - 0.5) * 1000,
                  }}
                  transition={{
                    duration: 2,
                    ease: "easeOut",
                    delay: Math.random() * 0.5,
                  }}
                />
              ))}

              {/* Texto de transición */}
              <motion.div
                className="absolute top-3/4 text-center text-gray-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                <p className="text-lg">Saliendo de la Cúpula...</p>
                <p className="text-sm text-gray-400 mt-2">Preparándose para vista orbital</p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {mode === 'orbital' && (
          <motion.div
            key="orbital"
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <EarthCarousel />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Información educativa persistente */}
      <motion.div
        className="absolute bottom-6 right-6 bg-black/70 backdrop-blur-md border border-gray-600/50 rounded-lg p-4 max-w-xs z-20"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.5, duration: 0.8 }}
      >
        <h4 className="text-blue-300 mb-2">Estación Espacial Internacional</h4>
        <div className="space-y-2 text-xs text-gray-300">
          <div className="flex justify-between">
            <span>Altitud:</span>
            <span className="text-green-400">408 km</span>
          </div>
          <div className="flex justify-between">
            <span>Velocidad:</span>
            <span className="text-green-400">27,600 km/h</span>
          </div>
          <div className="flex justify-between">
            <span>Período orbital:</span>
            <span className="text-green-400">93 min</span>
          </div>
          <div className="flex justify-between">
            <span>Tripulación:</span>
            <span className="text-green-400">6-7 personas</span>
          </div>
        </div>
      </motion.div>

      {/* Efectos de fondo espacial persistentes */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Estrellas lejanas */}
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={`bg-star-${i}`}
            className="absolute w-0.5 h-0.5 bg-white rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>
    </div>
  );
}