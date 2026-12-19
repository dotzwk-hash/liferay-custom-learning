import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  RotateCcw,
  Shuffle,
  Trophy,
} from 'lucide-react';
import type { DifficultyLevel, QuizQuestion } from '../../types/content';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';
import { ChoiceQuestionCard } from './ChoiceQuestionCard';
import { OrderingQuestionCard } from './OrderingQuestionCard';
import { InclusionQuestionCard } from './InclusionQuestionCard';
import { QuizFeedbackPanel } from './QuizFeedbackPanel';
import './quiz.css';

export interface QuizSessionProps {
  title: string;
  questions: QuizQuestion[];
  showGuides: boolean;
  bookmarkedIds: string[];
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onToggleBookmark: (questionId: string) => void;
  onToggleGuides: () => void;
  onBack?: () => void;
  backLabel?: string;
  shuffleOnStart?: boolean;
}

const TYPE_LABELS: Record<QuizQuestion['type'], string> = {
  choice: '一問一答',
  ordering: '並び替え',
  inclusion: '包含・分類',
};

const DIFF_META: Record<DifficultyLevel, { label: string; tone: 'peridot' | 'ultramarine' | 'pink' }> = {
  basic: { label: '基礎', tone: 'peridot' },
  intermediate: { label: '標準', tone: 'ultramarine' },
  advanced: { label: '応用', tone: 'pink' },
};

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildInitialOrder(q: QuizQuestion): string[] {
  if (q.type !== 'ordering') return [];
  const ids = q.items.map((item) => item.id);
  if (ids.length <= 1) return ids;
  let shuffled = shuffleArray(ids);
  if (shuffled.every((id, idx) => id === q.correctOrder[idx])) {
    shuffled = [...shuffled.slice(1), shuffled[0]];
  }
  return shuffled;
}

function evaluateQuestion(
  q: QuizQuestion,
  selectedOptionId: string | null,
  order: string[],
  placements: Record<string, string>,
): boolean {
  if (q.type === 'choice') {
    return selectedOptionId === q.correctOptionId;
  }
  if (q.type === 'ordering') {
    if (order.length !== q.correctOrder.length) return false;
    return order.every((id, idx) => id === q.correctOrder[idx]);
  }
  return q.tokens.every((t) => placements[t.id] === t.targetContainerId);
}

interface SessionResultItem {
  question: QuizQuestion;
  isCorrect: boolean;
}

