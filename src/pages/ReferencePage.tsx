import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, ChevronDown, ChevronUp, Code2, Search, X } from 'lucide-react';
import { API_CATEGORY_LABELS, API_REFERENCE, getModuleById } from '../data';
import type { ApiCategory } from '../types/content';
import { GUIDE_PROFILES, GuideAvatar } from '../components/guides/GuideAvatar';
import { Badge } from '../components/ui/Badge';
import '../components/quiz/quiz.css';

const ALL_CATEGORIES = Object.keys(API_CATEGORY_LABELS) as ApiCategory[];

export function ReferencePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const focusId = searchParams.get('focus');

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ApiCategory | 'all'>('all');
  const [selectedUseCase, setSelectedUseCase] = useState<string | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const entryRefs = useRef<Record<string, HTMLElement | null>>({});

  const useCases = useMemo(() => {
    const set = new Set<string>();
    for (const entry of API_REFERENCE) {
      for (const uc of entry.useCases) {
        set.add(uc);
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, 'ja'));
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: API_REFERENCE.length };
    for (const cat of ALL_CATEGORIES) counts[cat] = 0;
    for (const entry of API_REFERENCE) {
      counts[entry.category] = (counts[entry.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  useEffect(() => {
    if (!focusId) return;
    const exists = API_REFERENCE.some((e) => e.id === focusId);
    if (!exists) return;
    setQuery('');
    setCategory('all');
    setSelectedUseCase(null);
    setExpandedIds((prev) => ({ ...prev, [focusId]: true }));

    const timer = window.setTimeout(() => {
      const el = entryRefs.current[focusId];
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return API_REFERENCE.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (selectedUseCase && !entry.useCases.includes(selectedUseCase)) return false;
      if (!q) return true;
      const hay = [
        entry.fqn,
        entry.memberName,
        entry.summary,
        entry.linkedFeature,
        entry.useCases.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, category, selectedUseCase]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const clearFilters = () => {
    setQuery('');
    setCategory('all');
    setSelectedUseCase(null);
    if (focusId) {
      const next = new URLSearchParams(searchParams);
      next.delete('focus');
      setSearchParams(next, { replace: true });
    }
  };

  return (
    <div className="ref-page">
      <div className="section-head" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="section-title">API辞書（Kernel &amp; Taglib）</h1>
          <p className="section-desc">
            Liferay JSP読解で頻出するクラス・変数・タグを逆引きできます。解説とサンプルはすべてオリジナルです。
          </p>
        </div>
        <Badge tone="ultramarine">
          表示 {filtered.length} / {API_REFERENCE.length} 件
        </Badge>
      </div>

      {/* Filter Panel */}
      <section className="card ref-filter-card" aria-label="API辞書の検索と絞り込み">
        <div className="ref-search-wrap">
          <Search size={18} className="ref-search-icon" aria-hidden="true" />
          <input
            type="search"
            className="ref-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="クラス名・メソッド名・機能・用途で検索（例: themeDisplay, ParamUtil, Permission）"
            aria-label="API辞書を検索"
          />
          {query && (
            <button
              type="button"
              className="ref-search-clear"
              onClick={() => setQuery('')}
              aria-label="検索語をクリア"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="ref-pill-row" role="group" aria-label="カテゴリ絞り込み">
          <button
            type="button"
            className={`ref-cat-pill${category === 'all' ? ' is-active' : ''}`}
            onClick={() => setCategory('all')}
          >
            すべて ({categoryCounts.all})
          </button>
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`ref-cat-pill${category === cat ? ' is-active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {API_CATEGORY_LABELS[cat]} ({categoryCounts[cat] ?? 0})
            </button>
          ))}
        </div>

        {useCases.length > 0 && (
          <div className="ref-pill-row" role="group" aria-label="用途タグで絞り込み">
            <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--color-ink-muted)', alignSelf: 'center' }}>
              用途タグ:
            </span>
            {useCases.map((uc) => {
              const active = selectedUseCase === uc;
              return (
                <button
                  key={uc}
                  type="button"
                  className={`ref-usecase-chip${active ? ' is-active' : ''}`}
                  onClick={() => setSelectedUseCase(active ? null : uc)}
                  aria-pressed={active}
                >
                  #{uc}
                </button>
              );
            })}
            {(query || category !== 'all' || selectedUseCase) && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={clearFilters}>
                条件をリセット
              </button>
            )}
          </div>
        )}
      </section>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="card card-padded" style={{ textAlign: 'center' }}>
          <p style={{ margin: '0 0 12px', color: 'var(--color-ink-secondary)', fontWeight: 700 }}>
            条件に一致するAPIエントリが見つかりませんでした。
          </p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={clearFilters}>
            絞り込みをすべて解除
          </button>
        </div>
      ) : (
        <div className="ref-list">
          {filtered.map((entry) => {
            const isExpanded = Boolean(expandedIds[entry.id]);
            const isFocused = focusId === entry.id;
            const guideProfile = GUIDE_PROFILES[entry.guideTip.role];

            return (
              <article
                key={entry.id}
                ref={(el) => {
                  entryRefs.current[entry.id] = el;
                }}
                className={`ref-entry${isFocused ? ' is-focused' : ''}`}
              >
                <button
                  type="button"
                  className="ref-entry-head"
                  onClick={() => toggleExpand(entry.id)}
                  aria-expanded={isExpanded}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                      <Badge tone={entry.category === 'taglib' ? 'pink' : 'ultramarine'}>
                        {API_CATEGORY_LABELS[entry.category]}
                      </Badge>
                      {entry.useCases.map((uc) => (
                        <Badge key={uc} tone="neutral">
                          {uc}
                        </Badge>
                      ))}
                    </div>
                    <div className="ref-entry-fqn">{entry.fqn}</div>
                    <h2 className="ref-entry-member">{entry.memberName}</h2>
                    <p className="ref-entry-summary">{entry.summary}</p>
                  </div>
                  <span
                    style={{
                      flexShrink: 0,
                      color: 'var(--color-ultramarine)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      paddingTop: 4,
                    }}
                    aria-hidden="true"
                  >
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </span>
                </button>

                {isExpanded && (
                  <div className="ref-entry-body">
                    {entry.signature && (
                      <div className="ref-detail-block">
                        <h4>シグネチャ / 構文</h4>
                        <code className="ref-signature">{entry.signature}</code>
                      </div>
                    )}

                    <div className="ref-detail-block">
                      <h4>連動する画面機能・役割</h4>
                      <p>{entry.linkedFeature}</p>
                    </div>

                    <div className="ref-detail-block">
                      <h4>
                        <Code2
                          size={14}
                          style={{ verticalAlign: '-2px', marginRight: 5 }}
                          aria-hidden="true"
                        />
                        JSP 利用例（オリジナル）
                      </h4>
                      <div className="code-block">
                        <div className="code-block-header">
                          <span>JSP</span>
                          <span>sample.jsp</span>
                        </div>
                        <pre>
                          <code>{entry.jspExample}</code>
                        </pre>
                      </div>
                    </div>

                    <div className="guide-bubble-row">
                      <GuideAvatar role={entry.guideTip.role} size={42} />
                      <div className={`guide-bubble role-${entry.guideTip.role}`}>
                        <div className="guide-meta">
                          <span className="guide-name">{guideProfile.name}</span>
                          <span className={`guide-role-tag role-${entry.guideTip.role}`}>
                            {guideProfile.badgeText}
                          </span>
                        </div>
                        <p className="guide-text">{entry.guideTip.line}</p>
                      </div>
                    </div>

                    <div className="ref-meta-footer">
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontWeight: 700, color: 'var(--color-ink-secondary)' }}>
                          関連モジュール:
                        </span>
                        {entry.relatedModuleIds.map((mId) => {
                          const mod = getModuleById(mId);
                          return (
                            <Link
                              key={mId}
                              to={`/module/${mId}`}
                              className="feedback-ref-chip"
                              style={{ fontFamily: 'var(--font-sans)' }}
                            >
                              <BookOpen size={13} aria-hidden="true" />
                              {mod ? `${mod.code} ${mod.shortTitle}` : mId}
                            </Link>
                          );
                        })}
                      </div>
                      <span>バージョン注記: {entry.versionNote}</span>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
