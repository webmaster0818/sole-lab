import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "../components/Breadcrumb";
import OfficialCTA from "../components/OfficialCTA";
import KeihyoNote from "../components/KeihyoNote";
import VerificationNote from "../components/VerificationNote";

export const metadata: Metadata = {
  title:
    "ピットソールの口コミ・評判を検証｜悪い口コミと効果の実態【2026年10月】",
  description:
    "ピットソール(Pitsole)の口コミ・評判を調査。知恵袋などQ&Aサイトで多い「痩せない？怪しい？」という疑問の真相、効果の仕組み、最安値情報、偽物の見分け方まで。楽天公式店3.98（451件）・4.11（679件）、ダイエットカフェ2.6/5の公開データをもとにレビュー。",
  openGraph: { images: ["/og-default.png"],
    title: "ピットソールの口コミ・評判を検証｜悪い口コミと効果の実態【2026年10月】｜ソールラボ",
    description: "ピットソール(Pitsole)の口コミ・評判を調査。悪い口コミ「痩せない」の真相から最安値情報まで。",
    url: "https://sole-laboratory.com/pitsole/",
    type: "article",
  },
  alternates: {
    canonical: "https://sole-laboratory.com/pitsole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "ピットソールの口コミ・評判を検証｜悪い口コミと効果の実態【2026年10月】",
  description:
    "ピットソール(Pitsole)の口コミ・評判を調査。悪い口コミ・良い口コミの両面から効果を検証し、最安値情報や偽物の見分け方まで解説。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-01",
  dateModified: "2026-12-23",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "ピットソールは本当に痩せますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ピットソール単体で劇的に体重が落ちることは期待できません。足裏アーチを補整し正しい姿勢での歩行を促すことで、普段使われにくい筋肉を活性化させる設計です。食事管理や適度な運動と併用し、2〜3ヶ月以上継続することで変化を実感する方が多く見られます。",
      },
    },
    {
      "@type": "Question",
      name: "ピットソールの偽物を見分ける方法は？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "メーカー（株式会社バッカス）の公式通販「BACCHUS ONLINE SHOP」か、楽天市場の公式店「BACCHUS ONLINE SHOP」で購入するのが確実です。公式通販のよくある質問には「転売または譲渡された商品の品質や安全性、賞味期限などは保証しておりません。」とあり、フリマアプリなどで買った転売品は品質の保証を受けられません。見た目で正規品を見分ける方法は、公式には案内されていません（2026年10月26日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "ピットソールの類似品と偽物はどう違いますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "偽物は正規品を装った商品、類似品は別ブランドの形が似たインソール（100均・ワークマン・TENTIALなど）です。類似品は違法ではありませんが、ピットソールとは別の商品で、公式通販のサポートも受けられません。比べる場合は、各製品の公式サイトで何を根拠にしているかを確認してから選んでください。",
      },
    },
    {
      "@type": "Question",
      name: "ピットソールのサイズが合わない場合は交換できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式ショップ（BACCHUS ONLINE SHOP）のよくあるご質問では、お客様都合のキャンセル・返品・交換は受け付けていないと案内されています（2026年12月19日確認）。不良・破損や注文と異なる商品が届いた場合は、商品お受け取り後7日以内の連絡で交換となります。サイズ違いを理由にした交換の案内はないため、足の実寸を測ってから注文してください。",
      },
    },
    {
      "@type": "Question",
      name: "ピットソールはどんな靴に使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "スニーカー、ウォーキングシューズ、ビジネスシューズなど、インソールが取り外せるタイプの靴であれば使用可能です。パンプスやヒールは靴内の余裕が少ないため、窮屈に感じる場合があります。",
      },
    },
    {
      "@type": "Question",
      name: "男性でも使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい。XS〜Lサイズ（21.0〜27.5cm）の4サイズ展開があり、男女兼用です。Lサイズ（26.5〜27.5cm）が標準的な男性サイズに対応します。27.5cmを超えるサイズはありません。",
      },
    },
    {
      "@type": "Question",
      name: "洗えますか？お手入れ方法は？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式ショップの案内は2つあり、内容が異なります。商品ページは「水洗いは推奨しておりません」、よくあるご質問は「汚れた場合は、中性洗剤を用いて手早く手洗いをして、十分にすすいでから陰干ししてください。洗濯機等での洗濯は厳禁です。」です（どちらも2026年12月23日確認）。迷う場合は、固く絞った布で拭く方法を選んでください。乾燥機・直射日光での乾燥は変形の原因になると案内されています。",
      },
    },
    {
      "@type": "Question",
      name: "ピットソールの世界特許とは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "BMZ社の足裏の立方骨（キュボイド）を支える構造に関する特許です。特許番号（特許第4733957号ほか）は株式会社セレスの公式ニュースリリース（2022年4月）で確認できます。特許は構造について認められたもので、効果を保証するものではありません。",
      },
    },
    {
      "@type": "Question",
      name: "知恵袋で「痩せない」「怪しい」という声を見ますが本当ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "知恵袋などのQ&Aサイトでは「履くだけで痩せるのか」という質問が多く見られます。実際、ピットソール単体で体重が落ちる商品ではなく、足裏アーチを補整して正しい姿勢・歩行を促すサポートアイテムです。「履くだけで痩せる」と期待して購入すると「痩せない」という感想になりやすく、ダイエットカフェでの評価が2.6/5にとどまるのもこの期待値のズレが一因です。食事管理や歩行量とあわせて活用するのが現実的な使い方です。",
      },
    },
  ],
};

