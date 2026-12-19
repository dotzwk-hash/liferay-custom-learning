import { SlideItem } from '../../types/content';

export const M6_SLIDES: SlideItem[] = [
  {
    id: 'm6-s1',
    moduleId: 'm6',
    title: 'Portal Core JSP と CustomJspBag の関係',
    subtitle: 'OSGi Fragment では届かない「ポータル本体側の JSP」を扱う仕組み',
    keyTakeaway:
      'CustomJspBag は OSGi モジュール内 JSP ではなく、ポータルコア（ROOT/html 等）の JSP を差し替えるための専用仕組みです。',
    diagramType: 'layers',
    diagramTitle: 'Core JSP 解決のレイヤー構造',
    diagramCaption: 'Liferay 7.x 以降も一部の共通エラー画面や基盤JSPはコアWebアプリ側に残っています。',
    diagramItems: [
      {
        id: 'm6-s1-core',
        label: 'Portal Core JSP（ベース層）',
        sublabel: 'portal-web / html/common 等',
        badge: 'Core',
        tone: 'neutral',
        level: 0,
        detail: 'OSGi バンドルではなく、ポータル本体（ROOT）に配置される共通 JSP 群。Fragment-Host で指定する対象バンドルが存在しません。',
      },
      {
        id: 'm6-s1-bag',
        label: 'CustomJspBag コンポーネント',
        sublabel: 'com.liferay.portal.deploy.hot.CustomJspBag',
        badge: 'OSGi Service',
        tone: 'ultramarine',
        level: 1,
        detail: '独自 OSGi モジュール内に配置した代替 JSP フォルダのパスやURLコンテナをポータルへ登録するインタフェース実装です。',
      },
      {
        id: 'm6-s1-dir',
        label: '独自モジュール内 JSP 群',
        sublabel: 'META-INF/custom_jsps/html/...',
        badge: 'Override',
        tone: 'peridot',
        level: 2,
        detail: '差し替えたい Core JSP と同じ相対ディレクトリ構造でファイルを配置します。フォルダ名は getCustomJspDir() で指定します。',
      },
      {
        id: 'm6-s1-merge',
        label: 'ホットデプロイ統合結果',
        sublabel: '元のJSPは退避・差し替え適用',
        badge: 'Runtime',
        tone: 'pink',
        level: 3,
        detail: 'デプロイ時にポータル側が対象 Core JSP を認識し、カスタム版を実行する構成へ切り替えます。アンデプロイ時は元の挙動へ戻ります。',
      },
    ],
    bulletPoints: [
      'OSGi モジュール（*.web 等）の JSP には CustomJspBag ではなく Fragment Module を使う',
      'CustomJspBag は getCustomJspDir() / getCustomJsps() / isCustomJspGlobal() 等を実装する',
      'コア側の変更はポータル全体に影響しやすいため、最も慎重な設計・検証が必要',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'Fragment を試したのに、エラー画面の JSP だけ Host バンドル名が見つからなくて詰まったことがあるよ…。',
      },
      {
        role: 'logos',
        line: 'まさにそこが CustomJspBag の出番。OSGi バンドル化されていない「ポータルコア側の JSP」専用の入り口なんだ。',
      },
      {
        role: 'ethos',
        line: '強力な分、影響範囲もポータル全体へ広がりやすい。使う前に「本当にコアJSPを触る必要があるか」を二度確認しよう。',
      },
    ],
    versionNote: 'Liferay 7.4 想定（レガシー互換を含むコアJSP拡張機構）',
  },
  {
    id: 'm6-s2',
    moduleId: 'm6',
    title: 'Fragment Module と CustomJspBag の使い分けフロー',
    subtitle: '「対象JSPがどこに住んでいるか」で迷わず最適手法へ分岐する',
    keyTakeaway:
      '判断の起点は「非破壊で済むか」→「対象はOSGiバンドルか、ポータルコアか」の2ステップです。',
    diagramType: 'decision',
    diagramTitle: 'JSPカスタマイズ手法・選定フローチャート',
    diagramCaption: '上位の非破壊手段から順に検討し、必要な場合のみ下位の手段へ降ります。',
    diagramItems: [
      {
        id: 'm6-s2-q1',
        label: 'Q1. 非破壊手段（Client Extension / DynamicInclude）で足りるか？',
        sublabel: 'まず最初に確認',
        badge: 'Start',
        tone: 'peridot',
        detail: 'JS/CSSの追加や dynamic-include スロットへの挿入で要件を満たせるなら、JSP上書き自体を回避します。',
      },
      {
        id: 'm6-s2-q2',
        label: 'Q2. 対象JSPは OSGi モジュール（JAR内 META-INF/resources）にあるか？',
        sublabel: '所在の特定',
        badge: 'Check',
        tone: 'ultramarine',
        detail: 'ほとんどの標準ポートレット（ブログ、ドキュメント、検索、管理画面など）は OSGi モジュールに属します。',
      },
      {
        id: 'm6-s2-frag',
        label: 'YES → OSGi Fragment Module',
        sublabel: 'Fragment-Host で対象バンドルに接続',
        badge: 'Fragment',
        tone: 'ultramarine',
        detail: '対象モジュールを特定し、同一パスの JSP を Fragment バンドルに配置して上書きします。',
      },
      {
        id: 'm6-s2-bag',
        label: 'NO（ポータル本体 / ROOT 側）→ CustomJspBag',
        sublabel: 'Core JSP 向け専用アダプタ',
        badge: 'Core Hook',
        tone: 'pink',
        detail: 'html/common や html/portal など、OSGi 化されていないコア JSP の場合のみ CustomJspBag を選択します。',
      },
    ],
    bulletPoints: [
      '対象 JSP のファイルパスとバンドル Symbolic Name を先に調べることが誤選択を防ぐ第一歩',
      'Fragment と CustomJspBag は「優劣」ではなく「対象領域の違い」で使い分ける',
      '6.2 時代の「1つの巨大なJSP Hook」は、7.x/7.4 では目的別の複数モジュールへ分割する',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '対象ファイルが JAR の中か、ポータル本体かを見分ければ、迷わず手法が決まるんだね！',
      },
      {
        role: 'logos',
        line: 'そう。しかもその前に「そもそも上書きせず DynamicInclude や設定で済まないか」を置くのが鉄板フローだよ。',
      },
      {
        role: 'ethos',
        line: '6.2 から移行したチームほど何でも CustomJspBag に入れがちだが、アプリ単位のものは必ず Fragment へ分けよう。',
      },
    ],
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'm6-s3',
    moduleId: 'm6',
    title: '適用スコープのベン図（モジュールJSP vs コアJSP）',
    subtitle: '自分が触ろうとしているファイルがどの円に属するかを把握する',
    keyTakeaway:
      'OSGiモジュールJSPとコアJSPは原則排他的な領域。境界をまたぐ拡張は別手段や複数モジュールで設計します。',
    diagramType: 'venn',
    diagramTitle: 'Liferay JSP カスタマイズ対象の包含関係',
    diagramCaption: '左円・右円で上書き手段が異なり、重なり部分（共通基盤連携）には非破壊APIが効きます。',
    diagramItems: [
      {
        id: 'm6-s3-mod',
        label: 'OSGi モジュール JSP',
        sublabel: 'Fragment Module の担当領域',
        group: 'left',
        badge: 'Bundle',
        tone: 'ultramarine',
        detail: '例：ログイン、Webコンテンツ管理、ドキュメント＆メディア、検索バーなど。META-INF/resources 以下に配置されています。',
      },
      {
        id: 'm6-s3-both',
        label: '共通の非破壊拡張ポイント',
        sublabel: 'DynamicInclude / Theme / Client Extension',
        group: 'overlap',
        badge: 'Shared',
        tone: 'peridot',
        detail: '両方の領域で使える安全な拡張層。CSS調整、ヘッドタグ注入、スロット挿入などは対象がどちらでも適用できます。',
      },
      {
        id: 'm6-s3-core',
        label: 'ポータルコア JSP',
        sublabel: 'CustomJspBag の担当領域',
        group: 'right',
        badge: 'Core',
        tone: 'pink',
        detail: '例：html/common/themes や html/portal/status.jsp 等。ポータル全体の土台として動くため影響範囲が広大です。',
      },
    ],
    bulletPoints: [
      '「ログイン画面」や「ブログ」はコアではなく OSGi モジュール JSP 側にある',
      'テーマ領域（FTL）で解決できるヘッダー/フッター変更は JSP カスタマイズの対象外',
      '迷ったらまず osgi/modules やソースリポジトリで対象JSPの配置元を確認する',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'こうやってベン図で見ると、「どっちを使えばいいか」が頭の中でスッキリ整理できた！',
      },
      {
        role: 'logos',
        line: '真ん中の緑色の重なりを最初に探すのがポイント。そこならバンドルの違いを気にせず安全に拡張できるよ。',
      },
      {
        role: 'ethos',
        line: 'コアJSPの円に足を踏み入れるときは、必ず全サイト・全ロールでの回帰テスト計画をセットで立てよう。',
      },
    ],
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'm6-s4',
    moduleId: 'm6',
    title: 'customJspGlobal の意味と影響範囲',
    subtitle: 'true にすると「全サイト・全コンテキスト」へ効き、競合リスクも高まる',
    keyTakeaway:
      'CustomJspBag の isCustomJspGlobal() はグローバルJSP適用を示す重要フラグ。意図と競合順序を理解して設計します。',
    diagramType: 'comparison',
    diagramTitle: 'isCustomJspGlobal() とコンポーネント設計の比較',
    diagramCaption: 'Liferay 7.x の CustomJspBag ではプロパティと戻り値で適用方法と優先度が決まります。',
    diagramItems: [
      {
        id: 'm6-s4-true',
        label: 'isCustomJspGlobal() = true',
        sublabel: 'ポータル全体のコアJSPを直接対象',
        group: 'Global: true',
        badge: '広範囲',
        tone: 'pink',
        detail: 'ポータル共通のコア JSP を上書きします。別の CustomJspBag も同じファイルを true で上書きした場合、優先度制御と競合確認が必須です。',
      },
      {
        id: 'm6-s4-false',
        label: 'isCustomJspGlobal() = false',
        sublabel: 'アダプタ経由の非グローバル運用',
        group: 'Global: false',
        badge: '限定的',
        tone: 'ultramarine',
        detail: 'Custom JSP Adapter（custom.jsp.bag.adapter）等の文脈に限定された適用を意図する設定。意図どおり効いているか必ず実行確認します。',
      },
      {
        id: 'm6-s4-rank',
        label: 'プロパティ：context.id / context.name',
        sublabel: '識別子と管理単位を明確化',
        group: '設計原則',
        badge: 'Metadata',
        tone: 'peridot',
        detail: 'どの業務要件のための CustomJspBag かを追跡できるよう、context.id と context.name を分かりやすく一意に命名します。',
      },
      {
        id: 'm6-s4-compat',
        label: '単一責任で小さく保つ',
        sublabel: '複数ファイルを1つに詰め込まない',
        group: '設計原則',
        badge: '保守性',
        tone: 'neutral',
        detail: '無関係なコア JSP を1つの CustomJspBag にまとめると、アンデプロイや切り分け時に不要な影響が波及します。',
      },
    ],
    bulletPoints: [
      'isCustomJspGlobal() の返り値と @Component プロパティの意味を取り違えない',
      '同じコア JSP を触る複数の CustomJspBag が存在すると、想定外の勝ち負けが発生し得る',
      'ポータル起動ログと実画面出力の両方で「確かに自分のカスタムJSPが使われている」ことを確認する',
    ],
    codeSnippet: {
      label: 'CustomJspBag コンポーネント骨格（概念コード）',
      language: 'java',
      code: `@Component(
    immediate = true,
    property = {
        "context.id=CustomErrorJspBag",
        "context.name=Custom Error JSP Bag"
    },
    service = CustomJspBag.class
)
public class CustomErrorJspBag implements CustomJspBag {
    @Override
    public String getCustomJspDir() {
        return "META-INF/custom_jsps/";
    }

    @Override
    public boolean isCustomJspGlobal() {
        return true;
    }
    // getCustomJsps(), getURLContainer() 等を実装
}`,
    },
    dialogues: [
      {
        role: 'pathos',
        line: 'isCustomJspGlobal() を true にすると、自分が作った1つのサイトだけじゃなく全サイトに影響するんだね。',
      },
      {
        role: 'logos',
        line: 'そう。Liferay の複数サイト構成では、サイトA向けの変更が管理画面やサイトBまで波及する点を忘れないでね。',
      },
      {
        role: 'ethos',
        line: '本番障害で「なぜ管理画面のエラー表示まで変わった？」と追ったら、グローバルな CustomJspBag が原因だった例は珍しくない。',
      },
    ],
    versionNote: 'Liferay 7.4 想定（7.x 共通の CustomJspBag 契約）',
  },
  {
    id: 'm6-s5',
    moduleId: 'm6',
    title: 'CustomJspBag のライフサイクルと保守戦略',
    subtitle: '「作って終わり」にせず、パッチ・アップグレードを生き残る運用',
    keyTakeaway:
      'CustomJspBag は最小ファイル数に抑え、元ファイルとの差分（diff）と導入理由をリポジトリに残すことが生命線です。',
    diagramType: 'lifecycle',
    diagramTitle: 'CustomJspBag の登録からアップグレード保守までの流れ',
    diagramCaption: '差分管理の仕組みを初回実装と同時に整えておきましょう。',
    diagramItems: [
      {
        id: 'm6-s5-1',
        label: '1. 原本取得と差分設計',
        sublabel: '対象バージョンの原本を控える',
        badge: 'Design',
        tone: 'ultramarine',
        detail: '変更箇所を最小限にとどめ、可能ならオリジナルファイルとカスタム箇所の diff をドキュメントに記録します。',
      },
      {
        id: 'm6-s5-2',
        label: '2. ビルド・デプロイ登録',
        sublabel: 'OSGi Active & コア反映',
        badge: 'Deploy',
        tone: 'peridot',
        detail: 'activate 時に customJsps 一覧を収集し、ポータル側へ登録されます。パス階層（html/...）の1文字違いに注意します。',
      },
      {
        id: 'm6-s5-3',
        label: '3. 回帰テスト',
        sublabel: '全サイト・権限・エラー系',
        badge: 'Verify',
        tone: 'neutral',
        detail: '想定画面だけでなく、未ログイン・一般ユーザー・管理者・別サイトなど影響が及ぶ範囲を網羅的に確認します。',
      },
      {
        id: 'm6-s5-4',
        label: '4. アップグレード再照合',
        sublabel: '原本変更の取り込み & 廃止検討',
        badge: 'Maintain',
        tone: 'pink',
        detail: 'Quarterly Release やマイナー/メジャー更新のたびに、新バージョンの原本との差分を突き合わせます。不要になっていれば撤去します。',
      },
    ],
    bulletPoints: [
      '「何行目を・なぜ変えたか」をJSPコメントまたは設計書に残すと半年後の自分が救われる',
      'コア JSP 内で呼ばれている内部タグ・クラス名はバージョン間で予告なく変わることがある',
      'CustomJspBag を撤去できる新機能（Client Extension 等）が出たら段階的に置き換える',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '原本ファイルとの差分を控えておけば、次にバージョンが上がっても「どこを足したか」がすぐわかるね。',
      },
      {
        role: 'logos',
        line: 'そう。全行をフォーマットし直すのもNGだよ。差分がノイズだらけになって、大事な変更点が見えなくなるからね。',
      },
      {
        role: 'ethos',
        line: '一番優秀なカスタマイズは「次のアップグレードで安全に削除できるカスタマイズ」だ。出口戦略まで含めて設計しよう。',
      },
    ],
    versionNote: 'Liferay 7.4 想定',
  },
];
