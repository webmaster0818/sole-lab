import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SafetyShoeNotice from "../../components/SafetyShoeNotice";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "工場の立ち仕事のインソールの選び方｜安全靴に入れる前の注意点",
  description:
    "コンクリート床で立ちっぱなしの工場勤務・ライン作業の方へ。安全靴の中敷きを替えるときのJISの決まり、職場環境別の確認点、足の疲れをためない工夫を出典つきで解説。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/factory-work-insole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "工場の立ち仕事のインソールの選び方｜安全靴に入れる前の注意点",
  description:
    "コンクリート床で立ちっぱなしの工場勤務・ライン作業の方へ。安全靴の中敷きを替えるときのJISの決まり、職場環境別の確認点、足の疲れをためない工夫を出典つきで解説。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-06-05",
  dateModified: "2026-12-25",
};

const faqs = [{"q": "安全靴にインソールを入れても大丈夫ですか？", "a": "JIS規格の安全靴は、中敷きの交換を同じ靴メーカーが供給する同等のものに限ると、取扱説明書で警告することになっています（出典：日本安全靴工業会の資料・2026年12月25日確認）。市販のインソールを入れる前に、靴のメーカーと職場の安全担当者に確認してください。"}, {"q": "静電気対策の安全靴にインソールを入れても大丈夫ですか？", "a": "中敷きを替えると、静電気帯電防止の性能が妨げられるおそれがあります。交換は同じ靴メーカーが供給する同等のものに限るとされています（出典：日本安全靴工業会の資料・2026年12月25日確認）。指定品以外は入れず、職場の安全担当者に確認してください。"}, {"q": "コンクリート床の足の疲れに効きますか？", "a": "感じ方には個人差があり、効果を保証するものではありません。痛みが続く場合は整形外科にご相談ください。"}, {"q": "どのくらいで交換すべきですか？", "a": "交換の時期は、靴のメーカーと中敷きのメーカーの案内に従ってください。クッションが戻らない、左右で沈み方が違う、表面が破れているときは、早めに状態を確認してください。"}, {"q": "サイズが合わない場合はどうすればいいですか？", "a": "安全靴の中敷きは、同じ靴メーカーの交換用を靴のサイズに合わせて選んでください。安全靴以外の靴で使うカット対応のインソールは、元の中敷きを型紙にして、つま先側を少しずつ切って合わせます。"}, {"q": "冷凍倉庫や寒い職場の防寒長靴にも使えますか？", "a": "先芯の入った防寒長靴は、安全靴と同じように靴のメーカーと職場に確認してください。先芯のない長靴では、厚手の靴下と重ねると窮屈になりやすいので、実際に履く靴下を着けて余裕をご確認ください。"}];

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
    { "@type": "ListItem", position: 3, name: "工場の立ち仕事", item: "https://sole-laboratory.com/articles/factory-work-insole/" },
  ],
};

const points = [{"t": "履いている靴の種類を確かめる", "b": "安全靴やJIS規格の作業靴か、普通のスニーカーなどかで、できることが変わります。靴の表示と取扱説明書で、JIS規格の靴かどうかを先に確認してください。"}, {"t": "安全靴なら同じ靴メーカーの中敷きから探す", "b": "JIS規格の安全靴は、同じ靴メーカーが供給する同等の中敷きに限って交換します。へたっているときは、純正の交換用中敷きに替えることから始めてください。"}, {"t": "靴の指定がなければ厚みとフィットで選ぶ", "b": "靴の指定がない職場では、元の中敷きを外せるか、つま先に余裕が残るかを確かめて選びます。硬い床ではクッション性、長く立つ作業では土踏まずの支えも見比べてください。"}];
const related = [{"href": "/articles/standing-work/", "label": "立ち仕事のインソール"}, {"href": "/articles/cheap-insole/", "label": "コスパの良いインソール"}, {"href": "/articles/security-guard-insole/", "label": "警備員のインソール"}, {"href": "/articles/safety-shoes-insole/", "label": "安全靴のインソール"}, {"href": "/articles/warehouse-work-insole/", "label": "倉庫作業のインソール"}, {"href": "/articles/nurse-insole/", "label": "看護師のインソール"}];

