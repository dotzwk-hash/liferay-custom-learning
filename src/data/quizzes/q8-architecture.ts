import { QuizQuestion } from '../../types/content';

export const Q8_QUESTIONS: QuizQuestion[] = [
  // Choice (5)
  {
    id: 'q8-c1',
    moduleId: 'm8',
    type: 'choice',
    difficulty: 'basic',
    prompt:
      '顧客から「標準ポートレットのボタン文言を1つだけ別表現に変えたい」と依頼されました。推奨ピラミッドで最初に選ぶべき手段はどれですか？',
    options: [
      { id: 'a', label: 'Language キーの上書き（多言語リソース上書き）' },
      { id: 'b', label: 'OSGi Fragment Module で JSP を丸ごとコピーして文字列を直書き' },
      { id: 'c', label: 'CustomJspBag（isCustomJspGlobal = true）でコアJSPを差し替え' },
      { id: 'd', label: 'DynamicInclude で JavaScript を差し込んでボタン文字を書き換え' },
    ],
    correctOptionId: 'a',
    explanation:
      '文言変更だけの要件で JSP を上書きするのは最も保守コストが悪い選択です。標準の Language キー上書きを使えば JSP に一切触れず、アップグレード耐性を最大限に保てます。',
    relatedRefIds: ['tag-liferay-ui-message', 'util-language-util'],
    guideFeedback: {
      pathosOnWrong: 'JSP の文字列を直接変えたくなるけど、それ1行のためにファイル全体を抱え込むのはもったいないよね！',
      logosLogic: '推奨ピラミッドの1段目（標準設定・Language上書き）で解決できる典型ケースだよ。',
      ethosInsight: '「まずJSPを触らない方法はないか？」と問うだけで、現場の技術的負債は半分以下に減らせる。',
    },
  },
  {
    id: 'q8-c2',
    moduleId: 'm8',
    type: 'choice',
    difficulty: 'basic',
    prompt:
      'Liferay で 500行の JSP のうち1行だけを変更して Fragment 上書きしたとき、将来のアップグレードで最も深刻になるリスクは何ですか？',
    options: [
      { id: 'a', label: '変更していない残り499行まで再照合が必要になり、元JSPのセキュリティ修正が反映されにくくなる' },
      { id: 'b', label: 'CSS がまったく読み込まれなくなる' },
      { id: 'c', label: 'Gogo Shell が永久に起動しなくなる' },
      { id: 'd', label: 'JavaScript の変数名がすべて大文字になる' },
    ],
    correctOptionId: 'a',
    explanation:
      'ファイル丸ごと上書きは「差分爆発」を起こします。元ファイルにセキュリティパッチや UI 刷新が入っても、古い Fragment が覆い隠したままになるため、保守・セキュリティ両面のリスクが増大します。',
    guideFeedback: {
      pathosOnWrong: 'たった1行変えただけなのに、残り499行の責任まで背負うことになるんだね…！',
      logosLogic: 'アップグレードコストは「変えた行数」ではなく「上書きしたファイルの総行数」に比例しやすいよ。',
      ethosInsight: 'セキュリティ修正の取り込み漏れは本番事故に直結する。最小差分と定期照合を絶対にサボらないでくれ。',
    },
  },
  {
    id: 'q8-c3',
    moduleId: 'm8',
    type: 'choice',
    difficulty: 'intermediate',
    prompt:
      '「保守コスト × 自由度」の2軸で考えたとき、最も望ましいアーキテクチャ選定方針はどれですか？',
    options: [
      { id: 'a', label: '将来の拡張に備え、常に最も自由度の高い CustomJspBag を選ぶ' },
      { id: 'b', label: '業務要件を満たす手段の中で、最も保守コストが低い（非破壊寄りの）手法を選ぶ' },
      { id: 'c', label: 'チーム内で1つの手法だけに統一し、全要件を Fragment で実装する' },
      { id: 'd', label: '動けば保守性は気にせず、期限が最も短い方法を選ぶ' },
    ],
    correctOptionId: 'b',
    explanation:
      '要件に対して過剰な自由度を持つ手法を選ぶと、長期の保守コストだけが跳ね上がります。設定・Client Extension・DynamicInclude を優先し、届かない場合のみ Fragment や CustomJspBag へ降ります。',
    guideFeedback: {
      pathosOnWrong: '「念のため自由度が高い方」を選ぶと、結局後で重たいメンテナンスを背負っちゃうんだね。',
      logosLogic: '必要十分な最小権限・最小介入を選ぶのがソフトウェア設計の王道だよ。',
      ethosInsight: '5年後に自分が引き継いで嬉しい構成か？その視点で選べば、まず大きな失敗はしない。',
    },
  },
  {
    id: 'q8-c4',
    moduleId: 'm8',
    type: 'choice',
    difficulty: 'intermediate',
    prompt:
      '一覧JSPのループ内で「毎回 UserLocalServiceUtil.fetchUser(userId) を呼ぶ」設計がアンチパターンとされる主な理由はどれですか？',
    options: [
      { id: 'a', label: 'データ件数に比例してサービス/DBアクセスが激増し（N+1問題）、責務もJSPへ漏れるから' },
      { id: 'b', label: 'fetchUser は1ページに1回しか呼べないコンパイル制限があるから' },
      { id: 'c', label: 'JSP から LocalServiceUtil を呼ぶと必ず XSS が発生するから' },
      { id: 'd', label: '戻り値が常に null になるから' },
    ],
    correctOptionId: 'a',
    explanation:
      'ループ内で毎回サービスを叩くと、表示件数が増えたときにレスポンスが急激に悪化する N+1 問題が起きます。データ取得と加工は DisplayContext 等の Java 層へまとめ、JSP は描画に専念させるべきです。',
    relatedRefIds: ['svc-user-local-service'],
    guideFeedback: {
      pathosOnWrong: 'テストデータが3件のときは速いから、本番で遅くなって初めて気づく怖いパターンだね！',
      logosLogic: '表示層（JSP）とデータ取得層（Service）の境界を守れば、性能もテスト容易性も上がるよ。',
      ethosInsight: 'コードレビューで `<%` の中に `LocalServiceUtil` と `for` が並んでいたら、迷わず立ち止まろう。',
    },
  },
  {
    id: 'q8-c5',
    moduleId: 'm8',
    type: 'choice',
    difficulty: 'advanced',
    prompt:
      '編集ボタンを JSP 側で `<c:if test="<%= canUpdate %>">` で非表示にしました。セキュリティ設計上の評価として正しいものはどれですか？',
    options: [
      { id: 'a', label: '画面からボタンが消えているため、十分な防御が完了している' },
      { id: 'b', label: 'UI 非表示はユーザビリティ向上であり、MVCActionCommand 側でも同じ権限チェックが必須' },
      { id: 'c', label: 'HtmlUtil.escape を呼べばサーバー側権限チェックは不要になる' },
      { id: 'd', label: 'isCustomJspGlobal() を false にすれば不正リクエストを防げる' },
    ],
    correctOptionId: 'b',
    explanation:
      'JSP でボタンを隠しても、攻撃者が直接 ActionURL を組み立てて送信すればサーバー処理は実行されてしまいます。UI 制御とサーバー側（ActionCommand / Service）での権限検証は必ず二重で実装します。',
    relatedRefIds: ['sec-permission-checker', 'sec-action-keys'],
    guideFeedback: {
      pathosOnWrong: '画面にボタンが無いと「押せないから大丈夫」と思っちゃうけど、URLは直叩きできるんだよね…。',
      logosLogic: 'UI 非表示は利便性、サーバー側 PermissionChecker はセキュリティ防御。役割が別だよ。',
      ethosInsight: '脆弱性診断で一番よく刺される定番箇所だ。更新処理の入口で必ず権限検査を通そう。',
    },
  },

  // Ordering (3)
  {
    id: 'q8-o1',
    moduleId: 'm8',
    type: 'ordering',
    difficulty: 'basic',
    prompt:
      'Liferay 7.4 のカスタマイズ推奨ピラミッドを、上段（最優先・低リスク）から下段（最終手段・高リスク）へ並べてください。',
    items: [
      { id: 'p4', label: 'CustomJspBag（ポータルコアJSPの差し替え）' },
      { id: 'p2', label: 'Client Extension / DynamicInclude（非破壊・疎結合な拡張）' },
      { id: 'p1', label: '標準設定・Clay/Theme・Language キー上書き' },
      { id: 'p3', label: 'OSGi Fragment Module（対象モジュールJSPの局所上書き）' },
    ],
    correctOrder: ['p1', 'p2', 'p3', 'p4'],
    explanation:
      '標準設定・Language上書き → Client Extension / DynamicInclude → 局所Fragment → CustomJspBag の順に検討することで、将来のアップグレード負荷を最小化できます。',
    guideFeedback: {
      pathosOnWrong: '上から順に階段を下りるイメージ！どうしても届かないときだけ次の段へ進もう。',
      logosLogic: '介入度が小さい（疎結合な）手法から並んでいるよ。',
      ethosInsight: 'この4段を設計書のテンプレートに入れておくと、レビューの議論が一気に建設的になる。',
    },
  },
  {
    id: 'q8-o2',
    moduleId: 'm8',
    type: 'ordering',
    difficulty: 'intermediate',
    prompt:
      'JSP カスタマイズ着手前にチームで通すべき5つの品質ゲートを、自然な順番に並べてください。',
    items: [
      { id: 'g4', label: 'セキュリティ・性能確認（escape・二重権限・N+1回避）' },
      { id: 'g2', label: '対象JSPの所在と既存上書きとの競合有無を調査する' },
      { id: 'g5', label: '採用理由・原本diff・回帰手順・廃止条件を記録する' },
      { id: 'g1', label: '非破壊な代替手段（設定・Language・DynamicInclude）を検討する' },
      { id: 'g3', label: '最小差分に絞り、業務ロジックを Java 層へ分離して設計する' },
    ],
    correctOrder: ['g1', 'g2', 'g3', 'g4', 'g5'],
    explanation:
      '代替手段確認 → 対象と競合調査 → 最小差分・責務分離 → セキュリティ/性能担保 → 出口戦略と記録、という流れで品質ゲートを運用します。',
    guideFeedback: {
      pathosOnWrong: '最後に「記録と出口戦略」まで入っているのが実務的だね！',
      logosLogic: '着手判断 → 影響調査 → 設計 → 品質担保 → 運用準備という5段階の流れだよ。',
      ethosInsight: '1人では見落としがちな競合や権限漏れも、ゲート化すればチーム全体で安定して防げる。',
    },
  },
  {
    id: 'q8-o3',
    moduleId: 'm8',
    type: 'ordering',
    difficulty: 'advanced',
    prompt:
      '6.2 時代の巨大な JSP Hook を Liferay 7.4 向けにモダン化・リファクタリングする際の優先順位を並べてください。',
    items: [
      { id: 'r3', label: '非破壊で済まないモジュールJSPのみ、小粒な Fragment Module へ分割する' },
      { id: 'r1', label: '現行カスタムファイルを棚卸しし、標準設定・Language上書きで置換できるものを外す' },
      { id: 'r4', label: 'どうしても残るコアJSPのみ最小限の CustomJspBag に隔離し diff を記録する' },
      { id: 'r2', label: '追加要件を Client Extension や DynamicInclude へ切り出す' },
    ],
    correctOrder: ['r1', 'r2', 'r3', 'r4'],
    explanation:
      'まず棚卸しで不要な上書きや設定/文言変更を削ぎ落とし、次に追加要件を Client Extension / DynamicInclude へ移行、残りを小粒な Fragment、最後にやむを得ないコアJSPだけ CustomJspBag へ隔離します。',
    guideFeedback: {
      pathosOnWrong: 'いきなり全部を 1対1 で移植しないで、まず減らせるものから削るんだね！',
      logosLogic: '「減らす → 非破壊化する → 局所上書きする → コアを隔離する」の順が最小工数だよ。',
      ethosInsight: '移行案件でそのまま移植すると古い負債を新環境へ持ち込むことになる。棚卸しが一番価値を生むぞ。',
    },
  },

  // Inclusion (3)
  {
    id: 'q8-i1',
    moduleId: 'm8',
    type: 'inclusion',
    difficulty: 'basic',
    layout: 'buckets',
    prompt: '各拡張手法を「非破壊・低保守コスト帯」と「上書き・要差分管理帯」へ分類してください。',
    containers: [
      { id: 'low', label: '低保守コスト帯（非破壊）', description: 'アップグレード耐性が高い', tone: 'peridot' },
      { id: 'high', label: '要差分管理帯（上書き）', description: 'diff 照合と回帰テスト必須', tone: 'pink' },
    ],
    tokens: [
      { id: 'a1', label: 'Language キー上書き', targetContainerId: 'low' },
      { id: 'a2', label: 'DynamicInclude スロット拡張', targetContainerId: 'low' },
      { id: 'a3', label: 'Client Extension', targetContainerId: 'low' },
      { id: 'a4', label: 'OSGi Fragment Module', targetContainerId: 'high' },
      { id: 'a5', label: 'CustomJspBag（コアJSP）', targetContainerId: 'high' },
      { id: 'a6', label: '500行JSPの丸ごとコピー改変', targetContainerId: 'high' },
    ],
    explanation:
      'Language上書き・DynamicInclude・Client Extension は本体JSPを複製しない低コスト帯。Fragment・CustomJspBag・丸ごとコピー改変は差分管理が必須の要警戒帯です。',
    guideFeedback: {
      pathosOnWrong: '「元のJSPファイルを自分のリポジトリにコピーしたか？」で線引きすると迷わないよ！',
      logosLogic: '非破壊帯は契約のみに依存し、上書き帯は元ファイルの全行に依存する構造だね。',
      ethosInsight: 'チームの監視対象リストには、右側の箱に入っているモジュールを全件載せておこう。',
    },
  },
  {
    id: 'q8-i2',
    moduleId: 'm8',
    type: 'inclusion',
    difficulty: 'intermediate',
    layout: 'layers',
    prompt: '典型的な JSP カスタマイズのアンチパターンを、3大分類に仕分けしてください。',
    containers: [
      { id: 'logic', label: 'ロジック肥大化系', description: '責務違反・性能劣化', tone: 'ultramarine' },
      { id: 'scope', label: '過剰上書き系', description: '差分爆発・競合', tone: 'pink' },
      { id: 'sec', label: 'セキュリティ欠落系', description: '脆弱性の温床', tone: 'peridot' },
    ],
    tokens: [
      { id: 'x1', label: 'JSPのループ内で fetchUser を毎回呼び出す', targetContainerId: 'logic' },
      { id: 'x2', label: 'JSP内にDB更新処理や50行のスクリプトレットを書く', targetContainerId: 'logic' },
      { id: 'x3', label: '文言1か所のためにJSP全体を Fragment 上書きする', targetContainerId: 'scope' },
      { id: 'x4', label: '無関係なコアJSPを1つの巨大 CustomJspBag にまとめる', targetContainerId: 'scope' },
      { id: 'x5', label: 'HtmlUtil.escape を通さず入力文字列を出力する', targetContainerId: 'sec' },
      { id: 'x6', label: 'JSPでボタンを隠し ActionCommand 側の権限検証を省く', targetContainerId: 'sec' },
    ],
    explanation:
      'ループ内DB参照や長大スクリプトレットはロジック肥大化系、不要な丸ごと上書きや巨大Bagは過剰上書き系、エスケープ漏れやUI隠蔽頼みはセキュリティ欠落系です。',
    guideFeedback: {
      pathosOnWrong: '3つの視点でレビューすれば、自分でも見落としが減りそうだね！',
      logosLogic: '性能・責務／影響範囲・差分／安全性の3カテゴリで問題点を言語化できるよ。',
      ethosInsight: '特にセキュリティ欠落系は1件でも本番に出してはならない。必ずリリース前ゲートで止めよう。',
    },
  },
  {
    id: 'q8-i3',
    moduleId: 'm8',
    type: 'inclusion',
    difficulty: 'intermediate',
    layout: 'buckets',
    prompt: 'チームレビューで確認する項目を「JSP 側（表示層）の責務」と「Java 側（Command / DisplayContext / Service）の責務」へ分類してください。',
    containers: [
      { id: 'jsp', label: 'JSP 側の責務', description: '構造・出力・エスケープ', tone: 'ultramarine' },
      { id: 'java', label: 'Java 側の責務', description: '業務・取得・権限検証', tone: 'peridot' },
    ],
    tokens: [
      { id: 'r1', label: 'Clay / AUI タグによるマークアップ描画', targetContainerId: 'jsp' },
      { id: 'r2', label: 'HtmlUtil.escape 等の文脈別出力エスケープ', targetContainerId: 'jsp' },
      { id: 'r3', label: 'liferay-ui:message による国際化ラベル表示', targetContainerId: 'jsp' },
      { id: 'r4', label: 'LocalService を用いた一括データ取得と加工', targetContainerId: 'java' },
      { id: 'r5', label: 'ActionCommand での厳密な権限チェックと更新実行', targetContainerId: 'java' },
      { id: 'r6', label: '複雑な表示条件・メニュー組み立て（DisplayContext）', targetContainerId: 'java' },
    ],
    explanation:
      'JSP はマークアップ・エスケープ・国際化表示に専念し、データ取得・更新・権限検証・複雑な分岐は MVCRenderCommand / MVCActionCommand / DisplayContext / Service といった Java 層へ分離します。',
    guideFeedback: {
      pathosOnWrong: '「JSPは見た目とエスケープだけ」って割り切ると、すごくすっきりするんだね！',
      logosLogic: '責務が分離されていれば、JSP上書きの頻度もサイズも自然と最小化されるよ。',
      ethosInsight: '良いLiferay開発の到達点は「JSPを読めること」と「JSPに余計なことを書かないこと」の両立だ。',
    },
  },
];
