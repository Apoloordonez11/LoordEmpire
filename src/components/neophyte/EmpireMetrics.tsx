'use client';
import { Button } from '@/components/ui/button';
import { Lock, Zap, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const MetricItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string }) => (
    <div className="flex flex-col items-center gap-2 text-center">
        <Icon className="w-8 h-8 text-primary" />
        <p className="text-sm font-bold text-foreground/90">{label}</p>
        <p className="text-xs text-muted-foreground">{value}</p>
    </div>
);

export function EmpireMetrics() {
    return (
        <div className="p-4 w-full">
            <h2 className="text-xl font-bold text-center mb-8 text-foreground">Empire Metrics</h2>
            <div className="grid grid-cols-2 gap-8 mb-12 max-w-md mx-auto">
                <MetricItem icon={ShieldCheck} label="System Integrity" value="99.9%" />
                <MetricItem icon={Zap} label="Data Sovereignty" value="Active" />
            </div>
            <motion.div whileHover={{ scale: 1.05 }} className="px-4 max-w-md mx-auto">
                 <Button className="w-full h-14 text-lg font-bold bg-primary/10 border-2 border-primary hover:bg-primary/20 text-primary" variant="outline">
                    <Lock className="mr-2" />
                    EXPLORE THE TECH-TREE
                </Button>
            </motion.div>
        </div>
    );
}
