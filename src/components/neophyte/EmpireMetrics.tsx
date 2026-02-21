'use client';
import { ShieldCheck, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const MetricItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string }) => (
    <motion.div 
        whileHover={{ scale: 1.05, y: -5 }}
        className="flex flex-col items-center text-center p-4 bg-white/5 rounded-lg border border-white/10"
    >
        <Icon className="w-8 h-8 text-primary" />
        <p className="text-sm font-bold text-foreground/90 mt-2">{label}</p>
        <p className="text-lg font-mono text-primary/80">{value}</p>
    </motion.div>
);

export function EmpireMetrics() {
    return (
        <div className="w-full">
            <h2 className="text-xl font-bold text-center mb-8 text-foreground">System Telemetry</h2>
            <div className="grid grid-cols-2 gap-4">
                <MetricItem icon={ShieldCheck} label="Server Uptime" value="99.9%" />
                <MetricItem icon={Lock} label="Data Sovereignty" value="Locked" />
            </div>
        </div>
    );
}
