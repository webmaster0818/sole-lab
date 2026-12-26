import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import FootArchDiagram from "../../components/FootArchDiagram";
import InsoleTypeGuide from "../../components/InsoleTypeGuide";

export const metadata: Metadata = {
  title: "アキレス腱炎のインソールおすすめ3選と選び方【2026年】ヒールアップの考え方",
  description:
    "アキレス腱炎のインソールは、痛む場所で選び方が変わります。かかとの少し上が痛む場合と、かかとの骨の付け根が痛む場合の違い、かかとを上げる考え方、かかとの深い靴の注意点を学会の解説をもとに整理。おすすめ3選と受診の目安も紹介します。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/achilles-pain-insole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "アキレス腱炎のインソールおすすめ3選と選び方｜ヒールアップで腱の負担を軽く",
  description:
    "アキレス腱炎のインソールは、痛む場所で選び方が変わります。かかとの少し上が痛む場合と、かかとの骨の付け根が痛む場合の違い、かかとを上げる考え方、かかとの深い靴の注意点を学会の解説をもとに整理。おすすめ3選と受診の目安も紹介します。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-06-05",
  dateModified: "2026-12-26",
};

const faqs = [
  { q: "アキレス腱炎にインソールは効果がありますか？", a: "日本足の外科学会は、アキレス腱付着部症の保存的治療として、足の形に合った靴を履くことや足底挿板（靴の中敷き）の装着を挙げています。ただし、これは診断を受けたうえでの治療の話です。市販のインソールで同じ結果になるとは言えないため、痛みがある場合は先に整形外科を受診してください。" },
  { q: "かかとを上げるとアキレス腱の負担は減りますか？", a: "日本臨床整形外科学会は、アキレス腱周囲炎について、アキレス腱への負荷を減らすためにヒールの高い靴を履くことで痛みが緩和されると説明しています。何mm上げるとよいかという数値は、確認した学会の解説には書かれていません。" },
  { q: "かかとが深い靴やヒールカップの深いインソールを選べばよいですか？", a: "痛む場所によります。かかとの骨の付け根が痛むアキレス腱付着部症では、かかとの部分が深い靴を履くと症状が悪化する場合があると、日本足の外科学会が説明しています。付け根が痛む方は、靴の履き口やかかと部分が当たっていないかを先に確認してください。" },
  { q: "どのくらいで改善しますか？", a: "経過は痛む場所や原因、進み具合で異なり、確認した学会の解説にも期間の目安は書かれていません。安静にしていても痛む、腫れがある、歩行や階段で痛みが続くといった場合は、整形外科で相談してください。" },
  { q: "インソールを使えばアキレス腱炎は治りますか？", a: "治るとは言えません。治療には、安静、ストレッチ、薬、重症の場合の手術などがあり、どれが合うかは診察で決まります。市販のインソールは治療の代わりになりません。" },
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
    { "@type": "ListItem", position: 3, name: "アキレス腱の痛み", item: "https://sole-laboratory.com/articles/achilles-pain-insole/" },
  ],
};

const points = [
  { t: "痛む場所を確かめる", b: "かかとの骨から2〜5cmほど上が痛むのか、かかとの骨の付け根が痛むのかで、靴の注意点が変わります。自分で判断がつかないときは、選ぶ前に整形外科で確認してください。" },
  { t: "かかとを上げるときは左右とも。高さは靴に収まる範囲で", b: "かかとを上げる中敷きを足すと、その分だけ足の位置が高くなり、靴が浅くなります。片足だけに入れると左右の高さがそろいません。両足に入れて歩き、かかとが抜けたり、つま先が当たったりしないかを確かめてください。" },
  { t: "かかとの後ろが当たらないか確かめる", b: "付け根が痛む場合は、かかとの部分が深い靴で症状が悪化することがあります。靴とインソールを合わせた状態で、アキレス腱の付け根に履き口やかかとの芯が当たらないかを確認してください。" },
];
const related = [{"href": "/articles/heel-pain-insole/", "label": "かかとの痛みのインソール対策"}, {"href": "/articles/running-insole/", "label": "ランニング用インソールおすすめ"}, {"href": "/articles/shin-splint-insole/", "label": "シンスプリントのインソール"}, {"href": "/articles/plantar-fasciitis/", "label": "足底筋膜炎のインソール"}];

