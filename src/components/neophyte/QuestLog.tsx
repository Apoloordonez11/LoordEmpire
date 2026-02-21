'use client';
import { useEmpireStore, type Quest } from '@/stores/useEmpireStore';
import { motion } from 'framer-motion';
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
    const advanceQuest = useEmpireStore((state) => state.advanceQuest);
    const isClickable = quest.status === 'pending' || quest.status === 'active';
    const hasActiveQuest = useEmpireStore(state => state.quests.some(q => q.status === 'active'));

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
    
    const getIsClickable = () => {
        if(quest.status === 'active') return true;
        if(quest.status === 'pending' && !hasActiveQuest) return true;
        return false;
    }

    return (
        <motion.div variants={itemVariants} className="w-full flex items-center gap-4">
            <div className={cn("w-4 h-4 rounded-full border-2 z-10", timelineNodeStyles[quest.status])} />
            <motion.div
                onClick={() => getIsClickable() && advanceQuest(quest.id)}
                whileTap={getIsClickable() ? { scale: 0.97 } : {}}
                className={cn(
                    "relative flex-1 p-4 bg-card/80 rounded-lg border",
                    getIsClickable() ? "cursor-pointer" : "cursor-not-allowed opacity-60",
                    statusStyles[quest.status]
                )}
            >
                <p className="font-bold">{quest.title}</p>
                <p className="text-sm text-foreground/70">{quest.description}</p>
            </motion.div>
        </motion.div>
    );
}

export function QuestLog() {
    const quests = useEmpireStore((state) => state.quests);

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
