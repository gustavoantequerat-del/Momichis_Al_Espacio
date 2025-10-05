import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CupolaFrame } from './CupolaFrame';
import { SpaceAudioControl } from './SpaceAudioControl';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ISSCupola() {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();
  
  useEffect(() => {
    const updateScrollY = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', updateScrollY);
    return () => window.removeEventListener('scroll', updateScrollY);
  }, []);

  // Transformaciones para efectos parallax
  const earthScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const earthY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const frameOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.6]);

  return (
    <div 
      className="relative bg-black overflow-hidden"
      style={{ width: '1024px', height: '535px' }}
    >
      {/* Fondo estelar */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-900/20 to-black">
        {/* Estrellas */}
        {Array.from({ length: 100 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.8 + 0.2,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Imagen de la Tierra con efectos parallax */}
      <motion.div
        className="absolute inset-0"
        style={{
          scale: earthScale,
          y: earthY,
        }}
      >
        <ImageWithFallback
          src=".\assets\cupola1.png"
          alt="Vista de la Tierra desde la ISS"
          className="w-full h-full object-cover"
        />
        
        {/* Overlay de atmósfera terrestre */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/30 via-transparent to-black/20" />
      </motion.div>

      {/* Marco de la Cúpula */}
      <motion.div
        className="absolute inset-0"
        style={{ opacity: frameOpacity }}
      >
        <CupolaFrame>
          <div className="w-full h-full" />
        </CupolaFrame>
      </motion.div>

      {/* Control de audio */}
      <SpaceAudioControl />

      {/* Información de la Cúpula */}
      <motion.div
        className="absolute bottom-8 left-8 right-8 bg-black/70 backdrop-blur-md border border-gray-600/50 rounded-lg p-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.h2 
          className="text-blue-300 mb-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          Cúpula de la Estación Espacial Internacional
        </motion.h2>
        
        <motion.p 
          className="text-gray-300 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
        >
          La Cúpula es un módulo de observación de la ISS que ofrece una vista panorámica única de la Tierra. 
          Con sus siete ventanas, proporciona una perspectiva sin precedentes de nuestro planeta azul desde 
          una altitud de aproximadamente 400 kilómetros.
        </motion.p>
        
        {/* Indicadores de datos orbitales */}
        <motion.div 
          className="mt-4 flex gap-6 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
        >
          <div className="text-green-400">
            <span className="text-gray-400">Altitud:</span> 408 km
          </div>
          <div className="text-green-400">
            <span className="text-gray-400">Velocidad:</span> 27,600 km/h
          </div>
          <div className="text-green-400">
            <span className="text-gray-400">Órbita:</span> 93 min
          </div>
        </motion.div>
      </motion.div>

      {/* Efectos de reflejos en el "cristal" */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 5 }}
      >
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(45deg, transparent 60%, rgba(255,255,255,0.1) 65%, rgba(255,255,255,0.2) 70%, transparent 75%)',
            clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
          }}
        />
      </motion.div>

      {/* Partículas flotantes espaciales */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-2 h-2 bg-blue-200/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, Math.random() * 10 - 5, 0],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: Math.random() * 5 + 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}
    </div>
  );
}