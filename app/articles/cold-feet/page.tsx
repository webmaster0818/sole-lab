import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title: "冷え性対策とインソール｜足元の冷えの原因と選び方【公式で確かめられる範囲】",
  description: "足の冷えの一般的な原因と、冷え対策としてインソールを選ぶときの注意点を解説。ピットソール・ランウェイキュアソール・スリムアップインソールの公式に冷え・血行の効果の記載があるかも確認しました（2026年12月7日）。",
  alternates: { canonical: "https://sole-laboratory.com/articles/cold-feet/" },
  openGraph: { images: ["/og-default.png"], title: "冷え性対策とインソール｜足元の冷えの原因と選び方【公式で確かめられる範囲】", description: "足の冷えの一般的な原因と、冷え対策としてインソールを選ぶときの注意点を解説。", url: "https://sole-laboratory.com/articles/cold-feet/", type: "article" },
};

const structuredData = { "@context": "https://schema.org", "@type": "Article", image: "https://sole-laboratory.com/og-image.png", headline: "冷え性対策とインソール｜足元の冷えの原因と選び方【公式で確かめられる範囲】", description: "足の冷えの一般的な原因と、冷え対策としてインソールを選ぶときの注意点を解説。", author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" }, publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" }, datePublished: "2026-05-17", dateModified: "2026-12-07" };

const faqStructuredData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
  { "@type": "Question", name: "インソールで足の冷えは改善しますか？", acceptedAnswer: { "@type": "Answer", text: "当サイトで紹介している3商品（ピットソール・ランウェイキュアソール・スリムアップインソール）は、いずれも公式に冷えや冷え性への効果の記載がありません（2026年12月7日確認）。冷えを改善するとは言えません。スリムアップインソールの公式は、凹凸による刺激について「指圧代用器としての効果」と注記しています。冷えが続く場合は医療機関にご相談ください。" } },
  { "@type": "Question", name: "冷え性対策インソールの選び方のポイントは？", acceptedAnswer: { "@type": "Answer", text: "冷え性対策インソールは目的に応じて選ぶことをおすすめします。冬の冷気を和らげたい場合は、素材や断熱について製品の表示を確認して選んでください。保温性だけでなく通気性も大切で、蒸れて汗が冷えると足が冷える原因になります。窮屈にならないサイズを選ぶことも大切です。" } },
  { "@type": "Question", name: "足が冷える原因は何ですか？", acceptedAnswer: { "@type": "Answer", text: "冷えの原因は人によって異なります。一般には、運動不足、生活リズムの乱れ、きつい靴や靴下による締めつけ、冷たい床からの冷気などが挙げられます。病気が隠れていることもあるため、冷えが続く場合は医療機関にご相談ください。" } },
] };

const breadcrumbStructuredData = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
  { "@type": "ListItem", position: 1, name: "ホーム", item: "https://sole-laboratory.com" },
  { "@type": "ListItem", position: 2, name: "知識・コラム", item: "https://sole-laboratory.com/articles/" },
  { "@type": "ListItem", position: 3, name: "冷え性対策インソール", item: "https://sole-laboratory.com/articles/cold-feet/" },
] };

