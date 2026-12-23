import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";


export const metadata: Metadata = {
  title: "ランウェイキュアソールは痩せない？公式の説明と口コミ件数で確認",
  description: "ランウェイキュアソールで痩せないと感じたときの確認点を、公式通販の説明と楽天公式店のレビュー件数（3.98点・873件）で整理しました。正しい履き方、サイズ、返品条件も出典つきで紹介します。",
  openGraph: { images: ["/og-default.png"],
    title: "ランウェイキュアソールは痩せない？公式の説明と口コミ件数で確認｜ソールラボ",
    description: "ランウェイキュアソールで痩せないと感じたときの確認点を、公式通販の説明と楽天公式店のレビュー件数（3.98点・873件）で整理しました。正しい履き方、サイズ、返品条件も出典つきで紹介します。",
    url: "https://sole-laboratory.com/articles/runway-not-working/",
    type: "article",
  },
  alternates: {
    canonical: "https://sole-laboratory.com/articles/runway-not-working/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "ランウェイキュアソールは痩せない？公式の説明と口コミ件数で確認",
  description: "ランウェイキュアソールで痩せないと感じたときの確認点を、公式通販の説明と楽天公式店のレビュー件数（3.98点・873件）で整理しました。正しい履き方、サイズ、返品条件も出典つきで紹介します。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-28",
  dateModified: "2026-12-23",
};

const faqs = [
  {
    question: "ランウェイキュアソールを履くだけで痩せますか？",
    answer:
      "履くだけで体重が減ると期待して買うのはおすすめしません。公式通販の商品ページは「履くだけで、全身の筋肉稼働率アップをサポート」と説明していますが、体重が減るという記載は見当たりません（2026年12月23日確認）。",
  },
  {
    question: "効果が出るまでどれくらいかかりますか？",
    answer:
      "公式通販の商品ページに、期間の目安は記載されていません（2026年12月23日確認）。個人のレビューから期間を決めつけることもできないため、当サイトでは目安を示していません。",
  },
  {
    question: "痩せた人はどんな使い方をしていますか？",
    answer:
      "痩せた人の使い方を集計した公開データは、当サイトでは見つけられていません。使い方は、公式の案内（左右の確認、指を通す位置、かかとのフィット、甲のベルトの調整）に合わせてください。",
  },
  {
    question: "痩せなかった場合、返品や返金はできますか？",
    answer:
      "公式通販では、「不必要、イメージと違う等」による返品・交換を受け付けていません。不良品や注文と違う商品が届いた場合は、到着後3日以内に連絡すると交換の対象になります（特定商取引法に基づく表記・2026年12月23日確認）。",
  },
  {
    question: "靴の中が窮屈なときはどうすればよいですか？",
    answer:
      "公式通販は「窮屈に感じる場合は、靴の中敷きを外してご使用ください。」と案内しています（2026年12月23日確認）。",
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
      name: "ランウェイキュアソール",
      item: "https://sole-laboratory.com/runway-cure-sole/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "痩せない？の真相",
      item: "https://sole-laboratory.com/articles/runway-not-working/",
    },
  ],
};

