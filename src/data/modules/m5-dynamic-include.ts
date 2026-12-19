import { SlideItem } from '../../types/content';

export const M5_SLIDES: SlideItem[] = [
  {
    id: 'm5-s1',
    moduleId: 'm5',
    title: 'liferay-util:dynamic-include が開ける「差し込みスロット」',
    subtitle: '既存JSPを丸ごと上書きせずに、ピンポイントでHTMLやJSを挿入する',
    keyTakeaway:
      'まずは対象JSPに dynamic-include の key があるか確認。スロットがあれば非破壊で安全に拡張できます。',
    diagramType: 'pipeline',
    diagramTitle: 'DynamicInclude スロットの描画フロー',
    diagramCaption: 'ホストJSP側が宣言した key に対し、OSGiコンテナが登録済みの拡張を順番に差し込みます。',
    diagramItems: [
      {
        id: 'm5-s1-host',
        label: '1. ホストJSP',
        sublabel: '<liferay-util:dynamic-include>',
        badge: 'Slot',
        tone: 'ultramarine',
        detail: '既存JSP内の特定位置に key 属性付きのタグが埋め込まれています。前後の#pre / #postで位置が示される慣例が多く見られます。',
        example: 'key="com.example.web#/view.jsp#post"',
      },
      {
        id: 'm5-s1-registry',
        label: '2. OSGi レジストリ検索',
        sublabel: 'DynamicIncludeRegistry',
        badge: 'Lookup',
        tone: 'neutral',
        detail: '指定された key を登録（register）している DynamicInclude コンポーネントをすべて収集します。',
      },
      {
        id: 'm5-s1-ext',
        label: '3. 独自モジュール出力',
        sublabel: 'include(req, res, key)',
        badge: 'Inject',
        tone: 'peridot',
        detail: '一致した各コンポーネントの include() メソッドが呼ばれ、レスポンスストリームへHTML断片やスクリプトが直接書き出されます。',
      },
      {
        id: 'm5-s1-dom',
        label: '4. 合成済みHTML応答',
        sublabel: 'ブラウザへ配信',
        badge: 'Output',
        tone: 'pink',
        detail: '元のJSPの出力を一切複製・変更していないため、アップグレードで元JSPが更新されても自動追従できます。',
      },
    ],
    bulletPoints: [
      'key 文字列がホストJSPと拡張モジュールを結ぶ「契約」になる',
      'HTML全体・headタグ・一覧下部・スクリプト末尾など用途別に配置されている',
      'スロットが存在しない場所には原則として差し込めない点が制約',
    ],
    codeSnippet: {
      label: 'ホストJSP側のスロット例（概念コード）',
      language: 'jsp',
      code: `<%-- 既存モジュールの JSP 内 --%>
<div class="item-summary">
    <liferay-ui:message key="overview" />
</div>

<liferay-util:dynamic-include
    key="com.example.portal.web#/items/view.jsp#post" />`,
    },
    dialogues: [
      {
        role: 'pathos',
        line: 'JSPをコピーしなくていいの？それなら元ファイルの修正を見逃す恐怖から解放されそう！',
      },
      {
        role: 'logos',
        line: 'そう。dynamic-include タグは「差し込み口」だよ。対応する key に OSGi サービスを繋ぐだけで出力が足せる。',
      },
      {
        role: 'ethos',
        line: 'カスタム依頼を受けたら、Fragment を書く前にまず対象JSPで「dynamic-include」を検索する癖をつけよう。',
      },
    ],
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'm5-s2',
    moduleId: 'm5',
    title: 'Fragment上書き vs DynamicInclude 比較マトリクス',
    subtitle: '「既存構造の書き換え」か「特定位置への追加」かで手法を選ぶ',
    keyTakeaway:
      '追加で済むなら DynamicInclude、既存マークアップの置換や削除が必須な場合のみ Fragment を検討します。',
    diagramType: 'matrix',
    diagramTitle: '2つの拡張手法の特性比較',
    diagramCaption: '保守性と自由度のトレードオフを4つの観点で整理しましょう。',
    diagramItems: [
      {
        id: 'm5-s2-di-safe',
        label: 'DynamicInclude：保守性・追従性',
        sublabel: '非常に高い（推奨）',
        group: 'DynamicInclude',
        badge: '非破壊',
        tone: 'peridot',
        detail: '元JSPを複製しないため、パッチ適用やメジャーアップグレード時の差分マージ作業がほぼ発生しません。',
      },
      {
        id: 'm5-s2-di-scope',
        label: 'DynamicInclude：変更の自由度',
        sublabel: 'スロット位置に限定',
        group: 'DynamicInclude',
        badge: '追加特化',
        tone: 'ultramarine',
        detail: '新しいUI・スクリプト・メタ情報の追加は得意ですが、既存タグの削除や属性書き換えはできません。',
      },
      {
        id: 'm5-s2-frag-safe',
        label: 'Fragment：保守性・追従性',
        sublabel: '中〜低（差分監視必須）',
        group: 'Fragment Module',
        badge: '上書き',
        tone: 'pink',
        detail: '対象JSPを丸ごと差し替えるため、元のJSPがセキュリティ修正やUI変更を受けると再マージが必要です。',
      },
      {
        id: 'm5-s2-frag-scope',
        label: 'Fragment：変更の自由度',
        sublabel: 'JSP全体で高い',
        group: 'Fragment Module',
        badge: '置換可能',
        tone: 'neutral',
        detail: 'レイアウトの全面変更や既存項目の非表示化が可能ですが、複数Fragmentの同一ファイル競合に注意が必要です。',
      },
    ],
    bulletPoints: [
      '「足す」要件は DynamicInclude、「削る・組み替える」要件は Fragment が基本',
      '同じスロットへ複数モジュールから同時に拡張しても衝突しにくいのが DynamicInclude の強み',
      'UIの見た目微調整だけなら CSS や Client Extension も候補に含める',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'なるほど、自由度が高いからといって何でも Fragment にすると後で自分が苦しむんだね。',
      },
      {
        role: 'logos',
        line: 'その通り。比較軸で見ると、DynamicInclude は「複数拡張の共存」と「アップグレード耐性」が圧倒的に優秀だよ。',
      },
      {
        role: 'ethos',
        line: '私はレビュー時、Fragment が提出されたら必ず「なぜ DynamicInclude では満たせないか」を1行コメントで残してもらう。',
      },
    ],
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'm5-s3',
    moduleId: 'm5',
    title: 'service.ranking による実行順序パイプライン',
    subtitle: '同じ key に複数の拡張が登録されたとき、どちらが先に出るか',
    keyTakeaway:
      '同一 key に対する複数の DynamicInclude は、OSGi の service.ranking 値が高い順に実行・出力されます。',
    diagramType: 'pipeline',
    diagramTitle: '同一スロットへの複数拡張・実行順序',
    diagramCaption: '未指定時の既定値は 0 です。優先して先に出したいものほど大きな整数を指定します。',
    diagramItems: [
      {
        id: 'm5-s3-r200',
        label: 'ranking: 200',
        sublabel: '最優先スクリプト / 共通変数',
        badge: '1番目',
        tone: 'pink',
        detail: '数値が最も大きいサービスが最初に呼び出されます。後続の拡張が前提とするJS初期化などを配置するケースがあります。',
        example: '"service.ranking:Integer=200"',
      },
      {
        id: 'm5-s3-r100',
        label: 'ranking: 100',
        sublabel: '業務拡張A（お知らせバナー）',
        badge: '2番目',
        tone: 'ultramarine',
        detail: '次に ranking 100 のコンポーネントが出力されます。チーム間やプラグイン間の並び順を明示的に制御できます。',
        example: '"service.ranking:Integer=100"',
      },
      {
        id: 'm5-s3-r0',
        label: 'ranking: 0（既定）',
        sublabel: '標準または未指定の拡張',
        badge: '3番目',
        tone: 'neutral',
        detail: 'property に service.ranking を書かない場合は 0 扱いになります。同率のときは service.id 順などに依存するため明示が安全です。',
      },
      {
        id: 'm5-s3-rminus',
        label: 'ranking: -100',
        sublabel: '末尾に置きたい計測・補足出力',
        badge: '4番目',
        tone: 'peridot',
        detail: '負の値を使えば標準拡張（0）より確実に後ろへ回せます。DOM読み込み後の補助スクリプトなどに有効です。',
        example: '"service.ranking:Integer=-100"',
      },
    ],
    bulletPoints: [
      '型指定付きの property="service.ranking:Integer=100" と書くのが確実',
      'String として渡してしまうと OSGi のランキング比較に効かないため注意',
      '同じスロットを複数チームで共有する場合、数値帯（100刻み等）の規約を決めておく',
    ],
    codeSnippet: {
      label: 'service.ranking 指定付きコンポーネント例',
      language: 'java',
      code: `@Component(
    property = "service.ranking:Integer=100",
    service = DynamicInclude.class
)
public class BannerDynamicInclude extends BaseDynamicInclude {
    // register() と include() を実装
}`,
    },
    dialogues: [
      {
        role: 'pathos',
        line: '同じ key が2つあったらエラーで片方が消えるわけじゃなくて、両方とも順番に出るんだ！',
      },
      {
        role: 'logos',
        line: 'そう、ここが Fragment 上書きとの決定的な違い。ranking は「大きい順」で実行される点と Integer 型指定を押さえよう。',
      },
      {
        role: 'ethos',
        line: '負の ranking を知っているエンジニアは意外と少ない。標準出力の後ろへ確実に足したいときに重宝するテクニックだ。',
      },
    ],
    versionNote: 'Liferay 7.4 想定（OSGi DS 仕様準拠）',
  },
  {
    id: 'm5-s4',
    moduleId: 'm5',
    title: 'DynamicInclude / BaseDynamicInclude の内部構造',
    subtitle: 'Java で直接書く方法と、JSP 断片へ委譲する方法の2パターン',
    keyTakeaway:
      '小さなHTML断片は PrintWriter 出力でも書けますが、構造が大きい場合は BaseJSPDynamicInclude 等でJSPに分離すると可読性が保てます。',
    diagramType: 'layers',
    diagramTitle: 'DynamicInclude 実装クラスと責務レイヤー',
    diagramCaption: 'Liferay 7.4 では用途に応じて基底クラスを使い分けられます。',
    diagramItems: [
      {
        id: 'm5-s4-if',
        label: 'インタフェース層：DynamicInclude',
        sublabel: 'com.liferay.portal.kernel.servlet.taglib.DynamicInclude',
        badge: 'Contract',
        tone: 'ultramarine',
        level: 0,
        detail: 'register(DynamicIncludeRegistry) と include(HttpServletRequest, HttpServletResponse, String key) の2メソッドを定義する契約です。',
      },
      {
        id: 'm5-s4-base',
        label: '基底クラス層：BaseDynamicInclude',
        sublabel: '汎用・軽量HTML/JS出力',
        badge: 'Base',
        tone: 'peridot',
        level: 1,
        detail: 'DynamicInclude を継承した抽象クラス。数行の <script> や <meta>、短いバナーHTMLを response.getWriter() へ書き出すのに向いています。',
      },
      {
        id: 'm5-s4-jsp',
        label: 'JSP委譲層：BaseJSPDynamicInclude',
        sublabel: 'RequestDispatcher で JSP を描画',
        badge: 'JSP分離',
        tone: 'pink',
        level: 2,
        detail: 'getJspPath() と ServletContext（osgi.web.symbolicname 参照）を返すことで、Taglib や Clay を使ったJSPファイルを描画できます。',
      },
      {
        id: 'm5-s4-reg',
        label: '登録メソッド：register()',
        sublabel: 'dynamicIncludeRegistry.register(key)',
        badge: 'Binding',
        tone: 'neutral',
        level: 3,
        detail: '1つのコンポーネントから複数の key をまとめて登録することも可能です。条件分岐には include() の第3引数 key を使います。',
      },
    ],
    bulletPoints: [
      'PrintWriter に長大な HTML 文字列を連結すると保守性が落ちるため、UIが大きいなら JSP に逃がす',
      'JSP 委譲時は @Reference(target="(osgi.web.symbolicname=...)") で自バンドルの ServletContext を注入する',
      'include() 内で例外を握りつぶさず、かつ画面全体を巻き込まない安全設計を心がける',
    ],
    codeSnippet: {
      label: 'BaseDynamicInclude 最小実装例（オリジナル概念コード）',
      language: 'java',
      code: `@Component(service = DynamicInclude.class)
public class NoticeDynamicInclude extends BaseDynamicInclude {
    @Override
    public void include(
        HttpServletRequest req, HttpServletResponse res, String key)
        throws IOException {
        PrintWriter writer = res.getWriter();
        writer.println("<div class='alert alert-info'>お知らせ</div>");
    }

    @Override
    public void register(DynamicIncludeRegistry registry) {
        registry.register("com.example.web#/view.jsp#post");
    }
}`,
    },
    dialogues: [
      {
        role: 'pathos',
        line: 'Java の中に HTML タグを直接文字列で書くのって、長くなるとちょっと読みにくくなりそう…。',
      },
      {
        role: 'logos',
        line: 'まさにそのために BaseJSPDynamicInclude があるんだ。Taglib を使いたいときや画面部品が大きいときは JSP に分けよう。',
      },
      {
        role: 'ethos',
        line: '外部入力を PrintWriter に流すときは、JSP 以上の警戒心で HtmlUtil.escape を使うこと。XSS の温床になりやすいぞ。',
      },
    ],
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'm5-s5',
    moduleId: 'm5',
    title: 'DynamicInclude の限界と実務トレードオフ',
    subtitle: '万能ではないからこそ、できないことと注意点を正確に知る',
    keyTakeaway:
      '既存要素の削除・並び替え・非同期化の全面改修は対象外。無理に JS で DOM を書き換える前に保守コストを比較しましょう。',
    diagramType: 'comparison',
    diagramTitle: 'DynamicInclude が得意なこと・苦手なこと',
    diagramCaption: '「適材適所」を見極め、変則的なハックを避けるのが設計の要です。',
    diagramItems: [
      {
        id: 'm5-s5-good1',
        label: '得意：追加UI・計測・メタ出力',
        sublabel: '非破壊で安全に挿入',
        group: '得意（推奨）',
        badge: 'Good',
        tone: 'peridot',
        detail: '共通スクリプト、アクセス解析タグ、注意喚起バナー、フォーム末尾の補助案内などの追加に最適です。',
      },
      {
        id: 'm5-s5-good2',
        label: '得意：複数機能の独立リリース',
        sublabel: 'バンドル単位でON/OFF可能',
        group: '得意（推奨）',
        badge: 'Good',
        tone: 'peridot',
        detail: '各機能が独立した OSGi バンドルになるため、障害時の停止・切り戻しや個別デプロイが容易です。',
      },
      {
        id: 'm5-s5-bad1',
        label: '苦手：既存HTMLの削除・置換',
        sublabel: 'スロットの外側は触れない',
        group: '苦手（制約）',
        badge: 'Limit',
        tone: 'pink',
        detail: '既存ボタンを消したい、テーブル列の順番を入れ替えたいといった要求は DynamicInclude 単体では実現できません。',
      },
      {
        id: 'm5-s5-bad2',
        label: '注意：JS による強引なDOM改変',
        sublabel: 'バージョンアップで静かに壊れる',
        group: '苦手（制約）',
        badge: 'Caution',
        tone: 'pink',
        detail: 'DynamicInclude から JS を差し込んで既存DOMのクラス名に依存した書き換えを行うと、将来のUI変更で気づきにくい不具合を生みます。',
      },
    ],
    bulletPoints: [
      '「DynamicInclude で JS を足して DOM を消す」は一見非破壊だが、CSSクラス変更に非常に脆い',
      'スロット key は内部API扱いになり得るため、アップグレード時は変更・廃止がないか確認する',
      'レスポンスに重いDB処理を入れると、そのスロットを含む全ページの表示速度が悪化する',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'なるほど、「上書きしないから何でも JS で消せばいいや」っていう発想も危ないんだね。',
      },
      {
        role: 'logos',
        line: 'そう。DOM構造に依存したスクリプトはコンパイルエラーにならないから、本番で静かに壊れるリスクがあるよ。',
      },
      {
        role: 'ethos',
        line: 'ページ共通のスロットで重いサービスを呼ぶのも要注意だ。1回の遅延がポータル全体の体感速度を直撃する。',
      },
    ],
    versionNote: 'Liferay 7.4 想定',
  },
];
