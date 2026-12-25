import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title:
    "デスクワークの足の疲れにインソールは効果ある？おすすめと対策",
  description:
    "デスクワーク中心の方の足の疲れ・むくみ対策にインソールは効果があるのか？座りっぱなしの影響と、通勤・休憩時のインソール活用法、おすすめ製品を紹介。",
  openGraph: { images: ["/og-default.png"],
    title:
      "デスクワークの足の疲れにインソールは効果ある？おすすめと対策｜ソールラボ",
    description:
      "デスクワークの足の疲れ・むくみ対策にインソールは有効？おすすめ製品と活用法を解説。",
    url: "https://sole-laboratory.com/articles/desk-work/",
    type: "article",
  },
  alternates: {
    canonical: "https://sole-laboratory.com/articles/desk-work/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "デスクワークの足の疲れにインソールは効果ある？おすすめと対策",
  description:
    "デスクワーク中心の方の足の疲れ・むくみ対策にインソールは効果があるのか解説。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-28",
  dateModified: "2026-12-10",
};

const faqs = [
  {
    question: "デスクワーク中にインソールを使う意味はありますか？",
    answer:
      "座っている間については、3製品の公式サイトに説明がありません。いずれも靴に入れて歩くときの設計として案内されているため、座ったままの時間に働くとは書かれていません。通勤やオフィス内の移動、昼休みの散歩など、歩く場面で使うものと考えてください。",
  },
  {
    question: "デスクワークで1日何歩くらい歩けばインソールの効果がありますか？",
    answer:
      "歩数の目安は、3製品の公式サイトのいずれにも書かれていません。公式で確認できるのはピットソールの臨床試験の条件（週5日以上・3か月の使用）だけで、1日何歩という条件は示されていません。そのため当サイトでは歩数の基準を設けず、通勤や昼休みなど歩く機会に使うことをおすすめしています。",
  },
  {
    question: "デスクワークの足のむくみにインソールは効果がありますか？",
    answer:
      "むくみへの働きは、3製品の公式サイトのいずれにも記載がありません（2026年12月10日確認）。スリムアップインソールのみ、指圧代用器としての効果が公式に記載されています。むくみが続く場合は製品に期待するより、医療機関に相談してください。",
  },
  {
    question: "オフィス用のスリッパにインソールを入れても効果はありますか？",
    answer:
      "スリッパは足をホールドする力が弱いため、インソールのアーチサポートが正しく機能しない場合があります。効果を最大化するには、足をしっかりホールドするスニーカーやウォーキングシューズに入れて、通勤時や外出時に使うのがおすすめです。",
  },
  {
    question: "デスクワークの方におすすめのダイエットインソールはどれですか？",
    answer:
      "歩行量が少ない方に向く製品は、公式の情報からは特定できません。ピットソールは3点アーチサポート設計で、販売元の発表に特許番号（特許第7025762号）が記載されています。ただし「少ない歩数でも働く」という案内は公式にありません。価格を抑えたい場合はスリムアップインソールも選択肢になります（単品6,980円・2026年12月確認）。",
  },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "ホーム",
      item: "https://sole-laboratory.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "知識・コラム一覧",
      item: "https://sole-laboratory.com/articles/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "デスクワークの足の疲れ対策",
      item: "https://sole-laboratory.com/articles/desk-work/",
    },
  ],
};

