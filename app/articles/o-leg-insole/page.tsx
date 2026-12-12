import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import MedicalDisclaimer from "../../components/MedicalDisclaimer";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title:
    "O脚が気になる人のインソールの選び方【公式で確かめられる範囲】",
  description:
    "O脚の原因・タイプ、インソールでできること・できないこと、取り扱う3商品の公式仕様を整理。インソールでO脚が改善すると示す公開データは確認できていない点も明記したガイド。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/o-leg-insole/",
  },
  openGraph: { images: ["/og-default.png"],
    title:
      "O脚が気になる人のインソールの選び方【公式で確かめられる範囲】｜ソールラボ",
    description:
      "O脚の原因とタイプ、インソールでできること・できないこと、3商品の公式仕様を整理したガイド。",
    url: "https://sole-laboratory.com/articles/o-leg-insole/",
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "O脚が気になる人のインソールの選び方【公式で確かめられる範囲】",
  description:
    "O脚の原因とタイプ、インソールでできること・できないこと、選び方と避けたい使い方を整理したガイド。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-16",
  dateModified: "2026-12-05",
};

const faqs = [
  {
    question: "O脚はインソールで治りますか？",
    answer:
      "インソールでO脚が改善することを示す公開データは、当サイトが取り扱う3商品の公式サイトでは確認できません。インソールは医療機器ではなく、骨格の変形は変わりません。O脚が気になる場合や膝に痛みがある場合は、整形外科にご相談ください。",
  },
  {
    question: "インソールでO脚の変化はいつ頃から感じられますか？",
    answer:
      "O脚の見た目が変わるまでの期間について、当サイトが取り扱う3商品の公式サイトに記載はありません。期間を示す公開データも確認できていません。",
  },
  {
    question: "O脚が気になる場合、どんなインソールを選べばいいですか？",
    answer:
      "足裏のアーチをどこで支える構造か・サイズ・価格・返品条件を、公式の記載で比べてください。「O脚が治る」といった説明がある場合は、根拠となる試験やデータが公開されているかを確認してください。",
  },
  {
    question: "O脚のまま歩き続けても大丈夫ですか？",
    answer:
      "膝や股関節に痛みがある、膝の隙間が広がってきたなど気になる変化がある場合は、整形外科で状態を確認してもらってください。インソールで様子を見るより、まず受診を優先してください。",
  },
  {
    question: "子どものO脚にもインソールは使えますか？",
    answer:
      "子どものO脚は成長の過程で見られることもあります。気になる場合は、インソールを試す前に小児科や整形外科にご相談ください。当サイトが取り扱う3商品の公式サイトに、子どもの使用についての記載はありません。",
  },
  {
    question: "O脚矯正インソールは逆効果になることがありますか？",
    answer:
      "インソール自体が有害というわけではありませんが、サイズが合っていない・痛みを我慢して使い続ける・骨格変形を伴うO脚に矯正を期待する、といった場合は不調や期待外れにつながることがあります。装着初期の違和感を超える鋭い痛みやしびれが続く場合は使用を中止し、整形外科にご相談ください。",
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
      name: "O脚とインソール",
      item: "https://sole-laboratory.com/articles/o-leg-insole/",
    },
  ],
};

