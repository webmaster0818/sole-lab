import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "../components/Breadcrumb";
import OfficialCTA from "../components/OfficialCTA";
import KeihyoNote from "../components/KeihyoNote";
import VerificationNote from "../components/VerificationNote";

export const metadata: Metadata = {
  title:
    "ランウェイキュアソールの口コミ・評判を検証｜どこで売ってる？ドンキ・販売店・最安値【2026年10月】",
  description:
    "ランウェイキュアソールの口コミ・評判を楽天公式店の実レビュー（総合3.98・871件）で検証。結論、ドン・キホーテや薬局など実店舗での取り扱いは確認されていません。価格は楽天公式店が1足6,980円〜、公式通販が9,878円。足に履いて使うタイプの使い方、悪い口コミの傾向・最安値・外反母趾の注意点まで解説。",
  alternates: {
    canonical: "https://sole-laboratory.com/runway-cure-sole/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "ランウェイキュアソールの口コミ・評判を検証｜どこで売ってる？ドンキ・販売店・最安値【2026年10月】｜ソールラボ",
    description:
      "結論、実店舗での取り扱いは確認されていません。公式サイト中心の販売状況と最安値の考え方、口コミ・評判、外反母趾の注意点まで検証。",
    url: "https://sole-laboratory.com/runway-cure-sole/",
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "ランウェイキュアソールの口コミ・評判を検証｜どこで売ってる？外反母趾でも使える？",
  description:
    "ランウェイキュアソールの口コミ・評判・効果を検証。販売店情報（市販・ドンキ・通販）、外反母趾への対応、メリット・デメリット、最安値情報まで。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-01",
  dateModified: "2026-12-20",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "ドン・キホーテで売っていますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "2026年7月18日時点で、ドン・キホーテでのランウェイキュアソールの取り扱いは確認できていません。ドラッグストア・靴店など実店舗での販売も公式には案内されておらず、購入はメーカーの公式店（FLORe公式ショップ楽天市場店）が中心です（2026年11月10日確認）。ドンキの売場にある姿勢サポート系インソールは別商品です。",
      },
    },
    {
      "@type": "Question",
      name: "どこで買うのが最安値ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "当サイトで確認した販売元の窓口では、楽天市場の公式店が安くなっています。FLORe公式ショップ楽天市場店は1足6,980円〜（2026年12月20日確認。2足11,980円・3足17,960円は2026年11月10日確認）、公式通販（runway-official.jp）は1足9,878円でセット割引はありません（2026年12月20日確認・いずれも税込）。価格は変わるため、購入前にそれぞれの表示をご確認ください。",
      },
    },
    {
      "@type": "Question",
      name: "サイズはどのように選べばいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "M（22.5〜23.5cm）とL（24.0〜25.0cm）の2サイズ展開です。公式通販では「普段お履きの靴下のサイズを目安に」選ぶよう案内されています（2026年12月20日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "外反母趾でも使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "使用自体は可能ですが、親指と人差し指の間にあるクロス部分が外反母趾の部分に食い込む場合があります。症状が重い方は短時間から試すか、医師に相談されることをおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "男性でも使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ランウェイキュアソールはM（22.5〜23.5cm）とL（24.0〜25.0cm）の女性向けサイズ展開のため、男性にはサイズが合わない場合が多く見られます。男性にはピットソール（最大27.5cm対応）がおすすめです。",
      },
    },
    {
      "@type": "Question",
      name: "洗えますか？お手入れ方法は？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "手洗いできます。公式通販の商品ページには「手洗いでお手入れいただけます。洗濯後は自然乾燥させてください。」とあり、よくあるご質問では漂白剤・柔軟剤・乾燥機を避け、陰干しが案内されています（2026年12月20日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "パンプスやヒールにも使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "靴の中敷きではなく、足に履いたうえで靴を履く製品です。公式通販には「屋外では靴を履いてご利用ください。厚手の靴下を履いているような感覚でお使いいただけます。窮屈に感じる場合は、靴の中敷きを外してご使用ください。」とあります（2026年12月20日確認）。パンプスやヒールなど靴の種類ごとの案内はないため、余裕の少ない靴では実際に履いて確認してください。",
      },
    },
    {
      "@type": "Question",
      name: "公式サイト以外でも購入できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい。販売元の株式会社FLOReは、自社の公式通販のほかに楽天市場にも公式店を出しています。FLORe公式ショップ楽天市場店は1足6,980円〜（2026年12月20日確認。2足11,980円・3足17,960円は2026年11月10日確認）、公式通販（runway-official.jp）は1足9,878円でセット割引はありません（2026年12月20日確認・いずれも税込）。それ以外の出品者から買う場合は販売元をご確認ください。",
      },
    },
    {
      "@type": "Question",
      name: "最安値で買う方法はありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "FLORe公式ショップ楽天市場店は1足6,980円〜（2026年12月20日確認。2足11,980円・3足17,960円は2026年11月10日確認）、公式通販（runway-official.jp）は1足9,878円でセット割引はありません（2026年12月20日確認・いずれも税込）。ドン・キホーテなど実店舗での取り扱いは2026年7月時点で確認できていません。",
      },
    },
    {
      "@type": "Question",
      name: "ドンキや薬局などの実店舗で売っていますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ドン・キホーテや一般的なドラッグストア・靴店での取り扱いは確認されていません。購入はメーカーの公式店（FLORe公式ショップ楽天市場店）が中心で、2足・3足セットもここで販売されています（2026年11月10日確認）。他の出品者の出品状況は時期により変わります。",
      },
    },
  ],
};

