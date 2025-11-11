import React, { useState } from 'react';

interface AuthFormProps {
    onSubmit: (email: string, pass: string) => void;
    buttonText: string;
    isLoading: boolean;
    error: string | null;
}

const AuthForm: React.FC<AuthFormProps> = ({ onSubmit, buttonText, isLoading, error }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(email, password);
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-md">{error}</div>}
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-main dark:text-slate-300">
                    Email address
                </label>
                <div className="mt-1">
                    <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-white w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
                    />
                </div>
            </div>
            <div>
                <label htmlFor="password" className="block text-sm font-medium text-text-main dark:text-slate-300">
                    Password
                </label>
                <div className="mt-1">
                    <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="bg-white w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
                    />
                </div>
            </div>
            <div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition disabled:bg-blue-300 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    {isLoading ? 'Processing...' : buttonText}
                </button>
            </div>
        </form>
    );
};

export default AuthForm;