export default function ColdFeetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "冷え性対策インソール" }]} />

      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">冷え性 インソール 対策</p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4"><span className="text-[#8a6a4f]">冷え性対策</span>とインソール<br className="md:hidden" />原因と選び方</h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">足の冷えの一般的な原因と、冷え対策としてインソールを選ぶときの注意点をまとめました。<br className="hidden md:block" />当サイトで紹介している3商品の公式に、冷えへの効果の記載があるかも確認しています。</p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事の内容</p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li><a href="#cause" className="hover:text-[#8a6a4f] transition-colors">1. 足が冷える原因とメカニズム</a></li>
            <li><a href="#insole-types" className="hover:text-[#8a6a4f] transition-colors">2. 冷え性対策インソールの2つのアプローチ</a></li>
            <li><a href="#choose" className="hover:text-[#8a6a4f] transition-colors">3. 冷え性対策インソールの選び方</a></li>
            <li><a href="#blood-flow" className="hover:text-[#8a6a4f] transition-colors">4. 3商品の公式に冷えの記載はあるか</a></li>
            <li><a href="#daily-care" className="hover:text-[#8a6a4f] transition-colors">5. インソールと併用したい冷え性対策</a></li>
            <li><a href="#recommend" className="hover:text-[#8a6a4f] transition-colors">6. 当サイトで紹介しているインソール3商品</a></li>
            <li><a href="#faq" className="hover:text-[#8a6a4f] transition-colors">7. よくある質問（FAQ）</a></li>
            <li><a href="#summary" className="hover:text-[#8a6a4f] transition-colors">8. まとめ</a></li>
          </ol>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <section id="cause" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">足が冷える原因とメカニズム</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">足の冷えは単に気温が低いからだけではありません。一般的に挙げられる原因を整理します。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">ふくらはぎの筋ポンプ機能の低下</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">足は心臓から最も遠い位置にあり、血液を戻すためにはふくらはぎの筋肉による「ポンプ機能」が必要です。デスクワークや運動不足でふくらはぎの筋力が低下すると、このポンプ機能が弱まり、足先への血流が滞ります。結果として足が冷え、むくみも生じやすくなります。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">歩行姿勢の悪さと筋肉の偏り</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">正しい歩行では、ふくらはぎの筋肉が収縮と弛緩を繰り返し、血液を心臓に送り返します。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">自律神経の乱れ</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">ストレスや不規則な生活により自律神経が乱れると、末梢血管が過度に収縮し、足先への血流が減少します。手足の冷えは自律神経の乱れのサインでもあります。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">地面からの冷気</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">冬場のコンクリートやタイルの床は非常に冷たく、靴底を通じて足裏の熱を奪います。薄い靴底の靴やインソールのない靴では、地面からの冷気を遮断できず、足が直接冷やされます。靴底やインソールの断熱について、製品の表示を確認するのも一つの方法です。</p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4"><p className="text-sm text-gray-700 leading-relaxed"><span className="font-bold text-amber-700">ポイント：</span>冷えの原因は人によって異なり、病気が隠れていることもあります。冷えが続く・強い場合は、インソールで済ませずに医療機関にご相談ください。</p></div>
        </section>

        <section id="insole-types" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">冷え性対策インソールの2つのアプローチ</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">冷え対策をうたうインソールには、主に次の2つの考え方があります。どちらも製品ごとに表示が異なるため、購入前に製品の説明で確認してください。</p>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">アプローチ1：保温・断熱タイプ</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">ウール、アルミ蒸着フィルム、発泡素材などを使用し、地面からの冷気を遮断しつつ足の熱を逃がさない設計です。製品によって素材と構造が異なります。</p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li className="flex items-start gap-2"><span className="text-green-600 font-bold">+</span><span>素材・断熱の表示で選べる</span></li>
              <li className="flex items-start gap-2"><span className="text-green-600 font-bold">+</span><span>冬場の冷たい床・地面からの冷気対策に向く</span></li>
              <li className="flex items-start gap-2"><span className="text-red-600 font-bold">-</span><span>冷えの原因そのものを治すものではない</span></li>
              <li className="flex items-start gap-2"><span className="text-red-600 font-bold">-</span><span>暖かい季節には蒸れの原因になる</span></li>
            </ul>
          </div>

          <div className="bg-white border-2 border-[#8a6a4f] rounded-xl p-5 md:p-6 mb-6 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">アプローチ2：足裏のアーチを支えるタイプ</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">アーチサポートで足裏を支える設計のインソールです。冷えへの効果をうたうかどうかは製品によって異なり、当サイトで紹介している3商品の公式には冷えへの効果の記載がありません（下の4章）。</p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li className="flex items-start gap-2"><span className="text-green-600 font-bold">+</span><span>季節を問わず使える製品が多い</span></li>
                            <li className="flex items-start gap-2"><span className="text-red-600 font-bold">-</span><span>保温素材の製品ではないものが多い</span></li>
              <li className="flex items-start gap-2"><span className="text-red-600 font-bold">-</span><span>冷えへの効果は製品の表示で確認が必要</span></li>
            </ul>
          </div>
        </section>

        <section id="choose" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">冷え性対策インソールの選び方</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3"><span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">1</span><h3 className="text-base md:text-lg font-bold text-gray-900">目的と製品の表示を照らし合わせる</h3></div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">冷えへの効果を期待して選ぶ場合は、その製品の公式に冷えや保温についての記載があるかを確認してください。記載がない製品で冷えの改善を期待するのはおすすめしません。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3"><span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">2</span><h3 className="text-base md:text-lg font-bold text-gray-900">通気性を確保する</h3></div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">保温を重視するあまり通気性を犠牲にすると、汗が蒸発せずに足を冷やす原因になります。「汗冷え」は冷え性を悪化させる大きな要因です。吸湿速乾性のある素材が使われているインソールを選ぶことをおすすめします。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3"><span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">3</span><h3 className="text-base md:text-lg font-bold text-gray-900">圧迫しないサイズを選ぶ</h3></div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">インソールを入れることで靴内部が窮屈になると、血管が圧迫されて逆に血行が悪化します。インソールを入れた状態で足指が自由に動き、窮屈さを感じないことが重要です。必要に応じて靴のサイズを見直してください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3"><span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">4</span><h3 className="text-base md:text-lg font-bold text-gray-900">季節に応じて使い分ける</h3></div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">冬場は保温素材のもの、春夏は通気性のよいものと、季節で使い分けるのも一つの方法です。</p>
            </div>
          </div>
        </section>

        <section id="blood-flow" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">3商品の公式に冷えの記載はあるか</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">当サイトで紹介している3商品の公式ページを確認しました（2026年12月7日）。<strong>3商品とも、冷えや冷え性への効果の記載はありません。</strong></p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-200">
              <thead><tr className="bg-gray-50"><th className="border border-gray-200 p-2 text-left">商品</th><th className="border border-gray-200 p-2 text-left">公式の記載（冷え・血行に関するもの）</th></tr></thead>
              <tbody>
                <tr><td className="border border-gray-200 p-2">ピットソール</td><td className="border border-gray-200 p-2">冷え・血行・血流の記載なし（BACCHUS ONLINE SHOP 商品ページ）</td></tr>
                <tr><td className="border border-gray-200 p-2">ランウェイキュアソール</td><td className="border border-gray-200 p-2">冷え・血行・血流の記載なし（FLORe 公式ブランドページ）</td></tr>
                <tr><td className="border border-gray-200 p-2">スリムアップインソール</td><td className="border border-gray-200 p-2">「アーチプッシュアップ」について「凹凸による刺激が指圧効果となり血行をよくします。」と記載し、「※1 指圧代用器としての効果」と注記。冷え・冷え性の記載なし（ロッピング公式ショップ 一番星 商品ページ）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">スリムアップインソールの記載は、公式の注記のとおり指圧代用器としての効果の範囲の説明です。冷えを改善するという記載ではありません。冷えが続く場合や強い場合は、医療機関にご相談ください。</p>
          <p className="text-xs text-gray-500">出典：<a href="https://bacchus-inc.jp/shop/products/N-PITSOLE-S_ec" target="_blank" rel="noopener noreferrer" className="underline">BACCHUS ONLINE SHOP</a>／<a href="https://www.flore-inc.co.jp/brand/runwaycuresole/" target="_blank" rel="noopener noreferrer" className="underline">FLORe 公式</a>／<a href="https://ichiban-boshi.com/shop/products/B_sui_s" target="_blank" rel="noopener noreferrer" className="underline">ロッピング公式ショップ 一番星</a>（いずれも2026年12月7日確認）</p>
        </section>

        <section id="daily-care" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソールと併用したい冷え性対策</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">ふくらはぎのストレッチとマッサージ</h3><p className="text-sm text-gray-700 leading-relaxed">壁に手をついてふくらはぎを伸ばすストレッチや、入浴後に下から上へのマッサージを取り入れる方法があります。</p></div>
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">足指グーパー運動</h3><p className="text-sm text-gray-700 leading-relaxed">足指を大きく開いて（パー）閉じる（グー）運動は、デスクワーク中でも靴を脱いで行えます。</p></div>
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">ウォーキングの習慣化</h3><p className="text-sm text-gray-700 leading-relaxed">体を動かす習慣として、無理のない範囲でウォーキングを取り入れる方法があります。<Link href="/articles/effective-walking/" className="text-[#8a6a4f] hover:underline">効果的なウォーキング方法</Link>を参考に、正しい歩き方を意識して行ってください。</p></div>
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">入浴で深部体温を上げる</h3><p className="text-sm text-gray-700 leading-relaxed">シャワーだけで済ませず、湯船に浸かって体を温める方法があります。湯温や時間は体調に合わせてください。</p></div>
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">靴下の選び方</h3><p className="text-sm text-gray-700 leading-relaxed">きつい靴下で足を締めつけないようにしてください。着圧ソックスを使う場合は、製品の表示と使い方を確認してください。</p></div>
          </div>
        </section>

        <section id="recommend" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">当サイトで紹介しているインソール3商品</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">いずれも公式に冷えへの効果の記載はありません。冷え対策として選ぶ製品ではないことを前提に、公式で確かめられる特徴だけを載せます。</p>

          <div className="bg-white border-2 border-[#8a6a4f] rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">3点サポート</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ピットソール（Pitsole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">拇趾球・小趾球・踵骨の3点で足裏を支える構造のインソールです。サイズは公式の4サイズ（XS〜L）です。冷え・血行への効果の記載は公式にありません。</p>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>3点で足裏を支える構造</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>公式の4サイズ（XS〜L）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>冷え・血行の記載は公式になし</span></li>
            </ul>
            <Link href="/pitsole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ピットソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">美姿勢サポート</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ランウェイキュアソール（RUNWAY CURE SOLE）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">公式は美姿勢サポートのインソールとして案内しています。サイズはM・Lの2サイズです。冷え・血行への効果の記載は公式にありません。</p>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>美姿勢サポートのインソール（公式の案内）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>冷え・血行の記載は公式になし</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>M・Lの2サイズ・女性向け</span></li>
            </ul>
            <Link href="/runway-cure-sole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ランウェイキュアソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">指圧代用器としての効果</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">スリムアップインソール（Slim Up Insole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">公式は美容整体師「井上剛志監修」と表示しています。「アーチプッシュアップ」の凹凸について「指圧効果となり血行をよくします」と記載し、「指圧代用器としての効果」と注記しています。冷え・冷え性の記載は公式にありません。</p>
            <SupervisorSource className="mb-3" />
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>美容整体師「井上剛志監修」（公式表示）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>凹凸の刺激は「指圧代用器としての効果」（公式の注記）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>冷え・冷え性の記載は公式になし</span></li>
            </ul>
            <Link href="/slim-up-insole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">スリムアップインソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-lg p-4"><p className="text-sm text-gray-700 leading-relaxed">3商品の料金・機能・口コミを一覧で比較したい方は<Link href="/ranking/" className="text-[#8a6a4f] font-bold hover:underline">おすすめランキングページ</Link>をご覧ください。</p></div>
        </section>

        <section id="faq" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">よくある質問（FAQ）</h2>
          <div className="space-y-4">
            <details className="group bg-white border border-gray-200 rounded-lg"><summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">インソールで足の冷えは改善しますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary><div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">当サイトで紹介している3商品は、いずれも公式に冷えや冷え性への効果の記載がありません（2026年12月7日確認）。冷えを改善するとは言えません。冷えが続く場合は医療機関にご相談ください。</div></details>
            <details className="group bg-white border border-gray-200 rounded-lg"><summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">冷え性対策インソールの選び方のポイントは？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary><div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">冬の冷気を和らげたい場合は、素材や断熱について製品の表示を確認してください。通気性も大切で、蒸れて汗が冷えると足が冷える原因になります。</div></details>
            <details className="group bg-white border border-gray-200 rounded-lg"><summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">足が冷える原因は何ですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary><div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">冷えの原因は人によって異なります。一般には、運動不足、生活リズムの乱れ、きつい靴や靴下による締めつけ、冷たい床からの冷気などが挙げられます。冷えが続く場合は医療機関にご相談ください。</div></details>
          </div>
        </section>

        <section id="summary" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">まとめ</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">足の冷えの原因は人によって異なります。冷え対策としてインソールを選ぶときは、その製品の公式に冷えや保温についての記載があるかを確認してください。当サイトで紹介している3商品の公式には、冷えへの効果の記載はありません。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">冷えが続く・強い場合は、インソールで済ませずに医療機関にご相談ください。</p>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 mb-6">
            <p className="text-sm font-bold text-gray-900 mb-3">当サイトで紹介しているインソール（公式に冷えの記載なし）</p>
            <ul className="text-sm text-gray-700 space-y-2">
              <li><Link href="/pitsole/" className="text-[#8a6a4f] font-bold hover:underline">ピットソール</Link>：3点で足裏を支える構造。公式の4サイズ（XS〜L）。</li>
              <li><Link href="/runway-cure-sole/" className="text-[#8a6a4f] font-bold hover:underline">ランウェイキュアソール</Link>：美姿勢サポートのインソール（公式の案内）。M・Lの2サイズ。</li>
              <li><Link href="/slim-up-insole/" className="text-[#8a6a4f] font-bold hover:underline">スリムアップインソール</Link>：美容整体師「井上剛志監修」（公式表示）。</li>
            </ul>
          </div>
          <div className="text-center"><Link href="/ranking/" className="inline-block bg-[#8a6a4f] text-white font-bold text-sm md:text-base px-8 py-3 rounded-full hover:bg-[#8a6a4f] transition-colors shadow-md">3商品の詳細比較ランキングを見る</Link></div>
        </section>
      </article>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/effective-walking/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">効果的なウォーキング方法</p></Link>
            <Link href="/articles/standing-work/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">立ち仕事のインソール対策</p></Link>
            <Link href="/articles/walking-diet/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">ウォーキングダイエット</p></Link>
            <Link href="/ranking/" className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50"><p className="text-sm font-semibold text-[#8a6a4f]">おすすめダイエットインソール3選を見る</p></Link>
          </div>
        </div>
      </section>
    </>
  );
}
