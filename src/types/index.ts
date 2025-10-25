export interface User {
    id: string;
    email: string;
    displayName?: string;
    createdAt: Date;
}

export interface Habit {
    id: string;
    name: string;
    frequency: string; // e.g., daily, weekly
    loggedDates: Date[];
}

export interface MoodLog {
    id: string;
    date: Date;
    mood: string; // e.g., happy, sad, anxious
}

export interface SleepLog {
    id: string;
    date: Date;
    hoursSlept: number;
    quality: string; // e.g., good, fair, poor
}

export interface MovementLog {
    id: string;
    date: Date;
    activity: string; // e.g., running, walking
    duration: number; // in minutes
}

export interface RhythmStabilityScore {
    score: number;
    date: Date;
}