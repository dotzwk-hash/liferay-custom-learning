export interface QuestionRecord {
  attempts: number;
  correct: number;
  lastCorrect: boolean;
  lastAnsweredAt: string;
}

export interface UserProgress {
  version: 1;
  selectedProgramId: string;
  completedSlideIds: string[];
  questionRecords: Record<string, QuestionRecord>;
  bookmarkedQuestionIds: string[];
  showGuides: boolean;
  streakDays: number;
  lastStudiedDate: string | null;
}

export const DEFAULT_PROGRAM_ID = 'upgrade-2024q1-5-to-33';

export const DEFAULT_PROGRESS: UserProgress = {
  version: 1,
  selectedProgramId: DEFAULT_PROGRAM_ID,
  completedSlideIds: [],
  questionRecords: {},
  bookmarkedQuestionIds: [],
  showGuides: true,
  streakDays: 0,
  lastStudiedDate: null,
};
