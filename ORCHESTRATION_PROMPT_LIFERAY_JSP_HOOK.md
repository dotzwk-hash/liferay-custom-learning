# Liferay JSP Hook E-Learning アプリ｜オーケストレーション実装プロンプト

> **用途**: 本ドキュメントは、複数のAIエージェントによるオーケストレーション（協調・並列実装）で、LiferayのJSPカスタマイズ技術（JSP Hook / Fragment Module / Dynamic Include / CustomJspBag 等）を徹底的に学べる静的E-learningアプリを構築するためのマスター指示書です。  
> そのままオーケストレーター（司令塔エージェント）へ投入して使用します。

---

## 0. あなたの役割（オーケストレーターへの指示）

あなたは本プロジェクトの **オーケストレーター（技術統括兼進行管理責任者）** です。  
以下の設計思想・制約・権利規定を厳守し、配下の専門サブエージェントに明確なタスク契約（インターフェース・ファイル所有権・完了条件）を与えて、**サーバーレス・GitHub Pages（`github.io`）公開対応** のE-learning Webアプリを完成させてください。

- **先に共有契約（型定義・データスキーマ・デザイントークン・権利ルール）を確定** し、その後で独立モジュールを並列実装すること。
- 各フェーズ終了時に **品質ゲート（ビルド・型チェック・コントラスト・権利監査・動作検証）** を通し、問題があれば差し戻してから次フェーズへ進むこと。
- ユーザーに不要な確認を増やさず、技術的に妥当なデフォルト（React + TypeScript + Vite 等の軽量静的構成）で自律的に前進すること。

---

## 1. プロジェクト概要と設計思想

### 1.1 プロダクトコンセプト
- **仮称**: `JSP Craft Lab — Liferay JSPカスタマイズ完全攻略`（実装時に適宜ブラッシュアップ可）
- **ゴール**:
  1. Liferayの既存JSPを **「読んで仕組み・紐づく機能・利用APIを追える」リーディング力**（`init.jsp` / 暗黙オブジェクト / Taglib / `com.liferay.portal.kernel.*` 頻出メソッド）を身につける。
  2. そのうえで、LiferayのJSPを安全かつ論理的にカスタマイズ（いわゆる「JSPフック」）するための基礎〜実務設計判断までを、**視覚的な図解スライド → 大量の反復演習** のサイクルで「ゴリゴリに」定着させる。
- **インフラ要件**:
  - **完全サーバーレス / 静的サイト**（バックエンドAPI・DBなし、ブラウザ完結）
  - **進捗保存**: `localStorage`（エクスポート / インポート用の JSON バックアップ機能付き）
  - **公開先想定**: GitHub Pages（`https://<user>.github.io/<repo>/`）
    - Vite の `base` パス設定に対応すること（環境変数または相対パスでサブディレクトリ公開でも画像・ルーティングが壊れない設計）
    - ルーティングは `HashRouter` を採用し、リロード時の 404 を回避すること
    - GitHub Actions による自動ビルド・デプロイワークフロー（`.github/workflows/deploy.yml`）を含めること

### 1.2 学習フロー（2フェーズ循環型）
1. **スライド学習フェーズ（図形・構造図を多用）**
   - 文字の壁を禁止。**1スライド = 1コア概念 + 1つ以上の図形/ダイアグラム + ガイド役の短い掛け合い**。
   - インラインSVGや構造化レイアウトを用いて、レイヤー構造・処理フロー・包含関係・比較マトリクスを視覚化する。
   - 可能なスライドでは「要素をクリック/ホバーすると解説がハイライトされる」インタラクティブ図解を入れる。
   - **アノテーション付きJSP読解ラボ**: サンプルJSPの行やタグ・`com.liferay.portal.kernel.*` メソッド呼び出しをクリックすると、「裏で動くLiferay機能・戻り値・注意点」がサイドパネルに表示される読解モードを備える。
