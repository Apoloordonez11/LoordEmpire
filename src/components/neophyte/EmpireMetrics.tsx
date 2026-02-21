'use client';
import { ShieldCheck, Lock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useEmpireStore } from '@/stores/useEmpireStore';
import { Progress } from '@/components/ui/progress';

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
    const quests = useEmpireStore((state) => state.quests);
    const questsCompleted = useEmpireStore((state) => state.questsCompleted);
    const serverUptime = useEmpireStore((state) => state.serverUptime);

    const completionPercentage = (questsCompleted / quests.length) * 100;

    return (
        <div className="w-full">
            <h2 className="text-xl font-bold text-center mb-8 text-foreground">System Telemetry</h2>
            <div className="grid grid-cols-2 gap-4">
                <MetricItem icon={ShieldCheck} label="Server Uptime" value={serverUptime} />
                <MetricItem icon={Lock} label="Data Sovereignty" value="Locked" />
            </div>
            <div className="mt-8">
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-bold text-foreground/90 flex items-center gap-2"><CheckCircle className="w-4 h-4 text-primary" /> Quest Completion</h3>
                    <span className="text-sm font-mono text-primary">{Math.round(completionPercentage)}%</span>
                </div>
                <Progress value={completionPercentage} className="h-2" />
            </div>
        </div>
    );
}
