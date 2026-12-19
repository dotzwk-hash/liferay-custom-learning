import type { SlideItem } from '../../types/content';

export const U4_SLIDES: SlideItem[] = [
  {
    id: 'u4-s1',
    moduleId: 'u4',
    title: '最悪の事故「セキュリティ修正の巻き戻し（Regression）」の構造',
    subtitle: '本体にパッチを当てたのに、上書きJSPだけが脆弱なまま残るサイレント事故',
    keyTakeaway:
      'パッチ適用で本体JARが更新されても、旧JSP Fragmentが残っていれば「更新したつもり」のまま脆弱性が再発し得る。',
    diagramType: 'comparison',
    diagramTitle: 'パッチ適用済み環境で起きる2つの状態',
    diagramCaption:
      '左右を比較して、表面上の稼働確認だけでは見抜けないセキュリティ巻き戻しの怖さを押さえましょう。',
    diagramItems: [
      {
        id: 'u4-s1-vuln-core',
        label: '本体は .33 へ更新済み（安心感）',
        sublabel: 'コントロールパネル上は最新表示',
        badge: '落とし穴',
        group: '巻き戻し発生状態',
        tone: 'neutral',
        detail:
          'サーバー管理画面やリリース番号を見ると確かに 2024.Q1.33 が稼働しており、自動スキャンや報告書上も「パッチ適用完了」と誤認しやすい状態です。',
      },
      {
        id: 'u4-s1-vuln-jsp',
        label: '上書きJSPだけ .5 の旧コード',
        sublabel: 'escape・CSRF・権限検証が欠落',
        badge: '最重大事故',
        group: '巻き戻し発生状態',
        tone: 'pink',
        detail:
          'レンジ指定や単純コピーで古い .5 由来のJSPが .33 ホストへ結合された結果、公式パッチで修正されたXSS・オープンリダイレクト・CSRF・権限チェック不備が局所的に復活します。',
        example: '通常操作では全くエラーが出ないため、脆弱性診断や事故まで発覚しない',
      },
      {
        id: 'u4-s1-safe-merge',
        label: '.33 標準ベースで3-Wayマージ完了',
        sublabel: '安全修正を取り込んだ上で自社差分を移植',
        badge: '健全状態',
        group: '安全に統合された状態',
        tone: 'peridot',
        detail:
          '旧標準 .5 を共通祖先として比較し、.33 側のセキュリティ関連修正をすべて取り込んだ上で自社改変を最小移植します。標準と同じ保護水準が維持されます。',
      },
      {
        id: 'u4-s1-safe-audit',
        label: 'エビデンス付きで回帰レビュー済み',
        sublabel: 'diff結果・診断・テスト記録を保存',
        badge: '説明責任',
        group: '安全に統合された状態',
        tone: 'ultramarine',
        detail:
          '「どのJSPをどの基準でマージしたか」と「セキュリティ差分が落ちていないこと」を台帳とPRレビューで証明できる状態にし、監査や問い合わせにも即答できるようにします。',
      },
    ],
    bulletPoints: [
      '「本体パッチを当てた＝全画面が安全になった」ではない。JSP Fragmentは別枠で確認する。',
      '通常機能テスト（正常系クリック）だけではXSSやCSRFの巻き戻しをほぼ検知できない。',
      'セキュリティ観点の差分レビューを、移行のリリースゲートに必ず組み込む。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '管理画面が .33 になってるのに、1枚の上書きJSPのせいで穴が開いたままになるなんて怖すぎる…。',
      },
      {
        role: 'logos',
        line: 'はい、しかも正常系テストでは一切エラーが出ないので、意識的にdiff監査するしか防げません。',
      },
      {
        role: 'ethos',
        line: 'パッチ運用の価値は「脆弱性を確実に塞ぐこと」にある。巻き戻しだけは絶対に許すな。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u4-s2',
    moduleId: 'u4',
    title: 'キャッシュ3層と移行時のクリア手順',
    subtitle: '「直したはずなのに古い画面・500エラーが出る」原因を層ごとに潰す',
    keyTakeaway:
      'Fragment更新やパッチ移行で挙動が怪しい時は、Tomcat work/、OSGi osgi/state、ブラウザ/プロキシの3層を切り分けてクリアする。',
    diagramType: 'layers',
    diagramTitle: 'JSP反映を阻むキャッシュの3層',
    diagramCaption:
      '各層をクリックして、残留しやすい現象と安全なクリア手順を確認しましょう。',
    diagramItems: [
      {
        id: 'u4-s2-browser',
        label: '第1層：ブラウザ / CDN / プロキシ',
        sublabel: 'JS・CSS・静的アセット・リダイレクトキャッシュ',
        badge: 'クライアント側',
        level: 1,
        tone: 'peridot',
        detail:
          'HTML自体は更新されていても、ClayスタイルやJSバンドル、画像、302リダイレクトがブラウザやリバースプロキシに残り、画面崩れや旧挙動に見えることがあります。',
        example: 'ハードリロード（Ctrl+Shift+R）／シークレットウィンドウ確認／必要時CDNパージ',
      },
      {
        id: 'u4-s2-work',
        label: '第2層：Tomcat work/（コンパイル済みJSP）',
        sublabel: 'tomcat/work/ 配下の .java / .class',
        badge: '最重要クリア',
        level: 2,
        tone: 'pink',
        detail:
          'JSPを差し替えても、コンパイル済みのServletクラスが work/ に残ると、古いJSPや不整合なクラスが参照されて「直したはずなのに変化なし」「NoSuchMethodError」が起きることがあります。',
        example: 'サーバー停止後に tomcat/work/ 配下をクリアし、起動後に初回アクセスで再コンパイル確認',
      },
      {
        id: 'u4-s2-osgi',
        label: '第3層：OSGi 状態キャッシュ（osgi/state）',
        sublabel: 'バンドル解決状態・古いワイヤリング情報',
        badge: '慎重実施',
        level: 3,
        tone: 'ultramarine',
        detail:
          'OSGiコンテナの前回解決状態がキャッシュされます。移行手順で必要になった場合は、サーバーを完全停止しバックアップを確保した上で osgi/state をクリアしてクリーンに再解決させます。',
        example: '※稼働中削除は厳禁。環境手順に従い停止→バックアップ→クリア→起動ログ監視',
      },
    ],
    bulletPoints: [
      '「ソースは最新なのに挙動が変」な時は、まずTomcat `work/` の残留を疑う。',
      '`osgi/state` のクリアは必ずサーバー停止中に行い、初回起動ログを最後まで監視する。',
      'キャッシュクリア直後の初回起動・初回画面表示は再コンパイルのため時間がかかることを考慮する。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'JSPを直してデプロイし直したのに、なぜかさっきと同じエラーが出続けてパニックでした…。',
      },
      {
        role: 'logos',
        line: 'Tomcatの work/ にコンパイル済みJSPが残ることがよくあります。3層を順に切り分けましょう。',
      },
      {
        role: 'ethos',
        line: 'キャッシュ消去は手順書どおり停止中に行うこと。稼働中のフォルダ削除は事故の元だぞ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u4-s3',
    moduleId: 'u4',
    title: '移行後検証の4段階ゲート',
    subtitle: 'OSGi解決からセキュリティ回帰レビューまで、飛ばしてはいけない4つの関門',
    keyTakeaway:
      'JSPのコンパイルは初回アクセス時まで遅延するため、「起動ログでエラーゼロ」だけでは検証完了にならない。',
    diagramType: 'pipeline',
    diagramTitle: 'JSP移行リリース前の4段階検証ゲート',
    diagramCaption:
      '各ゲートをクリックして、通過基準（Pass Criteria）と典型的な見落としを確認しましょう。',
    diagramItems: [
      {
        id: 'u4-s3-g1',
        label: 'OSGi解決ゲート',
        sublabel: 'Gogo Shell で全件Resolved',
        badge: 'GATE 1',
        tone: 'ultramarine',
        detail:
          '対象となるすべてのJSP Fragmentが Installed ではなく Resolved であり、`b <host-id>` で想定通りの .33 ホストバンドルへ結合されていることを確認します。',
      },
      {
        id: 'u4-s3-g2',
        label: '初回アクセス・ログ',
        sublabel: '全対象JSPを実際に踏む',
        badge: 'GATE 2',
        tone: 'peridot',
        detail:
          'JSPは多くの場合、画面に初回アクセスしたタイミングでコンパイルされます。対象画面・サブ画面・モーダルを実際に開き、サーバーログに JSPException や ClassNotFound がないことを確認します。',
      },
      {
        id: 'u4-s3-g3',
        label: '権限・ロケール別UI',
        sublabel: '管理者/一般/ゲスト・多言語',
        badge: 'GATE 3',
        tone: 'neutral',
        detail:
          '管理者だけでなく一般ユーザーやゲスト権限、さらに日本語・英語など複数ロケールで表示・操作を確認します。特定条件のif文分岐の中だけコンパイルエラーや崩れが潜むケースを拾えます。',
      },
      {
        id: 'u4-s3-g4',
        label: '安全回帰レビュー',
        sublabel: 'XSS / CSRF / 権限の最終監査',
        badge: 'GATE 4',
        tone: 'pink',
        detail:
          'マージ後JSPと .33 標準JSPのdiffをレビュアーが監査し、エスケープ関数・CSRFトークン・リダイレクト検証・権限チェックが落ちていないことを署名付きで承認します。',
      },
    ],
    bulletPoints: [
      '「起動した」と「全JSPがコンパイルできた」は別物。必ず全分岐を実アクセスで踏む。',
      '管理者ユーザーだけの確認だと、一般・ゲスト分岐の権限制御バグや表示崩れを見落とす。',
      'ゲート4（セキュリティ回帰レビュー）を通過するまで、リリース判定をOKにしない。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'サーバー起動時にエラーがなかったから安心してたら、画面を開いた瞬間に500エラーが出ました…。',
      },
      {
        role: 'logos',
        line: 'JSPは初回アクセスでコンパイルされるので、実際に画面を踏んでログを見るゲート2が必須です。',
      },
      {
        role: 'ethos',
        line: '管理者・一般・ゲスト、そして最後のdiff監査。4ゲートすべて通して初めて出荷品質だ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u4-s4',
    moduleId: 'u4',
    title: '移行棚卸し台帳の必須項目マトリクス',
    subtitle: '属人化を断ち切り、次のパッチ更新を「作業」に変える記録フォーマット',
    keyTakeaway:
      '台帳には「識別情報」「ベース差分」「改変理由・撤去可否」「検証エビデンス」の4ブロックを残すだけで再現性が劇的に上がる。',
    diagramType: 'matrix',
    diagramTitle: 'JSP Fragment 管理台帳の4カテゴリ必須項目',
    diagramCaption:
      '各カテゴリをクリックして、スプレッドシートやMarkdown台帳に記録すべき具体項目を確認しましょう。',
    diagramItems: [
      {
        id: 'u4-s4-id',
        label: '1. 識別・紐付け情報',
        sublabel: '対象モジュールとホストの対応',
        badge: '必須',
        group: '構成情報',
        tone: 'ultramarine',
        detail:
          'どのカスタムモジュールが、どのホストバンドルのどのJSPを上書きしているかを一意に特定できる情報です。',
        example: 'Fragment名 / Host SymbolicName / 対象JSPパス / Host新旧バージョン',
      },
      {
        id: 'u4-s4-base',
        label: '2. 3-Way比較・差分根拠',
        sublabel: '一次情報とマージ判断の記録',
        badge: '監査対応',
        group: '差分情報',
        tone: 'pink',
        detail:
          '比較に使った標準JARのバージョン（.5 / .33）、標準間差分の有無、セキュリティ関連変更の取り込み確認結果、PRリンクを残します。',
        example: 'Base JAR名・バージョン / .5→.33差分区分 / 取込済セキュリティ項目',
      },
      {
        id: 'u4-s4-why',
        label: '3. 改変理由・撤去評価',
        sublabel: 'ビジネス要件と負債管理',
        badge: '負債削減',
        group: '要件情報',
        tone: 'peridot',
        detail:
          '「なぜ上書きが必要か」と「言語キー / CSS / DynamicInclude等で代替できないか」の評価結果、次期バージョンでの撤去可否を記録します。',
        example: '要件ID / 改変要約 / 代替可否（継続・撤去候補・撤去済）',
      },
      {
        id: 'u4-s4-evid',
        label: '4. 検証エビデンス',
        sublabel: '4ゲート通過の証明',
        badge: '出荷判定',
        group: '品質情報',
        tone: 'neutral',
        detail:
          'Gogo Shell の `b <host-id>` 確認結果、実画面アクセス・ログ確認日、権限/ロケール検証結果、レビュアー承認者を残します。',
        example: '確認環境 / 実施日 / Gogo状態 / ログ確認結果 / レビュー承認者',
      },
    ],
    bulletPoints: [
      '「なぜ変えたか」が書かれていないFragmentは、次の担当者が怖くて消せず永遠に負債化する。',
      '1行1JSP（または1Fragment）の粒度で持てば、リリース判定の進捗率が一目で分かる。',
      '台帳はGitリポジトリ内のMarkdownや管理表に置き、PRレビューでコードと同時に更新する。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '前の担当者が「何のためにこのJSPを変えたか」をどこにも残してなくて、調べるのが大変でした。',
      },
      {
        role: 'logos',
        line: 'この4カテゴリを埋める習慣があれば、次回以降の調査時間は半分以下になりますよ。',
      },
      {
        role: 'ethos',
        line: '台帳は「お役所仕事」じゃない。未来の自分とチームを救う最強の防具だと思って書け。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u4-s5',
    moduleId: 'u4',
    title: '移行プロジェクト完遂の品質ピラミッド',
    subtitle: '「動く」から「安全で、説明でき、次も楽」なアップグレードへ',
    keyTakeaway:
      '下の基盤（OSGi整合・キャッシュ）から上の頂点（負債削減・継続運用）まで順に積み上げることで、安定したパッチ運用が定着する。',
    diagramType: 'pyramid',
    diagramTitle: '2024.Q1 LTS パッチ移行の品質ピラミッド',
    diagramCaption:
      '頂点（継続改善）から土台（環境整合）まで各層をクリックして、これまでのU1〜U4の学びを総括しましょう。',
    diagramItems: [
      {
        id: 'u4-s5-top',
        label: '撤去と定着',
        sublabel: '非破壊拡張へ移行し負債を毎年減らす',
        badge: '頂点',
        tone: 'peridot',
        detail:
          '移行をきっかけに不要なJSP Fragmentを撤去し、台帳・マーカー規約・CIチェックを定着させます。次のパッチ更新ではさらに速く安全に完遂できます。',
      },
      {
        id: 'u4-s5-sec',
        label: '安全回帰ゼロ',
        sublabel: 'XSS / CSRF / 権限 / リダイレクト監査',
        badge: '最重要品質',
        tone: 'pink',
        detail:
          'セキュリティ修正の巻き戻しを絶対に起こさない層です。diff監査と回帰テストによって、「パッチ適用した価値」を100%確実に本番へ届けます。',
      },
      {
        id: 'u4-s5-merge',
        label: '3-Way最小マージ',
        sublabel: '.33標準ベース＋最小の自社差分移植',
        badge: '設計品質',
        tone: 'ultramarine',
        detail:
          '旧標準 .5 を共通祖先とした3-Wayマージを行い、新標準 .33 を土台に自社要件だけを移植します。由来不明の差分を残さない美しいコードベースを維持します。',
      },
      {
        id: 'u4-s5-base',
        label: 'OSGi整合と再コンパイル検証',
        sublabel: 'Fragment-Host・Gogo Shell・キャッシュクリア',
        badge: '土台',
        tone: 'neutral',
        detail:
          'すべての土台となる層です。対象環境の標準JARから一次情報を抜き出し、bnd.bnd / build.gradle 整合、キャッシュ3層クリア、Gogo ShellでのResolved確認を徹底します。',
      },
    ],
    bulletPoints: [
      '土台（OSGi整合・キャッシュ）がグラついていると、上のマージやテスト結果もすべて信用できない。',
      'セキュリティ回帰ゼロ（2段目）は、画面が綺麗に見えること以上に譲れないリリース条件。',
      '完了後は必ず台帳を更新し、次回のパッチ更新をさらに軽くする循環を作ろう。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '最初はパッチ移行が暗闇の作業に見えていたけど、今は道筋がクッキリ見えてきました！',
      },
      {
        role: 'logos',
        line: '土台の確認から3-Wayマージ、安全監査、台帳定着まで一気通貫の型が揃いましたね。',
      },
      {
        role: 'ethos',
        line: '焦らず下から1段ずつ積めば、2024.Q1.33への移行は必ず安全にやり切れる。頼んだぞ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
];
