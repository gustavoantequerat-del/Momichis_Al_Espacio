import React, { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

export default function Earth() {
  const earthRef = useRef();
  const cloudsRef = useRef();

  const [dayMap, nightMap, normalMap, cloudsMap] = useLoader(THREE.TextureLoader, [
  "/textures/earth_daymap.jpg",
  "/textures/earth_nightmap.jpg",
  "/textures/earth_normal.jpg",
  "/textures/earth_clouds.jpg",
]);


  useFrame(({ clock }) => {
    const elapsedTime = clock.getElapsedTime();
    earthRef.current.rotation.y = elapsedTime * 0.05;
    cloudsRef.current.rotation.y = elapsedTime * 0.05;
  });

  return (
    <group>
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[1.005, 64, 64]} />
        <meshPhongMaterial
          map={cloudsMap}
          opacity={0.4}
          depthWrite={false}
          transparent={true}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhongMaterial
          map={dayMap}
          normalMap={normalMap}
          specularMap={nightMap}
          shininess={5}
        />
      </mesh>
    </group>
  );
}
























