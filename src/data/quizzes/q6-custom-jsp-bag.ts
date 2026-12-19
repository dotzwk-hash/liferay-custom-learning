import { QuizQuestion } from '../../types/content';

export const Q6_QUESTIONS: QuizQuestion[] = [
  // Choice (4)
  {
    id: 'q6-c1',
    moduleId: 'm6',
    type: 'choice',
    difficulty: 'basic',
    prompt:
      'Liferay 7.4 において、CustomJspBag が本来の対象とする JSP はどれですか？',
    options: [
      { id: 'a', label: 'OSGi モジュール（例：login-web, blogs-web）内の META-INF/resources JSP' },
      { id: 'b', label: 'OSGi バンドル化されていないポータルコア（ROOT / html 等）の JSP' },
      { id: 'c', label: 'FreeMarker テーマの .ftl テンプレート' },
      { id: 'd', label: 'React / Client Extension のフロントエンドバンドル' },
    ],
    correctOptionId: 'b',
    explanation:
      'CustomJspBag はポータル本体（コアWebアプリ）に残っている JSP を差し替える仕組みです。通常のアプリポートレット等の OSGi モジュール JSP には Fragment Module を使います。',
    relatedRefIds: ['theme-layout'],
    guideFeedback: {
      pathosOnWrong: '6.2 の名残で全部 CustomJspBag にしたくなるけど、担当エリアが違うんだよね！',
      logosLogic: 'OSGi モジュールは Fragment、ポータルコア側は CustomJspBag と対象領域で明確に分かれているよ。',
      ethosInsight: 'login-web や journal-web のようなアプリを CustomJspBag で触る誤りは初期移行案件で本当によく見る。',
    },
  },
  {
    id: 'q6-c2',
    moduleId: 'm6',
    type: 'choice',
    difficulty: 'intermediate',
    prompt:
      'CustomJspBag 実装クラスの isCustomJspGlobal() が true を返すときの挙動・注意点として最も適切なものはどれですか？',
    options: [
      { id: 'a', label: '現在ログイン中のユーザー1人だけにカスタムJSPが適用される' },
      { id: 'b', label: 'ポータル全体のコアJSPを対象とし、全サイト・管理画面へ影響が及び得る' },
      { id: 'c', label: 'DynamicInclude と同じように自動マージされる' },
      { id: 'd', label: '本番環境では無効になり、開発環境だけで動作する' },
    ],
    correctOptionId: 'b',
    explanation:
      'isCustomJspGlobal() = true の CustomJspBag はポータル共通のコアJSPへグローバルに適用されるため、複数サイトや管理画面全体へ影響が波及します。他 CustomJspBag との競合にも注意が必要です。',
    guideFeedback: {
      pathosOnWrong: 'Global の文字どおり「ポータル全体」に効くから、狭い範囲のつもりで使うと危ないね。',
      logosLogic: '特定の1サイト専用に設計した変更でも、全サイトが同じコアJSPを描画する以上影響を受けるよ。',
      ethosInsight: '管理画面や別サイトでの回帰テストを外さないこと。それがグローバル拡張を扱う最低限の責任だ。',
    },
  },
  {
    id: 'q6-c3',
    moduleId: 'm6',
    type: 'choice',
    difficulty: 'intermediate',
    prompt:
      'ログイン画面（OSGi モジュール com.liferay.login.web 内の JSP）のレイアウトを変更したい場合、最初に選ぶべき上書き手法はどれですか？',
    options: [
      { id: 'a', label: 'CustomJspBag（isCustomJspGlobal = true）' },
      { id: 'b', label: 'OSGi Fragment Module（Fragment-Host: com.liferay.login.web）' },
      { id: 'c', label: 'portal-ext.properties の変更' },
      { id: 'd', label: 'Tomcat の server.xml 編集' },
    ],
    correctOptionId: 'b',
    explanation:
      'ログイン画面は独立した OSGi モジュール（com.liferay.login.web）として提供されています。非破壊手段で満たせない場合の上書き先は CustomJspBag ではなく OSGi Fragment Module です。',
    guideFeedback: {
      pathosOnWrong: 'ログイン画面って「本体っぽい」からコア JSP だと思いがちだよね。実は OSGi モジュールなんだ！',
      logosLogic: '対象ファイルが JAR の META-INF/resources にあるなら Fragment Module が正解だよ。',
      ethosInsight: 'まず「どこのバンドルが所有しているJSPか」を調べるだけで、余計な遠回りはゼロになる。',
    },
  },
  {
    id: 'q6-c4',
    moduleId: 'm6',
    type: 'choice',
    difficulty: 'advanced',
    prompt:
      'CustomJspBag の保守性を高めるための運用プラクティスとして最も適切なものはどれですか？',
    options: [
      { id: 'a', label: '将来の修正をまとめやすいよう、無関係な20個のコアJSPを1つの CustomJspBag に詰め込む' },
      { id: 'b', label: '差し替えファイルをコピーした直後に全行を独自フォーマットで整形し直す' },
      { id: 'c', label: '目的ごとに小さく分割し、context.id を明確にして元バージョン原本との diff を残す' },
      { id: 'd', label: 'アップグレード時はテストを省き、旧バージョンの CustomJspBag をそのまま使う' },
    ],
    correctOptionId: 'c',
    explanation:
      '無関係なファイルを1つに詰め込むと影響分離や撤去が困難になります。全行リフォーマットも差分ノイズを生むため厳禁です。最小単位で分割し、context.id と原本 diff を残すことが長期運用の鍵です。',
    guideFeedback: {
      pathosOnWrong: '全行フォーマットをかけると、たった1行の変更を探すのが宝探しになっちゃうよね。',
      logosLogic: '単一責任の分割と最小差分は、パッチ適用やメジャー更新の照合時間を劇的に減らすよ。',
      ethosInsight: '「次の更新で不要になったらすぐ外せる」構造こそ、ベテランが信頼する CustomJspBag の作り方だ。',
    },
  },

  // Ordering (3)
  {
    id: 'q6-o1',
    moduleId: 'm6',
    type: 'ordering',
    difficulty: 'basic',
    prompt: 'JSPカスタマイズ依頼を受けたとき、最適手法を決める判断フローを正しい順に並べてください。',
    items: [
      { id: 'd3', label: 'OSGi モジュール内か判定し、該当すれば Fragment Module を選ぶ' },
      { id: 'd1', label: '設定変更・Language上書き・Client Extension / DynamicInclude で済むか確認する' },
      { id: 'd4', label: 'OSGi 化されていないポータルコアJSPであれば CustomJspBag を選ぶ' },
      { id: 'd2', label: '変更対象JSPのファイルパスと所有元（バンドル or コア）を特定する' },
    ],
    correctOrder: ['d1', 'd2', 'd3', 'd4'],
    explanation:
      '最初に非破壊手段（設定・Client Extension・DynamicInclude）で代替可能か検討します。上書きが不可避な場合のみ所在を特定し、OSGiモジュールなら Fragment、コアJSPなら CustomJspBag を選びます。',
    guideFeedback: {
      pathosOnWrong: 'いきなり上書き手法の比較に入らず、まず「上書きしない道」を最初に見るのがコツだね。',
      logosLogic: '非破壊確認 → 所在特定 → モジュールならFragment → コアならCustomJspBag の順だよ。',
      ethosInsight: 'この4ステップをチーム全員で共有すれば、手法選択のブレがほとんど無くなる。',
    },
  },
  {
    id: 'q6-o2',
    moduleId: 'm6',
    type: 'ordering',
    difficulty: 'intermediate',
    prompt: 'CustomJspBag の作成からアップグレード保守までのライフサイクルを正しい順に並べてください。',
    items: [
      { id: 'l3', label: '未ログイン・一般ユーザー・管理者・別サイトを含めた回帰テストを行う' },
      { id: 'l1', label: '対象バージョンのコアJSP原本を確保し、最小差分で設計する' },
      { id: 'l4', label: 'メジャー/マイナー更新時に新原本とdiff照合し、不要なら撤去を検討する' },
      { id: 'l2', label: 'META-INF/custom_jsps 配下に配置し、OSGiデプロイ・登録を確認する' },
    ],
    correctOrder: ['l1', 'l2', 'l3', 'l4'],
    explanation:
      '原本取得と最小差分設計 → 規定ディレクトリ配置とデプロイ → 全ロール・全サイト回帰テスト → 次期更新時の再照合・撤去検討、という循環で運用します。',
    guideFeedback: {
      pathosOnWrong: '「作って終わり」じゃなくて、最後の原本照合と撤去検討までがライフサイクルなんだね！',
      logosLogic: '設計（原本確保）→ 実装・登録 → 検証（回帰）→ 保守（再照合）の流れを押さえよう。',
      ethosInsight: '最初に原本を控え忘れると、半年後に「ここ標準だったかカスタムだったか」で途方に暮れるぞ。',
    },
  },
  {
    id: 'q6-o3',
    moduleId: 'm6',
    type: 'ordering',
    difficulty: 'intermediate',
    prompt: 'CustomJspBag 実装のディレクトリ構造と登録確認の手順を、自然な作業順に並べてください。',
    items: [
      { id: 'b2', label: 'getCustomJspDir() と同じプレフィックス配下にコアと同じ相対パスでJSPを配置する' },
      { id: 'b3', label: 'context.id / context.name と isCustomJspGlobal() の方針を明記してデプロイする' },
      { id: 'b1', label: 'ポータル本体の対象JSPパス（例：html/common/...）を確認する' },
      { id: 'b4', label: '複数サイトで実画面出力を確認し、他機能への副作用がないか検証する' },
    ],
    correctOrder: ['b1', 'b2', 'b3', 'b4'],
    explanation:
      'まずコア側の正確な相対パスを確認し、custom_jsps 配下に同一階層で配置します。識別プロパティとグローバル適用方針を決めてデプロイしたうえで、実画面の副作用を検証します。',
    guideFeedback: {
      pathosOnWrong: '1階層ズレるだけで反応しないから、最初のパス確認が一番大事だね。',
      logosLogic: 'パス確認 → 同一階層配置 → メタデータ設定・デプロイ → 影響検証の順だよ。',
      ethosInsight: 'context.id は後でログや運用ドキュメントで参照する名前。見ただけで役割がわかる名前にしよう。',
    },
  },

  // Inclusion (3)
  {
    id: 'q6-i1',
    moduleId: 'm6',
    type: 'inclusion',
    difficulty: 'basic',
    layout: 'venn',
    prompt: '各項目を、適用スコープのベン図（OSGiモジュールJSP / 共通非破壊層 / ポータルコアJSP）へ配置してください。',
    containers: [
      { id: 'mod', label: 'OSGi モジュール JSP', description: 'Fragment の担当', tone: 'ultramarine' },
      { id: 'shared', label: '共通の非破壊拡張', description: 'どちらにも効く', tone: 'peridot' },
      { id: 'core', label: 'ポータルコア JSP', description: 'CustomJspBag の担当', tone: 'pink' },
    ],
    tokens: [
      { id: 'v1', label: 'Fragment-Host で指定する *.web モジュールのJSP', targetContainerId: 'mod' },
      { id: 'v2', label: 'html/common 配下など ROOT 側の共通JSP', targetContainerId: 'core' },
      { id: 'v3', label: 'DynamicInclude スロットによるHTML/JS追加', targetContainerId: 'shared' },
      { id: 'v4', label: 'Client Extension によるCSS・カスタム要素連携', targetContainerId: 'shared' },
      { id: 'v5', label: 'META-INF/resources 内に収まる標準ポートレット画面', targetContainerId: 'mod' },
      { id: 'v6', label: 'CustomJspBag の custom_jsps 経由で差し替える基盤JSP', targetContainerId: 'core' },
    ],
    explanation:
      'OSGiモジュールJSPは Fragment、ポータルコアJSPは CustomJspBag の担当です。DynamicInclude や Client Extension は両方の文脈で使える非破壊の共通拡張層に位置づけられます。',
    guideFeedback: {
      pathosOnWrong: 'まずは「真ん中の緑の円」に当てはまるか見て、残りを左右に分けるとスッキリするよ！',
      logosLogic: '配置元が JAR か ROOT かで左右が決まり、非破壊APIは共通層に属するね。',
      ethosInsight: 'ベン図の真ん中で解決できる要件が増えるほど、チームのアップグレード不安は小さくなる。',
    },
  },
  {
    id: 'q6-i2',
    moduleId: 'm6',
    type: 'inclusion',
    difficulty: 'intermediate',
    layout: 'buckets',
    prompt: '各設定・メソッドが「OSGi Fragment Module」と「CustomJspBag」のどちらに属するか分類してください。',
    containers: [
      { id: 'frag', label: 'Fragment Module', description: 'bnd.bnd 中心', tone: 'ultramarine' },
      { id: 'bag', label: 'CustomJspBag', description: 'Java コンポーネント中心', tone: 'pink' },
    ],
    tokens: [
      { id: 'm1', label: 'Fragment-Host: com.liferay.example.web', targetContainerId: 'frag' },
      { id: 'm2', label: 'getCustomJspDir()', targetContainerId: 'bag' },
      { id: 'm3', label: 'isCustomJspGlobal()', targetContainerId: 'bag' },
      { id: 'm4', label: 'META-INF/resources/view.jsp', targetContainerId: 'frag' },
      { id: 'm5', label: 'service = CustomJspBag.class', targetContainerId: 'bag' },
      { id: 'm6', label: 'Gogo Shell の refresh <hostId> が典型手順', targetContainerId: 'frag' },
    ],
    explanation:
      'Fragment Module は bnd.bnd の Fragment-Host と META-INF/resources を用いたバンドル結合です。CustomJspBag は OSGi サービスとして Java メソッド（getCustomJspDir / isCustomJspGlobal）を実装します。',
    guideFeedback: {
      pathosOnWrong: 'Java の @Component を書くのが CustomJspBag、bnd.bnd だけで繋ぐのが Fragment だね！',
      logosLogic: 'Fragment は独自クラスをほぼ書かない宣言的仕組み、CustomJspBag はサービス登録型と対比しよう。',
      ethosInsight: '6.2時代の資料と7.4の資料が混在すると用語がズレるので、設定名で正確に見分けられるようになろう。',
    },
  },
  {
    id: 'q6-i3',
    moduleId: 'm6',
    type: 'inclusion',
    difficulty: 'intermediate',
    layout: 'buckets',
    prompt: 'CustomJspBag の運用において「推奨される実践」と「避けるべきアンチパターン」に分類してください。',
    containers: [
      { id: 'good', label: '推奨される実践', description: '保守性を守る', tone: 'peridot' },
      { id: 'bad', label: '避けるべき実践', description: '障害・負債を招く', tone: 'pink' },
    ],
    tokens: [
      { id: 'g1', label: '変更理由と元バージョン原本との diff を残す', targetContainerId: 'good' },
      { id: 'g2', label: 'context.id と context.name を用途別に一意命名する', targetContainerId: 'good' },
      { id: 'g3', label: '全サイト・全ロールで回帰テストを実施する', targetContainerId: 'good' },
      { id: 'g4', label: '無関係なコアJSPを1モジュールへ大量に同居させる', targetContainerId: 'bad' },
      { id: 'g5', label: 'コピー直後にファイル全体へ別スタイルの整形をかける', targetContainerId: 'bad' },
      { id: 'g6', label: 'OSGiモジュールJSPを強引に CustomJspBag へ含める', targetContainerId: 'bad' },
    ],
    explanation:
      '差分記録・明確な命名・網羅的な回帰テストが推奨されます。肥大化・無差別リフォーマット・対象外モジュールJSPの混入は保守破綻を招く典型的なアンチパターンです。',
    guideFeedback: {
      pathosOnWrong: 'どれも現場で「うっかり」やりがちなものばかりだから、今のうちに分類しておこう！',
      logosLogic: '将来の差分比較と影響分離を楽にする行動が推奨、妨げる行動がアンチパターンだよ。',
      ethosInsight: '特に全行整形はコードレビューの敵。変更行だけを最小限に光らせるのがプロの流儀だ。',
    },
  },
];
