import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Zap, 
  MapPin, 
  Eye, 
  Sunrise, 
  Waves,
  Info
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CarouselImage {
  id: number;
  url: string;
  title: string;
  icon: React.ComponentType<any>;
  primaryInfo: string;
  secondaryInfo: string;
  scientificFact: string;
  location: string;
  colors: {
    primary: string;
    accent: string;
    glow: string;
  };
}

const carouselImages: CarouselImage[] = [
  {
    id: 1,
    url: "public/assets/huracan.webp",
    title: "Huracán desde el Espacio",
    icon: Zap,
    primaryInfo: "Los huracanes forman espirales perfectas visibles desde 400 km de altitud. Su estructura de ojo central y bandas de lluvia es claramente distinguible desde la ISS.",
    secondaryInfo: "Durante la temporada de huracanes, los astronautas pueden observar hasta 3-4 sistemas tormentosos simultáneamente sobre los océanos Atlántico y Pacífico.",
    scientificFact: "Los huracanes pueden alcanzar diámetros de hasta 2,000 km y generar vientos de más de 250 km/h en la pared del ojo.",
    location: "Océano Atlántico",
    colors: {
      primary: "#8b5cf6",
      accent: "#a78bfa", 
      glow: "#7c3aed"
    }
  },
  {
    id: 2,
    url: "public/assets/aurora.jpg",
    title: "Aurora Boreal",
    icon: Waves,
    primaryInfo: "Las auroras aparecen como cortinas de luz danzantes en verde, azul y rojo, causadas por partículas solares interactuando con el campo magnético terrestre.",
    secondaryInfo: "Los astronautas pueden ver auroras desde 'arriba', observando cómo las partículas del viento solar crean patrones luminosos únicos en la alta atmósfera.",
    scientificFact: "Las auroras ocurren típicamente entre 80-500 km de altitud, justo debajo de la órbita de la ISS a 408 km.",
    location: "Regiones Polares",
    colors: {
      primary: "#00d4aa",
      accent: "#4dd4ac",
      glow: "#00b894"
    }
  },
  {
    id: 3,
    url: "public/assets/luces.webp",
    title: "Luces Nocturnas",
    icon: MapPin,
    primaryInfo: "Durante los pases nocturnos, las luces artificiales revelan patrones de civilización humana, mostrando la distribución global de población.",
    secondaryInfo: "Las fronteras nacionales son invisibles desde el espacio, excepto por las diferencias dramáticas en iluminación nocturna entre algunos países.",
    scientificFact: "Las megaciudades como Tokio, Nueva York y Londres son visibles como brillantes manchas de luz desde 400 km de altitud.",
    location: "Centros Urbanos Globales",
    colors: {
      primary: "#ffd32a",
      accent: "#ffda57",
      glow: "#ffc107"
    }
  },
  {
    id: 4,
    url: "public/assets/orbita.webp",
    title: "Amaneceres Orbitales",
    icon: Sunrise,
    primaryInfo: "Los astronautas experimentan 16 amaneceres y atardeceres cada día, observando cómo la atmósfera filtra la luz solar en espectaculares gradientes.",
    secondaryInfo: "Cada amanecer orbital revela una delgada línea azul en el horizonte que representa toda la atmósfera protectora de la Tierra.",
    scientificFact: "Cada amanecer orbital dura aproximadamente 5 minutos y exhibe una línea azul causada por la dispersión de Rayleigh.",
    location: "Terminador Día/Noche",
    colors: {
      primary: "#ff6b6b",
      accent: "#ff8787",
      glow: "#ff5252"
    }
  },
  {
    id: 5,
    url: "public/assets/tormenta.jpg",
    title: "Tormentas Eléctricas",
    icon: Eye,
    primaryInfo: "Los rayos son visibles como destellos brillantes que iluminan las nubes desde arriba, creando espectáculos luminosos únicos observables solo desde órbita.",
    secondaryInfo: "Desde el espacio se pueden observar fenómenos eléctricos raros como sprites rojos y elfos que ocurren en la alta atmósfera.",
    scientificFact: "Cada segundo ocurren aproximadamente 100 rayos en la Tierra, con temperaturas que alcanzan los 30,000°C.",
    location: "Zonas Tropicales",
    colors: {
      primary: "#00bfff",
      accent: "#4dd0ff",
      glow: "#0099cc"
    }
  }
];

