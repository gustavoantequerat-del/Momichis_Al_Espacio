import React from "react";
import { Stars } from "@react-three/drei";

export default function Galaxy() {
  return <Stars radius={300} depth={80} count={20000} factor={6} />;
}

