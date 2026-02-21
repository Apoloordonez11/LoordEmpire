'use client';
import { useAuthGuard } from '@/hooks/use-auth-guard';
import { motion } from 'framer-motion';

function NeuralNetworkPlaceholder() {
    return (
        <div className="w-full h-full flex items-center justify-center bg-foreground/10 rounded-md">
            <p className="text-muted-foreground font-mono">
                [ 3D Neural Topology Viewer Offline ]
            </p>
        </div>
    )
}

function ApexDashboard() {
  return (
     <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-foreground text-background p-8 rounded-lg"
    >
      <h1 className="text-4xl font-bold">Apex Schema</h1>
      <p className="text-background/80 mt-2 font-inter">Architect of the digital mind. The neural network awaits your command.</p>
       <div className="mt-8 p-6 border border-background/20 rounded-md">
            <h3 className="font-bold mb-2">Neural Topology Viewer</h3>
            <div className="h-80 rounded-md overflow-hidden">
              <NeuralNetworkPlaceholder />
            </div>
       </div>
    </motion.div>
  );
}

export default function ApexPage() {
    const { loading } = useAuthGuard('apex');

    if (loading) {
        return <div className="text-center text-muted-foreground">Authorizing Access Level: Apex...</div>;
    }
    
    return <ApexDashboard />;
}
