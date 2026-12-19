import { LegalContent } from '../components/legal/LegalContent';
import '../components/quiz/quiz.css';

export function LegalPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="section-head" style={{ maxWidth: 900, width: '100%', margin: '0 auto' }}>
        <div>
          <h1 className="section-title">権利表記・ライセンス・プライバシー</h1>
          <p className="section-desc">
            JSP Craft Lab の商標表記、免責事項、オリジナル制作ポリシー、利用OSSライセンスについてまとめています。
          </p>
        </div>
      </div>
      <LegalContent />
    </div>
  );
}
