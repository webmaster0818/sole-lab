import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import MedicalDisclaimer from "../../components/MedicalDisclaimer";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title: "インソールと膝痛の関係｜選び方と、公式情報で確かめられること",
  description:
    "インソールと膝痛の関係を、膝に負担がかかる仕組み・選び方・併用したい対策から整理。ピットソール・ランウェイキュアソール・スリムアップインソールの公式サイトに膝痛の改善効果の記載があるかも確認しました。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/knee-pain/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "インソールと膝痛の関係｜選び方と、公式情報で確かめられること",
    description:
      "インソールと膝痛の関係を、選び方と併用したい対策から整理。3商品の公式サイトに膝痛の改善効果の記載があるかも確認しました。",
    url: "https://sole-laboratory.com/articles/knee-pain/",
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "インソールと膝痛の関係｜選び方と、公式情報で確かめられること",
  description:
    "インソールと膝痛の関係を、選び方と併用したい対策から整理。3商品の公式サイトに膝痛の改善効果の記載があるかも確認しました。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-05-17",
  dateModified: "2026-12-02",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "インソールで膝の痛みは軽減できますか？",
      acceptedAnswer: { "@type": "Answer", text: "インソールで膝痛が治ると言い切れる根拠は、当サイトでは確認できていません。当サイトで紹介している3商品の公式サイトには、膝の痛みが改善する・膝への負担が減るといった効果の記載はありません（2026年12月1日確認）。半月板損傷や靭帯損傷などがある場合もあるため、痛みが続くときは整形外科を受診してください。" },
    },
    {
      "@type": "Question",
      name: "膝痛がある人はインソールをどう選べばいい？",
      acceptedAnswer: { "@type": "Answer", text: "まずは普段履く靴に入るサイズと形かを確認してください。膝痛への効果で選べるほどの公開データは、紹介している3商品の公式サイトにはありません。アーチの支え方やかかとの形は商品ごとに違うので、公式の説明で確認してください。" },
    },
    {
      "@type": "Question",
      name: "膝痛がある場合、インソールはどのくらいで効果が出ますか？",
      acceptedAnswer: { "@type": "Answer", text: "改善までの期間を示した公式データは、紹介している3商品にはありません（2026年12月1日確認）。期間の目安は書かずにおきます。痛みが続く場合は整形外科を受診してください。" },
    },
    {
      "@type": "Question",
      name: "ランニング中の膝痛にインソールは有効ですか？",
      acceptedAnswer: { "@type": "Answer", text: "ランニング中の膝痛にインソールが有効だと示す公式データは、紹介している3商品にはありません。3商品はいずれもランニング専用の製品ではありません。痛みがある状態で走り続けず、医療機関に相談してください。" },
    },
    {
      "@type": "Question",
      name: "変形性膝関節症にもインソールは使えますか？",
      acceptedAnswer: { "@type": "Answer", text: "変形性膝関節症では、医師が足底板（インソール）を処方することがあります。市販のインソールを使うかどうかは、必ず主治医に相談してください。紹介している3商品の公式サイトに、変形性膝関節症への効果の記載はありません。" },
    },
  ],
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://sole-laboratory.com" },
    { "@type": "ListItem", position: 2, name: "知識・コラム", item: "https://sole-laboratory.com/articles/" },
    { "@type": "ListItem", position: 3, name: "インソールと膝痛の関係", item: "https://sole-laboratory.com/articles/knee-pain/" },
  ],
};

