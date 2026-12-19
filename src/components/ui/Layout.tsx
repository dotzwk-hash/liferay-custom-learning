import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  BookOpen,
  Code2,
  Dumbbell,
  GitCompareArrows,
  Home,
  Menu,
  MessageSquare,
  MessageSquareOff,
  Scale,
  X,
} from 'lucide-react';
import { PROGRAMS, resolveProgram } from '../../data';

interface LayoutProps {
  selectedProgramId: string;
  onSelectProgram: (programId: string) => void;
  showGuides: boolean;
  onToggleGuides: () => void;
  children: ReactNode;
}

function BrandMark() {
  return (
    <svg width="36" height="36" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#1F3C9A" />
      <path
        d="M18 22L28 32L18 42"
        fill="none"
        stroke="#84CC16"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="32" y1="42" x2="46" y2="42" stroke="#EC1E79" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="46" cy="22" r="4.8" fill="#FFFFFF" />
    </svg>
  );
}

export function Layout({
  selectedProgramId,
  onSelectProgram,
  showGuides,
  onToggleGuides,
  children,
}: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentProgram = resolveProgram(selectedProgramId);
  const firstModuleId = currentProgram.moduleIds[0] ?? 'm1';

  const navItems = [
    { to: '/', label: 'ホーム', icon: Home, end: true },
    { to: `/module/${firstModuleId}`, label: 'モジュール学習', icon: BookOpen, end: false },
    { to: '/drill', label: '総合演習', icon: Dumbbell, end: false },
    { to: '/reference', label: 'API辞書', icon: Code2, end: false },
    { to: '/legal', label: '権利・情報', icon: Scale, end: false },
  ];

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <Link to="/" className="brand-link" onClick={() => setMenuOpen(false)}>
            <BrandMark />
            <span>
              <span className="brand-title">JSP Craft Lab</span>
              <span className="brand-sub">Liferay JSP読解＆カスタマイズ攻略</span>
            </span>
          </Link>

          <nav className="header-nav" aria-label="メインナビゲーション">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={label}
                to={to}
                end={end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <Icon size={15} />
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <label className="program-select-wrap" title="学習プログラム（バージョン）を切り替え">
              <GitCompareArrows size={14} className="program-select-icon" aria-hidden="true" />
              <select
                className="program-select"
                aria-label="学習プログラム（バージョン）を切り替え"
                value={currentProgram.id}
                onChange={(e) => onSelectProgram(e.target.value)}
              >
                {PROGRAMS.map((program) => (
                  <option key={program.id} value={program.id}>
                    {program.shortTitle}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              className={`guide-toggle-btn${showGuides ? ' is-on' : ''}`}
              onClick={onToggleGuides}
              aria-pressed={showGuides}
              title="ガイド3名の掛け合い表示を切り替え"
            >
              {showGuides ? <MessageSquare size={15} /> : <MessageSquareOff size={15} />}
              <span className="guide-toggle-text">{showGuides ? 'ガイド ON' : 'ガイド OFF'}</span>
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <nav
          className={`mobile-drawer${menuOpen ? ' open' : ''}`}
          aria-label="モバイルナビゲーション"
        >
          <label className="program-select-mobile">
            <span className="program-select-mobile-label">
              <GitCompareArrows size={14} aria-hidden="true" />
              学習プログラム（バージョン）
            </span>
            <select
              className="program-select"
              aria-label="学習プログラム（バージョン）を切り替え"
              value={currentProgram.id}
              onChange={(e) => {
                onSelectProgram(e.target.value);
                setMenuOpen(false);
              }}
            >
              {PROGRAMS.map((program) => (
                <option key={program.id} value={program.id}>
                  {program.shortTitle}（{program.versionRange}）
                </option>
              ))}
            </select>
          </label>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={label}
              to={to}
              end={end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="app-main">{children}</main>

      <footer className="app-footer">
        <div className="footer-inner">
          <p className="footer-trademark">
            <strong>商標・免責表記:</strong> Liferay は Liferay, Inc. の登録商標です。本サイト（JSP Craft
            Lab）は学習目的の<strong>非公式教材</strong>であり、Liferay, Inc.
            による公式提供・承認・提携・推薦を受けたものではありません。すべての解説・図解・サンプルコードはオリジナルです。
          </p>
          <div className="footer-links">
            <Link to="/reference">API辞書</Link>
            <Link to="/drill">総合演習</Link>
            <Link to="/legal">権利・ライセンス情報</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
