import { useState, type DragEvent, type KeyboardEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  GripVertical,
  Info,
  XCircle,
} from 'lucide-react';
import type { OrderingQuestion } from '../../types/content';

interface OrderingQuestionCardProps {
  question: OrderingQuestion;
  order: string[];
  submitted: boolean;
  onChangeOrder: (nextOrder: string[]) => void;
}

export function OrderingQuestionCard({
  question,
  order,
  submitted,
  onChangeOrder,
}: OrderingQuestionCardProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const itemMap = new Map(question.items.map((item) => [item.id, item]));

  const moveItem = (from: number, to: number) => {
    if (submitted) return;
    if (to < 0 || to >= order.length || from === to) return;
    const next = [...order];
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    onChangeOrder(next);
  };

  const handleDragStart = (e: DragEvent<HTMLLIElement>, idx: number) => {
    if (submitted) return;
    setDragIndex(idx);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(idx));
  };

  const handleDragOver = (e: DragEvent<HTMLLIElement>, idx: number) => {
    if (submitted) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (overIndex !== idx) setOverIndex(idx);
  };

  const handleDrop = (e: DragEvent<HTMLLIElement>, dropIdx: number) => {
    if (submitted) return;
    e.preventDefault();
    const raw = e.dataTransfer.getData('text/plain');
    const sourceIdx = dragIndex !== null ? dragIndex : Number(raw);
    if (Number.isInteger(sourceIdx) && sourceIdx >= 0 && sourceIdx < order.length) {
      moveItem(sourceIdx, dropIdx);
    }
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleDragEnd = () => {
    setDragIndex(null);
    setOverIndex(null);
  };

  const handleItemKeyDown = (e: KeyboardEvent<HTMLLIElement>, idx: number) => {
    if (submitted) return;
    if (e.altKey && e.key === 'ArrowUp') {
      e.preventDefault();
      moveItem(idx, idx - 1);
    } else if (e.altKey && e.key === 'ArrowDown') {
      e.preventDefault();
      moveItem(idx, idx + 1);
    }
  };

  const hasAnyMismatch =
    submitted && order.some((id, idx) => id !== question.correctOrder[idx]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {!submitted && (
        <div className="quiz-hint-bar">
          <Info size={15} color="var(--color-ultramarine)" aria-hidden="true" />
          <span>
            ドラッグ＆ドロップ、または右側の <strong>↑ / ↓</strong> ボタン（フォーカス時は
            Alt+↑/↓）で正しい順番に並べてください。
          </span>
        </div>
      )}

      <ol className="ordering-list" aria-label="並び替えリスト">
        {order.map((itemId, idx) => {
          const item = itemMap.get(itemId);
          if (!item) return null;
          const isMatch = submitted && question.correctOrder[idx] === itemId;
          const isMismatch = submitted && question.correctOrder[idx] !== itemId;

          const classes = ['ordering-item'];
          if (dragIndex === idx) classes.push('is-dragging');
          if (overIndex === idx && dragIndex !== idx) classes.push('is-drag-over');
          if (isMatch) classes.push('is-correct');
          if (isMismatch) classes.push('is-wrong');

          return (
            <li
              key={itemId}
              className={classes.join(' ')}
              draggable={!submitted}
              tabIndex={submitted ? undefined : 0}
              onKeyDown={(e) => handleItemKeyDown(e, idx)}
              onDragStart={(e) => handleDragStart(e, idx)}
              onDragOver={(e) => handleDragOver(e, idx)}
              onDragLeave={() => {
                if (overIndex === idx) setOverIndex(null);
              }}
              onDrop={(e) => handleDrop(e, idx)}
              onDragEnd={handleDragEnd}
            >
              {!submitted && (
                <span className="ordering-handle" aria-hidden="true" title="ドラッグして移動">
                  <GripVertical size={18} />
                </span>
              )}
              <span className="ordering-index" aria-label={`${idx + 1}番目`}>
                {idx + 1}
              </span>
              <div className="ordering-content">
                <div className="ordering-label">{item.label}</div>
                {item.hint && <div className="ordering-hint">{item.hint}</div>}
              </div>

              {!submitted ? (
                <div className="ordering-controls">
                  <button
                    type="button"
                    className="ordering-move-btn"
                    onClick={() => moveItem(idx, idx - 1)}
                    disabled={idx === 0}
                    aria-label={`「${item.label}」を上へ移動`}
                  >
                    <ArrowUp size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="ordering-move-btn"
                    onClick={() => moveItem(idx, idx + 1)}
                    disabled={idx === order.length - 1}
                    aria-label={`「${item.label}」を下へ移動`}
                  >
                    <ArrowDown size={16} aria-hidden="true" />
                  </button>
                </div>
              ) : isMatch ? (
                <span
                  className="choice-status-icon"
                  style={{ color: 'var(--color-peridot-text)', paddingTop: 0 }}
                >
                  <CheckCircle2 size={18} aria-hidden="true" />
                  正解
                </span>
              ) : (
                <span
                  className="choice-status-icon"
                  style={{ color: 'var(--color-pink-text)', paddingTop: 0 }}
                >
                  <XCircle size={18} aria-hidden="true" />
                  位置違い
                </span>
              )}
            </li>
          );
        })}
      </ol>

      {hasAnyMismatch && (
        <div className="ordering-diff-box" aria-label="正しい順序">
          <p className="ordering-diff-title">正しい順序</p>
          <ol className="ordering-diff-list">
            {question.correctOrder.map((id) => {
              const target = itemMap.get(id);
              return <li key={id}>{target?.label ?? id}</li>;
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
