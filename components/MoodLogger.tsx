
import React, { useState } from 'react';
import { Mood, MoodLog } from '../types';
import { MOOD_OPTIONS } from '../constants';
import { analyzeMood } from '../services/geminiService';
import { CloseIcon } from './Icons';

interface MoodLoggerProps {
  onLogMood: (log: Omit<MoodLog, 'id' | 'date'>) => void;
}

const MoodLogger: React.FC<MoodLoggerProps> = ({ onLogMood }) => {
  const [selectedMood, setSelectedMood] = useState<Mood>('okay');
  const [stressLevel, setStressLevel] = useState<number>(5);
  const [journal, setJournal] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setFeedback(null);
    
    const moodName = MOOD_OPTIONS.find(m => m.name === selectedMood)?.name || 'unknown';
    const aiFeedback = await analyzeMood(moodName, stressLevel, journal);

    setFeedback(aiFeedback);
    setIsLoading(false);
  };

  const handleCloseModal = () => {
    onLogMood({ mood: selectedMood, stress: stressLevel, journal });
    setFeedback(null);
    setSelectedMood('okay');
    setStressLevel(5);
    setJournal('');
  };

  return (
    <>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg transition-colors duration-300">
        <h2 className="text-2xl font-bold text-text-main dark:text-slate-200 mb-4">How are you feeling?</h2>
        <p className="text-text-light dark:text-slate-400 mb-6">Log your mood and stress to track your well-being.</p>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-lg font-medium text-text-main dark:text-slate-200 mb-3">Your Mood</label>
            <div className="flex justify-around bg-gray-100 dark:bg-slate-700 p-2 rounded-full">
              {MOOD_OPTIONS.map((mood) => (
                <button
                  key={mood.name}
                  type="button"
                  onClick={() => setSelectedMood(mood.name)}
                  className={`text-4xl p-2 rounded-full transition-transform transform hover:scale-125 ${selectedMood === mood.name ? 'bg-blue-200 dark:bg-blue-800 scale-110' : ''}`}
                  aria-label={mood.name}
                >
                  {mood.emoji}
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <label htmlFor="stress" className="block text-lg font-medium text-text-main dark:text-slate-200 mb-3">
              Stress Level: <span className="font-bold text-primary">{stressLevel}</span>
            </label>
            <input
              id="stress"
              type="range"
              min="1"
              max="10"
              value={stressLevel}
              onChange={(e) => setStressLevel(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-600"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="journal" className="block text-lg font-medium text-text-main dark:text-slate-200 mb-3">
              Journal <span className="text-sm text-text-light dark:text-slate-400">(optional)</span>
            </label>
            <textarea
              id="journal"
              rows={4}
              value={journal}
              onChange={(e) => setJournal(e.target.value)}
              placeholder="What's on your mind?"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition dark:bg-slate-700 dark:border-slate-600 dark:text-slate-200"
            ></textarea>
          </div>
            
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold text-lg hover:bg-blue-700 transition disabled:bg-blue-300 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              'Analyze & Log Mood'
            )}
          </button>
        </form>
        <p className="text-xs text-center text-text-light dark:text-slate-500 mt-4">Your data is stored locally on your device for your privacy.</p>
      </div>
      
      {feedback && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 md:p-8 max-w-lg w-full relative animate-fade-in-up transition-colors duration-300">
            <h3 className="text-2xl font-bold text-text-main dark:text-slate-200 mb-4">Your Personalized Feedback</h3>
            <div className="text-text-light dark:text-slate-300 whitespace-pre-wrap max-h-[60vh] overflow-y-auto">{feedback}</div>
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition"
              aria-label="Close feedback"
            >
              <CloseIcon />
            </button>
            <button
                onClick={handleCloseModal}
                className="mt-6 w-full bg-secondary text-white py-2 px-4 rounded-lg font-semibold hover:bg-emerald-600 transition"
            >
                Save Log & Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default MoodLogger;