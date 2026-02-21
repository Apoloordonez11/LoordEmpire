'use client';
import { useAuthGuard } from '@/hooks/use-auth-guard';
import { motion } from 'framer-motion';

function NeophyteDashboard() {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="border border-white/20 bg-card/30 p-8 rounded-xl shadow-2xl backdrop-blur-md"
        >
            <h1 className="text-4xl font-bold text-foreground">Neophyte Control</h1>
            <p className="text-foreground/80 mt-2 font-inter">Your journey into the LOORD EMPIRE begins here. Observe and learn.</p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-primary/20 bg-primary/10 p-6 rounded-lg">
                    <h3 className="font-bold text-primary">System Status</h3>
                    <p className="text-foreground/90 mt-2 text-2xl">Nominal</p>
                </div>
                <div className="border border-white/20 bg-white/5 p-6 rounded-lg">
                    <h3 className="font-bold text-foreground/80">Data Streams</h3>
                    <p className="text-foreground/90 mt-2 text-2xl">All Clear</p>
                </div>
            </div>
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