export function InteractiveCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  const [cardClickCount, setCardClickCount] = useState<{[key: number]: number}>({});

  const currentImage = carouselImages[currentIndex];

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    setSelectedCard(null);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    setSelectedCard(null);
  };

  const handleCardClick = (imageId: number) => {
    const currentCount = cardClickCount[imageId] || 0;
    const newCount = currentCount + 1;
    
    setCardClickCount({ ...cardClickCount, [imageId]: newCount });
    
    if (selectedCard === imageId) {
      setSelectedCard(null);
    } else {
      setSelectedCard(imageId);
    }
  };

  const getCardContent = (image: CarouselImage) => {
    const clickCount = cardClickCount[image.id] || 0;
    const isEven = clickCount % 2 === 0;
    
    return isEven ? image.primaryInfo : image.secondaryInfo;
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-gradient-to-br from-black via-slate-900 to-black">
      {/* Background space effects */}
      <div className="absolute inset-0">
        {/* Nebula-like background */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'radial-gradient(circle at 20% 80%, #8b5cf620 0%, transparent 50%), radial-gradient(circle at 80% 20%, #00d4aa20 0%, transparent 50%)',
              'radial-gradient(circle at 60% 20%, #ffd32a20 0%, transparent 50%), radial-gradient(circle at 40% 80%, #ff6b6b20 0%, transparent 50%)',
              'radial-gradient(circle at 20% 80%, #8b5cf620 0%, transparent 50%), radial-gradient(circle at 80% 20%, #00d4aa20 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        {/* Stars */}
        {Array.from({ length: 100 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: Math.random() * 4 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main image display */}
      <div className="relative h-2/3 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
          >
            <ImageWithFallback
              src={currentImage.url}
              alt={currentImage.title}
              className="w-full h-full object-cover"
            />
            
            {/* Image overlay with title */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
            
            <motion.div
              className="absolute bottom-8 left-8 right-8"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="flex items-center gap-4 mb-4">
                <motion.div
                  className="p-3 rounded-xl"
                  style={{ 
                    backgroundColor: `${currentImage.colors.primary}20`,
                    border: `2px solid ${currentImage.colors.accent}60`,
                    boxShadow: `0 0 20px ${currentImage.colors.glow}40`,
                  }}
                  whileHover={{ scale: 1.1 }}
                >
                  <currentImage.icon 
                    className="w-6 h-6" 
                    style={{ color: currentImage.colors.accent }} 
                  />
                </motion.div>
                
                <div>
                  <h2 className="text-3xl font-orbitron font-bold text-white">
                    {currentImage.title}
                  </h2>
                  <p className="text-sm font-rajdhani" style={{ color: currentImage.colors.accent }}>
                    {currentImage.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation controls */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/60 hover:bg-black/80 border border-gray-500/50 transition-all duration-300 backdrop-blur-sm"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/60 hover:bg-black/80 border border-gray-500/50 transition-all duration-300 backdrop-blur-sm"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Carousel indicators */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-3">
        {carouselImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-12 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'opacity-100 scale-110' 
                : 'opacity-40 hover:opacity-70'
            }`}
            style={{
              backgroundColor: index === currentIndex 
                ? currentImage.colors.accent 
                : '#ffffff'
            }}
          />
        ))}
      </div>

      {/* Interactive info card */}
      <div className="relative h-1/3 p-6">
        <motion.div
          className="relative w-full h-full"
          layout
        >
          <motion.button
            onClick={() => handleCardClick(currentImage.id)}
            className="w-full h-full rounded-2xl p-6 text-left cursor-pointer group relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${currentImage.colors.primary}15, ${currentImage.colors.accent}08)`,
              border: `2px solid ${currentImage.colors.primary}40`,
            }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: `0 20px 40px ${currentImage.colors.glow}30`,
            }}
            whileTap={{ scale: 0.98 }}
            layout
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 opacity-20"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${currentImage.colors.accent}40, transparent 70%)`
              }}
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-orbitron font-medium text-white">
                  Información Científica
                </h3>
                
                <div className="flex items-center gap-2">
                  <Info className="w-5 h-5" style={{ color: currentImage.colors.accent }} />
                  <span className="text-xs font-rajdhani" style={{ color: currentImage.colors.accent }}>
                    CLIC PARA ALTERNAR
                  </span>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={`${currentImage.id}-${cardClickCount[currentImage.id] || 0}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="text-gray-300 font-exo leading-relaxed mb-4"
                >
                  {getCardContent(currentImage)}
                </motion.p>
              </AnimatePresence>

              {/* Scientific fact box */}
              <div 
                className="p-4 rounded-xl border"
                style={{ 
                  backgroundColor: `${currentImage.colors.primary}10`,
                  borderColor: `${currentImage.colors.primary}30`,
                }}
              >
                <h4 className="text-sm font-rajdhani font-medium mb-2" style={{ color: currentImage.colors.accent }}>
                  DATO CIENTÍFICO:
                </h4>
                <p className="text-gray-200 text-sm leading-relaxed">
                  {currentImage.scientificFact}
                </p>
              </div>
            </div>

            {/* Hover shine effect */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-30"
              style={{
                background: `linear-gradient(45deg, transparent 30%, ${currentImage.colors.accent}40 50%, transparent 70%)`,
              }}
              animate={{
                x: [-100, 400],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3,
              }}
            />
          </motion.button>
        </motion.div>
      </div>

      {/* Floating particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-2 h-2 rounded-full"
          style={{
            backgroundColor: `${currentImage.colors.accent}60`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, Math.random() * 30 - 15, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 6 + 4,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}
    </div>
  );
}