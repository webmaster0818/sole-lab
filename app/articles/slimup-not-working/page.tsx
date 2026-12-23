import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title: "スリムアップインソールは痩せない？公式の説明と口コミ件数で確認",
  description: "スリムアップインソールで痩せないと感じたときの確認点を、公式通販の説明と楽天公式店のレビュー（3.57点・7件）で整理しました。違和感が出たときの対処、サイズ、交換の条件も出典つきで紹介します。",
  openGraph: { images: ["/og-default.png"],
    title: "スリムアップインソールは痩せない？公式の説明と口コミ件数で確認｜ソールラボ",
    description: "スリムアップインソールで痩せないと感じたときの確認点を、公式通販の説明と楽天公式店のレビュー（3.57点・7件）で整理しました。違和感が出たときの対処、サイズ、交換の条件も出典つきで紹介します。",
    url: "https://sole-laboratory.com/articles/slimup-not-working/",
    type: "article",
  },
  alternates: {
    canonical: "https://sole-laboratory.com/articles/slimup-not-working/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "スリムアップインソールは痩せない？公式の説明と口コミ件数で確認",
  description: "スリムアップインソールで痩せないと感じたときの確認点を、公式通販の説明と楽天公式店のレビュー（3.57点・7件）で整理しました。違和感が出たときの対処、サイズ、交換の条件も出典つきで紹介します。",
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
    question: "スリムアップインソールを履くだけで痩せますか？",
    answer:
      "履くだけで体重が減ると期待して買うのはおすすめしません。公式通販は「履いて歩き続けることで下半身痩せを目指せる」インソールと説明しており、歩くことが前提です。体重の減少量は記載されていません（2026年12月23日確認）。",
  },
  {
    question: "効果はいつから実感できますか？",
    answer:
      "公式通販の商品ページに、期間の目安は記載されていません（2026年12月23日確認）。",
  },
  {
    question: "痩せた人はどんな使い方をしていますか？",
    answer:
      "痩せた人の使い方を集計した公開データは、当サイトでは見つけられていません。職業や歩数による違いも、確かめられる資料がありません。",
  },
  {
    question: "足裏の突起が痛いときはどうすればよいですか？",
    answer:
      "公式通販は、痛みや強い不快感を感じた場合は「無理せず一旦ご使用を中止し」、和らいでから短時間の使用で再開するよう案内しています。痛みが続く場合は、かかりつけの医師に相談してください（2026年12月23日確認）。",
  },
  {
    question: "痩せなかった場合、返品できますか？",
    answer:
      "公式通販の商品ページにある交換の条件は「商品到着後8日以内にご連絡いただき、未開封であれば交換」です。開封して使ったあとの交換は、この条件に当てはまりません（2026年12月23日確認）。",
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
      name: "スリムアップインソール",
      item: "https://sole-laboratory.com/slim-up-insole/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "痩せない？の真相",
      item: "https://sole-laboratory.com/articles/slimup-not-working/",
    },
  ],
};

