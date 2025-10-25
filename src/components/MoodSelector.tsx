import React from 'react';

const MoodSelector = ({ mood, setMood }) => {
    const moods = ['Happy', 'Sad', 'Neutral', 'Anxious', 'Excited'];

    return (
        <div className="mood-selector">
            <h2 className="text-xl font-bold">Select Your Mood</h2>
            <div className="flex space-x-4">
                {moods.map((m) => (
                    <button
                        key={m}
                        className={`p-2 rounded-lg ${mood === m ? 'bg-neon-cyan text-black' : 'bg-white text-black'}`}
                        onClick={() => setMood(m)}
                    >
                        {m}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MoodSelector;