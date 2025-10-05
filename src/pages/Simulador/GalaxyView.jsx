import React, { useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

// 🚀 Tierra
function Earth() {
  const earthRef = useRef();
  const cloudsRef = useRef();
  const atmosphereRef = useRef();
  const [textures, setTextures] = useState({});

  // Cargar texturas con fallback
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    const paths = {
      dayMap: "/textures/earth_daymap.jpg",
      nightMap: "/textures/earth_nightmap.jpg",
      cloudsMap: "/textures/earth_clouds.jpg",
      normalMap: "/textures/earth_normal.jpg",
    };

    const result = {};
    const promises = Object.entries(paths).map(([key, path]) => {
      return new Promise((resolve) => {
        loader.load(
          path,
          (texture) => {
            result[key] = texture;
            resolve();
          },
          undefined,
          () => {
            console.warn(`⚠️ No se encontró ${path}`);
            resolve(); // continúa aunque falle
          }
        );
      });
    });

    Promise.all(promises).then(() => setTextures(result));
  }, []);

  useFrame(() => {
    if (earthRef.current) earthRef.current.rotation.y += 0.0005;
    if (cloudsRef.current) cloudsRef.current.rotation.y += 0.0006;
    if (atmosphereRef.current) atmosphereRef.current.rotation.y += 0.0005;
  });

  return (
    <group>
      {/* 🌍 Tierra */}
      <mesh ref={earthRef} receiveShadow castShadow>
        <sphereGeometry args={[40, 64, 64]} />
        <meshStandardMaterial
          {...(textures.dayMap ? { map: textures.dayMap } : {})}
          {...(textures.normalMap ? { normalMap: textures.normalMap } : {})}
          roughness={1}
          metalness={0.1}
          color={textures.dayMap ? "white" : "#225588"}
        />
      </mesh>

      {/* 🌃 Luces nocturnas */}
      {textures.nightMap && (
        <mesh>
          <sphereGeometry args={[40.02, 64, 64]} />
          <meshBasicMaterial
            map={textures.nightMap}
            blending={THREE.AdditiveBlending}
            transparent
            opacity={0.8}
          />
        </mesh>
      )}

      {/* ☁️ Nubes */}
      {textures.cloudsMap && (
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[40.3, 64, 64]} />
          <meshPhongMaterial
            map={textures.cloudsMap}
            transparent
            opacity={0.4}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* 💨 Atmósfera */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[41, 64, 64]} />
        <meshPhongMaterial
          color="#3399ff"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

// 🌞 Sol + luz direccional
function MovingSun() {
  const sunRef = useRef();
  const lightRef = useRef();
  const angleRef = useRef(0);

  useFrame(() => {
    angleRef.current += 0.001;
    const x = 200 * Math.cos(angleRef.current);
    const z = 200 * Math.sin(angleRef.current);

    if (sunRef.current) sunRef.current.position.set(x, 0, z);
    if (lightRef.current) {
      lightRef.current.position.set(x, 0, z);
      lightRef.current.target.position.set(0, 0, 0);
      lightRef.current.target.updateMatrixWorld();
    }
  });

  return (
    <>
      {/* Sol visible */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[18, 64, 64]} />
        <meshBasicMaterial color="yellow" />
      </mesh>

      {/* Luz solar direccional */}
      <directionalLight
        ref={lightRef}
        intensity={3}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
    </>
  );
}

export default function GalaxyView() {
  THREE.ColorManagement.enabled = false;

  return (
    <div style={{ width: "100vw", height: "100vh", background: "black" }}>
      <Canvas shadows camera={{ position: [0, 60, 150], fov: 60 }}>
        {/* 🪐 Controles con el mouse */}
        <OrbitControls enableZoom={true} enablePan={true} />

        {/* 🌌 Fondo de estrellas */}
        <Stars radius={400} depth={60} count={8000} factor={4} fade />

        {/* 🌍 Tierra */}
        <Earth />

        {/* 🌞 Sol y su luz */}
        <MovingSun />

        {/* Luz ambiental suave */}
        <ambientLight intensity={0.2} />
      </Canvas>
    </div>
  );
}