export default function SlimupNotWorkingPage() {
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
          { label: "スリムアップインソール", href: "/slim-up-insole/" },
          { label: "痩せない？の真相" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#8a6a4f] font-medium mb-2">
            スリムアップインソールの口コミ
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            スリムアップインソールは
            <span className="text-[#8a6a4f]">痩せない</span>？
            <br />
            公式の説明と口コミ件数で確認
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
            公式通販は「下半身痩せを目指せる」と説明していますが、体重が何kg減るかや、変化が出るまでの期間は記載していません。確認できる公式の説明とレビューの件数をもとに、買う前に知っておきたいことを整理しました。当サイトは商品を使用していません。
          </p>
          <p className="text-xs text-gray-500">最終更新: 2026年12月23日</p>
          <div className="card mt-6 border-l-4 border-l-[#8a6a4f]">
            <p className="font-bold text-gray-900 mb-3">この記事の要点</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed list-disc pl-5">
              <li>公式の説明は「履いて歩き続けることで下半身痩せを目指せる」で、体重の数値や期間の記載は見当たらない</li>
              <li>楽天の公式店のレビューは7件と少なく、評価の傾向は判断できない</li>
              <li>痛みや強い不快感が出たら使用を中止するよう、公式が案内している</li>
              <li>公式通販の交換は、未開封で到着後8日以内に連絡した場合が対象</li>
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
              公式通販は「履いて歩き続けることで下半身痩せを目指せる」と説明しています。特徴として挙げているのは、フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランスの3つの構造です。体重が何kg減るか、どのくらいの期間で変わるかの記載は見当たりません。
            </p>
            <p>
              美容整体師の井上剛志氏が監修した商品ですが、監修は痩せる効果を証明するものではありません。
            </p>
          </div>
          <SupervisorSource />
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://ichiban-boshi.com/shop/products/B_sui_s" target="_blank" rel="nofollow noopener" className="underline">公式通販 一番星 スリムアップインソール商品ページ</a>（2026年12月23日参照）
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
                <tr><td className="p-3 border border-gray-200">楽天市場 イッティ公式（単品）</td><td className="p-3 border border-gray-200">3.57点</td><td className="p-3 border border-gray-200">7件</td><td className="p-3 border border-gray-200">3件・1件・1件・1件・1件</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              痩せた人と痩せなかった人の件数を集計した公開データは、当サイトでは見つけられていません。そのため「痩せた人の共通点」や割合は書いていません。
            </p>
            <p>
              7件では1件の評価で平均点が大きく動きます。点数だけで良し悪しを決めないでください。
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://review.rakuten.co.jp/item/1/304721_10001278/1.1/" target="_blank" rel="nofollow noopener" className="underline">楽天市場 イッティ公式 スリムアップインソール単品のレビュー</a>（2026年12月23日参照）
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
                <tr><td className="p-3 border border-gray-200">サイズ</td><td className="p-3 border border-gray-200">Sサイズ 23〜24.5cm／Mサイズ 25〜26.5cm</td></tr>
                <tr><td className="p-3 border border-gray-200">靴に入らないとき</td><td className="p-3 border border-gray-200">つま先やサイドのカット部分を少しずつ調整し、靴の形に合わせる</td></tr>
                <tr><td className="p-3 border border-gray-200">使う時間</td><td className="p-3 border border-gray-200">就寝時以外は1日中使っても問題ない。違和感があるときは着用時間を短くする</td></tr>
                <tr><td className="p-3 border border-gray-200">素足での使用</td><td className="p-3 border border-gray-200">素足でも使えるが、靴下やストッキングの着用をすすめている</td></tr>
                <tr><td className="p-3 border border-gray-200">お手入れ</td><td className="p-3 border border-gray-200">乾いた布で汚れを拭き取る。汚れがひどい場合は中性洗剤等で洗い、陰干しする（頻繁な水洗いは推奨していない）</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              1日に何歩歩けばよいか、何ヶ月で体重が減るかについて、公式サイトに目安の記載は見当たりません。
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://ichiban-boshi.com/shop/products/B_sui_s" target="_blank" rel="nofollow noopener" className="underline">公式通販 一番星 スリムアップインソール商品ページ</a>（2026年12月23日参照）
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
              体重を減らすことが一番の目的なら、食事と運動の見直しを先に考えるほうが確実です。スリムアップインソールは、ふだんの靴に入れて歩く中敷きとして使いたい人に向いています。
            </p>
            <p>
              公式通販で交換できるのは、未開封で、到着後8日以内に連絡した場合です。開封する前に、足の長さとサイズ表を見比べてください。
            </p>
            <p>
              ほかの商品と比べたい場合は<Link href="/ranking/" className="text-[#8a6a4f] underline">ダイエットインソール3商品の比較</Link>、体重が減る仕組みの考え方は<Link href="/articles/diet-mechanism/" className="text-[#8a6a4f] underline">ダイエットインソールで痩せるのは本当か</Link>で整理しています。
            </p>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/slim-up-insole/"
              className="inline-block bg-[#8a6a4f] hover:bg-[#6f543c] text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              スリムアップインソールの口コミ・価格を詳しく見る
            </Link>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://ichiban-boshi.com/shop/products/B_sui_s" target="_blank" rel="nofollow noopener" className="underline">公式通販 一番星 スリムアップインソール商品ページ</a>（2026年12月23日参照）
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
            <Link href="/articles/slimup-guide/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">スリムアップインソールの使い方ガイド</p>
            </Link>
            <Link href="/slim-up-insole/price/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">スリムアップインソールの価格・販売店</p>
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