export default function AchillesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "記事一覧", href: "/articles/" }, { label: "アキレス腱の痛み" }]} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-block bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">症状・お悩み</span>
            <time dateTime="2026-12-26" className="text-xs text-gray-500">2026年12月26日更新</time>
          </div>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">アキレス腱炎のインソールおすすめ3選と選び方｜ヒールアップで腱の負担を軽く</h1>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">歩くときや運動中に、アキレス腱やかかとの後ろが痛む。そんなときのインソールの選び方を、学会の解説で分かることと、商品の公式情報で確かめられることに分けて整理します。</p>
        </header>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-10">
          <p className="font-bold text-[#8a6a4f] text-sm mb-2">この記事の結論</p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">かかとの少し上が痛む場合は、かかとを上げてアキレス腱への負荷を減らす考え方があります。かかとの骨の付け根が痛む場合は、かかとの深い靴で悪化することがあるため、靴の当たりを先に確認してください。どちらも、まず整形外科で原因を確かめ、インソールは医師に相談したうえで補助として使うのが基本です。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">アキレス腱の痛みは場所で分かれる（学会の解説）</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">「アキレス腱炎」と呼ばれる痛みには、腱そのものや周りの膜が痛む場合と、かかとの骨との付け根が痛む場合があります。靴や中敷きの注意点も同じではありません。</p>
          <div className="overflow-x-auto mb-3"><table className="w-full min-w-[560px] text-sm border border-gray-200"><thead><tr className="bg-[#faf7f3] text-gray-900"><th className="p-3 text-left border-b border-gray-200">項目</th><th className="p-3 text-left border-b border-gray-200">アキレス腱周囲炎</th><th className="p-3 text-left border-b border-gray-200">アキレス腱付着部症</th></tr></thead><tbody className="text-gray-700"><tr><td className="p-3 border-b border-gray-200 font-medium whitespace-nowrap">痛む場所</td><td className="p-3 border-b border-gray-200">かかとの骨の付着部から2〜5cm以内</td><td className="p-3 border-b border-gray-200">アキレス腱とかかとの骨の付着部の周辺</td></tr><tr><td className="p-3 border-b border-gray-200 font-medium whitespace-nowrap">痛みの出方</td><td className="p-3 border-b border-gray-200">運動時の痛みが中心。安静時の痛みはないことが多い</td><td className="p-3 border-b border-gray-200">足首を上に曲げたときに強く痛む。進行すると安静時にも続く</td></tr><tr><td className="p-3 border-b border-gray-200 font-medium whitespace-nowrap">そのほかの症状</td><td className="p-3 border-b border-gray-200">周囲の熱感や腫れが見られることがある</td><td className="p-3 border-b border-gray-200">付着部が腫れることがある</td></tr><tr><td className="p-3 border-b border-gray-200 font-medium whitespace-nowrap">主なきっかけ</td><td className="p-3 border-b border-gray-200">スポーツなどの繰り返しの負荷</td><td className="p-3 border-b border-gray-200">仕事やスポーツによる使いすぎ、筋肉の柔軟性の低下、足の形、不適切な靴など</td></tr><tr><td className="p-3 border-b border-gray-200 font-medium whitespace-nowrap">靴・中敷きの記載</td><td className="p-3 border-b border-gray-200">ヒールの高い靴を履くと、負荷が減り痛みが緩和される</td><td className="p-3 border-b border-gray-200">足の形に合った靴を履く、中敷きを装着する。かかとの部分が深い靴では悪化する場合がある</td></tr></tbody></table></div>
          <p className="text-xs text-gray-500 leading-relaxed mb-4">出典：<a href="https://jcoa.gr.jp/%E3%82%A2%E3%82%AD%E3%83%AC%E3%82%B9%E8%85%B1%E5%91%A8%E5%9B%B2%E7%82%8E/" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">日本臨床整形外科学会「アキレス腱周囲炎」</a>、<a href="https://www.jssf.jp/general/pamphlet.html" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">日本足の外科学会 患者向けパンフレット「アキレス腱付着部症」（2022年11月作成）</a>（いずれも2026年12月26日確認。内容は当サイトで要約）</p>
        </section>

      <div className="max-w-3xl mx-auto px-4">
        <FootArchDiagram />
        <InsoleTypeGuide />
      </div>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">アキレス腱炎のインソールの選び方3つのポイント</h2>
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
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">当サイトで紹介しているおすすめインソール3選の仕様</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">当サイトで紹介している3商品です。各社の公式の商品ページを確認しましたが、アキレス腱の痛みへの効果や、かかとを上げる高さの記載は見当たりませんでした（2026年12月26日確認）。痛みの対策ではなく、普段の靴に使うインソールとしての仕様を比べてください。かかとを上げたい方は、かかと用の中敷き（ヒールリフト）を医師に相談して選ぶ方法があります。詳しい比較は<Link href="/ranking/" className="text-[#8a6a4f] underline font-medium">おすすめランキング</Link>もご覧ください。</p>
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
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/runway-cure-sole/" className="text-[#8a6a4f] underline">ランウェイキュアソール</Link></td><td className="p-3 border-b border-gray-200">足に直接履くタイプで、靴に敷く中敷きではありません。女性向けのM・L2サイズ展開。</td></tr>
                <tr><td className="p-3 font-medium"><Link href="/slim-up-insole/" className="text-[#8a6a4f] underline">スリムアップインソール</Link></td><td className="p-3">土踏まずをサポートする設計。素材はEVA・ポリエチレン。単品6,980円（税込・公式）。</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">学会の解説にある治療と、インソールの位置づけ</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">アキレス腱周囲炎では、安静を図る保存療法が基本とされ、再発予防としてふくらはぎの筋力アップやストレッチが挙げられています。アキレス腱付着部症では、靴の見直しと中敷き、アキレス腱のストレッチ、消炎鎮痛薬などの保存的治療を行い、重症の場合は手術も選択肢になります。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">中敷きは、こうした治療のうちの一つです。痛みがある間に自己判断でストレッチや運動を始めず、内容と時期は医師や理学療法士に相談してください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ヒールリフトとヒールカップの違い</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4"><strong>ヒールリフト</strong>は、かかとの下に入れて高さを足す中敷きです。ヒールの高い靴と同じく、かかとの位置を上げる目的で使います。靴が浅くなるため、履き口に余裕のある靴で試してください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4"><strong>ヒールカップ</strong>は、かかとを包み込む形のインソールや部品です。かかとの付け根が痛む方は、カップの縁や靴のかかと部分が痛む場所に触れないかを必ず確認してください。触れて痛む場合は使わず、医師に相談してください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">かかとの裏側が痛む場合は原因が異なることがあります。<Link href="/articles/heel-pain-insole/" className="text-[#8a6a4f] underline font-medium">かかとの痛み</Link>や<Link href="/articles/plantar-fasciitis/" className="text-[#8a6a4f] underline font-medium">足底筋膜炎</Link>の記事も参考にしてください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">痛みが続く・腫れがある場合は整形外科へ</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">アキレス腱まわりの痛みには、対処の異なる状態が含まれます。市販のインソールは治療の代わりにはなりません。次のような場合は自己判断で様子を見続けず、整形外科を受診してください。</p>
          <ul className="list-disc pl-6 space-y-2 mb-4 text-sm md:text-base text-gray-700 leading-relaxed">
            <li>痛みが数週間たっても引かない、またはだんだん強くなっている</li>
            <li>アキレス腱やその周囲に腫れ・熱感・しこりのような膨らみがある</li>
            <li>朝起きた直後や歩き始めのこわばり・痛みが毎日続く</li>
            <li>運動していない安静時にも痛む</li>
            <li>「ブチッ」という感覚とともに急な激痛が走った・つま先立ちができない（断裂の疑いがあるため、すぐに受診してください）</li>
          </ul>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">受診するときは、痛む場所、痛みが出る動作、普段の靴と使っているインソールを伝えると診察の参考になります。</p>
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
          <p className="text-white/90 text-sm mb-5">普段の靴に使うインソールの仕様・価格・口コミを一覧で比べられます。</p>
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
