'use client';

import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X, Zap } from 'lucide-react';
import { Text, Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';

function TechTreeScene({ onNodeClick }: { onNodeClick: (tier: string) => void }) {
  // Simple scene for the tech tree
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />
      
      {/* Neophyte Node */}
      <group position={[0, -2, 0]}>
        <Sphere args={[0.5, 32, 32]}>
          <meshStandardMaterial color="hsl(var(--primary))" emissive="hsl(var(--primary))" emissiveIntensity={0.5} />
        </Sphere>
        <Text position={[0, -1, 0]} fontSize={0.3} color="white" anchorX="center" anchorY="middle">Neophyte</Text>
        <Text position={[0, -1.3, 0]} fontSize={0.2} color="hsl(var(--primary))" anchorX="center" anchorY="middle">Active</Text>
      </group>

      {/* Catalyst Node */}
      <group position={[0, 1.5, 0]} onClick={() => onNodeClick('catalyst')} onPointerOver={(e) => (e.object.parent.scale.set(1.1, 1.1, 1.1), document.body.style.cursor = 'pointer')} onPointerOut={(e) => (e.object.parent.scale.set(1, 1, 1), document.body.style.cursor = 'auto')}>
        <Sphere args={[0.7, 32, 32]}>
          <meshStandardMaterial color="hsl(140, 100%, 40%)" emissive="hsl(140, 100%, 40%)" emissiveIntensity={0.7} toneMapped={false} />
        </Sphere>
        <Text position={[0, -1.2, 0]} fontSize={0.4} color="white" anchorX="center" anchorY="middle">Catalyst</Text>
        <Text position={[0, -1.6, 0]} fontSize={0.25} color="hsl(140, 100%, 40%)" anchorX="center" anchorY="middle">Predictive AI</Text>
        <pointLight position={[0,0,0]} color="hsl(140, 100%, 40%)" distance={5} intensity={5} />
      </group>

      {/* Symbiote Node */}
      <group position={[0, 5, 0]}>
        <Sphere args={[0.6, 32, 32]}>
          <meshStandardMaterial color="hsl(45, 100%, 50%)" emissive="hsl(45, 100%, 50%)" emissiveIntensity={0.3} fog={true} />
        </Sphere>
        <Text position={[0, -1.1, 0]} fontSize={0.3} color="grey" anchorX="center" anchorY="middle">Symbiote</Text>
        <Text position={[0, -1.4, 0]} fontSize={0.2} color="grey" anchorX="center" anchorY="middle">Robotics</Text>
      </group>

      {/* Lines */}
      <Line points={[[0, -1.5, 0], [0, 0.8, 0]]} color="hsl(var(--primary) / 0.5)" lineWidth={2} />
      <Line points={[[0, 2.2, 0], [0, 4.4, 0]]} color="grey" lineWidth={1} dashed={true} dashScale={10} />

      <fog attach="fog" args={['#000', 6, 10]} />
    </>
  );
}

function UpsellModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-lg"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative w-full max-w-lg rounded-2xl border border-emerald-500/50 bg-background/70 p-8 shadow-2xl shadow-emerald-500/20"
        onClick={(e) => e.stopPropagation()}
      >
        <Button variant="ghost" size="icon" className="absolute top-4 right-4" onClick={onClose}><X className="h-4 w-4" /></Button>
        <div className="text-center">
            <Zap className="mx-auto h-12 w-12 text-emerald-400" />
            <h2 className="mt-4 text-3xl font-bold text-foreground">UNLOCK PREDICTIVE AI</h2>
            <p className="mt-2 text-emerald-400/80 font-inter">Accelerate your Empire's growth.</p>

            <div className="my-8 rounded-lg border border-border/50 bg-background/50 p-4">
                <p className="font-mono text-sm text-muted-foreground">GHOST METRIC</p>
                <p className="text-4xl font-bold text-emerald-300">+340%</p>
                <p className="text-sm text-muted-foreground">Expected Efficiency</p>
            </div>

            <Button size="lg" className="w-full h-14 text-lg bg-emerald-500/90 text-black hover:bg-emerald-400 rounded-lg shadow-[0_0_20px_hsl(140,70%,40%)] hover:shadow-2xl transition-all">
                AUTHORIZE UPGRADE [$4,999/mo]
            </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function TechTreePage() {
  const [showModal, setShowModal] = useState(false);

  const handleNodeClick = (tier: string) => {
    if (tier === 'catalyst') {
      setShowModal(true);
    }
  };

  return (
    <div className="w-full h-[calc(100vh-4rem)] relative">
      <Canvas camera={{ position: [0, 2, 8], fov: 50 }}>
        <Suspense fallback={null}>
          <TechTreeScene onNodeClick={handleNodeClick} />
        </Suspense>
      </Canvas>
      <AnimatePresence>
        {showModal && <UpsellModal onClose={() => setShowModal(false)} />}
      </AnimatePresence>
       <div className="pointer-events-none absolute top-8 left-1/2 -translate-x-1/2 text-center">
          <h1 className="text-4xl font-bold text-foreground">Tech Tree</h1>
          <p className="text-muted-foreground">Visualize your Empire's potential.</p>
       </div>
    </div>
  );
}
