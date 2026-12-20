import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "ドラッグストア・薬局のインソール｜種類と価格・ダイエットに使えるか",
  description:
    "ドラッグストア3社の公式通販で、インソールの種類と税込価格を確認しました（110円〜2,068円）。フル・ハーフ・かかと用などの選び分けと、ダイエットインソールが薬局で買えるかも整理します。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/drugstore-insole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "ドラッグストア・薬局のインソールの種類と価格、ダイエットに使えるか",
  description:
    "ドラッグストア3社の公式通販で、インソールの種類と税込価格を確認しました（110円〜2,068円）。フル・ハーフ・かかと用などの選び分けと、ダイエットインソールが薬局で買えるかも整理します。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-06-05",
  dateModified: "2026-12-20",
};

const faqs = [{"q": "ドラッグストアにダイエットインソールはありますか？", "a": "ツルハ・トモズ・クリエイトSDの公式通販のインソール売り場を2026年12月20日に確認したところ、ピットソール・ランウェイキュアソール・スリムアップインソールは見当たりませんでした。3製品は公式通販やAmazon・楽天での販売が中心です。店舗ごとの品ぞろえは異なるため、店頭でもご確認ください。"}, {"q": "薬局のインソールはどんな人に向きますか？", "a": "靴のサイズを少し調整したい、つま先やかかとの当たりをやわらげたい、靴のにおいを抑えたいなど、目的がはっきりしていて早く手に入れたい方に向いています。痛みが続く場合は整形外科の受診を優先してください。"}, {"q": "専用品との違いは何ですか？", "a": "目的が異なります。市販品はクッション性やサイズ調整、消臭などを目的にした商品が中心です。ダイエットインソールは、土踏まずなどを支える設計を特徴として販売されています。"}, {"q": "市販品と専用品、どちらを選べばいいですか？", "a": "目的次第です。クッション性やサイズ調整が目的なら、価格の低い市販品から試せます。土踏まずを支える設計の専用品を検討する場合は、サイズや返品条件を公式サイトで確認してから選んでください。いずれも、履くだけで痩せることを保証するものではありません。"}, {"q": "ドラッグストアのインソールの価格はどのくらいですか？", "a": "2026年12月20日に確認した公式通販の税込価格は、クリエイトSDが110円〜1,980円、トモズが528円〜2,068円、ツルハが770円〜1,815円（1足単位の商品）でした。店頭の価格は異なる場合があります。"}];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://sole-laboratory.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://sole-laboratory.com/articles/" },
    { "@type": "ListItem", position: 3, name: "ドラッグストア・薬局", item: "https://sole-laboratory.com/articles/drugstore-insole/" },
  ],
};

const points = [{"t": "靴の中のどこを変えたいかを決める", "b": "足裏全体ならフルタイプ、つま先だけならハーフタイプ、かかとだけならヒールクッションを選びます。"}, {"t": "靴の余裕とサイズ表記を見る", "b": "S・Mなどのサイズ別の商品と、フリーサイズの商品があります。靴に余裕がないときは薄型や部分用が候補になります。"}, {"t": "価格は1足あたりで比べる", "b": "2個セットで売られている商品もあります。1足分の価格に直してから比べてください。"}];
const related = [{"href": "/articles/where-to-buy-insole/", "label": "市販はどこで売ってる"}, {"href": "/articles/ec-buy-insole/", "label": "Amazon・楽天での購入"}, {"href": "/articles/cheap-insole/", "label": "コスパの良いインソール"}, {"href": "/articles/how-to-choose/", "label": "インソールの選び方"}];

