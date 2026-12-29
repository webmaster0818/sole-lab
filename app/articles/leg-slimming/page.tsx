import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title: "脚痩せが気になる人のインソールの選び方【公式で確かめられる範囲】",
  description:
    "脚痩せ・下半身痩せとインソールの関係、選び方、取り扱う3商品の公式仕様を整理。インソールで脚が細くなると示す公開データは確認できていない点も明記したガイド。",
  keywords: [
    "脚痩せ インソール",
    "下半身痩せ インソール おすすめ",
    "脚やせ インソール",
    "美脚 インソール",
    "ダイエット インソール 脚",
  ],
  alternates: {
    canonical: "https://sole-laboratory.com/articles/leg-slimming/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "脚痩せが気になる人のインソールの選び方【公式で確かめられる範囲】",
  description:
    "脚痩せとインソールの関係、選び方、取り扱う3商品の公式仕様を整理したガイド。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-08",
  dateModified: "2026-12-04",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "インソールだけで脚痩せできますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "インソールで脚が細くなることを示す公開データは、当サイトが取り扱う3商品の公式サイトでは確認できません。脚痩せを目指す場合は、食事や運動など生活全体の見直しが中心で、インソールは足元の補助として考えてください。",
      },
    },
    {
      "@type": "Question",
      name: "脚痩せインソールの変化はいつ頃から感じられますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "脚のラインやむくみの変化が感じられるまでの期間について、当サイトが取り扱う3商品の公式サイトに記載はありません。期間を示す公開データも確認できていません。",
      },
    },
    {
      "@type": "Question",
      name: "パンプスやヒールにも使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "対応する靴の種類は商品ごとに異なります。ランウェイキュアソール・スリムアップインソールの公式サイトには対応する靴の記載がないため、購入前に各公式サイトの案内をご確認ください。",
      },
    },
    {
      "@type": "Question",
      name: "O脚やX脚でも使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "O脚・X脚の方の使用を禁止する記載は、当サイトが取り扱う3商品の公式サイトにはありません。ただし、インソールでO脚・X脚が改善することを示す公開データは確認できていません。脚の形が気になる場合や痛みがある場合は、整形外科などの専門家にご相談ください。",
      },
    },
    {
      "@type": "Question",
      name: "男性でも脚痩せインソールは使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "男性の効果を示す公開データは確認できていません。使えるかどうかはサイズで決まります。ピットソールの公式サイズはXS（21.0〜22.5cm）〜L（26.5〜27.5cm）、ランウェイキュアソールはM（22.5〜23.5cm）・L（24.0〜25.0cm）の2サイズです。",
      },
    },
  ],
};

const recommendedProducts = [
  {
    rank: 1,
    name: "ピットソール",
    description:
      "BMZ社の足裏アーチサポート構造の特許（株式会社セレスの公式ニュースリリース 2022年4月）を採用したインソール。特許は構造についてのもので、脚痩せの効果を保証するものではありません。",
    points: [
      "特許表記あり（BMZ社の構造）",
      "累計200万足突破（2025年4月時点）の実績",
      "公式サイズ XS〜L（21.0〜27.5cm）",
    ],
    price: "1足6,578円（税込）〜",
    href: "/pitsole/",
    accent: "#8a6a4f",
  },
  {
    rank: 2,
    name: "ランウェイキュアソール",
    description:
      "3点アーチサポートの設計。公式（FLORe）は「足元から身体バランスを整える機能性インソール」と案内しています。脚痩せの効果について公式の記載はありません。",
    points: [
      "3点アーチサポートの設計",
      "M・Lの2サイズ（22.5〜25.0cm）・女性向け",
      "公式通販とFLORe公式ショップ楽天市場店で販売",
    ],
    price: "1足6,980円（税込・楽天公式店）／公式通販 9,878円",
    href: "/runway-cure-sole/",
    accent: "#8a6a4f",
  },
  {
    rank: 3,
    name: "スリムアップインソール",
    description:
      "公式通販（一番星）は美容整体師「井上剛志監修」と案内しています。監修の具体的な内容や脚痩せへの効果の記載はありません。",
    points: [
      "美容整体師監修（公式通販の表記）",
      "公式通販は単品6,980円（セット販売の記載なし）",
          ],
    price: "1足6,980円（税込）",
    href: "/slim-up-insole/",
    accent: "#a67a56",
  },
];

