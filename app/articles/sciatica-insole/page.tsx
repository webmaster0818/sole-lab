import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "坐骨神経痛にインソールは効く？おすすめを選ぶ前の確認点と受診の目安",
  description:
    "坐骨神経痛にインソールは使える？日本臨床整形外科学会の解説をもとに原因と症状を整理し、インソールに期待できる範囲、選ぶときの確認点、紹介3商品の公式サイトに坐骨神経痛への効果の記載があるかをまとめました。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/sciatica-insole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "坐骨神経痛にインソールは効く？おすすめを選ぶ前の確認点と受診の目安",
  description:
    "坐骨神経痛にインソールは使える？日本臨床整形外科学会の解説をもとに原因と症状を整理し、インソールに期待できる範囲、選ぶときの確認点、紹介3商品の公式サイトに坐骨神経痛への効果の記載があるかをまとめました。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-06-05",
  dateModified: "2026-12-19",
};

const faqs = [
  { q: "坐骨神経痛はインソールで治りますか？", a: "インソールで坐骨神経痛が治ると示す根拠は、当サイトでは確認できていません。坐骨神経痛は坐骨神経の圧迫や炎症、損傷で起こるとされ（日本臨床整形外科学会）、原因に応じた診断と治療が必要です。まず整形外科を受診してください。" },
  { q: "坐骨神経痛の人におすすめのインソールはありますか？", a: "坐骨神経痛への効果を根拠におすすめできる商品は、当サイトでは確認できていません。紹介しているピットソール・ランウェイキュアソール・スリムアップインソールの商品ページにも、坐骨神経痛に関する記載は見当たりませんでした（2026年12月19日確認）。使う場合は、靴に合うサイズと形かを確認し、痛みやしびれが強くなるときは中止してください。" },
  { q: "歩くと痛みが強くなるのはなぜですか？", a: "日本臨床整形外科学会は、坐骨神経痛の痛みは歩いたり、走ったり、階段を上ったり、脚を伸ばしたりすると悪化し、背中を曲げるか座ると和らぐと説明しています。痛みの出方は原因を調べる手がかりになるので、受診時に伝えてください。" },
  { q: "脚の長さの左右差が気になります。", a: "自己判断でインソールを重ねて高さを変えることは避け、整形外科で左右差があるかを調べたうえで相談してください。" },
];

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
    { "@type": "ListItem", position: 3, name: "坐骨神経痛", item: "https://sole-laboratory.com/articles/sciatica-insole/" },
  ],
};

const points = [
  { t: "先に整形外科で原因を確認する", b: "原因が分からないままインソールを選んでも、合っているかを判断できません。診断を受けたあとに、インソールを使ってよいかを医師に聞いてください。" },
  { t: "靴に入るサイズと形かを見る", b: "対応サイズ、カットできるか、元の中敷きを外せる靴かを確認します。靴の中がきつくなると歩き方が変わるため、普段いちばん長く履く靴に合わせてください。" },
  { t: "短い時間から試し、合わなければやめる", b: "土踏まずを支える形のインソールは、慣れないうちは違和感が出ることがあります。痛みやしびれが強くなる場合は使用をやめて、医療機関に相談してください。" },
];
const related = [{"href": "/articles/pelvis-correction/", "label": "骨盤と姿勢のインソール"}, {"href": "/articles/posture-correction/", "label": "姿勢改善インソール"}, {"href": "/articles/back-pain/", "label": "腰痛のインソール対策"}, {"href": "/articles/hip-pain-insole/", "label": "股関節痛のインソール"}];

