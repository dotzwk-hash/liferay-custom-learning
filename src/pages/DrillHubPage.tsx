import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookmarkCheck,
  Code2,
  Dumbbell,
  GitCompareArrows,
  Layers,
  ListChecks,
  ListOrdered,
  Shuffle,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  MODULES,
  getModuleById,
  getModulesByProgram,
  getQuestionsByModule,
  getQuestionsByProgram,
  resolveProgram,
} from '../data';
import type { QuizQuestion } from '../types/content';
import type { UserProgress } from '../types/progress';
import { Badge } from '../components/ui/Badge';
import { QuizSession } from '../components/quiz/QuizSession';
import '../components/quiz/quiz.css';

interface DrillHubPageProps {
  progress: UserProgress;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onToggleBookmark: (questionId: string) => void;
  onToggleGuides: () => void;
}

interface ActiveDrill {
  title: string;
  questions: QuizQuestion[];
  shuffle: boolean;
}

function sampleQuestions(list: QuizQuestion[], count: number): QuizQuestion[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

export function DrillHubPage({
  progress,
  onRecordAnswer,
  onToggleBookmark,
  onToggleGuides,
}: DrillHubPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeDrill, setActiveDrill] = useState<ActiveDrill | null>(null);
  const [scope, setScope] = useState<'program' | 'all'>('program');

  const activeProgram = resolveProgram(progress.selectedProgramId);
  const scopeModules = useMemo(
    () => (scope === 'program' ? getModulesByProgram(activeProgram.id) : MODULES),
    [scope, activeProgram.id],
  );
  const poolQuestions = useMemo(
    () => (scope === 'program' ? getQuestionsByProgram(activeProgram.id) : ALL_QUESTIONS),
    [scope, activeProgram.id],
  );
  const scopeLabel = scope === 'program' ? activeProgram.shortTitle : '全プログラム横断';

  const choiceQuestions = useMemo(
    () => poolQuestions.filter((q) => q.type === 'choice'),
    [poolQuestions],
  );
  const orderingQuestions = useMemo(
    () => poolQuestions.filter((q) => q.type === 'ordering'),
    [poolQuestions],
  );
  const inclusionQuestions = useMemo(
    () => poolQuestions.filter((q) => q.type === 'inclusion'),
    [poolQuestions],
  );
  const weakQuestions = useMemo(
    () =>
      poolQuestions.filter(
        (q) =>
          progress.bookmarkedQuestionIds.includes(q.id) ||
          progress.questionRecords[q.id]?.lastCorrect === false,
      ),
    [poolQuestions, progress.bookmarkedQuestionIds, progress.questionRecords],
  );
  const apiReadingQuestions = useMemo(
    () =>
      poolQuestions.filter(
        (q) =>
          (q.relatedRefIds && q.relatedRefIds.length > 0) ||
          q.moduleId === 'm3' ||
          q.moduleId === 'u3',
      ),
    [poolQuestions],
  );

  useEffect(() => {
    const modeParam = searchParams.get('mode');
    const moduleParam = searchParams.get('module');

    if (modeParam === 'weak') {
      const targetWeak = getQuestionsByProgram(activeProgram.id).filter(
        (q) =>
          progress.bookmarkedQuestionIds.includes(q.id) ||
          progress.questionRecords[q.id]?.lastCorrect === false,
      );
      setActiveDrill({
        title: `苦手・ブックマーク復習ドリル（${activeProgram.shortTitle}）`,
        questions: targetWeak,
        shuffle: true,
      });
    } else if (moduleParam) {
      const mod = getModuleById(moduleParam);
      if (mod) {
        setActiveDrill({
          title: `${mod.code}：${mod.shortTitle} 演習`,
          questions: getQuestionsByModule(mod.id),
          shuffle: true,
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const closeDrill = () => {
    setActiveDrill(null);
    if (searchParams.toString()) {
      setSearchParams({}, { replace: true });
    }
  };

  if (activeDrill) {
    return (
      <QuizSession
        title={activeDrill.title}
        questions={activeDrill.questions}
        showGuides={progress.showGuides}
        bookmarkedIds={progress.bookmarkedQuestionIds}
        onRecordAnswer={onRecordAnswer}
        onToggleBookmark={onToggleBookmark}
        onToggleGuides={onToggleGuides}
        onBack={closeDrill}
        backLabel="総合演習ハブに戻る"
        shuffleOnStart={activeDrill.shuffle}
      />
    );
  }

  return (
    <div className="drill-page">
      <div className="section-head" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="section-title">総合演習ハブ</h1>
          <p className="section-desc">
            対象スコープを切り替えて、選択中トラック集中または全{ALL_QUESTIONS.length}問横断で演習できます。
          </p>
        </div>
        <div className="scope-toggle-bar" role="group" aria-label="演習対象スコープ切替">
          <button
            type="button"
            className={`scope-toggle-btn${scope === 'program' ? ' is-active' : ''}`}
            aria-pressed={scope === 'program'}
            onClick={() => setScope('program')}
          >
            <GitCompareArrows size={14} aria-hidden="true" />
            {activeProgram.shortTitle}（{getQuestionsByProgram(activeProgram.id).length}問）
          </button>
          <button
            type="button"
            className={`scope-toggle-btn${scope === 'all' ? ' is-active' : ''}`}
            aria-pressed={scope === 'all'}
            onClick={() => setScope('all')}
          >
            全プログラム横断（{ALL_QUESTIONS.length}問）
          </button>
        </div>
      </div>

      {/* Cross-module challenge */}
      <section aria-labelledby="drill-cross">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <h2
            id="drill-cross"
            style={{
              margin: 0,
              fontSize: '1.05rem',
              fontWeight: 800,
              color: 'var(--color-ultramarine-deep)',
            }}
          >
            総合チャレンジ
          </h2>
          <Badge tone={scope === 'program' ? activeProgram.accent : 'ultramarine'}>
            {scopeLabel}
          </Badge>
        </div>
        <div className="drill-grid">
          <article className="drill-card">
            <div>
              <Badge tone="peridot">クイック</Badge>
              <h3>ランダム 10問テスト</h3>
              <p>すきま時間で対象範囲から10問をランダム出題。知識の維持に最適です。</p>
            </div>
            <div className="drill-card-meta">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-ink-muted)' }}>
                10問（シャッフル）
              </span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  setActiveDrill({
                    title: `${scopeLabel} ランダム10問テスト`,
                    questions: sampleQuestions(poolQuestions, 10),
                    shuffle: true,
                  })
                }
              >
                <Shuffle size={14} aria-hidden="true" />
                開始
              </button>
            </div>
          </article>

          <article className="drill-card">
            <div>
              <Badge tone="ultramarine">標準</Badge>
              <h3>ランダム 20問テスト</h3>
              <p>3形式（一問一答・並び替え・包含分類）をバランスよく実力チェックします。</p>
            </div>
            <div className="drill-card-meta">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-ink-muted)' }}>
                20問（シャッフル）
              </span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  setActiveDrill({
                    title: `${scopeLabel} ランダム20問テスト`,
                    questions: sampleQuestions(poolQuestions, 20),
                    shuffle: true,
                  })
                }
              >
                <Shuffle size={14} aria-hidden="true" />
                開始
              </button>
            </div>
          </article>

          <article className="drill-card">
            <div>
              <Badge tone="pink">完全制覇</Badge>
              <h3>対象全問チャレンジ</h3>
              <p>現在のスコープに含まれるすべての問題に挑戦。実務前の総仕上げに。</p>
            </div>
            <div className="drill-card-meta">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-ink-muted)' }}>
                全 {poolQuestions.length} 問
              </span>
              <button
                type="button"
                className="btn btn-accent-pink btn-sm"
                onClick={() =>
                  setActiveDrill({
                    title: `${scopeLabel} 全問チャレンジ（${poolQuestions.length}問）`,
                    questions: poolQuestions,
                    shuffle: true,
                  })
                }
              >
                <Dumbbell size={14} aria-hidden="true" />
                開始
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Weak & API reading */}
      <section aria-labelledby="drill-focus">
        <h2
          id="drill-focus"
          style={{
            margin: '0 0 12px',
            fontSize: '1.05rem',
            fontWeight: 800,
            color: 'var(--color-ultramarine-deep)',
          }}
        >
          弱点克服・API/差分読解フォーカス
        </h2>
        <div className="drill-grid">
          <article className="drill-card" style={{ borderTop: '4px solid var(--color-pink)' }}>
            <div>
              <Badge tone="pink">
                <BookmarkCheck size={13} aria-hidden="true" />
                復習リスト
              </Badge>
              <h3>苦手・ブックマーク復習</h3>
              <p>直近で間違えた問題と、ブックマーク保存した問題だけをまとめて解き直します。</p>
            </div>
            <div className="drill-card-meta">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-pink-text)' }}>
                現在 {weakQuestions.length} 問
              </span>
              <button
                type="button"
                className="btn btn-accent-pink btn-sm"
                disabled={weakQuestions.length === 0}
                onClick={() =>
                  setActiveDrill({
                    title: `苦手・ブックマーク復習（${scopeLabel}）`,
                    questions: weakQuestions,
                    shuffle: true,
                  })
                }
              >
                開始
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </article>

          <article className="drill-card" style={{ borderTop: '4px solid var(--color-peridot)' }}>
            <div>
              <Badge tone="peridot">
                <Code2 size={13} aria-hidden="true" />
                リーディング
              </Badge>
              <h3>API・3-Way差分読解ドリル</h3>
              <p>API辞書と連動した問題や M3・U3（読解ラボ）の問題を集中的にトレーニングします。</p>
            </div>
            <div className="drill-card-meta">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-ink-muted)' }}>
                {apiReadingQuestions.length} 問
              </span>
              <button
                type="button"
                className="btn btn-accent-peridot btn-sm"
                disabled={apiReadingQuestions.length === 0}
                onClick={() =>
                  setActiveDrill({
                    title: `API・差分読解ドリル（${scopeLabel}）`,
                    questions: apiReadingQuestions,
                    shuffle: true,
                  })
                }
              >
                開始
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* By format */}
      <section aria-labelledby="drill-format">
        <h2
          id="drill-format"
          style={{
            margin: '0 0 12px',
            fontSize: '1.05rem',
            fontWeight: 800,
            color: 'var(--color-ultramarine-deep)',
          }}
        >
          形式別集中ドリル
        </h2>
        <div className="drill-grid">
          <article className="drill-card">
            <div>
              <Badge tone="ultramarine">
                <ListChecks size={13} aria-hidden="true" />
                一問一答
              </Badge>
              <h3>一問一答のみ</h3>
              <p>用語・役割・移行判断のスピードと正確性を鍛える単一選択問題セット。</p>
            </div>
            <div className="drill-card-meta">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-ink-muted)' }}>
                {choiceQuestions.length} 問
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={choiceQuestions.length === 0}
                onClick={() =>
                  setActiveDrill({
                    title: `一問一答 集中ドリル（${scopeLabel}）`,
                    questions: choiceQuestions,
                    shuffle: true,
                  })
                }
              >
                開始
              </button>
            </div>
          </article>

          <article className="drill-card">
            <div>
              <Badge tone="peridot">
                <ListOrdered size={13} aria-hidden="true" />
                並び替え
              </Badge>
              <h3>並び替えのみ</h3>
              <p>移行手順・ライフサイクル・検証順序を順序立てて定着させます。</p>
            </div>
            <div className="drill-card-meta">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-ink-muted)' }}>
                {orderingQuestions.length} 問
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={orderingQuestions.length === 0}
                onClick={() =>
                  setActiveDrill({
                    title: `並び替え 集中ドリル（${scopeLabel}）`,
                    questions: orderingQuestions,
                    shuffle: true,
                  })
                }
              >
                開始
              </button>
            </div>
          </article>

          <article className="drill-card">
            <div>
              <Badge tone="pink">
                <Layers size={13} aria-hidden="true" />
                包含・分類
              </Badge>
              <h3>包含関係のみ</h3>
              <p>階層構造・スコープ・差分トリアージを視覚的に分類して学びます。</p>
            </div>
            <div className="drill-card-meta">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-ink-muted)' }}>
                {inclusionQuestions.length} 問
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={inclusionQuestions.length === 0}
                onClick={() =>
                  setActiveDrill({
                    title: `包含・分類 集中ドリル（${scopeLabel}）`,
                    questions: inclusionQuestions,
                    shuffle: true,
                  })
                }
              >
                開始
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* By Module shortcut */}
      <section aria-labelledby="drill-modules">
        <h2
          id="drill-modules"
          style={{
            margin: '0 0 12px',
            fontSize: '1.05rem',
            fontWeight: 800,
            color: 'var(--color-ultramarine-deep)',
          }}
        >
          モジュール別ショートカット（{scopeLabel}）
        </h2>
        <div className="ref-pill-row">
          {scopeModules.map((mod) => {
            const count = getQuestionsByModule(mod.id).length;
            return (
              <button
                key={mod.id}
                type="button"
                className="ref-cat-pill"
                onClick={() =>
                  setActiveDrill({
                    title: `${mod.code}：${mod.shortTitle} 演習`,
                    questions: getQuestionsByModule(mod.id),
                    shuffle: true,
                  })
                }
              >
                <span>{mod.code}</span>
                <span>{mod.shortTitle}</span>
                <span style={{ opacity: 0.7 }}>({count})</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
