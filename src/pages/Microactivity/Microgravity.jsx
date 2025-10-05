import React, { useState } from "react";
import PartsPanel from "../../components/microgravity/PartsPanel";
import GameCanvas from "../../components/microgravity/GameCanvas";
import BlueprintsPanel from "../../components/microgravity/BlueprintsPanel";

export default function Microgravity() {
  const [selectedPart, setSelectedPart] = useState(null);
  const [activeBlueprint, setActiveBlueprint] = useState(null);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "22% 1fr 26%",
        height: "100vh",
        width: "100vw",
        backgroundColor: "#0f172a",
        color: "white",
        overflow: "hidden",
      }}
    >
      {/* 🧩 Panel izquierdo */}
      <div
        style={{
          borderRight: "2px solid #1e293b",
          padding: "1rem",
          overflowY: "auto",
          background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
        }}
      >
        <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem", fontWeight: "600", textAlign: "center" }}>
          Piezas disponibles
        </h2>
        <PartsPanel onPartSelect={(part) => setSelectedPart(part)} />
      </div>

      {/* 🚀 Zona central */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#020617",
          padding: "1rem",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "95%",
            maxWidth: "950px",
            maxHeight: "650px",
            backgroundColor: "#0f172a",
            border: "2px solid #334155",
            borderRadius: "12px",
            boxShadow: "0 0 20px rgba(255,255,255,0.05)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <GameCanvas action={selectedPart} onBlueprintCompleted={setActiveBlueprint} />

          {/* 🎥 Overlay de video NASA */}
          {activeBlueprint && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                zIndex: 50,
              }}
            >
              <iframe
                width="800"
                height="450"
                src={activeBlueprint.videoUrl}
                title={activeBlueprint.name}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ borderRadius: "12px", boxShadow: "0 0 20px rgba(255,255,255,0.3)" }}
              />
              <button
                onClick={() => setActiveBlueprint(null)}
                style={{
                  marginTop: "1rem",
                  padding: "0.5rem 1rem",
                  backgroundColor: "#38bdf8",
                  borderRadius: "8px",
                  fontWeight: "600",
                  color: "#0f172a",
                }}
              >
                ✖️ Cerrar video
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 📘 Panel derecho */}
      <div
        style={{
          borderLeft: "2px solid #1e293b",
          background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <h2 style={{ fontSize: "1.25rem", margin: "1rem", fontWeight: "600", textAlign: "center" }}>
          Planillas NASA
        </h2>
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "1rem",
            background: "#1e293b",
            borderRadius: "10px",
            margin: "0 1rem 1rem 1rem",
            boxShadow: "inset 0 0 10px rgba(255,255,255,0.05)",
          }}
        >
          <BlueprintsPanel />
        </div>
      </div>
    </div>
  );
}
