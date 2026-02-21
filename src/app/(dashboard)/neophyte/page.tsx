'use client';
import { useAuthGuard } from '@/hooks/use-auth-guard';
import { motion } from 'framer-motion';
import { GenesisCore } from '@/components/neophyte/GenesisCore';
import { QuestLog } from '@/components/neophyte/QuestLog';
import { EmpireMetrics } from '@/components/neophyte/EmpireMetrics';
import { BottomNav } from '@/components/neophyte/BottomNav';

function NeophyteDashboard() {
    return (
        // The main container will allow scrolling, with pan-y to not interfere with horizontal swipes in QuestLog
        <div className="relative min-h-screen pb-24 md:pb-0 touch-pan-y">
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center gap-12 p-4"
            >
                <header className="w-full text-center pt-8">
                    <h1 className="text-4xl font-bold text-foreground">Neophyte Command</h1>
                    <p className="text-primary/80 mt-2 font-inter">Your Empire-Building Journey Starts Now.</p>
                </header>
                
                <GenesisCore />
                
                <div className="w-full max-w-lg p-6 rounded-2xl border border-white/10 bg-black/20 backdrop-blur-lg">
                    <QuestLog />
                </div>
                
                <div className="w-full max-w-lg p-6 rounded-2xl border border-white/10 bg-black/20 backdrop-blur-lg">
                   <EmpireMetrics />
                </div>
            </motion.div>
            <BottomNav />
        </div>
    );
}

export default function NeophytePage() {
    const { loading } = useAuthGuard('neophyte');

    if (loading) {
        return <div className="text-center text-muted-foreground">Authorizing Access Level: Neophyte...</div>;
    }

    return <NeophyteDashboard />;
}
