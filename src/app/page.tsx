'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Cpu } from 'lucide-react';

const tiers = [
    {
        name: 'Neophyte',
        tagline: 'The Foundation',
        marketPrice: '5,000',
        loordPrice: '99',
        color: 'border-accent',
        glow: 'hover:shadow-[0_0_20px_hsl(var(--accent))]'
    },
    {
        name: 'Catalyst',
        tagline: 'Data Weaver',
        marketPrice: '25,000',
        loordPrice: '499',
        color: 'border-chart-2',
        glow: 'hover:shadow-[0_0_20px_hsl(var(--chart-2))]'

    },
    {
        name: 'Symbiote',
        tagline: 'Robotic Harmony',
        marketPrice: '100,000',
        loordPrice: '1,999',
        color: 'border-primary',
        glow: 'hover:shadow-[0_0_20px_hsl(var(--primary))]'
    },
    {
        name: 'Apex',
        tagline: 'Mind Architect',
        marketPrice: '500,000+',
        loordPrice: 'Custom',
        color: 'border-foreground',
        glow: 'hover:shadow-[0_0_20px_hsl(var(--foreground))]'
    },
];

function PlaceholderHeroCore() {
    return (
        <motion.div 
            animate={{ rotate: 360 }}
            transition={{ ease: "linear", duration: 20, repeat: Infinity }}
            className="w-96 h-96 flex items-center justify-center"
        >
            <Cpu className="w-64 h-64 text-primary/50" />
        </motion.div>
    );
}

export default function GamifiedHomePage() {
    const router = useRouter();

    return (
        <div className="bg-background text-foreground overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative h-screen w-screen flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
                   <PlaceholderHeroCore />
                </div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="relative z-10 text-center"
                >
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tighter">
                        OWN THE FUTURE.
                    </h1>
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-primary">
                        DON'T JUST RENT IT.
                    </h1>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-12"
                    >
                        <Button
                            onClick={() => router.push('/login')}
                            size="lg"
                            className="text-lg font-bold bg-primary/90 text-primary-foreground hover:bg-primary rounded-full px-10 py-6 shadow-[0_0_20px_hsl(var(--primary)/0.8)] hover:shadow-[0_0_30px_hsl(var(--primary))] transition-all duration-300"
                        >
                            INITIALIZE YOUR EMPIRE
                            <ArrowRight className="ml-2" />
                        </Button>
                    </motion.div>
                </motion.div>
            </section>

            {/* Tech Tree Section */}
            <section className="relative min-h-screen w-screen bg-background py-20 px-4 md:px-8 flex flex-col items-center justify-center">
                 <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-6xl font-bold">Your Ascension Path</h2>
                    <p className="text-muted-foreground mt-4 text-lg">Military-grade DeepTech, gamified for you. This is your skill tree.</p>
                </div>
                <div className="w-full max-w-7xl">
                    <div className="hidden md:block relative w-full h-1 bg-border/50 my-12"></div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:-mt-[5.5rem]">
                        {tiers.map((tier, index) => (
                            <motion.div
                                key={tier.name}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative"
                            >
                                <div className="hidden md:flex flex-col items-center">
                                    <div className="w-1 h-8 bg-border/50"></div>
                                    <div className={`w-6 h-6 rounded-full bg-background border-2 ${tier.color} flex items-center justify-center`}>
                                        <Zap className="w-3 h-3 text-current"/>
                                    </div>
                                </div>
                                <motion.div
                                    whileHover={{ y: -10, scale: 1.03 }}
                                    className={`mt-4 md:mt-8 p-6 bg-card/50 backdrop-blur-sm border-2 ${tier.color} rounded-xl transition-shadow duration-300 ${tier.glow}`}
                                >
                                    <h3 className="text-2xl font-bold text-center">{tier.name}</h3>
                                    <p className="text-muted-foreground text-center text-sm mb-4">{tier.tagline}</p>
                                    
                                    <div className="my-6 text-center">
                                        <p className="text-sm text-red-500 line-through">
                                            Market: ${tier.marketPrice}/mo
                                        </p>
                                        <p className="text-3xl font-bold text-green-400">
                                            {tier.loordPrice === 'Custom' ? 'Custom' : `$${tier.loordPrice}/mo`}
                                        </p>
                                    </div>
                                    <Button onClick={() => router.push('/login')} className="w-full bg-primary/80 hover:bg-primary">
                                        Select Path
                                    </Button>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
