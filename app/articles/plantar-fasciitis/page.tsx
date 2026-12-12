import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import MedicalDisclaimer from "../../components/MedicalDisclaimer";
import FootArchDiagram from "../../components/FootArchDiagram";
import InsoleTypeGuide from "../../components/InsoleTypeGuide";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title: "足底筋膜炎とインソール｜選び方・使い方と受診の目安",
  description: "足底筋膜炎とインソールの関係を解説。インソールを選ぶときに見る点、使い始めの注意、整形外科を受診する目安を紹介。当サイトで扱う3商品の公式に足底筋膜炎への効果の記載がないことも明記しています。",
  alternates: { canonical: "https://sole-laboratory.com/articles/plantar-fasciitis/" },
  openGraph: { images: ["/og-default.png"], title: "足底筋膜炎とインソール｜選び方・使い方と受診の目安", description: "足底筋膜炎とインソールの関係を解説。選び方・使い方と受診の目安。", url: "https://sole-laboratory.com/articles/plantar-fasciitis/", type: "article" },
};

const structuredData = { "@context": "https://schema.org", "@type": "Article", image: "https://sole-laboratory.com/og-image.png", headline: "足底筋膜炎とインソール｜選び方・使い方と受診の目安", description: "足底筋膜炎とインソールの関係を解説。選び方・使い方と受診の目安。", author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" }, publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" }, datePublished: "2026-05-17", dateModified: "2026-12-08" };

const faqStructuredData = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [
  { "@type": "Question", name: "足底筋膜炎にインソールは効果がありますか？", acceptedAnswer: { "@type": "Answer", text: "インソールで痛みが変わるかは足の形や症状によって異なり、当サイトでは効果を言い切れません。当サイトで扱う3商品（ピットソール・ランウェイキュアソール・スリムアップインソール）の公式サイトにも、足底筋膜炎への効果の記載はありません（2026年12月8日確認）。痛みが続く場合は整形外科を受診してください。" } },
  { "@type": "Question", name: "足底筋膜炎用のインソールはどんな特徴がありますか？", acceptedAnswer: { "@type": "Answer", text: "足底筋膜炎向けとして販売されているインソールでは、土踏まずを支えるアーチサポート、かかとのクッション、かかとを包む形状などがよく挙げられます。どれが自分に合うかは症状によって違うため、医療機関でインソール（足底板）について相談する方法もあります。" } },
  { "@type": "Question", name: "足底筋膜炎の朝一歩目の痛みにインソールは効きますか？", acceptedAnswer: { "@type": "Answer", text: "朝起きて最初の一歩が痛むのは足底筋膜炎でよく知られる症状ですが、インソールで和らぐかどうかは当サイトでは言い切れません。痛みが続く・強くなる場合は整形外科を受診してください。" } },
  { "@type": "Question", name: "足底筋膜炎はどのくらいで治りますか？", acceptedAnswer: { "@type": "Answer", text: "回復までの期間は症状や原因によって大きく異なり、当サイトでは目安の期間を示せません。治療の方針と期間は整形外科で確認してください。" } },
  { "@type": "Question", name: "足底筋膜炎の予防方法はありますか？", acceptedAnswer: { "@type": "Answer", text: "一般には、足に合った靴を選ぶ、急に運動量を増やさない、ふくらはぎや足裏をストレッチするといった方法が挙げられます。インソールで予防できるかは当サイトでは言い切れません。" } },
] };

const breadcrumbStructuredData = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
  { "@type": "ListItem", position: 1, name: "ホーム", item: "https://sole-laboratory.com" },
  { "@type": "ListItem", position: 2, name: "知識・コラム", item: "https://sole-laboratory.com/articles/" },
  { "@type": "ListItem", position: 3, name: "足底筋膜炎とインソール", item: "https://sole-laboratory.com/articles/plantar-fasciitis/" },
] };

