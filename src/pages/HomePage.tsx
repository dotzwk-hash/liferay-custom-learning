import { useRef, useState, type ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Download,
  Dumbbell,
  Flame,
  GitCompareArrows,
  RotateCcw,
  Target,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ALL_QUESTIONS,
  ALL_SLIDES,
  PROGRAMS,
  getModulesByProgram,
  getQuestionsByModule,
  getQuestionsByProgram,
  getSlidesByModule,
  getSlidesByProgram,
  resolveProgram,
} from '../data';
import type { GuideRole } from '../types/content';
import type { UserProgress } from '../types/progress';
import { GUIDE_PROFILES, GuideAvatar } from '../components/guides/GuideAvatar';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Modal } from '../components/ui/Modal';
import '../components/quiz/quiz.css';

interface HomePageProps {
  progress: UserProgress;
  onSelectProgram: (programId: string) => void;
  onExportJson: () => void;
  onImportJson: (jsonText: string) => { ok: boolean; message: string };
  onResetProgress: () => void;
}

function HeroGraphic() {
  return (
    <svg
      viewBox="0 0 420 310"
      width="100%"
      role="img"
      aria-label="Liferay JSPとOSGi拡張構造を表す幾何学イラスト"
      style={{ maxWidth: 420 }}
    >
      <rect x="18" y="18" width="384" height="274" rx="28" fill="#F7F8FC" stroke="#D9E0F2" strokeWidth="2" />
      <circle cx="348" cy="70" r="46" fill="#E9EEF9" />
      <circle cx="72" cy="242" r="34" fill="#F2FCE2" />
      <circle cx="352" cy="242" r="18" fill="#FDE7F1" />

      <rect x="52" y="54" width="316" height="196" rx="20" fill="#FFFFFF" stroke="#1F3C9A" strokeWidth="2.5" />
      <rect x="52" y="54" width="316" height="36" rx="18" fill="#1F3C9A" />
      <rect x="52" y="72" width="316" height="18" fill="#1F3C9A" />
      <circle cx="74" cy="72" r="5" fill="#EC1E79" />
      <circle cx="92" cy="72" r="5" fill="#84CC16" />
      <circle cx="110" cy="72" r="5" fill="#FFFFFF" opacity="0.85" />
      <text x="128" y="77" fill="#FFFFFF" fontSize="12" fontWeight="700" fontFamily="monospace">
        3-Way JSP / OSGi Craft
      </text>

      <rect x="74" y="108" width="128" height="62" rx="12" fill="#E9EEF9" stroke="#C9D5F0" strokeWidth="1.8" />
      <rect x="86" y="121" width="52" height="10" rx="5" fill="#1F3C9A" />
      <rect x="86" y="139" width="96" height="7" rx="3.5" fill="#5B78CE" opacity="0.6" />
      <rect x="86" y="152" width="76" height="7" rx="3.5" fill="#5B78CE" opacity="0.4" />

      <rect x="218" y="108" width="128" height="62" rx="12" fill="#F2FCE2" stroke="#C8E896" strokeWidth="1.8" />
      <rect x="230" y="121" width="60" height="10" rx="5" fill="#4D7C0F" />
      <rect x="230" y="139" width="94" height="7" rx="3.5" fill="#84CC16" opacity="0.7" />
      <rect x="230" y="152" width="70" height="7" rx="3.5" fill="#84CC16" opacity="0.5" />

      <rect x="74" y="186" width="272" height="44" rx="12" fill="#FDE7F1" stroke="#F8B7D4" strokeWidth="1.8" />
      <circle cx="98" cy="208" r="10" fill="#EC1E79" />
      <path d="M94 208L97.2 211.2L102.5 205" fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="120" y="199" width="140" height="8" rx="4" fill="#BE185D" opacity="0.8" />
      <rect x="120" y="213" width="198" height="6" rx="3" fill="#EC1E79" opacity="0.45" />

      <path d="M202 139H218" stroke="#1F3C9A" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M138 170V186" stroke="#1F3C9A" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M282 170V186" stroke="#4D7C0F" strokeWidth="2" strokeDasharray="4 3" />
    </svg>
  );
}

