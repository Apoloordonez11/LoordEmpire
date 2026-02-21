'use client';
import { Button } from '@/components/ui/button';
import { Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const CircleProgress = ({ percentage, label }: { percentage: number, label: string }) => {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="flex flex-col items-center gap-2">
            <div className="relative w-24 h-24">
                <svg className="w-full h-full" viewBox="0 0 120 120">
                    <circle
                        className="text-muted/30"
                        strokeWidth="10"
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx="60"
                        cy="60"
                    />
                    <motion.circle
                        className="text-primary"
                        strokeWidth="10"
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r={radius}
                        cx="60"
                        cy="60"
                        style={{
                            strokeDasharray: circumference,
                        }}
                        transform="rotate(-90 60 60)"
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                    />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-lg font-bold">{percentage}%</span>
            </div>
            <p className="text-xs text-muted-foreground">{label}</p>
        </div>
    );
};

export function EmpireMetrics() {
    return (
        <div className="p-4 w-full">
            <h2 className="text-2xl font-bold text-center mb-6">Empire Metrics</h2>
            <div className="grid grid-cols-3 gap-4 mb-12 max-w-md mx-auto">
                <CircleProgress percentage={100} label="System Uptime" />
                <CircleProgress percentage={35} label="Codebase Integrity" />
                <CircleProgress percentage={68} label="Time to Market" />
            </div>
            <motion.div whileHover={{ scale: 1.05 }} className="px-4 max-w-md mx-auto">
                 <Button className="w-full h-14 text-lg font-bold bg-primary/10 border-2 border-primary hover:bg-primary/20 text-primary" variant="outline">
                    <Lock className="mr-2" />
                    UPGRADE TO CATALYST
                </Button>
            </motion.div>
        </div>
    );
}
