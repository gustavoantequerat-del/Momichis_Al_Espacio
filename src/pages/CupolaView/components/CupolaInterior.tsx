import React from 'react';
import { motion } from 'motion/react';
import { MousePointer2, Zap } from 'lucide-react';
import { CupolaFrame } from './CupolaFrame';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CupolaInteriorProps {
  onExitCupola: () => void;
}

export function CupolaInterior({ onExitCupola }: CupolaInteriorProps) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Fondo estelar profundo */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black">
        {/* Estrellas distantes */}
        {Array.from({ length: 80 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.6 + 0.2,
            }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Interior metálico de la cúpula */}
      <div className="absolute inset-0">
        {/* Efectos de iluminación interior */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-gray-800/20 to-gray-900/60" />
        
        {/* Reflejos metálicos en las paredes interiores */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-gray-300/30 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-400/20 to-transparent" />
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-gray-300/25 to-transparent" />
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-gray-300/25 to-transparent" />
        </div>
      </div>

      {/* Vista de la Tierra a través de la ventana */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 0.8, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <div className="relative w-full h-full">
          <ImageWithFallback
            src="../public/assets/portada.webp"
            alt="Vista de la Tierra desde la ISS"
            className="w-full h-full object-cover"
          />
          
          {/* Atmósfera terrestre */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 via-transparent to-black/10" />
        </div>
      </motion.div>

      {/* Marco de la Cúpula con cristal */}
      <div className="absolute inset-0">
        <CupolaFrame>
          <div className="w-full h-full" />
        </CupolaFrame>

        {/* Efecto de cristal */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 30%, rgba(255,255,255,0.05) 60%, transparent 100%)',
          }}
        />
      </div>

      {/* Zona interactiva central */}
      <motion.button
        onClick={onExitCupola}
        className="absolute inset-0 bg-transparent cursor-pointer group"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Indicador de interacción */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3, duration: 1 }}
        >
          <div className="relative">
            {/* Círculo pulsante */}
            <motion.div
              className="w-20 h-20 rounded-full border-2 border-blue-400/60 bg-blue-400/10 backdrop-blur-sm flex items-center justify-center"
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.6, 1, 0.6]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Zap className="w-8 h-8 text-blue-400" />
            </motion.div>

            {/* Ondas expansivas */}
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                className="absolute inset-0 rounded-full border border-blue-400/30"
                animate={{ 
                  scale: [1, 2, 3],
                  opacity: [0.5, 0.2, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: ring * 0.5,
                  ease: "easeOut"
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* Tooltip de instrucción */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-16 bg-black/80 backdrop-blur-md border border-gray-500/50 rounded-lg px-4 py-2 pointer-events-none"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4, duration: 0.8 }}
        >
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <MousePointer2 className="w-4 h-4 text-blue-400" />
            <span>Haz clic para salir al espacio</span>
          </div>
        </motion.div>
      </motion.button>

      {/* Información de ubicación */}
      <motion.div
        className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-md border border-gray-600/50 rounded-lg p-4 max-w-sm"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <h3 className="text-blue-300 mb-2">Interior de la Cúpula</h3>
        <p className="text-gray-300 text-sm leading-relaxed">
          Te encuentras dentro del módulo de observación más avanzado de la ISS. 
          Las siete ventanas ofrecen una vista panorámica sin obstáculos de la Tierra.
        </p>
        
        <div className="mt-3 flex gap-4 text-xs">
          <div className="text-green-400">
            <span className="text-gray-400">Presión:</span> 101.3 kPa
          </div>
          <div className="text-green-400">
            <span className="text-gray-400">Temp:</span> 22°C
          </div>
        </div>
      </motion.div>

      {/* Efectos de partículas flotantes interiores */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={`interior-particle-${i}`}
          className="absolute w-1 h-1 bg-blue-200/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: Math.random() * 8 + 4,
            repeat: Infinity,
            delay: Math.random() * 4,
          }}
        />
      ))}
    </div>
  );
}