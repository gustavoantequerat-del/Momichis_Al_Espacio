import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';

export function SpaceAudioControl() {
  const [isPlaying, setIsPlaying] = useState(false);
  
  const toggleAudio = () => {
    setIsPlaying(!isPlaying);
    // En una implementación real, aquí se controlaría el audio
    console.log(isPlaying ? 'Pausando audio espacial' : 'Reproduciendo audio espacial');
  };

  return (
    <motion.button
      onClick={toggleAudio}
      className="absolute top-6 right-6 p-3 rounded-full bg-black/60 border border-gray-500 hover:bg-black/80 transition-all duration-300 backdrop-blur-sm"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5 }}
    >
      <div className="relative">
        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-blue-300" />
        ) : (
          <VolumeX className="w-5 h-5 text-gray-300" />
        )}
        
        {/* Ondas de sonido animadas */}
        {isPlaying && (
          <>
            <motion.div
              className="absolute -inset-2 border border-blue-300/50 rounded-full"
              animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.div
              className="absolute -inset-4 border border-blue-300/30 rounded-full"
              animate={{ scale: [1, 2], opacity: [0.3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          </>
        )}
      </div>
    </motion.button>
  );
}