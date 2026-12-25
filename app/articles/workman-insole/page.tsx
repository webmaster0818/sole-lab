import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "ワークマンのインソールはダイエットに使える？【2026年】特徴と比較",
  description:
    "ワークマン公式オンラインストアのインソールを価格順に一覧化（580〜980円・2026年12月25日確認）。歩く姿勢に触れた980円の2商品の特徴とサイズ、ダイエット向けインソールとの違いを整理します。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/workman-insole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "ワークマンのインソールはダイエットに使える？特徴と専用品との違い",
  description:
    "ワークマン公式オンラインストアのインソールを価格順に一覧化（580〜980円・2026年12月25日確認）。歩く姿勢に触れた980円の2商品の特徴とサイズ、ダイエット向けインソールとの違いを整理します。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-06-05",
  dateModified: "2026-12-25",
};

const faqs = [{"q": "ワークマンのインソールでダイエットできますか？", "a": "公式オンラインストアの商品説明には、ダイエットや体重についての記載はありません（2026年12月25日確認）。980円のマッスルブースターインソールには「バランスを保つことで歩きやすい姿勢に導く」という説明があります。歩きやすさのために使い、体重は歩く量や食事とあわせて考えてください。"}, {"q": "マッスルブースターインソールと立方骨インソールはどちらがよいですか？", "a": "価格はどちらも980円、サイズの目安も同じです。公式の説明では、マッスルブースター（AWK002）のほうがクッションに優れ、抗菌・消臭機能があります。立方骨インソール（AWK001）は、作業現場などで働く方向けのほどよいクッション性と説明されています。"}, {"q": "ワークマンのインソールはいくらですか？", "a": "公式オンラインストアの一覧では、1足580円から980円でした（2026年12月25日確認・13商品）。在庫は店舗によって異なるため、商品ページの「店舗の在庫を確認する」から調べてください。"}, {"q": "足が23cmや24cmでも使えますか？", "a": "マッスルブースターインソールと立方骨インソールは、サイズの目安が25.0cmから27.5cmです。22〜24cm台は目安に含まれていないため、購入前に店舗で相談するか、対応サイズに含まれる商品を選んでください。"}, {"q": "ワークマンとダイエットインソール3製品では価格帯はどのくらい違いますか？", "a": "ワークマンの2商品は980円です。ダイエット向けの3製品は、単品でピットソールが6,578円、スリムアップインソールが6,980円、ランウェイキュアソールが公式通販9,878円・楽天公式店6,980円からです（税込・最新の価格は各公式で確認してください）。"}, {"q": "足に痛みがある場合もワークマンのインソールで大丈夫ですか？", "a": "外反母趾や扁平足などがある方や、痛みが続いている方は、市販のインソールで様子を見続けず整形外科に相談してください。"}];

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
    { "@type": "ListItem", position: 3, name: "ワークマン", item: "https://sole-laboratory.com/articles/workman-insole/" },
  ],
};

const points = [{"t": "作業靴の用途で選ぶ", "b": "釘などの踏み抜きが心配な現場は踏抜き防止タイプ、硬い床での立ち仕事は衝撃吸収タイプというように、名前に用途が入った商品から絞れます。"}, {"t": "足のサイズを先に確認", "b": "980円の2商品は25.0cmからが目安です。サイズが合わないと靴の中でずれるため、価格より先に確かめてください。"}, {"t": "目的で使い分ける", "b": "作業の疲れ対策か、ダイエット向けとして売られている商品を試したいのかで候補が変わります。"}];
const related = [{"href": "/articles/cheap-insole/", "label": "コスパの良いインソール"}, {"href": "/articles/100kin-comparison/", "label": "100均インソールの比較"}, {"href": "/articles/where-to-buy-insole/", "label": "市販はどこで売ってる"}, {"href": "/articles/standing-work/", "label": "立ち仕事のインソール"}];

