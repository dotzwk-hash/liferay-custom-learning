import { useState, type DragEvent, type ReactNode } from 'react';
import { CheckCircle2, Info, RotateCcw, XCircle } from 'lucide-react';
import type { InclusionQuestion } from '../../types/content';

interface InclusionQuestionCardProps {
  question: InclusionQuestion;
  placements: Record<string, string>; // tokenId -> containerId
  submitted: boolean;
  onChangePlacements: (next: Record<string, string>) => void;
}

export function InclusionQuestionCard({
  question,
  placements,
  submitted,
  onChangePlacements,
}: InclusionQuestionCardProps) {
  const [selectedTokenId, setSelectedTokenId] = useState<string | null>(null);
  const [dragTokenId, setDragTokenId] = useState<string | null>(null);
  const [dragOverTarget, setDragOverTarget] = useState<string | null>(null);

  const containerMap = new Map(question.containers.map((c) => [c.id, c]));
  const layout = question.layout ?? 'buckets';

  const poolTokens = question.tokens.filter((t) => !placements[t.id]);

  const placeToken = (tokenId: string, containerId: string | null) => {
    if (submitted) return;
    const next = { ...placements };
    if (containerId === null) {
      delete next[tokenId];
    } else {
      next[tokenId] = containerId;
    }
    onChangePlacements(next);
    setSelectedTokenId(null);
  };

  const handleTokenClick = (tokenId: string, inContainer: boolean) => {
    if (submitted) return;
    if (selectedTokenId === tokenId) {
      if (inContainer) {
        placeToken(tokenId, null);
      } else {
        setSelectedTokenId(null);
      }
      return;
    }
    setSelectedTokenId(tokenId);
  };

  const handleZoneClick = (containerId: string) => {
    if (submitted || !selectedTokenId) return;
    placeToken(selectedTokenId, containerId);
  };

  const handleTokenDragStart = (e: DragEvent<HTMLButtonElement>, tokenId: string) => {
    if (submitted) return;
    setDragTokenId(tokenId);
    setSelectedTokenId(tokenId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', tokenId);
  };

  const handleZoneDragOver = (e: DragEvent<HTMLElement>, targetId: string) => {
    if (submitted) return;
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverTarget !== targetId) setDragOverTarget(targetId);
  };

  const handleZoneDrop = (e: DragEvent<HTMLElement>, targetId: string) => {
    if (submitted) return;
    e.preventDefault();
    e.stopPropagation();
    const tokenId = dragTokenId ?? e.dataTransfer.getData('text/plain');
    if (tokenId && question.tokens.some((t) => t.id === tokenId)) {
      placeToken(tokenId, targetId === '__pool__' ? null : targetId);
    }
    setDragTokenId(null);
    setDragOverTarget(null);
  };

  const handleDragEnd = () => {
    setDragTokenId(null);
    setDragOverTarget(null);
  };

  const resetAll = () => {
    if (submitted) return;
    onChangePlacements({});
    setSelectedTokenId(null);
  };

  const renderToken = (tokenId: string, inContainer: boolean) => {
    const token = question.tokens.find((t) => t.id === tokenId);
    if (!token) return null;

    const placedIn = placements[token.id];
    const isCorrect = submitted && placedIn === token.targetContainerId;
    const isWrong = submitted && placedIn !== token.targetContainerId;
    const isSelected = !submitted && selectedTokenId === token.id;

    const classes = ['inclusion-token'];
    if (isSelected) classes.push('is-selected');
    if (isCorrect) classes.push('is-correct');
    if (isWrong) classes.push('is-wrong');

    const expectedLabel = containerMap.get(token.targetContainerId)?.label ?? token.targetContainerId;

    return (
      <button
        key={token.id}
        type="button"
        className={classes.join(' ')}
        draggable={!submitted}
        disabled={submitted}
        aria-pressed={isSelected}
        onDragStart={(e) => handleTokenDragStart(e, token.id)}
        onDragEnd={handleDragEnd}
        onClick={(e) => {
          e.stopPropagation();
          handleTokenClick(token.id, inContainer);
        }}
        title={
          submitted
            ? undefined
            : inContainer
              ? 'クリックで選択（もう一度クリックで未配置に戻す / 他エリアへ移動）'
              : 'クリックで選択し、配置先のエリアをクリック'
        }
      >
        <span className="inclusion-token-row">
          {isCorrect && <CheckCircle2 size={15} aria-hidden="true" />}
          {isWrong && <XCircle size={15} aria-hidden="true" />}
          <span>{token.label}</span>
        </span>
        {isWrong && (
          <span className="inclusion-token-expected">正解: {expectedLabel}</span>
        )}
      </button>
    );
  };

  const renderZoneBody = (container: InclusionQuestion['containers'][number], index: number) => {
    const tone = container.tone ?? 'ultramarine';
    const assignedTokens = question.tokens.filter((t) => placements[t.id] === container.id);
    const isOver = dragOverTarget === container.id;
    const isClickable = !submitted && Boolean(selectedTokenId);

    const zoneClasses = ['inclusion-zone', `tone-${tone}`];
    if (isClickable) zoneClasses.push('is-clickable');
    if (isOver) zoneClasses.push('is-drag-over');
    if (layout === 'venn') zoneClasses.push('is-venn-circle');

    return (
      <div
        className={zoneClasses.join(' ')}
        role={isClickable ? 'button' : undefined}
        tabIndex={isClickable ? 0 : undefined}
        aria-label={`${container.label} エリア`}
        onClick={() => handleZoneClick(container.id)}
        onKeyDown={(e) => {
          if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            handleZoneClick(container.id);
          }
        }}
        onDragOver={(e) => handleZoneDragOver(e, container.id)}
        onDragLeave={() => {
          if (dragOverTarget === container.id) setDragOverTarget(null);
        }}
        onDrop={(e) => handleZoneDrop(e, container.id)}
      >
        <div className="inclusion-zone-head">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            {layout === 'layers' && (
              <span className="inclusion-layer-badge">L{index + 1}</span>
            )}
            <h4 className="inclusion-zone-title">{container.label}</h4>
          </div>
          {isClickable && (
            <button
              type="button"
              className="inclusion-place-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleZoneClick(container.id);
              }}
            >
              ここに入れる
            </button>
          )}
        </div>
        {container.description && (
          <p className="inclusion-zone-desc">{container.description}</p>
        )}
        <div className="inclusion-token-list">
          {assignedTokens.length === 0 ? (
            <span className="inclusion-empty-text">
              {submitted ? '配置なし' : '項目をドラッグ、または選択してクリック'}
            </span>
          ) : (
            assignedTokens.map((t) => renderToken(t.id, true))
          )}
        </div>
      </div>
    );
  };

  const renderNested = (idx: number): ReactNode => {
    const container = question.containers[idx];
    if (!container) return null;
    const tone = container.tone ?? 'ultramarine';
    const assignedTokens = question.tokens.filter((t) => placements[t.id] === container.id);
    const isOver = dragOverTarget === container.id;
    const isClickable = !submitted && Boolean(selectedTokenId);

    const wrapClasses = ['inclusion-zone-nested-wrap', `tone-${tone}`];
    if (isClickable) wrapClasses.push('is-clickable');
    if (isOver) wrapClasses.push('is-drag-over');

    return (
      <div
        key={container.id}
        className={wrapClasses.join(' ')}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(container.id);
        }}
        onDragOver={(e) => handleZoneDragOver(e, container.id)}
        onDragLeave={() => {
          if (dragOverTarget === container.id) setDragOverTarget(null);
        }}
        onDrop={(e) => handleZoneDrop(e, container.id)}
      >
        <div className="inclusion-zone-head">
          <h4 className="inclusion-zone-title">{container.label}</h4>
          {isClickable && (
            <button
              type="button"
              className="inclusion-place-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleZoneClick(container.id);
              }}
            >
              この層に入れる
            </button>
          )}
        </div>
        {container.description && (
          <p className="inclusion-zone-desc">{container.description}</p>
        )}
        <div className="inclusion-token-list">
          {assignedTokens.length === 0 ? (
            <span className="inclusion-empty-text">
              {submitted ? '配置なし' : 'この層に当てはまる項目を配置'}
            </span>
          ) : (
            assignedTokens.map((t) => renderToken(t.id, true))
          )}
        </div>
        {idx + 1 < question.containers.length && renderNested(idx + 1)}
      </div>
    );
  };

  return (
    <div className="inclusion-wrapper">
      {!submitted && (
        <div className="quiz-hint-bar">
          <Info size={15} color="var(--color-ultramarine)" aria-hidden="true" />
          <span>
            項目を<strong>クリック選択 → 配置先をクリック</strong>、または
            <strong>ドラッグ＆ドロップ</strong>で分類してください。配置済みの項目を再クリックすると選択／プール返却ができます。
          </span>
        </div>
      )}

      <div
        className={`inclusion-pool${dragOverTarget === '__pool__' ? ' is-drag-over' : ''}`}
        onDragOver={(e) => handleZoneDragOver(e, '__pool__')}
        onDragLeave={() => {
          if (dragOverTarget === '__pool__') setDragOverTarget(null);
        }}
        onDrop={(e) => handleZoneDrop(e, '__pool__')}
        onClick={() => {
          if (!submitted && selectedTokenId && placements[selectedTokenId]) {
            placeToken(selectedTokenId, null);
          }
        }}
      >
        <div className="inclusion-pool-head">
          <span>
            未配置の項目（残り {poolTokens.length} / {question.tokens.length}）
          </span>
          {!submitted && Object.keys(placements).length > 0 && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={resetAll}>
              <RotateCcw size={14} aria-hidden="true" />
              配置をやり直す
            </button>
          )}
        </div>
        <div className="inclusion-token-list">
          {poolTokens.length === 0 ? (
            <span className="inclusion-empty-text">
              すべての項目が配置されました。
            </span>
          ) : (
            poolTokens.map((t) => renderToken(t.id, false))
          )}
        </div>
      </div>

      <div className={`inclusion-containers layout-${layout}`}>
        {layout === 'nested'
          ? renderNested(0)
          : question.containers.map((container, idx) => (
              <div key={container.id}>{renderZoneBody(container, idx)}</div>
            ))}
      </div>
    </div>
  );
}
