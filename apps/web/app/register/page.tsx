'use client';

import { useState } from 'react';

export default function RegisterPage() {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [status, setStatus] = useState('');

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setStatus('Creating account...');

        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password }),
            });
            const payload = await response.json();
            if (!response.ok) {
                setStatus(payload.message || 'Unable to register');
                return;
            }
            setStatus('Account created successfully');
        } catch (error) {
            setStatus('Unable to connect to server');
        }
    };

    return (
        <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-8">
            <form onSubmit={handleSubmit} className="w-full max-w-md rounded-3xl bg-slate-900/95 border border-slate-800 p-8 shadow-xl">
                <h1 className="text-3xl font-bold">Register</h1>
                <p className="mt-2 text-slate-400">Create your account to start using the chat platform.</p>
                <div className="mt-6 space-y-4">
                    <label className="block">
                        <span className="text-sm text-slate-400">Username</span>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-500"
                        />
                    </label>
                    <label className="block">
                        <span className="text-sm text-slate-400">Email</span>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-500"
                        />
                    </label>
                    <label className="block">
                        <span className="text-sm text-slate-400">Password</span>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-500"
                        />
                    </label>
                </div>
                <button className="mt-6 w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                    Create account
                </button>
                {status ? <p className="mt-4 text-sm text-slate-300">{status}</p> : null}
            </form>
        </main>
    );
}
