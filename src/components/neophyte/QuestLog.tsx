'use client';
import { useNeophyteStore, type Quest } from '@/stores/neophyte-store';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        }
    }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
};


function QuestCard({ quest }: { quest: Quest }) {
    const x = useMotionValue(0);
    const bgApprove = useTransform(x, [50, 150], ["hsla(var(--primary), 0)", "hsla(var(--primary), 0.5)"]);
    const bgDeny = useTransform(x, [-50, -150], ["hsla(var(--destructive), 0)", "hsla(var(--destructive), 0.5)"]);
    const isDraggable = quest.status === 'active';

    const handleDragEnd = (event: any, info: any) => {
        if (info.offset.x > 100) {
            console.log('Approved');
        } else if (info.offset.x < -100) {
            console.log('Requesting Changes');
        }
    };

    const statusStyles = {
        completed: 'border-primary text-primary/80 bg-primary/10',
        active: 'border-accent text-accent-foreground',
        pending: 'border-muted/50 text-muted-foreground',
    };
    
    const timelineNodeStyles = {
        completed: 'border-primary bg-primary',
        active: 'border-accent bg-accent animate-ping-slow',
        pending: 'border-muted/50 bg-background'
    };

    return (
        <motion.div variants={itemVariants} className="w-full flex items-center gap-4">
            <div className={cn("w-4 h-4 rounded-full border-2 z-10", timelineNodeStyles[quest.status])} />
            <div className="relative flex-1">
                 <motion.div style={{ background: bgApprove }} className="absolute inset-0 rounded-lg flex items-center justify-start pl-4 text-primary-foreground"><Check/></motion.div>
                 <motion.div style={{ background: bgDeny }} className="absolute inset-0 rounded-lg flex items-center justify-end pr-4 text-destructive-foreground"><X/></motion.div>
                <motion.div
                    drag={isDraggable ? "x" : false}
                    dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                    style={{ x }}
                    onDragEnd={handleDragEnd}
                    className={cn(
                        "relative p-4 bg-card/80 rounded-lg border touch-pan-y",
                        isDraggable && "cursor-grab active:cursor-grabbing",
                        statusStyles[quest.status]
                    )}
                >
                    <p className="font-bold">{quest.title}</p>
                    <p className="text-sm text-foreground/70">{quest.description}</p>
                </motion.div>
            </div>
        </motion.div>
    );
}

export function QuestLog() {
    const quests = useNeophyteStore((state) => state.quests);

    return (
        <div className="w-full max-w-md mx-auto">
            <h2 className="text-xl font-bold text-center mb-8 text-foreground">Development Quests</h2>
            <motion.div 
                className="relative flex flex-col gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                {/* Vertical line */}
                <div className="absolute left-[0.875rem] top-4 bottom-4 w-0.5 bg-border/50 -translate-x-1/2" />
                
                {quests.map((quest) => <QuestCard key={quest.id} quest={quest} />)}
            </motion.div>
        </div>
    );
}
