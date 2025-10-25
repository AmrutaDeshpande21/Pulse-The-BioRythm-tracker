import React from 'react';

interface HabitCardProps {
    habit: {
        id: string;
        name: string;
        frequency: string;
        status: 'completed' | 'incomplete';
    };
    onToggle: (id: string) => void;
}

const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle }) => {
    return (
        <div className={`p-4 border rounded-lg shadow-md ${habit.status === 'completed' ? 'bg-green-100' : 'bg-red-100'}`}>
            <h3 className="text-lg font-semibold">{habit.name}</h3>
            <p className="text-sm text-gray-600">Frequency: {habit.frequency}</p>
            <button
                onClick={() => onToggle(habit.id)}
                className={`mt-2 px-4 py-2 rounded ${habit.status === 'completed' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'}`}
            >
                {habit.status === 'completed' ? 'Mark Incomplete' : 'Mark Complete'}
            </button>
        </div>
    );
};

export default HabitCard;