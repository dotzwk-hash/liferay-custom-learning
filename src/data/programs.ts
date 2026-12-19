import type { ProgramMeta } from '../types/content';
export { DEFAULT_PROGRAM_ID } from '../types/progress';

export const PROGRAMS: ProgramMeta[] = [
  {
    id: 'upgrade-2024q1-5-to-33',
    badge: '実務移行トラック',
    versionRange: '2024.Q1.5 → 2024.Q1.33',
    title: '2024.Q1.5 → 2024.Q1.33 JSPフック移行実践プログラム',
    shortTitle: '2024.Q1.5 → .33 移行',
    subtitle: 'モジュール内JSPの3-Way差分マージからOSGi解決・回帰防止までを実務順で攻略',
    description:
      '同一LTS系列内の累積パッチ移行（.5 → .33）で発生するJSPフックのサイレント無効化・セキュリティ修正の巻き戻し・API差異を防ぎながら、モジュール内JSPを安全に移行するための実践トラックです。',
    accent: 'pink',
    moduleIds: ['u1', 'u2', 'm2', 'm3', 'u3', 'm4', 'u4', 'm7'],
    recommended: true,
    highlights: [
      '3-Way差分マージ実践',
      'Fragment-Host バージョン追従',
      'セキュリティ修正の巻き戻し防止',
      'モジュール内JSP読解＆検証',
    ],
  },
  {
    id: 'core-74',
    badge: '標準カリキュラム',
    versionRange: 'Liferay 7.4 基礎〜実務',
    title: 'Liferay 7.4 JSP読解＆カスタマイズ標準プログラム',
    shortTitle: '7.4 標準カリキュラム',
    subtitle: '6.2 HookからOSGi時代への全体像、Taglib、Kernel API、各種フック手法を網羅',
    description:
      'Liferay JSPの基本構造（init.jsp・暗黙オブジェクト・Taglib）から com.liferay.portal.kernel 頻出API、Fragment / DynamicInclude / CustomJspBag の使い分け・設計判断までを体系的に学ぶ標準トラックです。',
    accent: 'ultramarine',
    moduleIds: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'],
    highlights: [
      '6.2 HookからOSGiへの全体像',
      'Taglib・Kernel API 45種対応',
      'Fragment / DynamicInclude / CustomJspBag 網羅',
    ],
  },
  {
    id: 'modernize-ext',
    badge: '次期LTS準備',
    versionRange: '2024.Q1.33+ / 脱JSPフック',
    title: '脱JSPフック＆次期アップグレード負荷軽減プログラム',
    shortTitle: '脱Hook / 次期準備',
    subtitle: '移行を機にJSP上書きを棚卸しし、非破壊拡張・保守しやすい構成へ寄せる',
    description:
      '2024.Q1.33移行のタイミングで不要なJSP上書きを削減し、DynamicIncludeや設定変更・Client Extension等へ切り替えて次期アップグレード工数を減らすための厳選5モジュール構成です。',
    accent: 'peridot',
    moduleIds: ['u1', 'm5', 'm6', 'u4', 'm8'],
    highlights: [
      '上書きJSPの棚卸しと削減',
      'DynamicIncludeへの置換判断',
      'Client Extension移行への道筋',
    ],
  },
];

export function getProgramById(id: string): ProgramMeta | undefined {
  return PROGRAMS.find((program) => program.id === id);
}