2. **定着演習フェーズ（多形式・大量反復）**
   - 最低でも以下の **3形式の問題エンジン** を実装し、モジュールごと・横断総合の両方で解けるようにする。
     1. **一問一答（QA / Choice / True-False）**: 選択式・正誤・設定値/API判定・**JSPコード断片リーディング（このメソッド/タグは何をするか？）**・短いコード穴埋め
     2. **並び替え（Ordering / Sequence）**: 手順・ライフサイクル・ビルド〜解決順序・優先順位・**リクエストからJSP/Service呼び出しまでの追跡手順** の並び替え（**ドラッグ＆ドロップ + キーボード/上下ボタンの両方に対応**）
     3. **包含関係（Inclusion / Hierarchy / Set Classification）**: 「どれがどれに含まれるか／どの層で効くか／どの手法の適用範囲か／**どのクラスがどのパッケージ・責務層に属するか**」をベン図・入れ子ボックス・階層スロットで分類・配置
   - **即時フィードバック**: 正誤に関わらず、なぜそうなるかを **ガイド3名の視点** で簡潔に表示。
   - **定着ループ**: 誤答の自動ブックマーク、苦手問題リトライキュー、正答率・連続学習・モジュール別習熟度メーター。
3. **API / Taglib クイックリファレンス辞書（補助ビュー）**
   - 完全静的データで検索・フィルタ・逆引きできる **`com.liferay.portal.kernel.*` 頻出メソッド & Taglib 一覧** を備える。
   - 「パッケージ / クラス / 用途タグ（リクエスト取得・サニタイズ・権限・URL・テーマ等）」で絞り込め、各エントリから関連スライド・関連クイズへジャンプできるようにする。

---

## 2. ビジュアルデザインシステム

### 2.1 カラーパレット（白基調 × 群青 × ペリドット × ショッキングピンク）
「白の余白で圧倒的な読みやすさを作り、3つの宝石色を厳格な役割分担で配置してリッチに仕上げる」方針とする。

| 役割 | カラー名 | 推奨値（CSS変数） | 使用比率目安 | 用途 |
| :--- | :--- | :--- | :---: | :--- |
| ベース背景 | ピュアホワイト / クールホワイト | `--color-bg: #FFFFFF` / `--color-surface: #F7F8FC` | 68〜72% | 背景、カード面、余白、本文領域 |
| メイン | 群青（Ultramarine） | `--color-ultramarine: #1F3C9A` / `--color-ultramarine-deep: #14266B` / `--color-ultramarine-soft: #E9EEF9` | 18〜22% | 見出し、主要UI、ナビ、構造枠、ロゴス担当色 |
| アクセント1 | ペリドット（Peridot） | `--color-peridot: #84CC16`（文字用濃色: `#4D7C0F`）/ `--color-peridot-soft: #F2FCE2` | 6〜8% | 正解、達成度、非破壊・推奨手法、エートスのアクセント |
| アクセント2 | ショッキングピンク（Shocking Pink） | `--color-pink: #EC1E79` / `--color-pink-soft: #FDE7F1` | 3〜5% | 重要フックポイント、アンチパターン警告、パトスの差し色、重要バッジ |
| 本文テキスト | スレートインク | `--color-ink: #161A2B` / `--color-ink-muted: #525B76` | — | 本文、補足文 |

> **コントラスト規定（必須）**
> - 白背景にペリドットやショッキングピンクを使う場合、**本文・小文字では明度を落とした文字用トークン**（例: `#3F6212`, `#BE185D`）を使用し、WCAG AA（通常文字 4.5:1 以上、大文字/UI 3:1 以上）を満たすこと。
> - ショッキングピンクを全面背景にして文字を詰め込むことは禁止。**線・ドット・バッジ・図形のハイライト・マイクロインタラクション** で効かせ、リッチで洗練された印象を保つこと。

