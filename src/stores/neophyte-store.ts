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
  { id: 1, title: 'Architecture Blueprint', description: 'Foundation & System Design', status: 'completed' },
  { id: 2, title: 'Neural Network Ignition', description: 'Backend Scaffolding & Database Setup', status: 'active' },
  { id: 3, title: 'Symbiote Assembly', description: 'Frontend Component Development', status: 'pending' },
  { id: 4, title: 'Catalyst Integration', description: 'Connecting Frontend to Backend APIs', status: 'pending' },
  { id: 5, title: 'Nexus Deployment', description: 'Final Launch Sequence', status: 'pending' },
];

interface NeophyteState {
  quests: Quest[];
  setQuestStatus: (id: number, status: QuestStatus) => void;
}

export const useNeophyteStore = create<NeophyteState>((set) => ({
  quests: initialQuests,
  setQuestStatus: (id, status) => set((state) => ({
    quests: state.quests.map(quest => quest.id === id ? { ...quest, status } : quest)
  })),
}));
