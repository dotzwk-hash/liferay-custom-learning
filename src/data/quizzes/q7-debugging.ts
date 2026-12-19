import { QuizQuestion } from '../../types/content';

export const Q7_QUESTIONS: QuizQuestion[] = [
  // Choice (5)
  {
    id: 'q7-c1',
    moduleId: 'm7',
    type: 'choice',
    difficulty: 'basic',
    prompt:
      'OSGi Fragment バンドルをデプロイした際、Gogo Shell の `lb` でどの状態になっていれば正常ですか？',
    options: [
      { id: 'a', label: 'Installed' },
      { id: 'b', label: 'Resolved' },
      { id: 'c', label: 'Active' },
      { id: 'd', label: 'Stopping' },
    ],
    correctOptionId: 'b',
    explanation:
      'Fragment バンドルは独立したライフサイクル（start/stop）を持たず Host バンドルへ結合されるため、Resolved が正常な最終状態です。Installed のままなら依存関係・バージョン不一致を疑います。',
    guideFeedback: {
      pathosOnWrong: 'Active にならないから壊れたと思って焦る人、すごく多いんだよね。大丈夫、Resolved で正解！',
      logosLogic: 'Active が正常なのは Host や DynamicInclude などの通常バンドル。Fragment は Resolved がゴールだよ。',
      ethosInsight: 'さらに `b <hostId>` を叩けば、本当に Host 側へアタッチ済みかまで一発で裏が取れる。',
    },
  },
  {
    id: 'q7-c2',
    moduleId: 'm7',
    type: 'choice',
    difficulty: 'basic',
    prompt:
      'Gogo Shell でバンドルが `Installed` のまま止まっているとき、不足している依存パッケージや解決エラー理由を確認するコマンドはどれですか？',
    options: [
      { id: 'a', label: 'diag <bundleId>' },
      { id: 'b', label: 'rm <bundleId>' },
      { id: 'c', label: 'tail <bundleId>' },
      { id: 'd', label: 'echo <bundleId>' },
    ],
    correctOptionId: 'a',
    explanation:
      '`diag <bundleId>`（diagnose）は、OSGi バンドルが Resolved へ進めない原因（Unresolved requirement や Fragment-Host のバージョン範囲外など）を具体的に出力します。',
    guideFeedback: {
      pathosOnWrong: 'ログを上から下までスクロールして探さなくても、diag 一発で理由を教えてくれるんだ！',
      logosLogic: '`lb` で ID を調べて `diag <id>` で原因特定、が OSGi 調査の黄金コンボだよ。',
      ethosInsight: '推測でビルド設定をいじる前に、まず `diag` の出力をそのまま読む習慣をつけよう。',
    },
  },
  {
    id: 'q7-c3',
    moduleId: 'm7',
    type: 'choice',
    difficulty: 'intermediate',
    prompt:
      'JSPの例外スタックトレースに `view_jsp.java:312` と出ていますが、元の `view.jsp` は120行しかありません。312行目は何を指しますか？',
    options: [
      { id: 'a', label: 'Liferay 本体のコアソースの312行目' },
      { id: 'b', label: 'Jasper が生成した work ディレクトリ内のコンパイル済み Java ソースの312行目' },
      { id: 'c', label: 'ブラウザの HTML DOM の312行目' },
      { id: 'd', label: 'Language.properties の312行目' },
    ],
    correctOptionId: 'b',
    explanation:
      'JSP は実行時に `work` 配下で Java サーブレットソース（`*_jsp.java`）へ変換されます。静的インクルードされた `init.jsp` や Taglib 処理も展開されるため、元のJSPより行数が大きくなります。',
    guideFeedback: {
      pathosOnWrong: '「うちのJSPそんな長くないのに！」ってびっくりするよね。展開後の Java 行番号だったんだ！',
      logosLogic: '`work` 内の該当 `*_jsp.java` の312行目を開けば、どのタグや式が原因か正確に特定できるよ。',
      ethosInsight: '例外行番号が噛み合わないときは、迷わず生成済み `*_jsp.java` を見に行くのが最短ルートだ。',
    },
  },
  {
    id: 'q7-c4',
    moduleId: 'm7',
    type: 'choice',
    difficulty: 'intermediate',
    prompt:
      '既存JSPで `request.getAttribute("itemDisplayContext")` が null になり NullPointerException が起きています。真っ先に調査すべき上流クラスはどれですか？',
    options: [
      { id: 'a', label: 'MVCRenderCommand（mvc.command.name を処理するコンポーネント）' },
      { id: 'b', label: 'Language.properties' },
      { id: 'c', label: 'portal-setup-wizard.properties' },
      { id: 'd', label: 'CSS テーマの _custom.scss' },
    ],
    correctOptionId: 'a',
    explanation:
      'DisplayContext などの表示用オブジェクトは通常、遷移前の MVCRenderCommand が生成して request 属性へセットします。null の場合はコマンド未通過・属性キーのタイポ・条件分岐漏れを調べます。',
    relatedRefIds: ['portlet-mvc-command', 'util-web-keys'],
    guideFeedback: {
      pathosOnWrong: 'JSP の中を何度見直しても代入文がないときは、上流の Java コマンドを探しに行こう！',
      logosLogic: 'URL の mvcRenderCommandName や属性キー文字列で検索すれば MVCRenderCommand が見つかるよ。',
      ethosInsight: 'JSP 側の null 回避で誤魔化す前に、「なぜ Command を通らなかったのか」を必ず突き止めよう。',
    },
  },
  {
    id: 'q7-c5',
    moduleId: 'm7',
    type: 'choice',
    difficulty: 'advanced',
    prompt:
      'ActionURL へのフォーム送信で 403 / 権限エラーが発生したり、送信したパラメータが Command 側で常に空になります。最も確認優先度が高い組み合わせはどれですか？',
    options: [
      { id: 'a', label: 'p_auth トークン（CSRF対策）の有無と、input 要素のポートレット名前空間' },
      { id: 'b', label: 'Clay アイコンの symbol 名とフォントサイズ' },
      { id: 'c', label: 'DynamicInclude の service.ranking 負値' },
      { id: 'd', label: 'FastDateFormatFactoryUtil のタイムゾーン' },
    ],
    correctOptionId: 'a',
    explanation:
      '手動構築した URL や素の <form>/<input> を使うと、CSRF 検証用の p_auth トークン欠落による拒否や、ポートレット名前空間の欠落によるパラメータ取得失敗（空文字）が多発します。',
    relatedRefIds: ['sec-auth-token', 'tag-aui-form', 'tag-aui-input'],
    guideFeedback: {
      pathosOnWrong: '素の `<input>` で書いたとき、名前空間がなくて値が届かない罠は誰しも一度は踏むよね。',
      logosLogic: 'aui:form / aui:input と PortletURLBuilder を使えば、名前空間と p_auth は自動で守られるよ。',
      ethosInsight: 'Action が無反応・403 のときは、まずブラウザの開発者ツールで送信ペイロードのキー名と p_auth を見よう。',
    },
  },

  // Ordering (3)
  {
    id: 'q7-o1',
    moduleId: 'm7',
    type: 'ordering',
    difficulty: 'basic',
    prompt:
      'Fragment の JSP 変更が画面に反映されないときの切り分け手順を、上流から正しい順に並べてください。',
    items: [
      { id: 't4', label: 'work ディレクトリの古いコンパイル済み JSP キャッシュを確認する' },
      { id: 't1', label: 'Gogo Shell の `lb` / `diag` で Fragment が Resolved か確認する' },
      { id: 't3', label: 'Fragment 内の META-INF/resources/... パスが Host 側と完全一致か照合する' },
      { id: 't2', label: 'Host バンドルへの結合を確認し、必要に応じて `refresh <hostId>` を実行する' },
    ],
    correctOrder: ['t1', 't2', 't3', 't4'],
    explanation:
      '①バンドル解決状態 → ②Hostへの結合とリフレッシュ → ③JSP配置パス完全一致 → ④コンパイルキャッシュ、の順で切り分ければ、無駄な再起動をせず最短で原因に届きます。',
    guideFeedback: {
      pathosOnWrong: '焦って最初にキャッシュを全削除すると、本当の原因（パス違い等）が分からないままになるよ！',
      logosLogic: 'OSGi 状態 → Host 結合 → パス一致 → キャッシュの順で狭めるのが一番論理的だね。',
      ethosInsight: 'ログにエラーが出ないときは、Step 3（パス1文字違い）を特に念入りに目視確認しよう。',
    },
  },
  {
    id: 'q7-o2',
    moduleId: 'm7',
    type: 'ordering',
    difficulty: 'intermediate',
    prompt:
      '既存画面のデータの出所を追跡するときのコードリーディング手順を、入口から深い層へ並べてください。',
    items: [
      { id: 'c3', label: 'request 属性から取り出されている DisplayContext クラスを読む' },
      { id: 'c1', label: '画面リンクや PortletURLBuilder から mvcRenderCommandName を拾う' },
      { id: 'c4', label: 'DisplayContext が呼び出している *LocalService / *Service 層を確認する' },
      { id: 'c2', label: 'mvc.command.name で検索し、該当する MVCRenderCommand を特定する' },
    ],
    correctOrder: ['c1', 'c2', 'c3', 'c4'],
    explanation:
      'URL のコマンド名 → MVCRenderCommand → DisplayContext → Service 層という流れで追えば、JSPに表示された値の由来と責務境界を迷わず把握できます。',
    relatedRefIds: ['portlet-url-builder', 'portlet-mvc-command'],
    guideFeedback: {
      pathosOnWrong: '大きなモジュールでも、この4つの矢印を知っていれば迷子にならなくなるね！',
      logosLogic: 'Route（URL）→ Controller（Command）→ Presenter（DisplayContext）→ Domain（Service）の順だよ。',
      ethosInsight: '「表示が変」なら上流のどの層で値が変わったかを1段ずつ確かめれば、修正箇所を間違えない。',
    },
  },
  {
    id: 'q7-o3',
    moduleId: 'm7',
    type: 'ordering',
    difficulty: 'intermediate',
    prompt:
      '開発環境で Gogo Shell を使って Fragment 反映を確認するときのコマンド実行順を並べてください。',
    items: [
      { id: 'g2', label: 'Installed のままなら `diag <fragmentId>` で依存不足を確認する' },
      { id: 'g1', label: '`lb | grep -i fragment` で対象と Host のバンドルID・状態を一覧表示する' },
      { id: 'g4', label: '`b <hostId>` の Fragments 欄で結合済みを確認し、画面で反映検証する' },
      { id: 'g3', label: 'Resolved になった後、必要に応じて `refresh <hostId>` で再結合する' },
    ],
    correctOrder: ['g1', 'g2', 'g3', 'g4'],
    explanation:
      'まず ID と現在状態を把握し、未解決なら diag で解消、Resolved 後に Host を refresh、最後に `b <hostId>` と実画面で最終確認を行います。',
    guideFeedback: {
      pathosOnWrong: 'ID を知らないと diag も refresh も打てないから、まずは `lb | grep` からだね！',
      logosLogic: '一覧把握 → 未解決診断 → 再配線 → 結合確認の4ステップが定番だよ。',
      ethosInsight: '検証環境で Gogo Shell を使い慣れると、障害時の初動スピードが他の開発者と大きく変わる。',
    },
  },

  // Inclusion (3)
  {
    id: 'q7-i1',
    moduleId: 'm7',
    type: 'inclusion',
    difficulty: 'basic',
    layout: 'buckets',
    prompt: 'トラブルの症状を「静的・解決層（起動/コンパイル前）」と「実行時・ロジック層」に分類してください。',
    containers: [
      { id: 'static', label: '静的・解決層', description: 'OSGi・パス・コンパイル', tone: 'ultramarine' },
      { id: 'runtime', label: '実行時・ロジック層', description: 'MVC・データ・権限', tone: 'pink' },
    ],
    tokens: [
      { id: 's1', label: 'Fragment が Installed のまま進まない', targetContainerId: 'static' },
      { id: 's2', label: 'JasperException（taglib 宣言漏れ）', targetContainerId: 'static' },
      { id: 's3', label: 'DisplayContext が null で NullPointerException', targetContainerId: 'runtime' },
      { id: 's4', label: 'p_auth 欠落による 403 / 送信拒否', targetContainerId: 'runtime' },
      { id: 's5', label: 'META-INF/resources 以下のファイルパス1文字違い', targetContainerId: 'static' },
      { id: 's6', label: 'PermissionChecker 判定による意図しないボタン非表示', targetContainerId: 'runtime' },
    ],
    explanation:
      'バンドル解決・パス・JSPコンパイルの問題は静的・解決層。リクエスト処理中の null、CSRF トークン、権限評価は実行時・ロジック層に分類されます。',
    guideFeedback: {
      pathosOnWrong: '「そもそも動いてない」のか「動いた途中で転んだ」のかで分けるとわかりやすいよ！',
      logosLogic: '静的層は Gogo Shell や生成 Java、実行時層はデバッガや送信ペイロードで見るのが効率的だね。',
      ethosInsight: '最初の1分でエラーの層を見誤らなければ、ほとんどの調査は穏やかに片付く。',
    },
  },
  {
    id: 'q7-i2',
    moduleId: 'm7',
    type: 'inclusion',
    difficulty: 'intermediate',
    layout: 'buckets',
    prompt: 'Gogo Shell で確認するバンドル状態を、「正常状態」と「要調査状態」に分類してください。',
    containers: [
      { id: 'ok', label: '正常状態（用途に応じる）', description: '稼働または結合済み', tone: 'peridot' },
      { id: 'warn', label: '要調査状態', description: '未解決・異常停止', tone: 'pink' },
    ],
    tokens: [
      { id: 'b1', label: '通常ポートレットバンドルが Active', targetContainerId: 'ok' },
      { id: 'b2', label: 'Fragment バンドルが Resolved', targetContainerId: 'ok' },
      { id: 'b3', label: 'DynamicInclude バンドルが Active', targetContainerId: 'ok' },
      { id: 'b4', label: 'Fragment バンドルが Installed のまま', targetContainerId: 'warn' },
      { id: 'b5', label: '通常ポートレットバンドルが Installed のまま', targetContainerId: 'warn' },
      { id: 'b6', label: 'DynamicInclude バンドルが Resolved のまま開始されない', targetContainerId: 'warn' },
    ],
    explanation:
      '通常バンドルや DynamicInclude サービスは Active が正常、Fragment は Resolved が正常です。Installed のままや、通常サービスが開始せず Resolved 止まりの場合は調査が必要です。',
    guideFeedback: {
      pathosOnWrong: '同じ「Resolved」でも、Fragment なら OK、DynamicInclude なら要注意っていう差がポイントだね！',
      logosLogic: '「独立して動き続ける必要があるバンドルか？」を考えると状態の意味が腑に落ちるよ。',
      ethosInsight: 'この違いを即答できるだけでも、OSGi 運用の安心感はぐっと高まる。',
    },
  },
  {
    id: 'q7-i3',
    moduleId: 'm7',
    type: 'inclusion',
    difficulty: 'intermediate',
    layout: 'layers',
    prompt: 'デバッグ時に参照する手がかり・ツールを、対応するレイヤーごとに分類してください。',
    containers: [
      { id: 'osgi', label: 'OSGi / 配線層', description: 'デプロイと依存', tone: 'ultramarine' },
      { id: 'jsp', label: 'JSP 変換 / キャッシュ層', description: '生成コード', tone: 'peridot' },
      { id: 'trace', label: 'MVC / 通信トレース層', description: '画面とJava連携', tone: 'pink' },
    ],
    tokens: [
      { id: 'h1', label: 'Gogo Shell の diag / refresh コマンド', targetContainerId: 'osgi' },
      { id: 'h2', label: 'b <hostId> の Fragments 結合一覧', targetContainerId: 'osgi' },
      { id: 'h3', label: 'work ディレクトリ配下の *_jsp.java', targetContainerId: 'jsp' },
      { id: 'h4', label: 'Jasper のコンパイル済み .class キャッシュ', targetContainerId: 'jsp' },
      { id: 'h5', label: 'mvcRenderCommandName でのJavaソース検索', targetContainerId: 'trace' },
      { id: 'h6', label: 'dynamic-include の key による拡張元検索', targetContainerId: 'trace' },
    ],
    explanation:
      '依存・配線は Gogo Shell、行番号やキャッシュは work の *_jsp.java、データ由来や外部挿入の特定は mvcRenderCommandName や dynamic-include key の検索を使います。',
    guideFeedback: {
      pathosOnWrong: '道具箱が層ごとに整理されてると、いざトラブルが起きても慌てずに済むね！',
      logosLogic: 'OSGi層・コンパイル層・MVC通信層の3つに分けて道具を選ぶのがコツだよ。',
      ethosInsight: '特に「見覚えのない要素が出たら dynamic-include の key を検索」は何度でも効く技だ。',
    },
  },
];
