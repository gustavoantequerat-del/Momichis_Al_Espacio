import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EarthImage {
  id: number;
  url: string;
  title: string;
  description: string;
  scientificFact: string;
  location?: string;
}

const earthImages: EarthImage[] = [
  {
    id: 1,
    url: "public/assets/huracan.webp",
    title: "Huracán desde el Espacio",
    description: "Los huracanes son sistemas tormentosos masivos que pueden observarse claramente desde la ISS. Su estructura en espiral es visible desde 400 km de altitud.",
    scientificFact: "Los huracanes pueden alcanzar diámetros de hasta 2,000 km y generar vientos de más de 250 km/h.",
    location: "Océano Atlántico"
  },
  {
    id: 2,
    url: "public/assets/aurora.jpg",
    title: "Aurora Boreal",
    description: "Las auroras son fenómenos luminosos causados por partículas solares interactuando con la magnetósfera terrestre. Desde la ISS se observan como cortinas de luz danzantes.",
    scientificFact: "Las auroras ocurren típicamente entre 80-500 km de altitud, justo debajo de la órbita de la ISS.",
    location: "Regiones Polares"
  },
  {
    id: 3,
    url: "public/assets/luces.webp",
    title: "Luces Nocturnas de la Tierra",
    description: "Durante los pases nocturnos, la ISS revela las luces artificiales de las ciudades, mostrando patrones de civilización humana desde el espacio.",
    scientificFact: "Las megaciudades son visibles como brillantes manchas de luz, revelando la distribución global de la población humana.",
    location: "Zonas Urbanas Globales"
  },
  {
    id: 4,
    url: "public/assets/orbita.webp",
    title: "Nubes sobre el Amazonas",
    description: "La selva amazónica genera sus propios patrones climáticos, creando formaciones nubosas distintivas que regulan el clima regional y global.",
    scientificFact: "El Amazonas produce aproximadamente el 20% del oxígeno del planeta y procesa 8 billones de litros de agua al día.",
    location: "Cuenca Amazónica, Sudamérica"
  },
  {
    id: 5,
    url: "public/assets/tormenta.jpg",
    title: "Tormentas Eléctricas",
    description: "Los rayos son visibles desde el espacio como destellos brillantes dentro de las nubes tormentosas, creando espectáculos luminosos únicos.",
    scientificFact: "Cada segundo ocurren aproximadamente 100 rayos en la Tierra, generando temperaturas cinco veces más calientes que el Sol.",
    location: "Zonas Tropicales y Subtropicales"
  }
];

export function EarthCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showInfo, setShowInfo] = useState(true);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % earthImages.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + earthImages.length) % earthImages.length);
  };

  const currentImage = earthImages[currentIndex];

  return (
    <div className="relative w-full h-full overflow-hidden rounded-lg">
      {/* Imagen principal */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.6 }}
        >
          <ImageWithFallback
            src={currentImage.url}
            alt={currentImage.title}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay gradiente */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        </motion.div>
      </AnimatePresence>

      {/* Controles de navegación */}
      <button
        onClick={prevImage}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-black/70 border border-gray-500/50 transition-all duration-300 backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>

      <button
        onClick={nextImage}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 hover:bg-black/70 border border-gray-500/50 transition-all duration-300 backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Toggle información */}
      <button
        onClick={() => setShowInfo(!showInfo)}
        className="absolute top-4 right-4 p-3 rounded-full bg-black/50 hover:bg-black/70 border border-gray-500/50 transition-all duration-300 backdrop-blur-sm"
      >
        <Info className={`w-5 h-5 ${showInfo ? 'text-blue-300' : 'text-gray-300'}`} />
      </button>

      {/* Panel de información educativa */}
      <AnimatePresence>
        {showInfo && (
          <motion.div
            className="absolute bottom-0 left-0 right-0 bg-black/85 backdrop-blur-md border-t border-gray-600/50 p-6"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ duration: 0.3 }}
          >
            <div className="max-w-4xl mx-auto">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl text-blue-300 font-medium">
                  {currentImage.title}
                </h3>
                {currentImage.location && (
                  <span className="text-sm text-green-400 bg-green-400/10 px-3 py-1 rounded-full">
                    {currentImage.location}
                  </span>
                )}
              </div>
              
              <p className="text-gray-300 mb-4 leading-relaxed">
                {currentImage.description}
              </p>
              
              <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-4">
                <h4 className="text-blue-300 mb-2">Dato Científico:</h4>
                <p className="text-gray-200 text-sm leading-relaxed">
                  {currentImage.scientificFact}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Indicadores de posición */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {earthImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-blue-400 scale-125' 
                : 'bg-gray-500 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Contador de imágenes */}
      <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-full px-4 py-2 border border-gray-500/50">
        <span className="text-white text-sm">
          {currentIndex + 1} / {earthImages.length}
        </span>
      </div>
    </div>
  );
}