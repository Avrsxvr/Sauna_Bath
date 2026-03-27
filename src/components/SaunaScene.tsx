"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Environment,
  ContactShadows,
  OrbitControls,
  useGLTF,
  Html,
  Center,
  Bounds,
} from "@react-three/drei";

function SaunaModel() {
  const { scene } = useGLTF("/models/sauna_free_download.glb");
  return (
    <Center top>
      <primitive object={scene} />
    </Center>
  );
}

// Prefetch the model
useGLTF.preload("/models/sauna_free_download.glb");

function Loader() {
  return (
    <Html center>
      <div className="text-white text-sm tracking-widest uppercase">
        Loading...
      </div>
    </Html>
  );
}

export default function SaunaScene() {
  return (
    <div className="w-full h-full cursor-grab active:cursor-grabbing">
      {/* 
        No hard-coded camera position — Bounds auto-fits the camera 
        to the model bounding box on first load. 
        margin={1.2} gives a 20% breathing room around the model.
      */}
      <Canvas shadows dpr={[1, 2]} camera={{ fov: 45 }}>
        <Suspense fallback={<Loader />}>
          {/* HDRI Environment for realistic lighting and reflections */}
          <Environment preset="apartment" background blur={0.5} />

          {/* Bounds auto-fits camera to the model on mount */}
          <Bounds fit clip observe margin={1.2}>
            <SaunaModel />
          </Bounds>

          {/* Soft floor shadow */}
          <ContactShadows
            position={[0, 0, 0]}
            opacity={0.6}
            scale={30}
            blur={2.5}
            far={20}
          />

          <OrbitControls
            enablePan={false}
            makeDefault
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 2}
            minDistance={1}
            maxDistance={100}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
