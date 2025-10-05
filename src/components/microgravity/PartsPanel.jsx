// src/components/microgravity/PartsPanel.jsx
import React, { useEffect, useState } from "react";

export default function PartsPanel({ onPartSelect }) {
  const [config, setConfig] = useState({
    PART_SPRITES: {},
    PART_SCALES: {},
    PART_SIZES: {},
  });

  // 🛰 Cargar configuración desde public/config
  const loadPartsConfig = async () => {
    try {
      const res = await fetch("/config/partsConfig.js?" + Date.now());
      {/*fetch("/config/partsConfig.js")*/}
      const text = await res.text();
      // eslint-disable-next-line no-eval
      eval(text);

      setConfig({
        PART_SPRITES: window.PART_SPRITES || {},
        PART_SCALES: window.PART_SCALES || {},
        PART_SIZES: window.PART_SIZES || {},
      });
    } catch (err) {
      console.error("Error cargando partsConfig:", err);
    }
  };

  useEffect(() => {
    loadPartsConfig();
  }, []);

  return (
    <div className="flex flex-wrap justify-center gap-4 bg-slate-800 p-4 rounded-xl shadow-lg w-full">
      {Object.keys(config.PART_SPRITES).map((key) => {
        const texture = config.PART_SPRITES[key];
        const scale = config.PART_SCALES[key] || 0.25;
        const size = config.PART_SIZES[key] || { w: 256, h: 256 };
        const width = size.w * scale * 1.5;
        const height = size.h * scale * 1.5;

        return (
          <div
            key={key}
            onClick={() => onPartSelect && onPartSelect(key)}
            className="cursor-pointer hover:scale-110 transition-transform duration-150"
          >
            <img
              src={texture}
              alt={key}
              width={width}
              height={height}
              draggable="false"
              style={{ objectFit: "contain" }}
            />
            <p className="text-center text-slate-200 text-xs mt-1">{key}</p>
          </div>
        );
      })}
    </div>
  );
}
