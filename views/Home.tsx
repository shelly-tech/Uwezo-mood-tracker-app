import React from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import { MoodLog } from '../types';
import MoodLogger from '../components/MoodLogger';
import Dashboard from '../components/Dashboard';
import { useAuth } from '../contexts/AuthContext';

const Home: React.FC = () => {
  const { user } = useAuth();
  const storageKey = user ? `moodLogs_${user.email}` : null;
  const [moodLogs, setMoodLogs] = useLocalStorage<MoodLog[]>(storageKey, []);

  const addMoodLog = (log: Omit<MoodLog, 'id' | 'date'>) => {
    // This check is a safeguard; component is protected by PrivateRoute
    if (!storageKey) return; 

    const newLog: MoodLog = {
      ...log,
      id: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0],
    };
    setMoodLogs(prevLogs => [...prevLogs, newLog]);
  };

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <MoodLogger onLogMood={addMoodLog} />
      </div>
      <div className="lg:col-span-2">
        <Dashboard moodLogs={moodLogs} />
      </div>
    </div>
  );
};

export default Home;
