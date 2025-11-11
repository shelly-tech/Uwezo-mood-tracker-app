
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MoodLog } from '../types';
import { MOOD_OPTIONS } from '../constants';
import { useTheme } from '../contexts/ThemeContext';

interface DashboardProps {
  moodLogs: MoodLog[];
}

const Dashboard: React.FC<DashboardProps> = ({ moodLogs }) => {
  const { theme } = useTheme();

  const chartData = moodLogs.map(log => {
    const moodValue = MOOD_OPTIONS.find(m => m.name === log.mood)?.value || 0;
    return {
      date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      Mood: moodValue,
      Stress: log.stress,
    };
  });
  
  const recentLogs = [...moodLogs].reverse().slice(0, 5);

  const colors = {
      grid: theme === 'light' ? '#e5e7eb' : '#475569',
      text: theme === 'light' ? '#64748b' : '#94a3b8',
      moodLine: '#3b82f6',
      stressLine: '#ef4444',
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg h-full transition-colors duration-300">
      <h2 className="text-2xl font-bold text-text-main dark:text-slate-200 mb-4">Your Dashboard</h2>
      
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-text-main dark:text-slate-200 mb-4">Mood & Stress Trends</h3>
        {moodLogs.length > 1 ? (
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} />
                <XAxis dataKey="date" tick={{ fill: colors.text }} />
                <YAxis yAxisId="left" domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tickFormatter={(val) => MOOD_OPTIONS.find(m => m.value === val)?.emoji || ''} width={40} tick={{ fontSize: 20 }} />
                <YAxis yAxisId="right" orientation="right" domain={[1, 10]} tick={{ fill: colors.text }}/>
                <Tooltip
                    contentStyle={{
                        backgroundColor: theme === 'light' ? '#ffffff' : '#334155',
                        borderColor: theme === 'light' ? '#e5e7eb' : '#475569',
                    }}
                />
                <Legend wrapperStyle={{ color: colors.text }} />
                <Line yAxisId="left" type="monotone" dataKey="Mood" stroke={colors.moodLine} strokeWidth={2} activeDot={{ r: 8 }} />
                <Line yAxisId="right" type="monotone" dataKey="Stress" stroke={colors.stressLine} strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-[300px] flex items-center justify-center bg-gray-50 dark:bg-slate-700 rounded-lg">
            <p className="text-text-light dark:text-slate-400 text-center">Log your mood for at least two days to see your trends.</p>
          </div>
        )}
      </div>

      <div>
        <h3 className="text-xl font-semibold text-text-main dark:text-slate-200 mb-4">Recent Logs</h3>
        {recentLogs.length > 0 ? (
          <ul className="space-y-3">
            {recentLogs.map(log => {
              const moodInfo = MOOD_OPTIONS.find(m => m.name === log.mood);
              return (
                <li key={log.id} className="flex items-center justify-between bg-gray-50 dark:bg-slate-700 p-3 rounded-lg">
                    <div className="flex items-center">
                        <span className="text-3xl mr-4">{moodInfo?.emoji}</span>
                        <div>
                            <p className="font-semibold text-text-main dark:text-slate-200">{new Date(log.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            <p className="text-sm text-text-light dark:text-slate-400 truncate max-w-xs">{log.journal || 'No journal entry'}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-text-light dark:text-slate-400">Stress</p>
                        <p className="font-bold text-lg text-red-500">{log.stress}</p>
                    </div>
                </li>
              )
            })}
          </ul>
        ) : (
          <div className="text-center py-8">
            <p className="text-text-light dark:text-slate-400">You haven't logged your mood yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;