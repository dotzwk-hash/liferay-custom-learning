import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PROGRESS, type QuestionRecord, type UserProgress } from '../types/progress';

const STORAGE_KEY = 'jsp_craft_lab_progress_v1';

function todayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function updateStreak(prev: UserProgress): { streakDays: number; lastStudiedDate: string } {
  const today = todayIsoDate();
  if (prev.lastStudiedDate === today) {
    return { streakDays: Math.max(1, prev.streakDays), lastStudiedDate: today };
  }
  if (!prev.lastStudiedDate) {
    return { streakDays: 1, lastStudiedDate: today };
  }
  const prevDate = new Date(`${prev.lastStudiedDate}T00:00:00`);
  const curDate = new Date(`${today}T00:00:00`);
  const diffDays = Math.round((curDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
  return {
    streakDays: diffDays === 1 ? prev.streakDays + 1 : 1,
    lastStudiedDate: today,
  };
}

function sanitizeProgress(raw: unknown): UserProgress | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) return null;
  const completedSlideIds = Array.isArray(obj.completedSlideIds)
    ? obj.completedSlideIds.filter((id): id is string => typeof id === 'string')
    : [];
  const bookmarkedQuestionIds = Array.isArray(obj.bookmarkedQuestionIds)
    ? obj.bookmarkedQuestionIds.filter((id): id is string => typeof id === 'string')
    : [];
  const questionRecords: Record<string, QuestionRecord> = {};
  if (obj.questionRecords && typeof obj.questionRecords === 'object') {
    for (const [key, val] of Object.entries(obj.questionRecords as Record<string, unknown>)) {
      if (val && typeof val === 'object') {
        const rec = val as Record<string, unknown>;
        if (
          typeof rec.attempts === 'number' &&
          typeof rec.correct === 'number' &&
          typeof rec.lastCorrect === 'boolean' &&
          typeof rec.lastAnsweredAt === 'string'
        ) {
          questionRecords[key] = {
            attempts: rec.attempts,
            correct: rec.correct,
            lastCorrect: rec.lastCorrect,
            lastAnsweredAt: rec.lastAnsweredAt,
          };
        }
      }
    }
  }
  return {
    version: 1,
    selectedProgramId:
      typeof obj.selectedProgramId === 'string' && obj.selectedProgramId.trim().length > 0
        ? obj.selectedProgramId.trim()
        : DEFAULT_PROGRESS.selectedProgramId,
    completedSlideIds: Array.from(new Set(completedSlideIds)),
    questionRecords,
    bookmarkedQuestionIds: Array.from(new Set(bookmarkedQuestionIds)),
    showGuides: typeof obj.showGuides === 'boolean' ? obj.showGuides : true,
    streakDays: typeof obj.streakDays === 'number' ? obj.streakDays : 0,
    lastStudiedDate: typeof obj.lastStudiedDate === 'string' ? obj.lastStudiedDate : null,
  };
}

function loadInitialProgress(): UserProgress {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(saved);
    return sanitizeProgress(parsed) ?? DEFAULT_PROGRESS;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // localStorage quota or private browsing fallback
    }
  }, [progress]);

  const markSlideCompleted = useCallback((slideId: string) => {
    setProgress((prev) => {
      if (prev.completedSlideIds.includes(slideId)) return prev;
      const streak = updateStreak(prev);
      return {
        ...prev,
        completedSlideIds: [...prev.completedSlideIds, slideId],
        ...streak,
      };
    });
  }, []);

  const recordAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    setProgress((prev) => {
      const existing = prev.questionRecords[questionId] ?? {
        attempts: 0,
        correct: 0,
        lastCorrect: false,
        lastAnsweredAt: '',
      };
      const updatedRecord: QuestionRecord = {
        attempts: existing.attempts + 1,
        correct: existing.correct + (isCorrect ? 1 : 0),
        lastCorrect: isCorrect,
        lastAnsweredAt: new Date().toISOString(),
      };
      const bookmarks = new Set(prev.bookmarkedQuestionIds);
      if (!isCorrect) {
        bookmarks.add(questionId);
      }
      const streak = updateStreak(prev);
      return {
        ...prev,
        questionRecords: {
          ...prev.questionRecords,
          [questionId]: updatedRecord,
        },
        bookmarkedQuestionIds: Array.from(bookmarks),
        ...streak,
      };
    });
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedQuestionIds.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestionIds: exists
          ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
          : [...prev.bookmarkedQuestionIds, questionId],
      };
    });
  }, []);

  const setSelectedProgram = useCallback((programId: string) => {
    const trimmed = programId.trim();
    if (!trimmed) return;
    setProgress((prev) =>
      prev.selectedProgramId === trimmed ? prev : { ...prev, selectedProgramId: trimmed },
    );
  }, []);

  const toggleGuides = useCallback(() => {
    setProgress((prev) => ({ ...prev, showGuides: !prev.showGuides }));
  }, []);

  const exportProgressJson = useCallback(() => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jsp-craft-lab-progress-${todayIsoDate()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [progress]);

  const importProgressJson = useCallback((jsonText: string): { ok: boolean; message: string } => {
    try {
      const parsed = JSON.parse(jsonText);
      const valid = sanitizeProgress(parsed);
      if (!valid) {
        return { ok: false, message: 'JSONの形式が正しくありません（version: 1 のバックアップを選択してください）。' };
      }
      setProgress(valid);
      return { ok: true, message: '学習進捗をインポートしました。' };
    } catch {
      return { ok: false, message: 'JSONの読み込みに失敗しました。' };
    }
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  return {
    progress,
    setSelectedProgram,
    markSlideCompleted,
    recordAnswer,
    toggleBookmark,
    toggleGuides,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  };
}