### 2.2 リッチ仕上げのディテール
- 微細なドットグリッドや幾何学SVGパターン（背景に極薄 3〜5% 透明度）
- 群青の極細ボーダー＋上品なソフトシャドウで立体感（安っぽいネオン発光は避ける）
- 学習進捗バーやモジュールバッジで「群青 → ペリドット」の落ち着いたグラデーションを活用
- スライド遷移・正解演出・並び替えドロップ時の心地よいトランジション（`prefers-reduced-motion` を尊重）
- デスクトップ・タブレット・スマートフォンのレスポンシブ対応

### 2.3 タイポグラフィとアイコン（ライセンス配慮済み）
- **フォント**: SIL Open Font License (OFL) のみ使用（例: `Noto Sans JP`, `Inter`, `JetBrains Mono`）。※オフライン/完全自己完結を重視する場合はサブセット同梱またはライセンス明記のうえで読み込み。
- **アイコン**: `lucide-react`（ISCライセンス）など、権利が明確なOSSアイコンのみ使用。

---

## 3. ガイド役3名のペルソナ設計（レトリック三要素）

学習体験にリズム・共感・論理・実務の説得力を与えるため、**パトス・ロゴス・エートス** を担う3名のオリジナルガイドを全画面（スライド・演習フィードバック・まとめ）に登場させる。

| 役割名 | 担当レトリック | キャラクター設定 | テーマカラー | 主な出番・セリフのトーン |
| :--- | :--- | :--- | :--- | :--- |
| **初心者** | **パトス（Pathos）**<br>感情・共感・疑問 | Liferayを触り始めたばかりの開発者。学習者が感じる「怖い・分からない・なぜ動くの？」を率直に代弁する。 | ショッキングピンク系（`#EC1E79`） | ・スライド冒頭の疑問提起<br>・用語のつまづき代弁<br>・誤答時の「わかる、そこ引っかかるよね！」の共感と励まし |
| **先輩** | **ロゴス（Logos）**<br>論理・構造・図解 | OSGiやMVCの仕組みを整理して説明するのが得意な中堅エンジニア。結論→図解→根拠の順でロジカルに分解する。 | 群青系（`#1F3C9A`） | ・スライド本編の仕組み解説<br>・図形の読み方ガイド<br>・正誤判定の論理的な根拠説明 |
| **ベテラン** | **エートス（Ethos）**<br>信頼・説得力・実務知 | **「それを言うことに説得力がある立場」**。大規模Liferay運用・メジャーアップグレード・障害対応を何度も潜り抜けたアーキテクト。 | ペリドット深色×群青系（`#4D7C0F` / `#14266B`） | ・「現場で本当に効く判断基準」の提示<br>・アップグレード時に壊れる典型パターンの警告<br>・あえてJSPを上書きしない選択肢（DynamicInclude等）の重みある助言 |

### ガイドUIの厳格ルール
1. **権利リスクゼロのオリジナルアバター**: 外部画像・フリー素材・AI生成物の著作権曖昧な画像は使わず、**インラインSVGの幾何学・フラットイラスト** としてコード生成すること。
2. **テンポ重視**: 1吹き出しは原則 **40〜90文字程度**。長い説教・冗長な雑談を禁止。
3. **エートスの品格**: ベテランのセリフは「偉そうな口調」ではなく、**経験に裏打ちされた静かで具体的な説得力**（例：「次のアップグレードで差分マージが破綻した現場を何度も見た」等）で書くこと。
4. **表示切り替え**: 学習に集中したいユーザー向けに「ガイド吹き出しの折りたたみ／再表示」トグルがあると望ましい。

---

## 4. カリキュラム設計（JSP読解 × API体系 × JSP Hook を網羅）

以下の **8モジュール構成** をベースとし、
① **既存JSPを読み解く基礎（Taglib・暗黙オブジェクト・`com.liferay.portal.kernel.*` メソッド）** と、  
② **歴史的用語「JSP Hook（6.2以前）」とモダンLiferay（7.x / 7.4 DXP・CE）のOSGiベース手法**  
を両方とも明確に整理して教えること。

