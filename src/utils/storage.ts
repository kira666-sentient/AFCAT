import { UserProgress, TopicStatus, MockTestResult } from '../types';

const STORAGE_KEY = 'MISSION_AFCAT_2026_PROGRESS_DHRUV';

const DEFAULT_PROGRESS: UserProgress = {
  completedTopics: {},
  mockTestScores: [],
  dailyStreak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  targetExamDate: '2026-08-08',
  userNotes: {},
  isAudioMuted: true, // Silent by default as requested!
  vocabSRS: {},
};

export const loadUserProgress = (): UserProgress => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch (err) {
    console.error('Failed to load user progress:', err);
    return DEFAULT_PROGRESS;
  }
};

export const saveUserProgress = (progress: UserProgress): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save user progress:', err);
  }
};

export const updateTopicStatusInStorage = (topicId: string, status: TopicStatus): UserProgress => {
  const current = loadUserProgress();
  const updated = {
    ...current,
    completedTopics: {
      ...current.completedTopics,
      [topicId]: status,
    },
  };
  saveUserProgress(updated);
  return updated;
};

export const saveMockTestResultInStorage = (result: MockTestResult): UserProgress => {
  const current = loadUserProgress();
  const updated = {
    ...current,
    mockTestScores: [result, ...current.mockTestScores],
  };
  saveUserProgress(updated);
  return updated;
};

export const exportUserDataAsJSON = (): string => {
  const data = loadUserProgress();
  return JSON.stringify(data, null, 2);
};

export const importUserDataFromJSON = (jsonString: string): boolean => {
  try {
    const parsed = JSON.parse(jsonString);
    if (parsed && typeof parsed === 'object') {
      saveUserProgress(parsed);
      return true;
    }
  } catch (e) {
    console.error('Invalid JSON import:', e);
  }
  return false;
};
