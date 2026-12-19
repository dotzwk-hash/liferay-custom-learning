import type { SlideItem } from '../../types/content';

export const U3_SLIDES: SlideItem[] = [
  {
    id: 'u3-s1',
    moduleId: 'u3',
    title: '2024.Q1 パッチ累積で頻出する4大JSP差分パターン',
    subtitle: '差分を見た瞬間に「絶対取り込む変更か」を見抜くための分類マップ',
    keyTakeaway:
      '累積パッチのJSP差分は主に「XSS/CSRF強化」「Clay/A11y更新」「DisplayContext/Kernel API」「init.jsp整理」の4層に集中する。',
    diagramType: 'layers',
    diagramTitle: 'パッチ差分で優先度が高い4レイヤー',
    diagramCaption:
      '上位のレイヤーほど見落とした際の事故が深刻です。各層をクリックして特徴を確認しましょう。',
    diagramItems: [
      {
        id: 'u3-s1-sec',
        label: '1. XSS / CSRF / 権限チェック強化',
        sublabel: 'HtmlUtil.escape / AuthToken / PermissionChecker',
        badge: '必須取込',
        level: 1,
        tone: 'pink',
        detail:
          'もっとも優先度が高い差分です。出力エスケープ関数の追加・文脈変更（escape → escapeAttribute/escapeJS）、CSRFトークンやフォームアクション検証、操作ボタン表示時の権限チェック追加などが見落とすと脆弱性の巻き戻しに直結します。',
        example: 'HtmlUtil.escape(...) / HtmlUtil.escapeAttribute(...)',
      },
      {
        id: 'u3-s1-api',
        label: '2. DisplayContext / Kernel API 呼び出し変更',
        sublabel: '表示ロジックの移動・メソッドシグネチャ追従',
        badge: '動作影響',
        level: 2,
        tone: 'ultramarine',
        detail:
          'JSP内のスクリプトレットがDisplayContextへ移動されたり、追加のnullチェックやパラメータ受け渡しが入ったりする差分です。コンパイルが通ってもnull時に500エラーや誤表示になり得ます。',
      },
      {
        id: 'u3-s1-clay',
        label: '3. Clay / AUI・アクセシビリティ更新',
        sublabel: 'aria-label・role・displayType・CSSクラス',
        badge: '新標準追従',
        level: 3,
        tone: 'peridot',
        detail:
          'ボタン・フォーム・アイコンの aria-label やスクリーンリーダー対応、Clayタグの属性調整、レスポンシブ用CSSクラスの修正です。自社改変と衝突しなければ原則 .33 側へ追従させます。',
      },
      {
        id: 'u3-s1-init',
        label: '4. init.jsp 整理・include 分割',
        sublabel: '不要import削除・共通変数整理',
        badge: '構造確認',
        level: 4,
        tone: 'neutral',
        detail:
          '利用されなくなったimport文の整理や、新規に追加された共通ユーティリティのimport、taglibの並び替えなどが累積します。自社カスタムが使っているimportが消されていないかも合わせて確認します。',
      },
    ],
    bulletPoints: [
      '差分を見つけたらまず「これは4パターンのどれか？」とラベル付けしてから判断する。',
      'セキュリティ強化（層1）は自社都合で落とさず、必ず取り込むことを大原則にする。',
      '見た目だけの差分（層3）に見えても、aria属性やデータ属性がJS動作に使われることがある。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'diffを開いた瞬間に変更箇所がバーッと並んでいて、どこが重要か目が滑ります…。',
      },
      {
        role: 'logos',
        line: '「安全」「API」「Clay/A11y」「init.jsp」の4種類に分類すると判断がぐっと速くなります。',
      },
      {
        role: 'ethos',
        line: 'セキュリティ差分を1行でも見落とさない。それが3-Wayレビューの一番の目的だ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u3-s2',
    moduleId: 'u3',
    title: '【ラボ】3-Way差分マージ判断シミュレーター',
    subtitle: 'オリジナル教材JSP（13行）の1行ずつを「保持・取込・追従・要確認」で仕分ける',
    keyTakeaway:
      'マージ判断は「.33新標準をベースにし、自社改変の最小行だけを残しつつ、安全修正・権限判定・Clay属性を確実に取る」ことに尽きる。',
    diagramType: 'annotated-jsp',
    diagramTitle: 'annotated-jsp：3-Way差分マージ判断ラボ（notice_edit.jsp 教材例）',
    diagramCaption:
      '各行をクリックすると、3-Way比較における判定区分（保持・必ず取込・追従・要確認）と理由、関連APIを確認できます。',
    diagramItems: [
      {
        id: 'u3-s2-g1',
        label: '保持（自社改変）',
        sublabel: '自社要件の最小差分',
        tone: 'ultramarine',
        detail:
          '旧標準 .5 と比較して自社が意図的に追加・変更した行です。セキュリティやAPIに抵触しないことを確認して新標準上へ移植します。',
      },
      {
        id: 'u3-s2-g2',
        label: '必ず取込（セキュリティ）',
        sublabel: '.33 の安全修正',
        tone: 'pink',
        detail:
          'XSSエスケープ、CSRF対策、権限判定など .33 で強化された行です。絶対に旧 .5 側の書き方へ戻してはいけません。',
      },
      {
        id: 'u3-s2-g3',
        label: '新標準へ追従（Clay/構造）',
        sublabel: 'UI属性・A11y・include',
        tone: 'peridot',
        detail:
          'ClayタグやA11y属性、拡張ポイントの更新など、自社改変と無関係な改善行は .33 の記述をそのまま採用します。',
      },
      {
        id: 'u3-s2-g4',
        label: '危険：要確認',
        sublabel: 'DisplayContext / 依存確認',
        tone: 'neutral',
        detail:
          'DisplayContextのメソッド変更やリクエスト属性、include先の変更に関わる行です。実環境の標準JARと合わせて確認します。',
      },
    ],
    annotatedJspLines: [
      {
        lineNo: 1,
        code: '<%@ include file="/init.jsp" %>',
        badge: '追従：init確認',
        tone: 'neutral',
        title: '共通宣言の読み込み（.33側init.jspも同時確認）',
        explanation:
          '行自体は不変でも、参照先の /init.jsp が .33 で整理されている場合があります。独自importが抜けていないかセットで検証します。',
        linkedFeature: '静的includeによる共通宣言管理',
        caution: 'init.jspごと丸ごと上書きしている場合は、.33のimport変更の取り込み漏れに要注意。',
      },
      {
        lineNo: 2,
        code: '<liferay-theme:defineObjects />',
        badge: '追従：標準維持',
        tone: 'peridot',
        apiRefId: 'tag-theme-define-objects',
        title: '標準の暗黙オブジェクト定義を維持',
        explanation:
          'themeDisplay や permissionChecker などを供給する必須タグです。.33 側で変更がなくてもそのまま維持します。',
        linkedFeature: 'ポータル表示コンテキスト連携',
      },
      {
        lineNo: 3,
        code: '<% long noticeId = ParamUtil.getLong(request, "noticeId"); %>',
        badge: '追従：型安全入力',
        tone: 'peridot',
        apiRefId: 'util-param-util',
        title: 'ParamUtilによる安全なパラメータ取得',
        explanation:
          '異常入力でも例外にならずデフォルト値を返します。自社側で生 getParameter に書き換えていないか確認し、新標準の安全な取り方を採用します。',
        linkedFeature: 'リクエストパラメータ取得と異常値防御',
      },
      {
        lineNo: 4,
        code: '<% String backURL = PortalUtil.escapeRedirect(ParamUtil.getString(request, "redirect")); %>',
        badge: '.33安全修正：取込',
        tone: 'pink',
        apiRefId: 'util-portal-util',
        title: 'オープンリダイレクト対策の強化（必ず取込）',
        explanation:
          '.33 想定でURL検証やエスケープが追加されている箇所です。旧カスタムの未検証 redirect をそのまま持ち込むと脆弱性の巻き戻しになります。',
        linkedFeature: 'リダイレクトURL検証',
        caution: '「自社画面の遷移先が弾かれないか」もテストで確認し、消さずに正攻法で設定する。',
      },
      {
        lineNo: 5,
        code: '<% boolean canEdit = themeDisplay.isSignedIn() && permissionChecker.isCompanyAdmin(); %>',
        badge: '危険：権限確認',
        tone: 'pink',
        apiRefId: 'sec-permission-checker',
        title: '権限判定はDisplayContext・標準ロジックと照合',
        explanation:
          'JSP側に独自の簡易条件が書かれている場合、.33 の権限チェック強化と齟齬が出る恐れがあります。対象環境の標準DisplayContextの判定ロジックと突き合わせます。',
        linkedFeature: 'モデル・リソース権限チェック',
        caution: 'UI上の非表示だけでなく、アクション側（MVCActionCommand）の検証有無も確認する。',
      },
      {
        lineNo: 6,
        code: '<% String pAuth = AuthTokenUtil.getToken(request); %>',
        badge: '.33安全修正：取込',
        tone: 'pink',
        apiRefId: 'sec-auth-token',
        title: 'CSRFトークン取得を必ず維持',
        explanation:
          'フォーム送信や状態変更リクエストの保護に使われるトークンです。.33 側で付与方式が変わっていた場合は必ず新標準に追従させます。',
        linkedFeature: 'CSRF防御（p_authトークン）',
        caution: '独自JSからfetch等で送る場合もトークン抜けによる403エラーに注意。',
      },
      {
        lineNo: 7,
        code: '<aui:form action="<%= editURL %>" method="post" name="fm">',
        badge: '追従：標準維持',
        tone: 'peridot',
        apiRefId: 'tag-aui-form',
        title: 'namespace付きフォーム宣言を維持',
        explanation:
          'Liferay標準のフォームタグは自動で名前空間やCSRFトークンを扱います。素の HTML <form> へ勝手に置き換えないのが安全です。',
        linkedFeature: 'ポートレット名前空間付きフォーム基盤',
      },
      {
        lineNo: 8,
        code: '    <div class="company-notice-banner"> <%-- CUSTOM-START: 社内注意文 --%>',
        badge: '自社改変：保持',
        tone: 'ultramarine',
        title: '自社固有の注意バナー追加（最小移植で保持）',
        explanation:
          '旧標準 .5 には無かった自社だけの表示要件です。開始・終了コメントを添えて .33 新標準上の適切な位置に最小差分で移植します。',
        linkedFeature: '自社業務要件のカスタマイズ',
      },
      {
        lineNo: 9,
        code: '        <liferay-ui:message key="company-notice-edit-guidance" />',
        badge: '自社改変：保持',
        tone: 'ultramarine',
        apiRefId: 'tag-liferay-ui-message',
        title: '多言語キー出力の自社文言を保持',
        explanation:
          '文言変更が自社要件であれば保持します。ただし「この1行だけ」が上書き理由なら、将来的にはLanguageモジュール等へ分離してJSPフック自体を撤去する候補です。',
        linkedFeature: '多言語リソース（Language.properties）',
      },
      {
        lineNo: 10,
        code: '    </div> <%-- CUSTOM-END --%>',
        badge: '自社改変：保持',
        tone: 'ultramarine',
        title: '自社改変ブロックの終端マーカー',
        explanation:
          'どこまでが自社追加か一目で分かるよう終端にもマーカーを残します。次回のパッチ更新時、3-Way diff の視認性が劇的に向上します。',
      },
      {
        lineNo: 11,
        code: '    <p class="text-secondary"><%= HtmlUtil.escape(noticeTitle) %></p>',
        badge: '.33安全修正：取込',
        tone: 'pink',
        apiRefId: 'util-html-util',
        title: 'HTML本文へのエスケープ出力を必ず保持・取込',
        explanation:
          'ユーザー入力やDB由来のタイトルを生出力しないための防御行です。もし旧カスタムが <%= noticeTitle %> になっていたら即座にエスケープへ修正します。',
        linkedFeature: 'XSS防御（出力エスケープ）',
        caution: 'HTML属性内なら escapeAttribute、JS文字列内なら escapeJS と出力文脈で使い分ける。',
      },
      {
        lineNo: 12,
        code: '    <clay:button aria-label="save-notice" displayType="primary" label="save" type="submit" />',
        badge: 'Clay更新：追従',
        tone: 'peridot',
        apiRefId: 'tag-clay-button',
        title: 'Clay属性・アクセシビリティ更新へ追従',
        explanation:
          'aria-label や displayType など .33 で改善されたClayタグ属性は、自社要件と衝突しない限りすべて新標準側を採用します。',
        linkedFeature: 'Clay UI / Lexicon アクセシビリティ',
      },
      {
        lineNo: 13,
        code: '    <liferay-util:include page="/notice_extra.jsp" servletContext="<%= application %>" />',
        badge: '危険：構造確認',
        tone: 'neutral',
        apiRefId: 'tag-liferay-util-include',
        title: 'サブJSP存在確認・DynamicInclude代替の検討',
        explanation:
          '.33 で include 先ファイル名が変更・分割されていないか確認します。追加UIを差し込むだけなら将来の保守に強い dynamic-include の利用も検討できます。',
        linkedFeature: '動的include / 非破壊拡張',
      },
    ],
    bulletPoints: [
      '「自社改変（青）」だけを残し、「.33安全修正（ピンク）」「Clay更新（緑）」は必ず取り込む。',
      '行の文脈でエスケープ・権限・リダイレクト検証が弱まっていないかを確認する。',
      'CUSTOM-START / END のような簡潔なマーカーがあるだけで次回更新の労力が半減する。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'こうやって1行ずつ色分けされると、「残す行」と「取り込む行」が驚くほどスッキリ見えます！',
      },
      {
        role: 'logos',
        line: '判断軸は単純で、セキュリティと新標準UIは .33 優先、自社要件だけ最小限で移植です。',
      },
      {
        role: 'ethos',
        line: '4行目や11行目のような「地味な1行」を落とさない者が、本番事故ゼロを勝ち取るんだ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u3-s3',
    moduleId: 'u3',
    title: '良いマージ（.33ベース）vs 危険なマージ（.5カスタム流用）',
    subtitle: '同じ「動く画面」に見えても、長期保守性と安全性が天と地ほど違う',
    keyTakeaway:
      '「動いたからOK」で旧 .5 カスタムに .33 の修正を少し貼るやり方は高確率で取りこぼしを生む。必ず .33 を土台にする。',
    diagramType: 'comparison',
    diagramTitle: 'JSPマージアプローチの比較',
    diagramCaption:
      '左右の項目をクリックして、レビュー負荷・取りこぼしリスク・将来コストを比較しましょう。',
    diagramItems: [
      {
        id: 'u3-s3-good-base',
        label: '.33新標準へ自社差分を最小移植',
        sublabel: '「新ファイル」に「少ない変更」を入れる',
        badge: '推奨',
        group: '良いマージ',
        tone: 'peridot',
        detail:
          '移行先 .33 の標準JSPを丸ごとコピーした状態でスタートし、旧標準 .5 と旧カスタムの差分で確認できた自社要件（通常は数行〜数十行）だけを組み込みます。結果として標準の修正取りこぼしが構造的に起きにくくなります。',
      },
      {
        id: 'u3-s3-good-review',
        label: '差分レビューが数行に収まる',
        sublabel: '「新標準 .33 vs マージ後」が極小',
        badge: '保守◎',
        group: '良いマージ',
        tone: 'ultramarine',
        detail:
          'マージ後に `diff 新標準.33 マージ後` を取った時、自社要件の行だけがくっきり浮かび上がります。セキュリティ監査や次回パッチ更新のレビューが圧倒的に高速化します。',
      },
      {
        id: 'u3-s3-bad-base',
        label: '.5カスタムを残して一部だけ修正',
        sublabel: '「古いファイル」に「標準修正」を貼る',
        badge: '非推奨',
        group: '危険なマージ',
        tone: 'pink',
        detail:
          '「見た目が壊れていないから」と旧カスタムをそのまま使い回し、エラーが出た行だけパッチ当てする手法です。表面上は動くため、セキュリティ修正・A11y修正・細かいバグ修正がごっそり抜け落ちます。',
      },
      {
        id: 'u3-s3-bad-debt',
        label: '更新のたびに負債が雪だるま化',
        sublabel: 'どれが自社要件か誰にも分からない',
        badge: '破綻リスク',
        group: '危険なマージ',
        tone: 'neutral',
        detail:
          'フォーマット差分や古い書き方が蓄積し、次のQ1パッチや将来の年次アップグレードでは「誰も触れない魔境JSP」と化して全面作り直しになります。',
      },
    ],
    bulletPoints: [
      '「.33 に自社差分を足す」向きで作業すれば、標準修正の取りこぼしが起きにくい。',
      '完了時の確認は `新標準 .33` と `マージ後` のdiffを見て、全差分を言葉で説明できること。',
      '説明できない差分（由来不明の古いコード）は残さず、必ず根拠を調べて整理する。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '前の案件ではエラーが出た行だけ直してましたが、それだと裏の安全修正が抜けるのか…。',
      },
      {
        role: 'logos',
        line: 'はい。新しい .33 を土台にすれば、確認すべき差分が自社改変の数行だけに絞れます。',
      },
      {
        role: 'ethos',
        line: '「マージ後 vs .33標準」のdiffが短くて綺麗なら、その移行は勝ち確と思え。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u3-s4',
    moduleId: 'u3',
    title: '将来のパッチ更新で泣かない独自改変マーキング・分離規約',
    subtitle: '「次の自分」が5分で3-Wayマージを終えられる書き方を仕組み化する',
    keyTakeaway:
      '独自コードはJSPコメントで境界を明示し、まとまったUI追加は部分JSPへ分離しておくことで、将来の差分衝突を最小化できる。',
    diagramType: 'tree',
    diagramTitle: '保守しやすいJSPカスタム構造ツリー',
    diagramCaption:
      '各ノードをクリックして、チーム内で統一しておくと強いコーディング規約を確認しましょう。',
    diagramItems: [
      {
        id: 'u3-s4-root',
        label: '標準ベースのJSP本体',
        sublabel: 'インデント・改行・並び順を標準と揃える',
        badge: '土台',
        level: 1,
        tone: 'ultramarine',
        detail:
          '不要なオートフォーマット（全行のスペース・改行変更）を標準JSPにかけないのが鉄則です。標準と同じ行構造を保てば、次回のdiffでノイズがほぼゼロになります。',
      },
      {
        id: 'u3-s4-marker',
        label: 'CUSTOMマーカー規約',
        sublabel: 'JSPコメント（<%-- ... --%>）を使用',
        badge: '視認性',
        level: 2,
        tone: 'peridot',
        detail:
          'HTMLコメント（<!-- -->）ではなくサーバー側で消えるJSPコメント <%-- CUSTOM-START: [ID/理由] --%> を使い、ブラウザへ内部情報を出さずに改変理由とチケット番号を残します。',
        example: '<%-- CUSTOM-START: TICKET-123 社内承認番号の表示 --%>',
      },
      {
        id: 'u3-s4-partial',
        label: '独自ブロックの部分JSP分離',
        sublabel: '/custom/notice_banner.jsp へ外出し',
        badge: '衝突軽減',
        level: 2,
        tone: 'pink',
        detail:
          '10行以上の独自HTMLやロジックは標準JSPへ直書きせず、別名サブJSPに分離して1〜2行の include で呼び出します。標準JSP内の差し替え範囲が最小になります。',
        example: '<liferay-util:include page="/custom/notice_banner.jsp" servletContext="<%= application %>" />',
      },
      {
        id: 'u3-s4-meta',
        label: '改変ヘッダ・台帳リンク',
        sublabel: '元ベースバージョンを明記',
        badge: '追跡性',
        level: 2,
        tone: 'neutral',
        detail:
          'FragmentのREADMEや管理台帳に「Base: 2024.Q1.33 / Host名 / 改変目的 / 撤去予定」を残します。ソース内に長文を書かず、Git履歴と台帳の両方から辿れる状態にします。',
      },
    ],
    bulletPoints: [
      '標準JSP全体にIDEの自動整形をかけない（diffが真っ赤になり3-Wayが地獄になる）。',
      'マーキングはHTMLに出力されない JSPコメント `<%-- ... --%>` を使う。',
      '長い自社追加コードは別名サブJSPに外出しし、標準JSP側の変更を1行の呼び出しに留める。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: '良かれと思って自動フォーマットをかけてしまい、全行差分になった経験があります…。',
      },
      {
        role: 'logos',
        line: '標準の改行を崩さないことと、10行以上の独自UIを別JSPへ分離するだけでも劇的に変わります。',
      },
      {
        role: 'ethos',
        line: 'HTMLコメントはブラウザから丸見えになる。内部の改変メモは必ずJSPコメントにしろよ。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
  {
    id: 'u3-s5',
    moduleId: 'u3',
    title: '「このJSP上書き、本当に必要？」撤去・代替判定フロー',
    subtitle: '最高のアップグレード対策は、JSP Fragmentを1つでも減らすこと',
    keyTakeaway:
      '移行のたびに「言語キー」「CSS/Client Extension」「DynamicInclude」で置換できないか再評価し、不要なフックは撤去する。',
    diagramType: 'decision',
    diagramTitle: 'JSP Fragment 継続 vs 撤去の判定ツリー',
    diagramCaption:
      '変更目的に沿って各分岐をクリックし、より壊れにくい代替拡張手段を確認しましょう。',
    diagramItems: [
      {
        id: 'u3-s5-q',
        label: 'そのJSPフックの変更目的は何ですか？',
        sublabel: '「昔からの継続」をそのまま移行する前に再診断',
        badge: '再診断',
        tone: 'ultramarine',
        detail:
          'まず現行カスタムの差分を1文で言い換えます。「文言を変えたいだけ」「色や余白を調整したい」「前後にバナーを足したい」であれば、JSP丸ごと上書きは過剰なケースが大半です。',
      },
      {
        id: 'u3-s5-lang',
        label: '言語キー / Resource Bundle',
        sublabel: '文言・ラベル変更のみの場合',
        badge: '撤去推奨',
        tone: 'peridot',
        detail:
          'メッセージやラベルの書き換えだけであれば、JSPではなく言語オーバーライド（Languageリソース）で対応できます。標準JSPが将来どう変わってもほぼ壊れません。',
      },
      {
        id: 'u3-s5-css',
        label: 'CSS / Client Extension',
        sublabel: '見た目調整・軽微なUI非表示',
        badge: '撤去推奨',
        tone: 'peridot',
        detail:
          '色・余白・配置調整や一部装飾の変更は、テーマやCSSのClient Extensionへ切り出すことでJSP上書きから脱却できます。ただしセキュリティ対象の要素をCSSで隠すだけの対応は不可です。',
      },
      {
        id: 'u3-s5-dyn',
        label: 'DynamicInclude / 構造維持',
        sublabel: '拡張点がある場合 or 深い構造変更',
        badge: '非破壊 / 最小維持',
        tone: 'pink',
        detail:
          '対象JSPに liferay-util:dynamic-include があれば非破壊でHTMLを差し込めます。代替が一切ない深い構造変更のみ、3-Wayマージと台帳管理を前提にJSP Fragmentとして最小限で継続します。',
        example: '<liferay-util:dynamic-include key="..." /> の有無を .33 標準で確認',
      },
    ],
    bulletPoints: [
      '「昔からあるから」を理由にせず、移行ごとに代替手段の有無を一度だけ見直す。',
      '権限やセキュリティに関わる制御を「CSSで隠すだけ」に置き換えてはいけない。',
      'DynamicIncludeが .33 で新しく追加されているケースもあるため、標準JSPを見て確認する。',
    ],
    dialogues: [
      {
        role: 'pathos',
        line: 'よく見たら、ラベル1個の文言変更のためだけに300行のJSPを丸ごと上書きしてました…。',
      },
      {
        role: 'logos',
        line: '文言なら言語オーバーライド、余白ならCSS拡張で置換すれば、次の更新から対象外にできます。',
      },
      {
        role: 'ethos',
        line: 'コードを書かずに負債を減らせたら一番偉い。減らせるフックは遠慮なく卒業させよう。',
      },
    ],
    versionNote:
      'Liferay DXP 2024.Q1.5 → 2024.Q1.33 移行想定（最終差分は対象環境の標準JARで確認）',
  },
];
