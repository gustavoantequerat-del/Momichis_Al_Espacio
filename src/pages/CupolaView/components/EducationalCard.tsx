import React, { useState } from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface EducationalContent {
  title: string;
  description: string;
  scientificFact: string;
  additionalInfo?: string;
}

interface EducationalCardProps {
  icon: LucideIcon;
  primaryColor: string;
  accentColor: string;
  glowColor: string;
  contents: EducationalContent[];
  delay?: number;
  side?: 'left' | 'right';
}

export function EducationalCard({ 
  icon: Icon, 
  primaryColor, 
  accentColor, 
  glowColor, 
  contents, 
  delay = 0, 
  side = 'left' 
}: EducationalCardProps) {
  const [contentIndex, setContentIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);

  const currentContent = contents[contentIndex];

  const handleClick = () => {
    setIsActive(true);
    setContentIndex((prev) => (prev + 1) % contents.length);
    
    setTimeout(() => setIsActive(false), 300);
  };

  return (
    <motion.div
      className={`relative w-80 cursor-pointer ${side === 'right' ? 'ml-auto' : ''}`}
      initial={{ opacity: 0, x: side === 'left' ? -100 : 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ scale: 1.05, y: -10 }}
      onClick={handleClick}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute -inset-1 rounded-2xl opacity-60 blur-sm"
        style={{ background: `linear-gradient(135deg, ${glowColor}, ${accentColor})` }}
        animate={isActive ? { scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] } : {}}
        transition={{ duration: 0.6 }}
      />

      {/* Main card */}
      <motion.div
        className="relative bg-black/30 backdrop-blur-xl border-2 rounded-2xl p-6 overflow-hidden"
        style={{ 
          borderColor: primaryColor,
          background: `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.2))`,
        }}
        animate={isActive ? { 
          borderColor: accentColor,
          background: `linear-gradient(135deg, ${primaryColor}20, ${accentColor}10)`
        } : {}}
        transition={{ duration: 0.3 }}
        whileHover={{
          background: `linear-gradient(135deg, ${primaryColor}15, ${accentColor}08)`,
          borderColor: accentColor,
        }}
      >
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full"
              style={{ 
                backgroundColor: accentColor,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Header with icon */}
        <div className="flex items-center gap-4 mb-4">
          <motion.div
            className="p-3 rounded-xl"
            style={{ 
              background: `linear-gradient(135deg, ${primaryColor}40, ${accentColor}20)`,
              boxShadow: `0 0 20px ${glowColor}40`,
            }}
            animate={isActive ? { 
              rotate: [0, 360],
              scale: [1, 1.2, 1],
            } : {}}
            transition={{ duration: 0.6 }}
          >
            <Icon className="w-6 h-6" style={{ color: accentColor }} />
          </motion.div>
          
          <div className="flex-1">
            <motion.h3
              key={`title-${contentIndex}`}
              className="text-xl font-orbitron font-medium"
              style={{ color: primaryColor }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {currentContent.title}
            </motion.h3>
            
            <div className="flex gap-2 mt-1">
              {contents.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === contentIndex ? 'opacity-100' : 'opacity-30'
                  }`}
                  style={{ backgroundColor: accentColor }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <motion.div
          key={`content-${contentIndex}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-4"
        >
          <p className="text-gray-300 leading-relaxed font-exo">
            {currentContent.description}
          </p>

          {/* Scientific fact box */}
          <div 
            className="p-4 rounded-xl border"
            style={{ 
              backgroundColor: `${primaryColor}10`,
              borderColor: `${primaryColor}40`,
            }}
          >
            <h4 className="text-sm font-rajdhani font-medium mb-2" style={{ color: accentColor }}>
              DATO CIENTÍFICO:
            </h4>
            <p className="text-gray-200 text-sm leading-relaxed">
              {currentContent.scientificFact}
            </p>
          </div>

          {currentContent.additionalInfo && (
            <div className="text-xs text-gray-400 font-exo italic">
              {currentContent.additionalInfo}
            </div>
          )}
        </motion.div>

        {/* Click indicator */}
        <motion.div
          className="absolute bottom-3 right-3 text-xs font-rajdhani"
          style={{ color: `${accentColor}80` }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          CLIC PARA MÁS INFO
        </motion.div>

        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0"
          style={{
            background: `linear-gradient(45deg, transparent 30%, ${accentColor}20 50%, transparent 70%)`,
          }}
          animate={isActive ? { 
            opacity: [0, 0.3, 0],
            x: [-100, 400],
          } : {}}
          transition={{ duration: 0.8 }}
        />
      </motion.div>

      {/* Floating particles around card */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-2 h-2 rounded-full pointer-events-none"
          style={{
            backgroundColor: `${accentColor}60`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0, 0.8, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: Math.random() * 4 + 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </motion.div>
  );
}