export default function DrugstorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "記事一覧", href: "/articles/" }, { label: "ドラッグストア・薬局" }]} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-block bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">購入ガイド</span>
            <time dateTime="2026-12-20" className="text-xs text-gray-500">2026年12月20日更新</time>
          </div>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">ドラッグストア・薬局のインソールの種類と価格、ダイエットに使えるか</h1>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">ドラッグストアや薬局で買えるインソールの種類と価格を、公式通販の売り場で確認してまとめました。ダイエットインソールが薬局で買えるかどうかも、あわせて整理します。</p>
        </header>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-10">
          <p className="font-bold text-[#8a6a4f] text-sm mb-2">この記事の結論</p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">ドラッグストアの通販で並んでいるインソールは、低反発・ジェルなどのクッション系、つま先やかかとだけの部分用、消臭・抗菌タイプが中心です。確認した3社の税込価格は1足110円〜2,068円でした。当サイトで紹介しているダイエットインソール3製品は、3社の売り場に見当たりませんでした（2026年12月20日確認）。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ドラッグストアで買えるインソールの種類と価格</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">ドラッグストア3社の公式通販で、インソールのカテゴリに並んでいる商品を確認しました。件数には、つま先・かかと用のクッションも含まれます。</p>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead>
                <tr className="bg-[#faf7f3] text-gray-900"><th className="p-3 text-left border-b border-gray-200">公式通販</th><th className="p-3 text-left border-b border-gray-200">掲載件数</th><th className="p-3 text-left border-b border-gray-200">税込価格</th></tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200 font-medium"><a href="https://netshop.create-sd.co.jp/shop/c/c501503/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#8a6a4f] underline">クリエイトSD</a></td><td className="p-3 border-b border-gray-200">45件</td><td className="p-3 border-b border-gray-200">110円〜1,980円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium"><a href="https://tomods-ap.com/shop/c/c402510/" target="_blank" rel="noopener noreferrer nofollow" className="text-[#8a6a4f] underline">トモズ</a></td><td className="p-3 border-b border-gray-200">23件</td><td className="p-3 border-b border-gray-200">528円〜2,068円</td></tr>
                <tr><td className="p-3 font-medium"><a href="https://shop.tsuruha.co.jp/15801/2291/6299/6307.html" target="_blank" rel="noopener noreferrer nofollow" className="text-[#8a6a4f] underline">ツルハ</a></td><td className="p-3">20件</td><td className="p-3">770円〜1,815円（2個セットは3,435円）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-6">出典：各社の公式通販のインソール売り場（2026年12月20日確認）。通販の掲載内容で、店舗の品ぞろえや価格とは異なる場合があります。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">売り場に並んでいる主なタイプ</h3>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead>
                <tr className="bg-[#faf7f3] text-gray-900"><th className="p-3 text-left border-b border-gray-200">タイプ</th><th className="p-3 text-left border-b border-gray-200">使う場所</th><th className="p-3 text-left border-b border-gray-200">3社で確認した税込価格の例</th></tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200 font-medium">フルタイプ（低反発・ジェルなど）</td><td className="p-3 border-b border-gray-200">足裏全体</td><td className="p-3 border-b border-gray-200">767円〜2,068円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">つま先用のハーフタイプ・クッション</td><td className="p-3 border-b border-gray-200">つま先</td><td className="p-3 border-b border-gray-200">858円〜880円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">かかと用のクッション</td><td className="p-3 border-b border-gray-200">かかと</td><td className="p-3 border-b border-gray-200">660円〜990円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">ヒールアップのハーフタイプ</td><td className="p-3 border-b border-gray-200">かかと側</td><td className="p-3 border-b border-gray-200">1,320円</td></tr>
                <tr><td className="p-3 font-medium">消臭・抗菌タイプ</td><td className="p-3">足裏全体</td><td className="p-3">657円〜1,408円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-6">価格は商品名からタイプが分かるものの一部を抜き出した例です。同じタイプでも、これより安い商品や高い商品があります。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">確認した3社の売り場に、ピットソール・ランウェイキュアソール・スリムアップインソールは見当たりませんでした。ダイエットインソールの販売店は<Link href="/articles/where-to-buy-insole/" className="text-[#8a6a4f] underline font-medium">3製品の販売店と価格の比較</Link>にまとめています。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ドラッグストアでインソールを選ぶときの3つのポイント</h2>
          {points.map((p, i) => (
            <div key={p.t} className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">{i + 1}</span>
                <h3 className="text-base md:text-lg font-bold text-gray-900">{p.t}</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">{p.b}</p>
            </div>
          ))}
        </section>

        <section id="recommend" className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ドラッグストア3社の通販で見当たらなかった3製品</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">ドラッグストア3社の通販では見当たらず、公式通販などで販売されている3製品です。詳しい比較は<Link href="/ranking/" className="text-[#8a6a4f] underline font-medium">おすすめランキング</Link>もご覧ください。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead>
                <tr className="bg-[#faf7f3] text-gray-900">
                  <th className="p-3 text-left border-b border-gray-200">商品</th>
                  
                  <th className="p-3 text-left border-b border-gray-200">特徴</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/pitsole/" className="text-[#8a6a4f] underline">ピットソール</Link></td><td className="p-3 border-b border-gray-200">特許取得のアーチサポート。累計200万足（2025年4月時点）の実績で安定感。</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/runway-cure-sole/" className="text-[#8a6a4f] underline">ランウェイキュアソール</Link></td><td className="p-3 border-b border-gray-200">3点アーチ設計で姿勢サポート。女性向けのM・L2サイズ展開。</td></tr>
                <tr><td className="p-3 font-medium"><Link href="/slim-up-insole/" className="text-[#8a6a4f] underline">スリムアップインソール</Link></td><td className="p-3">土踏まずをサポートする設計。素材はEVA・ポリエチレン。単品6,980円（税込・公式）。</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">目的別の選び方</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">クッション性やサイズ調整、におい対策が目的なら、ドラッグストアの商品で足りることがあります。土踏まずを支える設計のダイエットインソールを検討する場合は、価格が市販品より高いため、サイズと返品条件を先に確認してください。どちらも、履くだけで痩せることを保証するものではありません。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">症状が強い・長引く場合は、市販品で様子を見るより整形外科の受診を優先してください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">よくある質問（FAQ）</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="border border-gray-200 rounded-xl p-4 group">
                <summary className="font-bold text-gray-900 text-sm cursor-pointer list-none flex justify-between items-center">{f.q}<span className="text-[#8a6a4f] group-open:rotate-45 transition-transform">＋</span></summary>
                <p className="text-sm text-gray-700 leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="bg-[#8a6a4f] rounded-xl p-6 md:p-8 text-center mb-12">
          <p className="text-white font-bold text-lg mb-2">自分に合うインソールを見つけよう</p>
          <p className="text-white/90 text-sm mb-5">ダイエットインソール3製品の価格・サイズ・口コミの件数を比較しています。</p>
          <Link href="/ranking/" className="inline-block bg-white text-[#8a6a4f] font-bold px-6 py-3 rounded-lg hover:bg-[#faf7f3] transition-colors">おすすめインソールランキングを見る</Link>
        </div>

        <section className="mb-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {related.map((r) => (
              <Link key={r.href} href={r.href} className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
                <p className="text-sm font-bold text-gray-900">{r.label}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
      <ThemeArticles current="/articles/drugstore-insole/" />
    </>
  );
}
