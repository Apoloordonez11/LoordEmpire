'use client';
import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { TorusKnot, MeshTransmissionMaterial } from '@react-three/drei';
import type { Mesh, PointLight } from 'three';
import { Vector3, Color } from 'three';

const TIER_COLORS: { [key: string]: Color } = {
  neophyte: new Color('#00ffff'), // Cyan
  catalyst: new Color('#00ff7f'), // Emerald Green
  symbiote: new Color('#ffd700'), // Gold/Amber
  apex: new Color('#ffffff'),     // White
  nexus: new Color('#ff0000'),      // Red
};
const DEFAULT_COLOR = new Color('#888888');

export function HeroCore({ hoveredTier }: { hoveredTier: string | null }) {
  const meshRef = useRef<Mesh>(null!);
  const lightRef = useRef<PointLight>(null!);
  const { viewport } = useThree();

  const targetColor = useMemo(() => {
    return hoveredTier && TIER_COLORS[hoveredTier] ? TIER_COLORS[hoveredTier] : DEFAULT_COLOR;
  }, [hoveredTier]);

  useFrame((state, delta) => {
    // Animate rotation
    meshRef.current.rotation.y += delta * 0.1;
    meshRef.current.rotation.x += delta * 0.05;

    // Animate color transition
    if (lightRef.current) {
      lightRef.current.color.lerp(targetColor, delta * 2);
    }
  });

  return (
    <group scale={viewport.width / 5}>
      <pointLight ref={lightRef} intensity={50} position={[0, 0, 0]} color={DEFAULT_COLOR} />
      <TorusKnot ref={meshRef} args={[1, 0.25, 256, 32]}>
        <MeshTransmissionMaterial
            backside
            samples={4}
            thickness={0.2}
            chromaticAberration={0.05}
            anisotropy={0.1}
            distortion={0.1}
            distortionScale={0.1}
            temporalDistortion={0.2}
            iridescence={1}
            iridescenceIOR={1}
            iridescenceThicknessMin={0}
            iridescenceThicknessMax={1000}
        />
      </TorusKnot>
    </group>
  );
}