export default function RunwayNotWorkingPage() {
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
          { label: "ランウェイキュアソール", href: "/runway-cure-sole/" },
          { label: "痩せない？の真相" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#8a6a4f] font-medium mb-2">
            ランウェイキュアソールの口コミ
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ランウェイキュアソールは
            <span className="text-[#8a6a4f]">痩せない</span>？
            <br />
            公式の説明と口コミ件数で確認
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
            公式通販の商品説明に、体重が減るという記載や、何ヶ月で変化が出るという記載は見当たりません。確認できる公式の説明とレビューの件数をもとに、買う前に知っておきたいことを整理しました。当サイトは商品を使用していません。
          </p>
          <p className="text-xs text-gray-500">最終更新: 2026年12月23日</p>
          <div className="card mt-6 border-l-4 border-l-[#8a6a4f]">
            <p className="font-bold text-gray-900 mb-3">この記事の要点</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed list-disc pl-5">
              <li>公式の商品ページに、体重の減少や効果が出るまでの期間の記載は見当たらない</li>
              <li>楽天の公式店のレビューは5点満点中3.98点（873件）。★2以下は37件</li>
              <li>足に直接履き、つま先の穴に指を通して甲のベルトを合わせるのが公式の使い方</li>
              <li>「イメージと違う」を理由にした返品・返金は、公式通販では受け付けていない</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 mt-8">
        <VerificationNote />
      </div>

      <section id="kouka" className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            公式は痩せる効果をどう説明しているか
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              公式通販の商品ページは、「足裏スリーアーチ矯正構造で、重心をととのえる」「履くだけで、全身の筋肉稼働率アップをサポート」と説明しています。体重が何kg減るか、どのくらいの期間で変わるかの記載は見当たりません。
            </p>
            <p>
              筋肉の働きや姿勢について書かれていても、体重が減ることを示す説明ではありません。体重を減らしたい場合は、食事と運動の見直しと分けて考えてください。
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://runway-official.jp/shop/products/rcs1_m_shop" target="_blank" rel="nofollow noopener" className="underline">ランウェイキュアソール公式通販 商品ページ</a>（2026年12月23日参照）
          </p>
        </div>
      </section>

      <section id="hyouka" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            口コミの掲載状況（評価点と件数）
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              口コミの本文は投稿者の著作物のため転載していません。ここでは、出典を確認できる評価点と件数だけを載せます。
            </p>
          </div>
          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead>
                <tr className="bg-[#faf7f3]"><th className="p-3 text-left border border-gray-200">掲載先</th><th className="p-3 text-left border border-gray-200">口コミの評価</th><th className="p-3 text-left border border-gray-200">件数</th><th className="p-3 text-left border border-gray-200">★5〜★1の内訳</th></tr>
              </thead>
              <tbody>
                <tr><td className="p-3 border border-gray-200">楽天市場 FLORe公式ショップ</td><td className="p-3 border border-gray-200">3.98点</td><td className="p-3 border border-gray-200">873件</td><td className="p-3 border border-gray-200">237件・439件・160件・19件・18件</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              痩せた人と痩せなかった人の件数を集計した公開データは、当サイトでは見つけられていません。そのため「痩せた人の共通点」や割合は書いていません。
            </p>
            <p>
              楽天のレビューは商品全体への評価です。履き心地や配送などの感想も含まれるため、点数の高さは体重が減ったことを示しません。
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://review.rakuten.co.jp/item/1/405162_10000129/1.1/" target="_blank" rel="nofollow noopener" className="underline">楽天市場 FLORe公式ショップのレビュー</a>（2026年12月23日参照）
          </p>
        </div>
      </section>

      <section id="tsukaikata" className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            公式が案内している正しい使い方
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              合わないと感じている場合は、次の点が公式の案内どおりになっているかを確かめてください。
            </p>
          </div>
          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead>
                <tr className="bg-[#faf7f3]"><th className="p-3 text-left border border-gray-200">確認する点</th><th className="p-3 text-left border border-gray-200">公式の案内</th></tr>
              </thead>
              <tbody>
                <tr><td className="p-3 border border-gray-200">履き方</td><td className="p-3 border border-gray-200">左右を確認し、履き口から足を入れて、つま先の穴に指を通す</td></tr>
                <tr><td className="p-3 border border-gray-200">かかとと甲</td><td className="p-3 border border-gray-200">かかとをしっかりフィットさせ、甲のクロスベルトを違和感のない位置に調整する</td></tr>
                <tr><td className="p-3 border border-gray-200">サイズ</td><td className="p-3 border border-gray-200">ふだん履いている靴下のサイズを目安に選ぶ（M 22.5〜23.5cm／L 24.0〜25.0cm）</td></tr>
                <tr><td className="p-3 border border-gray-200">屋外で使うとき</td><td className="p-3 border border-gray-200">靴を履いて使う。窮屈なら靴の中敷きを外す</td></tr>
                <tr><td className="p-3 border border-gray-200">お手入れ</td><td className="p-3 border border-gray-200">手洗いし、自然乾燥させる</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              1日に何歩歩けばよいか、何ヶ月で体重が減るかについて、公式サイトに目安の記載は見当たりません。
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://runway-official.jp/shop/products/rcs1_m_shop" target="_blank" rel="nofollow noopener" className="underline">ランウェイキュアソール公式通販 商品ページ</a>（2026年12月23日参照）
          </p>
        </div>
      </section>

      <section id="mae" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            買う前に確認したいこと
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              体重を減らすことが一番の目的なら、食事と運動の見直しを先に考えるほうが確実です。ランウェイキュアソールは、足に直接履いて歩くときの足元を支えたい人に向いています。
            </p>
            <p>
              足の痛みや病気がある場合は、使う前に医療機関へ相談してください。使っていて痛みが出たときは、使用を中止してください。
            </p>
            <p>
              公式通販では、購入後の返品・返金・キャンセルを受け付けていません（不良品・商品違いを除く）。サイズで迷う場合は<Link href="/articles/runway-size-guide/" className="text-[#8a6a4f] underline">ランウェイキュアソールのサイズ選びガイド</Link>、ほかの商品と比べたい場合は<Link href="/ranking/" className="text-[#8a6a4f] underline">ダイエットインソール3商品の比較</Link>をご覧ください。
            </p>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/runway-cure-sole/"
              className="inline-block bg-[#8a6a4f] hover:bg-[#6f543c] text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              ランウェイキュアソールの口コミ・価格を詳しく見る
            </Link>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://runway-official.jp/shop/law_info" target="_blank" rel="nofollow noopener" className="underline">ランウェイキュアソール公式通販「特定商取引法に基づく表記」</a>（2026年12月23日参照）
          </p>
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
              <details key={faq.question} className="card group">
                <summary className="cursor-pointer text-base font-bold text-gray-900 list-none flex items-center justify-between gap-2">
                  <span className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] shrink-0">Q.</span>
                    {faq.question}
                  </span>
                  <span className="text-gray-400 group-open:rotate-180 transition-transform shrink-0">
                    &#9662;
                  </span>
                </summary>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed pl-6">
                  <span className="text-[#8a6a4f] font-bold">A.</span>{" "}
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 関連記事 */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/runway-size-guide/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランウェイキュアソールのサイズ選びガイド</p>
            </Link>
            <Link href="/articles/runway-coupon/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランウェイキュアソールのクーポン・価格情報</p>
            </Link>
            <Link href="/articles/diet-mechanism/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ダイエットインソールで痩せるのは本当か</p>
            </Link>
            <Link href="/ranking/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ダイエットインソール3商品の比較</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
