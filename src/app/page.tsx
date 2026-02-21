'use client';

import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { QuantumVortex } from '@/components/3d/QuantumVortex';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

function Scene() {
  const scrollRef = useRef(document.documentElement);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start start', 'end end'],
  });
  const { camera } = useThree();

  useFrame(() => {
    const newZ = 5 - scrollYProgress.get() * 12;
    camera.position.z = newZ;
  });

  return <QuantumVortex />;
}

const Pillar = ({
  title,
  text,
  opacity,
}: {
  title: string;
  text: string;
  opacity: any;
}) => (
  <motion.div
    style={{ opacity }}
    className="h-screen flex flex-col items-center justify-center text-center p-8 sticky top-0"
  >
    <div className="max-w-3xl bg-black/30 backdrop-blur-sm p-8 rounded-lg">
      <h2 className="text-3xl md:text-5xl font-bold text-cyan-300 mb-4">{title}</h2>
      <p className="text-lg md:text-2xl text-slate-200">{text}</p>
    </div>
  </motion.div>
);

export default function GenesisHomePage() {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start start', 'end end'],
  });

  const hookOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const pillar1Opacity = useTransform(scrollYProgress, [0.15, 0.3, 0.45], [0, 1, 0]);
  const pillar2Opacity = useTransform(scrollYProgress, [0.45, 0.6, 0.75], [0, 1, 0]);
  const pillar3Opacity = useTransform(scrollYProgress, [0.75, 0.9, 1.0], [0, 1, 0]);
  const finalOpacity = useTransform(scrollYProgress, [0.95, 1.0], [0, 1]);

  const handleScrollClick = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <div className="fixed top-0 left-0 w-full h-screen -z-10">
        <Suspense fallback={<div className="bg-black w-full h-full" />}>
          <Canvas>
            <Scene />
          </Canvas>
        </Suspense>
      </div>

      <div ref={scrollRef} className="relative z-10 text-white" style={{ height: '500vh' }}>
        {/* Section 1: Hook */}
        <motion.div
          style={{ opacity: hookOpacity }}
          className="h-screen flex flex-col items-center justify-center text-center p-4 sticky top-0"
        >
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-shadow-glow">
            OWN THE FUTURE.
          </h1>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-cyan-400 text-shadow-glow-primary">
            DON'T JUST RENT IT.
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-slate-300">La infraestructura de tu Soberanía Tecnológica.</p>
          <Button
            onClick={handleScrollClick}
            variant="ghost"
            className="mt-12 text-lg text-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-300 animate-pulse"
          >
            INICIAR SECUENCIA <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </motion.div>

        {/* Pillars */}
        <Pillar
          title="PILLAR I: SOBERANÍA ABSOLUTA"
          text="No alquilamos código. Forjamos el sistema nervioso central de tu imperio. Software a medida con latencia cero."
          opacity={pillar1Opacity}
        />
        <Pillar
          title="PILLAR II: CATALIZADOR NEURONAL"
          text="Integración de IA hiper-específica. Tus datos no alimentan corporaciones externas; construyen tu propia mente colmena."
          opacity={pillar2Opacity}
        />
        <Pillar
          title="PILLAR III: SIMBIOSIS FÍSICA"
          text="El código se hace carne. Control robótico y telemetría en tiempo real. La latencia es la muerte; nosotros somos la velocidad de la luz."
          opacity={pillar3Opacity}
        />

        {/* Section 5: Final CTA */}
        <motion.div
          style={{ opacity: finalOpacity }}
          className="h-screen flex flex-col items-center justify-center text-center p-8 sticky top-0"
        >
          <div className="max-w-4xl">
            <h2 className="text-2xl md:text-4xl font-bold text-slate-200 mb-8">La élite tecnológica ya no es un club cerrado por el capital, sino por la visión. ¿Estás listo para trascender?</h2>
            <Button
                onClick={() => router.push('/select-tier')}
                size="lg"
                className="text-lg font-bold bg-cyan-500/90 text-black hover:bg-cyan-400 rounded-full px-10 py-6 shadow-[0_0_20px_hsl(var(--primary)/0.8)] hover:shadow-[0_0_30px_hsl(var(--primary))] transition-all duration-300"
            >
              ACCEDER AL NEXUS
            </Button>
          </div>
        </motion.div>
      </div>

      <style jsx global>{`
        body {
          background-color: #000;
        }
        .text-shadow-glow {
          text-shadow: 0 0 8px rgba(255, 255, 255, 0.3);
        }
        .text-shadow-glow-primary {
          text-shadow: 0 0 15px hsla(var(--primary), 0.8), 0 0 25px hsla(var(--primary), 0.5);
        }
      `}</style>
    </>
  );
}
