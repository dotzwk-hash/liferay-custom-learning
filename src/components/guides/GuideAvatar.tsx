import type { GuideRole } from '../../types/content';

export interface GuideProfile {
  role: GuideRole;
  name: string;
  title: string;
  rhetoric: string;
  badgeText: string;
  description: string;
}

export const GUIDE_PROFILES: Record<GuideRole, GuideProfile> = {
  pathos: {
    role: 'pathos',
    name: 'ハル',
    title: '初心者エンジニア',
    rhetoric: 'パトス（共感・疑問）',
    badgeText: '初心者 / パトス',
    description: 'Liferayを触り始めたばかり。「これ何のため？」「壊しそうで怖い」という学習者のリアルな疑問や感情を代弁します。',
  },
  logos: {
    role: 'logos',
    name: 'アオイ',
    title: '先輩エンジニア',
    rhetoric: 'ロゴス（論理・構造）',
    badgeText: '先輩 / ロゴス',
    description: 'OSGiやMVCの構造整理が得意。結論・図解・根拠の順で、JSPの仕組みやAPIの役割を論理的に分解して説明します。',
  },
  ethos: {
    role: 'ethos',
    name: 'ジン',
    title: 'ベテランアーキテクト',
    rhetoric: 'エートス（信頼・実務知）',
    badgeText: 'ベテラン / エートス',
    description: '大規模運用とメジャーアップグレードを何度も経験してきた現場の専門家。「なぜそれを避けるべきか」を経験の説得力で語ります。',
  },
};

interface GuideAvatarProps {
  role: GuideRole;
  size?: number;
}

/**
 * 完全オリジナル幾何学・フラットSVGアバター（外部素材ゼロ）
 */
