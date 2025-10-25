import React from 'react';
import PulseChart from '../components/PulseChart/PulseChart';
import HabitCard from '../components/HabitCard';
import MoodSelector from '../components/MoodSelector';
import SleepLog from '../components/SleepLog';
import MovementLog from '../components/MovementLog';
import { useFirestore } from '../hooks/useFirestore';

const Dashboard: React.FC = () => {
    const { habits, moods, sleepData, movementData } = useFirestore();

    return (
        <div className="flex flex-col items-center p-4 bg-gradient-to-b from-white to-gray-100">
            <h1 className="text-3xl font-bold text-black mb-4">Your BioRhythm Dashboard</h1>
            <PulseChart data={{ habits, moods, sleepData, movementData }} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-4">
                <HabitCard habits={habits} />
                <MoodSelector />
                <SleepLog />
                <MovementLog />
            </div>
        </div>
    );
};

export default Dashboard;