export default function PlantarFasciitisPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "足底筋膜炎とインソール" }]} />

      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">足底筋膜炎 インソール</p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            <span className="text-[#8a6a4f]">足底筋膜炎</span>とインソール
            <br className="md:hidden" />
            痛みを軽減する選び方ガイド
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            朝起きた瞬間のかかとの痛み。インソールを選ぶ前に知っておきたいこと。
            <br className="hidden md:block" />
            インソールの選び方・使い方と、整形外科を受診する目安をまとめます。
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4">
        <FootArchDiagram />
        <InsoleTypeGuide />
      </div>

      {/* AI Overviews 結論ボックス */}
      <div className="max-w-4xl mx-auto px-4 mt-4">
        <div className="bg-[#faf7f3] border-l-4 border-[#8a6a4f] p-4 rounded-r-lg text-sm text-gray-700">
          <p className="font-bold text-gray-900 mb-1">この記事の結論</p>
          <p>インソールで足底筋膜炎の痛みが変わるかは足の形や症状によって異なり、当サイトでは効果を言い切れません。当サイトで扱う3商品の公式サイトにも足底筋膜炎への効果の記載はありません（2026年12月8日確認）。痛みが続く場合は、インソールを選ぶ前に整形外科を受診してください。</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4">
        <MedicalDisclaimer />
      </div>

      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事の内容</p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li><a href="#what-is" className="hover:text-[#8a6a4f] transition-colors">1. 足底筋膜炎とは？症状と原因</a></li>
            <li><a href="#mechanism" className="hover:text-[#8a6a4f] transition-colors">2. インソールが足底筋膜炎に効く仕組み</a></li>
            <li><a href="#choose" className="hover:text-[#8a6a4f] transition-colors">3. 足底筋膜炎向けインソールの選び方</a></li>
            <li><a href="#usage" className="hover:text-[#8a6a4f] transition-colors">4. インソールの正しい使い方と注意点</a></li>
            <li><a href="#self-care" className="hover:text-[#8a6a4f] transition-colors">5. インソールと併用したいセルフケア</a></li>
            <li><a href="#recommend" className="hover:text-[#8a6a4f] transition-colors">6. おすすめインソール3選</a></li>
            <li><a href="#faq" className="hover:text-[#8a6a4f] transition-colors">7. よくある質問（FAQ）</a></li>
            <li><a href="#summary" className="hover:text-[#8a6a4f] transition-colors">8. まとめ</a></li>
          </ol>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <section id="what-is" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">足底筋膜炎とは？症状と原因</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">足底筋膜炎は、かかとの骨から足指の付け根まで足裏に張っている「足底筋膜」という厚い帯状の組織に炎症や微小な断裂が生じる症状です。成人の足の痛みの中で最も多い原因の一つで、特に40〜60代に多く発症します。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">典型的な症状</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">最も特徴的な症状は「朝起きて一歩目を踏み出したときの鋭い痛み」です。就寝中に足底筋膜が収縮した状態で固まり、起床時に急に伸ばされることで強い痛みが発生します。また長時間座った後に立ち上がったときや、長時間歩いた後にも痛みが出ます。痛みの場所はかかとの内側底面が最も多く、土踏まず全体に広がることもあります。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">発症の主な原因</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">足底筋膜炎の原因は複合的です。足のアーチ（特に内側縦アーチ）の崩れにより足底筋膜に過度な牽引力がかかること、体重増加による足底への荷重増加、硬い路面での長時間の立ち仕事や歩行、急激な運動量の増加（特にランニング）、ふくらはぎやアキレス腱の硬さ、加齢による足底脂肪パッドの薄化などが主な原因です。<Link href="/articles/foot-arch/" className="text-[#8a6a4f] hover:underline">足のアーチの崩れ</Link>は特に大きな要因です。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">なりやすい人の特徴</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">以下のような方は足底筋膜炎のリスクが高い傾向があります。扁平足またはハイアーチの方、BMI30以上の方、長時間の立ち仕事（接客業、工場勤務、教職など）の方、ランニングやジョギングを始めたばかりの方、ふくらはぎが硬い方、クッション性のない靴を常用している方。</p>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed"><span className="font-bold text-red-700">注意：</span>痛みが2週間以上続く場合や、歩行が困難なほどの痛みがある場合は、整形外科を受診してください。足底筋膜炎以外の疾患（踵骨骨折、絞扼性神経障害など）の可能性もあります。</p>
          </div>
        </section>

        <section id="mechanism" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">足底筋膜炎向けインソールがねらっていること</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">足底筋膜炎向けとして販売されているインソールは、一般に次の4点をねらった作りになっています。実際に痛みが変わるかは人によって異なり、当サイトでは言い切れません。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">アーチサポートによる牽引力の軽減</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">足底筋膜炎の痛みの主原因は、アーチが低下した状態で足底筋膜が過度に引き伸ばされることです。内側縦アーチを支えるインソールは、足底筋膜が引き伸ばされる負担を減らすことをねらった作りです。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">かかとへの衝撃吸収</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">足底筋膜炎では、かかとの付着部に最も強い痛みが出ます。かかと部分にクッション素材を使ったインソールは、着地時の衝撃をやわらげることをねらった作りです。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">荷重分散による負担の均等化</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">足裏全体で体重を受けるように作られたインソールは、かかとに荷重が集中しないようにすることをねらっています。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">ヒールカップによるかかとの安定化</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">深めのヒールカップは、かかとを包んで着地時の左右のブレを抑えることをねらった形状です。</p>
        </section>

        <section id="choose" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">足底筋膜炎向けインソールの選び方</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3"><span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">1</span><h3 className="text-base md:text-lg font-bold text-gray-900">適度な硬さのアーチサポート</h3></div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">足底筋膜炎向けの商品では、やや硬めのアーチサポートを特徴にしたものが多く見られます。柔らかすぎるとアーチが沈み込んで足底筋膜の牽引を防げません。逆に硬すぎると足裏に痛みが出る場合があります。合う硬さは人によって違うため、痛みが出る場合は使用をやめてください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3"><span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">2</span><h3 className="text-base md:text-lg font-bold text-gray-900">かかと部分の十分なクッション</h3></div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">かかとは痛みの中心部です。かかと部分に衝撃吸収素材（EVA、ジェル、高密度フォームなど）が使われているかを、商品の仕様で確認してください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3"><span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">3</span><h3 className="text-base md:text-lg font-bold text-gray-900">深めのヒールカップ</h3></div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">かかとを包み込むように設計された深いヒールカップは、かかとの脂肪パッドを集めて天然のクッション効果を高めます。またかかとを安定させることで、着地時のブレを防ぎ、足底筋膜への不均等なストレスを予防します。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-3"><span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">4</span><h3 className="text-base md:text-lg font-bold text-gray-900">フルレングス（全長）タイプ</h3></div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">足底筋膜はかかとから足指の付け根まで伸びているため、足裏全体をカバーするフルレングスタイプのインソールを選ぶ人が多くいます。ハーフインソール（かかとだけ）では足底筋膜全体へのサポートが不十分になります。</p>
            </div>
          </div>
        </section>

        <section id="usage" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソールの正しい使い方と注意点</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">最初は短時間から始める</h3><p className="text-sm text-gray-700 leading-relaxed">足底筋膜炎の痛みがある状態で急にインソールを終日使用すると、かえって症状が悪化することがあります。最初は1〜2時間から始め、3〜5日かけて徐々に使用時間を延ばしていってください。</p></div>
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">室内履きにもインソールを入れる</h3><p className="text-sm text-gray-700 leading-relaxed">自宅での素足歩行が負担になると感じる場合は、室内用スリッパやサンダルにインソールを入れるか、アーチサポート付きの室内履きを使う方法があります。</p></div>
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">靴の選び方も見直す</h3><p className="text-sm text-gray-700 leading-relaxed">インソールを入れても、靴自体が合っていないと足への負担は変わりにくくなります。靴底が薄くクッション性のない靴、履き古してソールがすり減った靴は避けてください。インソールを使うなら、ある程度クッション性のあるスニーカータイプの靴が組み合わせやすいです。</p></div>
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">痛みが増す場合は使用を中止する</h3><p className="text-sm text-gray-700 leading-relaxed">インソール使用後に痛みが以前より強くなった場合は、アーチサポートの高さや硬さが合っていない可能性があります。一旦使用を中止し、別のインソールを試すか、医療機関でオーダーメイドインソールの作製を相談してください。</p></div>
          </div>
        </section>

        <section id="self-care" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソールと併用したいセルフケア</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">一般に紹介されているセルフケアです。痛みが強いときは無理に行わず、整形外科で相談してください。</p>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">足底筋膜ストレッチ</h3><p className="text-sm text-gray-700 leading-relaxed">椅子に座った状態で痛い方の足を反対側の膝の上に乗せ、手で足指を反らせて土踏まずが伸びるのを感じましょう。30秒キープを5回、朝・昼・夜の3回行います。朝起きる前にベッドの中で行う方法もよく紹介されています。</p></div>
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">ふくらはぎのストレッチ</h3><p className="text-sm text-gray-700 leading-relaxed">ふくらはぎ（腓腹筋とヒラメ筋）が硬いことは、足底筋膜炎と関係がある要因の一つとして挙げられます。壁に手をつき、伸ばしたい方の足を後ろに引いてふくらはぎを伸ばします。膝を伸ばした状態で30秒、膝を軽く曲げた状態で30秒、それぞれ3セット行ってください。</p></div>
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">ゴルフボールマッサージ</h3><p className="text-sm text-gray-700 leading-relaxed">ゴルフボールを足裏の下に置き、前後に転がしてセルフマッサージを行います。足裏をほぐす方法として紹介されています。痛みを感じない程度の圧で、片足2〜3分ずつ行ってください。冷凍したペットボトルを使うとアイシング効果も得られます。</p></div>
            <div className="bg-white border border-gray-200 rounded-lg p-4"><h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">体重管理</h3><p className="text-sm text-gray-700 leading-relaxed">体重が増加すると足底筋膜への負荷が直接的に増加します。体重の管理は、足への負担を考えるうえで一般に挙げられる項目です。</p></div>
          </div>
        </section>

        <section id="recommend" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">当サイトで扱う3商品と足底筋膜炎</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">当サイトで扱う3商品は、いずれも公式サイトに足底筋膜炎への効果の記載がありません（2026年12月8日確認）。足底筋膜炎の対策として選ぶ商品ではないため、痛みがある方は整形外科で相談してください。公式に記載のある範囲の仕様は次のとおりです。</p>
          <ul className="text-sm md:text-base text-gray-700 space-y-2 mb-6">
            <li><Link href="/pitsole/" className="text-[#8a6a4f] font-bold hover:underline">ピットソール</Link>：3点で足裏を支える構造（特許取得）。サイズはXS〜Lの4サイズ（21.0〜27.5cm）。</li>
            <li><Link href="/runway-cure-sole/" className="text-[#8a6a4f] font-bold hover:underline">ランウェイキュアソール</Link>：3点アーチサポート設計。サイズはM（22.5〜23.5cm）・L（24.0〜25.0cm）の2サイズ。</li>
            <li><Link href="/slim-up-insole/" className="text-[#8a6a4f] font-bold hover:underline">スリムアップインソール</Link>：美容整体師「井上剛志監修」と公式に記載。</li>
          </ul>
          <SupervisorSource className="mt-2" />
          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-lg p-4"><p className="text-sm text-gray-700 leading-relaxed">3商品の料金・機能・口コミを一覧で比較したい方は<Link href="/ranking/" className="text-[#8a6a4f] font-bold hover:underline">おすすめランキングページ</Link>をご覧ください。</p></div>
        </section>

        <section id="faq" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">よくある質問（FAQ）</h2>
          <div className="space-y-4">
            <details className="group bg-white border border-gray-200 rounded-lg"><summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">足底筋膜炎にインソールは効果がありますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary><div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">インソールで痛みが変わるかは足の形や症状によって異なり、当サイトでは効果を言い切れません。当サイトで扱う3商品（ピットソール・ランウェイキュアソール・スリムアップインソール）の公式サイトにも、足底筋膜炎への効果の記載はありません（2026年12月8日確認）。痛みが続く場合は整形外科を受診してください。</div></details>
            <details className="group bg-white border border-gray-200 rounded-lg"><summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">足底筋膜炎用のインソールはどんな特徴がありますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary><div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">足底筋膜炎向けとして販売されているインソールでは、土踏まずを支えるアーチサポート、かかとのクッション、かかとを包む形状などがよく挙げられます。どれが自分に合うかは症状によって違うため、医療機関でインソール（足底板）について相談する方法もあります。</div></details>
            <details className="group bg-white border border-gray-200 rounded-lg"><summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">足底筋膜炎の朝一歩目の痛みにインソールは効きますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary><div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">朝起きて最初の一歩が痛むのは足底筋膜炎でよく知られる症状ですが、インソールで和らぐかどうかは当サイトでは言い切れません。痛みが続く・強くなる場合は整形外科を受診してください。</div></details>
            <details className="group bg-white border border-gray-200 rounded-lg"><summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">足底筋膜炎はどのくらいで治りますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary><div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">回復までの期間は症状や原因によって大きく異なり、当サイトでは目安の期間を示せません。治療の方針と期間は整形外科で確認してください。</div></details>
            <details className="group bg-white border border-gray-200 rounded-lg"><summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">足底筋膜炎の予防方法はありますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary><div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">一般には、足に合った靴を選ぶ、急に運動量を増やさない、ふくらはぎや足裏をストレッチするといった方法が挙げられます。インソールで予防できるかは当サイトでは言い切れません。</div></details>
          </div>
        </section>

        <section id="summary" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">まとめ</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">インソールで足底筋膜炎の痛みが変わるかは人によって異なり、当サイトでは効果を言い切れません。インソールを選ぶときは、アーチサポート・かかとのクッション・長さ（フルレングスか）を商品の仕様で確認し、使い始めは短時間から試してください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">痛みが続く・強くなる場合は、自己判断で続けずに整形外科を受診してください。</p>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 mb-6">
            <p className="text-sm font-bold text-gray-900 mb-3">当サイトで扱う3商品について</p>
            <p className="text-sm text-gray-700">3商品とも公式に足底筋膜炎への効果の記載はありません。仕様と価格は各商品ページ（<Link href="/pitsole/" className="text-[#8a6a4f] font-bold hover:underline">ピットソール</Link>・<Link href="/runway-cure-sole/" className="text-[#8a6a4f] font-bold hover:underline">ランウェイキュアソール</Link>・<Link href="/slim-up-insole/" className="text-[#8a6a4f] font-bold hover:underline">スリムアップインソール</Link>）でご確認ください。</p>
          </div>
          <div className="text-center"><Link href="/ranking/" className="inline-block bg-[#8a6a4f] text-white font-bold text-sm md:text-base px-8 py-3 rounded-full hover:bg-[#8a6a4f] transition-colors shadow-md">3商品の詳細比較ランキングを見る</Link></div>
        </section>
      </article>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/foot-arch/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">足のアーチとは？崩れる原因と対策</p></Link>
            <Link href="/articles/standing-work/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">立ち仕事のインソール対策</p></Link>
            <Link href="/articles/running-insole/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">ランニング用インソールおすすめ</p></Link>
            <Link href="/ranking/" className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50"><p className="text-sm font-semibold text-[#8a6a4f]">おすすめダイエットインソール3選を見る</p></Link>
          </div>
        </div>
      </section>
    </>
  );
}
