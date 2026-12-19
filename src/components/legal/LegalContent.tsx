import { BookOpenCheck, FileText, Lock, ShieldAlert, Scale } from 'lucide-react';

const OSS_LICENSES = [
  {
    name: 'React / React DOM',
    license: 'MIT License',
    usage: 'UIコンポーネント構築・レンダリング',
  },
  {
    name: 'React Router DOM',
    license: 'MIT License',
    usage: 'クライアントサイド HashRouter ルーティング',
  },
  {
    name: 'Lucide React',
    license: 'ISC License',
    usage: 'UIアイコンコンポーネント',
  },
  {
    name: 'Vite',
    license: 'MIT License',
    usage: '開発サーバー・静的バンドルビルド',
  },
  {
    name: 'TypeScript',
    license: 'Apache License 2.0',
    usage: '静的型検査・トランスパイル',
  },
  {
    name: 'その他ビルド時推移的依存パッケージ（計72パッケージ）',
    license: 'MIT / ISC / Apache-2.0 / BSD-3-Clause / CC-BY-4.0',
    usage: 'Viteビルドツールチェーン（GPL/AGPL/LGPL/SSPL等のコピーレフト系不使用）',
  },
  {
    name: 'Google Fonts（Inter / Noto Sans JP / JetBrains Mono）',
    license: 'SIL Open Font License 1.1',
    usage: '本文・見出し・コード表示タイポグラフィ（未読込時はシステムフォントへフォールバック）',
  },
];

export function LegalContent() {
  return (
    <div className="legal-stack">
      <section className="legal-section" aria-labelledby="legal-trademark">
        <h2 id="legal-trademark">
          <Scale size={20} color="var(--color-ultramarine)" aria-hidden="true" />
          商標表記
        </h2>
        <p>
          <strong>Liferay</strong> および関連する名称・ロゴは、<strong>Liferay, Inc.</strong>{' '}
          の登録商標または商標です。その他の製品名・サービス名・企業名は、各社の登録商標または商標です。
        </p>
      </section>

      <section className="legal-section" aria-labelledby="legal-unofficial">
        <h2 id="legal-unofficial">
          <ShieldAlert size={20} color="var(--color-pink)" aria-hidden="true" />
          非公式教材に関する免責
        </h2>
        <p>
          本サイト（<strong>JSP Craft Lab</strong>）は、Liferay の JSP
          読解およびカスタマイズ手法の学習を支援するために作成された<strong>非公式の学習教材</strong>です。
          Liferay, Inc. による公式提供・承認・提携・推薦を受けたものではありません。
        </p>
        <ul>
          <li>
            掲載内容は一般的な Liferay 7.4 / Quarterly Releases の仕組みを参考にした学習用の解説です。
            バージョンや環境構成（DXP / Portal CE、SaaS / PaaS / Self-Hosted）によって挙動や推奨手順が異なる場合があります。
          </li>
          <li>
            実務での導入・改修・アップグレード時は、必ず対象バージョンの公式ドキュメントおよび実機検証の結果を優先してください。
          </li>
          <li>
            本サイトの情報を利用したことにより生じた損害・不具合等について、制作者は一切の責任を負いません。
          </li>
        </ul>
      </section>

      <section className="legal-section" aria-labelledby="legal-original">
        <h2 id="legal-original">
          <BookOpenCheck size={20} color="var(--color-peridot-text)" aria-hidden="true" />
          完全オリジナルコンテンツ・Javadoc 非転載ポリシー
        </h2>
        <p>
          本サイトは著作権およびライセンス遵守を徹底し、以下の原則で制作されています。
        </p>
        <ul>
          <li>
            すべての図解、解説文、3ガイドキャラクターおよび掛け合いセリフ、演習問題、サンプルコードは完全オリジナルで作成しています。
          </li>
          <li>
            Liferay 公式の Javadoc 本文、公式ドキュメントの文章、ソースコード実装本体（JSP や Java 実装ファイル等）の転載・複製は一切行っていません。
          </li>
          <li>
            API辞書に記載されているパッケージ名・クラス名・メソッド名・タグ名（例:{' '}
            <code>com.liferay.portal.kernel.*</code>）は、技術的識別子として必要な範囲のみを参照し、機能説明や利用例はすべて独自の表現で記述しています。
          </li>
          <li>
            アバターやブランドマーク等のビジュアル素材はすべてインライン SVG による自作であり、外部画像素材は使用していません。
          </li>
        </ul>
      </section>

      <section className="legal-section" aria-labelledby="legal-oss">
        <h2 id="legal-oss">
          <FileText size={20} color="var(--color-ultramarine)" aria-hidden="true" />
          利用オープンソースライセンス一覧
        </h2>
        <p>
          本サイトは以下のオープンソースソフトウェアおよびフォントを利用して構築されています。各プロジェクトの作者およびコントリビューターに感謝します。
        </p>
        <div className="legal-table-wrap">
          <table className="legal-table">
            <thead>
              <tr>
                <th>名称</th>
                <th>ライセンス</th>
                <th>主な用途</th>
              </tr>
            </thead>
            <tbody>
              {OSS_LICENSES.map((item) => (
                <tr key={item.name}>
                  <td>
                    <strong>{item.name}</strong>
                  </td>
                  <td>{item.license}</td>
                  <td>{item.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="legal-section" aria-labelledby="legal-privacy">
        <h2 id="legal-privacy">
          <Lock size={20} color="var(--color-peridot-text)" aria-hidden="true" />
          サーバーレス・プライバシーポリシー
        </h2>
        <p>
          本サイトは完全な静的 SPA（Single Page Application）として動作し、バックエンドサーバーを持ちません。
        </p>
        <ul>
          <li>
            完了スライド、正答履歴、ブックマーク、連続学習日数、ガイド表示設定などの学習データは、すべてお使いのブラウザの{' '}
            <code>localStorage</code>（キー: <code>jsp_craft_lab_progress_v1</code>）にのみ保存されます。
          </li>
          <li>
            学習データや個人情報を外部サーバーへ送信・収集・トラッキングする処理は一切ありません。
          </li>
          <li>
            別ブラウザや別端末へ進捗を移行する場合は、ホーム画面の「学習進捗のバックアップ（JSON出力 / 読込）」機能をご利用ください。
          </li>
        </ul>
      </section>
    </div>
  );
}