// 口コミは出典を確認できた実在レビューサイト・公式EC店舗の「傾向」のみを掲載しています（個別レビューの転載・創作はしません）。
const REVIEW_SOURCES = {
  dietcafe: {
    name: "ダイエットカフェ「ピットソール（Pitsole）の効果と52件の口コミ」",
    url: "https://www.diet-cafe.jp/2022/06/pitsole.html",
    refDate: "2026年10月14日参照",
  },
  rakuten2set: {
    name: "BACCHUS ONLINE SHOP（楽天市場）2足SET 商品レビュー",
    url: "https://review.rakuten.co.jp/item/1/409507_10000004/1.1/",
    refDate: "2026年10月14日参照",
  },
  rakuten3set: {
    name: "BACCHUS ONLINE SHOP（楽天市場）3足+1足セット 商品レビュー",
    url: "https://review.rakuten.co.jp/item/1/409507_10000010/1.1/",
    refDate: "2026年10月14日参照",
  },
  cosme: {
    name: "@cosme（アットコスメ）BACCHUS / Pitsole の商品ページ",
    url: "https://www.cosme.net/products/10231734/",
    refDate: "2026年12月4日参照",
  },
  lips: {
    name: "LIPS ピットソールの商品ページ",
    url: "https://lipscosme.com/products/540102",
    refDate: "2026年12月15日参照",
  },
};

const badReviewTrends = [
  {
    title: "「痩せなかった」という報告が最多",
    text: "ダイエットカフェ（52件・2026年10月14日参照）では、体重の増減に言及した口コミのうち「痩せた」12件に対し「痩せなかった」が26件と、痩せなかった報告が上回っています。「履くだけで痩せる」という期待で購入すると不満につながりやすい商品です。",
    source: REVIEW_SOURCES.dietcafe,
  },
  {
    title: "価格に対して効果が見合わないという不満",
    text: "同サイトの低評価口コミでは「高い割に効果がなかった」という趣旨の意見が目立ちます。単品6,578円という価格に対する期待値の高さが、評価を下げる一因になっています。",
    source: REVIEW_SOURCES.dietcafe,
  },
  {
    title: "返品・勧誘に関するトラブル報告も存在",
    text: "同サイトには、返品対応や電話勧誘に関する「トラブル」タグの付いた口コミも確認できます。購入前に公式サイトの返品・交換条件を確認しておくことをおすすめします。",
    source: REVIEW_SOURCES.dietcafe,
  },
];

const goodReviewTrends = [
  {
    title: "姿勢・歩きやすさの変化を挙げる声",
    text: "ダイエットカフェの口コミでも「姿勢が良くなった」「歩きやすくなった」というポジティブな意見が見られます。体重よりも姿勢・歩行の変化を評価する声が中心です。",
    source: REVIEW_SOURCES.dietcafe,
  },
  {
    title: "楽天公式店のレビューは比較的高評価",
    text: "楽天市場の公式店（BACCHUS ONLINE SHOP）では、2足SETが総合3.98（451件）、3足+1足セットが総合4.11（679件）と、ダイエットカフェより高めの評価です（いずれも2026年10月14日参照）。姿勢面の変化や立ち仕事での使用感に触れるレビューが見られます。",
    source: REVIEW_SOURCES.rakuten3set,
  },
  {
    title: "@cosmeのクチコミ評価は7点満点中5.4（118件）",
    text: "化粧品・美容のクチコミサイト@cosmeでは、ピットソールのクチコミ評価が7点満点中5.4、クチコミ件数が118件と表示されています（2026年12月4日参照）。楽天・ダイエットカフェとは満点の基準が違うため、数字を横に並べて比べることはできません。",
    source: REVIEW_SOURCES.cosme,
  },
  {
    title: "LIPSの評価点数は3.96（87件）",
    text: "美容のクチコミアプリLIPSでは、ピットソールの評価点数が3.96、クチコミ件数が87件と表示されています（2026年12月15日参照）。LIPSは「レーティング信頼性への取り組み」として、提供品のクチコミや投稿者ごとの付け方の偏りを補正した点数を出しているため、単純な平均ではありません。楽天・@cosmeの数字とは算出方法が違うため、横に並べて比べることはできません。",
    source: REVIEW_SOURCES.lips,
  },
];

const sizes = [
  { label: "XS", range: "21〜22.5cm", note: "小さめの女性向け" },
  { label: "S", range: "23〜24.5cm", note: "標準的な女性サイズ" },
  { label: "M", range: "25〜26cm", note: "大きめ女性・小さめ男性" },
  { label: "L", range: "26.5〜27.5cm", note: "標準的な男性サイズ" },
];

