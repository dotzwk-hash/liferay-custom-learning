# Third-Party Notices

本プロジェクト（**JSP Craft Lab**）は、以下のオープンソースソフトウェア・フォントを使用しています。  
`node_modules` 内の全 **72パッケージ** を検査し、**GPL / AGPL / LGPL / SSPL などのコピーレフト系ライセンスが含まれていないこと**を確認しています（最終監査日: 2026-12-19）。

## 1. 直接依存パッケージ（Runtime & Dev）

| パッケージ | バージョン | ライセンス | 主な用途 |
| :--- | :--- | :--- | :--- |
| `react` | 18.3.1 | MIT | UIコンポーネント構築 |
| `react-dom` | 18.3.1 | MIT | DOMレンダリング |
| `react-router-dom` | 6.30.6 | MIT | `HashRouter` による静的ルーティング |
| `lucide-react` | 0.460.0 | ISC | UIアイコン |
| `vite` | 5.4.21 | MIT | 開発サーバー・静的ビルド |
| `@vitejs/plugin-react` | 4.7.0 | MIT | Vite React プラグイン |
| `typescript` | 5.9.3 | Apache-2.0 | 静的型検査・トランスパイル |
| `@types/react` | 18.3.33 | MIT | React 型定義 |
| `@types/react-dom` | 18.3.7 | MIT | React DOM 型定義 |

## 2. 依存全体のライセンス内訳（72パッケージ）

- **MIT**: 62パッケージ
- **ISC**: 6パッケージ（`lucide-react@0.460.0`, `electron-to-chromium@1.5.513`, `lru-cache@5.1.1`, `picocolors@1.1.1`, `semver@6.3.2`, `yallist@3.1.1`）
- **Apache-2.0**: 2パッケージ（`typescript@5.9.3`, `baseline-browser-mapping@2.11.45`）
- **BSD-3-Clause**: 1パッケージ（`source-map-js@1.3.0`）
- **CC-BY-4.0**: 1パッケージ（`caniuse-lite@1.0.30001835` — ビルド時のブラウザ互換データ参照のみ）

## 3. Webフォント（Google Fonts 経由）

| フォントファミリー | ライセンス | 主な用途 |
| :--- | :--- | :--- |
| `Inter` | SIL Open Font License 1.1 | 英数字UI・見出し |
| `Noto Sans JP` | SIL Open Font License 1.1 | 日本語本文・見出し |
| `JetBrains Mono` | SIL Open Font License 1.1 | JSP / Java / properties コード表示 |

※ オフライン環境や外部フォント未読込時は、OS標準システムフォントへ自動的にフォールバックします。

## 4. ビジュアル・アイコン・コンテンツについて

- ガイドキャラクター3名（ハル / アオイ / ジン）のアバターおよびブランドマーク、スライド内の図解はすべて**自作のインラインSVG**であり、外部画像素材は一切使用していません。
- 本アプリは **Liferay, Inc.** による公式提供・承認・提携・推薦を受けたものではありません。`Liferay` は **Liferay, Inc.** の登録商標です。
- すべての解説・スライド・API辞書説明文・問題・サンプルJSPは完全オリジナルで作成されており、公式ドキュメントや Javadoc の転載は行っていません。
