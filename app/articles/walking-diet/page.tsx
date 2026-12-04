import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "歩くだけダイエットの効果と正しい歩き方｜インソールの役割も解説",
  description:
    "歩くだけダイエットの効果を厚生労働省の身体活動基準をもとに解説。正しい歩き方・時間・頻度と、インソールに期待できること・できないことを整理します。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/walking-diet/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "歩くだけダイエットの効果と正しい歩き方｜インソールの役割も解説",
  description:
    "歩くだけダイエットの効果を厚生労働省の身体活動基準をもとに解説。正しい歩き方・時間・頻度と、インソールに期待できること・できないことを整理します。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-08",
  dateModified: "2026-11-30",
};

const faqs = [
  {
    question: "歩くだけダイエットはどれくらいで効果が出ますか？",
    answer:
      "効果が出るまでの期間は、体格・食事・歩く量で大きく変わるため一律には言えません。体重だけで判断せず、歩いた時間や歩数を記録しながら続けて様子を見てください。",
  },
  {
    question: "歩くだけで本当にお腹の脂肪は落ちますか？",
    answer:
      "ウォーキングは有酸素運動のため、継続することで体全体の体脂肪が減少します。お腹周りだけを部分的に落とすことはできませんが、全身の脂肪燃焼の結果としてお腹周りも徐々にスッキリしていきます。",
  },
  {
    question: "雨の日はどうすればいいですか？",
    answer:
      "ショッピングモールや地下街でのウォーキング、自宅での踏み台昇降、階段の上り下りなどで代替できます。大切なのは継続することなので、天候に左右されない代替プランを用意しておいてください。",
  },
  {
    question: "インソールを入れるだけで痩せますか？",
    answer:
      "インソールを入れるだけで体重が減ることはありません。当サイトで紹介している3商品の公式サイトにも、インソール単体で痩せることを示すデータは掲載されていません（2026年11月29日確認）。歩く習慣を続けるための道具のひとつとして考えてください。",
  },
  {
    question: "ウォーキングとジョギングではどちらがダイエットに効果的ですか？",
    answer:
      "短時間での消費カロリーはジョギングが上ですが、ウォーキングは膝や腰への負担が少なく長時間・長期間続けやすいメリットがあります。ダイエットは続けることが大切なので、無理なく続けられるほうを選んでください。",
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

export default function WalkingDietPage() {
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
      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "歩くだけダイエット" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-emerald-50 to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-emerald-600 font-medium mb-2">
            ダイエットコラム
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            歩くだけダイエットは本当に効果ある？
            <br />
            <span className="text-emerald-600">インソール</span>
            で効率UP
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            「歩くだけで痩せるなんて本当？」そんな疑問に、厚生労働省の身体活動基準をもとにお答えします。正しいウォーキング方法と、インソールに期待できること・できないことも整理しました。
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">
              歩くだけダイエット
            </span>
            <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">
              インソール効果
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              2026年4月更新
            </span>
          </div>
        </div>
      </section>

      {/* 歩くだけダイエットとは？ */}
      <div className="max-w-3xl mx-auto px-4 mt-8">
        <VerificationNote />
      </div>

      <div className="max-w-3xl mx-auto px-4 mt-6">
        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5">
          <p className="text-sm font-bold text-gray-900 mb-3">インソールでの対策に進む</p>
          <div className="space-y-2">
          <a href="/articles/diet-mechanism/" className="block bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-[#6f543c] hover:bg-[#faf7f3] transition-colors">インソールでダイエットを補助する仕組み</a>
          <a href="/diagnosis/" className="block bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-[#6f543c] hover:bg-[#faf7f3] transition-colors">30秒診断で自分に合うインソールを探す</a>
          <a href="/ranking/" className="block bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-[#6f543c] hover:bg-[#faf7f3] transition-colors">ダイエットインソール比較ランキング</a>
          </div>
        </div>
      </div>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            歩くだけダイエットとは？
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              歩くだけダイエットとは、特別な運動器具やジム通いをせず、日常のウォーキングを意識的に行うことで体重減少を目指すダイエット法です。激しい運動が苦手な方や、忙しくてまとまった運動時間が取れない方に特に人気があります。
            </p>
            <p>
              通勤・買い物・散歩など、誰もが日常的に行う「歩く」という動作を最大限に活用するため、始めるハードルが非常に低いのが最大の特徴です。特別な準備も費用もほとんど必要ありません。
            </p>
            <p>
              ただし、「歩くだけで簡単に痩せる」というイメージが先行しがちですが、実際には正しい知識と継続が不可欠です。闇雲に歩くのではなく、フォーム・時間・頻度を意識することで初めてダイエット効果が期待できます。
            </p>
          </div>
        </div>
      </section>

      {/* 科学的根拠 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            歩くだけで本当に痩せる？公的な基準から見る効果
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              ウォーキングにはダイエット効果があります。ウォーキングは代表的な有酸素運動であり、脂肪をエネルギー源として消費する運動です。
            </p>
            <p>
              厚生労働省の「健康づくりのための身体活動基準2023」では、成人に対して1日60分以上（約8,000歩相当）の歩行を含む身体活動を推奨しています。適度なウォーキングの継続が、肥満予防や生活習慣病リスクの低減に寄与することは多くの研究で示されています。
            </p>
          </div>

          <div className="card mt-8">
            <h3 className="text-base font-bold text-gray-900 mb-4">
              ウォーキングの消費カロリー目安（体重60kgの場合）
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-2 text-left text-gray-500 font-medium">
                      時間
                    </th>
                    <th className="py-2 text-left text-gray-500 font-medium">
                      通常歩行（4km/h）
                    </th>
                    <th className="py-2 text-left text-gray-500 font-medium">
                      早歩き（6km/h）
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 text-gray-900">20分</td>
                    <td className="py-2 text-gray-900">約63kcal</td>
                    <td className="py-2 text-gray-900 font-medium">
                      約105kcal
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 text-gray-900">30分</td>
                    <td className="py-2 text-gray-900">約95kcal</td>
                    <td className="py-2 text-gray-900 font-medium">
                      約158kcal
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-2 text-gray-900">60分</td>
                    <td className="py-2 text-gray-900">約189kcal</td>
                    <td className="py-2 text-gray-900 font-medium">
                      約315kcal
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              ※ METs法による概算値。個人の体格・歩き方により変動します。
            </p>
          </div>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mt-8">
            <p>
              脂肪1kgを燃焼させるには約7,200kcalの消費が必要です。毎日30分の早歩きウォーキングを続ければ、月に約4,740kcal（約0.66kgの脂肪に相当）を追加で消費できる計算になります。食事を変えなくても、半年で約4kgの減量が理論上可能です。
            </p>
            <p>
              また、ウォーキングは脂肪燃焼だけでなく、基礎代謝の維持・向上にも寄与します。筋肉量を適度に保つことで、安静時のカロリー消費も高まり、太りにくい体質づくりにつながります。
            </p>
          </div>
        </div>
      </section>

      {/* 正しいやり方 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            歩くだけダイエットの正しいやり方
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              効果を最大化するには、ただ漫然と歩くのではなく、いくつかのポイントを意識することが重要です。以下の5つのポイントを押さえてください。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                num: "01",
                title: "正しい姿勢を保つ",
                desc: "背筋を伸ばし、顎を引いて目線はやや前方に。骨盤を軽く前傾させるイメージで立つと、自然と良い姿勢になります。",
              },
              {
                num: "02",
                title: "やや大股で早歩きを意識",
                desc: "通常の歩幅より拳1つ分大きく踏み出し、時速5〜6kmのペースを意識してください。心拍数が「少し息が上がるが会話できる」程度が脂肪燃焼に最適な強度です。",
              },
              {
                num: "03",
                title: "かかとから着地し、つま先で蹴り出す",
                desc: "かかとから着地して足裏全体で体重を受け止め、最後につま先で蹴り出します。この「ローリング歩行」が足裏の筋肉をしっかり使い、下半身全体の筋肉を効率よく動かします。",
              },
              {
                num: "04",
                title: "1日30分以上を週5日以上",
                desc: "まずは30分の連続歩行を目標にしてください。まとめて時間が取れない場合は、15分×2回に分けてもOKです。",
              },
              {
                num: "05",
                title: "腕を大きく振る",
                desc: "肘を90度に曲げ、前後に大きく腕を振ることで、上半身も使った歩き方になります。",
              },
            ].map((item) => (
              <div key={item.num} className="card">
                <div className="flex items-start gap-3">
                  <span className="text-2xl font-bold text-emerald-600 shrink-0">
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

      {/* インソールの役割 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            歩くだけダイエットとインソールの関係
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              歩くときに使える道具のひとつがダイエットインソール（機能性中敷き）です。ここでは、インソールに期待できることと、公式の情報では確かめられないことを分けて整理します。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            {[
              {
                title: "足裏アーチのサポート",
                desc: "ダイエットインソールの多くは、足裏のアーチを支える形をしています。ただし、インソールで消費カロリーがどれだけ増えるかを示した公開データは、当サイトが確認した範囲では見当たりません。",
              },
              {
                title: "歩き方を意識するきっかけ",
                desc: "インソールを入れたことをきっかけに、歩幅や姿勢を意識して歩く人もいます。骨盤や背骨の位置が変わる・猫背が改善するといった効果は、紹介している3商品の公式サイトでは示されていません。",
              },
              {
                title: "足裏への当たりをやわらげる",
                desc: "クッション性のある中敷きは、足裏への当たりをやわらげる目的で使われます。長く歩けるかどうかは靴や足の状態にも左右されるため、まずは短い距離から試してください。",
              },
            ].map((item) => (
              <div key={item.title} className="card">
                <h3 className="text-base font-bold text-gray-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mt-8">
            <p>
              ピットソールは、足裏の立方骨（キュボイド）を支える構造にBMZ社の特許（特許第4733957号ほか・販売元の株式会社セレスの公式ニュースリリース 2022年4月）が使われています。特許は構造についてのもので、痩せる効果や歩き方の改善を保証するものではありません。
            </p>
            <p>
              インソールの効果は人によって異なるため、歩く習慣とあわせて続けることが前提です。
            </p>
          </div>
        </div>
      </section>

      {/* おすすめインソール3選 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            おすすめダイエットインソール3選
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              歩くだけダイエットと相性の良い、人気のダイエットインソールを3つ厳選してご紹介します。それぞれの特徴を比較して、自分に合ったものを選ぶことをおすすめします。
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                rank: "1",
                name: "ピットソール（Pitsole）",
                points: [
                  "BMZ社の特許構造（特許番号は販売元の公式リリースで確認）",
                  "累計200万足突破（2025年4月時点）の実績",
                  "サイズはXS〜Lの4サイズ（公式ショップ）",
                ],
                price: "6,578円（税込）〜",
                best: "特許構造と販売実績を重視する方",
              },
              {
                rank: "2",
                name: "ランウェイキュアソール",
                points: [
                  "3点アーチサポート設計",
                  "メーカーの公式店はFLORe公式ショップ楽天市場店",
                  "M・Lの2サイズ展開（女性向け）",
                ],
                price: "6,980円（税込）〜",
                best: "姿勢を意識して歩きたい方",
              },
              {
                rank: "3",
                name: "スリムアップインソール",
                points: [
                  "公式通販（一番星）の価格は1足6,980円（税込）",
                  "サイズはS（23.0〜24.5cm）・M（25.0〜26.5cm）",
                  "楽天市場の公式店レビューは3.57（7件・2026年11月26日確認）",
                ],
                price: "6,980円（税込）〜",
                best: "公式通販で単品から試したい方",
              },
            ].map((item) => (
              <div key={item.rank} className="card">
                <div className="flex items-start gap-4">
                  <span className="text-3xl font-bold text-emerald-600 shrink-0">
                    {item.rank}位
                  </span>
                  <div className="flex-1">
                    <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                      {item.name}
                    </h3>
                    <ul className="space-y-1 mb-3">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="text-sm text-gray-600 flex items-start gap-2"
                        >
                          <span className="text-emerald-500 shrink-0 mt-0.5">
                            &#10003;
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="text-gray-500">
                        価格：
                        <span className="text-gray-900 font-medium">
                          {item.price}
                        </span>
                      </span>
                      <span className="text-gray-500">
                        おすすめ：
                        <span className="text-gray-900 font-medium">
                          {item.best}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/ranking/"
              className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              ダイエットインソールランキングをもっと見る
            </Link>
          </div>
        </div>
      </section>

      {/* 注意点 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            歩くだけダイエットの注意点
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "食事管理なしでは効果が限定的",
                desc: "ウォーキング30分の消費カロリーは約100〜160kcal程度。おにぎり1個分ほどです。「歩いたからたくさん食べていい」と思ってしまうと、消費分を簡単に上回ってしまいます。食事内容は現状維持か、少し控えめを心がけてください。",
              },
              {
                title: "即効性はない",
                desc: "短期間で体重が大きく変わることは期待しないでください。体重は日々上下するので、歩いた時間や歩数もあわせて記録すると続けやすくなります。",
              },
              {
                title: "靴選びを怠らない",
                desc: "合わない靴で長時間歩くと、膝や腰を痛める原因になります。クッション性があり、足にフィットするウォーキングシューズを選ぶことをおすすめします。ダイエットインソールとの併用で、さらに歩行の質を高められます。",
              },
              {
                title: "無理な距離・ペースで始めない",
                desc: "運動習慣のない方がいきなり1時間以上のウォーキングを始めると、関節を痛めたり筋肉痛で挫折する原因になります。最初は15〜20分から始め、2週間ごとに5分ずつ延ばしていくのがおすすめです。",
              },
              {
                title: "水分補給を忘れずに",
                desc: "ウォーキング中も発汗によって水分が失われます。特に夏場は脱水のリスクがあるため、出発前にコップ1杯の水を飲み、30分以上歩く場合は途中でも水分を補給してください。",
              },
            ].map((item) => (
              <div key={item.title} className="card">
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

      {/* FAQ */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            よくある質問（FAQ）
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="card group">
                <summary className="cursor-pointer text-base font-bold text-gray-900 list-none flex items-center justify-between gap-2">
                  <span className="flex items-start gap-2">
                    <span className="text-emerald-600 shrink-0">Q.</span>
                    {faq.question}
                  </span>
                  <span className="text-gray-400 group-open:rotate-180 transition-transform shrink-0">
                    &#9662;
                  </span>
                </summary>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed pl-6">
                  <span className="text-emerald-600 font-bold">A.</span>{" "}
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
            まとめ
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              歩くだけダイエットは、厚生労働省も身体活動として推奨している歩行を、日常の中に取り入れる方法です。即効性はないものの、体への負担が少なく続けやすいのが利点です。
            </p>
            <p>
              ダイエットインソールは、歩く習慣を続けるための道具のひとつです。インソール単体で痩せる効果を示すデータは、紹介している3商品の公式サイトには掲載されていません。
            </p>
            <p>
              まずは毎日30分のウォーキングから始めて、慣れてきたらインソールを取り入れてみてはいかがでしょうか。小さな一歩の積み重ねが、理想の体型への最短ルートです。
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/ranking/"
              className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              ダイエットインソールランキングを見る
            </Link>
          </div>
        </div>
      </section>
      {/* 関連記事 */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/posture-correction/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">猫背が気になる人のインソールの選び方</p>
            </Link>
            <Link href="/articles/leg-slimming/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">脚痩せが気になる人のインソールの選び方【公式で確かめられる範囲】</p>
            </Link>
            <Link href="/articles/insole-truth/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ダイエットインソールは嘘？効果の科学的根拠を検証</p>
            </Link>
            <Link href="/ranking/" className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50">
              <p className="text-sm font-semibold text-[#8a6a4f]">おすすめダイエットインソール3選を見る →</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
