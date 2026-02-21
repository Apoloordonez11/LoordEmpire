'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

export function GenesisCore() {
  const [tapped, setTapped] = useState(false);

  const handleTap = () => {
    setTapped(true);
    setTimeout(() => setTapped(false), 300);
  };

  return (
    <div className="flex justify-center items-center my-8">
      <motion.div
        onTap={handleTap}
        animate={{ scale: tapped ? [1, 1.2, 1] : 1 }}
        transition={{ duration: 0.3 }}
        className="relative w-48 h-48 rounded-full cursor-pointer"
        style={{ touchAction: 'none' }}
      >
        {/* Outer Glow */}
        <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl animate-pulse" />
        {/* Core */}
        <div className="absolute inset-2 bg-background rounded-full border-2 border-primary/50 flex items-center justify-center">
           <div className="w-40 h-40 bg-card rounded-full border-2 border-accent/30 overflow-hidden">
               <div className="w-full h-full relative">
                    <div className="absolute top-0 left-1/2 w-1/2 h-1/2 bg-primary/20 rounded-full -translate-x-1/2 blur-xl"/>
                    <div className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-accent/10 rounded-full blur-lg"/>
               </div>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
