'use client';
import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron, PointLight } from '@react-three/drei';
import { motion } from 'framer-motion';
import type { Mesh } from 'three';

function Core3D() {
  const meshRef = useRef<Mesh>(null!);
  const [isTapped, setIsTapped] = useState(false);

  useFrame((state, delta) => {
    const speed = isTapped ? 4 : 0.2;
    meshRef.current.rotation.y += delta * speed;
    meshRef.current.rotation.x += delta * speed * 0.5;
  });

  const handleTap = () => {
    setIsTapped(true);
    setTimeout(() => setIsTapped(false), 200);
  };

  return (
    <group onClick={handleTap}>
        <motion.mesh
            ref={meshRef}
            animate={{ scale: isTapped ? [1, 1.3, 1] : 1 }}
            transition={{ duration: 0.3 }}
        >
            <Icosahedron args={[2, 4]}>
                <meshStandardMaterial
                    color="hsl(210 100% 80%)"
                    metalness={0.6}
                    roughness={0.2}
                    wireframe
                />
            </Icosahedron>
        </motion.mesh>
        <PointLight position={[0, 0, 0]} intensity={150} color="hsl(var(--primary))" distance={5} />
    </group>
  );
}


export function GenesisCore() {
  return (
    <div className="flex justify-center items-center h-56 w-full cursor-pointer" style={{ touchAction: 'none' }}>
        <Suspense fallback={
             <div className="w-48 h-48 rounded-full bg-primary/10 animate-pulse" />
        }>
            <Canvas camera={{ position: [0, 0, 5.5] }}>
                <ambientLight intensity={0.2} />
                <Core3D />
            </Canvas>
        </Suspense>
    </div>
  );
}
