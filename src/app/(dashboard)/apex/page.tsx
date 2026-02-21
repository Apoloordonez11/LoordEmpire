'use client';
import { useAuthGuard } from '@/hooks/use-auth-guard';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Dodecahedron, useMatcapTexture } from '@react-three/drei';
import { useRef } from 'react';
import type { Mesh } from 'three';

function NeuralNode() {
  const meshRef = useRef<Mesh>(null!);
  const [matcap] = useMatcapTexture('C7C0AC_2E2A22_787566_545245');

  useFrame((_state, delta) => {
    if (meshRef.current) {
        meshRef.current.rotation.x += delta * 0.1;
        meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <Dodecahedron ref={meshRef} args={[1.5]}>
      <meshMatcapMaterial matcap={matcap} />
    </Dodecahedron>
  );
}

function NeuralNetwork() {
    return (
        <Canvas>
            <NeuralNode />
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
    )
}

function ApexDashboard() {
  return (
     <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-foreground text-background p-8 rounded-lg"
    >
      <h1 className="text-4xl font-bold">Apex Schema</h1>
      <p className="text-background/80 mt-2 font-inter">Architect of the digital mind. The neural network awaits your command.</p>
       <div className="mt-8 p-6 border border-background/20 rounded-md">
            <h3 className="font-bold mb-2">Neural Topology Viewer</h3>
            <div className="h-80 rounded-md overflow-hidden">
              <NeuralNetwork />
            </div>
       </div>
    </motion.div>
  );
}

export default function ApexPage() {
    const { loading } = useAuthGuard('apex');

    if (loading) {
        return <div className="text-center text-muted-foreground">Authorizing Access Level: Apex...</div>;
    }
    
    return <ApexDashboard />;
}
