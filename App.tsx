import React from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './views/Home';
import HelpChat from './views/HelpChat';
import Header from './components/Header';
import Login from './views/Login';
import SignUp from './views/SignUp';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import PrivateRoute from './components/PrivateRoute';

const AppContent: React.FC = () => {
    const { user } = useAuth();
    const location = useLocation();
    const noHeaderRoutes = ['/login', '/signup'];
    const showHeader = user && !noHeaderRoutes.includes(location.pathname);

    return (
        <div className="bg-light-bg dark:bg-slate-900 min-h-screen font-sans text-text-main dark:text-slate-300 transition-colors duration-300">
            {showHeader && <Header />}
            <main className={showHeader ? "p-4 sm:p-6 md:p-8" : ""}>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<SignUp />} />
                    <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
                    <Route path="/help" element={<PrivateRoute><HelpChat /></PrivateRoute>} />
                </Routes>
            </main>
        </div>
    )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <HashRouter>
          <AppContent />
        </HashRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;