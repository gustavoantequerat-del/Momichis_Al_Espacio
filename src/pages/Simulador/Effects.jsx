import React from "react";
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";

export default function Effects() {
  return (
    <EffectComposer>
      <Bloom intensity={1.2} luminanceThreshold={0.3} />
      <Vignette eskil={false} offset={0.2} darkness={1.1} />
      <ChromaticAberration offset={[0.001, 0.001]} blendFunction={BlendFunction.NORMAL} />
    </EffectComposer>
  );
}
