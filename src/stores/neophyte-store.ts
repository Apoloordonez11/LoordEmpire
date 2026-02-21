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
  { id: 1, title: 'Phase 1: Foundation', description: 'UI/UX Architecture & System Design', status: 'completed' },
  { id: 2, title: 'Phase 2: Ignition', description: 'Backend Scaffolding & Database Setup', status: 'active' },
  { id: 3, title: 'Phase 3: Assembly', description: 'Frontend Component Development', status: 'pending' },
  { id: 4, title: 'Phase 4: Integration', description: 'Connecting Frontend to Backend APIs', status: 'pending' },
  { id: 5, title: 'Phase 5: Deployment', description: 'Final Launch Sequence', status: 'pending' },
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
