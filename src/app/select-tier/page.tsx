'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, BrainCircuit, Bot, Crown, ChevronsRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { HeroCore } from '@/components/3d/HeroCore';

const tiers = [
  { id: 'neophyte', name: 'Neophyte', description: 'Custom Software', icon: Sparkles, color: 'cyan', price: 999 },
  { id: 'catalyst', name: 'Catalyst', description: 'Predictive AI', icon: BrainCircuit, color: 'emerald', price: 4999 },
  { id: 'symbiote', name: 'Symbiote', description: 'Robotics Telemetry', icon: Bot, color: 'amber', price: 9999 },
  { id: 'apex', name: 'Apex', description: 'AGI Infrastructure', icon: Crown, color: 'slate', price: 24999 },
];

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
    },
  }),
};

const hoverVariants = {
    rest: {
        y: 0,
        boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.2)",
    },
    hover: {
        y: -5,
        boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.4)",
    }
}

function TierCard({ tier, index }: { tier: any; index: number }) {
  const router = useRouter();

  const colorClasses: { [key: string]: string } = {
    cyan: 'border-cyan-500/50 hover:border-cyan-400 text-cyan-400 shadow-cyan-500/10',
    emerald: 'border-emerald-500/50 hover:border-emerald-400 text-emerald-400 shadow-emerald-500/10',
    amber: 'border-amber-500/50 hover:border-amber-400 text-amber-400 shadow-amber-500/10',
    slate: 'border-slate-500/50 hover:border-slate-400 text-slate-400 shadow-slate-500/10',
  };

  const glowClasses: { [key: string]: string } = {
    cyan: 'hover:shadow-cyan-500/30',
    emerald: 'hover:shadow-emerald-500/30',
    amber: 'hover:shadow-amber-500/30',
    slate: 'hover:shadow-slate-500/30',
  };

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      onClick={() => router.push(`/login?tier=${tier.id}`)}
      className="cursor-pointer"
    >
      <motion.div
        variants={hoverVariants}
        className={cn(
          'h-full group relative overflow-hidden rounded-2xl border bg-black/30 p-6 backdrop-blur-lg transition-all duration-300',
          colorClasses[tier.color],
          glowClasses[tier.color],
          'shadow-lg hover:shadow-2xl'
        )}
        style={{ perspective: '1000px' }}
      >
        <div className="flex flex-col h-full">
            <tier.icon className="w-10 h-10 mb-4" />
            <h3 className="text-2xl font-bold text-slate-100">{tier.name}</h3>
            <p className="text-sm font-inter text-slate-300">{tier.description}</p>
            <div className="mt-auto pt-8">
                <p className="text-3xl font-bold text-white">${tier.price.toLocaleString()}<span className="text-base font-normal text-slate-400">/mo</span></p>
                <div className="flex items-center text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    SELECT TO INITIALIZE <ChevronsRight className="w-4 h-4 ml-1" />
                </div>
            </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function SelectTierPage() {
  return (
    <>
    <div className="fixed top-0 left-0 w-full h-screen -z-10 opacity-30">
        <Suspense fallback={null}>
          <Canvas>
            <HeroCore hoveredTier={null} />
          </Canvas>
        </Suspense>
      </div>
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center justify-center relative">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-6xl font-bold text-slate-100">Initiation Chamber</h1>
        <p className="text-lg text-slate-400 mt-2 font-inter">Select your Empire's foundation.</p>
      </motion.div>

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {tiers.map((tier, i) => (
          <TierCard key={tier.id} tier={tier} index={i} />
        ))}
      </div>
    </div>
    </>
  );
}
