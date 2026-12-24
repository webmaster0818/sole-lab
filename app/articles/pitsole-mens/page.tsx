import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "ピットソールは男性でも使える？サイズと革靴への入れ方",
  description:
    "ピットソールは男性でも使えるかを公式の記載で確認。対応する靴のサイズ（最大27.5cm）、革靴への入れ方、入れられない靴、公式に書かれていないことをまとめました。",
  openGraph: { images: ["/og-default.png"],
    title:
      "ピットソールは男性でも使える？サイズと革靴への入れ方｜ソールラボ",
    description:
      "ピットソールの男性向けサイズ選びと革靴への入れ方を、公式の記載をもとにまとめました。",
    url: "https://sole-laboratory.com/articles/pitsole-mens/",
    type: "article",
  },
  alternates: {
    canonical: "https://sole-laboratory.com/articles/pitsole-mens/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "ピットソールは男性でも使える？サイズと革靴への入れ方",
  description:
    "ピットソールの男性向けサイズ選びと革靴への入れ方を、公式の記載をもとにまとめました。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-16",
  dateModified: "2026-12-24",
};

const faqs = [
  {
    question: "ピットソールは男性用・女性用がありますか？",
    answer:
      "公式の商品ページに、男性用・女性用の区別は書かれていません。XS（21〜22.5cm）・S（23〜24.5cm）・M（25〜26cm）・L（26.5〜27.5cm）の4サイズで、ふだん履いている靴のサイズを基準に選ぶよう案内されています（2026年12月24日確認）。",
  },
  {
    question: "ピットソールはビジネスシューズに入りますか？",
    answer:
      "公式は、中敷きを取り外せるスニーカー・パンプス・革靴を推奨しています。ヒールの高い靴やサンダルには適していません（2026年12月24日確認）。元の中敷きを取り出して入れ替え、長さはつま先側のカットラインで調整します。",
  },
  {
    question: "男性はどのくらいの期間で変化を感じますか？",
    answer:
      "公式の商品ページには、変化を感じるまでの期間も、男女による違いも書かれていません（2026年12月24日確認）。ピットソールは医療機器ではなく、当サイトでは「何週間で変わる」といった目安を示せる根拠を確認できていません。",
  },
  {
    question: "足のサイズが27.5cmを超える場合はどうすればいいですか？",
    answer:
      "公式のサイズ表は、Lサイズの26.5〜27.5cmが最大です（2026年12月24日確認）。ふだん27.5cmを超える靴を履いている方に合うサイズはありません。大きいサイズを用意している別のインソールを探してください。",
  },
  {
    question: "ピットソールを営業の外回りで使っても大丈夫ですか？",
    answer:
      "中敷きを取り外せる革靴やスニーカーなら使えます。疲れや腰の痛みが軽くなるという説明は、公式の商品ページにはありません。足に痛みや疾患がある場合は、専門機関に相談してから使うよう案内されています（2026年12月24日確認）。",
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
      name: "ピットソール",
      item: "https://sole-laboratory.com/pitsole/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "メンズガイド",
      item: "https://sole-laboratory.com/articles/pitsole-mens/",
    },
  ],
};