const GUIDE_ORDER: GuideRole[] = ['pathos', 'logos', 'ethos'];

export function HomePage({
  progress,
  onSelectProgram,
  onExportJson,
  onImportJson,
  onResetProgress,
}: HomePageProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [backupNotice, setBackupNotice] = useState<{ ok: boolean; message: string } | null>(null);
  const [resetModalOpen, setResetModalOpen] = useState(false);

  const activeProgram = resolveProgram(progress.selectedProgramId);
  const programModules = getModulesByProgram(activeProgram.id);
  const programSlides = getSlidesByProgram(activeProgram.id);
  const programQuestions = getQuestionsByProgram(activeProgram.id);
  const firstModule = programModules[0];

  const completedSlidesCount = programSlides.filter((s) =>
    progress.completedSlideIds.includes(s.id),
  ).length;
  const slidePct =
    programSlides.length > 0 ? Math.round((completedSlidesCount / programSlides.length) * 100) : 0;

  const allCompletedSlidesCount = progress.completedSlideIds.filter((id) =>
    ALL_SLIDES.some((s) => s.id === id),
  ).length;

  let progAttempts = 0;
  let progCorrect = 0;
  let progAnsweredUnique = 0;
  for (const q of programQuestions) {
    const rec = progress.questionRecords[q.id];
    if (rec) {
      progAnsweredUnique += 1;
      progAttempts += rec.attempts;
      progCorrect += rec.correct;
    }
  }
  const accuracyPct = progAttempts > 0 ? Math.round((progCorrect / progAttempts) * 100) : 0;

  const allAnsweredUnique = Object.keys(progress.questionRecords).filter((id) =>
    ALL_QUESTIONS.some((q) => q.id === id),
  ).length;

  const weakCount = programQuestions.filter(
    (q) =>
      progress.bookmarkedQuestionIds.includes(q.id) ||
      progress.questionRecords[q.id]?.lastCorrect === false,
  ).length;

  const allWeakCount = ALL_QUESTIONS.filter(
    (q) =>
      progress.bookmarkedQuestionIds.includes(q.id) ||
      progress.questionRecords[q.id]?.lastCorrect === false,
  ).length;

  const handleImportChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const result = onImportJson(text);
      setBackupNotice(result);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  return (
    <div className="home-stack">
      {/* Hero */}
      <section className="hero-card" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <span className="hero-eyebrow">
            {activeProgram.versionRange} ／ {activeProgram.badge}（全{programModules.length}モジュール）
          </span>
          <h1 id="hero-heading" className="hero-title">
            Liferay の <span className="hero-title-accent">JSP 読解</span>と
            <br />
            {activeProgram.id === 'upgrade-2024q1-5-to-33'
              ? '安全なフック移行を図解で攻略'
              : '安全なカスタマイズを図解で攻略'}
          </h1>
          <p className="hero-lead">{activeProgram.description}</p>
          <div className="hero-cta-row">
            <Link to={`/module/${firstModule?.id ?? 'u1'}`} className="btn btn-primary">
              <BookOpen size={17} aria-hidden="true" />
              {firstModule?.code ?? 'M1'}から学習を始める
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/drill" className="btn btn-secondary">
              <Dumbbell size={17} aria-hidden="true" />
              総合演習に挑む
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <HeroGraphic />
        </div>
      </section>

      {/* Version / Program Switcher */}
      <section aria-labelledby="program-switcher-heading">
        <div className="section-head">
          <div>
            <h2 id="program-switcher-heading" className="section-title">
              バージョン・目的別 学習プログラム切替
            </h2>
            <p className="section-desc">
              現在の業務に合わせてトラックを切り替えると、モジュール構成・ヘッダー導線・演習スコープが自動で連動します（学習進捗はすべて共有・保持されます）。
            </p>
          </div>
          <Badge tone={activeProgram.accent}>
            <GitCompareArrows size={13} aria-hidden="true" />
            選択中: {activeProgram.shortTitle}
          </Badge>
        </div>

        <div className="program-switcher-grid" role="radiogroup" aria-label="学習プログラム選択">
          {PROGRAMS.map((program) => {
            const isSelected = program.id === activeProgram.id;
            const pSlides = getSlidesByProgram(program.id);
            const pQuestions = getQuestionsByProgram(program.id);
            const pDoneSlides = pSlides.filter((s) =>
              progress.completedSlideIds.includes(s.id),
            ).length;
            const pPct = pSlides.length > 0 ? Math.round((pDoneSlides / pSlides.length) * 100) : 0;

            return (
              <button
                key={program.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`program-card accent-${program.accent}${isSelected ? ' is-selected' : ''}`}
                onClick={() => onSelectProgram(program.id)}
              >
                <div>
                  <div className="program-card-badges">
                    <Badge tone={program.accent}>{program.badge}</Badge>
                    {program.recommended && <Badge tone="pink">現在の業務推奨</Badge>}
                  </div>
                  <div className="program-card-version">{program.versionRange}</div>
                  <h3 className="program-card-title">{program.title}</h3>
                  <p className="program-card-desc">{program.subtitle}</p>
                  <div className="program-highlights">
                    {program.highlights.map((item) => (
                      <span key={item} className="program-highlight-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="program-card-footer">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      color: 'var(--color-ink-muted)',
                    }}
                  >
                    <span>
                      {program.moduleIds.length}モジュール ／ {pQuestions.length}問
                    </span>
                    <span>
                      スライド {pDoneSlides}/{pSlides.length} ({pPct}%)
                    </span>
                  </div>
                  <ProgressBar value={pDoneSlides} max={pSlides.length} slim />
                  <span className="program-selected-indicator">
                    {isSelected ? (
                      <>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        選択中のプログラム
                      </>
                    ) : (
                      'クリックしてこのプログラムへ切替'
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Progress Dashboard */}
      <section aria-labelledby="dashboard-heading">
        <div className="section-head">
          <div>
            <h2 id="dashboard-heading" className="section-title">
              学習ダッシュボード（{activeProgram.shortTitle}）
            </h2>
            <p className="section-desc">
              すべての記録はこのブラウザの localStorage に自動保存されます。
            </p>
          </div>
          <Badge tone="ultramarine">
            トラック進捗 {slidePct}%
          </Badge>
        </div>
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">
              <CheckCircle2 size={15} color="var(--color-peridot-text)" aria-hidden="true" />
              完了スライド
            </span>
            <span className="stat-value">
              {completedSlidesCount}{' '}
              <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-ink-muted)' }}>
                / {programSlides.length}
              </span>
            </span>
            <ProgressBar value={completedSlidesCount} max={programSlides.length} slim />
            <span className="stat-sub">
              全トラック合計 {allCompletedSlidesCount} / {ALL_SLIDES.length}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              <Dumbbell size={15} color="var(--color-ultramarine)" aria-hidden="true" />
              回答済み問題
            </span>
            <span className="stat-value">
              {progAnsweredUnique}{' '}
              <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-ink-muted)' }}>
                / {programQuestions.length}
              </span>
            </span>
            <span className="stat-sub">
              全トラック合計 {allAnsweredUnique} / {ALL_QUESTIONS.length}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              <Target size={15} color="var(--color-peridot-text)" aria-hidden="true" />
              トラック正答率
            </span>
            <span className={`stat-value${progAttempts > 0 && accuracyPct >= 70 ? ' is-peridot' : ''}`}>
              {progAttempts > 0 ? `${accuracyPct}%` : '—'}
            </span>
            <span className="stat-sub">
              {progAttempts > 0 ? `正解 ${progCorrect} / ${progAttempts}` : 'まだ回答履歴がありません'}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              <Flame size={15} color="var(--color-pink)" aria-hidden="true" />
              連続学習日数
            </span>
            <span className="stat-value is-pink">{progress.streakDays} 日</span>
            <span className="stat-sub">
              {progress.lastStudiedDate ? `最終学習: ${progress.lastStudiedDate}` : '今日からスタート！'}
            </span>
          </div>

          <div className="stat-card">
            <span className="stat-label">
              <Bookmark size={15} color="var(--color-pink)" aria-hidden="true" />
              苦手・復習リスト
            </span>
            <span className="stat-value">{weakCount} 問</span>
            <span className="stat-sub">全トラック合計 {allWeakCount} 問</span>
          </div>
        </div>
      </section>

      {/* Quick Launch Strip */}
      <section aria-label="クイックアクセス">
        <div className="quick-strip">
          <Link to="/drill" className="quick-card">
            <span className="quick-icon tone-ultramarine">
              <Dumbbell size={22} aria-hidden="true" />
            </span>
            <div>
              <h3 className="quick-title">総合演習ハブ</h3>
              <p className="quick-desc">トラック内／全{ALL_QUESTIONS.length}問横断で演習</p>
            </div>
          </Link>

          <Link to="/drill?mode=weak" className="quick-card">
            <span className="quick-icon tone-pink">
              <RotateCcw size={22} aria-hidden="true" />
            </span>
            <div>
              <h3 className="quick-title">苦手リトライ ({weakCount}問)</h3>
              <p className="quick-desc">保存済み・間違えた問題だけ集中復習</p>
            </div>
          </Link>

          <Link to="/reference" className="quick-card">
            <span className="quick-icon tone-peridot">
              <Code2 size={22} aria-hidden="true" />
            </span>
            <div>
              <h3 className="quick-title">API辞書（Kernel &amp; Taglib）</h3>
              <p className="quick-desc">「移行差分注意」タグで頻出APIを逆引き</p>
            </div>
          </Link>
        </div>
      </section>

      {/* 3 Guides */}
      <section aria-labelledby="guides-heading">
        <div className="section-head">
          <div>
            <h2 id="guides-heading" className="section-title">
              3名のガイドキャラクター
            </h2>
            <p className="section-desc">
              パトス・ロゴス・エートスの3視点から、疑問・構造・実務知をセットで届けます。
            </p>
          </div>
        </div>
        <div className="guides-grid">
          {GUIDE_ORDER.map((role) => {
            const profile = GUIDE_PROFILES[role];
            const badgeTone = role === 'pathos' ? 'pink' : role === 'logos' ? 'ultramarine' : 'peridot';
            return (
              <article key={role} className={`guide-intro-card role-${role}`}>
                <div className="guide-intro-head">
                  <GuideAvatar role={role} size={56} />
                  <div>
                    <h3 className="guide-intro-name">{profile.name}</h3>
                    <div style={{ marginTop: 3 }}>
                      <Badge tone={badgeTone}>{profile.rhetoric}</Badge>
                    </div>
                  </div>
                </div>
                <p className="guide-intro-desc">{profile.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Active Program Module Grid */}
      <section aria-labelledby="modules-heading">
        <div className="section-head">
          <div>
            <h2 id="modules-heading" className="section-title">
              {activeProgram.shortTitle}：全{programModules.length}モジュール
            </h2>
            <p className="section-desc">
              おすすめの実務順で並んでいます。図解スライドで構造を理解し、各モジュールの定着演習で理解を固めましょう。
            </p>
          </div>
        </div>

        <div className="modules-grid">
          {programModules.map((mod) => {
            const slides = getSlidesByModule(mod.id);
            const questions = getQuestionsByModule(mod.id);
            const doneSlides = slides.filter((s) =>
              progress.completedSlideIds.includes(s.id),
            ).length;

            let modAttempts = 0;
            let modCorrect = 0;
            for (const q of questions) {
              const rec = progress.questionRecords[q.id];
              if (rec) {
                modAttempts += rec.attempts;
                modCorrect += rec.correct;
              }
            }
            const modAcc = modAttempts > 0 ? Math.round((modCorrect / modAttempts) * 100) : null;
            const accentTone = mod.accent;

            return (
              <article key={mod.id} className={`module-card accent-${accentTone}`}>
                <div>
                  <div className="module-card-head">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                      <Badge tone={accentTone}>{mod.code}</Badge>
                      {mod.trackTag && <Badge tone="neutral">{mod.trackTag}</Badge>}
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontSize: '0.76rem',
                        color: 'var(--color-ink-muted)',
                        fontWeight: 700,
                      }}
                    >
                      <Clock size={13} aria-hidden="true" />
                      約{mod.estimatedMinutes}分
                    </span>
                  </div>
                  <h3 className="module-card-title">{mod.title}</h3>
                  <p className="module-card-tagline">{mod.tagline}</p>
                </div>

                <div>
                  <div className="module-progress-row">
                    <span>
                      スライド {doneSlides} / {slides.length}
                    </span>
                    {modAcc !== null ? (
                      <Badge tone={modAcc >= 80 ? 'peridot' : modAcc < 50 ? 'pink' : 'ultramarine'}>
                        正答率 {modAcc}%
                      </Badge>
                    ) : (
                      <Badge tone="neutral">演習 {questions.length}問</Badge>
                    )}
                  </div>
                  <ProgressBar value={doneSlides} max={slides.length} slim />

                  <div className="module-card-actions" style={{ marginTop: 14 }}>
                    <Link
                      to={`/module/${mod.id}`}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                    >
                      <BookOpen size={14} aria-hidden="true" />
                      スライド
                    </Link>
                    <Link
                      to={`/module/${mod.id}?tab=quiz`}
                      className="btn btn-secondary btn-sm"
                      style={{ flex: 1 }}
                    >
                      <Dumbbell size={14} aria-hidden="true" />
                      定着演習
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Progress Backup Panel */}
      <section className="backup-panel" aria-labelledby="backup-heading">
        <div>
          <h2
            id="backup-heading"
            style={{
              margin: 0,
              fontSize: '1.02rem',
              fontWeight: 800,
              color: 'var(--color-ultramarine-deep)',
            }}
          >
            学習データのバックアップ・復元
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--color-ink-muted)' }}>
            別PC・別ブラウザへの移行時は JSON エクスポート／インポートをご利用ください。
          </p>
          {backupNotice && (
            <p
              role="status"
              style={{
                margin: '8px 0 0',
                fontSize: '0.84rem',
                fontWeight: 700,
                color: backupNotice.ok ? 'var(--color-peridot-text)' : 'var(--color-pink-text)',
              }}
            >
              {backupNotice.message}
            </p>
          )}
        </div>
        <div className="backup-actions">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onExportJson}>
            <Download size={15} aria-hidden="true" />
            JSONエクスポート
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={15} aria-hidden="true" />
            JSONインポート
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportChange}
            style={{ display: 'none' }}
          />
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setResetModalOpen(true)}
            style={{ color: 'var(--color-pink-text)' }}
          >
            <Trash2 size={15} aria-hidden="true" />
            リセット
          </button>
        </div>
      </section>

      <Modal
        open={resetModalOpen}
        title="学習進捗をリセットしますか？"
        onClose={() => setResetModalOpen(false)}
      >
        <p style={{ margin: '0 0 18px', fontSize: '0.92rem', color: 'var(--color-ink-secondary)' }}>
          完了スライド・問題履歴・ブックマーク・連続学習日数がすべて初期状態に戻ります。必要であれば先に JSON エクスポートを実行してください。
        </p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setResetModalOpen(false)}
          >
            キャンセル
          </button>
          <button
            type="button"
            className="btn btn-accent-pink btn-sm"
            onClick={() => {
              onResetProgress();
              setResetModalOpen(false);
              setBackupNotice({ ok: true, message: '学習進捗をリセットしました。' });
            }}
          >
            リセットする
          </button>
        </div>
      </Modal>
    </div>
  );
}
