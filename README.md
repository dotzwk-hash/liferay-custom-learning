# JSP Craft Lab — Liferay JSP読解＆カスタマイズ攻略

Liferayの既存JSPを**読み解く力**と、安全にカスタマイズ（いわゆる「JSPフック」）するための**設計・実装力**を、**図解スライド × アノテーション付きJSP読解ラボ × 多形式反復演習**で身につける、完全サーバーレスの非公式E-learning Webアプリです。

## 主な特徴

- **バージョン・目的別の学習プログラム切替（全3トラック／計12モジュール・63スライド）**:
  - **2024.Q1.5 → 2024.Q1.33 JSPフック移行実践プログラム（推奨・初期選択）**: `U1` → `U2` → `M2` → `M3` → `U3` → `M4` → `U4` → `M7`（3-Way差分マージ・`Fragment-Host`追従・セキュリティ回帰防止・モジュール内JSP読解ラボ）
  - **Liferay 7.4 JSP読解＆カスタマイズ標準プログラム**: `M1`〜`M8`（6.2 Hook〜OSGi、Taglib、Kernel API、Fragment / DynamicInclude / CustomJspBag）
  - **脱JSPフック＆次期アップグレード負荷軽減プログラム**: `U1` → `M5` → `M6` → `U4` → `M8`
  - ヘッダーおよびホーム画面からワンクリックで切替可能（`localStorage` 進捗は全トラック間で保持・共有）
- **12モジュール構成（`M1`〜`M8` + `U1`〜`U4`）**:
  - **M1**: 全体像と歴史：HookからOSGiへ
  - **M2**: Liferay JSP読解の基礎：暗黙オブジェクトとTaglib（JSP読解ラボ付き）
  - **M3**: `com.liferay.portal.kernel` 頻出APIマップ（JSP読解ラボ付き）
  - **M4**: OSGi Fragment ModuleによるJSP上書き
  - **M5**: `DynamicInclude` による非破壊拡張
  - **M6**: `CustomJspBag` によるコアJSPカスタマイズ
  - **M7**: デバッグ・コード追跡・トラブルシューティング（JSP読解ラボ付き）
  - **M8**: 実務設計判断とアンチパターン
  - **U1**: 2024.Q1.5→.33 移行戦略と3-Wayマージ基礎
  - **U2**: `Fragment-Host` 追従とOSGiバンドル解決実務
  - **U3**: 実戦！モジュール内JSP 3-Way差分読解ラボ（3-Way差分ラボ付き）
  - **U4**: 移行後検証・キャッシュ掃除・セキュリティ回帰防止
- **3形式の定着演習エンジン（全130問）**:
  - **一問一答**: 選択式・JSPコード断片リーディング・API逆引き
  - **並び替え**: ドラッグ＆ドロップ＋上下ボタン/キーボード対応
  - **包含関係**: `nested` / `venn` / `layers` / `buckets` の視覚分類（クリック選択＋ドラッグ＆ドロップ両対応）
- **API / Taglib クイックリファレンス辞書（45エントリ）**:
  - `com.liferay.portal.kernel.*`（`util` / `theme` / `service` / `security` / `portlet`）と主要Taglibをフリーワード検索・カテゴリ/用途フィルタ（`移行差分注意` タグ含む）・逆引き可能
- **3名のオリジナルガイド役（レトリック三要素）**:
  - **ハル（初心者 / パトス）**: 疑問・共感・誤答時の励まし
  - **アオイ（先輩 / ロゴス）**: 論理・構造・図解解説
  - **ジン（ベテラン / エートス）**: 実務経験に基づく説得力・アップグレード耐性・アンチパターン警告
- **完全サーバーレス & 進捗永続化**:
  - バックエンド通信なし。学習記録・苦手ブックマーク・連続日数はブラウザの `localStorage` に保存
  - JSONバックアップのエクスポート / インポート / リセット対応
- **デザインシステム**:
  - 白基調（約70%）× 群青（約20%）× ペリドット（約7%）× ショッキングピンク（約3%）
  - WCAG AA 配慮の文字用濃色トークン、`prefers-reduced-motion` 対応、モバイルレスポンシブ

## ローカル起動方法

```bash
# 依存パッケージのインストール
npm install

# 開発サーバー起動
npm run dev

# 型チェック & プロダクションビルド
npm run build

# 整合性・権利・ライセンス自動検証
npm run verify

# ビルド済みサイトのローカルプレビュー
npm run preview
```

> **Windows PowerShell で `npm.ps1` の実行ポリシーエラーが出る場合**は、`npm.cmd` / `npx.cmd` を使用してください。

## GitHub Pages（`github.io`）公開手順

本アプリは `vite.config.ts` の `base: './'` と `HashRouter` を採用しているため、サブディレクトリ（`https://<user>.github.io/<repo>/`）でもそのまま動作します。

1. GitHub リポジトリへ `main` ブランチを push する
2. リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択する
3. 同梱の `.github/workflows/deploy.yml` が自動で `npm ci` → `npm run build` → `npm run verify` → GitHub Pages デプロイを実行する

## 権利・商標・ライセンス方針

- **商標表記**: Liferay は Liferay, Inc. の登録商標です。
- **非公式教材**: 本アプリは学習目的の非公式教材であり、Liferay, Inc. による公式提供・承認・提携・推薦を受けたものではありません。
- **オリジナルコンテンツ**: すべての解説・スライド図解・ガイドセリフ・問題文・サンプルコード・アバターSVGは完全オリジナルで作成されており、公式ドキュメントや Javadoc の転載は行っていません。
- **OSSライセンス**: 依存パッケージはパーミッシブライセンス中心（コピーレフト系 GPL / AGPL / LGPL / SSPL は不使用）です。詳細は [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) およびアプリ内の「権利・情報」ページを参照してください。
