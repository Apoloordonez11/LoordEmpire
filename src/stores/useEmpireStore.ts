'use client';
import { create } from 'zustand';

type QuestStatus = 'completed' | 'pending' | 'active';

export type Quest = {
  id: number;
  title: string;
  description: string;
  status: QuestStatus;
};

const initialQuests: Quest[] = [
  { id: 1, title: 'Core Architecture', description: 'Foundation & System Design', status: 'completed' },
  { id: 2, title: 'Neural Integration', description: 'API & Database Setup', status: 'active' },
  { id: 3, title: 'Symbiote Assembly', description: 'Frontend Component Development', status: 'pending' },
  { id: 4, title: 'Catalyst Link', description: 'AI/ML Model Connection', status: 'pending' },
  { id: 5, title: 'Nexus Deployment', description: 'Final Launch Sequence', status: 'pending' },
];

interface EmpireState {
  quests: Quest[];
  questsCompleted: number;
  serverUptime: string;
  activeTier: string;
  advanceQuest: (id: number) => void;
}

export const useEmpireStore = create<EmpireState>((set) => ({
  quests: initialQuests,
  questsCompleted: initialQuests.filter(q => q.status === 'completed').length,
  serverUptime: '99.9%',
  activeTier: 'Neophyte',
  advanceQuest: (id: number) => set((state) => {
    const quests = state.quests.map(q => ({...q})); // Deep copy to ensure re-render
    const questToUpdate = quests.find(q => q.id === id);
    if (!questToUpdate) return state;

    let questUpdated = false;

    if (questToUpdate.status === 'active') {
        questToUpdate.status = 'completed';
        const nextPendingQuest = quests.find(q => q.status === 'pending');
        if (nextPendingQuest) {
            nextPendingQuest.status = 'active';
        }
        questUpdated = true;
    } else if (questToUpdate.status === 'pending') {
        const activeQuest = quests.find(q => q.status === 'active');
        if (!activeQuest) {
            questToUpdate.status = 'active';
            questUpdated = true;
        }
    }

    if (questUpdated) {
        return {
            quests: quests,
            questsCompleted: quests.filter(q => q.status === 'completed').length
        };
    }
    
    return state;
  }),
}));
