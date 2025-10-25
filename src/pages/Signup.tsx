import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { auth } from '../services/auth';

const Signup: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const history = useHistory();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await auth.signup(email, password);
            history.push('/dashboard');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-r from-white to-neon-cyan">
            <form onSubmit={handleSignup} className="bg-black p-6 rounded shadow-md">
                <h2 className="text-white text-2xl mb-4">Sign Up</h2>
                {error && <p className="text-red-500">{error}</p>}
                <div className="mb-4">
                    <label className="block text-white mb-2" htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2 rounded"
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
                        className="w-full p-2 rounded"
                        required
                    />
                </div>
                <button type="submit" className="w-full bg-neon-cyan text-black p-2 rounded hover:bg-white">
                    Sign Up
                </button>
            </form>
        </div>
    );
};

export default Signup;