// 口コミは出典を確認できたもののみ「傾向」として掲載しています（個別レビューの転載はしません）。
const REVIEW_SOURCE = {
  name: "FLORe公式ショップ 楽天市場店（ランウェイキュアソール商品レビュー）",
  url: "https://review.rakuten.co.jp/item/1/405162_10000129/1.1/",
  refDate: "2026年12月13日参照",
  rating: "3.98",
  count: 871,
  breakdown: "★5：235件／★4：439件／★3：160件／★2：19件／★1：18件",
};


export default function RunwayCureSolePage() {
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
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "トップ", "item": "https://sole-laboratory.com/" },
              { "@type": "ListItem", "position": 2, "name": "ランウェイキュアソールの口コミ・効果を検証", "item": "https://sole-laboratory.com/runway-cure-sole/" }
            ]
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "ランウェイキュアソール (Runway Cure Sole)",
            "description": "足に履いて使う3点アーチサポートのインソール。M（22.5〜23.5cm）・L（24.0〜25.0cm）の2サイズ。",
            "brand": { "@type": "Brand", "name": "Runway Cure Sole" },
            "offers": {
              "@type": "Offer",
              "price": "6980",
              "priceCurrency": "JPY",
              "availability": "https://schema.org/InStock"
            }
          }),
        }}
      />

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: "ランウェイキュアソール 口コミ・効果" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">
            2026年6月最新版
          </p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ランウェイキュアソールの
            <br className="md:hidden" />
            口コミ・効果を<span className="text-[#8a6a4f]">検証</span>
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Runway Cure Sole（ランウェイキュアソール）の口コミ・評判から効果の仕組みまで、
            <br className="hidden md:block" />
            購入前に知っておきたい情報をすべてまとめました。
          </p>
        </div>
      </section>

      {/* AI Overviews 結論ボックス */}
      <div className="max-w-4xl mx-auto px-4 mt-4">
        <div className="bg-[#faf7f3] border-l-4 border-[#8a6a4f] p-4 rounded-r-lg text-sm text-gray-700">
          <p className="font-bold text-gray-900 mb-1">この記事の結論</p>
          <p className="mb-2"><strong>どこで売ってる？：</strong>購入はメーカーの公式店（FLORe公式ショップ楽天市場店）が中心で、ドン・キホーテ・薬局・靴店など実店舗での取り扱いは確認されていません。自社の公式通販もありますが、価格は楽天公式店のほうが安くなっています（2026年12月20日確認。<a href="#where-to-buy" className="text-[#8a6a4f] underline">販売店の詳細はこちら</a>）。</p>
          <p>ランウェイキュアソールは、靴の中敷きではなく<strong>足に直接履いて使うタイプ</strong>の3点アーチサポートです（つま先の穴に指を通し、甲をクロスベルトで留める形・公式通販 2026年12月20日確認）。即効的なダイエット効果は期待できませんが、楽天公式店の実レビュー（総合3.98・871件、2026年12月13日参照）では姿勢面の変化を挙げる声が見られます。</p>
        </div>
        <div className="text-center my-8">
          <OfficialCTA product="runway" />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      {/* Table of Contents */}
      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事の内容</p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li>
              <a href="#overall" className="hover:text-[#8a6a4f] transition-colors">
                1. ランウェイキュアソールの総合評価
              </a>
            </li>
            <li>
              <a href="#where-to-buy" className="hover:text-[#8a6a4f] transition-colors">
                2. どこで売ってる？市販・ドンキ・通販の取扱状況
              </a>
            </li>
            <li>
              <a href="#bad-reviews" className="hover:text-[#8a6a4f] transition-colors">
                3. 悪い口コミ・気になる点
              </a>
            </li>
            <li>
              <a href="#good-reviews" className="hover:text-[#8a6a4f] transition-colors">
                4. 良い口コミ・評判
              </a>
            </li>
            <li>
              <a href="#features" className="hover:text-[#8a6a4f] transition-colors">
                5. 特徴と効果の仕組み（3点アーチ解説）
              </a>
            </li>
            <li>
              <a href="#pros-cons" className="hover:text-[#8a6a4f] transition-colors">
                6. メリット・デメリット
              </a>
            </li>
            <li>
              <a href="#pricing" className="hover:text-[#8a6a4f] transition-colors">
                7. 料金・最安値・販売店情報
              </a>
            </li>
            <li>
              <a href="#sizing" className="hover:text-[#8a6a4f] transition-colors">
                8. サイズ選びのポイント
              </a>
            </li>
            <li>
              <a href="#bunion" className="hover:text-[#8a6a4f] transition-colors">
                9. 外反母趾でも使える？注意点と判断基準
              </a>
            </li>
            <li>
              <a href="#for-whom" className="hover:text-[#8a6a4f] transition-colors">
                10. 向いている人・向いていない人
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-[#8a6a4f] transition-colors">
                11. よくある質問（FAQ）
              </a>
            </li>
            <li>
              <a href="#summary" className="hover:text-[#8a6a4f] transition-colors">
                12. まとめ
              </a>
            </li>
          </ol>
        </div>
      </section>

      {/* Section 1: Overall Rating */}
      <section id="overall" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          ランウェイキュアソールの総合評価
        </h2>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 md:p-6 mb-6">
          <p className="text-sm text-gray-500 mb-1">楽天公式店の商品レビュー</p>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-3xl font-bold text-[#8a6a4f]">{REVIEW_SOURCE.rating}</span>
            <span className="text-sm text-gray-500">/ 5.0（{REVIEW_SOURCE.count}件）</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            内訳 {REVIEW_SOURCE.breakdown}。出典：<a href={REVIEW_SOURCE.url} target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">{REVIEW_SOURCE.name}</a>（{REVIEW_SOURCE.refDate}）。
            当サイトは商品を使用しておらず、点数での評価は行っていません。掲載しているのは公式サイトの記載と、出典を示せるレビューの実数のみです。
          </p>
        </div>
        <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
          <p>
            <strong>Runway Cure Sole（ランウェイキュアソール）</strong>は、FLOReショップが販売する美姿勢サポートインソールです。
            足裏の3つのアーチ（内側縦アーチ・外側縦アーチ・横アーチ）を同時にサポートする独自設計が特徴で、履くだけで自然と正しい姿勢へ導いてくれます。
          </p>
          <p>
            楽天公式店の商品レビューは総合3.98（871件・2026年12月13日参照）で、姿勢面の変化を挙げる声が見られます。
            一方で、サイズ展開がM・Lの2サイズのみ（女性向け）という点や、外反母趾の方には注意が必要な点もあります。
          </p>
          <p>
            総合的に見ると、美姿勢を意識したい女性にとってバランスの良い選択肢といえます。以下、口コミや効果の仕組みを詳しくご説明します。
          </p>
        </div>
      </section>

      {/* Section 2: Where to Buy (moved up 2026-09-16: 販売店クエリが最大流入のため) */}
      <section id="where-to-buy" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          どこで売ってる？市販・ドンキ・通販の取扱状況
        </h2>

        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          「ランウェイキュアソールはどこで売ってる？」という疑問にお答えします。
          <strong>購入は販売元の公式通販と、楽天市場の公式店（FLORe公式ショップ）が中心</strong>で、実店舗での取り扱いは確認されていません。
        </p>

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-900">販売チャネル</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-900">取扱状況</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-900">備考</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="bg-[#faf7f3]">
                <td className="px-4 py-3 font-medium text-gray-900">販売元の公式通販・楽天市場の公式店</td>
                <td className="px-4 py-3 text-green-700 font-medium">◎ 取扱あり</td>
                <td className="px-4 py-3 text-gray-600">公式通販 9,878円／楽天公式店 6,980円〜（1足・税込・2026年12月20日確認）</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Amazon・楽天</td>
                <td className="px-4 py-3 text-gray-600">△ 時期により変動</td>
                <td className="px-4 py-3 text-gray-600">出品者により価格・セット内容が異なる</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">ドン・キホーテ</td>
                <td className="px-4 py-3 text-gray-600">× 確認されていません</td>
                <td className="px-4 py-3 text-gray-600">汎用インソールの取扱が中心</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">ドラッグストア・薬局</td>
                <td className="px-4 py-3 text-gray-600">× 確認されていません</td>
                <td className="px-4 py-3 text-gray-600">市販品とは販売ルートが異なる</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">靴店・バラエティショップ</td>
                <td className="px-4 py-3 text-gray-600">× 確認されていません</td>
                <td className="px-4 py-3 text-gray-600">-</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 text-sm text-gray-600 leading-relaxed mb-6">
          <p>
            ドン・キホーテやドラッグストアにも各種インソールは並んでいますが、それらは衝撃吸収・消臭などの汎用品が中心で、
            ランウェイキュアソールのような3点アーチサポート設計の製品とは目的が異なります。
            店頭で似たパッケージの商品を見かけても、別商品の場合があるためご注意ください。
          </p>
          <p>
            また、非正規ルートで購入した場合は正規品の保証が受けられず、類似品のリスクもあります。
            正規品を確実に購入したい方は、公式通販か楽天市場の公式店をご利用ください。
          </p>
        </div>

        <div id="donki" className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-6">
          <h3 className="text-base font-bold text-gray-900 mb-3">ドン・キホーテで買える？【2026年7月18日確認】</h3>
          <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
            <p>
              結論: <strong>2026年7月18日時点で、ドン・キホーテでのランウェイキュアソールの取り扱いは確認できていません</strong>。
              販売元の公式通販にも実店舗での販売の案内はなく、購入は公式通販か楽天市場の公式店が中心です。
            </p>
            <p>
              ドンキのインソール売場には「履くだけ」「姿勢サポート」をうたうダイエット系インソールが複数並んでいるため、
              店頭で似た商品を見て「ドンキで売ってる？」と検索される方が多いようです。
              ただしそれらは別商品で、ランウェイキュアソールの3点アーチサポート設計とは異なります。
            </p>
            <p>
              2足・3足セットはメーカーの公式店（FLORe公式ショップ楽天市場店）で販売されています。ドンキで買えるインソール全般について知りたい方は
              「<a href="/articles/donki-insole/" className="text-[#8a6a4f] underline font-medium">ドンキのインソールはダイエットに使える？</a>」で、
              市販品と専用品の違いを解説しています。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Link href="/articles/donki-insole/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
            <p className="text-sm font-semibold text-gray-900">ドンキのインソールはダイエットに使える？</p>
            <p className="text-xs text-gray-500 mt-1">ドンキの取扱品と専用品の違いを解説</p>
          </Link>
          <Link href="/articles/where-to-buy-insole/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
            <p className="text-sm font-semibold text-gray-900">ダイエットインソールはどこで売ってる？</p>
            <p className="text-xs text-gray-500 mt-1">市販・通販の販売チャネルを総まとめ</p>
          </Link>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed mt-4">
          1足・2足・3足セットの価格と購入時の確認点は、<Link href="/runway-cure-sole/price/" className="text-[#8a6a4f] underline">ランウェイキュアソールの最安値・販売店情報</Link>にまとめています。
        </p>
      </section>

      {/* Section 2: Bad Reviews */}
      <section id="bad-reviews" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
            悪い口コミ・気になる点
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            当サイトは出典を確認できない口コミを掲載しない方針です（<Link href="/content-policy/" className="text-[#8a6a4f] underline">コンテンツポリシー</Link>）。
            ここでは、公式EC店舗（FLORe公式ショップ 楽天市場店）に投稿された実レビューのうち、低評価レビューで確認できた指摘の傾向を、個別レビューを転載しない形で整理します。
          </p>
          <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-5 mb-4">
            <p className="text-sm font-bold text-gray-900 mb-2">
              楽天公式店レビューで確認できた低評価の傾向
            </p>
            <p className="text-xs text-gray-500 mb-3">
              全{REVIEW_SOURCE.count}件中、★2以下の低評価は37件（{REVIEW_SOURCE.refDate}時点）。低評価・中評価レビューでは主に次の点が指摘されています（指摘内容の整理は2026年7月19日時点の閲覧に基づきます）。
            </p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9650;</span>
                装着時のキツさ・圧迫感（長時間の立ち仕事では厳しいという指摘）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9650;</span>
                外反母趾気味の方で、親指の付け根やクロス部分に当たり・痛みを感じたという報告
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9650;</span>
                M・Lの2サイズ展開への不満（より大きいサイズへの対応を求める声）
              </li>
            </ul>
            <p className="text-xs text-gray-500 mt-3">
              出典: <a href={REVIEW_SOURCE.url} target="_blank" rel="nofollow noopener" className="text-[#8a6a4f] underline">{REVIEW_SOURCE.name}</a>（{REVIEW_SOURCE.refDate}）
            </p>
          </div>
          <div className="mt-6 bg-white border border-gray-200 rounded-lg p-4 md:p-5">
            <p className="text-sm font-bold text-gray-900 mb-2">
              購入前に知っておきたい注意点（編集部の整理）
            </p>
            <p className="text-xs text-gray-500 mb-3">
              公式サイトで確認できる製品仕様（M／Lの2サイズ）から導ける注意点です。
            </p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9650;</span>
                外反母趾の方はクロス部分の食い込みに注意（症状が重い方は医師に相談を）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9650;</span>
                M（22.5〜23.5cm）・L（24.0〜25.0cm）の2サイズのみで、範囲外の方には合わない
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Good Reviews */}
      <section id="good-reviews" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          良い口コミ・評判
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          次に、実際に確認できるレビューデータをご説明します。公式EC店舗（FLORe公式ショップ 楽天市場店）の商品レビューが最も件数が多く、傾向の参考になります。
        </p>
        <div className="bg-white border border-[#e8ded6] rounded-lg p-4 md:p-5 mb-4">
          <p className="text-sm font-bold text-gray-900 mb-2">
            楽天公式店の商品レビュー（{REVIEW_SOURCE.refDate}時点）
          </p>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl font-bold text-[#8a6a4f]">{REVIEW_SOURCE.rating}</span>
            <span className="text-sm text-gray-500">/ 5.0（全{REVIEW_SOURCE.count}件）</span>
          </div>
          <p className="text-xs text-gray-500 mb-3">内訳: {REVIEW_SOURCE.breakdown}</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            製品の使用感に触れたレビューでは、「背筋が伸びる感じがする」「姿勢が良くなった感じがする」といった姿勢面の変化を挙げる声や、立ち仕事での使用に期待する声が見られます。
            なお、レビューには発送・梱包など店舗対応への評価も多く含まれるため、総合点はそれらを含んだ数値である点に留意してください。
          </p>
          <p className="text-xs text-gray-500 mt-3">
            出典: <a href={REVIEW_SOURCE.url} target="_blank" rel="nofollow noopener" className="text-[#8a6a4f] underline">{REVIEW_SOURCE.name}</a>（{REVIEW_SOURCE.refDate}）。個別レビューの転載はせず、件数・傾向のみ紹介しています。
          </p>
        </div>
        <div className="mt-6 bg-white border border-gray-200 rounded-lg p-4 md:p-5">
          <p className="text-sm font-bold text-gray-900 mb-2">
            レビューから読み取れる傾向まとめ
          </p>
          <ul className="space-y-1.5 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
              姿勢面の変化（背筋が伸びる感覚）を挙げる声がある
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
              立ち仕事・歩行量の多い使い方での購入が目立つ
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
              一方でフィット感（キツさ）への言及もあり、サイズ選びが満足度を左右する
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
              「痩せた」という直接的な報告は確認できる範囲では多くない（姿勢・歩行サポートとして評価されている）
            </li>
          </ul>
        </div>
      </section>

      {/* Section 4: Features & Mechanism */}
      <section id="features" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
            特徴と効果の仕組み（3点アーチ解説）
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
                足裏3点アーチサポートとは
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                人間の足裏には「内側縦アーチ」「外側縦アーチ」「横アーチ」の3つのアーチ構造があります。
                この3つのアーチが正常に機能することで、体重を効率的に分散し、正しい姿勢と安定した歩行が可能になります。
              </p>
              <p className="text-sm text-gray-600 leading-relaxed">
                しかし、運動不足や加齢、ヒールの多用などによってアーチが崩れると、姿勢が歪み、
                膝や腰への負担が増え、本来使うべき筋肉が使われなくなってしまいます。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#f3ece4] text-[#8a6a4f] mb-3">
                  <span className="text-lg font-bold">1</span>
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-2">内側縦アーチ</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  いわゆる「土踏まず」の部分。衝撃吸収とバネの役割を果たし、歩行時のエネルギー効率を高めます。
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#f3ece4] text-[#8a6a4f] mb-3">
                  <span className="text-lg font-bold">2</span>
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-2">外側縦アーチ</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  足の外側のアーチ。体の横方向のバランスを保ち、安定した歩行をサポートします。
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#f3ece4] text-[#8a6a4f] mb-3">
                  <span className="text-lg font-bold">3</span>
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-2">横アーチ</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  足指の付け根を横切るアーチ。足指の動きを助け、踏み出しの力を効率よく地面に伝えます。
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
                ランウェイキュアソールの効果の仕組み
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                ランウェイキュアソールは、この3つのアーチを同時にサポートする設計になっています。
                履くだけで崩れたアーチを本来の位置に近づけ、自然と正しい姿勢を促すと公式サイトで説明されています。
              </p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                  正しい姿勢を促すことで、体幹の筋肉が自然に使われるようになる
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                  骨盤の位置が安定し、下半身の筋肉バランスが改善される
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                  歩行効率が向上し、足への負担が軽減される
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                  日常の歩行がエクササイズに近い効果をもたらす
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Pros & Cons */}
      <section id="pros-cons" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          メリット・デメリット
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5">
            <p className="text-sm font-bold text-[#8a6a4f] mb-4">メリット</p>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                足裏3点アーチを同時にサポートし、美姿勢を促進
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                履くだけの手軽さで、特別な運動は不要
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                M（22.5〜23.5cm）／L（24.0〜25.0cm）の2サイズから足のサイズで選べる
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                手洗いでお手入れできる（公式通販の記載）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                有名雑誌での掲載実績があり信頼性が高い
              </li>
            </ul>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-xl p-5">
            <p className="text-sm font-bold text-red-500 mb-4">デメリット</p>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                サイズがM・Lの2種類のみ（女性向け）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                外反母趾の方はクロス部分が痛む場合がある
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                足に履いて使うため、靴の中が窮屈に感じる場合がある（公式通販は中敷きを外す方法を案内）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                男性は使用できない（サイズ非対応）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                即効性はなく、継続使用が必要
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 6: Pricing */}
      <section id="pricing" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
            料金・最安値・販売店情報
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            当サイトで確認した範囲では、販売元が楽天市場に出している公式店（FLORe公式ショップ）が最も安くなっています。
            以下は楽天公式店の表示価格です。販売元の公式通販（runway-official.jp）は1足9,878円・2足19,756円・3足29,634円・4足39,512円で、セットにしても1足あたりの価格は変わりません（税込・2026年12月20日確認）。
          </p>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-900">購入プラン</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-900">価格（税込）</th>
                  <th className="text-right px-4 py-3 font-semibold text-gray-900">1足あたり</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-4 py-3 text-gray-600">1足（単品）</td>
                  <td className="px-4 py-3 text-right text-gray-900 font-medium">6,980円</td>
                  <td className="px-4 py-3 text-right text-gray-500">6,980円</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-600">2足セット</td>
                  <td className="px-4 py-3 text-right text-gray-900 font-medium">11,980円</td>
                  <td className="px-4 py-3 text-right text-[#8a6a4f] font-bold">5,990円</td>
                </tr>
                <tr className="bg-[#faf7f3]">
                  <td className="px-4 py-3 text-gray-600 font-medium">
                    3足セット
                    <span className="ml-2 text-xs text-white bg-[#8a6a4f] px-2 py-0.5 rounded-full">
                      最安値
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-900 font-medium">17,960円</td>
                  <td className="px-4 py-3 text-right text-[#8a6a4f] font-bold">約5,987円</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed mb-6">
            出典: FLORe公式ショップ楽天市場店の表示価格（1足6,980円は2026年12月20日、2足・3足セットは2026年11月10日に確認）。価格は変更される場合があるため、購入前に最新の表示をご確認ください。
          </p>

          <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-5">
            <p className="text-sm font-bold text-gray-900 mb-2">販売店について</p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                FLORe公式ショップ楽天市場店：1足6,980円〜（税込・2026年12月20日確認）。販売元の公式通販：1足9,878円（税込・同日確認）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400 mt-0.5 shrink-0">-</span>
                そのほかの出品者：出品状況・価格は時期により変わります。購入前に販売元をご確認ください
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400 mt-0.5 shrink-0">-</span>
                実店舗：一般的なドラッグストアや靴店での取り扱いは確認されていません
              </li>
            </ul>
          </div>

          <div id="return-policy" className="bg-white border border-gray-200 rounded-lg p-4 md:p-5 mt-6">
            <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">買う前に確認したい返品・キャンセルの条件（公式の記載）</h3>
            <ul className="space-y-1.5 text-sm text-gray-600 mb-3">
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                お客様都合：販売元の株式会社FLORe（FLOReSHOP）は、購入後の商品について「いかなる場合も『返品・返金・キャンセル』をお受けすることはできません」と記載しています。イメージと違う等の理由による返品・交換も受け付けていません
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                不良品・注文と違う商品：商品到着後3日以内に電話またはメールで連絡したうえで返送すると、新品と交換すると記載しています
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                受け取りの辞退：お客様都合のキャンセル・受取拒否は受け付けておらず、辞退した場合も注文金額の100%を請求すると記載しています
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400 mt-0.5 shrink-0">-</span>
                サイズ交換：3足セット以上を購入し、未開封のまま、商品到着後3日以内に電話で連絡した場合に限り対象。返送料は購入者負担です
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400 mt-0.5 shrink-0">-</span>
                全額返金保証：公式通販にある90日間の保証は「キュリエットシリーズ」が対象で、ランウェイキュアソールは含まれていません
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400 mt-0.5 shrink-0">-</span>
                定期購入：同じ表記に、ランウェイキュアソールの定期購入や解約方法の記載は確認できませんでした
              </li>
            </ul>
            <p className="text-xs text-gray-500 leading-relaxed">
              出典：<a href="https://runway-official.jp/shop/law_info" className="underline" target="_blank" rel="noopener noreferrer">ランウェイ公式通販 特定商取引法に基づく表記</a>（2026年12月19日確認）。楽天市場店・Amazonなど購入先によって条件が異なる場合があるため、注文前にその店舗の返品条件をご確認ください。お客様都合の返品は受け付けていないため、<a href="#sizing" className="underline">サイズ選びのポイント</a>を先にご確認ください。
            </p>
          </div>
        </div>
      </section>

      {/* Section 8: Sizing */}
      <section id="sizing" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          サイズ選びのポイント
        </h2>

        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-900">サイズ</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-900">対応cm</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-900">こんな方に</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Mサイズ</td>
                <td className="px-4 py-3 text-gray-600">22.5〜23.5cm</td>
                <td className="px-4 py-3 text-gray-600">小さめ〜標準の足の方</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Lサイズ</td>
                <td className="px-4 py-3 text-gray-600">24.0〜25.0cm</td>
                <td className="px-4 py-3 text-gray-600">標準〜大きめの足の方</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
          <p>
            <strong>選び方：</strong>公式通販では「普段お履きの靴下のサイズを目安にお選びください」と案内されています。
            足に履いて使う製品のため、靴のサイズではなく足の大きさで選びます。
          </p>
          <p>
            <strong>靴の中が窮屈なとき：</strong>公式通販は「窮屈に感じる場合は、靴の中敷きを外してご使用ください」と案内しています（2026年12月20日確認）。
          </p>
          <p>
            <strong>セット購入で両サイズ試す方法：</strong>3足以上のセット購入であれば、
            MとLを混ぜて注文できる場合があります。初めての方はサイズ違いで試すのも一つの方法です。
          </p>
        </div>
      </section>

      {/* 公式スペック */}
      <section id="specs" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          ランウェイキュアソールの公式スペック（出典を併記）
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          公式販売ページ・公式EC店舗で確認できたスペックのみを掲載しています（2026年6月12日確認）。確認した日と出典は表の下にまとめています。
        </p>
        {/* official-figure：公式サイトの画面 */}
        <figure className="mb-8">
          <Image
            src="/images/official-runway.jpg"
            alt="ランウェイキュアソールの公式サイトの画面"
            width={900}
            height={570}
            sizes="(max-width: 768px) 100vw, 720px"
            className="w-full h-auto border border-[#e8ded6]"
          />
          <figcaption className="mt-2 text-xs text-[#8a7b7e] leading-relaxed">
            ランウェイキュアソールの公式サイトの画面（2026年10月21日に取得）。出典：
            <a href="https://flore-inc.co.jp/brand/runwaycuresole/" target="_blank" rel="noopener noreferrer nofollow" className="underline">FLORe 公式サイト</a>
          </figcaption>
        </figure>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-4">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-gray-100 text-gray-600">
              <tr><td className="px-4 py-3 font-medium text-gray-900 w-40">販売元</td><td className="px-4 py-3">株式会社FLORe（FLOReショップ／FLORe公式ショップ 楽天市場店）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">タイプ</td><td className="px-4 py-3">足に直接履いて使うタイプ（履き口から足を入れ、つま先の穴に指を通し、甲をクロスベルトで留める）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">サイズ展開</td><td className="px-4 py-3">M（22.5〜23.5cm）/ L（24.0〜25.0cm）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">素材</td><td className="px-4 py-3">ポリエステル75％、ポリウレタン（スパンデックス）25％</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">構造</td><td className="px-4 py-3">3点アーチサポート設計（特許表記なし）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">カラー</td><td className="px-4 py-3">ブラック</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">お手入れ</td><td className="px-4 py-3">手洗い可・洗濯後は自然乾燥（漂白剤・柔軟剤・乾燥機は避ける）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">生産国</td><td className="px-4 py-3">中国</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">保証</td><td className="px-4 py-3">サイズ交換保証：3足セット以上・未開封・到着後3日以内の電話連絡が条件（公式通販・2026年12月19日確認）。全額返金保証は対象外</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed">
          出典: タイプ・サイズ・素材・お手入れ・保証は<a href="https://runway-official.jp/shop/products/rcs1_m_shop" target="_blank" rel="noopener noreferrer nofollow" className="underline">ランウェイ公式通販の商品ページ</a>（2026年12月20日確認）。カラー・生産国は楽天公式店・Amazon公式出品の商品ページ表記（2026年6月12日参照）。仕様・価格・保証条件は変更される場合があるため、購入前に必ず公式サイトの最新情報をご確認ください。
        </p>
      </section>

      {/* Section 9: Bunion */}
      <section id="bunion" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          外反母趾でも使える？注意点と判断基準
        </h2>

        <div className="space-y-3 text-sm text-gray-600 leading-relaxed mb-6">
          <p>
            口コミでも多く見られる疑問が「外反母趾でも使えるか」です。
            ランウェイキュアソールには親指と人差し指の間に通すクロス部分があり、
            この構造が外反母趾の出っ張り部分に当たって食い込みを感じる場合があります。
          </p>
          <p>
            使用自体は可能ですが、症状の程度によって向き不向きが分かれます。以下を目安にしてください。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-sm font-bold text-[#8a6a4f] mb-4">使える可能性が高いケース</p>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                変形が軽度で、普段の歩行に痛みがない
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                短時間の使用から様子を見られる
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                ゆとりのあるスニーカーで使用する
              </li>
            </ul>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <p className="text-sm font-bold text-red-500 mb-4">慎重に判断したいケース</p>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                親指の付け根に常に痛み・腫れがある
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                変形が進んでいて靴選びにも苦労している
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                過去にインソールで痛みが悪化した経験がある
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded-r-lg text-sm text-gray-700 mb-6">
          <p>
            <strong>ご注意：</strong>インソールはあくまで足元のサポートを目的としたもので、外反母趾の治療を目的とした医療機器ではありません。
            強い痛みや変形の進行がある場合は、自己判断せず整形外科の受診をおすすめします。
          </p>
        </div>

        <Link href="/articles/bunion-insole/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
          <p className="text-sm font-semibold text-gray-900">外反母趾向けインソールの選び方</p>
          <p className="text-xs text-gray-500 mt-1">外反母趾の方がインソールを選ぶときのポイントを詳しく解説</p>
        </Link>
      </section>

      {/* Section 10: Who It's For */}
      <section id="for-whom" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
            向いている人・向いていない人
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <p className="text-sm font-bold text-[#8a6a4f] mb-4">向いている人</p>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                  姿勢の悪さが気になっている女性
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                  立ち仕事や歩行が多く、足の疲れを感じている方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                  激しい運動なしで日常生活の中でケアしたい方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                  産後の骨盤ケアを日常的に行いたい方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                  足のサイズが22.5〜25.0cmの女性
                </li>
              </ul>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5">
              <p className="text-sm font-bold text-red-500 mb-4">向いていない人</p>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                  外反母趾の症状が重い方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                  足のサイズが22.5cm未満または25.0cmを超える方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                  男性（サイズ非対応）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                  即効性のあるダイエット効果を求めている方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                  足に何かを履いた状態では窮屈になる、余裕の少ない靴を主に履く方
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: FAQ */}
      <section id="faq" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          よくある質問（FAQ）
        </h2>
        <div className="space-y-4">
          {faqStructuredData.mainEntity.map((faq) => (
            <details
              key={faq.name}
              className="group border border-gray-200 rounded-lg"
            >
              <summary className="flex items-center justify-between cursor-pointer px-5 py-4 text-sm font-semibold text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
                <span>{faq.name}</span>
                <svg
                  className="w-5 h-5 text-gray-400 shrink-0 ml-4 group-open:rotate-180 transition-transform"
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
              </summary>
              <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">
                {faq.acceptedAnswer.text}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Section 10: Summary */}
      <section id="summary" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
            まとめ
          </h2>
          <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
            <p>
              ランウェイキュアソールは、足に直接履いて使うタイプの3点アーチサポートです。
              楽天公式店の実レビュー（総合3.98・871件、2026年12月13日参照）では、
              「背筋が伸びる感じがする」といった姿勢面の変化を挙げる声が見られます。
            </p>
            <p>
              一方で、サイズ展開がM・Lの2サイズのみである点、外反母趾の方には注意が必要な点など、
              購入前に確認しておくべきポイントもあります。
            </p>
            <p>
              美姿勢を意識したい女性、足の疲れを軽減したい方、日常生活の中で手軽に体のケアをしたい方には、
              試す価値のある選択肢といえるでしょう。購入先によって価格が違うため、公式通販と楽天公式店の表示を見比べてから選んでください。
            </p>
          </div>

          <div className="mt-8 bg-white border border-[#e8ded6] rounded-xl p-5 md:p-6 text-center">
            <p className="text-sm font-bold text-gray-900 mb-2">
              ランウェイキュアソールのまとめ
            </p>
            <p className="text-xs text-gray-600 mb-4 leading-relaxed">
              楽天公式店の商品レビューは{REVIEW_SOURCE.rating}／5.0（{REVIEW_SOURCE.count}件・{REVIEW_SOURCE.refDate}）。
              サイズ展開はM・Lの2サイズで、公式サイトに外反母趾の方への注意書きがあります。当サイトは商品を使用しておらず、点数での評価は行っていません。
            </p>
            <Link href="/ranking/" className="btn-cta text-sm md:text-base">
              他のインソールと比較する
            </Link>
          </div>

          <div className="text-center my-8">
            <OfficialCTA product="runway" />
          </div>
        </div>
      </section>

      {/* 効果表記の注記 */}
      <div className="max-w-4xl mx-auto px-4">
        <KeihyoNote />
      </div>

      {/* 関連ページ */}
      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-lg font-bold text-gray-900 mb-4">関連ページ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link href="/articles/runway-not-working/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランウェイキュアソールは痩せない？効果の真相</p>
              <p className="text-xs text-gray-500 mt-1">痩せない原因を分析し、正しい期待値を解説</p>
            </Link>
            <Link href="/articles/runway-coupon/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランウェイキュアソールのクーポン・キャンペーン情報</p>
              <p className="text-xs text-gray-500 mt-1">2026年最新のお得な購入方法を解説</p>
            </Link>
            <Link href="/articles/runway-size-guide/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランウェイキュアソールのサイズ選びガイド</p>
              <p className="text-xs text-gray-500 mt-1">外反母趾でも使える？サイズ別フィッティング解説</p>
            </Link>
            <Link href="/articles/runway-mens-review/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランウェイ メンズ向けレビュー</p>
              <p className="text-xs text-gray-500 mt-1">対応サイズから男性が使えるかを検証</p>
            </Link>
            <Link href="/ranking/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ダイエットインソールおすすめ3選を比較</p>
              <p className="text-xs text-gray-500 mt-1">ピットソール・ランウェイキュアソール・スリムアップインソールを比較</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