const faqs = [
  {
    question: "インソールだけで脚痩せできますか？",
    answer:
      "インソールで脚が細くなることを示す公開データは、当サイトが取り扱う3商品の公式サイトでは確認できません。脚痩せを目指す場合は、食事や運動など生活全体の見直しが中心で、インソールは足元の補助として考えてください。",
  },
  {
    question: "脚痩せインソールの変化はいつ頃から感じられますか？",
    answer:
      "脚のラインやむくみの変化が感じられるまでの期間について、当サイトが取り扱う3商品の公式サイトに記載はありません。期間を示す公開データも確認できていません。",
  },
  {
    question: "パンプスやヒールにも使えますか？",
    answer:
      "対応する靴の種類は商品ごとに異なります。ランウェイキュアソール・スリムアップインソールの公式サイトには対応する靴の記載がないため、購入前に各公式サイトの案内をご確認ください。",
  },
  {
    question: "O脚やX脚でも使えますか？",
    answer:
      "O脚・X脚の方の使用を禁止する記載は、当サイトが取り扱う3商品の公式サイトにはありません。ただし、インソールでO脚・X脚が改善することを示す公開データは確認できていません。脚の形が気になる場合や痛みがある場合は、整形外科などの専門家にご相談ください。",
  },
  {
    question: "男性でも脚痩せインソールは使えますか？",
    answer:
      "男性の効果を示す公開データは確認できていません。使えるかどうかはサイズで決まります。ピットソールの公式サイズはXS（21.0〜22.5cm）〜L（26.5〜27.5cm）、ランウェイキュアソールはM（22.5〜23.5cm）・L（24.0〜25.0cm）の2サイズです。",
  },
];

const habits = [
  {
    title: "正しいウォーキング",
    description:
      "インソールを入れた靴で1日20〜30分のウォーキングを習慣に。かかとから着地し、つま先で蹴り出す歩き方を意識してみてください。",
  },
  {
    title: "ふくらはぎのマッサージ",
    description:
      "就寝前にふくらはぎを下から上へ揉み上げるマッサージを5分間行ってください。脚の疲れを感じる日のセルフケアとして取り入れやすい習慣です。",
  },
  {
    title: "内もものストレッチ",
    description:
      "開脚ストレッチやワイドスクワットで内転筋を刺激してください。痛みが出ない範囲で、無理なく続けてください。",
  },
  {
    title: "足首回し・つま先立ち",
    description:
      "デスクワークの合間に足首を回したり、つま先立ちを繰り返す簡単なエクササイズを。座りっぱなしの時間を区切るきっかけになります。",
  },
  {
    title: "塩分・水分バランスの管理",
    description:
      "塩分の摂りすぎに気をつけ、水分もこまめにとってください。",
  },
];