export default function DeskWorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData),
        }}
      />

      <Breadcrumb
        items={[
          { label: "知識・コラム一覧", href: "/articles/" },
          { label: "デスクワークの足の疲れ対策" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#8a6a4f] font-medium mb-2">
            悩み別インソール活用法
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            デスクワークの足の疲れに
            <br />
            <span className="text-[#8a6a4f]">インソール</span>は効果ある？
            <br />
            おすすめと対策
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            「座りっぱなしなのに足が疲れる」「夕方になると足がパンパン」そんなデスクワーカーの悩みに、インソールはどこまで効果があるのか。答えと、歩行量が少ない方でも効果を引き出す活用法を解説します。
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-[#f3ece4] text-[#6f543c] px-3 py-1 rounded-full font-medium">
              デスクワーク 足の疲れ
            </span>
            <span className="bg-[#f3ece4] text-[#6f543c] px-3 py-1 rounded-full font-medium">
              インソール 効果
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              2026年7月更新
            </span>
          </div>
        </div>
      </section>

      {/* 結論 */}
      <div className="max-w-3xl mx-auto px-4 mt-8">
        <VerificationNote />
      </div>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            結論：デスクワーク中の効果は限定的、活用法次第で変わる
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              はじめにお伝えすると、ダイエットインソールは<strong>歩くことで効果を発揮する</strong>設計です。デスクワーク中（座っている間）のダイエット効果はほとんど期待できません。
            </p>
            <p>
              しかし、デスクワーカーでもインソールが全く意味がないわけではありません。<strong>通勤時の歩行</strong>、<strong>昼休みの散歩</strong>、<strong>オフィス内の移動</strong>など、歩く場面でインソールの効果は発揮されます。重要なのは「いかに歩く機会を作るか」です。
            </p>
          </div>

          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-[#c9a76c]">当サイトのスタンス：</span>
              多くの競合サイトはデスクワーカーにも無条件にインソールを勧めていますが、それは正確ではありません。歩行量が極端に少ない方にとって、インソール単体でのダイエット効果は限られます。ただし、通勤時の活用と歩行量の工夫で十分な効果を引き出すことは可能です。
            </p>
          </div>
        </div>
      </section>

      {/* デスクワークが体に与える影響 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            デスクワークが足・体に与える5つの影響
          </h2>

          <div className="space-y-4">
            {[
              {
                num: "01",
                title: "血流の低下による足のむくみ",
                desc: "長時間座り続けると下半身の血流が低下し、重力の影響で足に水分が溜まりやすくなります。夕方に靴がきつく感じるのはこのためです。ふくらはぎのポンプ機能が使われないことが主な原因です。",
              },
              {
                num: "02",
                title: "足裏アーチの崩れ",
                desc: "歩かない生活が続くと、足裏の筋肉が衰えてアーチが崩れやすくなります。アーチが崩れると扁平足傾向になり、立った時や歩いた時の疲れやすさが増します。",
              },
              {
                num: "03",
                title: "猫背・骨盤の後傾",
                desc: "デスクワークでは前かがみの姿勢が続くため、猫背と骨盤の後傾が起きやすくなります。これは腰痛や下半身太りの原因となり、歩行時の姿勢にも悪影響を及ぼします。",
              },
              {
                num: "04",
                title: "基礎代謝の低下",
                desc: "1日の大半を座って過ごすと、筋肉の活動量が極端に減少し、基礎代謝が低下します。同じ食事量でも太りやすくなり、痩せにくい体質に変わっていきます。",
              },
              {
                num: "05",
                title: "冷え性の悪化",
                desc: "血流の低下に伴い、足先の冷えが悪化します。冷えは脂肪の蓄積を促進し、セルライトの原因にもなります。特に冬場のオフィスでは深刻な問題です。",
              },
            ].map((item) => (
              <div key={item.num} className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <span className="text-2xl font-bold text-[#8a6a4f] shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* デスクワーカーのインソール活用法 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            デスクワーカーのインソール活用法5選
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              デスクワーク中心でも、工夫次第でインソールの効果を引き出すことは可能です。以下の5つの活用法を実践してみてください。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "通勤靴にインソールを入れる",
                desc: "最も確実な方法。通勤で往復20〜30分歩くだけでも約3,000〜5,000歩を確保できます。電車通勤の方は1駅手前で降りるだけで+1,000〜2,000歩。毎日の積み重ねが大きな差になります。",
                tag: "歩数の目安：約3,000〜5,000歩",
              },
              {
                title: "昼休みに15分のウォーキング",
                desc: "昼食後に15分歩くだけで約1,500〜2,000歩。食後の血糖値上昇を抑える効果もあり、午後の眠気防止にもつながります。インソール入りのスニーカーに履き替えるのが理想です。",
                tag: "歩数の目安：約1,500〜2,000歩",
              },
              {
                title: "エレベーターの代わりに階段を使う",
                desc: "オフィス内の移動で階段を使う習慣をつけてください。階段昇降は平地歩行の2〜3倍のカロリーを消費します。インソールのアーチサポートにより正しい体重移動で階段を上れます。",
                tag: "消費エネルギー：平地歩行の2〜3倍",
              },
              {
                title: "遠くのトイレ・給湯室を使う",
                desc: "わざと遠いトイレや給湯室を利用することで、こまめな歩行機会を作れます。歩く回数を増やす工夫のひとつです（血流への働きを示す出典は確認できていません）。",
                tag: "目安：1時間に1回・5分程度",
              },
              {
                title: "退勤後に一駅分歩く",
                desc: "退勤後に1駅分（15〜20分）歩く習慣をつけてください。1日の終わりにインソール入りの靴でウォーキングすることで、歩数を効率的に稼げます。音楽やポッドキャストを聴きながら歩けばストレス発散にも。",
                tag: "所要：1駅分 15〜20分",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-base font-bold text-gray-900">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-[#c9a76c] font-medium mb-2">
                  {item.tag}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* デスクワーカー向け1日スケジュール */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            デスクワーカーの理想的なインソール活用スケジュール
          </h2>

          <div className="space-y-3">
            {[
              { time: "7:30", action: "通勤開始：インソール入りスニーカーで出発", steps: "+1,500歩" },
              { time: "8:00", action: "1駅手前で下車、オフィスまで歩く", steps: "+1,000歩" },
              { time: "10:00", action: "休憩で遠くの給湯室まで歩く", steps: "+200歩" },
              { time: "12:00", action: "昼食後にオフィス周辺を15分散歩", steps: "+1,500歩" },
              { time: "15:00", action: "階段で別フロアのトイレを利用", steps: "+300歩" },
              { time: "18:00", action: "退勤：1駅手前で降りて歩く", steps: "+1,500歩" },
              { time: "合計", action: "1日の歩数合計", steps: "約6,000歩" },
            ].map((item) => (
              <div key={item.time} className={`flex items-center gap-4 p-3 rounded-lg ${item.time === "合計" ? "bg-[#8a6a4f] text-white" : "bg-white border border-gray-200"}`}>
                <span className={`text-sm font-bold shrink-0 w-16 ${item.time === "合計" ? "text-white" : "text-[#8a6a4f]"}`}>
                  {item.time}
                </span>
                <span className={`text-sm flex-1 ${item.time === "合計" ? "text-white font-bold" : "text-gray-700"}`}>
                  {item.action}
                </span>
                <span className={`text-sm font-medium shrink-0 ${item.time === "合計" ? "text-white font-bold" : "text-[#c9a76c]"}`}>
                  {item.steps}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-xl p-5">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-emerald-700">ポイント：</span>
              デスクワーク中心でも、通勤と昼休みの工夫だけで約6,000歩を確保できます。これはダイエットインソールの効果を実感するのに十分な歩数です。特別な運動時間を確保する必要はありません。
            </p>
          </div>
        </div>
      </section>

      {/* デスクワーカー向けおすすめインソール */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            デスクワーカーにおすすめのインソール3選
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              歩行量が限られるデスクワーカーにとって、少ない歩数でも効率的に効果を発揮するインソールを選ぶことが重要です。
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-white border-2 border-[#8a6a4f] rounded-xl p-5 md:p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm bg-[#8a6a4f] text-white px-3 py-1 rounded-full font-bold">
                  1位
                </span>
                <h3 className="text-base font-bold text-gray-900">
                  ピットソール
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                世界特許取得のキュボイドサポートにより、3つのアーチを同時にサポート。少ない歩数でも効率的に姿勢改善と筋肉活性化が期待できるため、デスクワーカーに最もおすすめです。
              </p>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-gray-500">単品：6,578円</span>
                <span className="text-[#c9a76c] font-bold">セット：4,026円/足〜（公式サイトにて2026年7月確認）</span>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm bg-gray-500 text-white px-3 py-1 rounded-full font-bold">
                  2位
                </span>
                <h3 className="text-base font-bold text-gray-900">
                  スリムアップインソール
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                美容整体師の監修で、公式は「姿勢を整え足裏刺激し、美脚を目指す特殊構造」と説明しています。サイズはS（23.0〜24.5cm）とM（25.0〜26.5cm）の2サイズ展開（公式サイトにて2026年7月確認）。価格は公式通販で1足6,980円（税込）で、セット販売の記載はありません（2026年11月2日確認）。
              </p>
              <SupervisorSource className="mt-2" />
              <div className="flex items-center gap-4 text-sm">
                <span className="text-gray-500">単品：6,980円</span>
                <span className="text-[#c9a76c] font-bold">セット：4,480円/足〜</span>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm bg-gray-400 text-white px-3 py-1 rounded-full font-bold">
                  3位
                </span>
                <h3 className="text-base font-bold text-gray-900">
                  ランウェイキュアソール
                </h3>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                3点アーチサポート設計による美姿勢サポートが特徴です。ただし女性向け（22.5〜25.0cm）のため、男性デスクワーカーには対応していません。
              </p>
              <div className="flex items-center gap-4 text-sm">
                <span className="text-gray-500">単品：6,980円</span>
                <span className="text-[#c9a76c] font-bold">セット：約5,987円/足〜</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* インソール以外の対策 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            インソール以外のデスクワーク疲れ対策
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              インソールだけに頼らず、以下のような対策も知られています（いずれも当サイトで検証した内容ではありません）。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "座ったままのつま先立ち運動",
                desc: "座ったまま両足のかかとを上げ下げする運動。ふくらはぎのポンプ機能を活性化し、血流を改善します。1時間に10回×3セットが目安。",
              },
              {
                title: "足首回し・足指グーパー",
                desc: "足首を大きく回したり、足指をグーパーする運動。足裏の筋肉を活性化し、アーチの崩れを防ぎます。会議中でもこっそりできます。",
              },
              {
                title: "着圧ソックスの活用",
                desc: "着圧ソックスはデスクワーク中の対策として知られています。インソールとの併用による働きを示す出典は確認できていません。",
              },
              {
                title: "スタンディングデスクの導入",
                desc: "立ち座りを切り替える働き方です。立っている間にインソール入りの靴を履く使い方もできますが、座り続ける場合との差を示す出典は確認できていません。",
              },
              {
                title: "こまめな水分補給",
                desc: "水分をこまめに摂ることで、トイレに行く回数が増え、自然と歩行機会が増えます。1時間にコップ1杯の水分補給を心がけてください。",
              },
              {
                title: "退勤後のストレッチ",
                desc: "1日の終わりにふくらはぎ・太もも・股関節を伸ばす方法が知られています。時間や効き方を示す出典は確認できていません。",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* デスクワーカーが避けるべきNG行動 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
              デスクワーカーが避けるべきNG行動
            </h2>
            <ul className="space-y-3">
              {[
                "インソールを入れたまま1日中座りっぱなしで効果を期待する",
                "1ヶ月未満で「効果なし」と判断して使用をやめる",
                "通勤以外の歩行機会を全く増やさない",
                "食事量を増やしてしまう（インソールを使い始めたから大丈夫という油断）",
                "サイズの合わないインソールを無理に使い続ける",
              ].map((item) => (
                <li
                  key={item}
                  className="text-sm text-gray-600 flex items-start gap-2"
                >
                  <span className="text-red-400 shrink-0 mt-0.5">
                    &#10007;
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 関連ページ */}
      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-lg font-bold text-gray-900 mb-4">関連ページ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link href="/articles/standing-work/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">立ち仕事のインソールの選び方｜厚労省の指針と3商品の公式情報</p>
              <p className="text-xs text-gray-500 mt-1">立ち仕事の足の疲れ対策とおすすめインソール</p>
            </Link>
            <Link href="/articles/walking-insole/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ウォーキング用インソールおすすめ3選</p>
              <p className="text-xs text-gray-500 mt-1">歩きやすさと痩せ効果を両立するインソール</p>
            </Link>
            <Link href="/articles/swelling-insole/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">足のむくみ対策インソールの効果と選び方</p>
              <p className="text-xs text-gray-500 mt-1">むくみ軽減に効果的なインソールの選び方</p>
            </Link>
            <Link href="/ranking/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ダイエットインソールおすすめ3選を比較</p>
              <p className="text-xs text-gray-500 mt-1">ピットソール・ランウェイキュアソール・スリムアップインソールを比較</p>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            よくある質問（FAQ）
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="bg-white border border-gray-200 rounded-lg group">
                <summary className="cursor-pointer text-base font-bold text-gray-900 list-none flex items-center justify-between gap-2 px-5 py-4">
                  <span className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] shrink-0">Q.</span>
                    {faq.question}
                  </span>
                  <span className="text-gray-400 group-open:rotate-180 transition-transform shrink-0">
                    &#9662;
                  </span>
                </summary>
                <p className="px-5 pb-4 text-sm text-gray-600 leading-relaxed pl-10">
                  <span className="text-[#8a6a4f] font-bold">A.</span>{" "}
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            まとめ：デスクワーカーこそ「歩く工夫」でインソールを活かそう
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              デスクワーク中心の方にとって、ダイエットインソールのデスクワーク中の効果は限定的です。しかし、通勤時の活用、昼休みの散歩、階段利用などの工夫を加えることで、1日6,000歩程度を確保でき、インソールの効果を十分に引き出すことができます。
            </p>
            <p>
              インソールは「歩く場面で使うもの」と考え、歩く機会を増やすことをおすすめします。着圧ソックスやストレッチなどの対策もありますが、組み合わせたときの効き方を示す出典は確認できていません。
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/ranking/"
              className="inline-block bg-[#8a6a4f] hover:bg-[#6f543c] text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              おすすめインソールランキングを見る
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