export default function PitsoleMensPage() {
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
          { label: "ピットソール", href: "/pitsole/" },
          { label: "メンズガイド" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#8a6a4f] font-medium mb-2">
            ピットソール メンズ特集
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ピットソールは
            <span className="text-[#8a6a4f]">男性</span>でも使える？
            <br />
            サイズと革靴への入れ方
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            ピットソールは、靴のサイズが27.5cmまでなら男性も使えます。この記事では、男性のサイズ選び、革靴への入れ方、確認できる口コミの範囲を、公式の記載をもとにまとめます。
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-[#f3ece4] text-[#6f543c] px-3 py-1 rounded-full font-medium">
              ピットソール 男性
            </span>
            <span className="bg-[#f3ece4] text-[#6f543c] px-3 py-1 rounded-full font-medium">
              メンズ
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              2026年12月更新
            </span>
          </div>
        </div>
      </section>

      {/* 男性でも使えるか */}
      <div className="max-w-3xl mx-auto px-4 mt-8">
        <VerificationNote />
      </div>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ピットソールは男性でも使えるのか？
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              <strong>ピットソールは男性でも問題なく使用できます</strong>。ピットソールには男性用・女性用の区別はなく、XS〜Lの4サイズで、靴のサイズ27.5cmまで対応しています（公式サイトにて2026年12月24日確認）。
            </p>
            <p>
              公式は、中敷きを取り外せるスニーカー・パンプス・革靴での使用を推奨しています。男性のほうが変化が出やすい、といった男女差の説明は公式にはありません。
            </p>
            <p>
              サイズ表の数字は「対応する靴のサイズ」です。ふだん25〜26cmの靴ならM、26.5〜27.5cmの靴ならLを選びます。27.5cmを超える靴に合うサイズはありません。
            </p>
          </div>
        </div>
      </section>

      {/* サイズ展開 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            男性向けサイズ選びガイド
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              公式は、ふだん履いている靴のサイズを基準に選ぶよう案内しています。サイズ表は長さだけで、幅の目安は書かれていません。
            </p>
          </div>

          <div className="card mb-6">
            <h3 className="text-base font-bold text-gray-900 mb-4">
              サイズ展開一覧
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-2 text-left text-gray-500 font-medium">
                      サイズ
                    </th>
                    <th className="py-2 text-left text-gray-500 font-medium">
                      対応cm
                    </th>
                    <th className="py-2 text-left text-gray-500 font-medium">
                      男性の目安
                    </th>
                    <th className="py-2 text-left text-gray-500 font-medium">
                      おすすめ度
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 text-gray-900">XS</td>
                    <td className="py-3 text-gray-900">21〜22.5cm</td>
                    <td className="py-3 text-gray-500">ふだん21〜22.5cmの靴の方</td>
                    <td className="py-3 text-gray-400">-</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 text-gray-900">S</td>
                    <td className="py-3 text-gray-900">23〜24.5cm</td>
                    <td className="py-3 text-gray-500">
                      ふだん23〜24.5cmの靴の方
                    </td>
                    <td className="py-3 text-gray-900">△</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-[#faf7f3]">
                    <td className="py-3 text-gray-900 font-bold">M</td>
                    <td className="py-3 text-gray-900 font-bold">
                      25〜26cm
                    </td>
                    <td className="py-3 text-[#8a6a4f] font-medium">
                      ふだん25〜26cmの靴の方
                    </td>
                    <td className="py-3 text-[#8a6a4f] font-bold">◎</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-[#faf7f3]">
                    <td className="py-3 text-gray-900 font-bold">L</td>
                    <td className="py-3 text-gray-900 font-bold">
                      26.5〜27.5cm
                    </td>
                    <td className="py-3 text-[#8a6a4f] font-medium">
                      ふだん26.5〜27.5cmの靴の方
                    </td>
                    <td className="py-3 text-[#8a6a4f] font-bold">◎</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card">
              <h3 className="text-base font-bold text-gray-900 mb-3">
                スニーカーに入れる場合
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] shrink-0 mt-0.5">
                    &#10003;
                  </span>
                  元の中敷きを取り外してからピットソールを入れる
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] shrink-0 mt-0.5">
                    &#10003;
                  </span>
                  ふだん履いている靴のサイズを基準に選び、境目のときは大きいほうを選ぶ
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] shrink-0 mt-0.5">
                    &#10003;
                  </span>
                  つま先側のカットラインに沿って長さを調整する
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] shrink-0 mt-0.5">
                    &#10003;
                  </span>
                  裏面のL／Rの刻印で左右を確認する
                </li>
              </ul>
            </div>

            <div className="card">
              <h3 className="text-base font-bold text-gray-900 mb-3">
                ビジネスシューズに入れる場合
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] shrink-0 mt-0.5">
                    &#10003;
                  </span>
                  必ず元の中敷きを取り外す（スペースが限られるため）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] shrink-0 mt-0.5">
                    &#10003;
                  </span>
                  先の細い革靴はつま先部分を多めにカットして調整
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] shrink-0 mt-0.5">
                    &#10003;
                  </span>
                  紐靴タイプが最も装着しやすい
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] shrink-0 mt-0.5">
                    &#10003;
                  </span>
                  ローファーはフィット感を要確認
                </li>
              </ul>
            </div>
          </div>

          <div className="card mt-6 bg-amber-50 border-[#c9a76c]">
            <h3 className="text-base font-bold text-gray-900 mb-2">
              男性のサイズ選びのコツ
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              長さは、つま先側のカットラインで調整できます。幅については公式の案内がないため、入れたあとに靴の中で足が窮屈にならないかを確かめてください。サイズの境目にあたる方は、大きいほうを選んで先端をカットする方法が案内されています。
            </p>
          </div>
        </div>
      </section>

      {/* 男性の口コミ */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            男性ユーザーの口コミはある？確認できる範囲の実情
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              <strong>男性と明示された口コミはまだ少ない</strong>のが実情です。当サイトは出典を確認できない口コミを掲載しない方針のため、ここでは実在のレビューサイト・公式EC店舗で確認できた範囲の傾向を事実にもとづいてまとめます（個別レビューの転載・創作はしません）。
            </p>
          </div>

          <div className="space-y-4">
            <div className="card">
              <h3 className="text-sm font-bold text-gray-900 mb-2">
                確認できるレビューデータ（2026年10月14日参照）
              </h3>
              <ul className="space-y-2 text-sm text-gray-600 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                  <span>
                    楽天公式店（BACCHUS ONLINE SHOP）の商品レビューは、2足SETが総合3.98（451件）、3足+1足セットが総合4.11（679件）。男女は区別されていませんが、姿勢面の変化や立ち仕事での使用感に触れる声が見られます。
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                  <span>
                    ダイエットカフェ（52件）では「姿勢が良くなった」「歩きやすくなった」という声がある一方、体重に言及した口コミでは「痩せなかった」26件が「痩せた」12件を上回ります。男性の投稿はごく一部です。
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                  <span>
                    男性向けの参考になる確認済みの事実として、L（26.5〜27.5cm）の男性対応サイズが公式に用意されており、革靴での使用も公式が推奨しています（中敷きを取り外せるもの。公式サイト・2026年12月24日確認）。
                  </span>
                </li>
              </ul>
              <p className="text-xs text-gray-500 mt-3">
                出典: <a href="https://review.rakuten.co.jp/item/1/409507_10000004/1.1/" target="_blank" rel="nofollow noopener" className="underline">BACCHUS ONLINE SHOP（楽天市場）商品レビュー</a>／<a href="https://www.diet-cafe.jp/2022/06/pitsole.html" target="_blank" rel="nofollow noopener" className="underline">ダイエットカフェ「ピットソール（Pitsole）の効果と52件の口コミ」</a>（いずれも2026年10月14日参照）
              </p>
            </div>

            <div className="card border-l-4 border-l-[#8a6a4f]">
              <p className="text-sm text-gray-700 leading-relaxed">
                <span className="font-bold text-gray-900">編集部の整理：</span>
                男性に限定した口コミが少ないため、サイズが合うか、手持ちの靴に入るかを判断材料にするのが現実的です。
              </p>
            </div>
          </div>

          <p className="text-xs text-gray-500 mt-4">
            ※ 口コミ・レビューは個人の感想であり、効果を保証するものではありません。使用感には個人差があります。
          </p>
        </div>
      </section>

      {/* ビジネスシューズへの装着方法 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ビジネスシューズへの装着方法【ステップガイド】
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              男性がピットソールを最も使いたいシーンの一つがビジネスシューズです。ここでは、革靴への正しい装着方法をステップバイステップで解説します。
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                step: "STEP 1",
                title: "靴の元の中敷きを取り外す",
                desc: "ビジネスシューズは内部のスペースが限られるため、必ず元の中敷きを取り外してからピットソールを入れます。接着されている場合は、端からゆっくり剥がしてください。中敷きが取り外せない靴もありますが、その場合はスペースが十分にあるか確認してから装着してください。",
              },
              {
                step: "STEP 2",
                title: "元の中敷きに合わせてカット",
                desc: "取り外した元の中敷きをピットソールの上に置き、つま先部分の形をペンでなぞります。ハサミでガイドラインに沿ってカットしてください。特に先の細い革靴は、つま先を多めにカットする必要があります。カットは少しずつ行い、都度靴に入れてフィット感をご確認ください。",
              },
              {
                step: "STEP 3",
                title: "靴に装着してフィット感を確認",
                desc: "カットしたピットソールを靴に入れ、実際に履いてみます。かかと部分がしっかり収まっているか、つま先に0.5〜1cmの余裕があるか、足の甲が圧迫されていないかを確認してください。歩いてみて、インソールがズレないこともご確認ください。",
              },
              {
                step: "STEP 4",
                title: "微調整して完成",
                desc: "フィット感に問題があれば、つま先や側面を少しずつカットして調整します。靴の中でインソールが動く場合は、両面テープで固定するのも一つの方法です。慣れるまで最初の1週間は短時間から始め、徐々に使用時間を延ばしていってください。",
              },
            ].map((item) => (
              <div key={item.step} className="card">
                <div className="flex items-start gap-3">
                  <span className="bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full shrink-0">
                    {item.step}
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

      {/* 公式で確認できること・できないこと */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            効果について公式で確認できること・できないこと
          </h2>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              公式の商品ページは、ピットソールを「医療機器ではありません」と説明しています。足に痛みや疾患がある場合は、専門機関に相談してから使うよう案内しています。
            </p>
            <p>
              次の内容は、公式の商品ページで確認できませんでした。以前この記事に載せていた「1〜2週間で姿勢が変わる」「2〜3ヶ月で体型が変わる」といった期間の目安は、根拠を示せないため外しました。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>変化を感じるまでの期間</li>
              <li>男性と女性での違い</li>
              <li>腰痛・膝痛の予防や、体重・体型の変化</li>
            </ul>
            <p className="text-xs text-gray-500">
              出典: <a href="https://bacchus-inc.jp/shop/products/N-PITSOLE-S_ec" target="_blank" rel="nofollow noopener" className="underline">BACCHUS ONLINE SHOP「Pitsole」商品ページ</a>（2026年12月24日確認）
            </p>
          </div>
        </div>
      </section>

      {/* 購入時の注意点 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            男性が購入する際の注意点
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "27.5cmを超えるサイズは非対応",
                desc: "公式のサイズ表は、L（26.5〜27.5cm）が最大です。数字は「対応する靴のサイズ」なので、ふだん履いている靴のサイズで確認してください。",
              },
              {
                title: "中敷きを外せない革靴",
                desc: "公式が推奨しているのは、中敷きを取り外せる革靴です。中敷きが接着されている靴は、元の中敷きが薄く、靴にゆとりがある場合に限って重ねて使えると案内されています。",
              },
              {
                title: "汗・ムレ対策",
                desc: "公式の商品ページは水洗いを推奨していません。使ったあとは靴から取り出し、風通しの良い場所で乾かしてください。",
              },
              {
                title: "複数の靴で使う場合",
                desc: "通勤用・プライベート用など複数の靴で使う場合は、4足セット（1足あたり4,530円）や6足セット（1足あたり4,026円）があります（楽天市場の公式店にて2026年11月13日確認）。公式ショップはお客様都合の返品・交換を受け付けていないため、まず1足でサイズと靴に合うかを確かめてから選んでください。",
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

      {/* 27.5cm超の扱い */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-6">
            27.5cmを超える場合について
          </h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
            ピットソールは<strong>Lサイズ（26.5〜27.5cm）が最大</strong>です（公式サイトにて2026年12月24日確認）。ふだん27.5cmを超える靴を履いている方は対応範囲外です。
          </p>
          <div className="bg-white rounded-lg p-4 border border-[#e8ded6]">
            <h4 className="font-bold text-[#6f543c] mb-2">ビジネスシューズでの使用ポイント</h4>
            <p className="text-sm text-gray-700 leading-relaxed">
              革靴とスニーカーでは、同じ人でもサイズ表記が違うことがあります。入れたい靴に書かれているサイズを見て、サイズ表と照らし合わせてください。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            よくある質問（FAQ）
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="card group">
                <summary className="cursor-pointer text-base font-bold text-gray-900 list-none flex items-center justify-between gap-2">
                  <span className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] shrink-0">Q.</span>
                    {faq.question}
                  </span>
                  <span className="text-gray-400 group-open:rotate-180 transition-transform shrink-0">
                    &#9662;
                  </span>
                </summary>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed pl-6">
                  <span className="text-[#8a6a4f] font-bold">A.</span>{" "}
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            まとめ：靴のサイズ27.5cmまでなら男性も使える
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              ピットソールは、ふだん履いている靴が27.5cmまでなら男性も使えます。25〜26cmならM、26.5〜27.5cmならLを選びます。
            </p>
            <p>
              入れられるのは、中敷きを取り外せるスニーカーや革靴です。元の中敷きと入れ替え、つま先側のカットラインで長さを合わせます。
            </p>
            <p>
              変化を感じるまでの期間や、腰痛・体重への影響は、公式の商品ページに書かれていません。医療機器ではないため、足に痛みや疾患がある方は専門機関に相談してから使ってください。
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/pitsole/"
              className="inline-block bg-[#8a6a4f] hover:bg-[#6f543c] text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              ピットソールの詳細レビューを見る
            </Link>
          </div>
        </div>
      </section>

      {/* 関連記事 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/pitsole/"
              className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900">
                ピットソールの口コミ・効果を検証【累計200万足（2025年4月時点）の実力】
              </p>
            </Link>
            <Link
              href="/ranking/"
              className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50"
            >
              <p className="text-sm font-semibold text-[#8a6a4f]">
                おすすめダイエットインソール3選を見る →
              </p>
            </Link>
            <Link
              href="/pitsole/size/"
              className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900">
                ピットソールのサイズ選びガイド
              </p>
            </Link>
            <Link
              href="/articles/pitsole-not-working/"
              className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900">
                ピットソールは痩せない？やめた理由の真相と正しい使い方
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
