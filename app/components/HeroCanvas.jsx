"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Environment, MeshDistortMaterial } from "@react-three/drei";
import { design } from "../content";

function FloatingShape() {
  const colors = design.colors || {};
  
  return (
    <Float speed={2.5} rotationIntensity={1.5} floatIntensity={1.5}>
      <mesh>
        <dodecahedronGeometry args={[1.2]} />
        <MeshDistortMaterial
          color={colors.primary || "#8b5cf6"}
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0.2}
          metalness={0.8}
          emissive={colors.secondary || "#ec4899"}
          emissiveIntensity={0.5}
        />
      </mesh>
    </Float>
  );
}

export default function HeroCanvas() {
  const colors = design.colors || {};
  
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-60">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <color attach="background" args={[colors.background || "#0f172a"]} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <FloatingShape />
        <Environment preset="city" />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          autoRotate 
          autoRotateSpeed={0.8} 
        />
      </Canvas>
    </div>
  );
}
