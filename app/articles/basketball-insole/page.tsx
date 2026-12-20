import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

import ThemeArticles from "../../components/ThemeArticles";
export const metadata: Metadata = {
  title: "バスケのインソールおすすめと選び方【2026年】ジャンプの着地衝撃・足首保護",
  description:
    "バスケのインソールは「衝撃吸収」「後足部の安定」「バッシュへのフィット」の3点で選びます。ポジション・コート別の考え方、バッシュでのサイズ調整、当サイトで紹介している3商品の公式情報（価格・設計）をまとめました。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/basketball-insole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "バスケのインソールおすすめと選び方｜ジャンプの着地衝撃と足首保護",
  description:
    "バスケのインソールは「衝撃吸収」「後足部の安定」「バッシュへのフィット」の3点で選びます。ポジション・コート別の考え方、バッシュでのサイズ調整、当サイトで紹介している3商品の公式情報（価格・設計）をまとめました。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-06-05",
  dateModified: "2026-12-21",
};

const faqs = [{"q": "バスケでインソールを使うと足首の捻挫を予防できますか？", "a": "予防できるという根拠は、当サイトでは確認できていません。日本スポーツ整形外科学会の資料では、バスケットボールの捻挫はジャンプの着地で人の足の上にのってしまうことなどで起こると説明されています。捻挫をくり返す場合は整形外科に相談してください。"}, {"q": "バッシュの元の中敷きは外すべきですか？", "a": "靴の中が窮屈にならないよう、元の中敷きを外してインソールと入れ替えるのがおすすめです。重ねて入れると窮屈になりやすいため、厚みが合わない場合は調整してください。"}, {"q": "ジャンプ力に影響しますか？", "a": "インソールでジャンプ力が上がるという根拠は、当サイトでは確認できていません。ジャンプ力を上げる目的ではなく、履き心地と靴の中でのズレにくさで選んでください。"}, {"q": "サイズが合わないインソールはカットして使えますか？", "a": "つま先側をカットして調整できるタイプもあります。元の中敷きを型紙にして少しずつ切るのがコツで、切りすぎると戻せないため慎重に行ってください。指先が当たったり余りすぎたりしないか、履いて確認してください。"}, {"q": "厚みのあるインソールに替えると靴がきつくなりませんか？", "a": "厚みが増すと靴内のスペースが減り、足首まわりの締め付けやかかとの収まりが変わることがあります。薄型を選ぶか、シューレースで調整し、必ず履いてフィット感を確かめてください。"}, {"q": "新しいインソールはすぐに試合で使って大丈夫ですか？", "a": "替えた直後は違和感が出ることもあるため、まずは練習で慣らしてから試合に使うのがおすすめです。足や動きに合うかを確かめてから本番に臨むと安心です。"}, {"q": "ポジションによってインソールの選び方は変わりますか？", "a": "一般に、ゴール下でジャンプや接触が多いプレーヤーは着地の衝撃吸収を、ドライブや素早い切り返しが多いガード系のプレーヤーは後足部の安定性を、それぞれ優先して考えると選びやすくなります。どのポジションでも衝撃吸収と安定性の両方が基本で、比重の置き方が変わるだけと捉えてください。"}, {"q": "体育館と屋外コートで選び方は変わりますか？", "a": "屋外のアスファルトやコンクリートのコートは一般に着地衝撃が大きいため、クッション性をより重視すると負担を抑えやすくなります。体育館はグリップが効きやすいぶん急停止時の負荷が足に伝わりやすく、後足部の安定が重要です。屋外中心の方はインソールの消耗も早くなりがちなので、へたりを感じたら早めに交換してください。"}];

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
    { "@type": "ListItem", position: 3, name: "バスケットボール", item: "https://sole-laboratory.com/articles/basketball-insole/" },
  ],
};

const points = [{"t": "着地衝撃を吸収するクッション", "b": "ジャンプの多いバスケでは、かかと・前足部の衝撃吸収が重要です。弾力のある素材で着地の衝撃を和らげます。"}, {"t": "後足部を安定させるヒールカップ", "b": "急な切り返しでかかとがブレないよう、深いヒールカップでかかとを包む形のものを選びます。"}, {"t": "足に合うアーチサポート", "b": "土踏まずに当たる位置や高さは商品ごとに違います。踏み込んだときに痛みや違和感がないかを確かめてください。"}];
const related = [{"href": "/articles/ankle-pain-insole/", "label": "足首の痛みのインソール"}, {"href": "/articles/badminton-insole/", "label": "バドミントンのインソール"}, {"href": "/articles/knee-pain/", "label": "膝の痛みのインソール"}, {"href": "/articles/running-insole/", "label": "ランニング用インソール"}, {"href": "/articles/tennis-insole/", "label": "テニスのインソール"}, {"href": "/articles/volleyball-insole/", "label": "バレーボールのインソール"}];

