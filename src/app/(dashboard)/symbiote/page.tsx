'use client';
import { useAuthGuard } from '@/hooks/use-auth-guard';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function SymbioteDashboard() {
    const [telemetry, setTelemetry] = useState({
        power: 75.4,
        temp: 45.2,
        actuators: 8,
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setTelemetry(prev => ({
                power: parseFloat((prev.power + (Math.random() - 0.5)).toFixed(1)),
                temp: parseFloat((prev.temp + (Math.random() - 0.45)).toFixed(1)),
                actuators: 8,
            }));
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
         <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="border-2 border-primary/80 bg-primary/10 p-8 rounded-lg shadow-[0_0_20px_hsl(var(--primary)/0.5)]"
        >
            <h1 className="text-4xl font-bold text-primary">Symbiote Interface</h1>
            <p className="text-primary/80 mt-2 font-inter">Direct interface with autonomous robotic units.</p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
                <div className="border border-primary/50 bg-background/50 p-6 rounded">
                    <h3 className="font-bold text-primary/80">CORE POWER</h3>
                    <p className="text-primary mt-2 text-4xl">{telemetry.power}%</p>
                </div>
                 <div className="border border-primary/50 bg-background/50 p-6 rounded">
                    <h3 className="font-bold text-primary/80">INTERNAL TEMP</h3>
                    <p className="text-primary mt-2 text-4xl">{telemetry.temp}°C</p>
                </div>
                 <div className="border border-primary/50 bg-background/50 p-6 rounded">
                    <h3 className="font-bold text-primary/80">ACTIVE ACTUATORS</h3>
                    <p className="text-primary mt-2 text-4xl">{telemetry.actuators}/8</p>
                </div>
            </div>
        </motion.div>
    );
}

export default function SymbiotePage() {
    const { loading } = useAuthGuard('symbiote');

     if (loading) {
        return <div className="text-center text-muted-foreground">Authorizing Access Level: Symbiote...</div>;
    }

    return <SymbioteDashboard />;
}
