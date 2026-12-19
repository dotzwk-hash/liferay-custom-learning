import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { BookOpen, Dumbbell, GitCompareArrows } from 'lucide-react';
import {
  PROGRAMS,
  getModuleById,
  getModulesByProgram,
  getQuestionsByModule,
  getSlidesByModule,
  resolveProgram,
} from '../data';
import type { UserProgress } from '../types/progress';
import { Badge } from '../components/ui/Badge';
import { SlideViewer } from '../components/slides/SlideViewer';
import { QuizSession } from '../components/quiz/QuizSession';
import '../components/quiz/quiz.css';

interface ModulePageProps {
  progress: UserProgress;
  onSelectProgram: (programId: string) => void;
  onCompleteSlide: (slideId: string) => void;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onToggleBookmark: (questionId: string) => void;
  onToggleGuides: () => void;
}

export function ModulePage({
  progress,
  onSelectProgram,
  onCompleteSlide,
  onRecordAnswer,
  onToggleBookmark,
  onToggleGuides,
}: ModulePageProps) {
  const { moduleId } = useParams<{ moduleId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeProgram = resolveProgram(progress.selectedProgramId);
  const programModules = useMemo(
    () => getModulesByProgram(activeProgram.id),
    [activeProgram.id],
  );

  const resolvedModule =
    (moduleId ? getModuleById(moduleId) : undefined) ?? programModules[0];
  const initialMode = searchParams.get('tab') === 'quiz' ? 'quiz' : 'slides';
  const [mode, setMode] = useState<'slides' | 'quiz'>(initialMode);

  useEffect(() => {
    setMode(searchParams.get('tab') === 'quiz' ? 'quiz' : 'slides');
  }, [searchParams, resolvedModule?.id]);

  const slides = useMemo(
    () => (resolvedModule ? getSlidesByModule(resolvedModule.id) : []),
    [resolvedModule],
  );
  const questions = useMemo(
    () => (resolvedModule ? getQuestionsByModule(resolvedModule.id) : []),
    [resolvedModule],
  );

  if (!resolvedModule) {
    return (
      <div className="card card-padded" style={{ textAlign: 'center' }}>
        <h2>モジュールが見つかりませんでした</h2>
        <Link to="/" className="btn btn-primary">
          ホームへ戻る
        </Link>
      </div>
    );
  }

  const isInActiveProgram = activeProgram.moduleIds.includes(resolvedModule.id);
  const suggestedProgram = !isInActiveProgram
    ? PROGRAMS.find((p) => p.moduleIds.includes(resolvedModule.id))
    : undefined;

  const switchMode = (next: 'slides' | 'quiz') => {
    setMode(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'quiz') {
      params.set('tab', 'quiz');
    } else {
      params.delete('tab');
    }
    setSearchParams(params, { replace: true });
  };

  return (
    <div className="module-page">
      {/* Program-scoped Module Switcher Chips */}
      <nav
        className="module-chips-row"
        aria-label={`${activeProgram.shortTitle} モジュール切り替え`}
      >
        {programModules.map((m) => {
          const isActive = m.id === resolvedModule.id;
          return (
            <Link
              key={m.id}
              to={`/module/${m.id}${mode === 'quiz' ? '?tab=quiz' : ''}`}
              className={`module-chip${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span>{m.code}</span>
              <span>{m.shortTitle}</span>
            </Link>
          );
        })}
      </nav>

      {/* Notice if URL points outside current program */}
      {!isInActiveProgram && (
        <div className="program-outside-banner" role="status">
          <span>
            表示中の {resolvedModule.code}（{resolvedModule.shortTitle}）は現在のプログラム「
            {activeProgram.shortTitle}」外のモジュールです。
          </span>
          {suggestedProgram && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onSelectProgram(suggestedProgram.id)}
            >
              <GitCompareArrows size={14} aria-hidden="true" />
              「{suggestedProgram.shortTitle}」へ切り替える
            </button>
          )}
        </div>
      )}

      {/* Module Header & Mode Tabs */}
      <section className="module-hero-strip">
        <div style={{ flex: 1, minWidth: 220 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            <Badge tone={resolvedModule.accent}>{resolvedModule.code}</Badge>
            {resolvedModule.trackTag && <Badge tone="neutral">{resolvedModule.trackTag}</Badge>}
            <Badge tone="neutral">約{resolvedModule.estimatedMinutes}分</Badge>
            <Badge tone="neutral">
              スライド{slides.length}枚 ／ 演習{questions.length}問
            </Badge>
          </div>
          <h1 className="module-hero-title">{resolvedModule.title}</h1>
          <p className="module-hero-tagline">{resolvedModule.tagline}</p>
        </div>

        <div className="mode-tabs" role="tablist" aria-label="学習モード切替">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'slides'}
            className={`mode-tab${mode === 'slides' ? ' is-active' : ''}`}
            onClick={() => switchMode('slides')}
          >
            <BookOpen size={16} aria-hidden="true" />
            図解スライド学習
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'quiz'}
            className={`mode-tab${mode === 'quiz' ? ' is-active' : ''}`}
            onClick={() => switchMode('quiz')}
          >
            <Dumbbell size={16} aria-hidden="true" />
            定着演習
          </button>
        </div>
      </section>

      {mode === 'slides' ? (
        <SlideViewer
          module={resolvedModule}
          slides={slides}
          completedSlideIds={progress.completedSlideIds}
          showGuides={progress.showGuides}
          onToggleGuides={onToggleGuides}
          onCompleteSlide={onCompleteSlide}
          onStartQuiz={() => switchMode('quiz')}
          onBackToHome={() => navigate('/')}
        />
      ) : (
        <QuizSession
          title={`${resolvedModule.code}：${resolvedModule.shortTitle} 定着演習`}
          questions={questions}
          showGuides={progress.showGuides}
          bookmarkedIds={progress.bookmarkedQuestionIds}
          onRecordAnswer={onRecordAnswer}
          onToggleBookmark={onToggleBookmark}
          onToggleGuides={onToggleGuides}
          onBack={() => switchMode('slides')}
          backLabel="スライドに戻る"
          shuffleOnStart={false}
        />
      )}
    </div>
  );
}
