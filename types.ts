export type Mood = 'happy' | 'okay' | 'neutral' | 'sad' | 'angry';

export interface MoodOption {
  name: Mood;
  emoji: string;
  value: number;
}

export interface MoodLog {
  id: string;
  date: string;
  mood: Mood;
  stress: number;
  journal?: string;
}

export interface User {
  email: string;
}
