import React, { useState } from 'react';
import { useFirestore } from '../hooks/useFirestore';
import { useAuth } from '../hooks/useAuth';

const HabitEditor = () => {
    const { user } = useAuth();
    const { addHabit } = useFirestore();
    const [habitName, setHabitName] = useState('');
    const [habitDescription, setHabitDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (habitName.trim() && user) {
            addHabit({ name: habitName, description: habitDescription, userId: user.uid });
            setHabitName('');
            setHabitDescription('');
        }
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Create/Edit Habit</h1>
            <form onSubmit={handleSubmit} className="flex flex-col">
                <label className="mb-2">
                    Habit Name:
                    <input
                        type="text"
                        value={habitName}
                        onChange={(e) => setHabitName(e.target.value)}
                        className="border p-2 rounded"
                        required
                    />
                </label>
                <label className="mb-2">
                    Description:
                    <textarea
                        value={habitDescription}
                        onChange={(e) => setHabitDescription(e.target.value)}
                        className="border p-2 rounded"
                    />
                </label>
                <button type="submit" className="bg-neon-cyan text-white p-2 rounded">
                    Save Habit
                </button>
            </form>
        </div>
    );
};

export default HabitEditor;