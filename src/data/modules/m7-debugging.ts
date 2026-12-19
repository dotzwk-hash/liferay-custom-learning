import { SlideItem } from '../../types/content';

export const M7_SLIDES: SlideItem[] = [
  {
    id: 'm7-s1',
    moduleId: 'm7',
    title: '「JSPの変更が反映されない」原因切り分けツリー',
    subtitle: '闇雲に再起動・キャッシュ削除せず、上流から順に疑う',
    keyTakeaway:
      '反映されない原因の多くは「配置パス誤り」「バンドル未反映」「Host未リフレッシュ」「コンパイルキャッシュ」の4層に分類できます。',
    diagramType: 'decision',
    diagramTitle: '反映されないときの4段階切り分けツリー',
    diagramCaption: '上から順に確認すれば、最短ルートで根本原因に辿り着けます。',
    diagramItems: [
      {
        id: 'm7-s1-1',
        label: 'Step 1. JARはデプロイ・起動しているか？',
        sublabel: 'Gogo Shell: lb | grep',
        badge: 'Bundle',
        tone: 'ultramarine',
        detail: 'deploy フォルダへ置いたか、依存解決エラーで Installed のまま止まっていないかを確認します。Fragment は Resolved が正常状態です。',
      },
      {
        id: 'm7-s1-2',
        label: 'Step 2. Host バンドルにアタッチされたか？',
        sublabel: 'Fragment-Host バージョン一致確認',
        badge: 'Wiring',
        tone: 'peridot',
        detail: 'bundle-version の範囲ズレや Symbolic Name のタイポがあると、Host と合体せず孤立します。refresh で再結合を試みます。',
      },
      {
        id: 'm7-s1-3',
        label: 'Step 3. JSPの配置パスは完全一致か？',
        sublabel: 'META-INF/resources/...',
        badge: 'Path',
        tone: 'pink',
        detail: '1階層ズレやファイル名誤字があるとエラーも出ずに元のJSPがそのまま描画されます。実際のホストJAR内パスと照合します。',
      },
      {
        id: 'm7-s1-4',
        label: 'Step 4. 古い work キャッシュが残っていないか？',
        sublabel: 'コンパイル済み .java / .class',
        badge: 'Cache',
        tone: 'neutral',
        detail: '開発環境で同名JSPを繰り返し差し替えた場合、work 配下のコンパイル済みJSPが古いまま残るケースがあります。',
      },
    ],
    bulletPoints: [
      '「まずサーバー再起動」は原因を隠してしまうため、最初は Gogo Shell で状態を観察する',
      'Fragment バンドルは Active ではなく Resolved になっていれば正常',
      'そもそも別ポートレットや別JSPを見ているケースも意外と多いので目印を小さく出すと確実',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '何度ビルドしても画面が変わらないとき、すごく焦ってキャッシュを片っ端から消しちゃうんだよね…。',
      },
      {
        role: 'logos',
        line: 'まずは Step 1 から 4 まで順に潰せば大丈夫。特に「Fragment は Resolved が正常」は引っかかりやすい定番ポイントだよ。',
      },
      {
        role: 'ethos',
        line: 'ログに何も出ないときほど「そもそも別のパスの JSP が描画されている」確率が高い。冷静に Host の中身を見に行こう。',
      },
    ],
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'm7-s2',
    moduleId: 'm7',
    title: 'JSP → MVCCommand → DisplayContext → Service 追跡マップ',
    subtitle: '1枚のJSPから、裏で動くJava層を逆算して読むルート',
    keyTakeaway:
      '表示値の由来を追うときは「URL/パラメータ → MVCRenderCommand → DisplayContext → LocalService」の地図に沿って遡ります。',
    diagramType: 'pipeline',
    diagramTitle: 'リクエスト〜JSP描画のコード追跡パイプライン',
    diagramCaption: 'Liferay 7.x / 7.4 のモダンなポートレットで最も遭遇する4層構造です。',
    diagramItems: [
      {
        id: 'm7-s2-url',
        label: '1. URL / リクエスト起点',
        sublabel: 'mvcRenderCommandName / actionName',
        badge: 'Route',
        tone: 'pink',
        detail: 'ブラウザの開発者ツールやJSP内の PortletURLBuilder から、送信先のコマンド名（例: /items/edit）を拾います。',
      },
      {
        id: 'm7-s2-cmd',
        label: '2. MVCCommand 層',
        sublabel: 'MVCRenderCommand / MVCActionCommand',
        badge: 'Controller',
        tone: 'ultramarine',
        detail: 'プロパティ "mvc.command.name=..." でソース検索すればヒットします。ここでリクエスト属性のセットや戻り先JSPが決まります。',
      },
      {
        id: 'm7-s2-dc',
        label: '3. DisplayContext 層',
        sublabel: '表示ロジック・URL・権限判定の集約',
        badge: 'Presenter',
        tone: 'peridot',
        detail: 'JSPに書かれがちな複雑な分岐やメニュー生成を肩代わりするクラス。request.getAttribute() で渡されるオブジェクト名を辿ります。',
      },
      {
        id: 'm7-s2-svc',
        label: '4. Service / Model 層',
        sublabel: '*LocalService / *Service',
        badge: 'Domain',
        tone: 'neutral',
        detail: 'DB取得・権限チェック・更新処理の実体。不具合が「表示だけ」か「データ自体」かをこの層で切り分けます。',
      },
    ],
    bulletPoints: [
      'エラーや空表示の原因が JSP なのか DisplayContext なのかを境界で見極める',
      'JSP が長い既存モジュールでは DisplayContext を経由せず *LocalServiceUtil を直呼びしている場合もある',
      'Ajax 応答を追う場合は ResourceID と MVCResourceCommand を起点に同じ流れで辿る',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'JSP に表示されてる変数、どこで作られてるか分からなくていつも迷子になっちゃうんだ。',
      },
      {
        role: 'logos',
        line: 'その属性キー名や mvc.command.name で検索すれば、MVCRenderCommand と DisplayContext がすぐ見つかるよ。',
      },
      {
        role: 'ethos',
        line: 'いきなり JSP を書き換える前に、上流の DisplayContext で既に意図した値が作られているか確認する習慣をつけよう。',
      },
    ],
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'm7-s3',
    moduleId: 'm7',
    title: 'Gogo Shell とバンドルライフサイクル',
    subtitle: 'OSGi が今どう認識しているかをコマンド1発で可視化する',
    keyTakeaway:
      'Gogo Shell はデプロイ状態のレントゲン。Active / Resolved / Installed の違いを読めば調査速度が劇的に上がります。',
    diagramType: 'lifecycle',
    diagramTitle: 'OSGi バンドル状態遷移と確認コマンド',
    diagramCaption: 'Host バンドルと Fragment バンドルで正常状態のラベルが異なる点に注意しましょう。',
    diagramItems: [
      {
        id: 'm7-s3-inst',
        label: 'Installed（未解決）',
        sublabel: '依存関係不足で停止',
        badge: 'Warning',
        tone: 'pink',
        detail: '必要パッケージのImport条件や Fragment-Host のバージョン範囲が満たせていません。`diag <bundleId>` で不足理由を表示できます。',
        example: 'diag 1234',
      },
      {
        id: 'm7-s3-res',
        label: 'Resolved（解決済み）',
        sublabel: 'Fragment はここが正常！',
        badge: 'Fragment OK',
        tone: 'peridot',
        detail: '依存解決が完了した状態。通常のOSGiバンドルは開始待ちですが、Fragment は独立したライフサイクルを持たないため Resolved がゴールです。',
        example: 'b <hostBundleId>',
      },
      {
        id: 'm7-s3-act',
        label: 'Active（稼働中）',
        sublabel: 'Host / DynamicInclude はここ',
        badge: 'Service OK',
        tone: 'ultramarine',
        detail: '通常のポートレットや DynamicInclude コンポーネントは Active になっている必要があります。`scr:info` でDS状態も確認可能です。',
        example: 'lb | grep -i custom',
      },
      {
        id: 'm7-s3-ref',
        label: 'refresh（再配線）',
        sublabel: 'Fragment 反映の仕上げ',
        badge: 'Command',
        tone: 'neutral',
        detail: 'すでに Active な Host へ新しい Fragment を後から繋ぐ場合、`refresh <hostBundleId>` でクラスローダとリソースを再結合させます。',
        example: 'refresh 567',
      },
    ],
    bulletPoints: [
      '`lb | grep キーワード` で ID・状態・バージョンを一覧確認できる',
      '`diag <id>` は Unresolved requirement の具体的な原因を返す最強コマンド',
      '本番環境での Gogo Shell 利用はセキュリティ上制限されるため、検証環境での活用を基本とする',
    ],
    codeSnippet: {
      label: 'よく使う Gogo Shell 診断コマンド集',
      language: 'bash',
      code: `# 1. 対象バンドルのIDと状態を確認
lb | grep -i "my-fragment"

# 2. Installed のまま動かない理由を表示
diag 1245

# 3. Host バンドルの詳細と接続済み Fragment を確認
b 567

# 4. Host をリフレッシュして Fragment を再反映
refresh 567`,
    },
    dialogues: [
      {
        role: 'pathos',
        line: 'Fragment が Active にならないから壊れてると思って、半日くらい悩んだことがあるよ…。',
      },
      {
        role: 'logos',
        line: 'あるあるだね。Fragment は Resolved が正解。本当に繋がったかは `b <hostId>` の Fragments 欄を見ると確実だよ。',
      },
      {
        role: 'ethos',
        line: '`diag` と `refresh` の2語を知っているだけで、OSGi デプロイ調査の時間は半分以下に縮まる。',
      },
    ],
    versionNote: 'Liferay 7.4 想定（Gogo Shell / Apache Felix ベース）',
  },
  {
    id: 'm7-s4',
    moduleId: 'm7',
    title: 'work ディレクトリとコンパイル済み JSP キャッシュ',
    subtitle: 'JSP は実行時に Java ソースと .class へ変換されて動く',
    keyTakeaway:
      '古い表示がしつこく残るときやコンパイルエラー行番号を追うときは、work 配下の生成コードが手がかりになります。',
    diagramType: 'layers',
    diagramTitle: 'JSP コンパイル・キャッシュの仕組み',
    diagramCaption: 'Liferay の OSGi JSP は初回アクセス時にコンパイルされ、work ディレクトリに保存されます。',
    diagramItems: [
      {
        id: 'm7-s4-src',
        label: '1. JSP ソース（バンドル内）',
        sublabel: 'META-INF/resources/*.jsp',
        badge: 'Source',
        tone: 'ultramarine',
        level: 0,
        detail: '元の Host と Fragment が合成された結果の JSP リソースが入力になります。',
      },
      {
        id: 'm7-s4-gen',
        label: '2. 生成 Java ソース',
        sublabel: 'work/<bundle-dir>/.../*_jsp.java',
        badge: 'Translate',
        tone: 'peridot',
        level: 1,
        detail: 'Jasper エンジンが JSP と Taglib を Java サーブレットコードへ変換します。スタックトレースの行番号はこのファイル基準です！',
      },
      {
        id: 'm7-s4-cls',
        label: '3. バイトコード（.class）',
        sublabel: 'work/<bundle-dir>/.../*_jsp.class',
        badge: 'Compiled',
        tone: 'neutral',
        level: 2,
        detail: '高速実行のためにキャッシュされます。開発環境で差し替えが反映されないとき、古いクラスが読み続けられる場合があります。',
      },
      {
        id: 'm7-s4-err',
        label: '4. エラー調査と安全なリセット',
        sublabel: '削除は対象フォルダ限定・検証環境のみ',
        badge: 'Caution',
        tone: 'pink',
        level: 3,
        detail: '本番で無造作に全削除すると初回コンパイル遅延が集中します。通常は対象バンドルの再デプロイや refresh を優先します。',
      },
    ],
    bulletPoints: [
      '「view_jsp.java:312」のような例外行番号は元JSPではなく生成済み Java ファイルの行',
      'init.jsp を静的に <%@ include %> している場合、親JSPの再コンパイルが必要になることがある',
      '本番障害時はまずログのスタックトレースから該当 _jsp.java の生成行を確認する',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'JSPは100行しかないのに、エラーログに「312行目」って出てて意味不明だったんだよね。',
      },
      {
        role: 'logos',
        line: 'その312行目は work の中に作られた *_jsp.java の行番号だよ。init.jsp の中身も展開されてるから長くなるんだ。',
      },
      {
        role: 'ethos',
        line: '開発中はともかく、本番で work や osgi/state を丸ごと消す対応は最後の手段。原因を特定してから対処しよう。',
      },
    ],
    versionNote: 'Liferay 7.4 想定（Tomcat / Jasper 環境）',
  },
  {
    id: 'm7-s5',
    moduleId: 'm7',
    title: '実務デバッグ追跡 JSP 読解ラボ',
    subtitle: '不具合調査で実際に見る1枚のJSPを、行ごとに分解してみよう',
    keyTakeaway:
      '「どのオブジェクト・どのURL・どのスロットが怪しいか」を API リファレンスと結び付けながら読めるようになります。',
    diagramType: 'annotated-jsp',
    diagramTitle: 'アノテーション付きJSP読解：障害調査トレース例',
    diagramCaption: 'ハイライトされた行をクリックすると、裏で動くLiferay機能とデバッグ時の着眼点が確認できます。',
    diagramItems: [],
    annotatedJspLines: [
      {
        lineNo: 1,
        code: '<%@ include file="/items/init.jsp" %>',
        badge: 'Include',
        tone: 'neutral',
        title: '共通初期化 JSP の静的取り込み',
        explanation:
          'taglib 宣言や暗黙オブジェクト定義をまとめた init.jsp をコンパイル時に展開します。',
        linkedFeature: 'JSPコンパイル時の依存解決',
        caution: 'init.jsp だけ差し替えても親JSPが再コンパイルされないケースに注意。',
      },
      {
        lineNo: 2,
        code: '<liferay-theme:defineObjects />',
        badge: 'Context',
        tone: 'ultramarine',
        apiRefId: 'tag-theme-define-objects',
        title: 'テーマ系暗黙オブジェクトの注入',
        explanation:
          'themeDisplay・scopeGroupId・permissionChecker などの定番変数をローカル変数として宣言します。',
        linkedFeature: 'リクエストごとのサイト・ユーザー・権限コンテキスト',
      },
      {
        lineNo: 3,
        code: '<portlet:defineObjects />',
        badge: 'Portlet',
        tone: 'ultramarine',
        apiRefId: 'tag-portlet-define-objects',
        title: 'Portlet 系暗黙オブジェクトの注入',
        explanation:
          'renderRequest や liferayPortletResponse を利用可能にします。URL生成や属性取得の土台です。',
        linkedFeature: 'Portlet 3.0 描画コンテキスト',
      },
      {
        lineNo: 4,
        code: '<% String keywords = ParamUtil.getString(renderRequest, "keywords"); %>',
        badge: 'Param',
        tone: 'peridot',
        apiRefId: 'util-param-util',
        title: '描画パラメータの安全な取得',
        explanation:
          'renderRequest から keywords を取り出します。未指定時は空文字が返るため NullPointerException を防げます。',
        linkedFeature: '検索・絞り込み入力の受け取り',
        caution: '値が常に空なら、送信フォームの name 属性や名前空間漏れを確認。',
      },
      {
        lineNo: 5,
        code: '<% ItemDisplayContext dc = (ItemDisplayContext)request.getAttribute("itemDisplayContext"); %>',
        badge: 'Trace',
        tone: 'pink',
        apiRefId: 'util-web-keys',
        title: 'DisplayContext の受け取り（最重要追跡点）',
        explanation:
          '上流の MVCRenderCommand が request に詰めた表示用オブジェクトを受け取ります。ここで null になる場合は上流のCommand未通過を疑います。',
        linkedFeature: 'MVCRenderCommand → JSP のデータ連携',
        caution: '文字列キーのタイポや、Command 経由ではなく直接 JSP を開いている場合に null になります。',
      },
      {
        lineNo: 6,
        code: '<% if (Validator.isNull(keywords)) { %>',
        badge: 'Guard',
        tone: 'peridot',
        apiRefId: 'util-validator',
        title: '空入力の分岐判定',
        explanation:
          'null・空文字・空白のみ・"null" 文字列を一貫して空扱いし、表示分岐を制御します。',
        linkedFeature: '空状態メッセージ / 一覧切り替え',
      },
      {
        lineNo: 7,
        code: '<% String editURL = PortletURLBuilder.createRenderURL(liferayPortletResponse).setMVCRenderCommandName("/items/edit").buildString(); %>',
        badge: 'URL',
        tone: 'ultramarine',
        apiRefId: 'portlet-url-builder',
        title: '遷移先 MVCRenderCommand への URL 生成',
        explanation:
          '次の画面を処理するコマンド名（/items/edit）を指定してURLを生成します。コード追跡ではこの文字列でJava側を検索します。',
        linkedFeature: '画面遷移ルーティング',
      },
      {
        lineNo: 8,
        code: '<p title="<%= HtmlUtil.escapeAttribute(keywords) %>"><%= HtmlUtil.escape(keywords) %></p>',
        badge: 'Security',
        tone: 'peridot',
        apiRefId: 'util-html-util',
        title: '文脈別の XSS エスケープ出力',
        explanation:
          'HTML属性値には escapeAttribute、本文には escape を使い分けて安全に出力しています。',
        linkedFeature: '出力サニタイズ',
      },
      {
        lineNo: 9,
        code: '<liferay-util:dynamic-include key="com.example.items.web#/items/view.jsp#post" />',
        badge: 'Hook',
        tone: 'pink',
        apiRefId: 'tag-liferay-util-dynamic-include',
        title: '外部拡張の差し込みスロット',
        explanation:
          '別バンドルの DynamicInclude がここにHTMLやJSを注入します。見覚えのない表示が出ていたらこの key でソース検索しましょう。',
        linkedFeature: 'DynamicInclude による非破壊拡張',
        caution: '不具合再現時は、まずこの key に登録された全コンポーネントを洗い出すこと。',
      },
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'こうやって1行ずつ紐づけて読むと、見知らぬJSPでも「怪しい場所」が浮かび上がってくるね！',
      },
      {
        role: 'logos',
        line: '特に5行目の属性受け取りと7行目のコマンド名、9行目の dynamic-include は調査の3大アンカーだよ。',
      },
      {
        role: 'ethos',
        line: '「身に覚えのない要素が出た」ときは dynamic-include の key を検索するのが一番速い近道だ。',
      },
    ],
    versionNote: 'Liferay 7.4 想定（オリジナル学習用JSPサンプル）',
  },
  {
    id: 'm7-s6',
    moduleId: 'm7',
    title: '症状別・原因レイヤー早見表',
    subtitle: '本番・検証でよく出会うトラブルを「起きている層」で即座に分類する',
    keyTakeaway:
      'エラーメッセージやHTTPステータスをOSGi・JSP・MVC・セキュリティの各層へ当てはめれば、無駄な調査時間を削れます。',
    diagramType: 'comparison',
    diagramTitle: '典型的な症状と最初に疑うべきレイヤー',
    diagramCaption: '問題が「まだ動いていない層」にあるのか「実行時に落ちた層」にあるのかを切り分けます。',
    diagramItems: [
      {
        id: 'm7-s6-c1',
        label: '画面が変わらない（エラーなし）',
        sublabel: 'OSGi / 配置パス / キャッシュ層',
        group: '静的・解決層',
        badge: 'No Error',
        tone: 'ultramarine',
        detail: 'Fragment 未接続（refresh忘れ）、META-INF/resources 以下のパス違い、古い work キャッシュを確認します。',
      },
      {
        id: 'm7-s6-c2',
        label: 'JasperException / コンパイルエラー',
        sublabel: 'JSP 構文・Taglib・import層',
        group: '静的・解決層',
        badge: 'Compile',
        tone: 'pink',
        detail: 'taglib 宣言漏れ、import クラス不在、Fragment からのパッケージ参照不可（Host側依存不足）を疑います。',
      },
      {
        id: 'm7-s6-c3',
        label: 'NullPointerException（描画時）',
        sublabel: 'MVC / DisplayContext 受け渡し層',
        group: '実行時・ロジック層',
        badge: 'Runtime',
        tone: 'pink',
        detail: 'Command を通らず属性が null、未ログイン時の getUser() が null、fetch 系メソッドの戻り値未チェックが定番です。',
      },
      {
        id: 'm7-s6-c4',
        label: '403 / 権限不足 / アクション無視',
        sublabel: 'セキュリティ・名前空間層',
        group: '実行時・ロジック層',
        badge: 'Security',
        tone: 'peridot',
        detail: 'p_auth トークン欠落、input のポートレット名前空間抜け、PermissionChecker のアクションID相違を確認します。',
      },
    ],
    bulletPoints: [
      '「エラーが出ない不具合」はパス違いや名前空間抜けなど静かに無視される箇所から探す',
      'Fragment 追加後に ClassNotFoundException が出たら Host バンドルの Import-Package 状況を確認',
      'ログレベルを一時的に上げる場合は、調査後に元へ戻すことまで作業計画に入れる',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '403 とかアクション無視って、セキュリティや名前空間の層を見ればよかったんだね！',
      },
      {
        role: 'logos',
        line: 'そう。症状を4つの箱に分けるだけで、読むべきログと叩くべきコマンドが一気に絞り込めるよ。',
      },
      {
        role: 'ethos',
        line: 'トラブルシューティングのコツは知識量より「切り分けの順番」だ。慌てず層を1つずつ確認していこう。',
      },
    ],
    versionNote: 'Liferay 7.4 想定',
  },
];
