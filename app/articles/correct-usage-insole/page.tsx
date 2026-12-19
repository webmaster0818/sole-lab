import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "ダイエットインソールの効果的な使い方【2026年】正しい歩き方も解説",
  description:
    "ダイエットインソールの効果を最大化する使い方を解説。入れ方・慣らし方・正しい歩き方・続け方のコツと、やりがちなNGをまとめました。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/correct-usage-insole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "ダイエットインソールの効果的な使い方｜正しい歩き方と続け方",
  description:
    "ダイエットインソールの効果を最大化する使い方を解説。入れ方・慣らし方・正しい歩き方・続け方のコツと、やりがちなNGをまとめました。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-06-05",
  dateModified: "2026-12-20",
};

const faqs = [{"q": "ダイエットインソールは履くだけで痩せますか？", "a": "履くだけで痩せるものではありません。体重を落とすには、食事や運動を含めた生活全体の見直しが必要です。"}, {"q": "元の中敷きは外すべきですか？", "a": "はい。靴の中が窮屈にならないよう、元の中敷きを外してインソールと入れ替えるのがおすすめです。サイズはカットして調整します。"}, {"q": "1日何時間履けば良いですか？", "a": "決まりはありませんが、できるだけ日常的に履くのが理想です。最初は短時間から慣らし、徐々に時間を延ばしてください。"}, {"q": "元の中敷きの上に重ねて入れてもいいですか？", "a": "基本的には元の中敷きを外して入れ替えるのがおすすめです。重ねると靴の中が窮屈になり、つま先や甲が圧迫されてサイズ感が変わったり、ズレやすくなったりします。元の中敷きが取り外せない靴では、ハーフ（前足部）タイプを選ぶなどの工夫をしてください。"}, {"q": "毎日洗ったほうがいいですか？お手入れの頻度は？", "a": "毎日洗う必要はありませんが、汗や皮脂で汚れやニオイがたまりやすいため、定期的なお手入れがおすすめです。使用後は靴から取り出して陰干しし、湿気を逃がすと清潔に保てます。洗える素材かどうかや洗い方は製品ごとに異なるため、各製品の表示に従ってください。"}, {"q": "履いていて違和感や痛みが出たら？", "a": "アーチサポートのある製品では、慣れるまで足裏に押し上げられる感覚や違和感が出ることがあります。まずは短時間の使用から慣らしてください。我慢できない痛みやしびれ、皮膚のトラブルが続く場合は使用を中止し、必要に応じて医療機関にご相談ください。"}, {"q": "インソールが靴の中で浮いたりズレたりするときは？", "a": "元の中敷きを外し忘れていないか、カットが大きすぎ・小さすぎないかをまずご確認ください。かかとを靴の奥まで押し込んで装着し直すと改善することも多く見られます。それでもズレる場合は、元の中敷きを型紙にして輪郭を少しずつ再調整するか、固定方法について製品の表示・公式の案内を確認してください。"}, {"q": "慣らし期間はどのくらいを目安にすればいいですか？", "a": "一般に、数日〜2週間程度かけて短時間の使用から少しずつ時間を延ばす方法がよく紹介されます。ただし慣れるまでの期間には個人差があるため、足の状態を見ながら無理なく進めてください。強い痛みやしびれが続く場合は使用を中止し、整形外科などの受診をご検討ください。"}];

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
    { "@type": "ListItem", position: 3, name: "効果的な使い方", item: "https://sole-laboratory.com/articles/correct-usage-insole/" },
  ],
};

const points = [{"t": "靴に正しくフィットさせる", "b": "元の中敷きを外し、サイズに合わせてカットして入れます。ズレは違和感の原因になるため、入れたあとに歩いて確かめてください。"}, {"t": "かかと着地→蹴り出しの歩き方", "b": "かかとから着地し、足裏全体を通してつま先で地面を蹴る歩き方を意識してください。"}, {"t": "毎日続ける", "b": "普段よく履く靴に入れておくと続けやすくなります。違和感があるときは無理をせず、時間を短くしてください。"}];
const related = [{"href": "/articles/breaking-in-insole/", "label": "インソールに慣れるまで"}, {"href": "/articles/diet-period-insole/", "label": "効果が出る期間の目安"}, {"href": "/articles/diet-mechanism/", "label": "ダイエットインソールの仕組み"}, {"href": "/articles/walking-diet/", "label": "ウォーキングダイエット"}, {"href": "/articles/washing-guide/", "label": "インソールの洗い方・お手入れガイド"}];

