import type { SlideItem } from '../../types/content';

export const U1_SLIDES: SlideItem[] = [
  {
    id: 'u1-s1',
    moduleId: 'u1',
    title: 'なぜ .5 → .33（同一LTS内）でもJSPフックが壊れるのか',
    subtitle: 'マイナー差と油断せず「28パッチ分の累積差分」として向き合う',
    keyTakeaway:
      '同一LTS内のパッチ更新でも、OSGi Fragmentで上書きしたJSPは自動マージされず、標準側の修正がすべて無効化・衝突し得る。',
    diagramType: 'comparison',
    diagramTitle: 'パッチ更新への認識ギャップ比較',
    diagramCaption:
      '各カードをクリックして、「思い込み」と「実際のOSGi Fragmentの挙動」を比較しましょう。',
    diagramItems: [
      {
        id: 'u1-s1-myth-compat',
        label: '同一LTSだから互換で安心？',
        sublabel: '「パッチ更新＝軽微」という誤解',
        badge: '誤解',
        group: '思い込み',
        tone: 'pink',
        detail:
          '2024.Q1.5 から 2024.Q1.33 の間には数十回分の累積修正が含まれます。Java APIの後方互換が保たれても、JSPマークアップ・内部DisplayContext呼び出し・init.jspのimport整理は変わることがあります。',
        example: '「ビルドが通ったからJSPも大丈夫」は最も危険な判断',
      },
      {
        id: 'u1-s1-myth-auto',
        label: '標準の修正は自動で入る？',
        sublabel: '上書きファイルへの期待',
        badge: '誤解',
        group: '思い込み',
        tone: 'pink',
        detail:
          'JSP Fragment（OSGi Fragment）は標準JAR内の同名JSPを丸ごと差し替えます。Gitの3-Wayマージのように標準の修正と自社改変を自動合成してくれる仕組みはありません。',
      },
      {
        id: 'u1-s1-fact-bundle',
        label: 'バンドルバージョンがズレる',
        sublabel: 'FragmentがResolvedにならないリスク',
        badge: '現実',
        group: '実際の挙動',
        tone: 'ultramarine',
        detail:
          'パッチ更新でホストバンドルの Bundle-Version が上がると、bnd.bnd の Fragment-Host 指定範囲から外れる場合があります。エラー画面が出ず標準JSPへ戻る「サイレント無効化」が典型事故です。',
        example: 'Fragment-Host: com.example.web;bundle-version="x.y.z"',
      },
      {
        id: 'u1-s1-fact-security',
        label: 'セキュリティ修正が上書きで消える',
        sublabel: '古いJSPの丸ごと再デプロイ',
        badge: '最重大',
        group: '実際の挙動',
        tone: 'peridot',
        detail:
          '旧 .5 由来のJSPをそのまま新 .33 へ乗せ替えると、新標準JSPに入ったXSSエスケープ強化・CSRFトークン検証・権限チェック追加が丸ごと巻き戻されます。',
      },
    ],
    bulletPoints: [
      '「.5 → .33」は1回の更新ではなく、28パッチ分の累積差分として検証する。',
      'Fragmentはファイル単位の丸ごと置換であり、標準のJSP修正は自動マージされない。',
      'コンパイルが通っても「サイレント無効化」と「セキュリティ巻き戻し」は起きる。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '同じ2024.Q1 LTS同士なのに、JSPフックってそんなに壊れるものなんですか…？',
      },
      {
        role: 'logos',
        line: 'JSPは丸ごと差し替わるため、28パッチ分の標準修正が全部スキップされてしまいます。',
      },
      {
        role: 'ethos',
        line: '「同一LTSだから大丈夫」と油断した現場ほど、本番で静かな巻き戻しを踏むぞ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u1-s2',
    moduleId: 'u1',
    title: '2-Way比較の罠 vs 3-Wayマージの本質',
    subtitle: '「旧標準 .5」を共通祖先に置かないと、どちらの変更か判断できない',
    keyTakeaway:
      '「旧カスタム」と「新標準 .33」の2ファイルだけ見比べると改変意図が消える。必ず旧標準 .5 を加えた3点比較でマージする。',
    diagramType: 'venn',
    diagramTitle: '3-Wayマージを構成する3つの基準ファイル',
    diagramCaption:
      '3つの円をクリックして、それぞれの役割と2-Way比較で失われる情報を確認しましょう。',
    diagramItems: [
      {
        id: 'u1-s2-base',
        label: '旧標準 .5',
        sublabel: '共通祖先（Base）',
        badge: '必須基準',
        tone: 'neutral',
        detail:
          'カスタマイズを始めた時点のLiferay標準JSPです。これがあることで初めて、「どの行が自社で追加・変更されたか」と「どの行が .33 側で修正されたか」を機械的に分離できます。',
        example: 'git merge-file ours.jsp base-q1-5.jsp theirs-q1-33.jsp',
      },
      {
        id: 'u1-s2-ours',
        label: '旧カスタム',
        sublabel: '自社改変（Ours）',
        badge: '現行資産',
        tone: 'pink',
        detail:
          '現在稼働しているFragment内のJSPです。旧標準 .5 との差分こそが「本来残すべき自社要件」であり、逆に .5 と同じ行はすべて新標準 .33 の変更に追従させる対象です。',
      },
      {
        id: 'u1-s2-theirs',
        label: '新標準 .33',
        sublabel: '移行先（Theirs）',
        badge: '新ベース',
        tone: 'peridot',
        detail:
          '移行先環境の標準JARから抽出した最新JSPです。セキュリティ強化・アクセシビリティ改善・内部API整理が含まれているため、原則としてこれを土台（ベース）にします。',
      },
    ],
    bulletPoints: [
      '2-Way比較（旧カスタム vs .33）では「自社改変」と「標準の巻き戻し」が見分けられない。',
      '旧標準 .5 を共通祖先（Base）に置けば、変更の由来を1行単位で切り分けられる。',
      '移行時は「.5を保管していなかった」と気づくケースが多いため、早期に旧JARを確保する。',
    ],
    codeSnippet: {
      label: '3-Way差分を確認する基本コマンド例',
      language: 'bash',
      code: `# 例：共通祖先(base)を挟んで3ファイル間の差分・衝突箇所を可視化
git merge-file -p \\
  custom-q1-5/view.jsp \\
  base-q1-5/view.jsp \\
  stock-q1-33/view.jsp > merged/view.jsp`,
    },
    dialogues: [
      {
        role: 'pathos',
        line: '旧カスタムと新標準 .33 を並べたら真っ赤な差分で、どっちを残すか迷子に…。',
      },
      {
        role: 'logos',
        line: '旧標準 .5 を共通祖先に挟む3-Wayなら、「自社改変」と「公式修正」が即座に分離します。',
      },
      {
        role: 'ethos',
        line: '比較の前にまず3点揃える。これがJSP移行のスピードと安全性を決める鉄則だ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u1-s3',
    moduleId: 'u1',
    title: 'モジュール内標準JSPの抽出パイプライン',
    subtitle: '推測やネット検索に頼らず、対象環境の標準JARから一次情報を抜き出す',
    keyTakeaway:
      '3-Wayマージの出発点は「対象環境の .5 と .33 の実物JAR」から META-INF/resources を正確に展開すること。',
    diagramType: 'pipeline',
    diagramTitle: '標準JSP抽出から3-Way Diffまでの4ステップ',
    diagramCaption:
      '各ステップをクリックして、確認すべきファイルパスや注意点を見てみましょう。',
    diagramItems: [
      {
        id: 'u1-s3-identify',
        label: '対象バンドル特定',
        sublabel: 'bnd.bnd の Fragment-Host',
        badge: 'STEP 1',
        tone: 'ultramarine',
        detail:
          '自社の各JSP Fragmentモジュールの bnd.bnd を開き、Fragment-Host に書かれた Bundle-SymbolicName と対象JSPの相対パスを一覧化します。',
        example: 'Fragment-Host: <host-bundle-symbolic-name>',
      },
      {
        id: 'u1-s3-jar',
        label: '両JARを取得',
        sublabel: '.5 と .33 の実物バンドル',
        badge: 'STEP 2',
        tone: 'ultramarine',
        detail:
          '移行元（2024.Q1.5）と移行先（2024.Q1.33）の環境またはLPKG/キャッシュ/Mavenリポジトリから、同じ SymbolicName の標準JARを両方取得し、ファイル名にバージョンを付けて保管します。',
      },
      {
        id: 'u1-s3-extract',
        label: 'resourcesを展開',
        sublabel: 'META-INF/resources/',
        badge: 'STEP 3',
        tone: 'peridot',
        detail:
          'JARはZIP形式なので展開し、META-INF/resources/ 配下から対象JSPだけでなく関連する init.jsp や include 先のサブJSPもセットで取り出します。',
        example: 'unzip <host-bundle>.jar "META-INF/resources/*" -d base-q1-5/',
      },
      {
        id: 'u1-s3-diff',
        label: '3-Way Diff実行',
        sublabel: '標準間差分＋自社改変差分',
        badge: 'STEP 4',
        tone: 'pink',
        detail:
          'まず「旧標準 .5 vs 新標準 .33」で標準側に変更があるかを確認します。変更ゼロならFragment-Host確認中心、変更ありなら3-Wayツールで精査します。',
      },
    ],
    bulletPoints: [
      '対象JSPだけでなく、先頭で include している init.jsp も必ず同時に抽出する。',
      'まず「.5 vs .33」の2点比較を行うと、そもそも競合しない軽量JSPを即座に選別できる。',
      '抽出したJARバージョンとSHAハッシュや取得元を台帳に残し、再現性を確保する。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '標準のJSPってどこに置いてあるのか分からず、毎回探すのに時間がかかっていました。',
      },
      {
        role: 'logos',
        line: '対象バンドルJARの中の META-INF/resources 配下にあります。ZIPとして展開するだけです。',
      },
      {
        role: 'ethos',
        line: 'ネット上の別バージョンのソースは絶対に見るな。必ず対象環境のJARを一次情報にしろ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u1-s4',
    moduleId: 'u1',
    title: '移行対象JSPの難易度・リスク 2×2トリアージ',
    subtitle: '全JSPに同じ工数をかけず、「危険な箇所」へレビュー時間を集中する',
    keyTakeaway:
      'init.jsp変更・セキュリティ関連・認証/入力画面は最優先で精査し、文言調整だけの軽量JSPは撤去や代替も検討する。',
    diagramType: 'matrix',
    diagramTitle: 'JSP移行トリアージ・マトリクス',
    diagramCaption:
      '4象限をクリックして、該当するJSPの特徴と推奨アプローチを確認しましょう。',
    diagramItems: [
      {
        id: 'u1-s4-q1',
        label: '最優先：全面精査・再検証',
        sublabel: '標準差分大 × 業務/安全リスク高',
        badge: '最優先',
        group: '高リスク',
        tone: 'pink',
        detail:
          'init.jsp の大規模上書き、フォーム送信・権限判定・HtmlUtil出力を含む画面、.33 側でセキュリティ関連の修正が入ったJSPが該当します。複数名でのレビューと回帰テストを必須にします。',
        example: '認証・管理・ファイル操作・ユーザー入力描画系JSP',
      },
      {
        id: 'u1-s4-q2',
        label: '標準追従：機械的マージ＋確認',
        sublabel: '標準差分大 × 自社改変は軽微',
        badge: '追従中心',
        group: '高変更量',
        tone: 'ultramarine',
        detail:
          '自社改変がCSSクラス追加や1行のラベル変更程度なのに標準側が大きく変わったケースです。.33新標準をベースに、最小限の自社変更だけを手作業で移植します。',
      },
      {
        id: 'u1-s4-q3',
        label: '慎重確認：テスト重点で継続',
        sublabel: '標準差分小 × 業務クリティカル',
        badge: '重点確認',
        group: '低変更量',
        tone: 'neutral',
        detail:
          'JSP自体はほぼ変わっていなくても、裏側のDisplayContextや権限仕様が変わっている可能性があります。Fragment-Host整合と画面操作の重点テストを行います。',
      },
      {
        id: 'u1-s4-q4',
        label: '撤去候補：代替方式へ移行',
        sublabel: '標準差分小 × 改変価値が小さい',
        badge: '削減チャンス',
        group: '低リスク',
        tone: 'peridot',
        detail:
          '文言変更・非表示化・軽微なスタイル調整だけのためにJSPを丸ごと上書きしている場合です。言語キー、CSS/Client Extension、DynamicInclude等で置換し、将来の負債を減らします。',
      },
    ],
    bulletPoints: [
      '「.5 vs .33 の差分サイズ」と「セキュリティ/業務影響度」の2軸で優先順位を決める。',
      'init.jsp の上書きは影響範囲が全画面に及ぶため、無条件で最優先カテゴリに入れる。',
      '移行のタイミングは、不要なJSP Fragmentを棚卸し・撤去できる最良の機会でもある。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '上書きJSPが30ファイルもあって、全部を同じ熱量で見ていたら終わりそうにないです…。',
      },
      {
        role: 'logos',
        line: 'まず「標準差分が大きい」「セキュリティ・権限に近い」の2軸で4象限に振り分けましょう。',
      },
      {
        role: 'ethos',
        line: '削れるフックはここで削る。保守対象の数を減らすことも立派なアップグレード成果だ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u1-s5',
    moduleId: 'u1',
    title: '1モジュール分のJSP移行作業サイクル',
    subtitle: '抽出から棚卸し記録までを型化し、複数モジュールを漏れなく回す',
    keyTakeaway:
      '1モジュールごとに「棚卸し → 抽出/比較 → 最小マージ → OSGi/画面検証 → 台帳記録」を完結させると手戻りが激減する。',
    diagramType: 'lifecycle',
    diagramTitle: 'JSP Fragment 移行の5ステップサイクル',
    diagramCaption:
      '円周上の各ステップをクリックして、完了条件（Exit Criteria）を確認しましょう。',
    diagramItems: [
      {
        id: 'u1-s5-inv',
        label: '1. 棚卸し',
        sublabel: 'HostとJSP一覧化',
        badge: '準備',
        tone: 'neutral',
        detail:
          '対象モジュールの bnd.bnd、上書きJSPパス、改変理由（誰が何のために変えたか）を確認し、代替手段で撤去できないか先に判断します。',
      },
      {
        id: 'u1-s5-diff',
        label: '2. 抽出・比較',
        sublabel: '.5/.33と3-Way',
        badge: '分析',
        tone: 'ultramarine',
        detail:
          '両バージョンの標準JARから対象JSPと関連 init.jsp を抽出し、標準間差分（.5 vs .33）と自社差分（.5 vs カスタム）を分離して記録します。',
      },
      {
        id: 'u1-s5-merge',
        label: '3. 最小マージ',
        sublabel: '.33へ自社差分移植',
        badge: '実装',
        tone: 'peridot',
        detail:
          '.33新標準JSPをベースに自社改変の最小差分のみを移植し、bnd.bnd の Fragment-Host バージョンと build.gradle の依存整合を合わせます。',
      },
      {
        id: 'u1-s5-verify',
        label: '4. 検証',
        sublabel: 'Gogo・ログ・UI',
        badge: '確認',
        tone: 'pink',
        detail:
          'キャッシュクリア後にデプロイし、Gogo ShellでのResolved確認、初回アクセス時のJSPコンパイルエラー有無、権限・ロケール別UI、セキュリティ回帰を確認します。',
      },
      {
        id: 'u1-s5-log',
        label: '5. 台帳記録',
        sublabel: '次回更新の資産化',
        badge: '定着',
        tone: 'ultramarine',
        detail:
          '採用したベースJARバージョン、保持した自社改変の理由、撤去可否のメモ、検証結果を台帳に残します。次回のパッチ更新（例：将来のQ1更新）が圧倒的に楽になります。',
      },
    ],
    bulletPoints: [
      '全モジュールをまとめてマージせず、1モジュール完結でビルド・検証まで回す。',
      'ステップ3で「旧カスタムに .33 の修正を貼る」のではなく「.33 に最小移植」を徹底する。',
      'ステップ5の台帳記録があるだけで、次回アップデート時の調査工数を大幅に短縮できる。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '何から手を付けて、どこまでやったら完了なのかがハッキリ見えて安心しました！',
      },
      {
        role: 'logos',
        line: 'この5ステップを1モジュール単位で回せば、進捗もリスクも常に可視化できます。',
      },
      {
        role: 'ethos',
        line: '最後の台帳記録をサボると、次のパッチ更新でまた同じ調査をやり直す羽目になるぞ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
];
