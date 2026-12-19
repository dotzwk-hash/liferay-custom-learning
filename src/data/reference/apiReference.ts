import { ApiCategory, ApiReferenceEntry } from '../../types/content';

export const API_CATEGORY_LABELS: Record<ApiCategory, string> = {
  'kernel-util': 'Utility / Helper',
  'kernel-theme': 'Theme / Context',
  'kernel-service': 'Service / Persistence',
  'kernel-security': 'Security / Permission',
  'kernel-portlet': 'Portlet / MVC',
  taglib: 'Taglib (JSP)',
};

export const API_REFERENCE: ApiReferenceEntry[] = [
  // =========================================================================
  // kernel-util (14)
  // =========================================================================
  {
    id: 'util-param-util',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.ParamUtil',
    memberName: 'getString / getLong / getBoolean',
    signature: 'ParamUtil.getString(PortletRequest request, String param, String defaultValue)',
    useCases: ['リクエスト取得', '型変換', 'デフォルト値', '移行差分注意'],
    summary:
      'HttpServletRequest や PortletRequest からパラメータを安全に取り出し、指定した型へ変換して返す定番ヘルパー。未指定や不正形式のときも例外を投げず、既定値にフォールバックします。',
    linkedFeature: '検索キーワード、ページ番号、編集対象IDなど画面入力の受け取り全般。',
    jspExample: `<%
String keywords = ParamUtil.getString(request, "keywords");
long categoryId = ParamUtil.getLong(request, "categoryId", 0L);
boolean showArchived = ParamUtil.getBoolean(request, "showArchived");
%>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'logos',
      line: 'request.getParameter を直書きするより null 安全。型変換の例外処理が不要になるよ。',
    },
    versionNote: 'Liferay 7.4 想定（6.2 以降共通の中核ユーティリティ）',
  },
  {
    id: 'util-getter-util',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.GetterUtil',
    memberName: 'getString / getLong / getInteger / getBoolean',
    signature: 'GetterUtil.getLong(Object value, long defaultValue)',
    useCases: ['型変換', 'null安全', '設定値読込', '移行差分注意'],
    summary:
      'Object や文字列をプリミティブ型・文字列へ安全に変換するクラス。Map や PortletPreferences、request属性から取り出した値を、例外なく既定値付きで整える場面で多用されます。',
    linkedFeature: 'request.getAttribute() の受け取り、設定プロパティ値やJSON由来の値の正規化。',
    jspExample: `<%
int maxItems = GetterUtil.getInteger(
    portletPreferences.getValue("maxItems", null), 10);
boolean compact = GetterUtil.getBoolean(
    request.getAttribute("my.compact.mode"));
%>`,
    relatedModuleIds: ['m2', 'm3', 'u3'],
    guideTip: {
      role: 'ethos',
      line: '空文字や壊れた設定値が混ざっても画面が500エラーで落ちないよう、既定値は必ず意味のある値にしよう。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'util-validator',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.Validator',
    memberName: 'isNull / isNotNull / isEmailAddress / isBlank',
    signature: 'Validator.isNotNull(String s)',
    useCases: ['入力検証', 'null判定', '分岐制御', '移行差分注意'],
    summary:
      'null や空文字、空白のみ、数値・メールアドレス形式などを一貫した基準で判定するユーティリティ。Liferay の JSP では null チェックに「s != null && !s.isEmpty()」の代わりに広く使われます。',
    linkedFeature: '空状態メッセージの切り替え、任意項目が設定されている場合のみの描画制御。',
    jspExample: `<%
String summary = ParamUtil.getString(request, "summary");
%>
<c:if test="<%= Validator.isNotNull(summary) %>">
    <p><%= HtmlUtil.escape(summary) %></p>
</c:if>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'pathos',
      line: '「"null"」という文字列まで null 扱いにする挙動があるから、そこは知っておくと安心だね。',
    },
    versionNote: 'Liferay 7.4 想定（isNull は "null" 文字列も true を返す仕様）',
  },
  {
    id: 'util-portal-util',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.PortalUtil',
    memberName: 'getCurrentURL / getHttpServletRequest / getPortletNamespace',
    signature: 'PortalUtil.getCurrentURL(HttpServletRequest request)',
    useCases: ['URL生成', 'リクエスト変換', '名前空間', '移行差分注意'],
    summary:
      '現在の画面URL、Portlet の名前空間、HttpServletRequest へのアンラップ、モデルクラス名のID変換など、ポータル横断の橋渡し機能をまとめた中心クラスです。',
    linkedFeature: '編集後に元のページへ戻る redirect URL 生成、JSP内での現在位置把握。',
    jspExample: `<%
String currentURL = PortalUtil.getCurrentURL(request);
String portletNS = PortalUtil.getPortletNamespace(
    themeDisplay.getPortletDisplay().getId());
%>`,
    relatedModuleIds: ['m3', 'm7', 'u3', 'u4'],
    guideTip: {
      role: 'ethos',
      line: 'リダイレクト先に外部URLを渡すとオープンリダイレクトになる。PortalUtil.escapeRedirect もセットで思い出そう。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'util-html-util',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.HtmlUtil',
    memberName: 'escape / escapeAttribute / escapeJS / escapeURL',
    signature: 'HtmlUtil.escape(String text)',
    useCases: ['XSS対策', 'サニタイズ', '出力エスケープ', '移行差分注意'],
    summary:
      'HTML本文・属性値・JavaScript文字列・URLといった出力先の文脈ごとに適切なエスケープを行うセキュリティ中核クラス。JSPでユーザー入力やDB文字列を出力する際は必須です。',
    linkedFeature: '一覧表示、ツールチップ、data属性、インラインJSへ値を埋め込む際のXSS防御。',
    jspExample: `<%
String title = ParamUtil.getString(request, "title");
%>
<h3 title="<%= HtmlUtil.escapeAttribute(title) %>">
    <%= HtmlUtil.escape(title) %>
</h3>`,
    relatedModuleIds: ['m2', 'm3', 'm8', 'u3', 'u4'],
    guideTip: {
      role: 'ethos',
      line: '文脈違いのエスケープは抜け穴になる。本文は escape、属性は escapeAttribute、JSは escapeJS と使い分けよう。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'util-bean-param-util',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.bean.BeanParamUtil',
    memberName: 'getString / getLong / getBoolean',
    signature: 'BeanParamUtil.getString(Object bean, HttpServletRequest request, String param)',
    useCases: ['フォーム初期値', 'リクエスト取得', 'モデル連携'],
    summary:
      'まずリクエストパラメータを探し、無ければ対象Bean（モデル）のgetterから値を読み出す便利な仕組み。バリデーションエラーで編集画面へ戻ったときにユーザーの入力値を保持できます。',
    linkedFeature: '新規作成・編集フォームにおける「DB値 or 直前入力値」のハイブリッド初期表示。',
    jspExample: `<%
// request に name があれば優先、無ければ model.getName() を返す
String itemName = BeanParamUtil.getString(entry, request, "name");
long parentId = BeanParamUtil.getLong(entry, request, "parentId");
%>`,
    relatedModuleIds: ['m2', 'm3', 'u3'],
    guideTip: {
      role: 'logos',
      line: '新規画面では bean が null でも動くよ。編集・再入力の両方を1行で書けるのが強みだね。',
    },
    versionNote: 'Liferay 7.4 想定（パッケージは kernel.bean）',
  },
  {
    id: 'util-unicode-formatter',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.UnicodeFormatter',
    memberName: 'toString',
    signature: 'UnicodeFormatter.toString(String str)',
    useCases: ['JS文字列化', '改行保持', 'エディタ連携'],
    summary:
      '改行や引用符・非ASCII文字を含む文字列を、JavaScript の文字列リテラル内で安全に扱える Unicode エスケープ形式（\\uXXXX 等）へ変換します。',
    linkedFeature: 'リッチテキストエディタへの初期HTML受け渡し、JS関数引数への安全な埋め込み。',
    jspExample: `<%
String bodyHtml = "こんにちは\\n改行付きテキスト";
%>
<aui:script>
    const initialBody = '<%= UnicodeFormatter.toString(bodyHtml) %>';
</aui:script>`,
    relatedModuleIds: ['m3'],
    guideTip: {
      role: 'logos',
      line: 'HTMLタグをそのまま表示する逃がし方ではなく、JSリテラルが構文エラーを起こさないための整形だよ。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'util-web-keys',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.WebKeys',
    memberName: 'THEME_DISPLAY / PORTLET_DISPLAY / SEARCH_CONTAINER_RESULT_ROW',
    signature: 'public static final String THEME_DISPLAY',
    useCases: ['定数キー', 'request属性', 'データ受け渡し'],
    summary:
      'HttpServletRequest や PortletRequest の属性へオブジェクトを格納・取得する際の標準キー文字列を定義した定数クラス。Liferay標準JSPやMVCCommandとの連携で頻出します。',
    linkedFeature: 'MVCCommandからJSPへの DisplayContext 受け渡し、ThemeDisplay 参照。',
    jspExample: `<%
ThemeDisplay td = (ThemeDisplay)request.getAttribute(WebKeys.THEME_DISPLAY);
Object rowObj = request.getAttribute(WebKeys.SEARCH_CONTAINER_RESULT_ROW);
%>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'pathos',
      line: '生の文字列キーを書かずに WebKeys 定数を見れば、どのオブジェクトが渡ってくるか検索しやすいね！',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'util-liferay-portlet-response',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.portlet.LiferayPortletResponse',
    memberName: 'createRenderURL / createActionURL / createResourceURL',
    signature: 'liferayPortletResponse.createRenderURL()',
    useCases: ['URL生成', 'Portlet連携', '名前空間'],
    summary:
      'Portlet 仕様の標準レスポンスを拡張した Liferay 独自のインタフェース。RenderURL / ActionURL / ResourceURL の生成や名前空間付きパラメータ操作を簡潔にします。',
    linkedFeature: 'PortletURLBuilder の生成元、JSPから別MVCCommandへのリンク・Ajax URL作成。',
    jspExample: `<%
String viewUrl = PortletURLBuilder.createRenderURL(
    liferayPortletResponse
).setMVCRenderCommandName("/sample/view").buildString();
%>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'logos',
      line: 'portlet:defineObjects を宣言していれば、暗黙オブジェクト liferayPortletResponse がそのまま使えるよ。',
    },
    versionNote: 'Liferay 7.4 想定（パッケージは kernel.portlet）',
  },
  {
    id: 'util-string-util',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.StringUtil',
    memberName: 'split / merge / shorten / equalsIgnoreCase',
    signature: 'StringUtil.shorten(String s, int length)',
    useCases: ['文字列整形', '分割・結合', '省略表示'],
    summary:
      'カンマ区切り文字列の分割・結合、長文の末尾省略、プレフィックス操作など、JSPの表示整形でよく行う文字列処理を簡潔に書けるユーティリティです。',
    linkedFeature: 'カードUIの本文抜粋、設定値CSVの分解、表示ラベルの簡易整形。',
    jspExample: `<%
String tagsCsv = "osgi,jsp,liferay";
String[] tags = StringUtil.split(tagsCsv);
String preview = StringUtil.shorten("とても長い説明文をカードに収める例", 16);
%>`,
    relatedModuleIds: ['m2', 'm3', 'u3'],
    guideTip: {
      role: 'logos',
      line: 'String.split と違って正規表現の落とし穴や null での例外が起きにくいのが実務で助かるポイント。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'util-prefs-props-util',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.PrefsPropsUtil',
    memberName: 'getString / getBoolean / getLong',
    signature: 'PrefsPropsUtil.getBoolean(long companyId, String name)',
    useCases: ['設定値読込', '会社別設定', '機能トグル'],
    summary:
      'ポータル設定プロパティ（portal-ext.properties）と、インスタンス設定画面で上書きされた値の両方を統合して読み出すクラス。会社（インスタンス）ごとの挙動切り替えに使われます。',
    linkedFeature: 'インスタンス単位の機能有効/無効フラグ、上限値やタイムアウト値の参照。',
    jspExample: `<%
boolean customFlag = PrefsPropsUtil.getBoolean(
    themeDisplay.getCompanyId(), "my.feature.enabled", false);
%>`,
    relatedModuleIds: ['m3', 'm7', 'u3', 'u4'],
    guideTip: {
      role: 'ethos',
      line: 'PropsUtil を直接呼ぶと管理画面での変更が反映されないことがある。インスタンス設定を尊重するならこちらを使おう。',
    },
    versionNote: 'Liferay 7.4 想定（新規機能では System/Company Settings の Configuration API を検討）',
  },
  {
    id: 'util-language-util',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.language.LanguageUtil',
    memberName: 'get / format',
    signature: 'LanguageUtil.format(HttpServletRequest request, String key, Object argument)',
    useCases: ['多言語対応', 'メッセージ整形', 'ロケール'],
    summary:
      'Language.properties のメッセージキーを現在のロケールへ翻訳して返すクラス。プレースホルダー（{0} など）への動的値埋め込みには format メソッドを使います。',
    linkedFeature: '動的エラー文言、件数表示、HTML属性やJSへ渡すローカライズ済みラベル生成。',
    jspExample: `<%
String countLabel = LanguageUtil.format(
    request, "x-items-selected", 3);
%>
<button aria-label="<%= HtmlUtil.escapeAttribute(countLabel) %>">
    <%= LanguageUtil.get(request, "apply") %>
</button>`,
    relatedModuleIds: ['m2', 'm3', 'u3'],
    guideTip: {
      role: 'logos',
      line: 'タグ本文なら <liferay-ui:message>、Javaコードや変数に入れたいときは LanguageUtil と覚えると整理しやすいよ。',
    },
    versionNote: 'Liferay 7.4 想定（パッケージは kernel.language）',
  },
  {
    id: 'util-date-format-factory',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.FastDateFormatFactoryUtil',
    memberName: 'getSimpleDateFormat / getDate / getDateTime',
    signature: 'FastDateFormatFactoryUtil.getSimpleDateFormat(String pattern, Locale locale, TimeZone timeZone)',
    useCases: ['日付整形', 'タイムゾーン', 'ロケール'],
    summary:
      'スレッドセーフな Format インスタンスをロケール・タイムゾーン付きで取得するユーティリティ。ユーザーの表示タイムゾーンに沿った日時文字列を安全に作れます。',
    linkedFeature: '一覧の更新日時、監査ログ表示、期限日のローカライズ出力。',
    jspExample: `<%
Format dateFormat = FastDateFormatFactoryUtil.getDateTime(
    locale, timeZone);
String updated = dateFormat.format(entry.getModifiedDate());
%>`,
    relatedModuleIds: ['m2', 'm3', 'u3'],
    guideTip: {
      role: 'ethos',
      line: 'SimpleDateFormat を静的フィールドで使い回すのは事故の元。タイムゾーンと併せて必ずこちら経由にしよう。',
    },
    versionNote: 'Liferay 7.4 想定（旧 DateFormatFactoryUtil の後継・推奨）',
  },
  {
    id: 'util-array-util',
    category: 'kernel-util',
    fqn: 'com.liferay.portal.kernel.util.ArrayUtil',
    memberName: 'contains / isEmpty / isNotEmpty / append',
    signature: 'ArrayUtil.contains(long[] array, long value)',
    useCases: ['配列判定', 'null安全', '表示条件'],
    summary:
      '配列が null または空かどうかの判定、特定要素の包含チェック、配列結合などを例外なく行うヘルパー。JSP内のチェックボックス復元や複数選択判定で便利です。',
    linkedFeature: 'ロールID一覧やカテゴリID配列に含まれるかどうかの選択状態表示。',
    jspExample: `<%
long[] selectedIds = ParamUtil.getLongValues(request, "roleIds");
boolean checked = ArrayUtil.contains(selectedIds, 20105L);
%>`,
    relatedModuleIds: ['m2', 'm3', 'u3'],
    guideTip: {
      role: 'logos',
      line: 'null の配列に対して length を参照する事故を防げる。包含判定も1行で意図が読み取れるね。',
    },
    versionNote: 'Liferay 7.4 想定',
  },

  // =========================================================================
  // kernel-theme (4)
  // =========================================================================
  {
    id: 'theme-display',
    category: 'kernel-theme',
    fqn: 'com.liferay.portal.kernel.theme.ThemeDisplay',
    memberName: 'getUser / getScopeGroupId / getLayout / getPermissionChecker',
    signature: 'themeDisplay.getScopeGroupId()',
    useCases: ['コンテキスト参照', '現在サイト', '権限・ユーザー', '移行差分注意'],
    summary:
      '現在表示中のリクエストに紐づくユーザー・サイト（Group）・ページ（Layout）・権限チェッカー・URL・ロケールなどを一括で保持する最重要コンテキストオブジェクトです。',
    linkedFeature: 'ほぼすべての JSP におけるスコープID取得、サインイン判定、リンク生成。',
    jspExample: `<%
long groupId = themeDisplay.getScopeGroupId();
boolean signedIn = themeDisplay.isSignedIn();
String userName = themeDisplay.getUser().getFullName();
%>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'pathos',
      line: 'まず themeDisplay を辿れば「誰が・どのサイトで・どのページを見ているか」が一発でわかるんだ！',
    },
    versionNote: 'Liferay 7.4 想定（<liferay-theme:defineObjects /> で自動注入）',
  },
  {
    id: 'theme-portlet-display',
    category: 'kernel-theme',
    fqn: 'com.liferay.portal.kernel.theme.PortletDisplay',
    memberName: 'getId / getRootPortletId / getTitle / isShowBackIcon',
    signature: 'themeDisplay.getPortletDisplay()',
    useCases: ['ポートレット情報', '画面状態', '戻る制御'],
    summary:
      '現在描画されているポートレット自身のID、タイトル、戻るアイコン表示設定、名前空間などを扱うオブジェクト。ThemeDisplay から取得できます。',
    linkedFeature: '戻るボタンの制御、ポートレット固有のCSSクラス・ログ識別子の出力。',
    jspExample: `<%
PortletDisplay portletDisplay = themeDisplay.getPortletDisplay();
portletDisplay.setShowBackIcon(true);
portletDisplay.setURLBack(backURL);
%>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'logos',
      line: '同じアプリを1ページに2つ配置すると getId() は別物、getRootPortletId() は同じになるよ。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'theme-layout',
    category: 'kernel-theme',
    fqn: 'com.liferay.portal.kernel.model.Layout',
    memberName: 'getPlid / getFriendlyURL / getName / isPrivateLayout',
    signature: 'themeDisplay.getLayout()',
    useCases: ['ページ情報', 'URL判定', '公開/非公開'],
    summary:
      'Liferay における1枚の「ページ」を表すモデルオブジェクト。ページ固有ID（plid）やフレンドリーURL、多言語タイトル、公開/非公開の区別などを保持します。',
    linkedFeature: '現在ページに応じたナビゲーション強調表示、パンくずやカスタムメタ出力。',
    jspExample: `<%
Layout currentLayout = themeDisplay.getLayout();
String friendlyURL = currentLayout.getFriendlyURL(locale);
long plid = currentLayout.getPlid();
%>`,
    relatedModuleIds: ['m2', 'm3', 'm6'],
    guideTip: {
      role: 'ethos',
      line: '画面の分岐条件に日本語ページ名を使うと翻訳で壊れる。判定には plid や friendlyURL を基準にしよう。',
    },
    versionNote: 'Liferay 7.4 想定（パッケージは kernel.model）',
  },
  {
    id: 'theme-group',
    category: 'kernel-theme',
    fqn: 'com.liferay.portal.kernel.model.Group',
    memberName: 'getGroupId / getName / getFriendlyURL / isSite',
    signature: 'themeDisplay.getScopeGroup()',
    useCases: ['サイト情報', 'スコープ判定', 'マルチサイト'],
    summary:
      'Liferay の「サイト」や「グローバル領域」「個人サイト」など、コンテンツをまとめるスコープ単位を表すモデル。groupId をキーに多くのデータ検索が行われます。',
    linkedFeature: 'サイト別のロゴ・設定・文言出し分け、データ取得時のスコープ絞り込み。',
    jspExample: `<%
Group scopeGroup = themeDisplay.getScopeGroup();
String siteName = scopeGroup.getDescriptiveName(locale);
boolean isStaging = scopeGroup.isStagingGroup();
%>`,
    relatedModuleIds: ['m2', 'm3', 'u3'],
    guideTip: {
      role: 'logos',
      line: 'Layout があるサイトと、データが保存されるスコープサイトは別の場合があるから scopeGroup を意識してね。',
    },
    versionNote: 'Liferay 7.4 想定（パッケージは kernel.model）',
  },

  // =========================================================================
  // kernel-service (7)
  // =========================================================================
  {
    id: 'svc-service-context-factory',
    category: 'kernel-service',
    fqn: 'com.liferay.portal.kernel.service.ServiceContextFactory',
    memberName: 'getInstance',
    signature: 'ServiceContextFactory.getInstance(PortletRequest portletRequest)',
    useCases: ['コンテキスト生成', 'サービス連携', '監査情報'],
    summary:
      'リクエストから companyId・scopeGroupId・userId・権限設定・タグ/カテゴリ情報などを詰めた ServiceContext を組み立てます。主に MVCCommand から LocalService へ渡す橋渡しです。',
    linkedFeature: '新規作成・更新サービス呼び出し時の共通メタ情報・ワークフロー連携。',
    jspExample: `<%
// 通常は MVCActionCommand / MVCCommand 側で生成する
ServiceContext serviceContext =
    ServiceContextFactory.getInstance(request);
long scopeGroupId = serviceContext.getScopeGroupId();
%>`,
    relatedModuleIds: ['m3', 'm7', 'm8', 'u3', 'u4'],
    guideTip: {
      role: 'ethos',
      line: 'JSPで直接ServiceContextを作って更新処理を走らせないこと。生成と更新はMVCActionCommandに閉じ込めよう。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'svc-user-local-service',
    category: 'kernel-service',
    fqn: 'com.liferay.portal.kernel.service.UserLocalServiceUtil',
    memberName: 'fetchUser / getUser / getUsersCount',
    signature: 'UserLocalServiceUtil.fetchUser(long userId)',
    useCases: ['ユーザー取得', '作成者表示', 'DB参照'],
    summary:
      'ユーザー情報の検索・取得を行うローカルサービスへの静的ラッパー。JSP内で既存コードが作成者名を表示するために呼んでいるケースをよく見かけます。',
    linkedFeature: '投稿者名や更新者情報の表示、ユーザー存在チェック。',
    jspExample: `<%
User author = UserLocalServiceUtil.fetchUser(entryUserId);
String authorName = (author != null) ? author.getFullName() : "-";
%>`,
    relatedModuleIds: ['m3', 'm7', 'm8', 'u3', 'u4'],
    guideTip: {
      role: 'ethos',
      line: '一覧ループ内で毎回 fetchUser すると N+1 問題になる。新規実装は DisplayContext でまとめて渡すのが鉄則だ。',
    },
    versionNote: 'Liferay 7.4 想定（新規OSGiコードでは @Reference 注入を推奨）',
  },
  {
    id: 'svc-layout-local-service',
    category: 'kernel-service',
    fqn: 'com.liferay.portal.kernel.service.LayoutLocalServiceUtil',
    memberName: 'fetchLayout / getLayout / getFriendlyURLLayout',
    signature: 'LayoutLocalServiceUtil.fetchLayout(long plid)',
    useCases: ['ページ取得', 'リンク解決', 'DB参照'],
    summary:
      'plid や friendlyURL からページ（Layout）情報を検索するローカルサービス。該当ページが存在しない可能性がある場合は例外を投げない fetch 系が安全です。',
    linkedFeature: '設定で指定された遷移先ページの実体取得とリンク生成。',
    jspExample: `<%
Layout targetLayout = LayoutLocalServiceUtil.fetchLayout(targetPlid);
boolean exists = (targetLayout != null);
%>`,
    relatedModuleIds: ['m3', 'm6', 'm7'],
    guideTip: {
      role: 'logos',
      line: 'getLayout は見つからないと NoSuchLayoutException を投げるよ。存在未確定なら fetchLayout を選ぼう。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'svc-group-local-service',
    category: 'kernel-service',
    fqn: 'com.liferay.portal.kernel.service.GroupLocalServiceUtil',
    memberName: 'fetchGroup / getGroup / fetchFriendlyURLGroup',
    signature: 'GroupLocalServiceUtil.fetchGroup(long groupId)',
    useCases: ['サイト取得', 'スコープ解決', 'DB参照'],
    summary:
      'groupId や friendlyURL からサイト（Group）を取得するローカルサービス。複数サイトを横断表示する管理画面や共通ヘッダーで参照されます。',
    linkedFeature: '別サイトの名称表示、サイトIDからフレンドリーURLへの変換。',
    jspExample: `<%
Group group = GroupLocalServiceUtil.fetchGroup(targetGroupId);
String groupLabel = (group != null) ? group.getDescriptiveName(locale) : "";
%>`,
    relatedModuleIds: ['m3', 'm7', 'u3', 'u4'],
    guideTip: {
      role: 'ethos',
      line: 'LocalService は権限チェックを通さない。一般ユーザーに見せるデータは必ず権限確認とセットで扱おう。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'svc-role-local-service',
    category: 'kernel-service',
    fqn: 'com.liferay.portal.kernel.service.RoleLocalServiceUtil',
    memberName: 'hasUserRole / fetchRole / getUserRoles',
    signature: 'RoleLocalServiceUtil.hasUserRole(long userId, long companyId, String name, boolean inherited)',
    useCases: ['ロール判定', '表示制御', '権限確認'],
    summary:
      'ロール情報の取得や、特定ユーザーが指定ロールを持つかの判定を提供するローカルサービス。inherited 引数で組織・グループ経由の継承ロールも含めるか選べます。',
    linkedFeature: '特定ロール向けの案内パネル出し分け、管理用補助表示の制御。',
    jspExample: `<%
boolean hasRole = RoleLocalServiceUtil.hasUserRole(
    themeDisplay.getUserId(), themeDisplay.getCompanyId(),
    "Site Content Reviewer", true);
%>`,
    relatedModuleIds: ['m3', 'm8'],
    guideTip: {
      role: 'ethos',
      line: 'ロール名での直接分岐は運用変更に弱い。可能な限り ActionKeys と PermissionChecker で「操作権限」を見よう。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'svc-portal-util-user',
    category: 'kernel-service',
    fqn: 'com.liferay.portal.kernel.util.PortalUtil',
    memberName: 'getUser / getUserId',
    signature: 'PortalUtil.getUser(HttpServletRequest request)',
    useCases: ['ユーザー取得', 'リクエスト変換', '認証確認'],
    summary:
      'リクエスト情報から現在ログイン中の User オブジェクトや userId を取得する定番ルート。未ログイン時は getUser() が null、getUserId() が 0L を返します。',
    linkedFeature: 'ThemeDisplay を持たないJSP断片やフィルター・サーブレット境界でのユーザー特定。',
    jspExample: `<%
User currentUser = PortalUtil.getUser(request);
long currentUserId = PortalUtil.getUserId(request);
%>`,
    relatedModuleIds: ['m3', 'm7', 'u3', 'u4'],
    guideTip: {
      role: 'pathos',
      line: '未ログイン時に currentUser.getFullName() を呼ぶと NullPointerException！必ず null チェックしよう。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'svc-dl-app-local-service',
    category: 'kernel-service',
    fqn: 'com.liferay.document.library.kernel.service.DLAppLocalServiceUtil',
    memberName: 'getFileEntry / getFolder / getFileEntries',
    signature: 'DLAppLocalServiceUtil.getFileEntry(long fileEntryId)',
    useCases: ['ドキュメント取得', 'ファイル参照', 'DB参照'],
    summary:
      'Documents and Media のファイル（FileEntry）やフォルダを操作する統一API。外部リポジトリやローカル保存の差異を吸収してくれます。',
    linkedFeature: '添付ファイルのタイトル・サイズ表示、画像サムネイル情報取得。',
    jspExample: `<%
FileEntry fileEntry = DLAppLocalServiceUtil.getFileEntry(fileEntryId);
String fileName = fileEntry.getTitle();
long byteSize = fileEntry.getSize();
%>`,
    relatedModuleIds: ['m3', 'm8'],
    guideTip: {
      role: 'ethos',
      line: 'JSPで直接ファイルを漁る設計は再利用性が低い。URL生成や例外処理も含めて DisplayContext 側へ寄せよう。',
    },
    versionNote: 'Liferay 7.4 想定（パッケージは document.library.kernel.service）',
  },

  // =========================================================================
  // kernel-security (5)
  // =========================================================================
  {
    id: 'sec-permission-checker',
    category: 'kernel-security',
    fqn: 'com.liferay.portal.kernel.security.permission.PermissionChecker',
    memberName: 'hasPermission / isOmniadmin / isGroupAdmin',
    signature: 'permissionChecker.hasPermission(long groupId, String name, long primKey, String actionId)',
    useCases: ['権限判定', '表示制御', 'セキュリティ', '移行差分注意'],
    summary:
      '現在ユーザーの操作権限を評価する中核オブジェクト。ThemeDisplay から取得し、ボタンやメニューを表示する前に「この操作を許可してよいか」を確認します。',
    linkedFeature: '編集・削除ボタンの表示/非表示判定、管理リンクの出し分け。',
    jspExample: `<%
boolean canUpdate = permissionChecker.hasPermission(
    scopeGroupId, "com.example.model.Item", itemId, ActionKeys.UPDATE);
%>
<c:if test="<%= canUpdate %>">
    <clay:button displayType="secondary" label="edit" />
</c:if>`,
    relatedModuleIds: ['m2', 'm3', 'm8', 'u3', 'u4'],
    guideTip: {
      role: 'ethos',
      line: 'JSPでボタンを隠すだけでは防御にならない。ActionCommand 側でも同じ権限チェックを必ず二重に行うこと。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'sec-portal-permission',
    category: 'kernel-security',
    fqn: 'com.liferay.portal.kernel.service.permission.PortalPermissionUtil',
    memberName: 'contains',
    signature: 'PortalPermissionUtil.contains(PermissionChecker permissionChecker, String actionId)',
    useCases: ['ポータル権限', '管理判定', '表示制御'],
    summary:
      '特定のサイトやレコードではなく、ポータル全体に対する管理系権限（例：サイト作成や全体設定変更など）をユーザーが持っているか判定するユーティリティです。',
    linkedFeature: '全体管理メニューやシステム横断機能の表示可否判定。',
    jspExample: `<%
boolean canAddCommunity = PortalPermissionUtil.contains(
    permissionChecker, ActionKeys.ADD_COMMUNITY);
%>`,
    relatedModuleIds: ['m3', 'm8'],
    guideTip: {
      role: 'logos',
      line: 'モデル単位の権限は ModelResourcePermission、ポータル全体は PortalPermissionUtil と層で使い分けるよ。',
    },
    versionNote: 'Liferay 7.4 想定（パッケージは kernel.service.permission）',
  },
  {
    id: 'sec-action-keys',
    category: 'kernel-security',
    fqn: 'com.liferay.portal.kernel.security.permission.ActionKeys',
    memberName: 'VIEW / UPDATE / DELETE / ADD_ENTRY / PERMISSIONS',
    signature: 'public static final String UPDATE = "UPDATE";',
    useCases: ['定数キー', '権限判定', 'アクション識別'],
    summary:
      'Liferay 標準の操作権限名を集約した定数クラス。PermissionChecker やカスタムの権限ヘルパーへ渡すアクション文字列のタイポを防ぎます。',
    linkedFeature: '権限チェック時のアクション識別子指定、resource-actions XMLとの対応付け。',
    jspExample: `<%
boolean canDelete = permissionChecker.hasPermission(
    scopeGroupId, modelClassName, entryId, ActionKeys.DELETE);
%>`,
    relatedModuleIds: ['m3'],
    guideTip: {
      role: 'pathos',
      line: '"UPADTE" みたいな綴りミスで権限判定がずっと false になる事故を ActionKeys 定数が防いでくれるね！',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'sec-permission-thread-local',
    category: 'kernel-security',
    fqn: 'com.liferay.portal.kernel.security.permission.PermissionThreadLocal',
    memberName: 'getPermissionChecker',
    signature: 'PermissionThreadLocal.getPermissionChecker()',
    useCases: ['権限取得', 'スレッド境界', '診断'],
    summary:
      '現在実行中のスレッドに紐づけられた PermissionChecker を参照するクラス。JSP では通常 themeDisplay.getPermissionChecker() が使えるため、主に内部ヘルパー読み解きで遭遇します。',
    linkedFeature: 'ThemeDisplay を引数で受け取らないユーティリティ内部での権限参照。',
    jspExample: `<%
// JSPでは通常 themeDisplay.getPermissionChecker() を優先する
PermissionChecker pc = PermissionThreadLocal.getPermissionChecker();
%>`,
    relatedModuleIds: ['m3', 'm7', 'u3', 'u4'],
    guideTip: {
      role: 'ethos',
      line: '非同期スレッドやバッチでは未設定（null）になり得る。JSPやコマンドでは ThemeDisplay 経由を基本にしよう。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'sec-auth-token',
    category: 'kernel-security',
    fqn: 'com.liferay.portal.kernel.security.auth.AuthTokenUtil',
    memberName: 'getToken / checkCSRFToken',
    signature: 'AuthTokenUtil.getToken(HttpServletRequest request)',
    useCases: ['CSRF対策', 'セキュリティ', 'トークン', '移行差分注意'],
    summary:
      'CSRF（クロスサイトリクエストフォージェリ）対策用のトークン値（p_auth）を取得・検証するクラス。独自 fetch / Ajax 呼び出しで ActionURL を叩く際などに意識が必要です。',
    linkedFeature: 'フォーム送信や手動構築URLへの p_auth トークン付与と検証。',
    jspExample: `<%
String authToken = AuthTokenUtil.getToken(request);
%>
<input name="p_auth" type="hidden" value="<%= HtmlUtil.escapeAttribute(authToken) %>" />`,
    relatedModuleIds: ['m3', 'm7', 'm8', 'u3', 'u4'],
    guideTip: {
      role: 'ethos',
      line: 'ActionURL が 403 や権限エラーで弾かれたら、まず p_auth トークンの欠落と名前空間を確認する習慣を持とう。',
    },
    versionNote: 'Liferay 7.4 想定（通常は PortletURLBuilder や aui:form が自動付与）',
  },

  // =========================================================================
  // kernel-portlet (5)
  // =========================================================================
  {
    id: 'portlet-url-builder',
    category: 'kernel-portlet',
    fqn: 'com.liferay.portal.kernel.portlet.url.builder.PortletURLBuilder',
    memberName: 'createRenderURL / createActionURL / createResourceURL',
    signature: 'PortletURLBuilder.createRenderURL(liferayPortletResponse).setParameter(...).buildString()',
    useCases: ['URL生成', 'Fluent API', '遷移設計'],
    summary:
      'Render / Action / Resource の各 PortletURL をチェーン形式で安全に組み立てるモダンなビルダー。setMVCRenderCommandName や setRedirect を読みやすく記述できます。',
    linkedFeature: '一覧→詳細・編集画面への遷移リンク、フォーム送信先ActionURLの構築。',
    jspExample: `<%
String editURL = PortletURLBuilder.createRenderURL(liferayPortletResponse)
    .setMVCRenderCommandName("/items/edit")
    .setRedirect(currentURL)
    .setParameter("itemId", itemId)
    .buildString();
%>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'logos',
      line: '旧来の PortletURL.setParameter の羅列より意図が一目瞭然。7.4 の標準JSPを読むと頻繁に出会うよ。',
    },
    versionNote: 'Liferay 7.4 想定（7.4 で標準化された URL ビルダー）',
  },
  {
    id: 'portlet-param-util-render',
    category: 'kernel-portlet',
    fqn: 'javax.portlet.RenderRequest',
    memberName: 'getRenderParameters / getAttribute',
    signature: 'renderRequest.getRenderParameters().getValue(String name)',
    useCases: ['リクエスト取得', 'Portlet3.0', '描画制御'],
    summary:
      'Portlet の描画フェーズで渡されるリクエストオブジェクト。Portlet 3.0 では getRenderParameters() で公開・固有パラメータへ型安全にアクセスでき、ParamUtil とも併用されます。',
    linkedFeature: 'MVCRenderCommand から JSP へ渡した属性の受け取り、現在の描画パラメータ参照。',
    jspExample: `<%
String viewMode = renderRequest.getRenderParameters().getValue("viewMode");
Object displayContext = renderRequest.getAttribute("myDisplayContext");
%>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'logos',
      line: 'renderRequest は portlet:defineObjects で注入される。HttpServletRequest との違いを意識して追跡しよう。',
    },
    versionNote: 'Liferay 7.4 想定（Portlet 3.0 / javax.portlet）',
  },
  {
    id: 'portlet-action-request',
    category: 'kernel-portlet',
    fqn: 'javax.portlet.ActionRequest',
    memberName: 'getParameter / getPortletSession',
    signature: 'ParamUtil.getString(actionRequest, String param)',
    useCases: ['更新処理', 'Actionフェーズ', 'MVC追跡'],
    summary:
      'フォーム送信など状態を変更する Action フェーズのリクエスト。JSP内では直接使わず、JSPの送信先（MVCActionCommand）を追跡する際の終点として読み解きます。',
    linkedFeature: '保存・削除・ステータス変更といったサーバー側の更新処理の起点。',
    jspExample: `// JSP 側ではなく送信先の MVCActionCommand 側で受け取る
protected void doProcessAction(
    ActionRequest actionRequest, ActionResponse actionResponse) {
    String name = ParamUtil.getString(actionRequest, "name");
}`,
    relatedModuleIds: ['m1', 'm3', 'm7'],
    guideTip: {
      role: 'ethos',
      line: 'Actionフェーズは副作用を処理し、Renderフェーズ（JSP）は描画だけを行う。この2段構えが不具合調査の地図になる。',
    },
    versionNote: 'Liferay 7.4 想定（Portlet 3.0 / javax.portlet）',
  },
  {
    id: 'portlet-resource-url',
    category: 'kernel-portlet',
    fqn: 'javax.portlet.ResourceURL',
    memberName: 'setResourceID / toString',
    signature: 'PortletURLBuilder.createResourceURL(liferayPortletResponse).setResourceID(...)',
    useCases: ['Ajax通信', 'ファイルDL', 'JSON応答'],
    summary:
      'ページ全体を再描画せず、JSON・CSV・PDF などのデータだけをポートレットから返すための URL。MVCResourceCommand と組み合わせて非同期UIを構築します。',
    linkedFeature: 'オートコンプリート検索、エクスポートダウンロード、部分データ取得。',
    jspExample: `<%
String exportURL = PortletURLBuilder.createResourceURL(liferayPortletResponse)
    .setResourceID("/items/export_csv")
    .buildString();
%>
<clay:link href="<%= exportURL %>" label="CSV出力" />`,
    relatedModuleIds: ['m3', 'm7', 'm8', 'u3', 'u4'],
    guideTip: {
      role: 'logos',
      line: 'serveResource はポータルのテーマHTMLを挟まず応答するから、API風の通信やファイル配信に向いているよ。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'portlet-mvc-command',
    category: 'kernel-portlet',
    fqn: 'com.liferay.portal.kernel.portlet.bridges.mvc.MVCRenderCommand',
    memberName: 'render',
    signature: 'String render(RenderRequest renderRequest, RenderResponse renderResponse)',
    useCases: ['MVC制御', 'JSP遷移', 'コード追跡'],
    summary:
      'mvc.command.name パラメータに応じて描画前の準備処理を行い、表示する JSP パスを返す OSGi コンポーネント。既存JSPを調べるときに「どのJavaから呼ばれたか」の要となります。',
    linkedFeature: 'DisplayContext の生成・request属性セット・表示先JSPパスの振り分け。',
    jspExample: `// OSGi Service として登録されたコマンドがJSPパスを返す
@Override
public String render(RenderRequest req, RenderResponse res) {
    req.setAttribute("itemDisplayContext", new ItemDisplayContext(req));
    return "/items/view.jsp";
}`,
    relatedModuleIds: ['m1', 'm5', 'm7', 'm8', 'u1', 'u3'],
    guideTip: {
      role: 'ethos',
      line: 'JSPだけ読んで悩まないこと。mvcRenderCommandName を検索して上流のCommandとDisplayContextを先に押さえよう。',
    },
    versionNote: 'Liferay 7.4 想定',
  },

  // =========================================================================
  // taglib (10)
  // =========================================================================
  {
    id: 'tag-theme-define-objects',
    category: 'taglib',
    fqn: 'liferay-theme:defineObjects',
    memberName: '<liferay-theme:defineObjects />',
    useCases: ['暗黙オブジェクト', 'init.jsp', '必須宣言', '移行差分注意'],
    summary:
      'themeDisplay・company・user・layout・scopeGroupId・permissionChecker・locale・timeZone などの重要変数を JSP 内に一括で定義するタグ。通常は init.jsp に記述されます。',
    linkedFeature: 'JSP全体におけるLiferayコンテキスト変数の初期化。',
    jspExample: `<%@ taglib uri="http://liferay.com/tld/theme" prefix="liferay-theme" %>
<liferay-theme:defineObjects />
<p>Site ID: <%= scopeGroupId %></p>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'pathos',
      line: '「この変数どこで宣言されてるの？」と思ったら、だいたい init.jsp のこの1行が正体だよ！',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'tag-portlet-define-objects',
    category: 'taglib',
    fqn: 'portlet:defineObjects',
    memberName: '<portlet:defineObjects />',
    useCases: ['暗黙オブジェクト', 'init.jsp', 'Portlet連携'],
    summary:
      'renderRequest・renderResponse・liferayPortletRequest・liferayPortletResponse・portletPreferences といった Portlet 固有の暗黙オブジェクトを JSP に導入するタグです。',
    linkedFeature: 'PortletURLBuilder の生成元やポートレット設定値の参照準備。',
    jspExample: `<%@ taglib uri="http://java.sun.com/portlet_2_0" prefix="portlet" %>
<portlet:defineObjects />
<%
String ns = liferayPortletResponse.getNamespace();
%>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'logos',
      line: 'liferay-theme:defineObjects と並べて init.jsp の先頭に置くのが Liferay JSP の定石だよ。',
    },
    versionNote: 'Liferay 7.4 想定（Portlet 3.0 環境でも標準利用）',
  },
  {
    id: 'tag-liferay-ui-message',
    category: 'taglib',
    fqn: 'liferay-ui:message',
    memberName: '<liferay-ui:message key="..." />',
    useCases: ['多言語対応', 'UI表示', 'ラベル', '移行差分注意'],
    summary:
      'Language.properties に定義されたキーを現在のユーザーロケールに合わせて表示するタグ。arguments 属性で {0} 等の動的差し込みにも対応します。',
    linkedFeature: '見出し・説明文・ボタン名・エラー通知の国際化（i18n）。',
    jspExample: `<liferay-ui:message key="welcome-to-site" />
<liferay-ui:message
    arguments="<%= itemCount %>"
    key="x-records-found" />`,
    relatedModuleIds: ['m2', 'm7', 'u3'],
    guideTip: {
      role: 'logos',
      line: '翻訳キーが見つからないときはそのままキー文字列が出るから、デバッグ時は言語バンドルも疑ってね。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'tag-liferay-ui-icon',
    category: 'taglib',
    fqn: 'liferay-ui:icon',
    memberName: '<liferay-ui:icon message="..." url="..." />',
    useCases: ['メニュー項目', 'アクションリンク', 'UI表示'],
    summary:
      'アイコン付きのリンクやドロップダウンメニュー項目を描画するクラシックなUIタグ。既存管理画面やアクションメニューのJSPで広く残っています。',
    linkedFeature: '一覧のケバブメニュー（編集・権限・削除）内の操作項目表示。',
    jspExample: `<liferay-ui:icon
    message="edit"
    url="<%= editURL %>" />`,
    relatedModuleIds: ['m2', 'm4', 'm7'],
    guideTip: {
      role: 'ethos',
      line: '既存コードの読解には必須だが、新規UIでは Clay タグ（clay:dropdown-actions 等）を選ぶ方が将来性が高いよ。',
    },
    versionNote: 'Liferay 7.4 想定（Clay 移行過渡期のため既存JSPで頻出）',
  },
  {
    id: 'tag-liferay-util-include',
    category: 'taglib',
    fqn: 'liferay-util:include',
    memberName: '<liferay-util:include page="..." servletContext="..." />',
    useCases: ['JSP分割', '共通部品', '描画委譲', '移行差分注意'],
    summary:
      '別の JSP ファイルを指定の ServletContext（通常は application）でインクルードして描画するタグ。静的な <%@ include %> と異なり実行時に読み込まれます。',
    linkedFeature: 'タブごとのサブJSP切り替え、他OSGiモジュール提供JSPの呼び出し。',
    jspExample: `<liferay-util:include
    page="/items/toolbar.jsp"
    servletContext="<%= application %>" />`,
    relatedModuleIds: ['m2', 'm4', 'm5', 'm7', 'u2', 'u3'],
    guideTip: {
      role: 'logos',
      line: 'Fragment で親JSPを変えずに子の /items/toolbar.jsp だけ上書きできるのは、この動的読込のおかげだよ。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'tag-liferay-util-dynamic-include',
    category: 'taglib',
    fqn: 'liferay-util:dynamic-include',
    memberName: '<liferay-util:dynamic-include key="..." />',
    useCases: ['非破壊拡張', 'フックポイント', 'OSGi連携', '移行差分注意'],
    summary:
      'JSP 上に「差し込みスロット」を開けるタグ。OSGi の DynamicInclude サービスとして登録されたモジュールが、JSP本体を上書きせずにHTMLやスクリプトを挿入できます。',
    linkedFeature: '共通ヘッダーへのJS追加、既存フォーム末尾への独自項目差し込み。',
    jspExample: `<liferay-util:dynamic-include
    key="com.liferay.example.web#/items/view.jsp#post" />`,
    relatedModuleIds: ['m1', 'm5', 'm7', 'm8', 'u1', 'u3'],
    guideTip: {
      role: 'ethos',
      line: 'まず既存JSPにこの key があるか探そう。上書きせずに拡張できるなら、保守コストは桁違いに下がる。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'tag-clay-button',
    category: 'taglib',
    fqn: 'clay:button',
    memberName: '<clay:button displayType="..." label="..." />',
    useCases: ['Clay UI', 'ボタン', 'アクセシビリティ', '移行差分注意'],
    summary:
      'Liferay のデザインシステム Clay に準拠したボタンを描画するタグ。primary / secondary / unstyled などのバリアントやアイコン・ローカライズラベルを簡潔に指定できます。',
    linkedFeature: 'アクションバー、モーダル操作、フォーム送信ボタンの統一表現。',
    jspExample: `<clay:button
    displayType="primary"
    label="save"
    type="submit" />`,
    relatedModuleIds: ['m2', 'm5', 'u3'],
    guideTip: {
      role: 'logos',
      line: '素の <button class="btn ..."> を書くより Clay の更新に追従しやすいのが大きな利点だね。',
    },
    versionNote: 'Liferay 7.4 想定（Clay 3 系ベース）',
  },
  {
    id: 'tag-clay-icon',
    category: 'taglib',
    fqn: 'clay:icon',
    memberName: '<clay:icon symbol="..." />',
    useCases: ['Clay UI', 'SVGアイコン', 'UI表示'],
    summary:
      'テーマが配信する Lexicon/Clay SVG スプライトからシンボル名でアイコンを描画するタグ。軽量で解像度に依存せず、サイズや補助クラスを付与できます。',
    linkedFeature: 'ステータス表示、ボタン内アイコン、空状態ビジュアルの描画。',
    jspExample: `<clay:icon symbol="check-circle" />
<clay:icon cssClass="text-muted" symbol="info-circle" />`,
    relatedModuleIds: ['m2', 'm5', 'u3'],
    guideTip: {
      role: 'pathos',
      line: 'symbol 名を間違えてもエラーにならず空白になるから、表示されないときは綴りをチェックしよう！',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'tag-aui-form',
    category: 'taglib',
    fqn: 'aui:form',
    memberName: '<aui:form action="..." method="post" name="fm">',
    useCases: ['フォーム送信', '名前空間', 'CSRF対策', '移行差分注意'],
    summary:
      'Liferay のポートレット名前空間を自動付与してフォームを描画するタグ。name="fm" や onSubmit と組み合わせ、ActionURL や RenderURL へ安全にデータを送信します。',
    linkedFeature: '検索フォーム、設定変更フォーム、エンティティ登録/更新フォーム。',
    jspExample: `<aui:form action="<%= saveURL %>" method="post" name="fm">
    <aui:input name="title" type="text" />
    <clay:button label="save" type="submit" />
</aui:form>`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'logos',
      line: 'name や id にポートレット名前空間が自動で付くので、同じページに複数ポートレットがあっても衝突しないよ。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
  {
    id: 'tag-aui-input',
    category: 'taglib',
    fqn: 'aui:input',
    memberName: '<aui:input name="..." type="..." value="..." />',
    useCases: ['フォーム入力', 'モデル連携', 'バリデーション'],
    summary:
      'ラベル・名前空間付き name/id・モデル値バインド・検証ルールをまとめて生成する入力タグ。aui:model-context と組み合わせると編集フォームを極めて短く記述できます。',
    linkedFeature: 'テキスト入力、隠し項目（hidden）、チェックボックス、日付入力。',
    jspExample: `<aui:input name="redirect" type="hidden" value="<%= currentURL %>" />
<aui:input label="item-title" name="title" required="<%= true %>" />`,
    relatedModuleIds: ['m2', 'm3', 'm7', 'u3'],
    guideTip: {
      role: 'ethos',
      line: 'hidden 項目に値を入れるとき、aui:input の外で素の input に変えると名前空間が抜けてCommand側で取れないぞ。',
    },
    versionNote: 'Liferay 7.4 想定',
  },
];
