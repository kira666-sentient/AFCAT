export type SubjectId = 'english' | 'math' | 'gk' | 'reasoning';

export type TopicStatus = 'not_started' | 'in_progress' | 'mastered';

export interface SolvedExample {
  question: string;
  solution: string;
  shortcutTip?: string;
}

export interface TopicContent {
  id: string;
  title: string;
  subjectId: SubjectId;
  priority: 'High Yield 🔥' | 'Frequently Asked ⚡' | 'Core Concept 💡';
  estimatedMinutes: number;
  summary: string;
  theoryNotes: string[];
  goldenRules: string[];
  solvedExamples: SolvedExample[];
  recommendedVideoUrl: string;
  videoTitle: string;
  bookReference: string;
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  topicId: string;
  questionText: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  isPYQ?: boolean;
  pyqYear?: string;
}

export interface DefenceItem {
  id: string;
  category: 'Aircraft Fleet' | 'Air Commands' | 'Missiles & Air Defence' | 'Military Exercises' | 'IAF Ranks & Structure';
  title: string;
  subtitle: string;
  imageOrIcon: string;
  keyFacts: string[];
  importance: string;
}

export interface VocabItem {
  id: string;
  word: string;
  type: 'Synonym' | 'Antonym' | 'One-Word' | 'Idiom';
  meaning: string;
  synonyms: string[];
  antonyms: string[];
  mnemonic: string;
  exampleSentence: string;
}

export interface VocabSRSData {
  vocabId: string;
  nextReviewDate: string; // ISO date string
  interval: number; // in days
  easeFactor: number;
}

export interface VideoLecture {
  id: string;
  subjectId: SubjectId;
  title: string;
  channelName: string;
  duration: string;
  youtubeId: string;
  description: string;
  tag: string;
}

export interface BookRecommendation {
  id: string;
  title: string;
  author: string;
  subjectId: SubjectId | 'all';
  rating: number;
  whyEssential: string;
  mustReadChapters: string[];
  studyStrategy: string;
}

export interface MockTestResult {
  id: string;
  date: string;
  score: number;
  totalMarks: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  accuracy: number;
  timeSpentSeconds: number;
  subjectBreakdown: Record<SubjectId, { correct: number; total: number }>;
}

export interface UserProgress {
  completedTopics: Record<string, TopicStatus>;
  mockTestScores: MockTestResult[];
  dailyStreak: number;
  lastActiveDate: string;
  targetExamDate: string;
  userNotes: Record<string, string>;
  isAudioMuted: boolean;
  vocabSRS: Record<string, VocabSRSData>;
}