export default function SciaticaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "記事一覧", href: "/articles/" }, { label: "坐骨神経痛" }]} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-block bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">症状・お悩み</span>
            <time dateTime="2026-12-19" className="text-xs text-gray-500">2026年12月19日更新</time>
          </div>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">坐骨神経痛にインソールは効く？おすすめを選ぶ前の確認点と受診の目安</h1>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">お尻から太もも・ふくらはぎにかけて、しびれや痛みが出る坐骨神経痛。インソールで楽になるのかを調べている方に向けて、学会の解説で分かること、商品の公式情報で確かめられること、選ぶ前に確認したいことを分けて整理します。</p>
        </header>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-10">
          <p className="font-bold text-[#8a6a4f] text-sm mb-2">この記事の結論</p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">坐骨神経痛がインソールで治る、または軽くなると言い切れる根拠は確認できていません。原因は椎間板ヘルニアなど神経の圧迫や炎症にあることが多く、先に必要なのは整形外科での診断です。インソールは、医師に相談したうえで靴の履き心地を調整する用品として検討してください。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">坐骨神経痛の原因と症状（学会の解説）</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">坐骨神経は、脊椎の下部から股関節の後ろを通り、お尻から膝の裏側へ続く太く長い神経です。日本臨床整形外科学会は、この神経が締めつけられたり、炎症が起きたり、損傷したりすると痛みが起こり、神経に沿って足まで広がると説明しています。</p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            <li>原因：椎間板ヘルニア、変形性関節症による骨の突出、靭帯のねんざによる腫れなど。まれに脊椎管狭窄症や糖尿病性神経障害、腫瘍などでも起こり、原因がまったくわからない場合もある</li>
            <li>出方：通常は左右どちらか一方。しびれる感覚、しつこい痛み、うずくような痛み</li>
            <li>痛みが増すとき：歩く、走る、階段を上る、脚を伸ばす</li>
            <li>和らぐとき：背中を曲げる、座る</li>
          </ul>
          <p className="text-xs text-gray-500 leading-relaxed mb-4">出典：<a href="https://jcoa.gr.jp/%E5%9D%90%E9%AA%A8%E7%A5%9E%E7%B5%8C%E7%97%9B/" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">日本臨床整形外科学会「坐骨神経痛」</a>（2026年12月19日確認）</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">挙げられている原因は腰や神経の側にあり、靴や足元は含まれていません。足元を変えるだけで解決すると考えず、原因を調べることを優先してください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソールを選ぶ前に確認したい3つのこと</h2>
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
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">紹介3商品の公式サイトに坐骨神経痛の記載はあるか</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">当サイトで紹介している3商品の商品ページを確認しましたが、坐骨神経痛への効果に触れた記載は見当たりませんでした（2026年12月19日確認）。坐骨神経痛の対策として選ぶ商品ではありません。普段の靴に使うインソールとしての仕様は次のとおりです。詳しい比較は<Link href="/ranking/" className="text-[#8a6a4f] underline font-medium">おすすめランキング</Link>もご覧ください。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead>
                <tr className="bg-[#faf7f3] text-gray-900">
                  <th className="p-3 text-left border-b border-gray-200">商品</th>
                  
                  <th className="p-3 text-left border-b border-gray-200">特徴</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/pitsole/" className="text-[#8a6a4f] underline">ピットソール</Link></td><td className="p-3 border-b border-gray-200">特許取得のアーチサポート。累計200万足（2025年4月時点）。対応サイズは21.0〜27.5cmの4サイズ。</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/runway-cure-sole/" className="text-[#8a6a4f] underline">ランウェイキュアソール</Link></td><td className="p-3 border-b border-gray-200">3点アーチ設計で姿勢サポート。女性向けのM・L2サイズ展開。</td></tr>
                <tr><td className="p-3 font-medium"><Link href="/slim-up-insole/" className="text-[#8a6a4f] underline">スリムアップインソール</Link></td><td className="p-3">土踏まずをサポートする設計。素材はEVA・ポリエチレン。単品6,980円（税込・公式）。</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">まず受診を。インソールは補助として</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">坐骨神経痛は原因によって適切な治療が異なります。強い痛みやしびれ、力が入らない・排尿障害などがある場合はすぐに整形外科を受診してください。インソールは治療の代わりにはなりません。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">受診するときは、左右どちらが痛むか、歩く・座るで痛みがどう変わるか、しびれの範囲、使っているインソールや靴を伝えると、診察の参考になります。運動や体重の管理を始めるかどうかも、原因が分かってから医師に相談してください。</p>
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
          <p className="text-white/90 text-sm mb-5">3商品のサイズ・価格・レビュー件数を、公式情報と出典つきで比べられます。</p>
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
    </>
  );
}
