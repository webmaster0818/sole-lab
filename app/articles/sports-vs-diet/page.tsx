import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "スポーツインソールとダイエットインソールの違い｜使う場面・靴・確認する表示",
  description: "スポーツ用とダイエット用のインソールは、使う場面と選ぶ基準が違います。当サイトで紹介する3商品の公式サイトの記載をもとに、想定している使い方、履ける靴、運動時の注意点を整理しました。",
  alternates: { canonical: "https://sole-laboratory.com/articles/sports-vs-diet/" },
  openGraph: { images: ["/og-default.png"], title: "スポーツインソールとダイエットインソールの違い｜使う場面・靴・確認する表示", description: "スポーツ用とダイエット用のインソールは、使う場面と選ぶ基準が違います。当サイトで紹介する3商品の公式サイトの記載をもとに、想定している使い方、履ける靴、運動時の注意点を整理しました。", url: "https://sole-laboratory.com/articles/sports-vs-diet/", type: "article" },
};

const structuredData = { "@context": "https://schema.org", "@type": "Article", image: "https://sole-laboratory.com/og-image.png", headline: "スポーツインソールとダイエットインソールの違い｜使う場面・靴・確認する表示", description: "スポーツ用とダイエット用のインソールは、使う場面と選ぶ基準が違います。当サイトで紹介する3商品の公式サイトの記載をもとに、想定している使い方、履ける靴、運動時の注意点を整理しました。", author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" }, publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" }, datePublished: "2026-05-17", dateModified: "2026-12-26" };

const faqs = [
  { q: "スポーツインソールとダイエットインソールの一番の違いは何ですか？", a: "想定している使い方です。スポーツ用は、競技の動きや競技用シューズに合わせて選びます。ダイエット用として売られている商品は、普段の靴に入れて歩く使い方が中心です。どちらも、入れるだけで体重が減ったりけがを防げたりするものではありません。" },
  { q: "ダイエットインソールで運動しても大丈夫ですか？", a: "商品によって案内が違います。ランウェイキュアソールの公式通販は「素足感覚で、おうちでもヨガでも」と案内しています。ピットソールの公式ショップが挙げる用途は「通勤・普段履き」で、長く歩く日には別の商品（Pitsole Plus）を案内しています（2026年12月26日確認）。ランニングや球技で使ったときの性能は、3商品とも公式サイトで数値を確認できません。競技で使うなら、その競技用の製品を選んでください。" },
  { q: "スポーツインソールにダイエット効果はありますか？", a: "インソールだけで体重が減ることを示すデータは、当サイトでは確認できていません。運動や食事の習慣と分けて考え、足に合うか、動きやすいかで選んでください。" },
  { q: "兼用できるインソールはありますか？", a: "形とサイズが合えば、別の靴に入れ替えて使うことはできます。靴ごとに中敷きの形と厚さが違うため、入れ替えるたびに、つま先の余裕とかかとの浮きを確かめてください。競技用シューズは、メーカーが中敷きの交換を認めているかも確認が必要です。" },
  { q: "初めて買う場合、どちらを選べばよいですか？", a: "使う時間が長い靴に合わせて選んでください。通勤や買い物の靴で使うなら、普段の靴用の商品が候補です。部活やランニングで使うなら、競技用のインソールをスポーツ用品店で試すほうが合わせやすくなります。" },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const breadcrumbStructuredData = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
  { "@type": "ListItem", position: 1, name: "ホーム", item: "https://sole-laboratory.com" },
  { "@type": "ListItem", position: 2, name: "知識・コラム", item: "https://sole-laboratory.com/articles/" },
  { "@type": "ListItem", position: 3, name: "スポーツ vs ダイエットインソール", item: "https://sole-laboratory.com/articles/sports-vs-diet/" },
] };