export default function WorkmanPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "記事一覧", href: "/articles/" }, { label: "ワークマン" }]} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-block bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">購入ガイド</span>
            <time dateTime="2026-06-05" className="text-xs text-gray-500">2026年6月5日</time>
          </div>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">ワークマンのインソールはダイエットに使える？特徴と専用品との違い</h1>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">作業着で人気のワークマンは、コスパの良いインソールも扱っています。立ち仕事や作業の疲れ対策には魅力的ですが、ダイエット目的にはどうなのか——特徴と専用品との違いを整理します。</p>
        </header>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-10">
          <p className="font-bold text-[#8a6a4f] text-sm mb-2">この記事の結論</p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">ワークマンの公式オンラインストアには、580円から980円のインソールが並んでいます。歩く姿勢や足のアーチに触れた商品は、980円の「マッスルブースターインソール」と「立方骨インソール」です。どちらの商品説明にもダイエットや体重についての記載はありません。安く歩きやすさを試したい方はこの2つ、ダイエット向けとして売られている商品を比べたい方は専用インソールが候補になります。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ワークマンのインソールの種類と価格（13商品）</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">公式オンラインストアの「インソール・靴ひも」の一覧には、次の13商品が掲載されていました（2026年12月25日確認・1足の価格）。在庫は店舗ごとに異なるため、商品ページの「店舗の在庫を確認する」から調べてください。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead><tr className="bg-[#faf7f3] text-gray-900"><th className="p-3 text-left border-b border-gray-200">商品</th><th className="p-3 text-left border-b border-gray-200">価格</th></tr></thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200 font-medium">高反発爽快ゲルインソール</td><td className="p-3 border-b border-gray-200">580円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">衝撃吸収インソール</td><td className="p-3 border-b border-gray-200">780円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">踏抜き防止カップインソール</td><td className="p-3 border-b border-gray-200">780円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">踏抜防止インソール</td><td className="p-3 border-b border-gray-200">795円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">立体構造インソール</td><td className="p-3 border-b border-gray-200">880円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">アクティブアーチインソール</td><td className="p-3 border-b border-gray-200">980円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">リゲッタルーペインソール</td><td className="p-3 border-b border-gray-200">980円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">リゲッタミミタブインソール</td><td className="p-3 border-b border-gray-200">980円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">マシュマロイン インソール</td><td className="p-3 border-b border-gray-200">980円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">ソルボプラス薄型炭インソール</td><td className="p-3 border-b border-gray-200">980円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">コルクインソール</td><td className="p-3 border-b border-gray-200">980円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">立方骨インソール（AWK001）</td><td className="p-3 border-b border-gray-200">980円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">マッスルブースターインソール（AWK002）</td><td className="p-3 border-b border-gray-200">980円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-4">出典：<a href="https://workman.jp/shop/c/c511109_ssp/" className="text-[#8a6a4f] underline" target="_blank" rel="noopener noreferrer nofollow">ワークマン公式オンラインストア インソール・靴ひも</a></p>
        </section>

        <section id="posture" className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">歩く姿勢に触れた2商品の違い（980円）</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">「痩せる中敷き」を探してワークマンを検討している方が比べることの多い、足の骨格や姿勢について説明のある2商品です。立方骨（りっぽうこつ）は、足の外側にある骨の名前です。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead><tr className="bg-[#faf7f3] text-gray-900"><th className="p-3 text-left border-b border-gray-200">項目</th><th className="p-3 text-left border-b border-gray-200">マッスルブースターインソール</th><th className="p-3 text-left border-b border-gray-200">立方骨インソール</th></tr></thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200 font-medium">商品番号</td><td className="p-3 border-b border-gray-200"><a href="https://workman.jp/shop/g/g2300057206058/" className="text-[#8a6a4f] underline" target="_blank" rel="noopener noreferrer nofollow">AWK002</a></td><td className="p-3 border-b border-gray-200"><a href="https://workman.jp/shop/g/g2300057204054/" className="text-[#8a6a4f] underline" target="_blank" rel="noopener noreferrer nofollow">AWK001</a></td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">価格</td><td className="p-3 border-b border-gray-200">980円</td><td className="p-3 border-b border-gray-200">980円</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">公式の説明</td><td className="p-3 border-b border-gray-200">「バランスを保つことで歩きやすい姿勢に導く」</td><td className="p-3 border-b border-gray-200">「特許構造で立方骨を起点とした足アーチをつくる」</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">クッション</td><td className="p-3 border-b border-gray-200">「AWK001　立方骨インソールよりもクッションに優れ」</td><td className="p-3 border-b border-gray-200">「長時間履いていても疲れにくい、ほどよいクッション性」</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">抗菌・消臭</td><td className="p-3 border-b border-gray-200">あり</td><td className="p-3 border-b border-gray-200">記載なし</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">素材</td><td className="p-3 border-b border-gray-200">ポリエステル・EVA</td><td className="p-3 border-b border-gray-200">ポリエステル・EVA</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">サイズの目安</td><td className="p-3 border-b border-gray-200">M 25.0〜26.0cm／L 26.5〜27.5cm</td><td className="p-3 border-b border-gray-200">M 25.0〜26.0cm／L 26.5〜27.5cm</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">迷ったときは、クッションとニオイ対策を求めるならマッスルブースター、作業現場などで長時間履くなら立方骨インソールという選び方になります。</p>
          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-4">
            <p className="font-bold text-gray-900 text-sm mb-2">足が24.5cm以下の方は注意</p>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">2商品ともサイズの目安は25.0cmからです。女性に多い22〜24cm台は目安に含まれていません。小さい靴に入れたい方は、対応サイズに22〜24cm台がある商品を先に見てください。</p>
          </div>
          <p className="text-xs text-gray-500">「」内は公式オンラインストアの商品説明の引用です（2026年12月25日確認）。当サイトは商品を使用していません。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ワークマンの選び方3つのポイント</h2>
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
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ワークマン以外で比べたいダイエット向けの3商品</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">ワークマン以外で、ダイエット向けとして販売されている3商品です。詳しい比較は<Link href="/ranking/" className="text-[#8a6a4f] underline font-medium">おすすめランキング</Link>もご覧ください。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead>
                <tr className="bg-[#faf7f3] text-gray-900">
                  <th className="p-3 text-left border-b border-gray-200">商品</th>
                  
                  <th className="p-3 text-left border-b border-gray-200">特徴</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/pitsole/" className="text-[#8a6a4f] underline">ピットソール</Link></td><td className="p-3 border-b border-gray-200">特許取得のアーチサポート。累計200万足（2025年4月時点）の実績で安定感。</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/runway-cure-sole/" className="text-[#8a6a4f] underline">ランウェイキュアソール</Link></td><td className="p-3 border-b border-gray-200">3点アーチ設計で姿勢サポート。女性向けのM・L2サイズ展開。</td></tr>
                <tr><td className="p-3 font-medium"><Link href="/slim-up-insole/" className="text-[#8a6a4f] underline">スリムアップインソール</Link></td><td className="p-3">土踏まずをサポートする設計。素材はEVA・ポリエチレン。単品6,980円（税込・公式）。</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">目的別の選び方</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">まず1,000円以内で試したい方や作業靴に入れたい方は、ワークマンが手軽です。ダイエット向けとして販売されている商品を比べたい方は、価格と対応サイズを見たうえで専用品を検討してください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">両者は価格帯も目的も異なります。どちらが優れているかではなく、自分の目的に合うかで選ぶのがポイントです。</p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 leading-relaxed">
            <li><span className="font-bold">立ち仕事・作業で足が疲れる：</span>衝撃吸収インソール（780円）や立方骨インソール（980円）が候補です。</li>
            <li><span className="font-bold">靴の中のムレ・ニオイが気になる：</span>抗菌・消臭の記載があるマッスルブースターインソール（980円）が候補です。</li>
            <li><span className="font-bold">ダイエット向けの商品を試したい：</span>下の3商品の価格とサイズを比べてください。インソールだけで体重が減るとは考えず、歩く量や食事とあわせて取り組むことが前提です。</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ワークマンとダイエットインソール3製品の違い（価格・目的・アーチサポート）</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">「ワークマンの安いインソールで代用できないか」という疑問に、公式に書かれている範囲で違いを整理します。足のアーチを支えるという説明は両方にあり、はっきり違うのは<span className="font-bold">価格と対応サイズ、そしてダイエット向けとして販売されているかどうか</span>です。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead>
                <tr className="bg-[#faf7f3] text-gray-900">
                  <th className="p-3 text-left border-b border-gray-200">項目</th>
                  <th className="p-3 text-left border-b border-gray-200">ワークマンの2商品（AWK001・AWK002）</th>
                  <th className="p-3 text-left border-b border-gray-200">ダイエットインソール3製品</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200 font-medium">主な目的</td><td className="p-3 border-b border-gray-200">歩きやすい姿勢・足のアーチのサポート</td><td className="p-3 border-b border-gray-200">ダイエット・美姿勢のサポート</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">アーチサポート</td><td className="p-3 border-b border-gray-200">立方骨を支える構造</td><td className="p-3 border-b border-gray-200">土踏まずなどのアーチを支える構造</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium">価格帯（単品）</td><td className="p-3 border-b border-gray-200">980円</td><td className="p-3 border-b border-gray-200">6,578〜9,878円（下表）</td></tr>
                <tr><td className="p-3 font-medium">向いている人</td><td className="p-3">1,000円以内で試したい・足が25cm以上</td><td className="p-3">ダイエット向けの商品を比べたい・足が22〜24cm台</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">ダイエットインソール3製品の単品価格とサイズ展開は次のとおりです（税込。最新の価格と在庫は各公式サイトで確認してください）。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead>
                <tr className="bg-[#faf7f3] text-gray-900">
                  <th className="p-3 text-left border-b border-gray-200">製品</th>
                  <th className="p-3 text-left border-b border-gray-200">単品価格</th>
                  <th className="p-3 text-left border-b border-gray-200">サイズ展開</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/pitsole/" className="text-[#8a6a4f] underline">ピットソール</Link></td><td className="p-3 border-b border-gray-200">6,578円</td><td className="p-3 border-b border-gray-200">XS〜L</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/runway-cure-sole/" className="text-[#8a6a4f] underline">ランウェイキュアソール</Link></td><td className="p-3 border-b border-gray-200">公式通販9,878円／楽天公式店6,980円〜（2026年12月20日確認）</td><td className="p-3 border-b border-gray-200">M／L（22.5〜25.0cm・足に直接履くタイプ）</td></tr>
                <tr><td className="p-3 font-medium"><Link href="/slim-up-insole/" className="text-[#8a6a4f] underline">スリムアップインソール</Link></td><td className="p-3">6,980円</td><td className="p-3">S／M</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">自分に合う一足を診断で確かめたい方は<Link href="/diagnosis/" className="text-[#8a6a4f] underline font-medium">インソール診断</Link>、比較で選びたい方は<Link href="/ranking/" className="text-[#8a6a4f] underline font-medium">おすすめランキング</Link>もご覧ください。安さで選ぶなら<Link href="/articles/cheap-insole/" className="text-[#8a6a4f] underline font-medium">コスパの良いインソール</Link>、スポーツ用品店での取り扱いは<Link href="/articles/sports-shop-insole/" className="text-[#8a6a4f] underline font-medium">スポーツ用品店のインソール</Link>も参考にしてください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">サイズ調整・使い方の注意点</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">汎用インソールはサイズ展開がS・M・Lなど幅を持たせてあることが多く、靴にぴったり合わせるにはカット調整が必要になる場合があります。多くの製品にはカット用のガイド線が入っているので、いま使っている靴の中敷きを型紙にして、つま先側から少しずつ切ると失敗しにくくなります。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">使うときは、靴に元から入っている中敷きを抜いてから入れ替えるか、薄手のものを上に重ねるのが基本です。厚みが増すと靴がきつくなったり、かかとが浮いたりすることがあるため、装着後は実際に歩いてフィット感を確かめてください。違和感や痛みが続く場合は無理に使い続けないでください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">衛生面では、抗菌防臭加工があっても定期的に乾燥させ、汚れたら早めに交換するのが快適に使うコツです。お手入れ方法や交換目安は製品ごとに異なるため、パッケージや公式の表示に従ってください。</p>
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
          <p className="text-white/90 text-sm mb-5">ダイエット向けとして販売されている3商品を、価格・サイズ・公式の説明で比べています。</p>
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
