import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

const Login: React.FC = () => {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(email, password);
        } catch (err) {
            setError('Failed to log in. Please check your credentials.');
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-r from-white to-neon-cyan">
            <form onSubmit={handleSubmit} className="bg-black p-6 rounded-lg shadow-lg">
                <h2 className="text-white text-2xl mb-4">Login</h2>
                {error && <p className="text-red-500">{error}</p>}
                <div className="mb-4">
                    <label className="block text-white mb-2" htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2 rounded border border-gray-300"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-white mb-2" htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-2 rounded border border-gray-300"
                        required
                    />
                </div>
                <button type="submit" className="w-full bg-neon-cyan text-black p-2 rounded hover:bg-white">
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;