export default function LegSlimmingArticlePage() {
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
      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "脚痩せインソール" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#8a6a4f] font-medium mb-2">
            お悩み別ガイド
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            脚痩せが気になる人の
            <br className="md:hidden" />
            <span className="text-[#8a6a4f]">インソールの選び方</span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            「脚が太い」「下半身だけ痩せない」と悩んでいませんか？
            実はその原因、歩き方や姿勢の崩れにあるかもしれません。
            この記事では、脚痩せとインソールの関係と、公式で確かめられる範囲での選び方を整理します。
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-[#f3ece4] text-[#8a6a4f] px-3 py-1 rounded-full font-medium">
              脚痩せ
            </span>
            <span className="bg-[#f3ece4] text-[#8a6a4f] px-3 py-1 rounded-full font-medium">
              下半身痩せ
            </span>
            <span className="bg-[#f3ece4] text-[#8a6a4f] px-3 py-1 rounded-full font-medium">
              選び方
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              2026年12月更新
            </span>
          </div>
        </div>
      </section>

      {/* AI Overviews 結論ボックス */}
      <div className="max-w-4xl mx-auto px-4 mt-4">
        <div className="bg-[#faf7f3] border-l-4 border-[#8a6a4f] p-4 rounded-r-lg text-sm text-gray-700">
          <p className="font-bold text-gray-900 mb-1">この記事の結論</p>
          <p>インソールで脚が細くなることを示す公開データは、当サイトが取り扱う3商品の公式サイトでは確認できません。インソールは足裏のアーチを支える製品で、脚痩せを目指す場合は食事や運動など生活全体の見直しが中心になります。選ぶときは、構造・サイズ・価格を公式の記載で比べてください。</p>
        </div>
      </div>

      {/* 目次 */}
      <section className="py-8 md:py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="card">
            <h2 className="text-base font-bold text-gray-900 mb-4">
              この記事の内容
            </h2>
            <nav>
              <ol className="space-y-2 text-sm">
                <li>
                  <a
                    href="#cause"
                    className="text-[#8a6a4f] hover:underline"
                  >
                    1. 脚が太くなる原因とインソールの関係
                  </a>
                </li>
                <li>
                  <a
                    href="#mechanism"
                    className="text-[#8a6a4f] hover:underline"
                  >
                    2. インソールでできること・できないこと
                  </a>
                </li>
                <li>
                  <a
                    href="#how-to-choose"
                    className="text-[#8a6a4f] hover:underline"
                  >
                    3. 脚痩せ向けインソールの選び方
                  </a>
                </li>
                <li>
                  <a
                    href="#recommended"
                    className="text-[#8a6a4f] hover:underline"
                  >
                    4. 脚痩せが気になる人が比べたいインソール3商品
                  </a>
                </li>
                <li>
                  <a
                    href="#habits"
                    className="text-[#8a6a4f] hover:underline"
                  >
                    5. インソールと合わせたい脚痩せ習慣
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-[#8a6a4f] hover:underline">
                    6. よくある質問（FAQ）
                  </a>
                </li>
                <li>
                  <a
                    href="#summary"
                    className="text-[#8a6a4f] hover:underline"
                  >
                    7. まとめ
                  </a>
                </li>
              </ol>
            </nav>
          </div>
        </div>
      </section>

      {/* 脚が太くなる原因とインソールの関係 */}
      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      <section id="cause" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            脚が太くなる原因とインソールの関係
          </h2>
          <div className="prose-custom space-y-4">
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              脚が太くなる原因は単純に「脂肪が多い」だけではありません。多くの場合、以下の複数の要因が絡み合っています。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="card">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  筋肉のアンバランス
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  歩き方の癖や姿勢の崩れにより、前ももや外ももばかりに負荷がかかり、筋肉が張って太く見えてしまいます。本来使うべき内ももやヒップの筋肉が弱くなり、脚全体のバランスが崩れます。
                </p>
              </div>
              <div className="card">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  むくみ・血行不良
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  足裏アーチの崩れや歩行時の着地不良により、ふくらはぎのポンプ機能が低下します。血液やリンパの循環が滞り、下半身に水分や老廃物が溜まりやすくなります。
                </p>
              </div>
              <div className="card">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  骨盤の歪み
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  骨盤が前傾・後傾していると、下半身の重心バランスが崩れます。その結果、太ももの前面や外側に余計な筋肉がつきやすくなり、O脚やX脚の原因にもなります。
                </p>
              </div>
              <div className="card">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  足裏アーチの崩れ
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  扁平足や開張足により足裏の衝撃吸収力が低下すると、膝や股関節に余計な負担がかかります。これが脚全体の筋肉の使い方を歪ませ、太く見える原因になります。
                </p>
              </div>
            </div>

            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              ここで重要なのが、これらの原因の多くが<strong>足元から始まっている</strong>という点です。足は体の土台であり、足裏のバランスが崩れることで、膝・骨盤・背骨と上に向かって影響が連鎖します。インソールで脚が細くなることを示す公的なデータはなく、当サイトでは足元を整える道具のひとつとして紹介しています。
            </p>
          </div>
        </div>
      </section>

      {/* インソールで脚痩せできる仕組み */}
      <section
        id="mechanism"
        className="section-light py-12 md:py-16"
      >
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            インソールでできること・できないこと
          </h2>
          <div className="space-y-4">
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              当サイトが取り扱う3商品の公式サイトで確認できるのは、足裏のアーチを支える構造・サイズ・価格です。脚が細くなる・むくみが減る・内ももやヒップの筋肉が使われるといった脚痩せの効果について、公式の記載や公開データは確認できていません。
            </p>
            <div className="card">
              <h3 className="text-base font-bold text-gray-900 mb-2">公式で確かめられること</h3>
              <ul className="space-y-1 text-sm text-gray-600 leading-relaxed">
                <li>ピットソール：BMZ社の足裏アーチサポート構造の特許を採用（株式会社セレスの公式ニュースリリース 2022年4月）</li>
                <li>ランウェイキュアソール：3点アーチサポートの設計（公式：FLORe）</li>
                <li>スリムアップインソール：美容整体師「井上剛志監修」（公式通販：一番星）</li>
              </ul>
                <SupervisorSource className="mt-2" />
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-6">
              <p className="text-sm text-amber-800 leading-relaxed">
                <strong>注意：</strong>
                インソールは医療機器ではありません。脚の痛みやしびれ、急なむくみがある場合は、インソールで様子を見ずに医療機関にご相談ください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 脚痩せ向けインソールの選び方 */}
      <section id="how-to-choose" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            脚痩せ向けインソールの選び方
          </h2>
          <div className="space-y-4">
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              脚痩せを目的にインソールを選ぶ際は、以下の5つのポイントをご確認ください。
            </p>

            <div className="space-y-4">
              <div className="card border-l-4 border-l-[#8a6a4f]">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  1. 足裏アーチのサポート力
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  足裏のアーチをどこで支える構造かを、公式の説明（特許の有無・何点で支えるか）で比べてください。特許は構造についてのもので、効果を保証するものではありません。
                </p>
              </div>

              <div className="card border-l-4 border-l-[#8a6a4f]">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  2. 公式の説明の確かさ
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  「骨盤が整う」「脚が細くなる」といった説明があっても、根拠となる試験やデータが公開されているかを確認してください。当サイトが取り扱う3商品では、脚痩せの効果を示す公開データは確認できていません。
                </p>
              </div>

              <div className="card border-l-4 border-l-[#8a6a4f]">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  3. 使用シーンとの相性
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  普段履く靴に入るかどうかを事前に確認してください。対応する靴の種類は商品ごとに異なり、ランウェイキュアソール・スリムアップインソールの公式サイトには記載がありません。
                </p>
              </div>

              <div className="card border-l-4 border-l-[#8a6a4f]">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  4. サイズ調整のしやすさ
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  インソールが靴の中でズレないよう、サイズが合う商品を選んでください。ピットソールは公式でXS〜Lの4サイズ、ランウェイキュアソールはM・Lの2サイズです。合わない場合の返品・交換の条件も購入前にご確認ください。
                </p>
              </div>

              <div className="card border-l-4 border-l-[#8a6a4f]">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  5. コストパフォーマンス
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  インソールの交換の目安は商品ごとに異なります（ピットソールの公式ショップは3〜6か月を目安としています）。続けやすい価格かどうかを、1足あたりの価格で比べてください。
                  <Link
                    href="/ranking/"
                    className="text-[#8a6a4f] hover:underline ml-1"
                  >
                    価格比較はランキングページ
                  </Link>
                  で詳しく解説しています。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 脚痩せが気になる人が比べたいインソール3商品 */}
      <section
        id="recommended"
        className="section-light py-12 md:py-16"
      >
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
            脚痩せが気になる人が比べたいインソール3商品
          </h2>
          <p className="text-sm text-gray-500 mb-8">
            当サイトで紹介している3商品を、公式で確かめられる構造・サイズ・価格で整理しました（価格は税込・確認時点の公式店の表示）
          </p>
          <div className="space-y-6">
            {recommendedProducts.map((product) => (
              <div key={product.name} className="card">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: product.accent }}
                  >
                    {product.rank}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    {product.name}
                  </h3>
                  <span className="text-sm font-semibold text-[#8a6a4f] ml-auto">
                    {product.price}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  {product.description}
                </p>
                <ul className="space-y-2 mb-4">
                  {product.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-gray-600"
                    >
                      <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                        &#10003;
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href={product.href}
                  className="btn-outline text-sm inline-block"
                >
                  {product.name}の詳細レビューを見る
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/ranking/" className="btn-cta text-base">
              3商品の比較ランキングを見る
            </Link>
          </div>
        </div>
      </section>

      {/* インソールと合わせたい脚痩せ習慣 */}
      <section id="habits" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            インソールと合わせたい脚痩せ習慣
          </h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
            インソールとは別に、日常で取り入れやすい習慣を紹介します。いずれも脚痩せの効果を保証するものではありません。
          </p>
          <div className="space-y-4">
            {habits.map((habit, index) => (
              <div key={habit.title} className="card">
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-2">
                      {habit.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {habit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-lg p-4 mt-6">
            <p className="text-sm text-[#6f543c] leading-relaxed">
              <strong>ポイント：</strong>
              無理のない範囲で続けることが大切です。体重や体型の変化を目指す場合は、食事と運動を中心に考えてください。
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-8">
            よくある質問（FAQ）
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border border-gray-200 rounded-lg bg-white"
              >
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 text-sm font-semibold text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
                  <span>{faq.question}</span>
                  <svg
                    className="w-5 h-5 text-gray-400 shrink-0 ml-4 group-open:rotate-180 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section id="summary" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            まとめ
          </h2>
          <div className="space-y-4">
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              脚が太く見える原因は、脂肪・むくみ・筋肉のつき方などさまざまです。インソールは足裏のアーチを支える製品ですが、むくみや脚のラインへの効果を示す公開データは製品ごとに異なり、確認できるものは限られています。
            </p>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              脚痩せを目指す場合は、食事や運動など生活全体の見直しが中心です。インソールを選ぶときは、構造・サイズ・価格・返品条件を公式の記載で比べてください。
            </p>

            <div className="card bg-gray-50">
              <h3 className="text-base font-bold text-gray-900 mb-3">
                この記事のポイント
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  脚が太く見える原因は脂肪・むくみ・筋肉のつき方などさまざま
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  インソールは足裏のアーチを支える（効果の程度は製品ごとに異なる）
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  選ぶときは構造・サイズ・価格を公式の記載で比べる
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  脚痩せの効果を示す公開データは、取り扱う3商品では確認できていない
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">
                    &#10003;
                  </span>
                  変化が感じられるまでの期間は、公式に記載がない
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-primary-light py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
            3商品の公式仕様を比べる
          </h2>
          <p className="text-sm text-gray-600 mb-8 leading-relaxed">
            構造・サイズ・価格を一覧で比べられます。
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/ranking/" className="btn-cta text-base">
              おすすめランキングを見る
            </Link>
            <Link href="/pitsole/" className="btn-outline text-base">
              ピットソールの詳細を見る
            </Link>
          </div>
        </div>
      </section>
      {/* 関連記事 */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/walking-diet/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">歩くだけダイエットの効果と正しい歩き方｜インソールの役割も解説</p>
            </Link>
            <Link href="/articles/pelvis-correction/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">骨盤矯正インソールの考え方と選び方</p>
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
