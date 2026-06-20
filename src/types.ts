export interface Task {
  id: string;
  title: string;
  subject: string;
  topic: string;
  priority: 'high' | 'medium' | 'low';
  duration: number; // in minutes
  status: 'pending' | 'in_progress' | 'completed';
  dueDate: string; // YYYY-MM-DD
}

export interface SubjectSyllabus {
  id: string;
  subject: string;
  totalChapters: number;
  completedChapters: number;
}

export interface UserProfile {
  name: string;
  email: string;
  targetExam: string;
  dailyGoalHours: number;
  streakCount: number;
  efficiencyScore: number;
  totalStudyHours: number;
  badges: string[];
}

export interface Habit {
  id: string;
  name: string;
  category: string;
  completedDates: string[]; // array of 'YYYY-MM-DD'
  streak: number;
}

export interface MistakeLog {
  conceptual: number;
  silly: number;
  guesswork: number;
}

export interface TestReport {
  id: string;
  date: string; // YYYY-MM-DD
  subject: string;
  totalQuestions: number;
  correct: number;
  wrong: number;
  skipped: number;
  mistakes: MistakeLog;
  takeaways: string;
  accuracy: number; // Percentage
  score: number; // Correct - (Wrong * 0.33) etc.
  negativeMarks: number;
  attemptRatio: number; // Percentage
  aiAnalysis?: {
    strengths: string;
    weaknesses: string;
    suggestions: string;
    recommendedTopics: string[];
  };
}

export interface FocusSession {
  date: string; // YYYY-MM-DD
  deepWorkMinutes: number;
  completedSessions: number;
  distractionCount: number;
  treesGrown: number;
}

export interface PracticeQuestion {
  id: string;
  topic: string;
  subject: string;
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'mcq' | 'numerical' | 'statement' | 'assertion';
  question: string;
  options?: string[]; // MCQs have option arrays
  answer: string;
  explanation: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  subject: string;
  topic: string;
  intervalDays: number; // Spaced repetition interval
  easeFactor: number; // SM-2 ease factor
  repetitions: number;
  nextReviewDate: string; // YYYY-MM-DD
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
