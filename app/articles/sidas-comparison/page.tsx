import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "シダスのインソールの選び方｜シリーズの違い・用途別の価格・サイズ【公式確認】",
  description:
    "シダス（SIDAS）のインソールの選び方を、公式通販の記載をもとに整理。3D・3Feet・MAXプロテクト・フラッシュフィットの4シリーズの違い、普段履き・ランニング・革靴など用途別の価格、サイズの合わせ方、30日保証の条件をまとめました（2026年12月確認）。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/sidas-comparison/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "シダスのインソールの選び方｜4シリーズの違いと用途別の価格・サイズ",
  description:
    "シダス（SIDAS）のインソールの選び方を、公式通販の記載をもとに整理。3D・3Feet・MAXプロテクト・フラッシュフィットの4シリーズの違い、普段履き・ランニング・革靴など用途別の価格、サイズの合わせ方、30日保証の条件をまとめました（2026年12月確認）。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-06-13",
  dateModified: "2026-12-26",
};

const faqs = [
  {
    "q": "シダスで最初に選ぶならどのモデルですか？",
    "a": "公式のよくあるご質問では、普段使いの1足目として「コンフォート3D」と「クッション3D」が案内されています。公式通販の価格はコンフォート3Dが5,170円、クッション3D V2が6,270円です（税込・2026年12月26日確認）。"
  },
  {
    "q": "シダスのサイズはどう選びますか？",
    "a": "公式は、シューズのサイズと同じものを選ぶよう案内しています。メーカーや靴の種類でサイズが多少異なる場合があるため、自分の足に合った靴を履いていることが前提です。"
  },
  {
    "q": "シダスの熱成形（フラッシュフィット）は自分でできますか？",
    "a": "公式は自分で成形することを推奨しておらず、購入した販売店での成形を案内しています。ネットで購入したインソールの持ち込み成形も、基本的に受け付けていないとしています。成形を希望する場合は、店舗での購入を検討してください。"
  },
  {
    "q": "シダスのインソールは試してから返品できますか？",
    "a": "公式通販には、3Dインソールと3フィート・インソールを対象にした30日保証があります（購入日から30日以内にメールで連絡）。ほかのシリーズは対象外で、イメージ違いやサイズ違いによる返品・交換は、到着後7日以内の未使用・未開封品に限られます。セール品など、対象外と明記された商品もあります。"
  },
  {
    "q": "シダスのインソールは洗えますか？",
    "a": "公式は、汚れた場合は石けん水で洗い、陰干しするよう案内しています。60〜70℃程度で変形や剥離のおそれがあるため、熱をかけて乾燥させることは避けてください。"
  },
  {
    "q": "シダスのインソールはダイエット用ですか？",
    "a": "公式は、スポーツや日常生活での快適さとパフォーマンス、トラブル予防のための製品と説明しています。確認した公式ページ（シダスについて・インソール一覧・よくあるご質問）に、体重や体型の変化についての記載はありませんでした。"
  }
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
    { "@type": "ListItem", position: 3, name: "シダスの選び方", item: "https://sole-laboratory.com/articles/sidas-comparison/" },
  ],
};

// 公式通販（www.sidas.co.jp）を2026年12月26日に確認。価格はインソール一覧ページの税込表示
const series = [
  { n: "MAXプロテクト", f: "衝撃吸収に特化したエントリーモデル。サポート力はやや低め", m: "不要", p: "2,530〜3,300円" },
  { n: "3D", f: "スポーツや用途別にモデルが多い。適度なアーチサポート", m: "不要", p: "5,170〜7,700円" },
  { n: "3Feet（3フィート）", f: "アーチの高さをハイ・ミドル・ローの3種から選べる", m: "不要", p: "7,590円" },
  { n: "フラッシュフィット", f: "専用のマシンで足型に合わせて熱成形できる", m: "店頭で可能（別途成形料がかかる場合あり）", p: "店舗・モデルにより異なるため公式で確認" },
];
const uses = [
  { u: "普段履き・はじめての1足", m: "コンフォート3D／クッション3D V2", p: "5,170円／6,270円" },
  { u: "ウォーキング・街歩き", m: "ウォーク3D／ウォークスリム3D", p: "各5,720円" },
  { u: "革靴・パンプス", m: "シティプラス／シティプラス レディ／ウォークスリム3D", p: "8,690円／8,690円／5,720円" },
  { u: "ランニング", m: "ラン3DプロテクトJP／ラン3DセンスJP／ランプラス", p: "6,600円／6,600円／11,110円" },
  { u: "登山・アウトドア", m: "アウトドア3D", p: "6,600円" },
  { u: "ゴルフ", m: "ゴルフ3D／ゴルフプラス", p: "6,270円／10,560円" },
  { u: "スキー・スノーボード", m: "ウインター3Dパフォーマンス／ウインタープラス プロ・スリム", p: "7,700円／各11,110円" },
  { u: "子ども", m: "コンフォート ジュニア", p: "4,620円" },
];
const related = [{"href": "/articles/sports-vs-diet/", "label": "スポーツ用とダイエット用インソールの違い"}, {"href": "/articles/ski-snowboard-insole/", "label": "スキー・スノボ向けインソール"}, {"href": "/articles/running-insole/", "label": "ランニング用インソールの選び方"}, {"href": "/articles/how-to-choose/", "label": "インソールの選び方"}];

