// src/components/microgravity/GameScreen.jsx
import React, { useState } from "react";
import GameCanvas from "./GameCanvas";
import PartsPanel from "./PartsPanel";
import BlueprintsPanel from "./BlueprintsPanel";

export default function GameScreen() {
  const [selectedPart, setSelectedPart] = useState(null);
  const [completedBlueprint, setCompletedBlueprint] = useState(null);

  const handleBlueprintCompleted = (blueprint) => {
    console.log("Blueprint completado:", blueprint);
    setCompletedBlueprint(blueprint);
  };

  const handleCloseVideo = () => {
    setCompletedBlueprint(null);
  };

  return (
    <div className="flex flex-col items-center gap-4 relative w-full h-full">
      <div className="flex w-full">
        <PartsPanel onPartSelect={setSelectedPart} />
      </div>

      <div className="relative w-[900px] h-[600px] border border-slate-700 rounded-xl shadow-inner overflow-hidden">
        <GameCanvas
          action={selectedPart}
          onBlueprintCompleted={handleBlueprintCompleted}
          paused={!!completedBlueprint}
        />

        {completedBlueprint && (
          <div className="absolute inset-0 bg-black/80 flex flex-col justify-center items-center z-50 transition-all duration-300">
            <iframe
              width="720"
              height="405"
              src={completedBlueprint.videoUrl}
              title={completedBlueprint.name}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="rounded-xl shadow-2xl border border-white/20"
            ></iframe>

            <button
              onClick={handleCloseVideo}
              className="mt-4 bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 rounded-lg shadow-lg"
            >
              Cerrar video
            </button>
          </div>
        )}
      </div>

      <div className="w-full mt-4">
        <BlueprintsPanel />
      </div>
    </div>
  );
}