const faqs = [
  {
    question: "ピットソールは本当に痩せますか？",
    answer:
      "ピットソール単体で劇的に体重が落ちることは期待できません。足裏アーチを補整し正しい姿勢での歩行を促すことで、普段使われにくい筋肉を活性化させる設計です。食事管理や適度な運動と併用し、2〜3ヶ月以上継続することで変化を実感する方が多く見られます。",
  },
  {
    question: "ピットソールの偽物を見分ける方法は？",
    answer:
      "メーカー（株式会社バッカス）の公式通販「BACCHUS ONLINE SHOP」か、楽天市場の公式店「BACCHUS ONLINE SHOP」で購入するのが確実です。公式通販のよくある質問には「転売または譲渡された商品の品質や安全性、賞味期限などは保証しておりません。」とあり、フリマアプリなどで買った転売品は品質の保証を受けられません。見た目で正規品を見分ける方法は、公式には案内されていません（2026年10月26日確認）。",
  },
  {
    question: "ピットソールの類似品と偽物はどう違いますか？",
    answer:
      "偽物は正規品を装った商品、類似品は別ブランドの形が似たインソール（100均・ワークマン・TENTIALなど）です。類似品は違法ではありませんが、ピットソールとは別の商品で、公式通販のサポートも受けられません。比べる場合は、各製品の公式サイトで何を根拠にしているかを確認してから選んでください。",
  },
  {
    question: "サイズが合わない場合は交換できますか？",
    answer:
      "公式ショップ（BACCHUS ONLINE SHOP）のよくあるご質問では、お客様都合のキャンセル・返品・交換は受け付けていないと案内されています（2026年12月19日確認）。不良・破損や注文と異なる商品が届いた場合は、商品お受け取り後7日以内の連絡で交換となります。サイズ違いを理由にした交換の案内はないため、足の実寸を測ってから注文してください。",
  },
  {
    question: "どんな靴に使えますか？",
    answer:
      "スニーカー、ウォーキングシューズ、ビジネスシューズなど、インソールが取り外せるタイプの靴であれば使用可能です。パンプスやヒールは靴内の余裕が少ないため、窮屈に感じる場合があります。",
  },
  {
    question: "男性でも使えますか？",
    answer:
      "はい。XS〜Lサイズ（21.0〜27.5cm）の4サイズ展開があり、男女兼用です。Lサイズ（26.5〜27.5cm）が標準的な男性サイズに対応します。27.5cmを超えるサイズはありません。",
  },
  {
    question: "洗えますか？お手入れ方法は？",
    answer:
      "公式ショップの案内は2つあり、内容が異なります。商品ページは「水洗いは推奨しておりません」、よくあるご質問は「汚れた場合は、中性洗剤を用いて手早く手洗いをして、十分にすすいでから陰干ししてください。洗濯機等での洗濯は厳禁です。」です（どちらも2026年12月23日確認）。迷う場合は、固く絞った布で拭く方法を選んでください。乾燥機・直射日光での乾燥は変形の原因になると案内されています。",
  },
  {
    question: "知恵袋で「痩せない」「怪しい」という声を見ますが本当ですか？",
    answer:
      "知恵袋などのQ&Aサイトでは「履くだけで痩せるのか」という質問が多く見られます。実際、ピットソール単体で体重が落ちる商品ではなく、足裏アーチを補整して正しい姿勢・歩行を促すサポートアイテムです。「履くだけで痩せる」と期待して購入すると「痩せない」という感想になりやすく、ダイエットカフェでの評価が2.6/5にとどまるのもこの期待値のズレが一因です。食事管理や歩行量とあわせて活用するのが現実的な使い方です。",
  },
];