export default function SidasComparisonPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "記事一覧", href: "/articles/" }, { label: "シダスの選び方" }]} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-block bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">購入ガイド</span>
            <time dateTime="2026-06-13" className="text-xs text-gray-500">2026年6月13日（最終更新：2026年12月26日）</time>
          </div>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">シダスのインソールの選び方｜4シリーズの違いと用途別の価格・サイズ</h1>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">シダス（SIDAS）は用途別にモデルが多く、公式通販だけで39件のインソールが並んでいます。公式の説明をもとに、シリーズの違い・用途別の価格・サイズの合わせ方・保証の条件を整理しました。</p>
        </header>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-10">
          <p className="font-bold text-[#8a6a4f] text-sm mb-2">この記事の結論</p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">はじめての1足は、公式が普段使い向けに挙げる「コンフォート3D」（5,170円）か「クッション3D V2」（6,270円）が候補です。サイズは靴のサイズと同じものを選びます。アーチの高さから選びたい場合は3Feet、足型に合わせて成形したい場合はフラッシュフィットを店頭で購入します。30日保証の対象は3Dと3Feetだけです（価格は税込・2026年12月26日確認）。</p>
        </div>

        <section id="series" className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">4つのシリーズの違い</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">公式のよくあるご質問では、シダスのインソールは次の4シリーズに分けて説明されています。フラッシュフィット以外は、成形せずにそのまま靴に入れて使えます。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-gray-200">
              <thead><tr className="bg-[#faf7f3] text-gray-900"><th className="p-3 text-left border-b border-gray-200">シリーズ</th><th className="p-3 text-left border-b border-gray-200">特徴（公式の説明）</th><th className="p-3 text-left border-b border-gray-200">成形</th><th className="p-3 text-left border-b border-gray-200">公式通販の価格帯（税込）</th></tr></thead>
              <tbody className="text-gray-700">
                {series.map((r) => (
                  <tr key={r.n}><td className="p-3 border-b border-gray-200 font-medium">{r.n}</td><td className="p-3 border-b border-gray-200">{r.f}</td><td className="p-3 border-b border-gray-200">{r.m}</td><td className="p-3 border-b border-gray-200">{r.p}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">このほか、オリジナルのインソールを作るカスタムシリーズもあります。価格帯は、インソール一覧に商品名でシリーズが分かる商品だけをもとにしており、セール品は除いています。</p>
          <p className="text-xs text-gray-500 leading-relaxed">出典：シダスジャパン公式オンラインショップ <a href="https://www.sidas.co.jp/view/page/faq" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">よくあるご質問</a>・<a href="https://www.sidas.co.jp/view/category/ct24" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">インソール一覧</a>（2026年12月26日確認）</p>
        </section>

        <section id="uses" className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">用途別のモデルと価格</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">公式通販のインソール一覧に載っている主なモデルを、用途ごとに並べました。靴の厚みやゆとり、足のボリュームによっても合うモデルは変わると公式は説明しています。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-gray-200">
              <thead><tr className="bg-[#faf7f3] text-gray-900"><th className="p-3 text-left border-b border-gray-200">用途</th><th className="p-3 text-left border-b border-gray-200">主なモデル</th><th className="p-3 text-left border-b border-gray-200">価格（税込）</th></tr></thead>
              <tbody className="text-gray-700">
                {uses.map((r) => (
                  <tr key={r.u}><td className="p-3 border-b border-gray-200 font-medium">{r.u}</td><td className="p-3 border-b border-gray-200">{r.m}</td><td className="p-3 border-b border-gray-200">{r.p}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">出典：シダスジャパン公式オンラインショップ <a href="https://www.sidas.co.jp/view/category/ct24" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">インソール一覧</a>・<a href="https://www.sidas.co.jp/view/page/faq" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">よくあるご質問</a>（2026年12月26日確認）</p>
        </section>

        <section id="size" className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">サイズの選び方</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">インソールのサイズは、シューズのサイズと同じものを選びます。メーカーや靴の種類によってサイズが多少異なる場合があるため、公式は自分の足に合ったサイズの靴を使うことが重要だと案内しています。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">ウォーク3D・ゴルフ3D・アウトドア3D・ラン3DプロテクトJPのサイズ表記は、XS（22.0〜23.0cm）・S（23.5〜24.5cm）・M（25.0〜26.5cm）・L（27.0〜28.0cm）・XL（28.5〜29.5cm）です。コンフォート ジュニアは17.0〜22.0cmを3サイズに分けています。モデルによって展開が違う場合があるため、購入前に商品ページで確認してください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">土踏まずが低めで当たりが心配な方には、公式は「3フィート・LOW」か、販売店で調整できるフラッシュフィットを挙げています。スキーブーツの場合は、ラスト幅98mm以下ならウインタープラス スリムが基本の目安です。</p>
          <p className="text-xs text-gray-500 leading-relaxed">出典：シダスジャパン公式オンラインショップ <a href="https://www.sidas.co.jp/view/page/faq" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">よくあるご質問</a>（2026年12月26日確認）</p>
        </section>

        <section id="warranty" className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">買う前に確認したい保証・返品の条件</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            <li>30日保証：対象は3Dインソールと3フィート・インソール。購入日から30日以内に連絡すると返金または交換。ほかのシリーズは対象外</li>
            <li>店舗で購入した場合：レシートと商品を購入店へ持参。販売店の返品規定が優先されるため、受けられない場合がある</li>
            <li>イメージ違い・サイズ違い：到着後7日以内で、未使用・未開封の場合のみ。返送料は購入者負担</li>
            <li>送料：6,000円以上の購入で無料</li>
          </ul>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">使い始めに違和感や痛みがある場合、公式は使う時間を少しずつ増やして慣らすよう案内しています。それでも痛みが消えないときは使用を控えてください。</p>
          <p className="text-xs text-gray-500 leading-relaxed">出典：シダスジャパン公式オンラインショップ <a href="https://www.sidas.co.jp/view/guide" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">ご利用ガイド</a>・<a href="https://www.sidas.co.jp/view/page/faq" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">よくあるご質問</a>（2026年12月26日確認）</p>
        </section>

        <section id="brand" className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">シダスとはどんなブランド？</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">シダス（SIDAS）は1975年にフランスで誕生したブランドです。公式は、様々なスポーツや日常生活での快適さとパフォーマンス、トラブル予防を実現するプロダクトを研究開発してきたと説明しています。日本ではシダスジャパンが公式オンラインショップと販売店で展開しています。</p>
          <p className="text-xs text-gray-500 leading-relaxed">出典：シダスジャパン公式オンラインショップ <a href="https://www.sidas.co.jp/view/page/about-us" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">シダスについて</a>（2026年12月26日確認）</p>
        </section>

        <section id="difference" className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">当サイトで紹介している3製品との違い</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">シダスはスポーツや靴の種類ごとにモデルが分かれているのに対し、当サイトで主に紹介している<Link href="/pitsole/" className="text-[#8a6a4f] underline">ピットソール</Link>・<Link href="/runway-cure-sole/" className="text-[#8a6a4f] underline">ランウェイキュアソール</Link>・<Link href="/slim-up-insole/" className="text-[#8a6a4f] underline">スリムアップインソール</Link>は、日常の歩行での使用を想定した製品です。競技用の靴に入れるなら、用途別のモデルがあるシダスのほうが選びやすいでしょう。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">3製品の価格や公式の記載は<Link href="/ranking/" className="text-[#8a6a4f] underline">インソールの比較ページ</Link>、スポーツ用との違いは<Link href="/articles/sports-vs-diet/" className="text-[#8a6a4f] underline">スポーツ用とダイエット用の違い</Link>にまとめています。当サイトはシダス製品を使用しておらず、公式の記載だけをもとに整理しています。</p>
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
          <p className="text-white font-bold text-lg mb-2">ほかのインソールも比べる</p>
          <p className="text-white/90 text-sm mb-5">当サイトで紹介している製品の価格と公式の記載を一覧で確認できます。</p>
          <Link href="/ranking/" className="inline-block bg-white text-[#8a6a4f] font-bold px-6 py-3 rounded-lg hover:bg-[#faf7f3] transition-colors">インソールの比較を見る</Link>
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
      <ThemeArticles current="/articles/sidas-comparison/" />
    </>
  );
}