export default function CorrectUsagePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "記事一覧", href: "/articles/" }, { label: "効果的な使い方" }]} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-block bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">使い方・選び方</span>
            <time dateTime="2026-06-05" className="text-xs text-gray-500">2026年6月5日</time>
          </div>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">ダイエットインソールの効果的な使い方｜正しい歩き方と続け方</h1>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">ダイエットインソールを使うときの、入れ方・歩き方・続け方をまとめました。向きやサイズが合っていないとズレや違和感の原因になるため、まず入れ方から確認してください。</p>
        </header>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-10">
          <p className="font-bold text-[#8a6a4f] text-sm mb-2">この記事の結論</p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">ダイエットインソールは、①靴に正しくフィットさせ、②かかと着地→蹴り出しの歩き方を意識し、③無理のない範囲で続けるのが基本です。履くだけで痩せるものではなく、体型の変化には食事や運動の見直しが欠かせません。</p>
          <p className="text-sm text-gray-700 leading-relaxed mt-3">使い方より先に「そもそも効果はあるのか」を確かめたい方は、効果の考え方と個人差について整理した<Link href="/articles/diet-mechanism/" className="text-[#8a6a4f] underline font-medium">ダイエットインソールの仕組みと効果の根拠</Link>をご覧ください。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">使い方を確認しておきたい理由</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">インソールは靴の中で足に直接触れるため、向きやサイズが合っていないと、ズレ・圧迫・違和感が出やすくなります。使い方を先に確認しておくと、合わない原因が製品なのか入れ方なのかを見分けやすくなります。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">なお、使い方によって体型や姿勢への効果がどれだけ変わるかを示すデータは、当サイトでは確認できていません。このページでは、靴に合わせて使うための手順に絞って説明します。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">入れ方とサイズ調整の基本</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">まず靴から元の中敷きを取り出し、それを型紙代わりにインソールの上へ重ねて、はみ出した分の輪郭をペンでなぞります。ライン通りにカットすれば、靴のサイズにぴったり合わせられます。少しずつ切って試し履きを繰り返すと、切りすぎを防げます。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">入れるときは前後・左右の向きにご注意ください。多くのインソールはかかと側が深く、つま先側が薄い形状で、左右が分かれているものはL／Rや足の形で区別できます。アーチ（土踏まず）の盛り上がりが内側の正しい位置にくるよう、かかとを靴の奥までしっかり押し込んでセットします。向きを間違えると足に合わなくなるため、装着後はかかとが浮かないか歩いて確認してください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">慣らし期間とお手入れ</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">アーチサポートのあるインソールは、最初から長時間履くと足裏が疲れたり違和感が出たりしやすいものです。はじめの数日は短時間の使用から始め、足の状態を見ながら少しずつ時間を延ばして慣らしていくと、無理なく日常使いに移行できます。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">清潔に保つことも長く使うコツです。汗や皮脂がたまりやすいため、使用後は靴から取り出して陰干しし、湿気を逃がしてください。洗えるかどうかや洗い方、乾かし方は素材によって異なるので、各製品の表示に従ってお手入れしてください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">効果的な使い方の選び方3つのポイント</h2>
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
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">効果的な使い方におすすめのインソール3選</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">当サイトで扱っている3商品を、公式サイトの記載をもとにまとめました。詳しい比較は<Link href="/ranking/" className="text-[#8a6a4f] underline font-medium">おすすめランキング</Link>もご覧ください。</p>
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
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3 mt-8">口コミの掲載状況（楽天市場の公式店レビュー・2026年12月20日確認）</h3>
          <div className="overflow-x-auto mb-3">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead>
                <tr className="bg-[#faf7f3] text-gray-900">
                  <th className="p-3 text-left border-b border-gray-200">商品（掲載ページ）</th>
                  <th className="p-3 text-left border-b border-gray-200">評価</th>
                  <th className="p-3 text-left border-b border-gray-200">件数</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200"><a href="https://review.rakuten.co.jp/item/1/409507_10000004/1.1/" className="text-[#8a6a4f] underline" target="_blank" rel="noopener noreferrer">ピットソール 2足SET（BACCHUS ONLINE SHOP）</a></td><td className="p-3 border-b border-gray-200">3.98</td><td className="p-3 border-b border-gray-200">461件</td></tr>
                <tr><td className="p-3 border-b border-gray-200"><a href="https://review.rakuten.co.jp/item/1/405162_10000129/1.1/" className="text-[#8a6a4f] underline" target="_blank" rel="noopener noreferrer">ランウェイキュアソール（FLORe公式ショップ 楽天市場店）</a></td><td className="p-3 border-b border-gray-200">3.98</td><td className="p-3 border-b border-gray-200">873件</td></tr>
                <tr><td className="p-3"><a href="https://review.rakuten.co.jp/item/1/304721_10001278/1.1/" className="text-[#8a6a4f] underline" target="_blank" rel="noopener noreferrer">スリムアップインソール 単品（イッティ公式 楽天市場店）</a></td><td className="p-3">3.57</td><td className="p-3">7件</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-2">出典：楽天市場の各商品レビューページ（2026年12月20日確認）。評価は購入者による5段階の総合評価です。スリムアップインソールは件数が少なく、傾向として読むことはできません。口コミの本文は投稿者に著作権があるため転載していません。当サイトは商品を使用していません。</p>
          <p className="text-sm text-gray-700 leading-relaxed mb-2">ピットソールは、楽天市場のほかに@cosmeとLIPSにも評価が掲載されています。満点の基準や点数の出し方が違うため、確認日とあわせて<Link href="/pitsole/" className="text-[#8a6a4f] underline font-medium">ピットソールの詳細ページ</Link>で分けて紹介しています。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">やりがちなNGと対処</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">サイズが合わずズレる、慣らさずいきなり長時間履いて痛くなる——これらは避けたい使い方です。サイズを合わせ、最初は短時間から慣らしてください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">痛みや違和感が強い場合は無理せず使用時間を調整し、合わないと感じたら別の製品も検討してください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">入れ方の失敗例と直し方</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">インソールは入れ方ひとつでフィット感が大きく変わります。「なんだか合わない」と感じるときは、まず次の4つの失敗パターンに当てはまっていないか確認してみてください。</p>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">失敗例1：前後を逆に入れている</h3>
              <p className="text-sm text-gray-700 leading-relaxed">かかと側とつま先側を逆に入れると、アーチの盛り上がりが土踏まずに合わず、歩くたびに違和感が出ます。多くのインソールはかかと側が深いカップ状、つま先側が薄い形状です。土踏まずの膨らみが足の内側・かかと寄りにくるよう、向きを確認して入れ直してください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">失敗例2：左右を逆に入れている</h3>
              <p className="text-sm text-gray-700 leading-relaxed">左右が分かれているタイプを逆に入れると、アーチの支えが足の外側に当たり、かえって歩きにくくなります。L／Rの刻印や、親指側が高くなる形状を目印に、左右を確かめてからセットしてください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">失敗例3：元の中敷きの上に重ねている</h3>
              <p className="text-sm text-gray-700 leading-relaxed">元の中敷きの上に重ねて入れると、靴の中が窮屈になって甲やつま先が圧迫されたり、中敷きの上で滑って安定しなかったりします。基本は元の中敷きを外して入れ替えてください。中敷きが外せない靴では、前足部だけのハーフタイプを検討するのも一つの方法です。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">失敗例4：かかとが浮く・歩くとズレる</h3>
              <p className="text-sm text-gray-700 leading-relaxed">カットした輪郭が靴に合っていないと、浮きやズレの原因になります。元の中敷きを型紙にして輪郭を再確認し、大きすぎる場合は少しずつ切って調整してください。かかとを靴の奥までしっかり押し込んで装着し直すだけで改善することもあります。固定方法については、お使いの製品の表示に従ってください。</p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">慣らし期間の目安と違和感があるときの見直し手順</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">アーチサポートのあるインソールは、履き始めに足裏が押し上げられるような感覚が出ることがあります。一般に、数日〜2週間程度かけて短時間の使用から少しずつ時間を延ばしていく慣らし方がよく紹介されますが、慣れるまでの期間には個人差があります。焦らず、足の状態を見ながら進めてください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">慣らし期間を過ぎても違和感が続くときは、次の順番で見直してみてください。</p>
          <ol className="list-decimal list-inside space-y-2 text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            <li>使用時間を一度短くする（1〜2時間程度から再スタート）</li>
            <li>前後・左右の向きと、カットのフィット具合を再確認する</li>
            <li>ひもで甲の締め具合を調整できるスニーカーなど、別の靴で試す</li>
            <li>それでも合わなければ、いったん使用を中断して様子を見る</li>
          </ol>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">強い痛みやしびれ、皮膚のトラブルが続く場合は、自己判断で我慢せず整形外科などの医療機関に相談してください。また、そもそも自分の足や目的に合うタイプか見直したい場合は、<Link href="/diagnosis/" className="text-[#8a6a4f] underline font-medium">インソール診断</Link>で相性をチェックしてみるのもおすすめです。</p>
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
          <p className="text-white/90 text-sm mb-5">サイズと靴に合うものを選ぶことをおすすめします。</p>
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
