import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title: "ダイエットインソールを使うときの歩き方｜姿勢・歩幅・蹴り出しの基本",
  description:
    "ダイエットインソールを使うときの歩き方の基本（姿勢・歩幅・蹴り出し）を解説。ピットソール・ランウェイキュアソール・スリムアップインソールは公式サイトで確認できる内容で紹介します。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/effective-walking/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "ダイエットインソールを使うときの歩き方｜姿勢・歩幅・蹴り出しの基本",
    description: "ダイエットインソールを使うときの歩き方の基本（姿勢・歩幅・蹴り出し）を解説。",
    url: "https://sole-laboratory.com/articles/effective-walking/",
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "ダイエットインソールを使うときの歩き方｜姿勢・歩幅・蹴り出しの基本",
  description: "ダイエットインソールを使うときの歩き方の基本（姿勢・歩幅・蹴り出し）を解説。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-05-17",
  dateModified: "2026-11-29",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "ダイエットインソールを入れるだけで痩せますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "インソールを入れるだけで痩せるわけではありません。インソールで体重がどれだけ変わるかについて、3商品の公式サイトに期間や数値の案内はありません（2026年11月29日確認）。歩く量や食事とあわせて考えてください。",
      },
    },
    {
      "@type": "Question",
      name: "1日何歩歩けばダイエット効果がありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "厚生労働省の「健康づくりのための身体活動基準2023」は、成人に1日60分以上（約8,000歩相当）の歩行を含む身体活動をすすめています。インソールを使えば少ない歩数で同じ効果が得られる、という案内は3商品の公式サイトにありません。まずは今の歩数に少しずつ上乗せしてください。",
      },
    },
    {
      "@type": "Question",
      name: "どのくらいの期間で効果を実感できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "効果を感じるまでの期間について、3商品の公式サイトに具体的な案内はありません（2026年11月29日確認）。期間を区切って様子を見る場合も、歩く量や食事の変化とあわせて記録しておくと判断しやすくなります。",
      },
    },
    {
      "@type": "Question",
      name: "ダイエットインソールでの歩き方は速歩きの方が良いですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "必ずしも速く歩く必要はありません。歩く速さの目安について、3商品の公式サイトに案内はありません。フォームが崩れない、無理のない速さで歩いてください。",
      },
    },
    {
      "@type": "Question",
      name: "インソールを入れて歩くと筋肉痛になることがありますが大丈夫ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "使い始めに足裏の違和感や痛みを感じることがあります。公式サイトには、違和感や痛みが効果の表れであるといった案内や、慣らし方の案内はありません（2026年11月29日確認）。痛みが強い・続く場合は使用を中止し、医師にご相談ください。",
      },
    },
  ],
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://sole-laboratory.com" },
    { "@type": "ListItem", position: 2, name: "知識・コラム", item: "https://sole-laboratory.com/articles/" },
    { "@type": "ListItem", position: 3, name: "ダイエットインソールの効果的な歩き方", item: "https://sole-laboratory.com/articles/effective-walking/" },
  ],
};

