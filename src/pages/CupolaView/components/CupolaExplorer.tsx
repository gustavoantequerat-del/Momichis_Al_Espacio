import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Eye, 
  Zap, 
  MapPin, 
  Sunrise, 
  Waves, 
  Cloud, 
  Satellite,
  Globe
} from 'lucide-react';
import { EducationalCard } from './EducationalCard';
import { FloatingElements } from './FloatingElements';
import { CupolaFrame } from './CupolaFrame';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function CupolaExplorer() {
  const [scrollY, setScrollY] = useState(0);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const updateScrollY = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', updateScrollY);
    return () => window.removeEventListener('scroll', updateScrollY);
  }, []);

  // Parallax transforms
  const headerY = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const cupolaScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.2]);
  const cupolaOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  // Educational content data
  const educationalData = [
    {
      icon: Eye,
      primaryColor: '#00f5ff',
      accentColor: '#40e0d0',
      glowColor: '#00bfff',
      contents: [
        {
          title: 'Vista Panorámica Única',
          description: 'La Cúpula de la ISS cuenta con siete ventanas que ofrecen una vista de 360° de la Tierra, permitiendo observaciones científicas sin precedentes.',
          scientificFact: 'Las ventanas están hechas de cuatro capas de vidrio de aluminosilicato de 25mm cada una, diseñadas para resistir impactos de micrometeoritos.',
          additionalInfo: 'Instalada en 2010, la Cúpula pesa 1,880 kg y mide 2.95m de diámetro.'
        },
        {
          title: 'Observatorio Orbital',
          description: 'Desde 408 km de altitud, los astronautas pueden capturar imágenes detalladas de fenómenos terrestres que son imposibles de observar desde la superficie.',
          scientificFact: 'La ISS completa 15.5 órbitas diarias, permitiendo observar el 85% de la superficie terrestre habitada.',
          additionalInfo: 'Cada órbita dura aproximadamente 93 minutos.'
        }
      ]
    },
    {
      icon: Zap,
      primaryColor: '#8a2be2',
      accentColor: '#9370db',
      glowColor: '#ba55d3',
      contents: [
        {
          title: 'Tormentas desde el Espacio',
          description: 'Los rayos son visibles como destellos brillantes que iluminan las nubes desde arriba, creando espectáculos luminosos únicos observables solo desde órbita.',
          scientificFact: 'Cada segundo ocurren aproximadamente 100 rayos en la Tierra, con temperaturas que alcanzan los 30,000°C.',
          additionalInfo: 'Los rayos pueden ser detectados hasta 1000 km de distancia desde la ISS.'
        },
        {
          title: 'Sprites y Elfos',
          description: 'Fenómenos eléctricos raros que ocurren en la alta atmósfera, como sprites rojos y elfos, solo son visibles desde el espacio.',
          scientificFact: 'Los sprites pueden extenderse hasta 90 km de altitud y duran apenas unos milisegundos.',
          additionalInfo: 'Fueron descubiertos por primera vez desde la ISS en 1989.'
        }
      ]
    },
    {
      icon: MapPin,
      primaryColor: '#ffd700',
      accentColor: '#ffb347',
      glowColor: '#ffa500',
      contents: [
        {
          title: 'Luces Nocturnas de la Tierra',
          description: 'Durante los pases nocturnos, las luces artificiales revelan patrones de civilización humana, mostrando la distribución global de población.',
          scientificFact: 'Las megaciudades como Tokio, Nueva York y Londres son visibles como brillantes manchas de luz desde 400 km de altitud.',
          additionalInfo: 'La contaminación lumínica permite estudiar el crecimiento urbano desde el espacio.'
        },
        {
          title: 'Fronteras Invisibles',
          description: 'Las fronteras políticas no son visibles desde el espacio, excepto por diferencias en iluminación nocturna entre países.',
          scientificFact: 'La frontera entre Corea del Norte y del Sur es claramente visible por la diferencia de iluminación nocturna.',
          additionalInfo: 'Esta vista inspira la perspectiva de "Overview Effect" en los astronautas.'
        }
      ]
    },
    {
      icon: Sunrise,
      primaryColor: '#ff6b6b',
      accentColor: '#ff8e8e',
      glowColor: '#ff4757',
      contents: [
        {
          title: 'Amaneceres Orbitales',
          description: 'Los astronautas experimentan 16 amaneceres y atardeceres cada día, observando cómo la atmósfera filtra la luz solar creando espectaculares gradientes de color.',
          scientificFact: 'Cada amanecer orbital dura aproximadamente 5 minutos y exhibe una delgada línea azul en el horizonte causada por la dispersión de Rayleigh.',
          additionalInfo: 'La temperatura en el lado soleado de la ISS alcanza los 121°C.'
        },
        {
          title: 'Crepúsculo Perpetuo',
          description: 'La transición entre día y noche desde el espacio revela las capas atmosféricas en diferentes colores, desde el azul profundo hasta el naranja brillante.',
          scientificFact: 'La línea terminadora (división día/noche) se mueve a 1,670 km/h en el ecuador terrestre.',
          additionalInfo: 'Los colores del crepúsculo cambian con las estaciones y la composición atmosférica.'
        }
      ]
    },
    {
      icon: Waves,
      primaryColor: '#00bfff',
      accentColor: '#87ceeb',
      glowColor: '#1e90ff',
      contents: [
        {
          title: 'Auroras Boreales y Australes',
          description: 'Las auroras aparecen como cortinas de luz danzantes en verde, azul y rojo, causadas por partículas solares interactuando con el campo magnético terrestre.',
          scientificFact: 'Las auroras ocurren típicamente entre 80-500 km de altitud, justo debajo de la órbita de la ISS.',
          additionalInfo: 'Durante tormentas solares intensas, las auroras pueden ser visibles desde latitudes más bajas.'
        },
        {
          title: 'Danza Magnética',
          description: 'El viento solar cargado eléctricamente crea patrones únicos y dinámicos que cambian constantemente, ofreciendo un espectáculo natural sin igual.',
          scientificFact: 'Las auroras liberan la misma energía que un terremoto de magnitud 5.5 cada segundo.',
          additionalInfo: 'Los colores dependen del tipo de gas atmosférico: oxígeno produce verde y rojo, nitrógeno produce azul y púrpura.'
        }
      ]
    },
    {
      icon: Cloud,
      primaryColor: '#32cd32',
      accentColor: '#90ee90',
      glowColor: '#00ff00',
      contents: [
        {
          title: 'Selvas desde el Espacio',
          description: 'El Amazonas genera sus propios patrones climáticos, creando formaciones nubosas distintivas que regulan el clima regional y global.',
          scientificFact: 'El Amazonas produce aproximadamente el 20% del oxígeno del planeta y procesa 8 billones de litros de agua al día.',
          additionalInfo: 'Los ríos amazónicos son claramente visibles desde el espacio por su color marrón distintivo.'
        },
        {
          title: 'Pulmones del Planeta',
          description: 'Las vastas extensiones verdes de la selva tropical son claramente distinguibles desde órbita, mostrando la importancia de estos ecosistemas.',
          scientificFact: 'La deforestación es monitoreada desde la ISS, donde se pueden observar cambios en tiempo real en la cobertura forestal.',
          additionalInfo: 'Las nubes sobre la selva forman patrones únicos debido a la evapotranspiración de los árboles.'
        }
      ]
    }
  ];

  return (
    <div className="relative">
      {/* Floating space effects */}
      <FloatingElements />

      {/* Header section with Cupola view */}
      <motion.section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ y: headerY }}
      >
        {/* Dynamic background gradient */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'linear-gradient(135deg, #000011 0%, #001122 20%, #002244 40%, #001133 60%, #000022 80%, #000011 100%)',
              'linear-gradient(135deg, #001122 0%, #002244 20%, #003366 40%, #002255 60%, #001144 80%, #001122 100%)',
              'linear-gradient(135deg, #000011 0%, #001122 20%, #002244 40%, #001133 60%, #000022 80%, #000011 100%)',
            ]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        {/* Cupola view */}
        <motion.div
          className="relative"
          style={{ 
            width: '1024px', 
            height: '535px',
            scale: cupolaScale,
            opacity: cupolaOpacity,
          }}
        >
          {/* Earth view through cupola */}
          <div className="relative w-full h-full">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1730817965323-fdf37f70aedc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMHN1bnJpc2UlMjBmcm9tJTIwc3BhY2V8ZW58MXx8fHwxNzU5NjA4MjA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Amanecer terrestre desde el espacio"
              className="w-full h-full object-cover"
            />
            
            {/* Aurora overlay */}
            <motion.div
              className="absolute inset-0 opacity-30"
              animate={{
                background: [
                  'linear-gradient(45deg, transparent 30%, #00f5ff20 50%, transparent 70%)',
                  'linear-gradient(45deg, transparent 20%, #8a2be220 60%, transparent 80%)',
                  'linear-gradient(45deg, transparent 40%, #00bfff20 40%, transparent 60%)',
                ]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          {/* Cupola frame */}
          <div className="absolute inset-0">
            <CupolaFrame>
              <div className="w-full h-full" />
            </CupolaFrame>
          </div>
        </motion.div>

        {/* Title overlay */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 2 }}
        >
          <div className="text-center">
            <motion.h1
              className="text-6xl font-orbitron font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            >
              CÚPULA DE LA ISS
            </motion.h1>
            <motion.p
              className="text-2xl font-exo text-gray-300"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
            >
              Explorando la Tierra
            </motion.p>
            
            <motion.div
              className="mt-8 text-sm font-rajdhani text-cyan-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ delay: 3, duration: 2, repeat: Infinity }}
            >
              ↓ DESPLÁZATE PARA DESCUBRIR ↓
            </motion.div>
          </div>
        </motion.div>
      </motion.section>

      {/* Educational cards section */}
      <section className="relative py-20 px-8">
        <div className="max-w-6xl mx-auto space-y-32">
          {educationalData.map((data, index) => (
            <EducationalCard
              key={index}
              {...data}
              delay={index * 0.2}
              side={index % 2 === 0 ? 'left' : 'right'}
            />
          ))}
        </div>
      </section>

      {/* Footer section */}
      <motion.section
        className="relative py-20 px-8 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-8">
            <Satellite className="w-8 h-8 text-cyan-400" />
            <h2 className="text-4xl font-orbitron font-bold text-white">
              La Perspectiva Espacial
            </h2>
            <Globe className="w-8 h-8 text-cyan-400" />
          </div>
          
          <p className="text-xl font-exo text-gray-300 leading-relaxed mb-8">
            Desde la Cúpula de la ISS, los astronautas experimentan el "Overview Effect": 
            una transformación cognitiva que surge al ver la Tierra desde el espacio, 
            comprendiendo la fragilidad y unidad de nuestro planeta azul pálido.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-black/30 backdrop-blur-xl rounded-xl p-6 border border-cyan-400/30">
              <h3 className="text-xl font-rajdhani text-cyan-400 mb-2">ALTITUD</h3>
              <p className="text-3xl font-orbitron text-white">408 km</p>
            </div>
            <div className="bg-black/30 backdrop-blur-xl rounded-xl p-6 border border-purple-400/30">
              <h3 className="text-xl font-rajdhani text-purple-400 mb-2">VELOCIDAD</h3>
              <p className="text-3xl font-orbitron text-white">27,600 km/h</p>
            </div>
            <div className="bg-black/30 backdrop-blur-xl rounded-xl p-6 border border-blue-400/30">
              <h3 className="text-xl font-rajdhani text-blue-400 mb-2">ÓRBITAS/DÍA</h3>
              <p className="text-3xl font-orbitron text-white">15.5</p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}