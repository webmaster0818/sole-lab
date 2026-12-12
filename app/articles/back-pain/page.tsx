import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import MedicalDisclaimer from "../../components/MedicalDisclaimer";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title: "インソールと腰痛の関係｜選び方と、公式情報で確かめられること",
  description:
    "インソールと腰痛の関係を、選び方と併用したい対策から整理。ピットソール・ランウェイキュアソール・スリムアップインソールの公式サイトに腰痛の改善効果の記載があるかも確認しました（2026年12月1日）。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/back-pain/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "インソールと腰痛の関係｜選び方と、公式情報で確かめられること",
    description:
      "インソールと腰痛の関係を、選び方と併用したい対策から整理。3商品の公式サイトに腰痛の改善効果の記載があるかも確認しました。",
    url: "https://sole-laboratory.com/articles/back-pain/",
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "インソールと腰痛の関係｜選び方と、公式情報で確かめられること",
  description:
    "インソールと腰痛の関係を、選び方と併用したい対策から整理。3商品の公式サイトに腰痛の改善効果の記載があるかも確認しました。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-05-17",
  dateModified: "2026-12-01",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "インソールで腰痛は本当に改善しますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "インソールで腰痛が治ると言い切れる根拠は、当サイトでは確認できていません。当サイトで紹介している3商品の公式サイトには、腰痛が改善する・腰への負担が減るといった効果の記載はありません（2026年12月1日確認）。痛みが続く場合や、しびれがある場合は医療機関を受診してください。",
      },
    },
    {
      "@type": "Question",
      name: "腰痛改善にはどんなインソールを選ぶべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "まずは普段履く靴に入るサイズと形かを確認してください。腰痛への効果で選べるほどの公開データは、紹介している3商品の公式サイトにはありません。選び方の考え方は本文の「腰痛が気になる人のインソール選び」にまとめています。",
      },
    },
    {
      "@type": "Question",
      name: "インソールで腰痛が改善するまでどのくらいかかりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "改善までの期間を示した公式データは、紹介している3商品にはありません（2026年12月1日確認）。期間の目安は書かずにおきます。痛みが続く場合は医療機関に相談してください。",
      },
    },
    {
      "@type": "Question",
      name: "立ち仕事で腰が痛い場合もインソールは有効ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "立ち仕事の腰痛にインソールが有効だと示す公式データは、紹介している3商品にはありません。立ち仕事で足が疲れやすい場合に使う人はいますが、腰の痛みが続くときは医療機関に相談してください。",
      },
    },
    {
      "@type": "Question",
      name: "腰痛持ちにおすすめのインソールはありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "腰痛への効果で特定の商品をおすすめできる根拠は確認できていません。ピットソールはBMZ社の特許構造（販売元の公式リリース 2022年4月）を使っていますが、特許は構造についてのもので腰痛への効果を示すものではありません。",
      },
    },
  ],
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "ホーム",
      item: "https://sole-laboratory.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "知識・コラム",
      item: "https://sole-laboratory.com/articles/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "インソールと腰痛の関係",
      item: "https://sole-laboratory.com/articles/back-pain/",
    },
  ],
};

