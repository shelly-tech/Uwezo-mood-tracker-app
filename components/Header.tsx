import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HelpIcon, HomeIcon } from './Icons';
import { useAuth } from '../contexts/AuthContext';
import ThemeSwitcher from './ThemeSwitcher';

const Header: React.FC = () => {
    const location = useLocation();
    const { logout, user } = useAuth();

    return (
        <header className="bg-white dark:bg-slate-800 shadow-sm sticky top-0 z-10 dark:border-b dark:border-slate-700 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0">
                        <Link to="/" className="flex items-center space-x-2">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-2.5-3.5h5v-2h-5v2zm0-3h5v-2h-5v2zm0-3h5v-2h-5v2z"/></svg>
                            <span className="text-xl font-bold text-text-main dark:text-slate-200">UWEZO APP</span>
                        </Link>
                    </div>
                    <div className="flex items-center space-x-1 sm:space-x-2">
                        {user && (
                            <span className="text-sm text-text-light dark:text-slate-400 hidden sm:block truncate max-w-[150px]">
                                {user.email}
                            </span>
                        )}
                        <nav>
                            {location.pathname === '/help' ? (
                                <Link to="/" className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-text-light dark:text-slate-400 hover:text-text-main dark:hover:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700 transition">
                                    <HomeIcon />
                                    <span className="ml-2 hidden sm:inline">Home</span>
                                </Link>
                            ) : (
                                 <Link to="/help" className="flex items-center px-3 py-2 bg-secondary text-white rounded-md text-sm font-medium hover:bg-emerald-600 transition">
                                    <HelpIcon />
                                    <span className="ml-2 hidden sm:inline">Get Help</span>
                                </Link>
                            )}
                        </nav>
                         <button 
                          onClick={logout}
                          className="px-3 py-2 rounded-md text-sm font-medium text-text-light dark:text-slate-400 hover:text-text-main dark:hover:text-slate-200 hover:bg-gray-100 dark:hover:bg-slate-700 transition"
                        >
                          Logout
                        </button>
                        <ThemeSwitcher />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;