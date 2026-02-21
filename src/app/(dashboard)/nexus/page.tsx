'use client';
import { useAuthGuard } from '@/hooks/use-auth-guard';
import { motion } from 'framer-motion';

function NexusDashboard() {
  return (
     <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="font-mono"
    >
      <h1 className="text-4xl font-bold text-destructive">[NEXUS_TERMINAL]</h1>
      <p className="text-destructive/80 mt-2">// Direct Core Access. Utmost Discretion Advised.</p>
      
      <div className="mt-8 p-4 border border-destructive/50 bg-background/50 rounded-md h-96 overflow-y-auto">
        <p className="text-destructive">> Running system diagnostics...</p>
        <p className="text-destructive">> All core functions nominal.</p>
        <p className="text-destructive">> Awaiting command at root...</p>
        <p className="text-destructive/70 mt-4">C:\LOORD\NEXUS&gt; <span className="animate-ping">_</span></p>
      </div>
    </motion.div>
  );
}

export default function NexusPage() {
    const { loading } = useAuthGuard('nexus');

    if (loading) {
        return <div className="text-center text-muted-foreground">Authorizing Access Level: Danger Soul...</div>;
    }

    return <NexusDashboard />;
}