export default function BackPainPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
      />

      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "インソールと腰痛の関係" }]} />

      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">
            インソール 腰痛 改善
          </p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            インソールと<span className="text-[#8a6a4f]">腰痛</span>の関係
            <br className="md:hidden" />
            選び方と、公式情報で確かめられること
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            腰痛の原因は腰だけにあるとは限りません。足元の歪みが骨盤を通じて腰に悪影響を与えることも。
            <br className="hidden md:block" />
            インソールを選ぶときの考え方と、併用したい対策を整理します。
          </p>
        </div>
      </section>

      {/* AI Overviews 結論ボックス */}
      <div className="max-w-4xl mx-auto px-4 mt-4">
        <div className="bg-[#faf7f3] border-l-4 border-[#8a6a4f] p-4 rounded-r-lg text-sm text-gray-700">
          <p className="font-bold text-gray-900 mb-1">この記事の結論</p>
          <p>インソールは腰痛の治療器具ではありません。当サイトで紹介している3商品の公式サイトには、腰痛が改善する・腰への負担が減るといった効果の記載はありません（2026年12月1日確認）。腰の痛みが続く場合は、まず医療機関に相談してください。インソールを選ぶ場合は、靴に合うサイズと形を優先します。</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4">
        <MedicalDisclaimer />
      </div>

      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事の内容</p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li><a href="#mechanism" className="hover:text-[#8a6a4f] transition-colors">1. 足元の歪みが腰痛を引き起こすメカニズム</a></li>
            <li><a href="#types" className="hover:text-[#8a6a4f] transition-colors">2. インソールを検討する人が多い腰痛の場面</a></li>
            <li><a href="#improvement" className="hover:text-[#8a6a4f] transition-colors">3. インソールで腰痛が改善するか（公式情報で確かめられること）</a></li>
            <li><a href="#how-to-choose" className="hover:text-[#8a6a4f] transition-colors">4. 腰痛が気になる人のインソール選び</a></li>
            <li><a href="#exercise" className="hover:text-[#8a6a4f] transition-colors">5. インソールと併用したい腰痛対策</a></li>
            <li><a href="#recommend" className="hover:text-[#8a6a4f] transition-colors">6. おすすめインソール3選</a></li>
            <li><a href="#faq" className="hover:text-[#8a6a4f] transition-colors">7. よくある質問（FAQ）</a></li>
            <li><a href="#summary" className="hover:text-[#8a6a4f] transition-colors">8. まとめ</a></li>
          </ol>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <section id="mechanism" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">
            足元の歪みが腰痛を引き起こすメカニズム
          </h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            「腰が痛い」というと、多くの方は腰そのものに問題があると考えます。しかし実際には、足元の歪みが骨盤や背骨のアライメントに影響し、結果として腰に過度な負担がかかっているケースが少なくありません。人体は足から頭までが一つの運動連鎖でつながっているためです。
          </p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
            足裏アーチの崩れと骨盤の関係
          </h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            足裏のアーチが崩れると、足首が内側に倒れ込む「過回内（オーバープロネーション）」が起こります。足首が内側に倒れると、膝が内側に引っ張られ（ニーイン）、さらに骨盤が前傾して腰椎の前弯が強くなります。この一連の連鎖反応により、腰の筋肉や椎間板に過度なストレスがかかり、腰痛を引き起こします。
          </p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
            左右のバランス崩れによる影響
          </h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            左右の足のアーチ高さや歩き方に差があると、骨盤が左右に傾きます。例えば右足のアーチが左足より低い場合、右側の骨盤が下がり、背骨が代償的にカーブして左の腰に負担が集中します。このような非対称性は、片側だけに現れる腰痛の原因となることがあります。
          </p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
            衝撃吸収不足と腰への振動
          </h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            足裏のクッション機能が不十分だと、歩行時の衝撃が膝や股関節を経由して腰に直接伝わります。コンクリートの上を薄い靴底で長時間歩くと腰が痛くなるのはこの理由です。
          </p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
            歩行姿勢の乱れと慢性的な腰痛
          </h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            足元が不安定だと、身体は無意識にバランスを取ろうとして不自然な歩き方になります。腰を反らせたり、骨盤を左右に揺らしたりする歩行パターンは、腰椎周辺の筋肉に慢性的な疲労を蓄積させます。この状態が長く続くと、筋筋膜性腰痛や椎間関節の摩耗につながるリスクがあります。
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-amber-700">ポイント：</span>
              腰痛の約8割は「非特異的腰痛」と呼ばれ、画像検査で明確な原因が見つからないものです。原因が特定しにくい腰痛も多いため、自己判断せず医療機関で相談してください。
            </p>
          </div>
        </section>

        <section id="types" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">
            インソールを検討する人が多い腰痛の場面
          </h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            インソールを検討する人が多いのは、次のような場面です。ただし、どの場面でもインソールで腰痛が改善すると示した公式データは、紹介している3商品にはありません。
          </p>

          <div className="space-y-4 mb-6">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">長時間歩くと腰が痛くなる</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                歩行時間に比例して腰痛が悪化する場合、足裏の衝撃吸収不足や歩行姿勢の問題が考えられます。靴とインソールを見直す人が多い場面です。
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">立ち仕事で腰が疲れる</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                長時間の立位で足裏のアーチが崩れ、骨盤が前傾することで腰の筋肉に負担がかかります。
                <Link href="/articles/standing-work/" className="text-[#8a6a4f] hover:underline">立ち仕事とインソール</Link>
                の記事で、靴選びの考え方をまとめています。
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">扁平足や外反母趾がある方の腰痛</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                扁平足や外反母趾など、足の形が気になってインソールを検討する人もいます。
                <Link href="/articles/flat-feet/" className="text-[#8a6a4f] hover:underline">扁平足とインソール</Link>
                の記事もあわせて参考にしてください。足の状態が気になる場合は医療機関に相談してください。
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">反り腰タイプの腰痛</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                骨盤が過度に前傾し、腰椎が反りすぎている方の腰痛です。インソールで骨盤の角度が変わることを示す公式データはありません。医療機関で原因を確認してください。
              </p>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-red-700">注意：</span>
              椎間板ヘルニア、脊柱管狭窄症、圧迫骨折など、構造的な問題が原因の腰痛は、インソールだけでは改善が困難です。強い痛みやしびれがある場合は、必ず医療機関を受診してください。
            </p>
          </div>
        </section>

        <section id="improvement" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">
            インソールで腰痛が改善するか（公式情報で確かめられること）
          </h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            アーチを支える・衝撃をやわらげるといった説明は、インソール全般でよく使われます。ただし、それが腰痛の改善につながることを示すデータは、当サイトで紹介している3商品の公式サイトには掲載されていません（2026年12月1日確認）。
          </p>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            そのため当サイトでは、インソールで腰痛が治る・腰への負担が何割減るといった書き方はしません。腰の痛みが続く場合や、しびれ・発熱をともなう場合は、早めに医療機関を受診してください。
          </p>
        </section>

        <section id="how-to-choose" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">
            腰痛が気になる人のインソール選び
          </h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            インソールを選ぶときは、次の点を確認してください。腰痛への効果で選べるほどの公開データは、紹介している3商品の公式サイトにはありません。
          </p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                <h3 className="text-base md:text-lg font-bold text-gray-900">3つのアーチを全てサポートする設計</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                足裏には内側縦アーチ・外側縦アーチ・横アーチの3つのアーチがあります。どのアーチを支える形かは商品ごとに違うので、公式の説明で確認してください。
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                <h3 className="text-base md:text-lg font-bold text-gray-900">適度な硬さと衝撃吸収のバランス</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                柔らかすぎるインソールは足が沈み込んで安定性を失い、硬すぎるインソールは衝撃を十分に吸収できません。実際に靴に入れて歩き、違和感がないかを確かめてください。
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                <h3 className="text-base md:text-lg font-bold text-gray-900">ヒールカップの深さ</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                深めのヒールカップはかかとを安定させ、着地時の左右のブレを防ぎます。腰痛への効果を示すものではありません。
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
                <h3 className="text-base md:text-lg font-bold text-gray-900">使用シーンに合った設計</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                通勤用、立ち仕事用、スポーツ用など、主に使用するシーンに合ったインソールを選ぶことをおすすめします。薄型のビジネスシューズ向け、厚手のスニーカー向けなど、靴のタイプに合った設計のものを選ぶことが快適な使用の鍵です。
              </p>
            </div>
          </div>
        </section>

        <section id="exercise" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">
            インソールと併用したい腰痛対策
          </h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            インソールとは別に、日常で取り入れやすいセルフケアを挙げます。痛みがある場合は、始める前に医師に相談してください。
          </p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">骨盤周りのストレッチ</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                腸腰筋、大殿筋、梨状筋のストレッチを毎日行ってください。起床時と就寝前の2回、各筋肉30秒ずつ伸ばすことを習慣にしてください。
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">体幹トレーニング</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                プランクやドローインなどの体幹トレーニングは、腰椎を安定させる深層筋（インナーマッスル）を鍛えます。
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">正しい歩き方の意識</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                インソールを入れたら、歩き方も意識してください。かかとから着地し、足裏全体でローリングするように重心を移動させ、母趾球で蹴り出す。痛みがある場合は無理をしないでください。
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">ウォーキングの習慣化</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                無理のない範囲で、自分のペースで歩く習慣をつくります。痛みが強まる場合は中止して医療機関に相談してください。
                <Link href="/articles/effective-walking/" className="text-[#8a6a4f] hover:underline">効果的なウォーキング方法</Link>
                も参考にしてください。
              </p>
            </div>
          </div>
        </section>

        <section id="recommend" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">
            おすすめインソール3選
          </h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            当サイトで紹介しているインソール3商品の、公式サイトで確認できる特徴をまとめます。当サイトで紹介している3商品の公式サイトには、腰痛が改善する・腰への負担が減るといった効果の記載はありません（2026年12月1日確認）。
          </p>

          <div className="bg-white border-2 border-[#8a6a4f] rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">特許構造</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ピットソール（Pitsole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">
              足裏の立方骨（キュボイド）を支える構造に、BMZ社の特許（特許第4733957号ほか・販売元の株式会社セレスの公式ニュースリリース 2022年4月）が使われています。特許は構造についてのもので、腰痛への効果を示すものではありません。販売実績は累計200万足（2025年4月時点・販売元の公式リリース）です。
            </p>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>BMZ社の特許構造（特許番号は販売元の公式リリースで確認）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>サイズはXS〜Lの4サイズ（公式ショップ）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>楽天市場の公式店ではセット販売あり</span></li>
            </ul>
            <Link href="/pitsole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ピットソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">2サイズ展開</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ランウェイキュアソール（RUNWAY CURE SOLE）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">
              メーカーのFLORe（フローレ）が販売するインソールです。公式サイトには姿勢や腰への効果を示すデータは掲載されていません。サイズはM・Lの2つです。
            </p>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
                            <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>メーカーの公式店はFLORe公式ショップ楽天市場店</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>M（22.5〜23.5cm）・L（24.0〜25.0cm）の2サイズ展開</span></li>
            </ul>
            <Link href="/runway-cure-sole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ランウェイキュアソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">監修者あり</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">スリムアップインソール（Slim Up Insole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">
              公式通販（一番星）の商品説明に「美容整体師『井上剛志監修』」と記載があります。監修の具体的な内容や、腰への効果を示すデータは公式に案内がありません。公式通販の価格は1足6,980円（税込）です。
            </p>
            <SupervisorSource className="mt-2" />
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>美容整体師 井上剛志氏の監修（公式通販の記載）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>公式通販の価格は1足6,980円（税込）</span></li>
                          </ul>
            <Link href="/slim-up-insole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">スリムアップインソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              3商品の料金・機能・口コミを一覧で比較したい方は
              <Link href="/ranking/" className="text-[#8a6a4f] font-bold hover:underline">おすすめランキングページ</Link>
              をご覧ください。
            </p>
          </div>
        </section>

        <section id="faq" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">よくある質問（FAQ）</h2>

          <div className="space-y-4">
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">インソールで腰痛は本当に改善しますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">インソールで腰痛が治ると言い切れる根拠は、当サイトでは確認できていません。当サイトで紹介している3商品の公式サイトには、腰痛が改善する・腰への負担が減るといった効果の記載はありません（2026年12月1日確認）。痛みが続く場合や、しびれがある場合は医療機関を受診してください。</div>
            </details>

            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">腰痛改善にはどんなインソールを選ぶべきですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">まずは普段履く靴に入るサイズと形かを確認してください。腰痛への効果で選べるほどの公開データは、紹介している3商品の公式サイトにはありません。選び方の考え方は本文の「腰痛が気になる人のインソール選び」にまとめています。</div>
            </details>

            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">インソールで腰痛が改善するまでどのくらいかかりますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">改善までの期間を示した公式データは、紹介している3商品にはありません（2026年12月1日確認）。期間の目安は書かずにおきます。痛みが続く場合は医療機関に相談してください。</div>
            </details>

            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">立ち仕事で腰が痛い場合もインソールは有効ですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">立ち仕事の腰痛にインソールが有効だと示す公式データは、紹介している3商品にはありません。立ち仕事で足が疲れやすい場合に使う人はいますが、腰の痛みが続くときは医療機関に相談してください。</div>
            </details>

            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">腰痛持ちにおすすめのインソールはありますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">腰痛への効果で特定の商品をおすすめできる根拠は確認できていません。ピットソールはBMZ社の特許構造（販売元の公式リリース 2022年4月）を使っていますが、特許は構造についてのもので腰痛への効果を示すものではありません。</div>
            </details>
          </div>
        </section>

        <section id="summary" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">まとめ</h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            腰痛の原因は人によって違い、足元だけで説明できるものではありません。原因の確認は医療機関で行ってください。
          </p>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            インソールは腰痛を治すものではなく、紹介している3商品の公式サイトにも腰痛の改善効果の記載はありません。痛みが続く場合は医療機関に相談し、ストレッチや歩き方の見直しとあわせて、靴に合うものを選んでください。
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 mb-6">
            <p className="text-sm font-bold text-gray-900 mb-3">当サイトで紹介しているインソール</p>
            <ul className="text-sm text-gray-700 space-y-2">
              <li><Link href="/pitsole/" className="text-[#8a6a4f] font-bold hover:underline">ピットソール</Link>：BMZ社の特許構造・XS〜Lの4サイズ。</li>
              <li><Link href="/runway-cure-sole/" className="text-[#8a6a4f] font-bold hover:underline">ランウェイキュアソール</Link>：M・Lの2サイズ。公式店はFLORe公式ショップ楽天市場店。</li>
              <li><Link href="/slim-up-insole/" className="text-[#8a6a4f] font-bold hover:underline">スリムアップインソール</Link>：美容整体師監修（公式通販の記載）・1足6,980円。</li>
            </ul>
          </div>

          <div className="text-center">
            <Link href="/ranking/" className="inline-block bg-[#8a6a4f] text-white font-bold text-sm md:text-base px-8 py-3 rounded-full hover:bg-[#8a6a4f] transition-colors shadow-md">
              3商品の詳細比較ランキングを見る
            </Link>
          </div>
        </section>
      </article>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/knee-pain/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">インソールと膝痛の関係</p>
            </Link>
            <Link href="/articles/pelvis-correction/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">骨盤矯正インソールの考え方と選び方</p>
            </Link>
            <Link href="/articles/posture-correction/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">姿勢矯正インソールの効果</p>
            </Link>
            <Link href="/articles/standing-work/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">立ち仕事のインソール対策</p>
            </Link>
            <Link href="/ranking/" className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50">
              <p className="text-sm font-semibold text-[#8a6a4f]">おすすめダイエットインソール3選を見る →</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