export default function OLegInsolePage() {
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
          { label: "知識・コラム", href: "/articles/" },
          { label: "O脚とインソール" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#8a6a4f] font-medium mb-2">
            足のお悩み解決ガイド
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            O脚が気になる人の
            <br />
            <span className="text-[#8a6a4f]">インソールの選び方</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            「まっすぐ立っても膝がつかない」「スカートやスキニーパンツが似合わない」。O脚が気になる方に向けて、O脚の原因とタイプ、インソールでできること・できないこと、公式で確かめられる範囲での選び方を整理します。インソールでO脚が改善することを示す公開データは、当サイトが取り扱う3商品の公式サイトでは確認できません。
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-[#faf7f3] text-[#8a6a4f] px-3 py-1 rounded-full font-medium border border-[#e8ded6]">
              O脚 インソール
            </span>
            <span className="bg-[#faf7f3] text-[#8a6a4f] px-3 py-1 rounded-full font-medium border border-[#e8ded6]">
              選び方
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              2026年12月更新
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4">
        <MedicalDisclaimer />
      </div>

      {/* O脚とは */}
      <div className="max-w-3xl mx-auto px-4 mt-8">
        <VerificationNote />
      </div>

      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            O脚とは？原因と2つのタイプ
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              O脚（内反膝）とは、まっすぐ立ったときに両膝の間に隙間ができ、脚全体がアルファベットの「O」の字に見える状態を指します。
            </p>
            <p>
              O脚には大きく分けて「構造的O脚」と「機能的O脚」の2つのタイプがあるとされます。どちらに当たるかは医療機関での判断によります。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <div className="card">
              <h3 className="text-base font-bold text-gray-900 mb-3">
                構造的O脚
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                骨自体の変形や関節の構造的な異常が原因のO脚です。先天的なものや、加齢による変形性膝関節症が原因の場合があります。
              </p>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs font-bold text-gray-500 mb-1">特徴</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>・骨格自体に変形がある</li>
                  <li>・力を入れても膝が寄らない</li>
                  <li>・インソールで骨格の変形は変わらない</li>
                  <li>・整形外科での診察が推奨される</li>
                </ul>
              </div>
            </div>

            <div className="card border-[#8a6a4f]">
              <h3 className="text-base font-bold text-[#8a6a4f] mb-3">
                機能的O脚
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                筋力バランスの崩れや歩行パターンの癖が原因のO脚です。骨自体に変形はなく、筋肉や靭帯のアンバランスによって膝が外側に開いている状態です。
              </p>
              <div className="bg-[#faf7f3] rounded-lg p-3">
                <p className="text-xs font-bold text-[#8a6a4f] mb-1">特徴</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>・骨格に変形はない</li>
                  <li>・意識すれば膝を寄せられることが多い</li>
                  <li>・医療機関で判断してもらうと確実</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mt-8">
            <h3 className="text-lg font-bold text-gray-900">O脚の主な原因</h3>
            <p>
              機能的O脚の原因は多岐にわたりますが、代表的なものは以下の通りです。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {[
              {
                title: "足裏アーチの崩れ（扁平足・回内足）",
                desc: "足裏のアーチが崩れると、足首が内側に倒れる「回内（オーバープロネーション）」が起きます。足首が内側に傾くと、その連鎖で膝が内旋し、結果として膝が外側に開くO脚の形になります。",
              },
              {
                title: "内転筋（内ももの筋肉）の弱化",
                desc: "太ももの内側の筋肉（内転筋群）が弱くなると、膝を内側に引き寄せる力が不足し、膝が外側に開きやすくなります。デスクワーク中心の生活で運動不足になると内転筋が衰えやすい傾向があります。",
              },
              {
                title: "歩行パターンの癖",
                desc: "足の外側に体重をかけて歩く癖（外側荷重）があると、O脚を助長します。靴底の外側ばかりが減る方は、外側荷重の癖がある可能性があります。",
              },
              {
                title: "骨盤の前傾・開き",
                desc: "骨盤が前傾したり外側に開いたりすると、股関節の角度が変わり、大腿骨が外旋してO脚になります。産後や姿勢の悪さが原因で骨盤のアライメントが崩れるケースも多く見られます。",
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

      {/* インソールでできること・できないこと */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            インソールでできること・できないこと
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              当サイトが取り扱う3商品の公式サイトで確認できるのは、足裏のアーチを支える構造・サイズ・価格です。インソールでO脚が改善することを示す公開データは、当サイトが取り扱う3商品の公式サイトでは確認できません。足首・膝・骨盤の位置が変わるといった説明についても、根拠となる公開データは確認できていません。
            </p>
          </div>
          <div className="card">
            <h3 className="text-base font-bold text-gray-900 mb-2">公式で確かめられること</h3>
            <ul className="space-y-1 text-sm text-gray-600 leading-relaxed">
              <li>ピットソール：BMZ社の足裏アーチサポート構造の特許を採用（株式会社セレスの公式ニュースリリース 2022年4月）</li>
              <li>ランウェイキュアソール：3点アーチサポートの設計（公式：FLORe）</li>
              <li>スリムアップインソール：美容整体師「井上剛志監修」（公式通販：一番星）</li>
            </ul>
            <SupervisorSource className="mt-2" />
          </div>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mt-8">
            <p>
              インソールは医療機器ではありません。骨格の変形が疑われる場合や、膝・股関節に痛みがある場合は、インソールで様子を見ずに整形外科にご相談ください。
            </p>
          </div>
        </div>
      </section>

      {/* 取り扱う3商品の公式仕様 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            O脚が気になる人が比べたいインソール3商品
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              当サイトで紹介している3商品を、公式で確かめられる構造・サイズ・価格で整理しました（価格は税込・確認時点の公式店の表示）。O脚への効果について、3商品とも公式の記載はありません。
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                name: "ピットソール（Pitsole）",
                reason:
                  "BMZ社の足裏アーチサポート構造の特許（株式会社セレスの公式ニュースリリース 2022年4月）を採用したインソール。特許は構造についてのもので、O脚への効果を保証するものではありません。",
                points: [
                  "特許表記あり（BMZ社の構造）",
                  "公式サイズ XS〜L（21.0〜27.5cm）",
                  "1足6,578円（税込）〜",
                ],
              },
              {
                name: "ランウェイキュアソール",
                reason:
                  "3点アーチサポートの設計。公式（FLORe）は「足元から身体バランスを整える機能性インソール」と案内しています。O脚への効果について公式の記載はありません。",
                points: [
                  "3点アーチサポートの設計",
                  "M（22.5〜23.5cm）・L（24.0〜25.0cm）の2サイズ",
                  "1足6,980円（税込）・FLORe公式ショップ楽天市場店で販売",
                ],
              },
              {
                name: "スリムアップインソール",
                reason:
                  "公式通販（一番星）は美容整体師「井上剛志監修」と案内しています。監修の具体的な内容やO脚への効果の記載はありません。",
                points: [
                  "美容整体師監修（公式通販の表記）",
                  "公式通販は単品6,980円（税込）",
                ],
              },
            ].map((item) => (
              <div key={item.name} className="card">
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {item.reason}
                </p>
                <ul className="space-y-1">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-gray-600 flex items-start gap-2"
                    >
                      <span className="text-[#8a6a4f] shrink-0 mt-0.5">
                        &#10003;
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/ranking/"
              className="inline-block bg-[#8a6a4f] hover:bg-[#6f543c] text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              3商品の公式仕様を比べる
            </Link>
          </div>
        </div>
      </section>

      {/* 選び方3ポイント */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            O脚が気になる人のインソールの選び方3ポイント
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              インソールを選ぶ際は、以下の3つを公式の記載でご確認ください。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                num: "01",
                title: "アーチを支える構造",
                desc: "足裏のアーチをどこで支える構造かを、公式の説明（特許の有無・何点で支えるか）で比べてください。特許は構造についてのもので、O脚への効果を保証するものではありません。",
              },
              {
                num: "02",
                title: "公式の説明の確かさ",
                desc: "「O脚が治る」「骨盤が整う」といった説明があっても、根拠となる試験やデータが公開されているかを確認してください。当サイトが取り扱う3商品では、O脚の改善を示す公開データは確認できていません。",
              },
              {
                num: "03",
                title: "サイズと返品条件",
                desc: "大きすぎるインソールは靴の中でズレ、小さすぎると足全体をカバーできません。ピットソールは公式でXS〜L（21.0〜27.5cm）の4サイズ、ランウェイキュアソールはM（22.5〜23.5cm）・L（24.0〜25.0cm）の2サイズです。合わない場合の返品・交換の条件も購入前にご確認ください。",
              },
            ].map((item) => (
              <div key={item.num} className="card">
                <span className="text-2xl font-bold text-[#8a6a4f] block mb-2">
                  {item.num}
                </span>
                <h3 className="text-base font-bold text-gray-900 mb-3">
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

      {/* セルフケア */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            日常で取り入れやすいセルフケア
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              インソールとは別に、日常で取り入れやすい運動を紹介します。いずれもO脚の改善を保証するものではありません。膝や股関節に痛みがある場合は、運動の前に医療機関にご相談ください。
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "内転筋のトレーニング（ワイドスクワット）",
                desc: "足を肩幅より広く開き、つま先を外側に向けてスクワットします。太ももの内側（内転筋）を使う運動です。膝に痛みが出ない範囲で、無理のない回数から始めてください。",
              },
              {
                title: "中殿筋のトレーニング（横向きレッグレイズ）",
                desc: "横向きに寝て、上側の脚をゆっくり上げ下げします。お尻の横の筋肉（中殿筋）を使う運動です。無理のない回数から始めてください。",
              },
              {
                title: "外側広筋のストレッチ（太もも外側）",
                desc: "太ももの外側をフォームローラーやテニスボールでほぐすストレッチです。痛みが出ない範囲で行ってください。",
              },
              {
                title: "足裏のアーチトレーニング（タオルギャザー）",
                desc: "床にタオルを敷き、足の指でタオルをたぐり寄せます。足裏の筋肉を使う運動として、日常に取り入れやすい方法です。",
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

      {/* O脚セルフチェック */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            O脚かどうかのセルフチェック法
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              ご自身の脚の状態を知る目安として、自宅でできる確認方法を紹介します。診断ではありませんので、気になる場合は整形外科にご相談ください。
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "膝の隙間チェック（スタンディングテスト）",
                desc: "裸足でまっすぐ立ち、両足のくるぶし同士をくっつけます。この状態で両膝の間に隙間ができるかを確認します。鏡の前で行うと確認しやすくなります。隙間の大きさで程度を分ける基準は、医療機関での判断によります。",
              },
              {
                title: "靴底の減り方チェック",
                desc: "普段履いている靴の底をご確認ください。外側ばかりが減っている場合は、歩行時に外側に荷重がかかっている証拠で、O脚の傾向があります。理想的な靴底の減り方は、かかとのやや外側とつま先部分が均等に減ることです。",
              },
              {
                title: "歩行パターンチェック",
                desc: "家族や友人に後ろから歩き方を見てもらってください。膝が外側に開いて歩いている、つま先が外を向いている（ガニ股歩き）場合は、O脚に関連した歩行パターンの可能性があります。スマートフォンで動画を撮ってもらうとより客観的に確認できます。",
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

      {/* 注意点 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            インソールを使うときの注意点
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "膝の隙間が大きい・痛みがあるときは受診を優先",
                desc: "膝の隙間が大きいO脚や、膝に痛みがある場合は、まず整形外科を受診し、骨格の状態を確認してもらってください。医療用のオーダーメイドインソール（オルソティクス）を勧められる場合もあります。",
              },
              {
                title: "最初は短時間から慣らす",
                desc: "アーチサポートの形状に足が慣れていないうちは、長時間使うと足や膝に違和感が出ることがあります。短い時間から始め、違和感がないことを確かめながら使用時間を延ばしてください。慣らし方について公式の案内がある場合は、そちらを優先してください。",
              },
              {
                title: "靴との相性を確認する",
                desc: "アーチサポートの厚みがある分、靴が窮屈に感じることがあります。紐のある靴やベルクロ付きの靴であれば調整しやすい傾向があります。サイズに余裕のない靴に無理に入れると、足を圧迫して逆効果になります。",
              },
              {
                title: "左右差に注意する",
                desc: "O脚は左右で程度が異なることが多く見られます。片方だけ極端にO脚が強い場合は、左右で異なるアプローチが必要な場合もあります。気になる場合は専門家にご相談ください。",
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

      {/* 逆効果になるケース */}
      <section className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          O脚矯正インソールが「逆効果」になるケースと避け方
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          「O脚 矯正インソール 逆効果」という不安に答えます。インソール自体が有害というわけではなく、<strong>使い方・選び方が合っていない場合に不調につながる</strong>ことがあります。代表的なケースと避け方を整理します。
        </p>
        <div className="space-y-3 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-sm font-bold text-gray-900 mb-1">1. サイズ・形状が足に合っていない</p>
            <p className="text-sm text-gray-600">足長・足幅に合わないインソールは、圧迫や擦れで痛みの原因になります。サイズ表の確認と、靴側の余裕（紐やベルクロで調整できる靴）が前提です。</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-sm font-bold text-gray-900 mb-1">2. 痛みを我慢して使い続ける</p>
            <p className="text-sm text-gray-600">装着初期の違和感は慣らし期間で軽減することが多いですが、鋭い痛み・しびれが続く場合は使用を中止してください。膝や股関節に痛みがある場合は、まず整形外科での診察が優先です。</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <p className="text-sm font-bold text-gray-900 mb-1">3. 構造的O脚（骨格の変形）に「矯正」を期待する</p>
            <p className="text-sm text-gray-600">骨格の変形を伴うO脚はインソールでの矯正は期待できません。インソールは歩行や姿勢のサポートが役割で、治療器具ではありません。変形が疑われる場合は整形外科へ。</p>
          </div>
        </div>
        <p className="text-xs text-gray-500">
          関連: <a href="/articles/correct-usage-insole/" className="text-[#8a6a4f] underline">インソールの正しい使い方・慣らし方</a> / <a href="/articles/size-adjustment/" className="text-[#8a6a4f] underline">サイズが合わないときの調整方法</a>
        </p>
      </section>

      {/* まとめ */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            まとめ
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              インソールでO脚が改善することを示す公開データは、当サイトが取り扱う3商品の公式サイトでは確認できません。O脚の見た目が変わるかどうか、どのくらいの期間で変わるかについても、公式の記載や公開データは確認できていません。
            </p>
            <p>
              インソールを選ぶときは、足裏のアーチをどこで支える構造か・サイズ・価格・返品条件を公式の記載で比べてください。骨格の変形が疑われる場合や、膝・股関節に痛みがある場合は、インソールで様子を見ずに整形外科にご相談ください。
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/ranking/"
              className="inline-block bg-[#8a6a4f] hover:bg-[#6f543c] text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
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
            <Link
              href="/articles/bunion-insole/"
              className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900">
                外反母趾にインソールは効果ある？痛みを軽減するおすすめと注意点
              </p>
            </Link>
            <Link
              href="/articles/pelvis-correction/"
              className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900">
                骨盤矯正インソールの考え方と選び方｜効果の出典の有無も確認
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
          </div>
        </div>
      </section>
    </>
  );
}