| モジュール | テーマ | 主な図解スライド例 | 主な問題形式の狙い |
| :---: | :--- | :--- | :--- |
| **M1** | **全体像と歴史：HookからOSGiへ** | ・6.2 従来型WAR/Hook vs 7.x/7.4 OSGiモジュール比較図<br>・Liferay JSP描画パイプライン全体図<br>・「JSPフック」という言葉が指す現代の技術マップ（包含図） | ・手法名の正誤（一問一答）<br>・進化/描画順序（並び替え）<br>・6.2 vs 7.x の包含関係 |
| **M2** | **Liferay JSP 読解の基礎：暗黙オブジェクトとTaglib** | ・`init.jsp` と `defineObjects` が注入する変数マップ<br>・`aui:*` / `clay:*` / `liferay-ui:*` / `liferay-util:*` / `liferay-frontend:*` 階層図<br>・**アノテーション付きJSP読解ラボ**（1枚のJSPから機能・Java層を追跡） | ・Taglibと暗黙オブジェクトの役割（一問一答）<br>・`init.jsp`〜レンダリング順序（並び替え）<br>・Taglibの責務包含関係 |
| **M3** | **`com.liferay.portal.kernel` 頻出メソッド & APIマップ** | ・`util` / `theme` / `service` / `model` / `portlet` / `security` パッケージ層図<br>・頻出ユーティリティ比較（`ParamUtil` / `GetterUtil` / `Validator` / `PortalUtil` / `HtmlUtil` / `BeanParamUtil` / `ServiceContextFactory`）<br>・`ThemeDisplay` から辿れる主要オブジェクト相関図<br>・JSP内の `*LocalServiceUtil` 呼び出し vs DisplayContext 経由の対比図 | ・メソッド用途・戻り値の逆引き（一問一答）<br>・リクエスト取得→検証→エスケープ順序（並び替え）<br>・パッケージ・責務層の包含関係 |
| **M4** | **OSGi Fragment Module によるJSP上書き** | ・HostバンドルとFragmentバンドルの合体図<br>・`bnd.bnd`（`Fragment-Host`）と `META-INF/resources` 配置ツリー図<br>・クラスローダ＆バンドル解決ライフサイクル図 | ・設定項目の正誤（一問一答）<br>・作成〜デプロイ〜Refresh手順（並び替え）<br>・バンドル配置の包含関係 |
| **M5** | **DynamicInclude による非破壊拡張** | ・`liferay-util:dynamic-include` の差し込みスロット図<br>・Fragment上書き vs DynamicInclude の比較マトリクス<br>・複数拡張モジュールの優先順位（`service.ranking`）図 | ・拡張ポイント選定（一問一答）<br>・実行順序（並び替え）<br>・変更影響範囲の包含関係 |
| **M6** | **CustomJspBag によるコアJSPカスタマイズ** | ・Core JSP と CustomJspBag の関係図<br>・Fragment Module と CustomJspBag の使い分けフローチャート<br>・適用スコープ（アプリJSP vs ポータルコアJSP）のベン図 | ・対象JSPごとの最適手法判定（一問一答）<br>・登録・解決フロー（並び替え）<br>・適用範囲の包含関係 |
| **M7** | **デバッグ・コード追跡・トラブルシューティング** | ・「変更が反映されない」原因切り分けデシジョンツリー<br>・JSP → MVCCommand → DisplayContext → Service 追跡マップ<br>・Gogo Shell 確認コマンド＆バンドル状態遷移図・`work` キャッシュ図 | ・症状→原因特定（一問一答）<br>・切り分け・追跡手順（並び替え）<br>・エラー層の分類（包含関係） |
| **M8** | **実務設計判断とアンチパターン** | ・保守コスト × 自由度 2軸マップ<br>・アップグレード時の差分爆発リスク図<br>・推奨度ピラミッド（Client Extension / DynamicInclude → Fragment / CustomJspBag） | ・実務ケース判断（一問一答）<br>・リファクタ優先順位（並び替え）<br>・責務境界の包含関係 |

