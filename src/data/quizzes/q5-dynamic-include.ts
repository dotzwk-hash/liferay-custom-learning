import { QuizQuestion } from '../../types/content';

export const Q5_QUESTIONS: QuizQuestion[] = [
  // Choice (5)
  {
    id: 'q5-c1',
    moduleId: 'm5',
    type: 'choice',
    difficulty: 'basic',
    prompt:
      '既存JSPを上書き複製せずに HTML やスクリプトを差し込むために、ホストJSP側へ配置されているタグはどれですか？',
    options: [
      { id: 'a', label: '<liferay-util:dynamic-include key="..." />' },
      { id: 'b', label: '<liferay-util:include page="..." />' },
      { id: 'c', label: '<liferay-theme:defineObjects />' },
      { id: 'd', label: '<portlet:defineObjects />' },
    ],
    correctOptionId: 'a',
    explanation:
      '<liferay-util:dynamic-include> はOSGiの DynamicInclude サービスが接続する差し込みスロットを定義します。<liferay-util:include> は指定したサブJSPを描画するタグであり、外部OSGi拡張の複数差し込み用途とは役割が異なります。',
    relatedRefIds: ['tag-liferay-util-dynamic-include', 'tag-liferay-util-include'],
    guideFeedback: {
      pathosOnWrong: '名前が似てるから迷うよね！「dynamic-include」のほうが外部拡張を受け入れる差し込み口だよ。',
      logosLogic: 'key 属性を契約にして OSGi サービスを検索・呼び出すのが dynamic-include の特徴だね。',
      ethosInsight: 'カスタム依頼を受けたら、まず対象JSPにこのタグがあるか検索するのが鉄則だ。',
    },
  },
  {
    id: 'q5-c2',
    moduleId: 'm5',
    type: 'choice',
    difficulty: 'basic',
    prompt:
      '同じ key に対して2つの DynamicInclude コンポーネントが登録されています。どちらが先に実行・出力されますか？',
    codeContext: `// Component A: property = "service.ranking:Integer=50"
// Component B: property = "service.ranking:Integer=200"`,
    options: [
      { id: 'a', label: 'Component A（数値が小さい方）が先に出力される' },
      { id: 'b', label: 'Component B（数値が大きい方）が先に出力される' },
      { id: 'c', label: '競合エラーが発生し、どちらも出力されない' },
      { id: 'd', label: '常にアルファベット順で A が先に出力される' },
    ],
    correctOptionId: 'b',
    explanation:
      'OSGi の service.ranking は数値が大きいサービスほど優先度が高く扱われるため、200 の Component B が先、50 の Component A が後に実行されます。また、競合せずに両方が順番に出力されます。',
    guideFeedback: {
      pathosOnWrong: '1位・2位の感覚だと小さい方が先に思えるよね。OSGi は「スコアが高い方が先」と覚えよう！',
      logosLogic: '未指定時は既定値 0。標準より後ろへ回したい場合は -100 のような負の値も使えるよ。',
      ethosInsight: '複数チームで同じスロットを使うときは、100刻みでランキング規約を決めておくと運用が安定する。',
    },
  },
  {
    id: 'q5-c3',
    moduleId: 'm5',
    type: 'choice',
    difficulty: 'intermediate',
    prompt:
      'DynamicInclude で @Component に service.ranking を指定する際、正しくランキング比較へ反映される記述はどれですか？',
    options: [
      { id: 'a', label: 'property = "service.ranking=100"' },
      { id: 'b', label: 'property = "service.ranking:Integer=100"' },
      { id: 'c', label: 'property = "ranking.order=100"' },
      { id: 'd', label: 'property = "service.priority:String=100"' },
    ],
    correctOptionId: 'b',
    explanation:
      'OSGi Declarative Services の property は型指定を省略すると String 扱いになります。service.ranking は Integer 型として比較されるため、"service.ranking:Integer=100" と明示するのが正確です。',
    guideFeedback: {
      pathosOnWrong: '「:Integer」を書き忘れてもコンパイルが通るから、ハマりやすいポイントなんだよね。',
      logosLogic: '型が String のままだとランキング属性として認識されず、既定値 0 扱いになるよ。',
      ethosInsight: '実行順が変わらないときは、まずアノテーションの型指定漏れを真っ先に疑おう。',
    },
  },
  {
    id: 'q5-c4',
    moduleId: 'm5',
    type: 'choice',
    difficulty: 'intermediate',
    prompt:
      'DynamicInclude の出力内容が大きくなり、Clay タグや多言語タグを使いたくなりました。最も適切な実装方針はどれですか？',
    options: [
      { id: 'a', label: 'BaseDynamicInclude の PrintWriter に HTML と JS を500行連結して書く' },
      { id: 'b', label: 'BaseJSPDynamicInclude などで JSP ファイルへ委譲し、ServletContext 経由で描画する' },
      { id: 'c', label: 'タグを使わずに生 SQL を出力ストリームへ書き込む' },
      { id: 'd', label: 'ホストJSPをすべて CustomJspBag へ移す' },
    ],
    correctOptionId: 'b',
    explanation:
      '数行のメタタグや短いHTMLなら BaseDynamicInclude + PrintWriter でも問題ありませんが、Taglib を活用した本格的なUI部品は BaseJSPDynamicInclude 等で JSP ファイルへ分離すると可読性・保守性・エスケープ安全性が高まります。',
    relatedRefIds: ['tag-clay-button', 'tag-liferay-ui-message'],
    guideFeedback: {
      pathosOnWrong: 'Java の文字列に HTML タグをいっぱい書くと、クォートのエスケープだけで疲れちゃうよね。',
      logosLogic: 'JSP へ委譲すれば Taglib（Clay / liferay-ui）をそのまま使え、構造も見通しよく保てるよ。',
      ethosInsight: 'PrintWriter に動的文字列を流す実装は XSS を生みやすい。UIが大きくなる前に JSP へ切り出そう。',
    },
  },
  {
    id: 'q5-c5',
    moduleId: 'm5',
    type: 'choice',
    difficulty: 'advanced',
    prompt:
      'DynamicInclude による拡張が「不得意（またはアンチパターンになりやすい）」ケースはどれですか？',
    options: [
      { id: 'a', label: '共通ヘッダー末尾にアクセス解析用スクリプトを1つ追加する' },
      { id: 'b', label: '既存フォーム末尾に注意書きバナーを追加する' },
      { id: 'c', label: 'スロット外の既存テーブル列を削除するため、JSでDOMクラス名に依存して無理に消去する' },
      { id: 'd', label: '複数チームが独立したバンドルから同一スロットへ補助情報を差し込む' },
    ],
    correctOptionId: 'c',
    explanation:
      'DynamicInclude は「追加」に特化した仕組みです。スロット外にある既存マークアップを削除する目的で、内部CSSクラス名に依存したDOM操作JSを流し込むと、Liferay のUI更新時にコンパイルエラーなく静かに壊れます。',
    relatedRefIds: ['tag-liferay-util-dynamic-include'],
    guideFeedback: {
      pathosOnWrong: '「JSP上書きを避けるためにJSで消す」って一見かしこく見えるから、つい選びたくなるよね。',
      logosLogic: 'DOM 構造への強い結合は「隠れた上書き」と同じ。壊れたときに検知しにくいのが難点だよ。',
      ethosInsight: '既存要素の削除・組替が本質の要件なら、潔く局所 Fragment を検討して差分管理する方が健全だ。',
    },
  },

  // Ordering (3)
  {
    id: 'q5-o1',
    moduleId: 'm5',
    type: 'ordering',
    difficulty: 'basic',
    prompt: 'DynamicInclude スロットが描画されるまでの処理フローを、正しい順番に並べてください。',
    items: [
      { id: 's2', label: 'OSGi レジストリから対象 key に一致する DynamicInclude サービスを収集する' },
      { id: 's4', label: '合成された HTML レスポンスがブラウザへ返却される' },
      { id: 's1', label: 'ホストJSPが <liferay-util:dynamic-include key="..." /> を評価する' },
      { id: 's3', label: 'service.ranking の降順で各サービスの include() メソッドを実行する' },
    ],
    correctOrder: ['s1', 's2', 's3', 's4'],
    explanation:
      'ホストJSP上のタグ評価が起点となり、レジストリから該当 key のサービスを集め、service.ranking の高い順に出力を書き込み、最終HTMLがブラウザへ返されます。',
    relatedRefIds: ['tag-liferay-util-dynamic-include'],
    guideFeedback: {
      pathosOnWrong: 'タグが呼ばれた瞬間にサービスを探しに行く流れを、1本のラインでイメージしてみよう！',
      logosLogic: '起点（JSPタグ）→ 検索（レジストリ）→ 実行（ranking順）→ 応答（HTML合成）の順だよ。',
      ethosInsight: 'この流れを押さえておけば「なぜ出ないか」もタグ・登録・rankingのどこで止まったかすぐ追える。',
    },
  },
  {
    id: 'q5-o2',
    moduleId: 'm5',
    type: 'ordering',
    difficulty: 'intermediate',
    prompt: '同一スロットに登録された4つの拡張を、実行・出力される早い順に並べてください。',
    items: [
      { id: 'r-minus', label: '計測用スクリプト（service.ranking:Integer=-50）' },
      { id: 'r-zero', label: '標準拡張（service.ranking 未指定）' },
      { id: 'r-100', label: '業務お知らせバナー（service.ranking:Integer=100）' },
      { id: 'r-300', label: '最優先JS初期化（service.ranking:Integer=300）' },
    ],
    correctOrder: ['r-300', 'r-100', 'r-zero', 'r-minus'],
    explanation:
      'service.ranking は大きい整数から順に実行され、未指定の既定値は 0 です。よって 300 → 100 → 0（未指定） → -50 の順番になります。',
    guideFeedback: {
      pathosOnWrong: '未指定が「0」扱いになるのを忘れると、マイナス値との順番で引っかかりやすいね。',
      logosLogic: '降順（300 > 100 > 0 > -50）で並べれば迷わないよ。',
      ethosInsight: '負のランキングをうまく使えば、標準コンポーネントより後ろへ確実に足したい要件も綺麗に解決できる。',
    },
  },
  {
    id: 'q5-o3',
    moduleId: 'm5',
    type: 'ordering',
    difficulty: 'advanced',
    prompt: '新しい画面追加要件に対し、DynamicInclude を設計・導入して公開するまでの推奨手順を並べてください。',
    items: [
      { id: 'p3', label: 'DynamicInclude 実装と key・service.ranking 登録を行う' },
      { id: 'p1', label: '対象JSPを開き、利用可能な dynamic-include スロットの key を確認する' },
      { id: 'p4', label: 'Gogo Shell で Active を確認し、実画面の出力順・エスケープ・性能を検証する' },
      { id: 'p2', label: '「追加」要件だけで完結するか（既存要素削除が不要か）を判断する' },
    ],
    correctOrder: ['p1', 'p2', 'p3', 'p4'],
    explanation:
      'まずスロット key の有無を調べ、追加要件のみで満たせるか見極めます。その後で実装・ランキング設定を行い、最後にバンドル稼働状態と実画面の出力順・安全性を確認します。',
    guideFeedback: {
      pathosOnWrong: '先にコードを書きたくなるけど、スロット確認と要件判定を最初に置くのが近道だよ！',
      logosLogic: '調査（key確認）→ 判断（適合性）→ 実装 → 検証（Active＆出力）の4ステップだね。',
      ethosInsight: '「既存JSPで dynamic-include が無かったら初めて Fragment を検討する」という順番を守ろう。',
    },
  },

  // Inclusion (3)
  {
    id: 'q5-i1',
    moduleId: 'm5',
    type: 'inclusion',
    difficulty: 'basic',
    layout: 'buckets',
    prompt: '各特徴が「DynamicInclude」と「OSGi Fragment Module」のどちらに当てはまるか分類してください。',
    containers: [
      { id: 'di', label: 'DynamicInclude', description: 'スロット差し込み・非破壊拡張', tone: 'peridot' },
      { id: 'frag', label: 'Fragment Module', description: '対象JSP丸ごと上書き置換', tone: 'ultramarine' },
    ],
    tokens: [
      { id: 't1', label: '元JSPファイルを複製しない', targetContainerId: 'di' },
      { id: 't2', label: 'service.ranking で複数拡張の順序を制御する', targetContainerId: 'di' },
      { id: 't3', label: '既存タグの削除やレイアウト全面組替ができる', targetContainerId: 'frag' },
      { id: 't4', label: 'Fragment-Host で対象バンドルとバージョンを指定する', targetContainerId: 'frag' },
      { id: 't5', label: '同じスロットへ複数モジュールが共存して出力できる', targetContainerId: 'di' },
      { id: 't6', label: 'アップグレード時に元JSPとのdiff再マージが必要になりやすい', targetContainerId: 'frag' },
    ],
    explanation:
      'DynamicInclude は非破壊で複数モジュールが共存でき、service.ranking で順序制御します。一方 Fragment は既存JSPの全面置換が可能ですが、Host 指定と差分再マージ負担を伴います。',
    guideFeedback: {
      pathosOnWrong: '「複数共存できるか」と「元ファイルをコピーするか」の2軸で見比べると整理しやすいよ！',
      logosLogic: 'スロット追加なら DynamicInclude、ファイル置換なら Fragment と明確に分けられるね。',
      ethosInsight: 'アップグレードのたびに感謝される設計は、だいたい左の箱（DynamicInclude）に収まっている。',
    },
  },
  {
    id: 'q5-i2',
    moduleId: 'm5',
    type: 'inclusion',
    difficulty: 'intermediate',
    layout: 'layers',
    prompt: 'DynamicInclude 実装クラスと関連要素を、責務レイヤーごとに分類してください。',
    containers: [
      { id: 'contract', label: '契約・OSGi登録層', description: 'レジストリとインタフェース', tone: 'ultramarine' },
      { id: 'java-out', label: 'Java 直接出力層', description: '軽量HTML/JS向け', tone: 'peridot' },
      { id: 'jsp-out', label: 'JSP 委譲描画層', description: 'Taglib・大きめUI向け', tone: 'pink' },
    ],
    tokens: [
      { id: 'a1', label: 'DynamicInclude インタフェース', targetContainerId: 'contract' },
      { id: 'a2', label: 'register(DynamicIncludeRegistry)', targetContainerId: 'contract' },
      { id: 'a3', label: 'BaseDynamicInclude + PrintWriter', targetContainerId: 'java-out' },
      { id: 'a4', label: 'response.getWriter().println(...)', targetContainerId: 'java-out' },
      { id: 'a5', label: 'BaseJSPDynamicInclude', targetContainerId: 'jsp-out' },
      { id: 'a6', label: 'getJspPath() と ServletContext 参照', targetContainerId: 'jsp-out' },
    ],
    explanation:
      '登録の契約を担うのが DynamicInclude / register()、軽量な直接書き出しが BaseDynamicInclude + PrintWriter、Taglibを使う画面出力を分離するのが BaseJSPDynamicInclude と ServletContext の組み合わせです。',
    guideFeedback: {
      pathosOnWrong: 'クラス名に「JSP」が入っているかどうかだけでも、結構ヒントになるよ！',
      logosLogic: '契約（register）と出力方式（Writer か JSP委譲か）を分けるとコードの構造が読みやすいね。',
      ethosInsight: '数行のタグなら Java 直接、フォームや一覧の断片なら JSP 委譲という線引きが現場で機能する。',
    },
  },
  {
    id: 'q5-i3',
    moduleId: 'm5',
    type: 'inclusion',
    difficulty: 'intermediate',
    layout: 'buckets',
    prompt: '各カスタマイズ要件を「DynamicInclude が適している」「別手法（Fragment等）が必要」へ振り分けてください。',
    containers: [
      { id: 'fit', label: 'DynamicInclude が適している', description: '非破壊・スロット追加', tone: 'peridot' },
      { id: 'other', label: '別手法が必要', description: '置換・削除・コア改修', tone: 'pink' },
    ],
    tokens: [
      { id: 'u1', label: 'ページ共通の <head> スロットにメタタグを追加する', targetContainerId: 'fit' },
      { id: 'u2', label: '一覧画面の下部スロットに操作ガイドバナーを出す', targetContainerId: 'fit' },
      { id: 'u3', label: '既存JSPの必須タグ構造を別レイアウトへ全面変更する', targetContainerId: 'other' },
      { id: 'u4', label: 'スロットが存在しない位置の既存ボタンをHTMLから除去する', targetContainerId: 'other' },
      { id: 'u5', label: '管理画面フッタースロットにバージョン確認メモを差し込む', targetContainerId: 'fit' },
      { id: 'u6', label: '既存JSP内の検索コンテナの列定義そのものを並べ替える', targetContainerId: 'other' },
    ],
    explanation:
      'スロットへの「追加」要件は DynamicInclude が得意です。既存構造の削除・列並べ替え・全面レイアウト変更など、元JSPのマークアップ自体を変える必要がある場合は別手法（Fragment 等）が必要です。',
    guideFeedback: {
      pathosOnWrong: '「追加するだけ」か「今あるものを変える・消す」かに注目して分けてみよう！',
      logosLogic: 'DynamicInclude はあくまでストリームへの追記。既存タグの書き換え権限は持たないよ。',
      ethosInsight: '要件定義の段階で「追加で済む形」に業務側とすり合わせできれば、将来の保守費を劇的に抑えられる。',
    },
  },
];