export default function SportsVsDietPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "スポーツ vs ダイエットインソール" }]} />

      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">スポーツインソール ダイエットインソール 違い</p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">スポーツインソール<br className="md:hidden" /><span className="text-[#8a6a4f]">vs</span> ダイエットインソール</h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">スポーツ用は競技用シューズ、ダイエット用は普段の靴で使う商品が中心です。名前だけでは性能を判断できないため、公式サイトの記載から、使う場面と履ける靴を確認します。（2026年12月26日更新）</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事の内容</p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li><a href="#difference" className="hover:text-[#8a6a4f] transition-colors">1. スポーツインソールとダイエットインソールの違い</a></li>
            <li><a href="#sports" className="hover:text-[#8a6a4f] transition-colors">2. スポーツインソールを選ぶときに見ること</a></li>
            <li><a href="#diet" className="hover:text-[#8a6a4f] transition-colors">3. ダイエットインソールを選ぶときに見ること</a></li>
            <li><a href="#comparison" className="hover:text-[#8a6a4f] transition-colors">4. 3商品の公式サイトで確認できる使い方</a></li>
            <li><a href="#how-to-choose" className="hover:text-[#8a6a4f] transition-colors">5. 使う靴から選ぶ</a></li>
            <li><a href="#faq" className="hover:text-[#8a6a4f] transition-colors">6. よくある質問（FAQ）</a></li>
            <li><a href="#summary" className="hover:text-[#8a6a4f] transition-colors">7. 使う場面と靴を先に決める</a></li>
          </ol>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <section id="difference" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">スポーツインソールとダイエットインソールの違い</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">2つを分けるのは、使う場面と、選ぶときに見る表示です。「スポーツ用」「ダイエット用」という呼び方に決まった規格はなく、名前だけでは性能を判断できません。商品ごとに、想定している使い方と履ける靴を確認します。</p>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border-collapse min-w-[640px]">
              <thead><tr className="bg-gray-100"><th className="border border-gray-200 px-3 py-2 text-left font-bold">項目</th><th className="border border-gray-200 px-3 py-2 text-left font-bold">スポーツ用</th><th className="border border-gray-200 px-3 py-2 text-left font-bold">ダイエット用</th></tr></thead>
              <tbody>
                <tr><td className="border border-gray-200 px-3 py-2">使う場面</td><td className="border border-gray-200 px-3 py-2">ランニング、球技、部活など</td><td className="border border-gray-200 px-3 py-2">通勤、買い物、散歩など普段の歩行</td></tr>
                <tr><td className="border border-gray-200 px-3 py-2">入れる靴</td><td className="border border-gray-200 px-3 py-2">競技用シューズ</td><td className="border border-gray-200 px-3 py-2">スニーカーなど普段の靴。足に直接履く形の商品もある</td></tr>
                <tr><td className="border border-gray-200 px-3 py-2">選ぶ基準</td><td className="border border-gray-200 px-3 py-2">競技に対応しているか、靴に収まる厚さか</td><td className="border border-gray-200 px-3 py-2">サイズ、履ける靴、手入れ、価格</td></tr>
                <tr><td className="border border-gray-200 px-3 py-2">確かめたい表示</td><td className="border border-gray-200 px-3 py-2">対応する競技、交換できる靴の条件</td><td className="border border-gray-200 px-3 py-2">サイズ表、返品・交換の条件、医療機器かどうか</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="sports" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">スポーツインソールを選ぶときに見ること</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">競技用のインソールは、靴と競技の組み合わせで選びます。次の3点を、商品の公式サイトか店頭で確認してください。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">対応する競技</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">走る、跳ぶ、急に止まるなど、動きは競技によって違います。商品説明に、使う競技の名前があるかを見ます。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">靴に収まる厚さ</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">元の中敷きを外して入れるのか、重ねて入れるのかで、靴の中の余裕が変わります。履いて立ったときに、つま先が当たらず、かかとが浮かないことを確かめます。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">靴のメーカーの条件</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">競技用シューズや安全靴には、中敷きの交換に条件があるものがあります。安全靴の条件は<Link href="/articles/safety-shoes-insole/" className="text-[#8a6a4f] underline">安全靴の中敷きの記事</Link>で説明しています。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">痛みがある場合は、インソールを替える前に整形外科で相談してください。当サイトでは、インソールによるけがの予防や痛みの改善を示す情報を、紹介している商品の公式サイトで確認できていません。</p>
        </section>

        <section id="diet" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ダイエットインソールを選ぶときに見ること</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">ダイエットインソールは、普段の靴で歩くときに使う商品です。入れるだけで体重が減ることはありません。当サイトで紹介する3商品の公式サイトにも、インソールだけで痩せることを示すデータは掲載されていません。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">ピットソールの公式ショップは「医療機器ではありません。足に痛みや疾患がある場合は、専門機関にご相談のうえご使用ください。」と案内しています（2026年12月26日確認）。歩く習慣を続けるための道具の1つとして選んでください。<Link href="/articles/walking-diet/" className="text-[#8a6a4f] underline">ウォーキングとインソールの記事</Link>で、歩く時間の目安も紹介しています。</p>
        </section>

        <section id="comparison" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">3商品の公式サイトで確認できる使い方</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">当サイトで紹介している3商品は、いずれも、公式サイトで競技専用とは案内されていません。公式サイトが挙げている使用シーンと、靴への入れ方を並べました。</p>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border-collapse min-w-[720px]">
              <thead><tr className="bg-gray-100"><th className="border border-gray-200 px-3 py-2 text-left font-bold">商品</th><th className="border border-gray-200 px-3 py-2 text-left font-bold">公式が挙げる使用シーン</th><th className="border border-gray-200 px-3 py-2 text-left font-bold">使い方</th><th className="border border-gray-200 px-3 py-2 text-left font-bold">サイズ</th></tr></thead>
              <tbody>
                <tr><td className="border border-gray-200 px-3 py-2"><Link href="/pitsole/" className="text-[#8a6a4f] underline">ピットソール</Link></td><td className="border border-gray-200 px-3 py-2">通勤・普段履き（スニーカー・パンプス）</td><td className="border border-gray-200 px-3 py-2">靴の中敷きと入れ替える</td><td className="border border-gray-200 px-3 py-2">XS〜L（21.0〜27.5cm）</td></tr>
                <tr><td className="border border-gray-200 px-3 py-2"><Link href="/runway-cure-sole/" className="text-[#8a6a4f] underline">ランウェイキュアソール</Link></td><td className="border border-gray-200 px-3 py-2">「素足感覚で、おうちでもヨガでも」</td><td className="border border-gray-200 px-3 py-2">足に直接履く。屋外では靴を履く</td><td className="border border-gray-200 px-3 py-2">M・L（22.5〜25.0cm）</td></tr>
                <tr><td className="border border-gray-200 px-3 py-2"><Link href="/slim-up-insole/" className="text-[#8a6a4f] underline">スリムアップインソール</Link></td><td className="border border-gray-200 px-3 py-2">使用シーンの一覧はなし。「靴に入れて履くだけ」と案内</td><td className="border border-gray-200 px-3 py-2">靴に合わせてカットして入れる</td><td className="border border-gray-200 px-3 py-2">S・M（23.0〜26.5cm）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-6">出典：<a href="https://bacchus-inc.jp/shop/products/N-PITSOLE-S_ec" target="_blank" rel="noopener noreferrer" className="underline">BACCHUS ONLINE SHOP</a>／<a href="https://runway-official.jp/" target="_blank" rel="noopener noreferrer" className="underline">ランウェイ 公式通販</a>・<a href="https://runway-official.jp/shop/products/rcs1_m_shop" target="_blank" rel="noopener noreferrer" className="underline">商品ページ</a>／<a href="https://ichiban-boshi.com/shop/products/B_sui_s" target="_blank" rel="noopener noreferrer" className="underline">一番星</a>（2026年12月26日確認）</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">ランニングや球技で使ったときの衝撃吸収や安定性は、3商品とも公式サイトに数値の記載がありません。競技で使う目的なら、競技用の製品から選ぶほうが確実です。</p>
        </section>

        <section id="how-to-choose" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">使う靴から選ぶ</h2>
          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">競技用のインソールが合う人</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">部活やランニングなど、競技用シューズで使う人です。靴を持ってスポーツ用品店へ行き、実際に入れて動いてから選びます。</p>
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">普段の靴用の商品が合う人</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">通勤や買い物の靴で使いたい人です。サイズ、手入れの方法、返品・交換の条件を比べて選びます。</p>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">両方で使いたい場合は、靴ごとに用意すると、入れ替えの手間と、ずれたまま履く失敗を減らせます。3商品の価格と口コミの件数は<Link href="/ranking/" className="text-[#8a6a4f] underline">ダイエットインソールの比較ページ</Link>にまとめています。</p>
        </section>

        <section id="faq" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">よくある質問（FAQ）</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group bg-white border border-gray-200 rounded-lg"><summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">{f.q}</summary><div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">{f.a}</div></details>
            ))}
          </div>
        </section>

        <section id="summary" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">使う場面と靴を先に決める</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">競技用シューズで使うなら競技用、普段の靴で歩くときに使うなら普段の靴用の商品から選びます。「ダイエット用」という名前でも、痩せる効果が確かめられているわけではありません。サイズと履ける靴、返品・交換の条件を公式サイトで確認してから購入してください。</p>
        </section>
      </article>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/running-insole/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">ランニング用インソールおすすめ</p></Link>
            <Link href="/articles/walking-diet/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">ウォーキングダイエットとインソール</p></Link>
            <Link href="/articles/diet-mechanism/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">インソールダイエットの仕組み</p></Link>
            <Link href="/ranking/" className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50"><p className="text-sm font-semibold text-[#8a6a4f]">おすすめダイエットインソール3選を見る</p></Link>
          </div>
        </div>
      </section>
    </>
  );
}