export default function KneePainPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "インソールと膝痛の関係" }]} />

      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">インソール 膝痛</p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            インソールと<span className="text-[#8a6a4f]">膝痛</span>の関係
            <br className="md:hidden" />
            選び方と、公式情報で確かめられること
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            膝の痛みは足元のアライメント異常が原因であることも。
            <br className="hidden md:block" />
            インソールの選び方と、紹介している3商品の公式情報で確かめられることを整理します。
          </p>
        </div>
      </section>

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
            <li><a href="#cause" className="hover:text-[#8a6a4f] transition-colors">1. 膝痛と足のアライメントの関係</a></li>
            <li><a href="#knee-types" className="hover:text-[#8a6a4f] transition-colors">2. インソールを検討する人が多い膝痛のタイプ</a></li>
            <li><a href="#how-insole-helps" className="hover:text-[#8a6a4f] transition-colors">3. インソールで膝痛が軽くなるか（公式情報で確かめられること）</a></li>
            <li><a href="#choose" className="hover:text-[#8a6a4f] transition-colors">4. 膝痛対策のインソール選び4つのポイント</a></li>
            <li><a href="#exercise" className="hover:text-[#8a6a4f] transition-colors">5. インソールと併用したい膝痛対策エクササイズ</a></li>
            <li><a href="#recommend" className="hover:text-[#8a6a4f] transition-colors">6. おすすめインソール3選</a></li>
            <li><a href="#faq" className="hover:text-[#8a6a4f] transition-colors">7. よくある質問（FAQ）</a></li>
            <li><a href="#summary" className="hover:text-[#8a6a4f] transition-colors">8. まとめ</a></li>
          </ol>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <section id="cause" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">膝痛と足のアライメントの関係</h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            膝は人体の中で最も大きな関節であり、歩行や階段昇降、しゃがみ動作など日常のあらゆる動きで負荷を受けます。膝関節は足首と股関節の間に位置しているため、足元のアライメント（骨格の配列）が崩れると、直接的に膝への負担が増加します。
          </p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">過回内（オーバープロネーション）と膝痛</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            足裏のアーチが崩れ、足首が内側に倒れ込む「過回内」は、膝痛の最も一般的な原因の一つです。足首が内側に倒れると、脛骨（すねの骨）が内旋し、膝関節に捻じれのストレスが加わります。この繰り返しにより、膝の内側の軟骨や靭帯に過度な負担がかかり、痛みが生じます。
          </p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">ニーイン（膝の内側への倒れ込み）</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            過回内が起こると、連鎖的に膝が内側に入る「ニーイン」が発生します。歩行のたびに膝が内側に倒れ込むと、膝蓋骨（膝のお皿）の軌道が乱れ、膝蓋骨の裏側と大腿骨の間で異常な摩擦が起こります。これが膝蓋大腿関節症候群（ランナーズニー）の原因となります。
          </p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">O脚・X脚と膝への荷重偏り</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            O脚の場合は膝の内側に、X脚の場合は膝の外側に荷重が集中します。この荷重の偏りが長年続くと、特定の関節面の軟骨が摩耗し、変形性膝関節症へと進行するリスクがあります。
          </p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">衝撃吸収不足による軟骨ダメージ</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            歩行時には体重の1.5倍、ランニング時には2〜3倍、階段下りでは3〜4倍の力が膝関節にかかります。足裏のクッション機能が不十分だと、これらの衝撃が緩和されずに膝の軟骨に直接伝わります。長期間にわたる衝撃の蓄積は、軟骨の変性と膝痛の原因になります。
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-amber-700">ポイント：</span>
              膝は足と腰の間に位置する「中継地点」であり、上下両方の影響を受けます。膝の痛みの原因は人によって違います。インソールだけで解決できるとは限らないので、痛みが続くときは整形外科で原因を確認してください。
            </p>
          </div>
        </section>

        <section id="knee-types" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソールを検討する人が多い膝痛のタイプ</h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            インソールを検討する人が多いのは、次のような膝痛です。ただし、どのタイプでもインソールで膝痛が改善すると示した公式データは、紹介している3商品にはありません。
          </p>

          <div className="space-y-4 mb-6">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">膝蓋大腿関節症候群（ランナーズニー）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">膝のお皿周辺の痛みで、特に階段昇降や長時間の座位後に悪化します。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">腸脛靭帯炎（ランナーズニー外側型）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">膝の外側に痛みが出るタイプです。O脚や過回外（アンダープロネーション）が関係していることがあります。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">鵞足炎</h3>
              <p className="text-sm text-gray-700 leading-relaxed">膝の内側下方に痛みが出る症状です。過回内やニーインにより、鵞足（膝内側の腱が集まる部分）に過度なストレスがかかることで生じます。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">初期の変形性膝関節症</h3>
              <p className="text-sm text-gray-700 leading-relaxed">膝の軟骨が少しずつ摩耗して痛みが出る症状です。医師が足底板（インソール）を処方することもあるため、市販品を使う前に主治医に相談してください。</p>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-red-700">注意：</span>
              前十字靭帯損傷、半月板損傷、骨折など外傷性の膝痛は、インソールだけでは対応できません。急性の膝痛、腫れ、ロッキング（膝が曲がらなくなる）などの症状がある場合は速やかに整形外科を受診してください。
            </p>
          </div>
        </section>

        <section id="how-insole-helps" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソールで膝痛が軽くなるか（公式情報で確かめられること）</h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            アーチを支える・かかとを安定させる・衝撃をやわらげるといった説明は、インソール全般でよく使われます。ただし、それが膝痛の改善につながることを示すデータは、当サイトで紹介している3商品の公式サイトには掲載されていません（2026年12月1日確認）。
          </p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            衝撃をどれだけ減らすかといった数値も、3商品の公式には記載がありません。当サイトでは数値の目安は書かずにおきます。
          </p>
        </section>

        <section id="choose" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">膝痛対策のインソール選び4つのポイント</h2>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                <h3 className="text-base md:text-lg font-bold text-gray-900">内側縦アーチのサポート力</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">足裏には内側縦アーチ・外側縦アーチ・横アーチの3つのアーチがあります。どのアーチを支える形かは商品ごとに違うので、公式の説明で確認してください。アーチの支えが合わないと足裏が痛むこともあるため、違和感があれば使用を中止してください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                <h3 className="text-base md:text-lg font-bold text-gray-900">かかとの安定性（ヒールカップ）</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">かかとを包み込む形（ヒールカップ）があるかどうかは、商品ごとに違います。膝への効果を示した公式データはないため、形は公式の説明で確認してください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                <h3 className="text-base md:text-lg font-bold text-gray-900">衝撃吸収素材の品質</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">素材（EVA、ジェル、フォーム等）は商品ごとに違います。素材の記載がない商品もあるので、公式の説明で確認してください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
                <h3 className="text-base md:text-lg font-bold text-gray-900">交換の目安</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                交換の目安は商品ごとに違い、公式に記載がない商品もあります。
                <Link href="/articles/lifespan/" className="text-[#8a6a4f] hover:underline">インソールの寿命と交換時期</Link>
                も参考にしてください。
              </p>
            </div>
          </div>
        </section>

        <section id="exercise" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソールと併用したい膝痛対策エクササイズ</h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            膝周りの筋力強化やストレッチも、あわせて検討してください。痛みがある場合は、行う前に医療機関に相談してください。
          </p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">大腿四頭筋の強化（座位での膝伸展）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">椅子に座った状態で膝をゆっくり伸ばし、5秒間キープして戻します。片足10回を3セット、毎日行ってください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">ハムストリングスのストレッチ</h3>
              <p className="text-sm text-gray-700 leading-relaxed">太もも裏の筋肉が硬いと、膝が完全に伸びきらず、歩行時に膝への負担が増加します。床に座って片足を伸ばし、つま先に向かって前屈するストレッチを30秒間行い、左右交互に3セット実施してください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">臀筋（お尻）の強化</h3>
              <p className="text-sm text-gray-700 leading-relaxed">臀筋が弱いと歩行時に骨盤が落ち込み、膝が内側に入りやすくなります。横向きに寝て上側の脚を上げるヒップアブダクションや、ブリッジエクササイズで臀筋を鍛えてください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">ふくらはぎのストレッチ</h3>
              <p className="text-sm text-gray-700 leading-relaxed">ふくらはぎが硬いと足首の背屈可動域が制限され、歩行時に膝で代償する動きが生じます。壁に手をついてふくらはぎを伸ばすストレッチを30秒キープ、左右3セットずつ行ってください。</p>
            </div>
          </div>
        </section>

        <section id="recommend" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">おすすめインソール3選</h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">当サイトで紹介しているインソール3商品の、公式サイトで確認できる特徴をまとめます。3商品の公式サイトには、膝の痛みが改善する・膝への負担が減るといった効果の記載はありません（2026年12月1日確認）。</p>

          <div className="bg-white border-2 border-[#8a6a4f] rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">特許構造</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ピットソール（Pitsole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">
              足裏の立方骨（キュボイド）を支える構造に、BMZ社の特許（特許第4733957号ほか・販売元の株式会社セレスの公式ニュースリリース 2022年4月）が使われています。特許は構造についてのもので、膝痛への効果を示すものではありません。販売実績は累計200万足（2025年4月時点・販売元の公式リリース）です。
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
              メーカーのFLORe（フローレ）が販売するインソールです。公式サイトには膝への効果を示すデータは掲載されていません。サイズはM・Lの2つです。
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
              公式通販（一番星）の商品説明に「美容整体師『井上剛志監修』」と記載があります。監修の具体的な内容や、膝への効果を示すデータは公式に案内がありません。公式通販の価格は1足6,980円（税込）です。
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
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">インソールで膝の痛みは軽減できますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">インソールで膝痛が治ると言い切れる根拠は、当サイトでは確認できていません。当サイトで紹介している3商品の公式サイトには、膝の痛みが改善する・膝への負担が減るといった効果の記載はありません（2026年12月1日確認）。半月板損傷や靭帯損傷などがある場合もあるため、痛みが続くときは整形外科を受診してください。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">膝痛がある人はインソールをどう選べばいい？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">まずは普段履く靴に入るサイズと形かを確認してください。膝痛への効果で選べるほどの公開データは、紹介している3商品の公式サイトにはありません。アーチの支え方やかかとの形は商品ごとに違うので、公式の説明で確認してください。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">膝痛がある場合、インソールはどのくらいで効果が出ますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">改善までの期間を示した公式データは、紹介している3商品にはありません（2026年12月1日確認）。期間の目安は書かずにおきます。痛みが続く場合は整形外科を受診してください。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">ランニング中の膝痛にインソールは有効ですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">ランニング中の膝痛にインソールが有効だと示す公式データは、紹介している3商品にはありません。3商品はいずれもランニング専用の製品ではありません。痛みがある状態で走り続けず、医療機関に相談してください。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">変形性膝関節症にもインソールは使えますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">変形性膝関節症では、医師が足底板（インソール）を処方することがあります。市販のインソールを使うかどうかは、必ず主治医に相談してください。紹介している3商品の公式サイトに、変形性膝関節症への効果の記載はありません。</div>
            </details>
          </div>
        </section>

        <section id="summary" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">まとめ</h2>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            膝の痛みには、足のアライメント（過回内やニーイン）が関係していることがあります。ただし、インソールで膝痛が改善すると示した公式データは、当サイトで紹介している3商品にはありません（2026年12月1日確認）。
          </p>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            インソールは普段履く靴に合うサイズと形で選び、痛みが続くときは整形外科を受診してください。
          </p>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 mb-6">
            <p className="text-sm font-bold text-gray-900 mb-3">当サイトで紹介しているインソール</p>
            <ul className="text-sm text-gray-700 space-y-2">
              <li><Link href="/pitsole/" className="text-[#8a6a4f] font-bold hover:underline">ピットソール</Link>：BMZ社の特許構造（販売元の公式リリース）・XS〜Lの4サイズ。</li>
              <li><Link href="/runway-cure-sole/" className="text-[#8a6a4f] font-bold hover:underline">ランウェイキュアソール</Link>：FLORe（フローレ）のインソール・M／Lの2サイズ。</li>
              <li><Link href="/slim-up-insole/" className="text-[#8a6a4f] font-bold hover:underline">スリムアップインソール</Link>：美容整体師 井上剛志氏の監修（公式通販の記載）・1足6,980円（税込）。</li>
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
            <Link href="/articles/back-pain/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">インソールと腰痛の関係</p>
            </Link>
            <Link href="/articles/foot-arch/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">足のアーチとは？崩れる原因と対策</p>
            </Link>
            <Link href="/articles/running-insole/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランニング用インソールおすすめ</p>
            </Link>
            <Link href="/ranking/" className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50">
              <p className="text-sm font-semibold text-[#8a6a4f]">おすすめダイエットインソール3選を見る</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