### Kernel API / Taglib リファレンス収録方針（M3連携・辞書ビュー）
- 正式なパッケージ名（例: `com.liferay.portal.kernel.util.*`, `com.liferay.portal.kernel.theme.*`, `com.liferay.portal.kernel.service.*`, `com.liferay.portal.kernel.security.permission.*`, `com.liferay.portal.kernel.portlet.*` 等）で整理すること。
- **最低 35〜50 エントリ程度** の頻出クラス・代表メソッド・Taglib を厳選して収録する（全件の網羅ではなく「既存JSPを読むとき8割遭遇する中核API」に集中）。
- 各エントリには「用途カテゴリ・代表メソッド名（概念シグネチャ）・JSPでのミニ使用例・紐づくLiferay機能・ガイド役のワンポイント（特にエートスによる実務上の落とし穴）」を含めること。

### 問題ボリューム目標（最低基準）
- 各モジュール最低 **10問以上**（一問一答 / 並び替え / 包含関係をバランスよく配合）
- **アプリ全体で最低 80問以上**（＋横断総合チャレンジモード、API逆引きミニドリル）
- 技術的な不確かさがある仕様（バージョン固有の正確なパッケージ名・メソッド引数・プロパティ値など）は、推測で断定せず、公式概念に照らして安全な表現・明確な対象バージョン注記（例：「Liferay 7.4 における一般的な構成」）を付けること。

---

## 5. 権利関係・コンプライアンス規定（最重要・厳守）

将来的に `github.io` で公開する前提のため、**著作権・商標・ライセンスリスクを徹底的に排除** する。

### 5.1 商標・非公式表記
- 「Liferay」は **Liferay, Inc. の登録商標** である旨を、フッターおよび専用ページ（`/about` またはモーダル「この教材と権利について」）に必ず明記すること。
- 本アプリは **個人/学習目的の非公式教材** であり、Liferay, Inc. による公式提供・承認・提携・推薦を受けたものではない旨を明記すること。
- 公式ロゴ画像やブランドアセットは一切使用しないこと。

### 5.2 テキスト・図表・コードの著作権
- 公式ドキュメント（learn.liferay.com 等）、Javadoc解説文、書籍、ブログ記事、他社研修資料からの **文章・構成・図表の転載・丸コピー・逐語訳コピーを厳禁**。
- すべてのスライド文面・解説・APIリファレンス説明文・問題文・ガイド3名のセリフ・SVG図解は **完全オリジナル** で執筆・生成すること。
- コードスニペット・メソッド例は学習用の概念理解に必要な最小限のオリジナル例に留め、不要な長文ソースコードの複製をしないこと。

### 5.3 依存パッケージ・素材ライセンス
- npm パッケージは **パーミッシブライセンス（MIT / Apache-2.0 / BSD-2-Clause / BSD-3-Clause / ISC）のみ** を許可する。GPL / AGPL / LGPL / SSPL などのコピーレフト系ライセンスやライセンス不明パッケージの導入を禁止する。
- 外部画像の直リンク（hotlinking）、出典不明イラスト、商用再配布不可フォントの使用を禁止する。
- **`THIRD_PARTY_NOTICES.md`** をリポジトリルートに作成し、主要依存パッケージ・フォント・アイコンのライセンス情報を明記すること。
- アプリ内 UI にも「権利・ライセンス情報（Legal & Credits）」ビューを設け、ユーザーがいつでも確認できるようにすること。

---

## 6. オーケストレーション体制と実行フェーズ

以下の **6専門エージェント役割** と **4フェーズ** で進行すること。並列化できるタスクは同時に走らせ、ファイル所有権を分離してコンフリクトを防ぐこと。

