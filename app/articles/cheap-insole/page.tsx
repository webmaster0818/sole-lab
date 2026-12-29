import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "ダイエットインソールの安いおすすめ比較｜コスパ重視で選ぶ",
  description:
    "ダイエットインソールを安く買いたい方向けに、ピットソール・ランウェイキュアソール・スリムアップインソールの価格を、公式通販と楽天市場の公式店で比較しました。単品とセットの1足あたりの価格、買う前に確認したい返品・交換の条件を紹介します。",
  openGraph: { images: ["/og-default.png"],
    title:
      "ダイエットインソールの安いおすすめ比較｜コスパ重視で選ぶ｜ソールラボ",
    description:
      "ダイエットインソール3製品の単品価格とセットの1足あたりの価格を、販売窓口ごとに比較しました。",
    url: "https://sole-laboratory.com/articles/cheap-insole/",
    type: "article",
  },
  alternates: {
    canonical: "https://sole-laboratory.com/articles/cheap-insole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "ダイエットインソールの安いおすすめ比較｜コスパ重視で選ぶ",
  description:
    "ダイエットインソールを安く買いたい方向けに、3製品の価格を販売窓口ごとに比較。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-28",
  dateModified: "2026-12-29",
};

const faqs = [
  {
    question: "ダイエットインソールで一番安いのはどれですか？",
    answer:
      "単品で最も安いのはピットソールの6,578円です（公式通販・税込・2026年12月29日確認）。1足あたりで最も安いのは、ピットソールの6足セット（楽天市場の公式店で24,156円、1足あたり4,026円・2026年11月13日確認）です。",
  },
  {
    question: "ランウェイキュアソールはどこで買うと安いですか？",
    answer:
      "当サイトで確認した販売元の窓口では、楽天市場の公式店（FLORe公式ショップ）が1足6,980円からで最も安くなっています（2026年12月20日確認）。販売元の公式通販は1足9,878円で、2足以上でも割引はありません（2026年12月29日確認・いずれも税込）。",
  },
  {
    question: "100均のインソールとは何が違いますか？",
    answer:
      "目的が違います。100均のインソールはクッション性やサイズ調整を主な目的とする商品が中心です。本記事の3製品は、足裏のアーチを支える設計や歩行のサポートを販売元が案内しています。",
  },
  {
    question: "安いインソールでも体重は減りますか？",
    answer:
      "価格の高い安いにかかわらず、インソールを入れるだけで体重が減ると確認できる公的な資料は、当サイトでは確認できていません。価格を比べるときは、サイズが合うか、返品・交換ができるかもあわせて確認してください。",
  },
  {
    question: "最初からセットで買うほうがよいですか？",
    answer:
      "サイズが合うか分からない場合は、先に単品で試すと無駄を避けられます。ピットソールの公式ショップは、お客様都合の返品・交換を受け付けていません（公式のよくあるご質問・2026年12月19日確認）。",
  },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "ホーム",
      item: "https://sole-laboratory.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "知識・コラム一覧",
      item: "https://sole-laboratory.com/articles/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "安いインソール比較",
      item: "https://sole-laboratory.com/articles/cheap-insole/",
    },
  ],
};

