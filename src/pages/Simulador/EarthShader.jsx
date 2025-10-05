// EarthShader.js
import * as THREE from "three";
import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";

const EarthMaterial = shaderMaterial(
  // uniforms
  {
    dayMap: new THREE.Texture(),
    nightMap: new THREE.Texture(),
    normalMap: new THREE.Texture(),
    lightDir: new THREE.Vector3(1, 0, 0),
    exposure: 1.0,
  },
  // vertex shader
  `
  varying vec3 vNormal;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
  `,
  // fragment shader
  `
  uniform sampler2D dayMap;
  uniform sampler2D nightMap;
  uniform sampler2D normalMap;
  uniform vec3 lightDir;
  uniform float exposure;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    // Normal mapping (simple sample)
    vec3 N = normalize(vNormal);
    // compute N·L for lighting between -1 and 1
    float nl = dot(N, normalize(lightDir));
    // Night factor: 1 when fully night, 0 when fully day
    float nightFactor = pow(clamp(1.0 - nl, 0.0, 1.0), 1.6);

    vec3 dayColor = texture2D(dayMap, vUv).rgb;
    vec3 nightColor = texture2D(nightMap, vUv).rgb;

    // simulate slight ambient + lambert shading for day texture
    float diffuse = max(nl, 0.0) * 0.9 + 0.1;
    vec3 color = mix(dayColor * diffuse, nightColor, nightFactor);

    // Apply exposure for HDR-like effect
    color = vec3(1.0) - exp(-color * exposure);

    gl_FragColor = vec4(color, 1.0);
  }
  `
);

extend({ EarthMaterial });
export default EarthMaterial;