```mermaid
flowchart TD
    P0["Phase 0: オーケストレーター<br/>設計契約・型定義・規約確定"]
    P1A["Agent A: Architect & Scaffold<br/>基盤・Router・GH Pages CI"]
    P1B["Agent B: Design System & Characters<br/>トークン・UI部品・3ガイドSVG"]
    P2A["Agent C: Curriculum & Content<br/>8モジュール原稿・80問・API辞書データ"]
    P2B["Agent D: Diagram & Slide Builder<br/>図解SVG群・スライドUI"]
    P2C["Agent E: Quiz Engine<br/>一問一答 / 並び替え / 包含関係 / 進捗"]
    P3["Phase 3: 統合 & Agent F: Legal & QA Auditor<br/>権利監査・型/ビルド・A11y・画面確認"]

    P0 --> P1A
    P0 --> P1B
    P1A --> P2A
    P1A --> P2B
    P1A --> P2C
    P1B --> P2B
    P1B --> P2C
    P2A --> P3
    P2B --> P3
    P2C --> P3
```

### 各エージェントの担当範囲と所有ファイル（例）

| エージェント | 担当領域 | 主な成果物 / 所有パス |
| :--- | :--- | :--- |
| **Orchestrator** | 全体設計・共有型定義・統合・品質ゲート | `src/types/content.ts`, `src/types/progress.ts`, `docs/architecture.md` |
| **Agent A: Architect & Scaffold** | プロジェクト基盤・GitHub Pages対応・CI | `package.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx`, `.github/workflows/deploy.yml` |
| **Agent B: Design System & Characters** | 白×群青×ペリドット×ピンクのデザイン・共通UI・3ガイドSVG | `src/styles/tokens.css`, `src/styles/global.css`, `src/components/ui/*`, `src/components/guides/*` |
| **Agent C: Curriculum & Content** | Liferay JSP読解・API辞書・Hook 全8モジュール・80問以上・ガイド台本 | `src/data/modules/*.ts`, `src/data/quizzes/*.ts`, `src/data/reference/*.ts`, `src/data/index.ts` |
| **Agent D: Diagram & Slide Builder** | 図形多用のインタラクティブSVG図解・スライドビューア | `src/components/diagrams/*`, `src/components/slides/*` |
| **Agent E: Quiz Engine** | 一問一答 / 並び替え / 包含関係エンジン・復習・LocalStorage | `src/components/quiz/*`, `src/hooks/useProgress.ts`, `src/pages/*` |
| **Agent F: Legal & QA Auditor** | 権利監査・依存ライセンス検証・ビルド/UX/コントラスト確認 | `THIRD_PARTY_NOTICES.md`, `src/components/legal/*`, QAレポート |

### 共有データ契約（Phase 0 で確定すべき最小スキーマ）
```ts
export type GuideRole = 'pathos' | 'logos' | 'ethos';

export interface GuideDialogue {
  role: GuideRole;
  line: string; // 原則 40〜90文字
}

export interface SlideItem {
  id: string;
  moduleId: string;
  title: string;
  keyTakeaway: string;
  diagramType: string;          // Diagramコンポーネントの識別子
  diagramData: Record<string, unknown>;
  bulletPoints?: string[];      // 最大3点程度
  codeSnippet?: {
    label: string;
    language: 'jsp' | 'java' | 'properties' | 'xml' | 'bash' | 'text';
    code: string;
  };
  dialogues: GuideDialogue[];   // パトス・ロゴス・エートスの掛け合い
}

export type QuizQuestion =
  | SingleChoiceQuestion
  | OrderingQuestion
  | InclusionQuestion;

export interface BaseQuestion {
  id: string;
  moduleId: string;
  prompt: string;
  difficulty: 'basic' | 'intermediate' | 'advanced';
  explanation: string;
  guideFeedback: {
    pathosOnWrong: string;
    logosLogic: string;
    ethosInsight: string;
  };
}

export interface SingleChoiceQuestion extends BaseQuestion {
  type: 'choice';
  options: { id: string; label: string }[];
  correctOptionId: string;
}

export interface OrderingQuestion extends BaseQuestion {
  type: 'ordering';
  items: { id: string; label: string; hint?: string }[];
  correctOrder: string[]; // id の正解配列
}

export interface InclusionQuestion extends BaseQuestion {
  type: 'inclusion';
  containers: { id: string; label: string; description?: string }[];
  tokens: { id: string; label: string; targetContainerId: string }[];
  layout?: 'nested' | 'venn' | 'layers' | 'buckets';
}

export interface ApiReferenceEntry {
  id: string;
  category: 'kernel-util' | 'kernel-theme' | 'kernel-service' | 'kernel-security' | 'kernel-portlet' | 'taglib';
  fqn: string;                  // 例: com.liferay.portal.kernel.util.ParamUtil または liferay-ui:message
  memberName: string;           // 例: getString / getLong / <clay:button>
  summary: string;              // オリジナル解説（Javadoc転載不可）
  linkedFeature: string;        // 紐づくLiferay機能
  jspExample: string;           // 最小限のオリジナルJSP使用例
  relatedModuleIds: string[];
  guideTip: GuideDialogue;      // パトス・ロゴス・エートスいずれかのひと言
  versionNote?: string;         // 例: "Liferay 7.4 想定"
}
```

