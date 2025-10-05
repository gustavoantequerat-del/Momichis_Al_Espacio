import React, { useState, useEffect } from "react";

export default function HUD() {
  const [data, setData] = useState({
    altitude: 408,
    velocity: 7.68,
    pitch: 0,
    roll: 0,
    yaw: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => ({
        ...prev,
        pitch: (prev.pitch + 0.5) % 360,
        roll: (prev.roll + 0.7) % 360,
        yaw: (prev.yaw + 0.6) % 360,
      }));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "absolute",
        bottom: "40px",
        right: "40px",
        backgroundColor: "rgba(0,255,255,0.05)",
        border: "2px solid cyan",
        borderRadius: "15px",
        padding: "20px 30px",
        color: "cyan",
        fontFamily: "monospace",
        boxShadow: "0 0 20px cyan",
      }}
    >
      <h3 style={{ color: "white", marginBottom: "10px" }}>🛰️ Telemetría</h3>
      <p>Altitud: {data.altitude.toFixed(1)} km</p>
      <p>Velocidad: {data.velocity.toFixed(2)} km/s</p>
      <p>Pitch: {data.pitch.toFixed(2)}°</p>
      <p>Roll: {data.roll.toFixed(2)}°</p>
      <p>Yaw: {data.yaw.toFixed(2)}°</p>
    </div>
  );
}