export function GuideAvatar({ role, size = 46 }: GuideAvatarProps) {
  if (role === 'pathos') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="ハル（初心者・パトス）のアバター"
        style={{ flexShrink: 0 }}
      >
        <circle cx="32" cy="32" r="30" fill="#FDE7F1" stroke="#EC1E79" strokeWidth="2.5" />
        {/* Hair / Back */}
        <path
          d="M17 31C17 20 23.5 13 32 13C40.5 13 47 20 47 31L49 41H15L17 31Z"
          fill="#252B48"
        />
        {/* Shoulders */}
        <path
          d="M14 57C16.5 46.5 23.5 42 32 42C40.5 42 47.5 46.5 50 57"
          fill="#EC1E79"
        />
        <path d="M26 42L32 50L38 42" fill="#FFFFFF" />
        {/* Face */}
        <circle cx="32" cy="30" r="11.5" fill="#FFE6D9" />
        {/* Bangs */}
        <path d="M20.5 27C23.5 21 29 19 32 23C35 19 40.5 21 43.5 27C41 18 23 18 20.5 27Z" fill="#252B48" />
        {/* Eyes & Cheerful Expression */}
        <circle cx="27.5" cy="30.5" r="1.9" fill="#161A2B" />
        <circle cx="36.5" cy="30.5" r="1.9" fill="#161A2B" />
        <circle cx="24.5" cy="33.5" r="2.2" fill="#F9A8C9" opacity="0.7" />
        <circle cx="39.5" cy="33.5" r="2.2" fill="#F9A8C9" opacity="0.7" />
        <path d="M28.5 35.2C30.2 37.2 33.8 37.2 35.5 35.2" fill="none" stroke="#BE185D" strokeWidth="1.8" strokeLinecap="round" />
        {/* Sparkle badge */}
        <circle cx="51" cy="14" r="6" fill="#FFFFFF" stroke="#EC1E79" strokeWidth="1.8" />
        <path d="M51 10.5V17.5M47.5 14H54.5" stroke="#EC1E79" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (role === 'logos') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="アオイ（先輩・ロゴス）のアバター"
        style={{ flexShrink: 0 }}
      >
        <circle cx="32" cy="32" r="30" fill="#E9EEF9" stroke="#1F3C9A" strokeWidth="2.5" />
        {/* Hair */}
        <path
          d="M17 29C17 18.5 23.8 12.5 32 12.5C40.2 12.5 47 18.5 47 29V36H17V29Z"
          fill="#14266B"
        />
        {/* Shoulders */}
        <path
          d="M14 57C16.5 46.5 23.5 42 32 42C40.5 42 47.5 46.5 50 57"
          fill="#1F3C9A"
        />
        <path d="M27 42L32 52L37 42Z" fill="#FFFFFF" />
        <path d="M31 44L32 52L33 44Z" fill="#84CC16" />
        {/* Face */}
        <circle cx="32" cy="30" r="11.5" fill="#FFE7D6" />
        {/* Structured bangs */}
        <path d="M20.5 26C25 22 33 21 43.5 25.5C41.5 17 22.5 17 20.5 26Z" fill="#14266B" />
        {/* Glasses */}
        <rect x="23" y="27.5" width="7.8" height="5.5" rx="1.8" fill="rgba(233,238,249,0.45)" stroke="#14266B" strokeWidth="1.6" />
        <rect x="33.2" y="27.5" width="7.8" height="5.5" rx="1.8" fill="rgba(233,238,249,0.45)" stroke="#14266B" strokeWidth="1.6" />
        <line x1="30.8" y1="30.2" x2="33.2" y2="30.2" stroke="#14266B" strokeWidth="1.6" />
        <circle cx="26.9" cy="30.3" r="1.4" fill="#161A2B" />
        <circle cx="37.1" cy="30.3" r="1.4" fill="#161A2B" />
        {/* Calm smile */}
        <path d="M28.5 35.8H35.5" stroke="#1F3C9A" strokeWidth="1.7" strokeLinecap="round" />
        {/* Logic diamond badge */}
        <circle cx="51" cy="14" r="6" fill="#FFFFFF" stroke="#1F3C9A" strokeWidth="1.8" />
        <polygon points="51,10 54.5,14 51,18 47.5,14" fill="#1F3C9A" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="ジン（ベテラン・エートス）のアバター"
      style={{ flexShrink: 0 }}
    >
      <circle cx="32" cy="32" r="30" fill="#F2FCE2" stroke="#4D7C0F" strokeWidth="2.5" />
      {/* Silver-slate hair */}
      <path
        d="M19 28C19 18 24.5 13 32 13C39.5 13 45 18 45 28V31H19V28Z"
        fill="#475569"
      />
      {/* Shoulders */}
      <path
        d="M13.5 57C16.2 46.2 23.2 42 32 42C40.8 42 47.8 46.2 50.5 57"
        fill="#14266B"
      />
      <path d="M25.5 42L32 51L38.5 42" fill="none" stroke="#84CC16" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Face */}
      <circle cx="32" cy="30.5" r="11.5" fill="#F8D8C2" />
      {/* Subtle temples & bangs */}
      <path d="M20.5 26C23 20.5 41 20.5 43.5 26C43 17.5 21 17.5 20.5 26Z" fill="#64748B" />
      {/* Confident brows & eyes */}
      <path d="M24.8 27.2L29.6 26.8" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M34.4 26.8L39.2 27.2" stroke="#334155" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="27.2" cy="30.3" r="1.6" fill="#161A2B" />
      <circle cx="36.8" cy="30.3" r="1.6" fill="#161A2B" />
      {/* Light goatee / veteran jawline */}
      <path d="M26 37.2C28 39.2 36 39.2 38 37.2" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M28.6 35.3C30.6 36.6 33.4 36.6 35.4 35.3" fill="none" stroke="#3F6212" strokeWidth="1.6" strokeLinecap="round" />
      {/* Shield/Check badge */}
      <circle cx="51" cy="14" r="6" fill="#FFFFFF" stroke="#4D7C0F" strokeWidth="1.8" />
      <path d="M48.2 14.2L50.2 16.2L54.1 12" fill="none" stroke="#4D7C0F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
