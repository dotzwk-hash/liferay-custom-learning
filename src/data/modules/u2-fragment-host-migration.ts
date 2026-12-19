import type { SlideItem } from '../../types/content';

export const U2_SLIDES: SlideItem[] = [
  {
    id: 'u2-s1',
    moduleId: 'u2',
    title: 'Fragment-Host バージョンズレによる「サイレント無効化」判定',
    subtitle: 'ビルドは成功しているのに、画面を見ると自社カスタムが消えている現象',
    keyTakeaway:
      'JSP Fragmentが適用されない時は画面ではなくOSGiの状態を見る。Resolved でなければ、ほぼ確実にホスト側のバージョン不一致が原因。',
    diagramType: 'decision',
    diagramTitle: 'サイレント無効化の切り分け判定フロー',
    diagramCaption:
      '起点の質問と各分岐をクリックして、確認すべきGogo Shell出力と対処手順を確認しましょう。',
    diagramItems: [
      {
        id: 'u2-s1-q',
        label: '新環境でカスタム画面が反映されない？',
        sublabel: 'エラー画面が出ず標準JSPのまま表示される',
        badge: '起点',
        tone: 'ultramarine',
        detail:
          'まずブラウザ上で500エラーが出ていなくても安心できません。Fragmentがホストにアタッチできていない場合、OSGiはエラーを画面に出さず標準バンドルのJSPをそのまま描画します。',
      },
      {
        id: 'u2-s1-installed',
        label: 'Installed 状態（未解決）',
        sublabel: 'bundle-version 不一致が濃厚',
        badge: '最頻出原因',
        tone: 'pink',
        detail:
          'Gogo Shell の `diag <fragment-id>` で `Unresolved requirement: osgi.wiring.host` が出ていれば確定です。ホストバンドルの新バージョンに対して bnd.bnd の指定が古いか狭すぎます。',
        example: '確認：b <host-id> で新 Bundle-Version を控えて整合させる',
      },
      {
        id: 'u2-s1-resolved',
        label: 'Resolved なのに未反映',
        sublabel: 'パス誤り・JSPコンパイルキャッシュ残留',
        badge: '別原因',
        tone: 'peridot',
        detail:
          'Fragmentが正しくホストへ結合されている（Fragmentは Active ではなく Resolved が正常）のに表示が変わらない場合は、META-INF/resources 内のパス違い、標準側の分割・リネーム、または work/ キャッシュ残留を疑います。',
      },
      {
        id: 'u2-s1-missing',
        label: '一覧にそもそも無い',
        sublabel: 'デプロイ先・MANIFEST破損を確認',
        badge: '配置ミス',
        tone: 'neutral',
        detail:
          'lb で検索しても出てこない場合は、osgi/modules 等への配置漏れ、あるいは起動ログ上のバンドル読み込みエラーを確認してください。',
      },
    ],
    bulletPoints: [
      'Fragmentは「Resolved」が正常状態（Activeにはならない）。「Installed」なら未適用。',
      '画面が普通に見えていること自体は、カスタムが効いている証拠にならない。',
      'まず `lb` と `diag` でホスト結合の事実を確かめてから、JSPの中身を疑う。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'デプロイも成功してエラーも出ていないのに、画面が標準に戻ってて背筋が凍りました…。',
      },
      {
        role: 'logos',
        line: 'それが「サイレント無効化」です。Fragmentは結合できなくても画面は標準で動きます。',
      },
      {
        role: 'ethos',
        line: '画面を眺めて悩む前にGogo Shellを開け。30秒で原因が白黒つくぞ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u2-s2',
    moduleId: 'u2',
    title: 'bnd.bnd のバージョン指定戦略：ピン留め vs レンジ指定',
    subtitle: '「安全に止める」設計か、「パッチ追従しやすい」設計かを意図して選ぶ',
    keyTakeaway:
      '完全ピン留めは意図しないJSP混在を防ぐ反面、毎回手動更新が必要。レンジ指定は必ずマージ検証とセットで運用する。',
    diagramType: 'comparison',
    diagramTitle: 'Fragment-Host bundle-version 指定方針の比較',
    diagramCaption:
      '2つの指定方式をクリックして、パッチ更新時の挙動と運用上のトレードオフを比べましょう。',
    diagramItems: [
      {
        id: 'u2-s2-pin-safe',
        label: '完全ピン留め（推奨しやすい）',
        sublabel: 'bundle-version="[x.y.z,x.y.z]"',
        badge: '安全重視',
        group: '完全ピン留め',
        tone: 'peridot',
        detail:
          '特定のホストバンドルバージョンにのみ結合させる運用です。パッチ更新でホストのバージョンが上がれば一時的に外れるため、「未検証のまま古いJSPが動き続ける」事故（セキュリティ巻き戻し）を検知しやすくなります。',
        example: 'Fragment-Host: com.example.web;bundle-version="[x.y.z,x.y.z]"\n※実環境の b <host-id> で確認した完全一致レンジを指定',
      },
      {
        id: 'u2-s2-pin-cost',
        label: '更新のたびに追従作業が発生',
        sublabel: '検証漏れがサイレント無効化になる',
        badge: '注意点',
        group: '完全ピン留め',
        tone: 'neutral',
        detail:
          '毎回新環境のホストバージョンを調べて bnd.bnd を更新・再ビルドする必要があります。更新し忘れて本番へ出ると、カスタム画面が標準へ戻るリスクがあります。',
      },
      {
        id: 'u2-s2-range-ease',
        label: 'レンジ指定（範囲指定）',
        sublabel: '例：[x.y.0,x.y+1.0)',
        badge: '追従性',
        group: 'レンジ指定',
        tone: 'ultramarine',
        detail:
          'マイナーバージョン互換の範囲であれば自動的にホストへ結合し続ける書き方です。なお bnd.bnd で bundle-version="x.y.z" とだけ書くと「x.y.z 以上」という下限のみの指定になる点に注意が必要です。',
        example: '※ "x.y.z" 単体は上限なし（>= x.y.z）の意味になるため誤解しやすい',
      },
      {
        id: 'u2-s2-range-risk',
        label: '未マージの古いJSPが動き続ける',
        sublabel: 'サイレントなセキュリティ巻き戻し',
        badge: '危険',
        group: 'レンジ指定',
        tone: 'pink',
        detail:
          '上限なしの指定や広いレンジを使うと、.33 へ上げても古い .5 由来のJSPがエラーなく結合され続けてしまいます。見た目も動くため、セキュリティ修正が消えたことに気づけません。',
      },
    ],
    bulletPoints: [
      'OSGiでは `bundle-version="x.y.z"` 単体は「完全一致」ではなく「x.y.z 以上（上限なし）」の意味。',
      'セキュリティ回帰を防ぐなら、厳密一致 `[x.y.z,x.y.z]` で毎パッチ必ず3-Way検証を通す運用が堅い。',
      'どちらの方針でも、CIや移行チェックリストでホストのバージョン一致を必ず自動・手動確認する。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'えっ、`bundle-version="x.y.z"` って完全一致じゃなくて「以上」の意味なんですか！？',
      },
      {
        role: 'logos',
        line: 'はい、OSGi仕様では下限のみ指定です。完全一致は `[x.y.z,x.y.z]` のように角括弧で書きます。',
      },
      {
        role: 'ethos',
        line: '「自動で見事に繋がる」は、裏を返せば「古いJSPが黙って居座る」ということでもあるぞ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u2-s3',
    moduleId: 'u2',
    title: 'build.gradle / target.platform.version / Import-Package 整合',
    subtitle: 'bnd.bnd だけ直しても、ビルド設定と実行時バージョンがズレれば失敗する',
    keyTakeaway:
      'Workspaceの target.platform.version、build.gradle の依存指定、生成MANIFESTの Import-Package の3層を揃える。',
    diagramType: 'layers',
    diagramTitle: 'バージョン整合を確認する3つの設定レイヤー',
    diagramCaption:
      '上から順にクリックして、.5 → .33 移行で見直すべきポイントを整理しましょう。',
    diagramItems: [
      {
        id: 'u2-s3-l1',
        label: 'gradle.properties（Target Platform）',
        sublabel: 'liferay.workspace.product / target.platform.version',
        badge: '基準層',
        level: 1,
        tone: 'ultramarine',
        detail:
          'Liferay Workspace 全体の基準バージョンを決める最上位設定です。ここを 2024.Q1.33 相当へ揃えることで、compileOnly の解決バージョンやBOMが一貫して切り替わります。',
        example: '# 環境・リリース情報で正確な製品キーを確認して更新\nliferay.workspace.product=dxp-2024.q1.33',
      },
      {
        id: 'u2-s3-l2',
        label: 'build.gradle（モジュール依存宣言）',
        sublabel: 'release.dxp.api / compileOnly',
        badge: '依存層',
        level: 2,
        tone: 'peridot',
        detail:
          '個別モジュールの build.gradle に古い固定バージョンがハードコードされていないか確認します。可能な限り Target Platform（release.dxp.api 等）に依存バージョンを委ねます。',
        example: 'compileOnly group: "com.liferay.portal", name: "release.dxp.api"',
      },
      {
        id: 'u2-s3-l3',
        label: 'bnd.bnd と生成 MANIFEST.MF',
        sublabel: 'Fragment-Host / Import-Package / 必須能力',
        badge: '実行層',
        level: 3,
        tone: 'pink',
        detail:
          'ビルド後のJAR内の `META-INF/MANIFEST.MF` を開き、意図しない広い Import-Package レンジや古いバージョン制約、不要な依存が混入していないかを確認します。',
        example: 'Fragment-Host がホストバンドルと整合し、Import-Package も新環境で解決可能であること',
      },
    ],
    bulletPoints: [
      '「ビルドは .5 のまま、本番ランタイムだけ .33」という不整合を絶対に作らない。',
      '個別 build.gradle に残った古いハードコードバージョンは移行前に棚卸しする。',
      'Fragmentはホスト側のパッケージ可視性に依存するため、生成された MANIFEST.MF の確認が効く。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'bnd.bnd だけ書き換えたら、ビルドしたJARのMANIFESTに別の古いバージョンが残っていました。',
      },
      {
        role: 'logos',
        line: 'WorkspaceのTarget Platformやbuild.gradleの固定指定から自動算出されるからです。',
      },
      {
        role: 'ethos',
        line: 'ソースだけでなく、出来上がったJARのMANIFEST.MFを最後に見る癖をつけておけ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u2-s4',
    moduleId: 'u2',
    title: 'META-INF/resources の分割・リネーム・init.jsp 変更追跡',
    subtitle: '「同じファイル名があるか」だけでなく、モジュール内のinclude構造変化も追う',
    keyTakeaway:
      'パッチ累積ではサブJSPの分割・リネームや init.jsp のimport整理が起きやすい。ディレクトリ単位でツリーを比較する。',
    diagramType: 'tree',
    diagramTitle: 'JSPモジュール構造変化の追跡ツリー',
    diagramCaption:
      '各ノードをクリックして、3-Way比較時に見落としやすい構造変化パターンを確認しましょう。',
    diagramItems: [
      {
        id: 'u2-s4-root',
        label: 'META-INF/resources/',
        sublabel: '.5 と .33 のファイル一覧をDiff',
        badge: '比較起点',
        level: 1,
        tone: 'ultramarine',
        detail:
          '単一JSPだけでなく、展開したディレクトリ全体のファイルリストを `diff -qr` 等で比較します。追加・削除・リネームされたJSPがないかを真っ先に把握します。',
        example: 'diff -qr base-q1-5/META-INF/resources stock-q1-33/META-INF/resources',
      },
      {
        id: 'u2-s4-init',
        label: 'init.jsp の宣言変更',
        sublabel: 'import / taglib / 共通変数',
        badge: '全画面影響',
        level: 2,
        tone: 'pink',
        detail:
          'init.jsp 内のimport追加・削除、変数名の変更、Taglib宣言の変更は、それを include する全JSPへ波及します。旧 init.jsp を残すと他画面が500エラーになることもあります。',
      },
      {
        id: 'u2-s4-split',
        label: 'サブJSPの分割・移動',
        sublabel: 'include パス変更の追跡',
        badge: '要注意',
        level: 2,
        tone: 'peridot',
        detail:
          '肥大化した view.jsp の一部が別サブJSPへ切り出された場合、自社Fragmentの古い view.jsp だけ残すと、切り出し先に入った標準の修正が丸ごと抜け落ちます。',
      },
      {
        id: 'u2-s4-rename',
        label: 'リネーム・廃止JSP',
        sublabel: '誰も呼ばない「幽霊JSP」',
        badge: '死にファイル',
        level: 2,
        tone: 'neutral',
        detail:
          '標準側でファイル名が変更された場合、旧ファイル名で上書きした自社Fragmentはエラーも出さず一度も実行されない「幽霊JSP」になります。',
      },
    ],
    bulletPoints: [
      '対象ファイル単体ではなく、まず `META-INF/resources/` 全体の差分一覧を眺める。',
      '新標準側でinclude先が増えていたら、自社のFragment側にも同じ構造変更を反映する。',
      '標準から消えたJSPをそのまま上書きし続けていないか（幽霊JSP）を必ず確認する。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '上書きしたJSPがエラーもなく動いてないと思ったら、標準側が別ファイルに分割されてました！',
      },
      {
        role: 'logos',
        line: 'ディレクトリ単位でファイル一覧を先に比較すれば、分割やリネームはすぐ見つかります。',
      },
      {
        role: 'ethos',
        line: '特に init.jsp の変更は影が薄いのに破壊力は最大だ。必ずセットで目を通しておけ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u2-s5',
    moduleId: 'u2',
    title: 'Gogo Shell での移行確認パイプライン',
    subtitle: '「デプロイできた」を思い込みから事実へ変える4コマンド確認',
    keyTakeaway:
      '移行検証のOSGi確認は `lb` → `b <host-id>` → `diag <fragment-id>` → 必要時 `refresh <host-id>` の順で迷わず確認する。',
    diagramType: 'pipeline',
    diagramTitle: 'Gogo Shell OSGi 確認手順',
    diagramCaption:
      '各ステップをクリックして、コマンド例と正常時の読み取り方を確認しましょう。',
    diagramItems: [
      {
        id: 'u2-s5-lb',
        label: 'lb（状態確認）',
        sublabel: 'Host と Fragment のID取得',
        badge: 'STEP 1',
        tone: 'ultramarine',
        detail:
          'ホストバンドルと自社Fragmentの Bundle ID と現在の状態を確認します。ホストが Active、Fragmentが Resolved になっていればまず第一関門通過です。',
        example: 'lb -s | grep <bundle-name-or-fragment>',
      },
      {
        id: 'u2-s5-b',
        label: 'b <host-id>',
        sublabel: 'Hostのバージョンと結合確認',
        badge: 'STEP 2',
        tone: 'peridot',
        detail:
          'ホストバンドルの詳細を表示し、実環境の Bundle-Version と、Wired fragments 欄に自社Fragmentが表示されているかを確認します。',
        example: 'b <host-id>',
      },
      {
        id: 'u2-s5-diag',
        label: 'diag <fragment-id>',
        sublabel: '未解決要件の特定',
        badge: 'STEP 3',
        tone: 'pink',
        detail:
          'Fragmentが Installed のままなら `diag` を実行し、どの要件（例：osgi.wiring.host やパッケージバージョン）が不足しているのかを正確に特定します。',
        example: 'diag <fragment-id>',
      },
      {
        id: 'u2-s5-refresh',
        label: '必要時 refresh',
        sublabel: 'Hostの再ワイヤリング実行',
        badge: 'STEP 4',
        tone: 'neutral',
        detail:
          'Fragmentを後から配置・差し替えしたのにホストへ再結合されない場合は、ホストバンドルに対して `refresh` を実行し、再び `b <host-id>` で結合を確認します。',
        example: 'refresh <host-id>',
      },
    ],
    bulletPoints: [
      'Gogo Shell で確認すべきは「ID」「状態（Active/Resolved）」「バージョン」「ワイヤリング」の4点。',
      'Fragmentは `Resolved` が正常。`Active` にならなくても異常ではない。',
      'パッチ適用後の初回検証では、全JSP Fragmentの一覧結果をエビデンスとして保存する。',
    ],
    codeSnippet: {
      label: 'Gogo Shell 確認コマンドのテンプレート',
      language: 'bash',
      code: `# 1. 対象ホストとFragmentのID・状態を確認
lb -s | grep <target-module>
# 2. ホストの実バージョンとアタッチ済みFragmentを確認
b <host-id>
# 3. Resolvedになっていない場合は不足要件を表示
diag <fragment-id>
# 4. 差し替え直後で未再結合の場合のみホストをrefresh
refresh <host-id>`,
    },
    dialogues: [
      {
        role: 'pathos',
        line: 'Gogo Shellってコマンドが多くて怖かったんですが、この4つならすぐ覚えられそうです！',
      },
      {
        role: 'logos',
        line: '日常の移行確認はこの4つでほぼ完結します。diag がエラー文をそのまま教えてくれますよ。',
      },
      {
        role: 'ethos',
        line: '「多分当たっている」で次工程へ進めるな。b の出力でホストとの結合を目視しろ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
];