export default function PitsolePage() {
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
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "トップ", "item": "https://sole-laboratory.com/" },
              { "@type": "ListItem", "position": 2, "name": "ピットソールの口コミ・効果を検証", "item": "https://sole-laboratory.com/pitsole/" }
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
            "name": "ピットソール (Pitsole)",
            "description": "世界特許取得技術採用のダイエットサポートインソール。足裏アーチサポートで姿勢改善・歩行効率向上。",
            "brand": { "@type": "Brand", "name": "BACCHUS" },
            "offers": {
              "@type": "Offer",
              "price": "6578",
              "priceCurrency": "JPY",
              "availability": "https://schema.org/InStock"
            }
          }),
        }}
      />
      <Breadcrumb items={[{ label: "ピットソール 口コミ・効果" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#8a6a4f] font-medium mb-2">
            レビュー記事
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ピットソールの口コミ・効果を検証
            <br />
            <span className="text-[#8a6a4f]">累計200万足（2025年4月時点）</span>の実力とは？
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            世界特許取得のインソール「Pitsole（ピットソール）」の口コミ・評判を調査。
            「痩せない」という悪い口コミの真相から、効果の仕組み、最安値情報、偽物の見分け方まで、公式情報と実在の口コミ集計をもとにレビューします。
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-[#f3ece4] text-[#8a6a4f] px-3 py-1 rounded-full font-medium">
              世界特許技術
            </span>
            <span className="bg-[#f3ece4] text-[#8a6a4f] px-3 py-1 rounded-full font-medium">
              累計200万足突破（2025年4月時点）
            </span>
            <span className="bg-[#f3ece4] text-[#8a6a4f] px-3 py-1 rounded-full font-medium">
              楽天ランキング1位
            </span>
            <span className="bg-[#f3ece4] text-[#8a6a4f] px-3 py-1 rounded-full font-medium">
              楽天レビュー3.98（451件）・4.11（679件）
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              ダイエットカフェ 2.6/5
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>
      <div className="max-w-3xl mx-auto px-4 mt-4">
        <p className="text-xs text-gray-600 leading-relaxed bg-[#faf7f3] border border-[#e8ded6] rounded-lg p-3">
          <strong>「累計200万足」の出典：</strong>株式会社セレスのプレスリリース「『Pitsole（ピットソール）』が累計販売個数200万足突破！」（2025年4月18日・
          <a href="https://prtimes.jp/main/html/rd/p/000000218.000021504.html" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">PR TIMES</a>
          ／2026年11月7日に当サイトで確認）。同リリースには、セレスの子会社である株式会社バッカスが販売する製品として記載されています。数値は2025年4月時点のもので、以降の累計は公表されていません。
        </p>
      </div>



      {/* AI Overviews 結論ボックス */}
      <div className="max-w-4xl mx-auto px-4 mt-4">
        <div className="bg-[#faf7f3] border-l-4 border-[#8a6a4f] p-4 rounded-r-lg text-sm text-gray-700">
          <p className="font-bold text-gray-900 mb-1">この記事の結論</p>
          <p>ピットソールは「履くだけで劇的に痩せる」商品ではありませんが、足裏アーチサポートによる姿勢改善・歩行効率の向上を通じて、ダイエットをサポートするインソールです。</p>
        </div>
        <div className="text-center my-8">
          <OfficialCTA product="pitsole" />
        </div>
      </div>

      {/* 総合評価 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ピットソールの総合評価
          </h2>
          <div className="card">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-3">
                  基本情報
                </h3>
                <table className="w-full text-sm">
                  <tbody>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 text-gray-500 w-28">正式名称</td>
                      <td className="py-2 text-gray-900 font-medium">
                        Pitsole（ピットソール）
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 text-gray-500">販売元</td>
                      <td className="py-2 text-gray-900">
                        BACCHUS（バッカス）
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 text-gray-500">技術提供</td>
                      <td className="py-2 text-gray-900">
                        BMZ社（世界特許取得）
                      </td>
                    </tr>
                    <tr className="border-b border-gray-100">
                      <td className="py-2 text-gray-500">累計販売</td>
                      <td className="py-2 text-gray-900 font-medium">
                        200万足突破
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2 text-gray-500">価格</td>
                      <td className="py-2 text-gray-900">
                        6,578円（税込）〜
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900 mb-3">
                  当サイトの評価
                </h3>
                <div className="space-y-3">
                  {[
                    { label: "効果の実感度", score: 3.0 },
                    { label: "コストパフォーマンス", score: 2.5 },
                    { label: "使いやすさ", score: 4.0 },
                    { label: "技術力・信頼性", score: 4.5 },
                    { label: "口コミ評価", score: 2.6 },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <span className="text-sm text-gray-600 w-32 shrink-0">
                        {item.label}
                      </span>
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#8a6a4f] rounded-full"
                          style={{ width: `${(item.score / 5) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-gray-900 w-8 text-right">
                        {item.score.toFixed(1)}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  ※ 口コミ評価はダイエットカフェの評価（52件）を参考にしています
                </p>
              </div>
            </div>
            <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <span className="font-bold text-amber-700">
                  総評：
                </span>
                特許技術による足裏アーチサポートの品質は高く、姿勢改善や歩行サポートの効果は期待できます。
                ただし「履くだけで痩せる」という過度な期待は禁物。
                ダイエット効果を実感するには、食事管理や運動との併用が前提です。
                口コミ評価が2.6/5と低めなのは、「痩せない」という期待とのギャップが原因と考えられます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 悪い口コミ */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
            ピットソールの悪い口コミ・評判
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            まずはネガティブな傾向からご確認ください（出典を確認できた実在レビューサイトの傾向のみを掲載し、個別レビューの転載・創作はしていません）
          </p>
          <div className="space-y-4">
            {badReviewTrends.map((review) => (
              <div
                key={review.title}
                className="bg-white border border-gray-200 rounded-lg p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-8 h-8 bg-red-100 text-red-500 rounded-full flex items-center justify-center text-sm font-bold">
                    !
                  </span>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900 mb-1">
                      {review.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-2">
                      {review.text}
                    </p>
                    <p className="text-xs text-gray-400">
                      出典: <a href={review.source.url} target="_blank" rel="nofollow noopener" className="underline">{review.source.name}</a>（{review.source.refDate}）
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-white border border-gray-200 rounded-lg">
            <h3 className="text-sm font-bold text-gray-900 mb-2">
              悪い口コミの傾向まとめ
            </h3>
            <ul className="space-y-1 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9679;</span>
                「痩せない」という声が最も多い。インソール単体でのダイエット効果には限界がある
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9679;</span>
                使い始めに足が痛くなるケースがある（慣らし期間が必要）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5 shrink-0">&#9679;</span>
                単品6,578円という価格に対して、効果が見合わないと感じる人も
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 良い口コミ */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
            ピットソールの良い口コミ・評判
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            ポジティブな傾向も確認できます（出典を確認できた実在レビューサイト・公式EC店舗の傾向のみを掲載しています）
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {goodReviewTrends.map((review) => (
              <div
                key={review.title}
                className="bg-white border border-gray-200 rounded-lg p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="shrink-0 w-8 h-8 bg-[#f3ece4] text-[#8a6a4f] rounded-full flex items-center justify-center text-sm font-bold">
                    &#10003;
                  </span>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-900 mb-1">
                      {review.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mb-2">
                      {review.text}
                    </p>
                    <p className="text-xs text-gray-400">
                      出典: <a href={review.source.url} target="_blank" rel="nofollow noopener" className="underline">{review.source.name}</a>（{review.source.refDate}）
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 p-4 bg-white border border-gray-200 rounded-lg">
            <h3 className="text-sm font-bold text-gray-900 mb-2">
              良い口コミの傾向まとめ
            </h3>
            <ul className="space-y-1 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                  &#9679;
                </span>
                「姿勢が良くなった」「歩きやすくなった」という姿勢・歩行面の声が中心（ダイエットカフェ）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                  &#9679;
                </span>
                楽天公式店のレビュー評価は総合3.98〜4.11と比較的高め（2026年10月14日参照）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                  &#9679;
                </span>
                @cosmeのクチコミ評価は7点満点中5.4（118件・2026年12月4日参照）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                  &#9679;
                </span>
                LIPSの評価点数は3.96（87件・偏りを補正した点数・2026年12月15日参照）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                  &#9679;
                </span>
                体重の減少そのものよりも、日常の使いやすさ・姿勢サポートとして評価されている
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 特徴と効果の仕組み */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ピットソールの特徴
          </h2>
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-base font-bold text-gray-900 mb-2">
                1. 世界特許取得の足裏アーチサポート
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                BMZ社の足裏の立方骨（キュボイド）を支える構造に関する特許を採用しています（特許番号は株式会社セレスの公式ニュースリリース 2022年4月で確認できます）。
                特許は構造について認められたもので、効果を保証するものではありません。
              </p>
            </div>
            <div className="card">
              <h3 className="text-base font-bold text-gray-900 mb-2">
                2. 姿勢のサポート
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                販売元は姿勢をサポートするインソールとして案内しています。
                骨盤の傾きや姿勢がどの程度変わるかを示すデータは、公式サイトには掲載されていません（当サイトは商品を使用していません）。
              </p>
            </div>
            <div className="card">
              <h3 className="text-base font-bold text-gray-900 mb-2">
                3. 中敷きとしての使い方
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                靴の中敷きとして使うインソールです。
                衝撃吸収の性能や疲労軽減を示す数値は、公式サイトには掲載されていません。
              </p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-amber-700">注意点：</span>
              ピットソールは姿勢のサポートを目的としたインソールです。
              脂肪を燃焼させる薬理作用があるわけではないため、「履くだけですぐ痩せる」ことはありません。
            </p>
          </div>
        </div>
      </section>

      {/* メリット・デメリット */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ピットソールのメリット・デメリット
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-base font-bold text-[#8a6a4f] mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-[#f3ece4] rounded-full flex items-center justify-center text-xs">
                  &#9675;
                </span>
                メリット
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  世界特許取得の技術で信頼性が高い
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  靴に入れるだけで手軽に始められる
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  サイズ展開が広く男女兼用（21.0〜27.5cm・4サイズ）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  姿勢改善・腰痛軽減の副次的効果
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  まとめ買いセットで1足あたりの単価が下がる（6足セットで単品比約39%お得）
                </li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-base font-bold text-red-500 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 bg-red-50 rounded-full flex items-center justify-center text-xs">
                  &#9651;
                </span>
                デメリット
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  単品価格が高い（6,578円）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  即効性はなく、最低2〜3ヶ月の継続が必要
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  使い始めに足が痛くなることがある
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  インソール単体でのダイエット効果は限定的
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  市販されておらず通販でしか購入できない
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 料金・最安値情報 */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ピットソールの料金・最安値情報
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm bg-white border border-gray-200 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-bold text-gray-900">
                    プラン
                  </th>
                  <th className="text-left px-4 py-3 font-bold text-gray-900">
                    価格（税込）
                  </th>
                  <th className="text-left px-4 py-3 font-bold text-gray-900">
                    1足あたり
                  </th>
                  <th className="text-left px-4 py-3 font-bold text-gray-900">
                    備考
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="px-4 py-3 text-gray-900">単品</td>
                  <td className="px-4 py-3 text-gray-900">6,578円</td>
                  <td className="px-4 py-3 text-gray-900">6,578円</td>
                  <td className="px-4 py-3 text-gray-500">お試しに</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="px-4 py-3 text-gray-900 font-medium">
                    2足セット
                  </td>
                  <td className="px-4 py-3 text-gray-900 font-medium">
                    12,364円
                  </td>
                  <td className="px-4 py-3 text-gray-900 font-medium">
                    6,182円
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    洗い替えに
                  </td>
                </tr>
                <tr className="border-b border-gray-100 bg-[#faf7f3]">
                  <td className="px-4 py-3 text-gray-900 font-medium">
                    4足セット
                  </td>
                  <td className="px-4 py-3 text-gray-900 font-medium">
                    18,120円
                  </td>
                  <td className="px-4 py-3 text-[#8a6a4f] font-bold">
                    4,530円
                  </td>
                  <td className="px-4 py-3 text-[#8a6a4f] font-medium">
                    単品比 約31%お得
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-gray-900 font-medium">
                    6足セット
                  </td>
                  <td className="px-4 py-3 text-gray-900 font-medium">
                    24,156円
                  </td>
                  <td className="px-4 py-3 text-[#8a6a4f] font-bold">
                    4,026円
                  </td>
                  <td className="px-4 py-3 text-[#8a6a4f] font-medium">
                    単品比 約39%お得
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 space-y-4">
            <div className="card">
              <h3 className="text-sm font-bold text-gray-900 mb-2">
                購入先別の比較
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="font-bold text-gray-900 w-20 shrink-0">
                    公式サイト
                  </span>
                  単品6,578円（2026年11月12日確認）。2足・4足・6足のセットは、11月12日時点の公式ショップの商品一覧には見当たりませんでした。
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-gray-900 w-20 shrink-0">
                    楽天
                  </span>
                  公式店（BACCHUS ONLINE SHOP 楽天市場店）で2足・4足・6足のセットを表の価格で確認（2026年11月13日）。ポイント還元を考慮するとお得な場合も。
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-gray-900 w-20 shrink-0">
                    Amazon
                  </span>
                  公式出品あり。ただし非正規出品者も存在するため注意。
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-bold text-gray-900 w-20 shrink-0">
                    市販
                  </span>
                  ドラッグストア・靴屋などでの市販はなし。
                </li>
              </ul>
            </div>
            <p className="text-xs text-gray-500">
              ※ 表の価格は2026年11月13日に楽天市場の公式店（BACCHUS ONLINE SHOP 楽天市場店）で確認した税込価格です（商品名に「今だけ＋1足」などの表記があり、内容は変わる場合があります）。最新の価格は各販売サイトでご確認ください。
            </p>
          </div>
        </div>
      </section>

      {/* サイズ選びガイド */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ピットソールのサイズ選びガイド
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm bg-white border border-gray-200 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-bold text-gray-900">
                    サイズ
                  </th>
                  <th className="text-left px-4 py-3 font-bold text-gray-900">
                    対応cm
                  </th>
                  <th className="text-left px-4 py-3 font-bold text-gray-900">
                    目安
                  </th>
                </tr>
              </thead>
              <tbody>
                {sizes.map((size) => (
                  <tr
                    key={size.label}
                    className="border-b border-gray-100 last:border-b-0"
                  >
                    <td className="px-4 py-3 text-gray-900 font-bold">
                      {size.label}
                    </td>
                    <td className="px-4 py-3 text-gray-900">{size.range}</td>
                    <td className="px-4 py-3 text-gray-500">{size.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 space-y-4">
            <div className="card">
              <h3 className="text-sm font-bold text-gray-900 mb-2">
                サイズ選びのポイント
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">1.</span>
                  <span>
                    <span className="font-medium text-gray-900">
                      普段の靴のサイズを基準に選ぶ。
                    </span>
                    足の実寸ではなく、いつも履いている靴のサイズで選ぶことをおすすめします。
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">2.</span>
                  <span>
                    <span className="font-medium text-gray-900">
                      境界サイズは大きめを選ぶ。
                    </span>
                    例：24.5cmの方はSでもMでも対応していますが、靴の中が窮屈になるのを避けたい場合はMがおすすめ。
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">3.</span>
                  <span>
                    <span className="font-medium text-gray-900">
                      靴に合わせてカットも可能。
                    </span>
                    大きめを購入してハサミでカットし、靴に合わせて微調整する方法もあります。
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 偽物・転売品の見分け方 */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            【注意】偽物・転売品の見分け方
          </h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-5 mb-6">
            <p className="text-sm text-red-700 leading-relaxed font-medium">
              ピットソールの人気に伴い、フリマアプリやオークションサイトで偽物・使用済み品が出回っています。
              正規品でない場合は、不良品が届いても公式ショップの交換を受けられません。
            </p>
          </div>
          <div className="space-y-4">
            <div className="card">
              <h3 className="text-sm font-bold text-gray-900 mb-3">
                安全な購入先
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  BACCHUS公式サイト（最も確実）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  楽天市場のBACCHUS ONLINE SHOP（公式店）
                </li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-sm font-bold text-gray-900 mb-3">
                避けるべき購入先
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  メルカリ・ラクマなどのフリマアプリ（使用済み・偽物リスク）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  ヤフオク等のオークションサイト
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  Amazon・楽天の非公式出品者（販売元名を必ず確認）
                </li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-sm font-bold text-gray-900 mb-3">
                購入前の確認ポイント
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  販売元が公式通販または楽天市場の公式店（BACCHUS ONLINE SHOP）である
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  公式は転売品の品質を保証していない（公式通販のよくある質問に記載）
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 類似品との違い */}
      <section id="similar-products" className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
            ピットソールの類似品と選ぶときの注意点
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            「偽物」（正規品の偽造・転売品）とは別に、形状の似た「類似品」（別ブランドのアーチサポートインソール）も多く流通しています
          </p>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-6">
            <p>
              100円ショップやワークマン・ホームセンターの店頭にも、アーチサポートをうたうインソールは数多く並んでいます。これらは偽物ではなく別商品ですが、<strong>ピットソールの特徴である世界特許に基づく設計や、正規ルート購入時のサポートは類似品には適用されません</strong>。「安いから」と類似品を選ぶ場合は、何を根拠にした製品なのかを確認してから判断するのがおすすめです。
            </p>
            <p>
              類似品・代替品を比較検討したい方は、次の記事で違いを整理しています。
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link href="/articles/100kin-comparison/" className="block p-4 border border-gray-200 bg-white rounded-xl hover:border-[#8a6a4f] transition-colors">
              <p className="text-sm font-semibold text-gray-900">100均インソールとの違い</p>
              <p className="text-xs text-gray-500 mt-1">価格差の理由と使い分けを検証</p>
            </Link>
            <Link href="/articles/workman-insole/" className="block p-4 border border-gray-200 bg-white rounded-xl hover:border-[#8a6a4f] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ワークマンのインソールとの違い</p>
              <p className="text-xs text-gray-500 mt-1">店頭で買える類似品の実力</p>
            </Link>
            <Link href="/articles/pitsole-vs-tential/" className="block p-4 border border-gray-200 bg-white rounded-xl hover:border-[#8a6a4f] transition-colors">
              <p className="text-sm font-semibold text-gray-900">TENTIALインソールとの比較</p>
              <p className="text-xs text-gray-500 mt-1">よく比較される2製品を1対1で検証</p>
            </Link>
            <Link href="/ranking/" className="block p-4 border border-gray-200 bg-white rounded-xl hover:border-[#8a6a4f] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ダイエットインソール3製品の比較</p>
              <p className="text-xs text-gray-500 mt-1">ランウェイ・スリムアップとの違い</p>
            </Link>
          </div>
        </div>
      </section>

      {/* 向いている人・向いていない人 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ピットソールが向いている人・向いていない人
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card border-[#8a6a4f]">
              <h3 className="text-base font-bold text-[#8a6a4f] mb-4">
                向いている人
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  姿勢の悪さや骨盤の歪みが気になる方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  日常の歩行をダイエットに活かしたい方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  立ち仕事で腰痛・足の疲れに悩んでいる方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  食事管理や運動も並行して取り組める方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  特許技術など科学的根拠のある商品を選びたい方
                </li>
              </ul>
            </div>
            <div className="card border-red-300">
              <h3 className="text-base font-bold text-red-500 mb-4">
                向いていない人
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  「履くだけですぐ痩せたい」という方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  インソールに6,000円以上かけるのが負担な方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  2〜3ヶ月の継続が難しい方
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  足に持病がある方（医師に相談を推奨）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-0.5 shrink-0">
                    &#10005;
                  </span>
                  パンプスやヒール中心の方（スニーカー推奨）
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 公式スペック */}
      <section id="specs" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
          ピットソールの公式スペック（出典を併記）
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          公式販売ページ・公式EC店舗で確認できたスペックのみを掲載しています（サイズ・お手入れは2026年11月15日、その他は2026年7月4日確認）。公式に記載のない項目は「公式表記なし」としています。
        </p>
        {/* official-figure：公式サイトの画面 */}
        <figure className="mb-8">
          <Image
            src="/images/official-pitsole.jpg"
            alt="ピットソールの公式サイトの画面"
            width={900}
            height={570}
            sizes="(max-width: 768px) 100vw, 720px"
            className="w-full h-auto border border-[#e8ded6]"
          />
          <figcaption className="mt-2 text-xs text-[#8a7b7e] leading-relaxed">
            ピットソールの公式サイトの画面（2026年10月21日に取得）。出典：
            <a href="https://bacchus-inc.jp/" target="_blank" rel="noopener noreferrer nofollow" className="underline">BACCHUS ONLINE SHOP</a>
          </figcaption>
        </figure>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-4">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-gray-100 text-gray-600">
              <tr><td className="px-4 py-3 font-medium text-gray-900 w-40">販売元</td><td className="px-4 py-3">株式会社バッカス（株式会社セレスのグループ会社）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">サイズ展開</td><td className="px-4 py-3">XS（21〜22.5cm）/ S（23〜24.5cm）/ M（25〜26cm）/ L（26.5〜27.5cm）（公式ショップ 2026年11月16日確認）。公式サイトには「全シリーズ共通の4サイズです」と記載されています（2026年11月16日確認）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">サイズ調整</td><td className="px-4 py-3">カット可（つま先の余分をペンでなぞりハサミで切る手順を公式が案内）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">素材</td><td className="px-4 py-3">公式表記なし</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">特許</td><td className="px-4 py-3">特許第4733957号（キュボイドバランス理論）・特許第5498631号・特許第6799881号</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">お手入れ</td><td className="px-4 py-3">「水洗いは推奨しておりません。固く絞った布で表面を拭き、風通しのよい場所で陰干ししてください。乾燥機・直射日光での乾燥は変形の原因になります。」（公式ショップ 2026年11月16日確認）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">生産国</td><td className="px-4 py-3">中国</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">偽造品対策</td><td className="px-4 py-3">Amazon Transparency（正規品認証プログラム）登録済み</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed">
          出典: バッカス公式オンラインショップ（サイズ・お手入れは2026年11月15日確認）・公式Yahoo!/楽天/Amazon店舗の商品ページ表記（生産国・偽造品対策は2026年7月4日参照）。特許番号は株式会社セレスの公式ニュースリリース（2022年4月）で確認。仕様は変更される場合があります。
        </p>
        <div className="text-center my-8">
          <OfficialCTA product="pitsole" />
        </div>
      </section>

      {/* FAQ */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            よくある質問（FAQ）
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border border-gray-200 rounded-lg bg-white"
              >
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 text-sm font-semibold text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
                  <span>{faq.question}</span>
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
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            まとめ
          </h2>
          <div className="card">
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              ピットソールは、BMZ社の世界特許技術を採用した本格的な足裏アーチサポートインソールです。
              累計200万足（2025年4月時点）の販売実績と楽天ランキング1位獲得は、一定の品質と信頼性を示しています。
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              一方で、ダイエットカフェの評価が2.6/5と低めなのも事実です。
              これは「履くだけで痩せる」という過度な期待と現実のギャップが主な原因と考えられます。
              体重に触れた口コミ38件の内訳は、1kg以上減った人が12件、減らなかった人が26件です（ダイエットカフェ・2026年12月22日参照）。
            </p>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              ピットソールを最大限に活かすなら、適度な運動や食事管理と組み合わせて、
              最低2〜3ヶ月は継続して使用することをおすすめします。
              「楽に痩せる魔法のアイテム」ではなく、「正しい姿勢・歩行をサポートするツール」として捉えることが大切です。
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/ranking/" className="btn-outline text-sm text-center">
                他のインソールと比較する
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 効果表記の注記 */}
      <div className="max-w-4xl mx-auto px-4">
        <KeihyoNote />
      </div>

      {/* 関連ページ */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">ピットソール関連ページ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/compare/pitsole-vs-runway/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ピットソール vs ランウェイ比較</p>
              <p className="text-xs text-gray-500 mt-1">どちらが自分に合う？違いを解説</p>
            </Link>
            <Link href="/compare/pitsole-vs-slimup/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ピットソール vs スリムアップ比較</p>
              <p className="text-xs text-gray-500 mt-1">効果・価格・口コミで比較</p>
            </Link>
            <Link href="/articles/pitsole-not-working/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ピットソールが効かない？原因と対策を解説</p>
              <p className="text-xs text-gray-500 mt-1">効果を最大化する正しい使い方</p>
            </Link>
            <Link href="/pitsole/price/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ピットソールの最安値・販売店まとめ</p>
              <p className="text-xs text-gray-500 mt-1">公式・楽天・Amazonを比較</p>
            </Link>
            <Link href="/articles/pitsole-coupon/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ピットソールのクーポン・キャンペーン情報</p>
              <p className="text-xs text-gray-500 mt-1">お得に購入する方法</p>
            </Link>
            <Link href="/articles/pitsole-all-sizes/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ピットソールのサイズ展開と選び方</p>
              <p className="text-xs text-gray-500 mt-1">サイズ選びの参考に</p>
            </Link>
            <Link href="/articles/pitsole-mens/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ピットソールはメンズに使える？</p>
              <p className="text-xs text-gray-500 mt-1">サイズと公開レビューから解説</p>
            </Link>
            <Link href="/articles/pitsole-timeline/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ピットソールの効果はいつから？</p>
              <p className="text-xs text-gray-500 mt-1">変化が出るまでの期間の目安</p>
            </Link>
            <Link href="/articles/pitsole-vs-tential/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ピットソール vs TENTIAL 比較</p>
              <p className="text-xs text-gray-500 mt-1">機能性インソール2強を比較</p>
            </Link>
            <Link href="/ranking/" className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50 md:col-span-2">
              <p className="text-sm font-semibold text-[#8a6a4f]">おすすめダイエットインソール3選を見る →</p>
              <p className="text-xs text-gray-500 mt-1">人気インソールを比較して選ぶ</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