export default function EffectiveWalkingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "ダイエットインソールの効果的な歩き方" }]} />

      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">実践ガイド</p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ダイエットインソールの
            <br className="md:hidden" />
            <span className="text-[#8a6a4f]">使うときの歩き方</span>
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            インソールを使うときの歩き方の基本を、姿勢・歩幅・蹴り出しの3点で整理しました。
            <br className="hidden md:block" />
            3商品は公式サイトで確認できる内容で紹介します。
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      <div className="max-w-3xl mx-auto px-4 mt-6">
        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5">
          <p className="text-sm font-bold text-gray-900 mb-3">インソールでの対策に進む</p>
          <div className="space-y-2">
          <a href="/articles/walking-insole/" className="block bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-[#6f543c] hover:bg-[#faf7f3] transition-colors">ウォーキング用インソールの選び方</a>
          <a href="/diagnosis/" className="block bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-[#6f543c] hover:bg-[#faf7f3] transition-colors">30秒診断で自分に合うインソールを探す</a>
          <a href="/articles/how-to-choose/" className="block bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-[#6f543c] hover:bg-[#faf7f3] transition-colors">失敗しないインソールの選び方</a>
          </div>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事の内容</p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li><a href="#mechanism" className="hover:text-[#8a6a4f] transition-colors">1. ダイエットインソールが痩せるのを助ける仕組み</a></li>
            <li><a href="#posture" className="hover:text-[#8a6a4f] transition-colors">2. 歩行姿勢の基本</a></li>
            <li><a href="#technique" className="hover:text-[#8a6a4f] transition-colors">3. 消費カロリーを上げる歩き方テクニック</a></li>
            <li><a href="#routine" className="hover:text-[#8a6a4f] transition-colors">4. 日常に取り入れるウォーキングルーティン</a></li>
            <li><a href="#product" className="hover:text-[#8a6a4f] transition-colors">5. 歩き方別おすすめインソール</a></li>
            <li><a href="#faq" className="hover:text-[#8a6a4f] transition-colors">6. よくある質問（FAQ）</a></li>
            <li><a href="#summary" className="hover:text-[#8a6a4f] transition-colors">7. まとめ</a></li>
          </ol>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <section id="mechanism" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">ダイエットインソールが痩せるのを助ける仕組み</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">ダイエットインソールは「入れるだけで痩せる魔法のアイテム」ではありません。正しい姿勢と筋肉の使い方をサポートすることで、歩行時の消費カロリーを向上させるツールです。その仕組みを理解することで、より効果的に活用できるようになります。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">足裏アーチの支持による姿勢改善</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">ダイエットインソールの核となる機能は、足裏のアーチサポートです。3つのアーチ（内側縦アーチ・外側縦アーチ・横アーチ）を正しい位置で支えることで、足元から骨盤、背骨にかけてのアライメントが整います。姿勢が正しくなると、歩行時に体幹の筋肉が適切に働き、消費カロリーの向上につながります。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">正しい重心移動の促進</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">高機能なダイエットインソールは、歩行時の重心移動をスムーズにする設計になっています。かかとから着地し、足裏の外側を通って、親指の付け根で蹴り出す一連の動作（ローリング運動）を促すことで、ふくらはぎ・太もも・臀部の筋肉が効率的に使われます。これにより、同じ歩数でも消費カロリーが向上します。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">骨盤周りの筋肉活性化</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">足元が安定すると骨盤が正しい位置に戻り、骨盤周り（大臀筋・中臀筋・腸腰筋）の筋肉が正しく使われるようになります。骨盤周りの大きな筋肉が活性化されると、基礎代謝の向上にもつながり、歩いていない時間帯の消費カロリーも増加します。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">歩行の継続性向上</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">ダイエットで最も大切なのは「継続」です。インソールで足の疲れを軽減することで、より長い時間・長い距離を歩けるようになります。疲れにくいから歩ける、歩けるから痩せるという好循環が生まれ、無理なくダイエットを継続できます。</p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-amber-700">ポイント：</span>
              ダイエットインソールは「姿勢改善」「重心移動の最適化」「筋肉活性化」「継続性向上」の4つのメカニズムで、歩行のダイエット効果を高めます。
            </p>
          </div>
        </section>

        <section id="posture" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">歩行姿勢の基本</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">インソールの効果を最大限に引き出すための正しい歩行姿勢を解説します。以下のポイントを意識して歩いてください。</p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">頭の位置：天井から糸で吊られるイメージ</h3>
              <p className="text-sm text-gray-700 leading-relaxed">頭のてっぺんを天井から糸で吊られているイメージで、背筋をまっすぐに伸ばしてください。顎を軽く引き、視線は10〜15m先を見ます。スマートフォンを見ながらの歩行は姿勢が崩れ、インソールの効果が半減するため避けてください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">肩と腕：リラックスして自然に振る</h3>
              <p className="text-sm text-gray-700 leading-relaxed">肩の力を抜き、腕は自然に前後に振ります。肘を軽く曲げ（約90度）、腕を意識的に後ろに引くと、上半身の回旋が加わり消費カロリーが向上します。腕を振ることで歩行リズムが安定し、歩幅も自然と広がります。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">骨盤：やや前傾を意識する</h3>
              <p className="text-sm text-gray-700 leading-relaxed">骨盤をやや前傾させ、おへそを少し引き上げるイメージで歩いてください。骨盤が正しい位置にあると、臀部の筋肉（大臀筋）が効果的に使われ、歩行のパワーが増します。インソールのアーチサポートが骨盤の安定をサポートしてくれるため、意識的に前傾姿勢を取りやすくなります。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">着地：かかとからしっかりと</h3>
              <p className="text-sm text-gray-700 leading-relaxed">着地はかかとの外側から行い、足裏の外側を通って親指の付け根で蹴り出します。このローリング運動を意識することで、ふくらはぎの筋肉（ヒラメ筋・腓腹筋）が効率的に使われ、脚全体の引き締め効果が期待できます。インソールの設計がこの自然な重心移動を促してくれます。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">歩幅：普段より少し広めに</h3>
              <p className="text-sm text-gray-700 leading-relaxed">歩幅を普段より5〜10cm広げることで、股関節の可動域が広がり、臀部と太ももの筋肉への刺激が増します。ただし無理に広げすぎると膝や腰に負担がかかるため、自然に足が出る範囲で少し意識的に広げる程度にとどめてください。</p>
            </div>
          </div>
        </section>

        <section id="technique" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">消費カロリーを上げる歩き方テクニック</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">正しい姿勢をベースに、さらに消費カロリーを向上させるテクニックを紹介します。</p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">インターバルウォーキング</h3>
              <p className="text-sm text-gray-700 leading-relaxed">3分間の早歩き（時速6km程度）と3分間のゆっくり歩き（時速4km程度）を交互に繰り返すインターバルウォーキングは、一定速度で歩くよりも脂肪燃焼効率が高いことが研究で示されています。心拍数の変動が大きいほど、EPOC（運動後過剰酸素消費量）が増加し、歩行後も脂肪が燃えやすい状態が続きます。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">坂道を積極的に活用</h3>
              <p className="text-sm text-gray-700 leading-relaxed">上り坂を歩くと、平地と比べて消費カロリーが1.5〜2倍に増加します。通勤ルートに坂道を含めたり、階段を使ったりすることで、同じ歩行時間でもダイエット効果が大幅に向上します。インソールのアーチサポートが坂道での足裏の安定性を高め、安全に歩けます。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">お腹を引き締めて歩く（ドローイン）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">歩行中にお腹を軽く凹ませる（ドローイン）を意識すると、腹横筋が常に働き、体幹が安定します。体幹が安定するとインソールの姿勢改善効果との相乗効果が生まれ、歩行フォームがさらに美しくなります。お腹周りの引き締め効果も期待できる一石二鳥のテクニックです。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">大股で蹴り出しを意識</h3>
              <p className="text-sm text-gray-700 leading-relaxed">蹴り出し時に後ろ足のつま先でしっかりと地面を押すことを意識してください。この「プッシュオフ」の動作により、臀部（お尻）とハムストリングス（太もも裏）の筋肉が強く刺激されます。インソールが正しい蹴り出し方向を促してくれるため、自然と効果的な蹴り出しができるようになります。</p>
            </div>
          </div>
        </section>

        <section id="routine" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">日常に取り入れるウォーキングルーティン</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">無理なく続けられるウォーキングルーティンの例を紹介します。生活スタイルに合わせてカスタマイズしてください。</p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">通勤活用型（忙しい方向け）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">最寄り駅の一駅前で降りて歩く、エスカレーターやエレベーターの代わりに階段を使うなど、通勤時間をウォーキングタイムに変換します。片道15分の追加歩行でも、往復で約2,000歩・消費カロリー100kcal以上の増加が見込めます。インソール入りのスニーカーで通勤し、職場で靴を履き替えるのもおすすめです。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">朝ウォーキング型（早起きできる方向け）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">朝食前の20〜30分のウォーキングは、空腹時のため脂肪燃焼効率が高いと言われています。朝の光を浴びることで体内時計がリセットされ、セロトニンの分泌も促進されるため、メンタル面の改善効果も期待できます。起床後に水分を摂ってから出発してください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">食後ウォーキング型（血糖値対策も兼ねる方向け）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">食後15〜30分以内に10〜15分歩くと、食後の血糖値上昇を抑える効果があります。血糖値の急上昇は脂肪蓄積の原因になるため、食後ウォーキングはダイエットに非常に効果的です。昼食後の散歩を習慣化するだけでも、大きな差が生まれます。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">週末集中型（平日忙しい方向け）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">平日に時間が取れない方は、週末に40〜60分のまとまったウォーキング時間を確保してください。公園や川沿いなど、景色の良いコースを歩くことで気分転換にもなり、継続のモチベーションが維持できます。平日は通勤での追加歩行を組み合わせると効果的です。</p>
            </div>
          </div>
        </section>

        <section id="product" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">歩き方別おすすめインソール</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">3商品を、公式サイトで確認できる内容で紹介します。</p>

          <div className="bg-white border-2 border-[#8a6a4f] rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">特許構造</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ピットソール（Pitsole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">足裏の立方骨（キュボイド）を支える構造に、BMZ社の特許（特許第4733957号ほか・販売元の株式会社セレスの公式ニュースリリース 2022年4月）が使われているインソールです。特許は構造についてのもので、姿勢や体型の変化を保証するものではありません。</p>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>BMZ社の特許構造（特許番号は販売元の公式リリースで確認）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>サイズはXS〜Lの4サイズ（公式ショップ）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>累計200万足（2025年4月時点）の実績で信頼性が高い</span></li>
            </ul>
            <Link href="/pitsole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ピットソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">美姿勢ウォーク</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ランウェイキュアソール（RUNWAY CURE SOLE）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">販売元のFLOReが「足元から身体バランスを整える機能性インソール」として案内している、3点アーチサポート設計のインソールです。ヒップアップなど体型の変化についての案内は公式サイトにありません（2026年11月29日確認）。</p>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>サイズはM（22.5〜23.5cm）・L（24.0〜25.0cm）の2サイズ</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>メーカーの公式店はFLORe公式ショップ楽天市場店</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>3点アーチサポート設計で足裏を支える</span></li>
            </ul>
            <Link href="/runway-cure-sole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ランウェイキュアソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">全身バランス</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">スリムアップインソール（Slim Up Insole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">美容整体師の井上剛志氏が監修したと公式通販（一番星）が案内しているインソールです。カロリー消費や体型の変化についての具体的な案内は公式サイトにありません（2026年11月29日確認）。</p>
            <SupervisorSource className="mt-2" />
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>美容整体師 井上剛志氏の監修（公式通販の記載）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>公式通販の価格は1足6,980円（税込）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>サイズはS（23.0〜24.5cm）・M（25.0〜26.5cm）</span></li>
            </ul>
            <Link href="/slim-up-insole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">スリムアップインソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              3商品の料金・機能・口コミを一覧で比較したい方は
              <Link href="/ranking/" className="text-[#8a6a4f] font-bold hover:underline">おすすめランキングページ</Link>をご覧ください。
            </p>
          </div>
        </section>

        <section id="faq" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">よくある質問（FAQ）</h2>
          <div className="space-y-4">
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">ダイエットインソールを入れるだけで痩せますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">インソールを入れるだけで痩せるわけではありません。インソールで体重がどれだけ変わるかについて、3商品の公式サイトに期間や数値の案内はありません（2026年11月29日確認）。歩く量や食事とあわせて考えてください。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">1日何歩歩けばダイエット効果がありますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">厚生労働省の「健康づくりのための身体活動基準2023」は、成人に1日60分以上（約8,000歩相当）の歩行を含む身体活動をすすめています。インソールを使えば少ない歩数で同じ効果が得られる、という案内は3商品の公式サイトにありません。まずは今の歩数に少しずつ上乗せしてください。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">どのくらいの期間で効果を実感できますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">効果を感じるまでの期間について、3商品の公式サイトに具体的な案内はありません（2026年11月29日確認）。期間を区切って様子を見る場合も、歩く量や食事の変化とあわせて記録しておくと判断しやすくなります。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">ダイエットインソールでの歩き方は速歩きの方が良いですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">必ずしも速く歩く必要はありません。歩く速さの目安について、3商品の公式サイトに案内はありません。フォームが崩れない、無理のない速さで歩いてください。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">インソールを入れて歩くと筋肉痛になることがありますが大丈夫ですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">使い始めに足裏の違和感や痛みを感じることがあります。公式サイトには、違和感や痛みが効果の表れであるといった案内や、慣らし方の案内はありません（2026年11月29日確認）。痛みが強い・続く場合は使用を中止し、医師にご相談ください。</div>
            </details>
          </div>
        </section>

        <section id="summary" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">まとめ</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">インソールを使うときも、歩き方そのものを見直すことが基本です。「姿勢を正す」「歩幅を広げる」「蹴り出しを意識する」の3つは、日常の歩行を見直すきっかけになります。</p>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 mb-6">
            <p className="text-sm font-bold text-gray-900 mb-3">今回紹介した3商品</p>
            <ul className="text-sm text-gray-700 space-y-2">
              <li><Link href="/pitsole/" className="text-[#8a6a4f] font-bold hover:underline">ピットソール</Link>：BMZ社の特許構造（販売元の公式リリースで特許番号を確認）。XS〜Lの4サイズ。</li>
              <li><Link href="/runway-cure-sole/" className="text-[#8a6a4f] font-bold hover:underline">ランウェイキュアソール</Link>：3点アーチサポート設計。M・Lの2サイズ。</li>
              <li><Link href="/slim-up-insole/" className="text-[#8a6a4f] font-bold hover:underline">スリムアップインソール</Link>：美容整体師 井上剛志氏の監修（公式通販の記載）。1足6,980円（税込）。</li>
            </ul>
          </div>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">ダイエットは継続が最も大切です。インソールは歩くときの補助として考え、歩く量と食事をあわせて無理なく続けてください。</p>

          <div className="text-center">
            <Link href="/ranking/" className="inline-block bg-[#8a6a4f] text-white font-bold text-sm md:text-base px-8 py-3 rounded-full hover:bg-[#8a6a4f] transition-colors shadow-md">3商品の詳細比較ランキングを見る</Link>
          </div>
        </section>
      </article>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/walking-diet/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">歩くだけダイエットの効果は本当？</p></Link>
            <Link href="/articles/diet-mechanism/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">ダイエットインソールが痩せる仕組み</p></Link>
            <Link href="/articles/walking-insole/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">ウォーキング用インソールおすすめ</p></Link>
            <Link href="/ranking/" className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50"><p className="text-sm font-semibold text-[#8a6a4f]">おすすめダイエットインソール3選を見る</p></Link>
          </div>
        </div>
      </section>
    </>
  );
}
