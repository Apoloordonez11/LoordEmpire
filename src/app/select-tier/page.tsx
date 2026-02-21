'use client';

import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BrainCircuit, Bot, Crown, AlertTriangle, ChevronsRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { HeroCore } from '@/components/3d/HeroCore';

const tiers = [
  { id: 'neophyte', name: 'Neophyte', description: 'Custom Architecture', icon: Sparkles, color: 'cyan', techText: '[ INITIALIZING... ] Zero-Latency Microservices | Scalable Edge Compute | Immutable Infrastructure.' },
  { id: 'catalyst', name: 'Catalyst', description: 'Predictive AI', icon: BrainCircuit, color: 'emerald', techText: '[ NEURAL LINK ACTIVE... ] Machine Learning Ops | Generative Data Pipelines | Predictive Market Modeling.' },
  { id: 'symbiote', name: 'Symbiote', description: 'Autonomous Robotics', icon: Bot, color: 'amber', techText: '[ SENSORS ONLINE... ] Kinematic Telemetry | Zero-Lag Hardware Control | Synthetic Environment Training.' },
  { id: 'apex', name: 'Apex', description: 'AGI Path', icon: Crown, color: 'slate', techText: '[ COGNITION SYNTHESIS... ] Autonomous Reasoning Modules | Enterprise Hive-Mind | Unrestricted API.' },
  { id: 'nexus', name: 'Danger Soul', description: 'UNAUTHORIZED ACCESS', icon: AlertTriangle, color: 'red', techText: '[ ROOT OVERRIDE... ] SYSTEM NEUTRALIZATION | GOD MODE.' },
];

const cardVariants = {
  initial: { opacity: 0, y: 30, scale: 0.95 },
  animate: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      type: 'spring',
      stiffness: 100,
      damping: 12,
    },
  }),
};

const hoverVariants = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: "0px 5px 20px rgba(0, 0, 0, 0.3)",
  },
  hover: {
    y: -10,
    scale: 1.05,
    boxShadow: "0px 15px 40px rgba(0, 0, 0, 0.5)",
  }
}

function TechText({ text }: { text: string }) {
    const [displayedText, setDisplayedText] = useState('');
  
    useEffect(() => {
      setDisplayedText('');
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedText(prev => prev + text[i]);
        i++;
        if (i >= text.length) {
          clearInterval(interval);
        }
      }, 20);
      return () => clearInterval(interval);
    }, [text]);
  
    return <p className="font-mono text-xs text-left h-12">{displayedText}<span className="animate-ping">_</span></p>;
}


function TierCard({ tier, index, onHover }: { tier: any; index: number; onHover: (tierId: string | null) => void }) {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);

  const colorClasses: { [key: string]: string } = {
    cyan: 'border-cyan-500/50 hover:border-cyan-400 text-cyan-400 shadow-cyan-500/10',
    emerald: 'border-emerald-500/50 hover:border-emerald-400 text-emerald-400 shadow-emerald-500/10',
    amber: 'border-amber-500/50 hover:border-amber-400 text-amber-400 shadow-amber-500/10',
    slate: 'border-slate-500/50 hover:border-slate-400 text-slate-400 shadow-slate-500/10',
    red: 'border-red-500/50 hover:border-red-400 text-red-400 shadow-red-500/10 animate-pulse-slow',
  };

  const glowClasses: { [key: string]: string } = {
    cyan: 'hover:shadow-[0_0_20px] hover:shadow-cyan-500/40',
    emerald: 'hover:shadow-[0_0_20px] hover:shadow-emerald-500/40',
    amber: 'hover:shadow-[0_0_20px] hover:shadow-amber-500/40',
    slate: 'hover:shadow-[0_0_20px] hover:shadow-slate-500/40',
    red: 'hover:shadow-[0_0_20px] hover:shadow-red-500/40 hover:animate-pulse',
  };

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      onHoverStart={() => { setIsHovered(true); onHover(tier.id); }}
      onHoverEnd={() => { setIsHovered(false); onHover(null); }}
      onClick={() => router.push(`/login?tier=${tier.id}`)}
      className="cursor-pointer h-full"
    >
      <motion.div
        variants={hoverVariants}
        className={cn(
          'h-full group relative overflow-hidden rounded-2xl border bg-black/50 p-6 backdrop-blur-lg transition-all duration-300 flex flex-col',
          colorClasses[tier.color],
          glowClasses[tier.color],
          'shadow-lg hover:shadow-2xl'
        )}
      >
        <tier.icon className="w-10 h-10 mb-4" />
        <h3 className={cn("text-2xl font-bold", tier.id === 'nexus' && 'text-red-500')}>{tier.name}</h3>
        <p className="text-sm font-inter text-slate-300 flex-grow">{tier.description}</p>
        
        <div className="mt-4 h-12">
            <AnimatePresence>
            {isHovered && <TechText text={tier.techText} />}
            </AnimatePresence>
        </div>

        <div className="flex items-center text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            SELECT TO INITIALIZE <ChevronsRight className="w-4 h-4 ml-1" />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function SelectTierPage() {
  const [hoveredTier, setHoveredTier] = useState<string | null>(null);
  
  return (
    <>
      <div className="fixed top-0 left-0 w-full h-screen -z-10 opacity-40">
        <Suspense fallback={null}>
          <Canvas>
            <HeroCore hoveredTier={hoveredTier} />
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
          <h1 className="text-4xl md:text-6xl font-bold text-slate-100">Capability Matrix</h1>
          <p className="text-lg text-slate-400 mt-2 font-inter">Select your Empire's foundation.</p>
        </motion.div>

        <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {tiers.map((tier, i) => (
            <TierCard key={tier.id} tier={tier} index={i} onHover={setHoveredTier} />
          ))}
        </div>
      </div>
    </>
  );
}
