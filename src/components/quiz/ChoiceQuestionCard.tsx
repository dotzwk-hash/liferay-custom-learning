import { CheckCircle2, XCircle } from 'lucide-react';
import type { SingleChoiceQuestion } from '../../types/content';

interface ChoiceQuestionCardProps {
  question: SingleChoiceQuestion;
  selectedOptionId: string | null;
  submitted: boolean;
  onSelect: (optionId: string) => void;
}

const OPTION_KEYS = ['A', 'B', 'C', 'D', 'E', 'F'];

export function ChoiceQuestionCard({
  question,
  selectedOptionId,
  submitted,
  onSelect,
}: ChoiceQuestionCardProps) {
  return (
    <div className="choice-list" role="radiogroup" aria-label="選択肢">
      {question.options.map((opt, idx) => {
        const keyLabel = OPTION_KEYS[idx] ?? String(idx + 1);
        const isSelected = selectedOptionId === opt.id;
        const isCorrectOption = opt.id === question.correctOptionId;

        const classes = ['choice-option'];
        if (!submitted && isSelected) {
          classes.push('is-selected');
        }
        if (submitted) {
          if (isCorrectOption) {
            classes.push('is-correct');
          } else if (isSelected && !isCorrectOption) {
            classes.push('is-wrong');
          } else {
            classes.push('is-dimmed');
          }
        }

        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={submitted}
            className={classes.join(' ')}
            onClick={() => onSelect(opt.id)}
          >
            <span className="choice-key" aria-hidden="true">
              {keyLabel}
            </span>
            <span className="choice-label">{opt.label}</span>
            {submitted && isCorrectOption && (
              <span className="choice-status-icon" style={{ color: 'var(--color-peridot-text)' }}>
                <CheckCircle2 size={18} aria-hidden="true" />
                正解
              </span>
            )}
            {submitted && isSelected && !isCorrectOption && (
              <span className="choice-status-icon" style={{ color: 'var(--color-pink-text)' }}>
                <XCircle size={18} aria-hidden="true" />
                選択
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
