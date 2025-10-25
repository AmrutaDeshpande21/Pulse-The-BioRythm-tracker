import create from 'zustand';

interface StoreState {
  habits: string[];
  moods: string[];
  sleepLogs: string[];
  movementLogs: string[];
  rhythmScore: number;
  addHabit: (habit: string) => void;
  addMood: (mood: string) => void;
  addSleepLog: (sleepLog: string) => void;
  addMovementLog: (movementLog: string) => void;
  setRhythmScore: (score: number) => void;
}

const useStore = create<StoreState>((set) => ({
  habits: [],
  moods: [],
  sleepLogs: [],
  movementLogs: [],
  rhythmScore: 0,
  addHabit: (habit) => set((state) => ({ habits: [...state.habits, habit] })),
  addMood: (mood) => set((state) => ({ moods: [...state.moods, mood] })),
  addSleepLog: (sleepLog) => set((state) => ({ sleepLogs: [...state.sleepLogs, sleepLog] })),
  addMovementLog: (movementLog) => set((state) => ({ movementLogs: [...state.movementLogs, movementLog] })),
  setRhythmScore: (score) => set({ rhythmScore: score }),
}));

export default useStore;