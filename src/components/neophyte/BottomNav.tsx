'use client';
import { Home, MessageSquare, Waypoints } from 'lucide-react';
import { motion } from 'framer-motion';

export function BottomNav() {
    const navItems = [
        { icon: Home, label: 'Core' },
        { icon: MessageSquare, label: 'Comms' },
        { icon: Waypoints, label: 'Tech-Tree' }
    ];

    return (
        <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
            className="fixed bottom-0 left-0 right-0 h-20 bg-card/50 border-t border-border/50 backdrop-blur-lg z-50 md:hidden"
        >
            <div className="flex justify-around items-center h-full max-w-md mx-auto">
                {navItems.map((item, index) => (
                    <button key={index} className="flex flex-col items-center justify-center gap-1 text-muted-foreground w-24 h-20 active:text-primary active:scale-105 transition-all">
                        <item.icon className="w-6 h-6" />
                        <span className="text-xs">{item.label}</span>
                    </button>
                ))}
            </div>
        </motion.div>
    );
}
