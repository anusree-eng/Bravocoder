
export type Language = 
  | 'python' | 'c' | 'cpp' | 'java' | 'javascript' 
  | 'html' | 'css' | 'php' | 'sql' | 'r';

export interface Level {
  id: number;
  title: string;
  description: string;
  theory: string;
  startingCode: string;
  targetOutput: string;
  instruction: string;
  errorType?: 'syntax' | 'logic' | 'loop';
}

export interface UserStats {
  xp: number;
  completedLevels: Record<Language, number[]>;
  badges: string[];
}

export enum AppScreen {
  Splash,
  Login,
  LanguageSelection,
  Dashboard,
  Level,
  Leaderboard,
  Certificate
}

export interface MonsterProps {
  type: 'syntax' | 'logic' | 'loop' | null;
  message: string;
}