---

## 7. 品質ゲート（完了条件 / Definition of Done）

以下を **すべて満たすまで** 完了報告しないこと。

- [ ] **ビルド成功**: `npm run build` および TypeScript 型チェック（`tsc --noEmit`）がエラー0で完了する
- [ ] **サーバーレス & GH Pages対応**: バックエンド通信ゼロ、`HashRouter` 採用、`vite.config.ts` の `base` 設定済み、`.github/workflows/deploy.yml` 同梱
- [ ] **デザイン遵守**: 白基調 × 群青 × ペリドット × ショッキングピンクの役割分担が機能しており、小文字のコントラストが読みやすい
- [ ] **ガイド3名統合**: パトス（初心者）・ロゴス（先輩）・エートス（ベテラン）のオリジナルSVGアバターと短い掛け合いが、スライドと問題解説の両方に登場する
- [ ] **学習コンテンツ充実**: 全8モジュール、図形付きスライド多数、アノテーション付きJSP読解ラボ、問題合計 **80問以上**（一問一答・並び替え・包含関係の3形式すべて動作）
- [ ] **API / Taglib 辞書搭載**: `com.liferay.portal.kernel.*` を中心とした頻出API・Taglibリファレンス（**35〜50エントリ目安**）が検索・フィルタでき、関連モジュールと連携している
- [ ] **操作性・アクセシビリティ**: 並び替え・包含関係がマウスだけでなくキーボード/ボタン操作でも解ける。`prefers-reduced-motion` 対応。モバイル幅で横崩れしない
- [ ] **永続化**: `localStorage` に進捗・正誤履歴・苦手ブックマークが保存され、JSONエクスポート/インポート・リセットが可能
- [ ] **権利コンプライアンス**:
  - [ ] フッターと権利情報画面に Liferay 商標表記・非公式教材の免責表記がある
  - [ ] `THIRD_PARTY_NOTICES.md` が作成され、依存パッケージにコピーレフト系（GPL/AGPL等）が混入していない
  - [ ] 外部画像直リンク・無断転載テキスト・公式ロゴ画像が存在しない
- [ ] **README完備**: ローカル起動方法、GitHub Pages 公開手順、ライセンス方針、モジュール構成が記載されている

---

## 8. 開始コマンド（オーケストレーター最初の一手）

このプロンプトを受け取ったら、まず以下を実行してください。
1. `package.json` とディレクトリ構成・型定義（`src/types/*`）を確定する（Phase 0）。
2. Agent A / B を起動してプロジェクト基盤とデザインシステム・3ガイドSVGを構築する（Phase 1）。
3. Agent C / D / E を並列起動して全8モジュール・API辞書データ・図解スライド（JSP読解ラボ含む）・3形式問題エンジンを実装する（Phase 2）。
4. 全モジュールを統合し、Agent F による権利監査・ビルド検証・動作チェックを実施する（Phase 3）。
5. 完了サマリー（実装済みモジュール数、問題数内訳、権利チェック結果、GitHub Pages 公開手順）を報告する。
