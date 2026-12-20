import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import OfficialCTA from "../../components/OfficialCTA";

export const metadata: Metadata = {
  title:
    "ランウェイキュアソールの最安値・販売店情報【2026年】｜ソールラボ",
  description:
    "ランウェイキュアソール（Runway Cure Sole）の最安値・販売店情報を調査。販売元の公式通販（1足9,878円）と楽天市場の公式店（1足6,980円〜）の価格差、セットの価格、購入前の注意点まで詳しく解説します。",
  alternates: {
    canonical: "https://sole-laboratory.com/runway-cure-sole/price/",
  },
  openGraph: { images: ["/og-default.png"],
    title:
      "ランウェイキュアソールの最安値・販売店情報【2026年】｜ソールラボ",
    description:
      "ランウェイキュアソールを最安値で買えるのはどこ？公式通販と楽天公式店の価格差、セットの価格をまとめました。",
    url: "https://sole-laboratory.com/runway-cure-sole/price/",
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "ランウェイキュアソールの最安値・販売店情報【2026年】",
  description:
    "ランウェイキュアソールの最安値・販売店情報を調査。公式通販と楽天公式店の価格差からセットの価格まで。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-08",
  dateModified: "2026-12-20",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "ランウェイキュアソールはどこで買えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "販売元の株式会社FLOReの公式通販（runway-official.jp）と、楽天市場の公式店（FLORe公式ショップ楽天市場店）で購入できます（2026年12月20日確認）。ドラッグストア・靴屋などの実店舗での取り扱いは確認できていません。",
      },
    },
    {
      "@type": "Question",
      name: "ランウェイキュアソールの最安値はいくらですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "当サイトで確認した販売元の窓口では、楽天市場の公式店が安くなっています。FLORe公式ショップ楽天市場店は1足6,980円〜（2026年12月20日確認。2足11,980円・3足17,960円は2026年11月10日確認）、公式通販（runway-official.jp）は1足9,878円でセット割引はありません（2026年12月20日確認・いずれも税込）。",
      },
    },
    {
      "@type": "Question",
      name: "楽天やAmazonで購入できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "楽天市場では、販売元の公式店「FLORe公式ショップ楽天市場店」で購入できます（2026年12月20日確認）。それ以外の出品者やAmazonの出品は、販売元を確認してから購入してください。",
      },
    },
    {
      "@type": "Question",
      name: "サイズはどれを選べばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "M（22.5〜23.5cm）とL（24.0〜25.0cm）の2サイズ展開です。公式通販では「普段お履きの靴下のサイズを目安に」選ぶよう案内されています（2026年12月20日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "セット販売はどこで買えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "FLORe公式ショップ楽天市場店で、1足6,980円・2足セット11,980円・3足セット17,960円（税込・2026年11月10日確認）で販売されています。他の出品者のセット内容・価格は時期により変わるため、購入前に販売元をご確認ください。",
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
      item: "https://sole-laboratory.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "ランウェイキュアソール",
      item: "https://sole-laboratory.com/runway-cure-sole/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "最安値・販売店情報",
      item: "https://sole-laboratory.com/runway-cure-sole/price/",
    },
  ],
};

