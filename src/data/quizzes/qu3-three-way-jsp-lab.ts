import type { QuizQuestion } from '../../types/content';

export const QU3_QUESTIONS: QuizQuestion[] = [
  {
    id: 'qu3-01',
    moduleId: 'u3',
    type: 'choice',
    difficulty: 'basic',
    prompt: '次の3-Way差分（一覧画面タイトル表示）を2024.Q1.33へ安全にマージした結果として最も適切なものはどれですか？',
    codeContext: `// BASE (.5標準)
<h3><%= title %></h3>

// OURS (.5カスタム: 業務アイコン付きクラスを追加)
<h3 class="corp-title"><%= title %></h3>

// THEIRS (.33標準: HTMLエスケープを徹底)
<h3><%= HtmlUtil.escape(title) %></h3>`,
    options: [
      { id: 'a', label: '<h3><%= title %></h3>（BASEのまま戻す）' },
      { id: 'b', label: '<h3 class="corp-title"><%= title %></h3>（OURSをそのまま採用する）' },
      { id: 'c', label: '<h3 class="corp-title"><%= HtmlUtil.escape(title) %></h3>（OURSのclassとTHEIRSのエスケープを統合する）' },
      { id: 'd', label: '<h3><%= HtmlUtil.escape(title) %></h3>（自社デザイン要件を捨てる）' },
    ],
    correctOptionId: 'c',
    explanation: 'OURSが追加した `class="corp-title"` と、THEIRSが改善した `HtmlUtil.escape(title)` は互いに競合しません。両方を統合することで、独自デザインを保ちつつXSSリスクも防げます。',
    relatedRefIds: ['util-html-util'],
    guideFeedback: {
      pathosOnWrong: '片方だけ丸ごと選ぶと、デザインが崩れるかセキュリティ修正が消えちゃうんですよね…！',
      logosLogic: '属性（class）はOURS、出力処理（HtmlUtil.escape）はTHEIRS。責務が別なので両方取り込めます。',
      ethosInsight: '特に出力まわりの `HtmlUtil.escape` は絶対に落とすな。差分1行の油断がXSSの入口になるぞ。',
    },
  },
  {
    id: 'qu3-02',
    moduleId: 'u3',
    type: 'choice',
    difficulty: 'intermediate',
    prompt: '次の3-Way差分（Clayボタンとメッセージ表示）について、最も安全なマージ判断はどれですか？',
    codeContext: `// BASE (.5標準)
<clay:button displayType="secondary" label="save" />

// OURS (.5カスタム: 文言キーを独自変更)
<clay:button displayType="secondary" label="custom-save-draft" />

// THEIRS (.33標準: displayType調整と翻訳処理の明示)
<clay:button displayType="primary"
  label='<%= LanguageUtil.get(request, "save") %>' />`,
    options: [
      { id: 'a', label: 'THEIRSをベースにしつつ、独自文言要件が必要な場合は LanguageUtil.get(request, "custom-save-draft") として統合し、displayType の意図を画面で確認する' },
      { id: 'b', label: 'OURSをそのまま貼り付け、THEIRS側の変更をすべて無視する' },
      { id: 'c', label: 'liferay-ui:message タグを削除し、日本語文字列をJSPへハードコードする' },
      { id: 'd', label: 'displayType と label 属性を両方削除する' },
    ],
    correctOptionId: 'a',
    explanation: 'THEIRSで追加された明示的な `LanguageUtil.get(...)` 呼び出し（あるいは `<liferay-ui:message>` の方針）と `displayType` の変更を尊重しつつ、自社の文言要件だけを残すのが安全な統合です。UI上の見た目の変化も確認します。',
    relatedRefIds: ['tag-clay-button', 'tag-liferay-ui-message', 'tag-theme-define-objects'],
    guideFeedback: {
      pathosOnWrong: 'Clayタグは属性の書き方が少し変わるだけでも見た目や多言語表示に響くので気を遣いますよね。',
      logosLogic: '新しい記述スタイル（THEIRS）＋自社要件（独自キー）で統合し、displayTypeの差は業務要件と照らし合わせます。',
      ethosInsight: 'タグ属性が競合したらコードだけ見て決めず、ステージング画面とデザイン方針の両方を確認しろよ。',
    },
  },
  {
    id: 'qu3-03',
    moduleId: 'u3',
    type: 'choice',
    difficulty: 'intermediate',
    prompt: '次の3-Way差分（フォーム送信部分）で、OURSをそのまま.33へ持ち込むと発生する重大なリスクはどれですか？',
    codeContext: `// BASE (.5標準)
<aui:form action="<%= submitURL %>" method="post" name="fm">
  <aui:input name="note" type="text" />
</aui:form>

// OURS (.5カスタム: 独自JSを繋ぐために素のformタグへ置換)
<form action="<%= submitURL %>" method="post" id="corpForm">
  <input name="note" type="text" />
</form>

// THEIRS (.33標準)
<aui:form action="<%= submitURL %>" method="post" name="fm">
  <aui:input name="note" type="text" value="<%= HtmlUtil.escapeAttribute(note) %>" />
</aui:form>`,
    options: [
      { id: 'a', label: 'CSRFトークン（p_auth）やPortlet名前空間・バリデーション連携の標準補助が欠落し、さらにvalueの属性エスケープも取りこぼす' },
      { id: 'b', label: 'HTML5で `<form>` タグ自体が完全に廃止されているため必ず404エラーになる' },
      { id: 'c', label: 'LiferayのOSGi Fragmentが自動でアンインストールされる' },
      { id: 'd', label: 'ParamUtil.getString() が数値しか受け取らなくなる' },
    ],
    correctOptionId: 'a',
    explanation: '`<aui:form>` はLiferayのPortlet名前空間付与やCSRFトークン保護と連携する標準タグです。素の `<form>` へ置き換えた古いOURSをそのまま残すと、セキュリティ・送信連携の不備やTHEIRSの属性エスケープ漏れを引き起こします。',
    relatedRefIds: ['tag-aui-form', 'sec-auth-token', 'util-param-util'],
    guideFeedback: {
      pathosOnWrong: '「JSを書きやすいから素の `<form>` にしちゃった！」って古いコード、現場でも本当によく見かけますよね…。',
      logosLogic: 'THEIRSの `<aui:form>` と属性エスケープへ戻し、独自JSはIDやクラス・公式フックで繋ぐのが正攻法です。',
      ethosInsight: '移行時にこういう「隠れ危険コード」を見つけたら、そっと持ち越さず必ず改修計画へ挙げろよ。',
    },
  },
  {
    id: 'qu3-04',
    moduleId: 'u3',
    type: 'choice',
    difficulty: 'advanced',
    prompt: '次の3-Way差分（操作ボタン表示とリダイレクトURL）について、最も正しい処置はどれですか？',
    codeContext: `// BASE (.5標準)
<a href="<%= backURL %>">戻る</a>

// OURS (.5カスタム: ボタン風クラスを追加)
<a class="btn btn-outline-secondary" href="<%= backURL %>">一覧へ戻る</a>

// THEIRS (.33標準: リダイレクト先検証と権限条件を追加)
<%
String safeBackURL = PortalUtil.escapeRedirect(backURL);
%>
<c:if test="<%= Validator.isNotNull(safeBackURL) && canViewList %>">
  <a href="<%= HtmlUtil.escapeAttribute(safeBackURL) %>">戻る</a>
</c:if>`,
    options: [
      { id: 'a', label: 'OURSの `btn` クラスを優先するため、THEIRSの `escapeRedirect` と `canViewList` 判定は外す' },
      { id: 'b', label: 'THEIRSの `escapeRedirect`・`Validator.isNotNull`・`canViewList`・`escapeAttribute` をすべて取り込み、リンクのclassと文言のみOURSを統合する' },
      { id: 'c', label: '権限チェックを省き、全員にリンクを表示してからCSSの display:none で隠す' },
      { id: 'd', label: 'BASE（.5標準）の1行へ完全に巻き戻す' },
    ],
    correctOptionId: 'b',
    explanation: 'THEIRSではオープンリダイレクト対策（`PortalUtil.escapeRedirect`）・空値確認（`Validator.isNotNull`）・権限判定（`canViewList`）・属性エスケープ（`HtmlUtil.escapeAttribute`）という重要な防御が追加されています。これらをすべて保持した上で、`class` と文言だけOURSを反映します。',
    relatedRefIds: ['util-portal-util', 'util-validator', 'sec-permission-checker', 'util-html-util'],
    guideFeedback: {
      pathosOnWrong: '1行だったリンクが6行に増えると「うわ、競合だ！」って焦りますよね。でも落ち着いて役割を分解しましょう！',
      logosLogic: '制御と無害化（4つの防御）＝THEIRSから100%取込、見た目（classとラベル）＝OURSから最小移植です。',
      ethosInsight: 'CSSで隠すのは認可じゃない。THEIRSに追加された判定式の意図を必ずコードレビューで共有しろよ。',
    },
  },
  {
    id: 'qu3-05',
    moduleId: 'u3',
    type: 'ordering',
    difficulty: 'basic',
    prompt: '3-Way差分を1行ずつ確認し、.33標準JSPへマージするときの基本判断順序を並べてください。',
    items: [
      { id: 'm-init', label: '先頭の init.jsp 読み込みや taglib宣言・import・暗黙変数の差分を確認する' },
      { id: 'm-sec', label: 'エスケープ・CSRF・権限チェック・リダイレクト検証など防御ロジックの追加を取込む' },
      { id: 'm-ui', label: '自社の独自HTMLクラス・表示項目・ラベル要件を、競合しない最小差分で移植する' },
      { id: 'm-clean', label: '独自変更箇所の前後に開始・終了コメントを付け、不要なコメントアウト残骸を削る' },
    ],
    correctOrder: ['m-init', 'm-sec', 'm-ui', 'm-clean'],
    explanation: 'まず依存の土台（init.jsp/import）を揃え、次にセキュリティ防御を欠落なく取り込み、その上に最小限のUI差分を載せて最後にマーキングを綺麗に整えます。',
    guideFeedback: {
      pathosOnWrong: '画面の見た目差分が目立つので先に触りたくなりますが、土台と防御が先なんです！',
      logosLogic: '土台（宣言・変数）→防御（セキュリティ）→要件（独自UI）→整理（マーカー）、の順で手戻りを防ぎます。',
      ethosInsight: 'init.jspの差分確認を飛ばすと、コンパイル時に「cannot resolve symbol」で止まるから最初に見ろよ。',
    },
  },
  {
    id: 'qu3-06',
    moduleId: 'u3',
    type: 'ordering',
    difficulty: 'intermediate',
    prompt: 'OURS（独自改修）とTHEIRS（.33標準）が同じJSPブロックを変更して競合（コンフリクト）した場合の解決手順を並べてください。',
    items: [
      { id: 'k-why-o', label: 'git blame や要件書から、OURSがその行を変えた業務上の理由を特定する' },
      { id: 'k-why-t', label: 'Base→Theirsの差分と周辺コードから、公式変更の意図（修正・UI変更・API変更）を読み解く' },
      { id: 'k-syn', label: '公式の意図を壊さずに業務要件を満たせる最小コードへ統合する（不明点は「要調査」へ起票）' },
      { id: 'k-test', label: '単なる目視で終わらせず、該当ブロックを通過する正常系・異常系の画面テストケースを追記する' },
    ],
    correctOrder: ['k-why-o', 'k-why-t', 'k-syn', 'k-test'],
    explanation: '競合は「コードの文字列合わせ」ではなく「双方の変更意図の統合」です。理由が不明な箇所は勝手に推測で消さず、要調査として確認します。',
    guideFeedback: {
      pathosOnWrong: '競合マーカー `<<<<<<` が出ると焦ってエイヤで片方を選んじゃいそうになりますよね…。',
      logosLogic: 'OURSの理由確認→THEIRSの意図把握→両立する最小統合→検証ケース化、の4段で事故を封じます。',
      ethosInsight: '「分からないけど通った」で閉じるのが一番危険だ。迷った競合箇所ほどレビューで堂々と相談しろ。',
    },
  },
  {
    id: 'qu3-07',
    moduleId: 'u3',
    type: 'ordering',
    difficulty: 'advanced',
    prompt: '長年の改修で独自コードが膨らんだカスタムJSPを、次回のパッチ移行に強い構成へ整えながら.33へ移植する手順を並べてください。',
    items: [
      { id: 'r-inv', label: '独自ロジック・見た目調整・未使用コード（古いコメントアウト等）を3種類へ仕分ける' },
      { id: 'r-base', label: '.33標準JSPをクリーンなベースとして再配置し、不要な丸コピー行を排除する' },
      { id: 'r-mark', label: '必要な独自差分のみを `[CUSTOM START/END: チケットID・目的]` の規約で明示しながら移植する' },
      { id: 'r-ext', label: '肥大化したスクリプトレットや再利用可能な部品は別モジュール/DisplayContext候補として記録する' },
    ],
    correctOrder: ['r-inv', 'r-base', 'r-mark', 'r-ext'],
    explanation: '移行のタイミングはコードの負債を棚卸しする好機です。クリーンな.33ベースへの再移植と独自マーキング規約の導入だけで、次回の3-Wayマージ時間が劇的に短くなります。',
    guideFeedback: {
      pathosOnWrong: '前の人のコメントアウトが山ほど残っていると、どこが本番コードか読むだけで疲れちゃいますよね。',
      logosLogic: '仕分け→クリーン再配置→標準マーカー付与→今後の分離候補化、と段階的に改善します。',
      ethosInsight: '未来の自分と後任への最高のプレゼントは、「どこからどこまでが自社差分か一目で分かるJSP」だぞ。',
    },
  },
  {
    id: 'qu3-08',
    moduleId: 'u3',
    type: 'inclusion',
    difficulty: 'basic',
    layout: 'buckets',
    prompt: '3-Way差分ラボにおける各行の状況を、「保持（OURS）」「取込（THEIRS）」「統合（両方）」「要調査（競合）」の4つへ分類してください。',
    containers: [
      { id: 'j-keep', label: '保持（OURS優先）', description: 'THEIRS無変更の自社要件', tone: 'ultramarine' },
      { id: 'j-take', label: '取込（THEIRS採用）', description: 'OURS無変更の公式修正', tone: 'peridot' },
      { id: 'j-merge', label: '統合（両方反映）', description: '競合せずに両立可能', tone: 'neutral' },
      { id: 'j-check', label: '要調査（競合確認）', description: '意図が衝突し確認必須', tone: 'pink' },
    ],
    tokens: [
      { id: 't1', label: 'THEIRSは未変更で、OURSが業務要件の案内文を追加した行', targetContainerId: 'j-keep' },
      { id: 't2', label: 'OURSは未変更で、THEIRSがHtmlUtil.escape()を追加した行', targetContainerId: 'j-take' },
      { id: 't3', label: 'OURSがclass追加、THEIRSがエスケープ追加した同一タグ行', targetContainerId: 'j-merge' },
      { id: 't4', label: 'OURSが利用していた標準タグ変数がTHEIRSで削除・別名化されている箇所', targetContainerId: 'j-check' },
    ],
    explanation: '片側だけの変更はそれぞれ「保持」「取込」、非競合の両側変更は「統合」、構造・変数の衝突や意図不明は「要調査」へ仕分けると効率よく高精度にマージできます。',
    guideFeedback: {
      pathosOnWrong: '全部を「要調査」にしたくなっちゃいますが、4つの引き出しに分けるだけでグッと楽になります！',
      logosLogic: '機械的に決まる3種（保持・取込・統合）を素早く片付け、人間の脳を「要調査」に集中させます。',
      ethosInsight: 'レビューでは特に「要調査」と判断した行の結論と根拠を重点的に読み合わせろよ。',
    },
  },
  {
    id: 'qu3-09',
    moduleId: 'u3',
    type: 'inclusion',
    difficulty: 'intermediate',
    layout: 'buckets',
    prompt: '次のJSP差分要素を、「セキュリティ・防御の追従必須」と「UI・文言の独自差分（最小移植）」に分類してください。',
    containers: [
      { id: 'cat-sec', label: '防御・追従必須', description: '絶対に巻き戻さない', tone: 'pink' },
      { id: 'cat-ui', label: 'UI・独自要件', description: '最新構造の上に最小反映', tone: 'ultramarine' },
    ],
    tokens: [
      { id: 't1', label: 'HtmlUtil.escape() / escapeAttribute() の追加', targetContainerId: 'cat-sec' },
      { id: 't2', label: 'permissionChecker.hasPermission() による表示制御条件の強化', targetContainerId: 'cat-sec' },
      { id: 't3', label: '独自スタイル用のCSSクラス付与や画面補助ラベルの追加', targetContainerId: 'cat-ui' },
      { id: 't4', label: 'PortalUtil.escapeRedirect() による遷移先URLの検証', targetContainerId: 'cat-sec' },
    ],
    explanation: 'エスケープ・権限判定・リダイレクト検証などの防御変更は最優先で追従させます。CSSクラスや補助ラベルなどの独自要件はその上に最小限で乗せます。',
    relatedRefIds: ['util-html-util', 'sec-permission-checker', 'util-portal-util'],
    guideFeedback: {
      pathosOnWrong: '見た目に現れない防御コードほど見落としやすいんですよね。だからこそ別枠で意識します！',
      logosLogic: '防御は「欠落＝脆弱性」になるため100%追従、UI差分は業務要件に沿って最小移植します。',
      ethosInsight: '差分の見た目が地味な1行ほど重要な修正だったりする。セキュリティ系のAPI名は目で光らせて探せ。',
    },
  },
  {
    id: 'qu3-10',
    moduleId: 'u3',
    type: 'inclusion',
    difficulty: 'advanced',
    layout: 'buckets',
    prompt: 'カスタムJSPの編集・管理方針について、「次回のパッチ移行を楽にする良い規約」と「3-Wayマージを破綻させる悪習」へ分類してください。',
    containers: [
      { id: 'bp-good', label: '良い規約（推奨）', description: '差分追跡しやすい', tone: 'peridot' },
      { id: 'bp-bad', label: '悪習（回避）', description: 'マージ負荷が爆発する', tone: 'pink' },
    ],
    tokens: [
      { id: 't1', label: '変更箇所の前後だけへ元版数・チケットID付きの開始/終了コメントを入れる', targetContainerId: 'bp-good' },
      { id: 't2', label: 'ファイル全体へ自動フォーマッターを掛けて全行のインデントや改行を変更する', targetContainerId: 'bp-bad' },
      { id: 't3', label: '不要になった旧コードを巨大なコメントアウト塊として残し続ける', targetContainerId: 'bp-bad' },
      { id: 't4', label: '変更のない行は標準JSPのインデント・改行・空行を1文字も崩さない', targetContainerId: 'bp-good' },
    ],
    explanation: '最小差分＋明示コメントを守れば次回の3-Wayマージは数分で完了します。全行フォーマットやコメントアウト放置は、本質的な差分をノイズに埋もれさせます。',
    guideFeedback: {
      pathosOnWrong: 'エディタの自動整形、つい気持ちよくて保存時に掛けちゃいますよね…！でもFragment JSPではグッと我慢です。',
      logosLogic: '差分ツールは空白・改行の変化もすべて変更行として検出します。未変更行は触らないのが鉄則です。',
      ethosInsight: 'PRレビューで「全行差分が出ているFragment」を見つけたら、迷わず差し戻して最小差分に直してもらえ。',
    },
  },
];