export default function FactoryWorkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "記事一覧", href: "/articles/" }, { label: "工場の立ち仕事" }]} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-block bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">用途・シーン別</span>
            <time dateTime="2026-06-05" className="text-xs text-gray-500">2026年6月5日</time>
          </div>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">工場の立ち仕事のインソールの選び方｜安全靴に入れる前の注意点</h1>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">コンクリートの硬い床でライン作業や立ち仕事を続ける工場勤務。安全靴の薄い中敷きでは、足裏に衝撃が直に伝わって疲れがたまりがちです。ただし、JIS規格の安全靴は中敷きを自由に替えられません。職場の靴に合わせた選び方を整理します。</p>
        </header>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-10">
          <p className="font-bold text-[#8a6a4f] text-sm mb-2">この記事の結論</p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">安全靴を履く職場では、中敷きは同じ靴メーカーの同等品に替えるのが決まりです。靴の指定がない職場では、クッション性・土踏まずの支え・つま先の余裕の3点で選びます。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">安全靴の中敷きを替える前に</h2>
          <SafetyShoeNotice />
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">工場の立ち仕事で足が疲れる理由</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">工場やライン作業では、コンクリートなど非常に硬い床の上で長時間立ち続けることが多く、足裏への衝撃が蓄積しやすい環境です。本来であれば歩くたびに足裏のアーチや関節がクッションの役割を果たしますが、ほとんど動かずに同じ姿勢で立ち続けると、足の同じ部分に負担が集中し続けます。これが立ち仕事特有の疲れやすさの一因と一般に考えられています。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">さらに安全靴は中敷きが薄く硬いことが多く、クッション性が不足しがちです。床から伝わる衝撃を吸収する余地が少ないため、足裏やかかと、すね、ふくらはぎ、さらには腰にまで張りや重だるさを感じる人もいます。床がコンクリートやタイルのように硬いほど、また勤務時間が長いほど、その負担は大きくなりやすい傾向があります。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">同じ姿勢を長く続けないことも大切です。厚生労働省の指針にある立ち仕事の対策は、<Link href="/articles/standing-work/" className="text-[#8a6a4f] underline font-medium">立ち仕事のインソール</Link>で紹介しています。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">工場の立ち仕事の選び方3つのポイント</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">最初に、職場で履く靴が安全靴かどうかを確かめます。安全靴の場合と、それ以外の靴の場合で選び方が分かれます。</p>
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
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">当サイトで紹介している3商品は安全靴で使えるか</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">当サイトで紹介しているピットソール・ランウェイキュアソール・スリムアップインソールは、公式サイトに安全靴で使えるという記載が見つかりませんでした（2026年12月25日確認）。ピットソールは「中敷きを取り外せるスニーカー・パンプス・革靴」を推奨しています。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">安全靴用としてはおすすめしていません。通勤や普段の靴で使うインソールを探している方は、<Link href="/ranking/" className="text-[#8a6a4f] underline font-medium">おすすめランキング</Link>で3商品の価格とレビューを比べられます。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">立ち仕事8時間の疲れをためない工夫</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">8時間の勤務では、一歩ごとの小さな負担よりも「同じ場所に立ち続けることによる蓄積」が疲労の中心になります。まず、かかとが靴の中で浮かないようにしてください。休憩のタイミングで靴ひもやマジックテープを締め直し、中敷きが靴の中で前後にずれていないかを確かめてください。休憩中に足首を回す・つま先立ちを数回するなど、同じ姿勢を断ち切る小さな動きを挟むのも、立ち仕事の一般的な疲労対策としてよく挙げられます。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">中敷きを押しても戻りが鈍い、かかとだけ深く沈むといった変化があれば、交換を考える時期です。安全靴の場合は、同じ靴メーカーの交換用中敷きがあるかを確認してください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">職場環境別の選び方（一般論）</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">ひと口に工場勤務といっても、床の硬さ・温度・履く靴の種類によってインソールに求める性質は変わります。ここでは環境別の一般的な考え方を整理します。</p>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">コンクリート床のライン・組立作業</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">安全靴の指定があれば、中敷きは同じ靴メーカーの同等品から選びます。指定がなければ、クッション性と、かかとのへたりにくさを見比べてください。足元に敷く作業用マットを使えるか、職場に相談する方法もあります。</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">冷凍・冷蔵倉庫や防寒長靴の職場</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">長靴は中が広く足が動きやすいため、フィットを整えるためにインソールを使う人もいます。先芯の入った長靴は、安全靴と同じ確認が必要です。厚手の靴下と併用すると窮屈になりやすいので、実際に履く靴下を着けて余裕をご確認ください。低温では素材が硬く感じられることもあります。</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">クリーンルーム・静電気対策が必要な職場</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">静電気帯電防止靴や指定シューズがある職場では、中敷きを替えると静電気帯電防止の性能が妨げられるおそれがあります。自己判断で入れ替えず、職場の安全規定とメーカーの案内を先に確認してください。</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">油や水で床が濡れやすい職場</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">靴内が蒸れたり水分が入りやすい環境では、インソールが湿ったままだとへたりや臭いが進みやすくなります。勤務後に取り出して乾かす、傷みが見えたら早めに交換するなど、手入れと交換サイクルを短めに意識してください。</p>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">どのタイプが自分の足に合うか迷う場合は、<Link href="/diagnosis/" className="text-[#8a6a4f] underline font-medium">6つの質問で相性がわかるタイプ診断</Link>も参考にしてください。立ち仕事全般の対策は<Link href="/articles/standing-work/" className="text-[#8a6a4f] underline font-medium">立ち仕事のインソール</Link>でも詳しく解説しています。</p>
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
          <p className="text-white/90 text-sm mb-5">通勤や普段の靴で使うインソールは、価格とレビューで比べられます。</p>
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
      <ThemeArticles current="/articles/factory-work-insole/" />
    </>
  );
}