export default function BasketballPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "記事一覧", href: "/articles/" }, { label: "バスケットボール" }]} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-block bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">スポーツ別</span>
            <time dateTime="2026-06-05" className="text-xs text-gray-500">2026年6月5日</time>
            <span className="text-xs text-gray-500">最終更新：2026年12月21日</span>
          </div>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">バスケのインソールおすすめと選び方｜ジャンプの着地衝撃と足首保護</h1>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">ジャンプ・着地・急な切り返しを繰り返すバスケットボールは、足首や膝、足裏への負担が大きい競技です。インソールを選ぶときに見る点と、その前に確かめたいバッシュのサイズと履き方をまとめました。</p>
        </header>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-10">
          <p className="font-bold text-[#8a6a4f] text-sm mb-2">この記事の結論</p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">バスケには、ジャンプの着地衝撃を吸収するクッション性と、急な切り返しに耐える後足部の安定性（ヒールカップ）、アーチサポートの3点を見て選びます。ただし、インソールで足首の捻挫を防げるという根拠は当サイトでは確認できていません。先にバッシュのサイズと履き方を確かめてください。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">バスケで足に負担がかかる理由</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">バスケットボールはジャンプの着地、ダッシュとストップ、左右の素早い切り返しが連続する競技で、足首・膝・足裏に大きな衝撃と捻れの負担がかかります。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">特にジャンプからの着地では、自分の体重に加えて落下のエネルギーが足元に集中し、前足部やかかとに繰り返し強い負荷がかかります。リバウンドやシュートのたびにこの動作が積み重なるため、衝撃をうまく逃がせる足元の環境づくりが大切です。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">また、ピボットや急なストップ＆ダッシュでは、足の中で前後・左右へのズレが生じやすくなります。足が靴の中で滑ると踏ん張りにくくなるため、靴の中で足が動かないかを確かめておきましょう。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">足首の捻挫はどんなときに起こる？</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">日本スポーツ整形外科学会の資料では、足首の捻挫はスポーツでおこる最も多い「けが」のひとつとされています。バスケットボールでは、ジャンプの着地で誤って人の足の上にのってしまい、足首を捻ることがあると説明されています。多くは足首を内側に捻っておこり、外くるぶしの前や下に痛みと腫れがみられます。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">受傷後に体重をかけられない、腫れが強い、皮下出血があるといった場合は注意が必要とされ、小児では小さな骨折を伴うものが多く検査が必要とされています。このようなときはインソールで様子を見ず、整形外科を受診してください。</p>
          <p className="text-xs text-gray-500 leading-relaxed">出典：<a href="https://jsoa.or.jp/content/images/2023/05/s02.pdf" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">日本スポーツ整形外科学会「スポーツ損傷シリーズ 2．足首の捻挫（足関節捻挫）」</a>（2026年12月21日確認）</p>
        </section>

        <section id="shoes-first" className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソールの前に確かめたいバッシュのサイズと履き方</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">インソールを替えても、バッシュのサイズが足に合っていなければ足元は落ち着きません。日本バスケットボール協会（JBA）は小学生年代に向けた「足育」の資料で、足を測って自分の足を知ったうえで、次の3つを確かめるよう案内しています。</p>
          <ul className="list-disc pl-5 space-y-2 text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            <li><strong>シューズの選び方</strong>：シューズの機能を知って選ぶ</li>
            <li><strong>サイズの選び方</strong>：足長（長さ）だけでなく、足囲（まわり）と足幅も見る</li>
            <li><strong>シューズの履き方</strong>：足に合ったシューズでも、履き方を間違えるとトラブルになる</li>
          </ul>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">同じ資料では、すぐ足が大きくなるからと大きめのバッシュを履かせると、疲れやすく動きにくくなると保護者に注意を促しています。大きすぎる靴のすき間をインソールで埋めるのではなく、足に合うサイズを選び直すことが先です。</p>
          <p className="text-xs text-gray-500 leading-relaxed">出典：<a href="https://www.japanbasketball.jp/wp-content/uploads/JBAU12_ashiiku_leaflet.pdf" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">日本バスケットボール協会 U12カテゴリー「足育って何？」（PDF）</a>（2026年12月21日確認）</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">バスケ用インソールの選び方3つのポイント</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">バスケ用にインソールを選ぶときは、「衝撃吸収」「安定性」「フィット」の3つを軸に考えると迷いにくくなります。ジャンプの多いプレーなら衝撃吸収を、切り返しやストップが多いなら安定性を優先するなど、自分のプレースタイルに合わせて重視するポイントを決めてください。どれか一つに偏りすぎず、バランスのとれた一枚を選ぶのが基本です。</p>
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
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">バスケで使うインソールの候補3つ</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">下の3商品は日常の歩行向けに作られた商品で、バスケ専用品ではありません。バッシュに入るか・プレー中にずれないかを練習で確かめてから試合に使ってください。詳しい比較は<Link href="/ranking/" className="text-[#8a6a4f] underline font-medium">おすすめランキング</Link>もご覧ください。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-200 rounded-xl">
              <thead>
                <tr className="bg-[#faf7f3] text-gray-900">
                  <th className="p-3 text-left border-b border-gray-200">商品</th>
                  
                  <th className="p-3 text-left border-b border-gray-200">特徴</th>
                </tr>
              </thead>
              <tbody className="text-gray-700">
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/pitsole/" className="text-[#8a6a4f] underline">ピットソール</Link></td><td className="p-3 border-b border-gray-200">BMZ社の特許技術で立方骨を支え、横アーチと縦アーチを同時にサポートする設計。単品6,578円（税込・公式）。</td></tr>
                <tr><td className="p-3 border-b border-gray-200 font-medium"><Link href="/runway-cure-sole/" className="text-[#8a6a4f] underline">ランウェイキュアソール</Link></td><td className="p-3 border-b border-gray-200">足に直接履くタイプで、足裏の3点アーチをサポートする設計（公式説明）。歩行姿勢のサポートが目的。</td></tr>
                <tr><td className="p-3 font-medium"><Link href="/slim-up-insole/" className="text-[#8a6a4f] underline">スリムアップインソール</Link></td><td className="p-3">土踏まずをサポートする設計。素材はEVA・ポリエチレン。単品6,980円（税込・公式）。</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">バッシュでの使い方・サイズ調整の注意点</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">バスケットシューズに入れる際は、元の中敷きを外して入れ替えるとフィットが保てます。バッシュはもともと足を包み込むようにタイトな作りのモデルが多いため、元の中敷きの上に重ねて入れると窮屈になり、かえって動きづらくなることがあります。インソールとバッシュの相性を確かめるためにも、必ず一度履いてみてフィット感をご確認ください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">サイズ調整では、つま先側に余裕がありすぎたり、逆に指先が当たったりしないかをチェックします。元の中敷きを型紙にしてインソールの先端を少しずつカットできるタイプもありますが、切りすぎると元に戻せないため、少しずつ調整するのが無難です。厚みのあるインソールに替えると靴内のスペースが減るので、足首まわりの締め付けやかかとの収まりも合わせて確認してください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">足首の不安定さが気になる場合は、足首サポーターやバランストレーニングも併用してください。捻挫をくり返している場合は、自己判断で続けず整形外科に相談してください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">激しい競技で消耗が早いため、クッションがへたったり、かかとのホールド感が弱くなったと感じたら交換を検討してください。新しいインソールに替えた直後は違和感が出ることもあるので、いきなり試合で使わず練習で慣らしてから本番に臨むと安心です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ジャンプ着地の衝撃とポジション別の考え方</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">ジャンプの着地では、一般に自分の体重を上回る負荷が足にかかるとされ、この動作が試合や練習を通して何度も繰り返されます。プレーするポジションや役割によって、ジャンプの回数と切り返しの頻度のバランスが変わるため、インソールで重視するポイントも変わってきます。</p>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">ゴール下が主戦場のプレーヤー：衝撃吸収を最優先</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">リバウンド争いやブロックで連続ジャンプが多く、接触の後に体勢が崩れたまま着地する場面も少なくありません。かかと・前足部のクッション性を最優先しつつ、不安定な着地でかかとがブレないよう深いヒールカップを組み合わせるのが基本です。</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">ドライブ・切り返しが多いプレーヤー：後足部の安定を重視</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">ストップ＆ゴーや素早い方向転換が多いガード系のプレースタイルでは、急停止時に足が靴の中でズレない安定性が重要です。かかとを包むヒールカップの深さと、靴の中でのズレにくさを確かめてください。</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">オールラウンドに動くプレーヤー：バランス型</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">外からのシュートもゴール下のプレーもこなす役割なら、衝撃吸収と安定性のどちらかに偏らないバランス型が向いています。まずは基本の3ポイント（クッション・ヒールカップ・アーチサポート）を満たす一枚から試してください。</p>
          </div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">いずれも「どちらを優先するか」の比重の違いであり、必要な要素は共通です。急停止と切り返しが中心という負荷の性質は<Link href="/articles/tennis-insole/" className="text-[#8a6a4f] underline font-medium">テニス</Link>とも共通しています。なお、着地のたびに膝や足首の痛みが出る・痛みが続く場合は、インソールで様子を見続けず整形外科など医療機関への受診をご検討ください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">体育館の床・屋外コートでの注意点</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">体育館のフローリングはグリップが効きやすく、急停止時に足がしっかり止まるぶん、靴の中で足が前に滑ったりつま先が詰まったりしやすくなります。インソールの表面素材が滑りにくいものだと、靴内のズレを抑えやすくなります。また、長時間の練習では汗で靴内が蒸れて滑りの原因になるため、練習後にインソールを取り出して乾かす習慣もおすすめです。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">屋外コートはアスファルトやコンクリートなど硬い路面が多く、一般に着地衝撃が体育館より大きくなりやすいとされます。屋外中心でプレーする方はクッション性をより重視し、路面が硬いぶんインソールの消耗も早くなりがちなので、へたりを感じたら早めの交換を心がけてください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">自分のプレースタイルにどのタイプが合うか迷う場合は、<Link href="/diagnosis/" className="text-[#8a6a4f] underline font-medium">インソールタイプ診断</Link>も参考にしてください。</p>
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
          <p className="text-white/90 text-sm mb-5">当サイトで紹介している3商品の価格・サイズ・設計を比べられます。</p>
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
      <ThemeArticles current="/articles/basketball-insole/" />
    </>
  );
}
