import { MessageCircle } from 'lucide-react';
import type { GuideDialogue } from '../../types/content';
import { GUIDE_PROFILES, GuideAvatar } from './GuideAvatar';

interface GuideDialogueBoxProps {
  dialogues: GuideDialogue[];
  title?: string;
  visible?: boolean;
  onToggleVisible?: () => void;
}

export function GuideDialogueBox({
  dialogues,
  title = 'ガイド3名の掛け合いポイント',
  visible = true,
  onToggleVisible,
}: GuideDialogueBoxProps) {
  if (!visible) {
    return (
      <div className="guide-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', color: 'var(--color-ink-muted)', fontWeight: 600 }}>
          <MessageCircle size={16} />
          ガイド会話は現在非表示です
        </span>
        {onToggleVisible && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={onToggleVisible}>
            表示する
          </button>
        )}
      </div>
    );
  }

  return (
    <section className="guide-panel" aria-label={title}>
      <div className="guide-panel-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <MessageCircle size={16} color="var(--color-ultramarine)" />
          {title}
        </span>
        {onToggleVisible && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={onToggleVisible}>
            折りたたむ
          </button>
        )}
      </div>
      <div className="guide-dialogue-list">
        {dialogues.map((entry, idx) => {
          const profile = GUIDE_PROFILES[entry.role];
          return (
            <div className="guide-bubble-row" key={`${entry.role}-${idx}`}>
              <GuideAvatar role={entry.role} size={44} />
              <div className={`guide-bubble role-${entry.role}`}>
                <div className="guide-meta">
                  <span className="guide-name">{profile.name}</span>
                  <span className={`guide-role-tag role-${entry.role}`}>{profile.badgeText}</span>
                </div>
                <p className="guide-text">{entry.line}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
