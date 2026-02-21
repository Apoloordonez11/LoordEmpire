'use client';
import { useAuthGuard } from '@/hooks/use-auth-guard';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { GenesisCore } from '@/components/neophyte/GenesisCore';
import { QuestLog } from '@/components/neophyte/QuestLog';
import { EmpireMetrics } from '@/components/neophyte/EmpireMetrics';
import { Button } from '@/components/ui/button';

function NeophyteDashboard() {
    const router = useRouter();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="min-h-screen p-4 md:p-8 flex flex-col gap-8"
        >
            <motion.header 
                variants={itemVariants}
                className="text-center col-span-1 md:col-span-2"
            >
                <GenesisCore />
                <h1 className="text-2xl md:text-4xl font-bold text-foreground mt-4">EMPIRE INITIALIZED</h1>
                <p className="text-primary/80 mt-1 font-inter">WELCOME TO TIER 1.</p>
            </motion.header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-grow">
                <motion.div 
                    variants={itemVariants}
                    className="bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl p-6"
                >
                    <QuestLog />
                </motion.div>
                <motion.div 
                    variants={itemVariants}
                    className="bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl p-6"
                >
                    <EmpireMetrics />
                </motion.div>
            </div>
            
            <motion.footer 
                variants={itemVariants}
                className="text-center col-span-1 md:col-span-2 mt-auto pt-8"
            >
                <Button 
                    onClick={() => router.push('/neophyte/tech-tree')}
                    size="lg"
                    className="w-full max-w-lg mx-auto h-16 text-lg bg-emerald-500/20 text-emerald-400 border-2 border-emerald-500/80
                               hover:bg-emerald-500/30 hover:text-emerald-300 hover:border-emerald-400
                               shadow-lg shadow-emerald-500/20
                               hover:shadow-xl hover:shadow-emerald-500/30
                               animate-pulse transition-all duration-300"
                >
                    UNLOCK PREDICTIVE AI - EXPLORE CATALYST TIER
                </Button>
            </motion.footer>
        </motion.div>
    );
}


export default function NeophytePage() {
    const { loading } = useAuthGuard('neophyte');

    if (loading) {
        return <div className="text-center text-muted-foreground">Authorizing Access Level: Neophyte...</div>;
    }

    return <NeophyteDashboard />;
}
