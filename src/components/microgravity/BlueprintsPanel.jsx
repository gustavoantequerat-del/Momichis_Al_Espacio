// src/components/microgravity/BlueprintsPanel.jsx
import React, { useEffect, useState } from "react";
import { BLUEPRINTS } from "../../data/blueprints";
import { PARTS } from "../../data/parts";

export default function BlueprintsPanel() {
  const [config, setConfig] = useState({
    PART_SPRITES: {},
    PART_SCALES: {},
    PART_SIZES: {},
  });

  // 🔄 Carga configuración desde /public/config/partsConfig.js
  const loadPartsConfig = async () => {
    try {
      const res = await fetch("/config/partsConfig.js?" + Date.now());
      const text = await res.text();
      // eslint-disable-next-line no-eval
      eval(text); // Expone variables globales window.PART_SPRITES, etc.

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

  const getPart = (id) => PARTS.find((p) => p.id === id);

  const SCALE_MULTIPLIER = 1.5; // 🔁 mismo valor que PartsPanel

  return (
    <div className="space-y-6">
      {BLUEPRINTS.map((bp) => (
        <div
          key={bp.id}
          className="bg-slate-800 p-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
        >
          <h3 className="font-semibold text-lg mb-3 text-center text-sky-300">
            {bp.name}
          </h3>

          <div className="flex flex-wrap justify-center gap-4">
            {bp.recipe.map((partId, i) => {
              const part = getPart(partId);
              const texture = config.PART_SPRITES[part?.id] || part?.texture;
              const scale = config.PART_SCALES[part?.id] || 0.25;
              const size = config.PART_SIZES[part?.id] || { w: 126, h: 256 };

              // 👇 misma fórmula de escala que PartsPanel
              const width = size.w * scale * SCALE_MULTIPLIER;
              const height = size.h * scale * SCALE_MULTIPLIER;

              return (
                <div
                  key={i}
                  className="flex flex-col items-center text-center"
                  title={part?.name}
                >
                  <img
                    src={texture}
                    alt={part?.name}
                    width={width}
                    height={height}
                    className="object-contain transition-transform duration-150 hover:scale-110"
                    draggable="false"
                  />
                  <p className="text-xs text-slate-300 mt-1">{part?.name}</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