export default function CheapInsolePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
      />

      <Breadcrumb
        items={[
          { label: "知識・コラム一覧", href: "/articles/" },
          { label: "安いインソール比較" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-amber-50 to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#c9a76c] font-medium mb-2">
            コスパ重視ガイド
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ダイエットインソールの
            <br />
            <span className="text-[#c9a76c]">安いおすすめ</span>比較
            <br className="md:hidden" />
            ｜コスパ重視で選ぶ
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            ダイエットインソールをできるだけ安く購入したい方向けに、主要3製品の価格を販売窓口ごとに比較しました。同じ商品でも、公式通販と楽天市場の公式店で価格が違うことがあります。
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-amber-100 text-[#c9a76c] px-3 py-1 rounded-full font-medium">
              ダイエットインソール 安い
            </span>
            <span className="bg-amber-100 text-[#c9a76c] px-3 py-1 rounded-full font-medium">
              コスパ比較
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              2026年12月更新
            </span>
          </div>
        </div>
      </section>

      {/* 価格比較表 */}
      <div className="max-w-3xl mx-auto px-4 mt-8">
        <VerificationNote />
      </div>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ダイエットインソール3製品の価格比較
          </h2>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">製品名</th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">単品（1足）</th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">セット</th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">1足あたりの最安</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100 bg-amber-50">
                    <td className="py-3 px-4 text-gray-900 font-bold">ピットソール</td>
                    <td className="py-3 px-4 text-gray-900">公式通販 6,578円</td>
                    <td className="py-3 px-4 text-gray-700">楽天公式店：2足12,364円／4足18,120円／6足24,156円</td>
                    <td className="py-3 px-4 text-gray-700 font-bold">4,026円（6足セット）</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-gray-900 font-bold">ランウェイキュアソール</td>
                    <td className="py-3 px-4 text-gray-900">公式通販 9,878円／楽天公式店 6,980円から</td>
                    <td className="py-3 px-4 text-gray-700">楽天公式店：2足11,980円／3足17,960円（公式通販はセットの割引なし）</td>
                    <td className="py-3 px-4 text-gray-700 font-bold">約5,987円（楽天公式店の3足セット）</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-gray-900 font-bold">スリムアップインソール</td>
                    <td className="py-3 px-4 text-gray-900">公式通販 6,980円</td>
                    <td className="py-3 px-4 text-gray-700">公式通販にセット販売の記載なし</td>
                    <td className="py-3 px-4 text-gray-700 font-bold">6,980円（単品）</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p className="text-xs text-gray-500">
              価格はすべて税込です。公式通販の単品は2026年12月29日、ランウェイキュアソールの楽天公式店の単品は12月20日、同セットは11月10日、ピットソールの楽天公式店のセットは11月13日、スリムアップインソールのセットの有無は11月2日に確認しました。スリムアップインソールの公式通販は、10,000円未満の注文に送料880円がかかります。
            </p>
            <p>
              単品で比べると、最も安いのは<strong>ピットソールの6,578円</strong>です。ランウェイキュアソールは買う窓口で価格が変わり、楽天市場の公式店は公式通販より1足あたり2,898円安くなっています。
            </p>
            <p>
              3製品とも、実店舗（ドン・キホーテや薬局など）での取り扱いは確認されていません。窓口ごとの詳細は<Link href="/articles/where-to-buy-insole/" className="text-[#8a6a4f] underline">3製品の販売店・最安値比較</Link>と<Link href="/runway-cure-sole/#where-to-buy" className="text-[#8a6a4f] underline">ランウェイキュアソールの販売店情報</Link>で確認できます。
            </p>
          </div>
        </div>
      </section>

      {/* 100均インソールとの違い */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            100均インソールとの違い
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              100均のインソールは、クッション性の追加や靴のサイズ調整を主な目的とする商品が中心です。本記事の3製品は、足裏のアーチを支える設計や歩行のサポートを販売元が案内しており、目的が違います。
            </p>
            <p>
              靴のゆるさを直したい、足裏の当たりをやわらげたいという目的なら、専用品を買う必要はない場合もあります。商品ごとの違いは<Link href="/articles/100kin-comparison/" className="text-[#8a6a4f] underline">100均インソールとの比較</Link>で紹介しています。
            </p>
          </div>
        </div>
      </section>

      {/* 安く買うための確認点 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            安く買うために確認すること
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "公式通販と楽天市場の公式店の両方を見る",
                desc: "同じ販売元でも価格が違うことがあります。ランウェイキュアソールは楽天市場の公式店のほうが安く、ピットソールのセットは楽天市場の公式店で販売されています。",
              },
              {
                title: "セットは、サイズを確かめてから買う",
                desc: "ピットソールの公式ショップは、お客様都合の返品・交換を受け付けていません（2026年12月19日確認）。サイズが不安な場合は、先に単品で試すと無駄を避けられます。",
              },
              {
                title: "送料を含めた金額で比べる",
                desc: "スリムアップインソールの公式通販は、10,000円未満の注文に送料880円がかかります（2026年12月29日確認）。送料の条件は販売窓口によって違うため、注文前の画面で合計額を確認してください。",
              },
              {
                title: "極端に安い出品は、販売元を確認する",
                desc: "通販モールでは、同じ商品名でも販売元が違う場合があります。販売元の名前と、新品かどうかを商品ページで確認してください。",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 目的別 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            買い方別の候補
          </h2>
          <div className="space-y-4">
            {[
              { type: "まず1足だけ試したい", recommendation: "ピットソール 単品", reason: "3製品の公式通販の単品で最も安い価格です。サイズはXS〜L（21.0〜27.5cm）の4種類です。", price: "6,578円（公式通販）" },
              { type: "複数の靴に入れたい", recommendation: "ピットソール 6足セット", reason: "1足あたり4,026円で、3製品のセットの中で最も安くなります。", price: "24,156円（楽天市場の公式店）" },
              { type: "足に直接履いて使いたい", recommendation: "ランウェイキュアソール", reason: "靴に敷くのではなく、足に直接履いて使うタイプです。サイズはM（22.5〜23.5cm）とL（24.0〜25.0cm）です。", price: "6,980円から（楽天市場の公式店）" },
              { type: "26cm台まで対応するものを選びたい", recommendation: "スリムアップインソール（S・M）", reason: "S（23.0〜24.5cm）とM（25.0〜26.5cm）の2サイズです。", price: "6,980円（公式通販）" },
            ].map((item) => (
              <div key={item.type} className="bg-white border border-gray-200 rounded-xl p-5">
                <p className="text-xs text-[#c9a76c] font-bold mb-2">{item.type}</p>
                <h3 className="text-base font-bold text-gray-900 mb-2">{item.recommendation}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-2">{item.reason}</p>
                <p className="text-sm font-medium text-[#c9a76c]">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 関連ページ */}
      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-lg font-bold text-gray-900 mb-4">関連ページ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link href="/articles/pitsole-coupon/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ピットソールのクーポン・キャンペーン情報</p>
              <p className="text-xs text-gray-500 mt-1">2026年最新のお得な購入方法を解説</p>
            </Link>
            <Link href="/articles/runway-coupon/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランウェイキュアソールのクーポン・キャンペーン情報</p>
              <p className="text-xs text-gray-500 mt-1">2026年最新のセット割引・最安値情報</p>
            </Link>
            <Link href="/articles/slimup-coupon/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">スリムアップインソールの最安値・キャンペーン情報</p>
              <p className="text-xs text-gray-500 mt-1">公式通販の価格と購入方法</p>
            </Link>
            <Link href="/ranking/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ダイエットインソールおすすめ3選を比較</p>
              <p className="text-xs text-gray-500 mt-1">ピットソール・ランウェイキュアソール・スリムアップインソールを比較</p>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            よくある質問（FAQ）
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="bg-white border border-gray-200 rounded-lg group">
                <summary className="cursor-pointer text-base font-bold text-gray-900 list-none flex items-center justify-between gap-2 px-5 py-4">
                  <span className="flex items-start gap-2">
                    <span className="text-[#c9a76c] shrink-0">Q.</span>
                    {faq.question}
                  </span>
                  <span className="text-gray-400 group-open:rotate-180 transition-transform shrink-0">
                    &#9662;
                  </span>
                </summary>
                <p className="px-5 pb-4 text-sm text-gray-600 leading-relaxed pl-10">
                  <span className="text-[#c9a76c] font-bold">A.</span>{" "}
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            まとめ：単品はピットソール、まとめ買いは楽天市場の公式店
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              公式通販の単品で最も安いのはピットソール（6,578円）です。まとめ買いの1足あたりでも、ピットソールの6足セット（4,026円）が最も安くなります。
            </p>
            <p>
              ランウェイキュアソールは、公式通販（9,878円）より楽天市場の公式店（6,980円から）のほうが安くなっています。どの製品も、価格だけでなくサイズと返品・交換の条件を確認してから注文してください。
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/ranking/"
              className="inline-block bg-[#8a6a4f] hover:bg-[#6f543c] text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              おすすめインソールランキングを見る
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