export default function RunwayCureSolePricePage() {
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

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: "ランウェイキュアソール", href: "/runway-cure-sole/" }, { label: "最安値・販売店" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">
            2026年4月最新版
          </p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ランウェイキュアソールの
            <br className="md:hidden" />
            <span className="text-[#8a6a4f]">最安値・販売店</span>情報
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            ランウェイキュアソールはどこで買えるのか、最もお得に購入できる方法を調査しました。
            <br className="hidden md:block" />
            販売元の2つの窓口の価格と、購入前の確認点をまとめています。
          </p>
        </div>
      </section>

      {/* Table of Contents */}
      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">
            この記事の内容
          </p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li>
              <a
                href="#cheapest"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                1. 最安値で買えるのはここ！
              </a>
            </li>
            <li>
              <a
                href="#comparison"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                2. 販売チャネル別の価格比較
              </a>
            </li>
            <li>
              <a
                href="#set-discount"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                3. セットの価格
              </a>
            </li>
            <li>
              <a
                href="#rakuten-amazon"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                4. 楽天・Amazonでの取り扱い状況
              </a>
            </li>
            <li>
              <a
                href="#no-store"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                5. 実店舗では買えない
              </a>
            </li>
            <li>
              <a
                href="#checklist"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                6. 購入前のチェックポイント
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                7. よくある質問（FAQ）
              </a>
            </li>
            <li>
              <a
                href="#summary"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                8. まとめ
              </a>
            </li>
          </ol>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 pb-16 space-y-14">
        {/* Section 1: 最安値で買えるのはここ！ */}
        <section id="cheapest">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-[#8a6a4f]">
            最安値で買えるのはここ！
          </h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            当サイトで確認した範囲で最も安いのは、販売元が楽天市場に出している<strong>FLORe公式ショップ楽天市場店</strong>です。
            1足6,980円〜で、販売元の公式通販（runway-official.jp）の1足9,878円より2,898円安くなっています（税込・2026年12月20日確認）。
            公式通販のトップには「キャンペーン価格を見る」という案内もありますが、その金額は当サイトでは確認できていません。
          </p>
          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 md:p-6">
            <p className="text-sm font-bold text-[#8a6a4f] mb-2">
              楽天公式店のセット価格（2026年11月10日確認）
            </p>
            <p className="text-sm text-gray-700 leading-relaxed">
              FLORe公式ショップ楽天市場店では、1足6,980円・2足セット11,980円・3足セット17,960円（税込・2026年11月10日確認）で販売されています。
              3足セットは1足あたり約5,987円で、単品より約993円低くなります。
              他の出品者の価格は時期により変わるため、購入前に販売元と価格をご確認ください。
            </p>
          </div>
          {/* 購買意図ページの成果導線(9/28追加・既存コード) */}
          <div className="text-center mt-6">
            <OfficialCTA product="runway" />
          </div>

        </section>

        {/* Section 2: 販売チャネル別の価格比較 */}
        <section id="comparison">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-[#8a6a4f]">
            販売チャネル別の価格比較
          </h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            ランウェイキュアソールの購入先ごとの特徴を比較しました。
            販売元が出しているのは、公式通販と楽天市場の公式店の2つです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    販売チャネル
                  </th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    取り扱い
                  </th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    セット割引
                  </th>
                  <th className="border border-gray-200 px-4 py-3 text-left font-semibold text-gray-900">
                    正規品保証
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">公式通販（runway-official.jp）</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">あり・1足9,878円</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">なし（2足19,756円・3足29,634円）</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">販売元が直接販売</td>
                </tr>
                <tr>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">FLORe公式ショップ楽天市場店</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">あり・1足6,980円〜</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">あり（2足11,980円・3足17,960円※）</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">販売元の公式店</td>
                </tr>
                <tr>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">そのほかの楽天・Amazonの出品者</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">出品による</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">出品による</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">販売元の確認が必要</td>
                </tr>
                <tr>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">実店舗</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">確認できていません</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">-</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">-</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            価格はいずれも税込。公式通販と楽天公式店の1足の価格は2026年12月20日、※は2026年11月10日に確認しました。出典：<a href="https://runway-official.jp/shop/products/rcs1_m_shop" target="_blank" rel="noopener noreferrer nofollow" className="underline">ランウェイ公式通販</a>
          </p>
        </section>

        {/* Section 3: 公式サイトのセット割引詳細 */}
        <section id="set-discount">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-[#8a6a4f]">
            セットの価格は窓口によって違う
          </h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            公式通販では、2足19,756円・3足29,634円・4足39,512円と、足数を増やしても1足あたりの価格は9,878円のままです（税込・2026年12月20日確認）。
            セットで1足あたりの価格が下がるのは、楽天市場の公式店です。
          </p>
          <div className="space-y-3">
            <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-5">
              <p className="text-sm font-semibold text-gray-900 mb-1">
                単品購入
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                1足分から購入可能。まずは試してみたいという方に向いています。
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-5">
              <p className="text-sm font-semibold text-gray-900 mb-1">
                セット購入（2足・3足）
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                FLORe公式ショップ楽天市場店では2足セット11,980円・3足セット17,960円（税込・2026年11月10日確認）で、1足あたりの価格が単品より下がります。
                通勤用・プライベート用など靴ごとに使い分けたい方や、家族・友人と一緒に購入したい方におすすめです。
                他の出品者のセット内容・価格は時期により変わります。
              </p>
            </div>
          </div>
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              <strong>ポイント：</strong>公式通販の商品ページでは、手洗いでお手入れできると案内されています。
              交換時期の目安は公式に記載がないため、必要な足数は洗い替えの要否で考えるのがよいでしょう。
            </p>
          </div>
        </section>

        {/* Section 4: 楽天・Amazonでの取り扱い状況 */}
        <section id="rakuten-amazon">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-[#8a6a4f]">
            楽天・Amazonでの取り扱い状況
          </h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            楽天市場やAmazonで「ランウェイキュアソール」と検索すると、出品がヒットすることがあります。
            販売元の公式店は「FLORe公式ショップ楽天市場店」です。それ以外の出品は、販売元を確認してから購入してください。
          </p>
          <div className="space-y-3">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 md:p-5">
              <p className="text-sm font-semibold text-red-700 mb-2">
                公式店以外の出品者から購入する際の注意点
              </p>
              <ul className="space-y-1.5 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">!</span>
                  <span>
                    転売品の場合、定価より高く設定されている可能性がある
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">!</span>
                  <span>類似品・模倣品が混在しているリスクがある</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">!</span>
                  <span>
                    価格やセット内容が公式店と異なる
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">!</span>
                  <span>
                    正規品の品質保証やサポートが受けられない場合がある
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mt-4">
            楽天ポイントを使いたい方は、<strong>販売元の公式店（FLORe公式ショップ楽天市場店）</strong>を選ぶと、正規品を購入しながらポイントも利用できます。
          </p>
        </section>

        {/* Section 5: 実店舗では買えない */}
        <section id="no-store">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-[#8a6a4f]">
            実店舗では買えない
          </h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            ランウェイキュアソールは<strong>通販限定の商品</strong>です。
            以下のような実店舗では取り扱いがありません。
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "ドラッグストア",
              "薬局",
              "靴屋・シューズショップ",
              "ドン・キホーテ",
              "ロフト・東急ハンズ",
              "百貨店",
            ].map((store) => (
              <div
                key={store}
                className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center"
              >
                <p className="text-xs text-gray-400 mb-1">取扱なし</p>
                <p className="text-sm font-medium text-gray-700">{store}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mt-4">
            「店頭で実物を見てから買いたい」という方には残念ですが、
            ランウェイキュアソールはオンライン購入のみとなっています。
            公式通販にはサイズガイドや使い方が掲載されているので、
            購入前にしっかり確認しておいてください。
          </p>
        </section>

        {/* Section 6: 購入前のチェックポイント */}
        <section id="checklist">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-[#8a6a4f]">
            購入前のチェックポイント
          </h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            ランウェイキュアソールを購入する前に、以下のポイントを確認しておくとスムーズです。
          </p>
          <div className="space-y-3">
            {[
              {
                title: "サイズの確認",
                text: "M（22.5〜23.5cm）とL（24.0〜25.0cm）の2サイズ展開です。公式通販では「普段お履きの靴下のサイズを目安に」選ぶよう案内されています（2026年12月20日確認）。",
              },
              {
                title: "使用する靴との相性",
                text: "足に履いたうえで靴を履く製品です。公式通販では「厚手の靴下を履いているような感覚」と案内され、窮屈な場合は靴の中敷きを外して使うよう書かれています。余裕の少ない靴では実際にご確認ください（2026年12月20日確認）。",
              },
              {
                title: "購入先の確認",
                text: "販売元の窓口は、公式通販（runway-official.jp）とFLORe公式ショップ楽天市場店の2つです（2026年12月20日確認）。ほかの出品者から買う場合は販売元をご確認ください。",
              },
              {
                title: "女性向け商品であること",
                text: "ランウェイキュアソールは女性向けのサイズ展開（最大25.0cm）です。男性の方は、より大きなサイズに対応した別商品の検討をおすすめします。",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white border border-gray-200 rounded-lg p-4 md:p-5"
              >
                <p className="text-sm font-semibold text-gray-900 mb-1">
                  {item.title}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: よくある質問 */}
        <section id="faq">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-[#8a6a4f]">
            よくある質問（FAQ）
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "ランウェイキュアソールはどこで買えますか？",
                a: "販売元の公式通販（runway-official.jp）と、楽天市場の公式店（FLORe公式ショップ楽天市場店）です（2026年12月20日確認）。実店舗（ドラッグストア・靴屋など）での取り扱いは確認できていません。",
              },
              {
                q: "最安値で買う方法は？",
                a: "FLORe公式ショップ楽天市場店の3足セット（17,960円・1足あたり約5,987円）が、当サイトで確認した公式店の価格のなかで1足あたり最も低い価格です（2026年11月10日確認）。他の出品者の価格は時期により変わるため、購入前にご確認ください。",
              },
              {
                q: "楽天やAmazonで買っても大丈夫？",
                a: "楽天市場では、販売元の公式店「FLORe公式ショップ楽天市場店」で購入できます（2026年12月20日確認）。それ以外の出品者やAmazonの出品は、販売元を確認してから購入してください。",
              },
              {
                q: "サイズはどう選べばいい？",
                a: "M（22.5〜23.5cm）とL（24.0〜25.0cm）の2サイズ展開です。公式通販では「普段お履きの靴下のサイズを目安に」選ぶよう案内されています（2026年12月20日確認）。",
              },
              {
                q: "セットはどこで買える？",
                a: "メーカーの公式店（FLORe公式ショップ楽天市場店）で、2足セット11,980円・3足セット17,960円（税込・2026年11月10日確認）で販売されています。他の出品者のセット内容・価格は時期により変わるため、購入前に販売元をご確認ください。",
              },
            ].map((faq) => (
              <details
                key={faq.q}
                className="group bg-white border border-gray-200 rounded-lg"
              >
                <summary className="flex items-center justify-between cursor-pointer p-4 md:p-5 text-sm font-semibold text-gray-900">
                  <span>{faq.q}</span>
                  <span className="ml-2 text-[#8a6a4f] group-open:rotate-180 transition-transform">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </summary>
                <div className="px-4 pb-4 md:px-5 md:pb-5">
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Section 8: まとめ */}
        <section id="summary">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-[#8a6a4f]">
            まとめ
          </h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            ランウェイキュアソールの購入先と最安値情報をまとめると、以下のとおりです。
          </p>
          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 md:p-6">
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] font-bold mt-0.5 shrink-0">
                  1.
                </span>
                <span>
                  <strong>公式店の3足セットは1足あたり約5,987円</strong>
                  （FLORe公式ショップ楽天市場店・2026年11月10日確認）。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] font-bold mt-0.5 shrink-0">
                  2.
                </span>
                <span>
                  公式店以外の出品者から買う場合は、<strong>販売元を確認</strong>してから購入する。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] font-bold mt-0.5 shrink-0">
                  3.
                </span>
                <span>
                  実店舗では一切販売されていない<strong>通販限定商品</strong>です。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] font-bold mt-0.5 shrink-0">
                  4.
                </span>
                <span>
                  サイズは<strong>M（22.5〜23.5cm）とL（24.0〜25.0cm）</strong>の2種類。女性向けの商品です。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] font-bold mt-0.5 shrink-0">
                  5.
                </span>
                <span>
                  セットで1足あたりの価格が下がるのは楽天公式店で、公式通販は足数を増やしても1足あたりの価格は同じです。
                </span>
              </li>
            </ul>
          </div>
          <p className="text-sm text-gray-700 leading-relaxed mt-4">
            サイズと使い方を公式通販で確認してから、購入先を選んでください。
          </p>
        </section>

        {/* Related Link */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 text-center">
          <p className="text-sm text-gray-600 mb-3">
            ランウェイキュアソールの口コミ・効果を詳しく知りたい方はこちら
          </p>
          <Link
            href="/runway-cure-sole/"
            className="inline-block bg-[#8a6a4f] hover:bg-[#7c3aed] text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            口コミ・効果の詳細を見る
          </Link>
        </div>
      </div>
    </>
  );
}
