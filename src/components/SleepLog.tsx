import React, { useState } from 'react';
import { useFirestore } from '../hooks/useFirestore';

const SleepLog: React.FC = () => {
    const [sleepData, setSleepData] = useState({ date: '', hours: 0 });
    const { addSleepLog } = useFirestore();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSleepData({ ...sleepData, [name]: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addSleepLog(sleepData);
        setSleepData({ date: '', hours: 0 });
    };

    return (
        <div className="sleep-log">
            <h2 className="text-2xl font-bold">Sleep Log</h2>
            <form onSubmit={handleSubmit} className="flex flex-col">
                <input
                    type="date"
                    name="date"
                    value={sleepData.date}
                    onChange={handleChange}
                    className="mb-2 p-2 border border-gray-300 rounded"
                    required
                />
                <input
                    type="number"
                    name="hours"
                    value={sleepData.hours}
                    onChange={handleChange}
                    className="mb-2 p-2 border border-gray-300 rounded"
                    placeholder="Hours of sleep"
                    required
                />
                <button type="submit" className="bg-neon-cyan text-white p-2 rounded">
                    Log Sleep
                </button>
            </form>
        </div>
    );
};

export default SleepLog;