import { Link } from 'react-router-dom';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Code2,
  XCircle,
} from 'lucide-react';
import type { GuideDialogue, QuizQuestion } from '../../types/content';
import { getApiRefById } from '../../data';
import { GuideDialogueBox } from '../guides/GuideDialogueBox';

interface QuizFeedbackPanelProps {
  question: QuizQuestion;
  isCorrect: boolean;
  showGuides: boolean;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onToggleGuides: () => void;
}

export function QuizFeedbackPanel({
  question,
  isCorrect,
  showGuides,
  isBookmarked,
  onToggleBookmark,
  onToggleGuides,
}: QuizFeedbackPanelProps) {
  const dialogues: GuideDialogue[] = [];
  if (!isCorrect && question.guideFeedback.pathosOnWrong) {
    dialogues.push({ role: 'pathos', line: question.guideFeedback.pathosOnWrong });
  }
  dialogues.push({ role: 'logos', line: question.guideFeedback.logosLogic });
  dialogues.push({ role: 'ethos', line: question.guideFeedback.ethosInsight });

  const relatedRefs = (question.relatedRefIds ?? [])
    .map((id) => ({ id, entry: getApiRefById(id) }))
    .filter((item) => Boolean(item.entry));

  return (
    <section
      className="feedback-panel"
      aria-live="polite"
      aria-label={isCorrect ? '正解フィードバック' : '不正解フィードバック'}
    >
      <div className={`feedback-banner ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
        <span className="feedback-banner-title">
          {isCorrect ? (
            <>
              <CheckCircle2 size={20} aria-hidden="true" />
              正解です！素晴らしい理解です。
            </>
          ) : (
            <>
              <XCircle size={20} aria-hidden="true" />
              おしい！解説を確認して整理しましょう。
            </>
          )}
        </span>
        <button
          type="button"
          className={`quiz-bookmark-btn${isBookmarked ? ' is-active' : ''}`}
          onClick={onToggleBookmark}
          aria-pressed={isBookmarked}
        >
          {isBookmarked ? (
            <BookmarkCheck size={15} aria-hidden="true" />
          ) : (
            <Bookmark size={15} aria-hidden="true" />
          )}
          {isBookmarked ? '苦手・保存済み' : '復習用に保存'}
        </button>
      </div>

      <div className="feedback-body">
        <div>
          <h4 className="feedback-explanation-title">解説</h4>
          <p className="feedback-explanation-text">{question.explanation}</p>
        </div>

        {relatedRefs.length > 0 && (
          <div className="feedback-refs">
            <h4 className="feedback-refs-title">
              <Code2 size={15} aria-hidden="true" />
              関連するAPI辞書エントリ
            </h4>
            <div className="feedback-refs-list">
              {relatedRefs.map(({ id, entry }) => (
                <Link
                  key={id}
                  to={`/reference?focus=${encodeURIComponent(id)}`}
                  className="feedback-ref-chip"
                >
                  {entry ? entry.memberName : id}
                </Link>
              ))}
            </div>
          </div>
        )}

        <GuideDialogueBox
          dialogues={dialogues}
          title="3ガイドからのフィードバック"
          visible={showGuides}
          onToggleVisible={onToggleGuides}
        />
      </div>
    </section>
  );
}
