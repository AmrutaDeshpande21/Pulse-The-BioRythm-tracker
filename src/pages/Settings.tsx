import React from 'react';

const Settings: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-b from-white to-black text-neon-cyan">
            <h1 className="text-4xl font-bold mb-4">Settings</h1>
            <p className="text-lg">Adjust your preferences here.</p>
            {/* Additional settings components will be added here */}
        </div>
    );
};

export default Settings;