export function QuizSession({
  title,
  questions,
  showGuides,
  bookmarkedIds,
  onRecordAnswer,
  onToggleBookmark,
  onToggleGuides,
  onBack,
  backLabel = '一覧に戻る',
  shuffleOnStart = false,
}: QuizSessionProps) {
  const [deck, setDeck] = useState<QuizQuestion[]>(() =>
    shuffleOnStart ? shuffleArray(questions) : [...questions],
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [order, setOrder] = useState<string[]>(() =>
    deck[0] ? buildInitialOrder(deck[0]) : [],
  );
  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);
  const [results, setResults] = useState<SessionResultItem[]>([]);
  const [finished, setFinished] = useState(false);

  const resetForQuestion = useCallback((q: QuizQuestion | undefined) => {
    setSelectedOptionId(null);
    setOrder(q ? buildInitialOrder(q) : []);
    setPlacements({});
    setSubmitted(false);
    setLastCorrect(false);
  }, []);

  const questionsKey = useMemo(
    () => questions.map((q) => q.id).join('|'),
    [questions],
  );
  const lastQuestionsKeyRef = useRef(`${questionsKey}::${shuffleOnStart}`);

  useEffect(() => {
    const nextSignature = `${questionsKey}::${shuffleOnStart}`;
    if (lastQuestionsKeyRef.current === nextSignature) return;
    lastQuestionsKeyRef.current = nextSignature;
    const nextDeck = shuffleOnStart ? shuffleArray(questions) : [...questions];
    setDeck(nextDeck);
    setCurrentIndex(0);
    setResults([]);
    setFinished(false);
    resetForQuestion(nextDeck[0]);
    // Reset only when the question set identity or shuffle flag changes,
    // not when a parent re-renders with a new array reference (e.g. progress update).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionsKey, shuffleOnStart, resetForQuestion]);

  const currentQuestion = deck[currentIndex];

  const canCheck = useMemo(() => {
    if (!currentQuestion || submitted) return false;
    if (currentQuestion.type === 'choice') return selectedOptionId !== null;
    if (currentQuestion.type === 'ordering') return order.length === currentQuestion.items.length;
    return currentQuestion.tokens.every((t) => Boolean(placements[t.id]));
  }, [currentQuestion, submitted, selectedOptionId, order, placements]);

  const handleCheck = useCallback(() => {
    if (!currentQuestion || !canCheck || submitted) return;
    const isCorrect = evaluateQuestion(currentQuestion, selectedOptionId, order, placements);
    setSubmitted(true);
    setLastCorrect(isCorrect);
    setResults((prev) => [...prev, { question: currentQuestion, isCorrect }]);
    onRecordAnswer(currentQuestion.id, isCorrect);
  }, [currentQuestion, canCheck, submitted, selectedOptionId, order, placements, onRecordAnswer]);

  const handleNext = useCallback(() => {
    if (!submitted) return;
    if (currentIndex + 1 >= deck.length) {
      setFinished(true);
      return;
    }
    const nextIdx = currentIndex + 1;
    setCurrentIndex(nextIdx);
    resetForQuestion(deck[nextIdx]);
  }, [submitted, currentIndex, deck, resetForQuestion]);

  const startDeck = useCallback(
    (nextQuestions: QuizQuestion[], doShuffle: boolean) => {
      const nextDeck = doShuffle ? shuffleArray(nextQuestions) : [...nextQuestions];
      setDeck(nextDeck);
      setCurrentIndex(0);
      setResults([]);
      setFinished(false);
      resetForQuestion(nextDeck[0]);
    },
    [resetForQuestion],
  );

  useEffect(() => {
    if (finished || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (currentQuestion.type === 'choice' && !submitted) {
        const num = Number(e.key);
        if (num >= 1 && num <= currentQuestion.options.length && !e.metaKey && !e.ctrlKey && !e.altKey) {
          e.preventDefault();
          setSelectedOptionId(currentQuestion.options[num - 1].id);
          return;
        }
      }

      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey || (target && target.tagName !== 'BUTTON' && target.tagName !== 'A'))) {
        if (!submitted && canCheck) {
          e.preventDefault();
          handleCheck();
        } else if (submitted) {
          e.preventDefault();
          handleNext();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finished, currentQuestion, submitted, canCheck, handleCheck, handleNext]);

  if (deck.length === 0) {
    return (
      <div className="card card-padded" style={{ textAlign: 'center' }}>
        <h3 style={{ marginTop: 0, color: 'var(--color-ultramarine-deep)' }}>
          出題できる問題がありません
        </h3>
        <p style={{ color: 'var(--color-ink-muted)', fontSize: '0.92rem' }}>
          条件を変更するか、モジュール学習で演習にチャレンジしてください。
        </p>
        {onBack && (
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            {backLabel}
          </button>
        )}
      </div>
    );
  }

  if (finished) {
    const total = results.length;
    const correctCount = results.filter((r) => r.isCorrect).length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const missed = results.filter((r) => !r.isCorrect);

    const byType: Record<QuizQuestion['type'], { total: number; correct: number }> = {
      choice: { total: 0, correct: 0 },
      ordering: { total: 0, correct: 0 },
      inclusion: { total: 0, correct: 0 },
    };
    for (const r of results) {
      byType[r.question.type].total += 1;
      if (r.isCorrect) byType[r.question.type].correct += 1;
    }

    const ringClass = pct >= 80 ? 'is-high' : pct < 50 ? 'is-low' : '';

    return (
      <div className="card quiz-summary">
        <div className="quiz-summary-hero">
          <div className={`quiz-score-ring ${ringClass}`} aria-label={`正答率 ${pct}%`}>
            <span className="quiz-score-pct">{pct}%</span>
            <span className="quiz-score-sub">
              {correctCount} / {total} 問
            </span>
          </div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <Badge tone={pct >= 80 ? 'peridot' : pct < 50 ? 'pink' : 'ultramarine'}>
              <Trophy size={13} aria-hidden="true" />
              セッション完了
            </Badge>
            <h2 style={{ margin: '8px 0 6px', fontSize: '1.35rem', color: 'var(--color-ultramarine-deep)' }}>
              {title}
            </h2>
            <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--color-ink-secondary)' }}>
              {pct === 100
                ? '全問正解！Liferay JSPの構造と設計原則を完璧に捉えられています。'
                : pct >= 70
                  ? '良い調子です！間違えた問題を確認して知識を盤石にしましょう。'
                  : 'まずは復習ポイントから。間違えた問題は自動で「苦手・保存済み」に追加されています。'}
            </p>
          </div>
        </div>

        <div>
          <h3 style={{ margin: '0 0 10px', fontSize: '1rem', color: 'var(--color-ultramarine-deep)' }}>
            出題形式別の正答率
          </h3>
          <div className="quiz-summary-grid">
            {(['choice', 'ordering', 'inclusion'] as const)
              .filter((t) => byType[t].total > 0)
              .map((t) => {
                const stat = byType[t];
                const typePct = Math.round((stat.correct / stat.total) * 100);
                return (
                  <div key={t} className="quiz-breakdown-card">
                    <span className="quiz-breakdown-label">{TYPE_LABELS[t]}</span>
                    <span className="quiz-breakdown-val">
                      {typePct}%{' '}
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-ink-muted)' }}>
                        ({stat.correct}/{stat.total})
                      </span>
                    </span>
                    <ProgressBar value={stat.correct} max={stat.total} slim />
                  </div>
                );
              })}
          </div>
        </div>

        {missed.length > 0 && (
          <div>
            <h3 style={{ margin: '0 0 10px', fontSize: '1rem', color: 'var(--color-pink-text)' }}>
              間違えた問題（{missed.length}問）
            </h3>
            <div className="quiz-missed-list">
              {missed.map(({ question }) => (
                <div key={question.id} className="quiz-missed-item">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    <Badge tone="neutral">{TYPE_LABELS[question.type]}</Badge>
                    <Badge tone={DIFF_META[question.difficulty].tone}>
                      {DIFF_META[question.difficulty].label}
                    </Badge>
                  </div>
                  <p className="quiz-missed-prompt">{question.prompt}</p>
                  <p className="quiz-missed-exp">{question.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="quiz-summary-actions">
          {missed.length > 0 && (
            <button
              type="button"
              className="btn btn-accent-pink"
              onClick={() => startDeck(missed.map((m) => m.question), true)}
            >
              <RotateCcw size={16} aria-hidden="true" />
              間違えた{missed.length}問をやり直す
            </button>
          )}
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => startDeck(questions, true)}
          >
            <Shuffle size={16} aria-hidden="true" />
            全問シャッフルで再挑戦
          </button>
          {onBack && (
            <button type="button" className="btn btn-secondary" onClick={onBack}>
              <ArrowLeft size={16} aria-hidden="true" />
              {backLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  const isBookmarked = bookmarkedIds.includes(currentQuestion.id);
  const diffMeta = DIFF_META[currentQuestion.difficulty];

  return (
    <div className="quiz-session">
      <div className="quiz-session-top">
        <div className="quiz-session-meta">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            {onBack && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}>
                <ArrowLeft size={15} aria-hidden="true" />
                {backLabel}
              </button>
            )}
            <h2 className="quiz-session-title">{title}</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="quiz-session-counter">
              第 {currentIndex + 1} / {deck.length} 問
            </span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => startDeck(deck, true)}
              title="問題をシャッフルして最初からやり直す"
            >
              <Shuffle size={14} aria-hidden="true" />
              シャッフル
            </button>
          </div>
        </div>
        <ProgressBar
          value={submitted ? currentIndex + 1 : currentIndex}
          max={deck.length}
          slim
          label={`演習進捗 ${currentIndex + 1} / ${deck.length}`}
        />
      </div>

      <article className="card quiz-card">
        <div className="quiz-card-badges">
          <div className="quiz-badge-group">
            <Badge tone="ultramarine">{TYPE_LABELS[currentQuestion.type]}</Badge>
            <Badge tone={diffMeta.tone}>難易度: {diffMeta.label}</Badge>
          </div>
          <button
            type="button"
            className={`quiz-bookmark-btn${isBookmarked ? ' is-active' : ''}`}
            onClick={() => onToggleBookmark(currentQuestion.id)}
            aria-pressed={isBookmarked}
          >
            {isBookmarked ? (
              <BookmarkCheck size={14} aria-hidden="true" />
            ) : (
              <Bookmark size={14} aria-hidden="true" />
            )}
            {isBookmarked ? '保存済み' : '保存'}
          </button>
        </div>

        <h3 className="quiz-prompt">{currentQuestion.prompt}</h3>

        {currentQuestion.codeContext && (
          <div className="quiz-code-context">
            <div className="quiz-code-context-head">コード参照</div>
            <pre>
              <code>{currentQuestion.codeContext}</code>
            </pre>
          </div>
        )}

        {currentQuestion.type === 'choice' && (
          <ChoiceQuestionCard
            question={currentQuestion}
            selectedOptionId={selectedOptionId}
            submitted={submitted}
            onSelect={setSelectedOptionId}
          />
        )}

        {currentQuestion.type === 'ordering' && (
          <OrderingQuestionCard
            question={currentQuestion}
            order={order}
            submitted={submitted}
            onChangeOrder={setOrder}
          />
        )}

        {currentQuestion.type === 'inclusion' && (
          <InclusionQuestionCard
            question={currentQuestion}
            placements={placements}
            submitted={submitted}
            onChangePlacements={setPlacements}
          />
        )}

        {submitted && (
          <QuizFeedbackPanel
            question={currentQuestion}
            isCorrect={lastCorrect}
            showGuides={showGuides}
            isBookmarked={isBookmarked}
            onToggleBookmark={() => onToggleBookmark(currentQuestion.id)}
            onToggleGuides={onToggleGuides}
          />
        )}

        <div className="quiz-action-bar">
          <span className="quiz-shortcut-hint">
            {currentQuestion.type === 'choice' && !submitted && (
              <>
                <kbd>1</kbd>〜<kbd>{currentQuestion.options.length}</kbd> で選択 ／{' '}
              </>
            )}
            <kbd>Ctrl</kbd>+<kbd>Enter</kbd> で{submitted ? '次へ' : '判定'}
          </span>

          {!submitted ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleCheck}
              disabled={!canCheck}
            >
              <Check size={17} aria-hidden="true" />
              回答をチェック
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-accent-peridot"
              onClick={handleNext}
            >
              {currentIndex + 1 >= deck.length ? '結果を見る' : '次の問題へ'}
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          )}
        </div>
      </article>
    </div>
  );
}
