"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { Color, Group } from "three";

type OrbData = {
  position: [number, number, number];
  scale: number;
  color: Color;
};

function createOrbData(): OrbData[] {
  return Array.from({ length: 16 }, () => ({
    position: [Math.random() * 12 - 6, Math.random() * 7 - 3.2, Math.random() * 4 - 2] as [number, number, number],
    scale: 0.13 + Math.random() * 0.18,
    color: new Color(`hsl(${Math.random() * 80 + 210}, 85%, 77%)`),
  }));
}

function OrbField() {
  const group = useRef<Group>(null);
  const [orbs] = useState<OrbData[]>(createOrbData);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime / 16;
    }
  });

  return (
    <group ref={group}>
      {orbs.map((orb, index) => (
        <mesh key={index} position={orb.position} scale={orb.scale}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color={orb.color} transparent opacity={0.22} emissive={orb.color} emissiveIntensity={0.7} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-90">
      <div className="absolute -left-32 -top-24 h-72 w-72 rounded-full bg-[#a78bfa]/20 blur-3xl" />
      <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#f9a8d4]/20 blur-3xl" />
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }} className="h-full w-full">
        <ambientLight intensity={0.65} />
        <directionalLight intensity={0.7} position={[4, 4, 5]} />
        <OrbField />
      </Canvas>
    </div>
  );
}
