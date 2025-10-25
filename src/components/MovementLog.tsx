import React, { useState } from 'react';
import { useFirestore } from '../hooks/useFirestore';

const MovementLog: React.FC = () => {
    const [activity, setActivity] = useState('');
    const [duration, setDuration] = useState('');
    const { addMovementLog } = useFirestore();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (activity && duration) {
            addMovementLog({ activity, duration: parseInt(duration) });
            setActivity('');
            setDuration('');
        }
    };

    return (
        <div className="movement-log">
            <h2 className="text-2xl font-bold">Log Your Movement</h2>
            <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                <input
                    type="text"
                    placeholder="Activity"
                    value={activity}
                    onChange={(e) => setActivity(e.target.value)}
                    className="p-2 border border-gray-300 rounded"
                    required
                />
                <input
                    type="number"
                    placeholder="Duration (minutes)"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="p-2 border border-gray-300 rounded"
                    required
                />
                <button type="submit" className="bg-neon-cyan text-white p-2 rounded">
                    Log Movement
                </button>
            </form>
        </div>
    );
};

export default MovementLog;