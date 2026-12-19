import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Info,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import type { ModuleMeta, SlideItem } from '../../types/content';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';
import { GuideDialogueBox } from '../guides/GuideDialogueBox';
import { DiagramRenderer } from '../diagrams/DiagramRenderer';
import '../diagrams/diagrams.css';

export interface SlideViewerProps {
  module: ModuleMeta;
  slides: SlideItem[];
  completedSlideIds: string[];
  showGuides: boolean;
  onToggleGuides: () => void;
  onCompleteSlide: (slideId: string) => void;
  onStartQuiz: () => void;
  onBackToHome: () => void;
}

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    tag === 'BUTTON' ||
    tag === 'A'
  ) {
    return true;
  }
  if (target.isContentEditable) return true;
  if (target.closest('[role="button"], button, a, input, textarea, select')) {
    return true;
  }
  return false;
}

export function SlideViewer({
  module,
  slides,
  completedSlideIds,
  showGuides,
  onToggleGuides,
  onCompleteSlide,
  onStartQuiz,
  onBackToHome,
}: SlideViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  // Reset to first slide when module changes
  useEffect(() => {
    setCurrentIndex(0);
    setCopiedId(null);
  }, [module.id]);

  // Clamp index if slides length changes
  const safeIndex =
    slides.length === 0 ? 0 : Math.min(currentIndex, slides.length - 1);
  const currentSlide = slides[safeIndex];
  const isFirst = safeIndex === 0;
  const isLast = safeIndex >= slides.length - 1;

  const completedSet = useMemo(
    () => new Set(completedSlideIds),
    [completedSlideIds],
  );

  const completedCountInModule = useMemo(
    () => slides.filter((s) => completedSet.has(s.id)).length,
    [slides, completedSet],
  );

  // Mark current slide completed on view
  useEffect(() => {
    if (!currentSlide) return;
    if (!completedSet.has(currentSlide.id)) {
      onCompleteSlide(currentSlide.id);
    }
  }, [currentSlide, completedSet, onCompleteSlide]);

  // Cleanup copy timer on unmount
  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const scrollToTop = useCallback(() => {
    const prefersReduced = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    topRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, []);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      if (slides.length === 0) return;
      const clamped = Math.max(0, Math.min(slides.length - 1, nextIdx));
      if (currentSlide && !completedSet.has(currentSlide.id)) {
        onCompleteSlide(currentSlide.id);
      }
      setCurrentIndex(clamped);
      scrollToTop();
    },
    [slides.length, currentSlide, completedSet, onCompleteSlide, scrollToTop],
  );

  const handlePrev = useCallback(() => {
    if (!isFirst) {
      goToSlide(safeIndex - 1);
    }
  }, [isFirst, goToSlide, safeIndex]);

  const handleNext = useCallback(() => {
    if (!isLast) {
      goToSlide(safeIndex + 1);
    }
  }, [isLast, goToSlide, safeIndex]);

  // Keyboard ArrowLeft / ArrowRight navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (isInteractiveTarget(e.target)) return;

      if (e.key === 'ArrowLeft') {
        if (!isFirst) {
          e.preventDefault();
          handlePrev();
        }
      } else if (e.key === 'ArrowRight') {
        if (!isLast) {
          e.preventDefault();
          handleNext();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePrev, handleNext, isFirst, isLast]);

  const handleCopyCode = async (slide: SlideItem) => {
    if (!slide.codeSnippet) return;
    const text = slide.codeSnippet.code;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(slide.id);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedId(null);
    }, 1800);
  };

  if (!currentSlide) {
    return (
      <div className="card card-padded" style={{ textAlign: 'center' }}>
        <p style={{ color: 'var(--color-ink-muted)', marginBottom: 16 }}>
          このモジュールに表示できるスライドがありません。
        </p>
        <button type="button" className="btn btn-secondary" onClick={onBackToHome}>
          <ArrowLeft size={16} aria-hidden="true" />
          ホームに戻る
        </button>
      </div>
    );
  }

  const isCopied = copiedId === currentSlide.id;

  return (
    <div className="slide-viewer" ref={topRef}>
      {/* Top progress & module header */}
      <header className="sv-header">
        <div className="sv-header-top">
          <div className="sv-module-info">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onBackToHome}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              ホーム
            </button>
            <Badge tone={module.accent}>{module.code}</Badge>
            <h1 className="sv-module-title">{module.title}</h1>
          </div>

          <span className="sv-count" aria-live="polite">
            {safeIndex + 1} / {slides.length}
          </span>
        </div>

        <ProgressBar
          value={completedCountInModule}
          max={slides.length}
          slim
          label={`${module.title} スライド進捗 ${completedCountInModule} / ${slides.length}`}
        />

        <nav className="sv-dots" aria-label="スライド一覧ナビゲーション">
          {slides.map((slide, idx) => {
            const isActive = idx === safeIndex;
            const isCompleted = completedSet.has(slide.id);
            return (
              <button
                key={slide.id}
                type="button"
                className={`sv-dot${isCompleted ? ' is-completed' : ''}${
                  isActive ? ' is-active' : ''
                }`}
                aria-label={`スライド ${idx + 1}: ${slide.title}${
                  isCompleted ? '（閲覧済み）' : ''
                }`}
                aria-current={isActive ? 'step' : undefined}
                title={`${idx + 1}. ${slide.title}`}
                onClick={() => goToSlide(idx)}
              />
            );
          })}
        </nav>
      </header>

      {/* Main slide body card */}
      <article className="sv-card" aria-labelledby={`slide-title-${currentSlide.id}`}>
        <div className="sv-slide-head">
          <div className="sv-slide-title-row">
            <h2 id={`slide-title-${currentSlide.id}`} className="sv-slide-title">
              {currentSlide.title}
            </h2>
            {currentSlide.versionNote && (
              <span className="sv-version-pill">
                <Info size={13} aria-hidden="true" />
                {currentSlide.versionNote}
              </span>
            )}
          </div>
          {currentSlide.subtitle && (
            <p className="sv-slide-subtitle">{currentSlide.subtitle}</p>
          )}
        </div>

        {/* Key takeaway highlight banner */}
        <div className="sv-takeaway" role="note" aria-label="このスライドの要点">
          <span className="sv-takeaway-icon" aria-hidden="true">
            <Lightbulb size={16} />
          </span>
          <div>
            <span className="sv-takeaway-label">KEY TAKEAWAY</span>
            <p className="sv-takeaway-text">{currentSlide.keyTakeaway}</p>
          </div>
        </div>

        {/* Interactive Diagram */}
        <DiagramRenderer
          type={currentSlide.diagramType}
          title={currentSlide.diagramTitle}
          caption={currentSlide.diagramCaption}
          items={currentSlide.diagramItems}
          annotatedJspLines={currentSlide.annotatedJspLines}
        />

        {/* Optional bullet point cards */}
        {currentSlide.bulletPoints && currentSlide.bulletPoints.length > 0 && (
          <ul className="sv-bullets" aria-label="要点まとめ">
            {currentSlide.bulletPoints.map((point, idx) => (
              <li className="sv-bullet-card" key={`${currentSlide.id}-bp-${idx}`}>
                <CheckCircle2
                  size={17}
                  className="sv-bullet-icon"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Optional code snippet with copy button */}
        {currentSlide.codeSnippet && (
          <div className="code-block">
            <div className="code-block-header">
              <span>
                {currentSlide.codeSnippet.label} ({currentSlide.codeSnippet.language})
              </span>
              <button
                type="button"
                className={`sv-code-copy-btn${isCopied ? ' is-copied' : ''}`}
                onClick={() => handleCopyCode(currentSlide)}
                aria-label="コードをコピー"
              >
                {isCopied ? (
                  <>
                    <Check size={13} aria-hidden="true" />
                    コピー済み
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" />
                    コピー
                  </>
                )}
              </button>
            </div>
            <pre>
              <code>{currentSlide.codeSnippet.code}</code>
            </pre>
          </div>
        )}

        {/* Guide dialogue box */}
        {currentSlide.dialogues.length > 0 && (
          <GuideDialogueBox
            dialogues={currentSlide.dialogues}
            visible={showGuides}
            onToggleVisible={onToggleGuides}
          />
        )}
      </article>

      {/* Bottom navigation bar */}
      <footer className="sv-footer">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handlePrev}
          disabled={isFirst}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          前へ
        </button>

        <span className="sv-kbd-hint" aria-hidden="true">
          <Sparkles size={14} color="var(--color-ultramarine)" />
          <kbd className="sv-kbd">←</kbd>
          <kbd className="sv-kbd">→</kbd>
          キーでスライド移動
        </span>

        {isLast ? (
          <button
            type="button"
            className="btn btn-accent-pink"
            onClick={() => {
              if (!completedSet.has(currentSlide.id)) {
                onCompleteSlide(currentSlide.id);
              }
              onStartQuiz();
            }}
          >
            <ClipboardCheck size={17} aria-hidden="true" />
            このモジュールの演習へ進む
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={handleNext}>
            次へ
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
      </footer>
    </div>
  );
}
