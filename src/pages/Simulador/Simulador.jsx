import React, { useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import axios from "axios";
import Earth from "./Earth.jsx";

export default function App() {
  const [issData, setIssData] = useState(null);

  // 🚀 Obtener datos de la ISS cada 5 segundos
  useEffect(() => {
    const fetchISS = async () => {
      try {
        const res = await axios.get("https://api.wheretheiss.at/v1/satellites/25544");
        setIssData(res.data);
      } catch (err) {
        console.error("Error obteniendo datos de la ISS:", err);
      }
    };

    fetchISS();
    const interval = setInterval(fetchISS, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundColor: "black",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* 🌍 Escena 3D */}
      <Canvas camera={{ position: [0, 0, 4], fov: 60 }}>
        <directionalLight position={[5, 0, 5]} intensity={3.5} color="#ffffff" />
        <ambientLight intensity={0.3} />
        <Stars radius={300} depth={60} count={20000} factor={7} fade />
        <Earth />
        <OrbitControls enableZoom enablePan={false} rotateSpeed={0.6} />
      </Canvas>

      {/* 🧑‍🚀 Panel de datos estilo astronauta */}
      {issData && (
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            color: "#00ffcc",
            fontFamily: "monospace",
            background: "rgba(0, 0, 0, 0.5)",
            padding: "12px 18px",
            borderRadius: "10px",
            border: "1px solid #00ffcc",
            fontSize: "14px",
            backdropFilter: "blur(3px)",
          }}
        >
          <h2 style={{ margin: 0, color: "#fff", fontSize: "16px" }}>🛰️ ISS DATA</h2>
          <p>🌎 Latitud: {issData.latitude.toFixed(2)}°</p>
          <p>🌍 Longitud: {issData.longitude.toFixed(2)}°</p>
          <p>📏 Altitud: {issData.altitude.toFixed(2)} km</p>
          <p>⚡ Velocidad: {issData.velocity.toFixed(2)} km/h</p>
          <p>🕐 Timestamp: {new Date(issData.timestamp * 1000).toLocaleTimeString()}</p>
        </div>
      )}
    </div>
  );
}
























