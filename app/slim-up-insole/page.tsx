import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "../components/Breadcrumb";
import OfficialCTA from "../components/OfficialCTA";
import KeihyoNote from "../components/KeihyoNote";
import VerificationNote from "../components/VerificationNote";
import SupervisorSource from "../components/SupervisorSource";

export const metadata: Metadata = {
  title:
    "スリムアップインソールの口コミ・評判と効果を検証【整体師監修・2026年10月】",
  description:
    "美容整体師・井上剛志監修のスリムアップインソールを検証。口コミ・評判は確認できた実レビューのみを出典を併記で整理し、効果の仕組み、最安値情報、サイズ選びまで客観的に解説します。",
  alternates: {
    canonical: "https://sole-laboratory.com/slim-up-insole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "スリムアップインソール",
  description:
    "美容整体師・井上剛志監修のダイエットインソール。足指・アーチ・3つの支点を支える構造と抗菌防臭加工つき。",
  brand: {
    "@type": "Brand",
    name: "株式会社ロッピングライフ",
  },
  offers: {
    "@type": "Offer",
    priceCurrency: "JPY",
    price: "6980",
    url: "https://ichiban-boshi.com/shop/products/B_sui_s",
  },
};

const reviewStructuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "スリムアップインソールの口コミ・評判と効果を検証【整体師監修・2026年10月】",
  description:
    "美容整体師・井上剛志監修のスリムアップインソールを検証。口コミ・評判・効果・最安値情報まで詳しく解説。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-01",
  dateModified: "2026-12-19",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "スリムアップインソールは本当に効果がありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "個人差はありますが、公式は「履いて歩き続けることで下半身痩せを目指せる」インソールと説明しています。効果が出るまでの期間について、公式の記載はありません。",
      },
    },
    {
      "@type": "Question",
      name: "ドラッグストアや薬局で購入できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "スリムアップインソールは市販されておらず、ドラッグストアや薬局では購入できません。公式サイト・楽天・Amazon・Yahooショッピングのオンライン販売のみとなっています。",
      },
    },
    {
      "@type": "Question",
      name: "男性でも使用できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "スリムアップインソールは公式サイトでS（23.0〜24.5cm）・M（25.0〜26.5cm）の2サイズから選ぶ選択式です（公式サイトにて2026年7月確認）。最大26.5cmまで対応しているため、足のサイズが26.5cm以内であれば男性でも使用できます。サイズ選びは足の実寸を基準にしてください。",
      },
    },
    {
      "@type": "Question",
      name: "パンプスやヒールの靴にも使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式通販「一番星」のよくあるご質問（2026年12月6日確認）に、パンプス・ヒールなど靴の種類ごとの案内はありません。靴に入らないときは、カットしたサイズが元のインソールより大きい可能性があるとの案内があります（下の「靴にうまく入らないとき」をご覧ください）。",
      },
    },
    {
      "@type": "Question",
      name: "洗濯はできますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式通販では「汚れが酷い場合は、中性洗剤等で洗い、しっかりと水でゆすいだ後、影干ししてください。」「（頻繁な水洗いは推奨しておりません。）」と案内されています（2026年11月2日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "どのくらいの期間使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "スリムアップの公式には交換目安の記載がありません（ピットソールの公式ショップは3〜6か月を目安としています）。クッション性が低下してきたと感じたら交換をおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "靴にうまく入らないときはどうすればいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式通販「一番星」のよくあるご質問（2026年12月6日確認）では「インソールをカットしたサイズが、お持ちの靴に元々入っているインソールより大きい可能性がございます。」とし、「つま先やサイドのカット部分を少しずつ調整しながら、靴の形に合わせて調整してください。」と案内しています。",
      },
    },
    {
      "@type": "Question",
      name: "足裏の突起が気になります。そのまま使っても大丈夫ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式通販「一番星」のよくあるご質問（2026年12月6日確認）では「最初は突起部分に違和感を感じることがあるかもしれませんが、徐々に慣れていくことが期待されます。」としたうえで、痛みや強い不快感があるときは「無理せず一旦ご使用を中止し」、痛みが続く場合は「かかりつけの医師にご相談ください。」と案内しています。",
      },
    },
    {
      "@type": "Question",
      name: "素足（裸足）で使ってもいいですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式通販「一番星」のよくあるご質問（2026年12月6日確認）では「素足でもご使用いただけます」としつつ、汗や皮脂が臭いの原因になる可能性があるため「靴下やストッキングを着用した上でのご使用をおすすめいたします。」と案内しています。",
      },
    },
    {
      "@type": "Question",
      name: "1日に何時間くらい履いても大丈夫ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式通販「一番星」のよくあるご質問（2026年12月6日確認）では「基本的に、就寝時以外は1日中ご使用いただいても問題ございません。」とし、違和感があるときは着用時間を短くし、激しい痛みがあれば「直ちにご使用を中止してください。」と案内しています。",
      },
    },
    {
      "@type": "Question",
      name: "返品・交換はできますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式通販「一番星」のよくあるご質問（2026年12月6日確認）では「未使用・未開封の商品に限り、商品到着後8日以内であれば承ります。」とされています。詳しい条件は公式通販の「特定商取引法に基づく表記」をご確認ください。",
      },
    },
    {
      "@type": "Question",
      name: "他のインソールとの違いは何ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "最大の特徴は美容整体師・井上剛志氏の監修による3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）です。公式は「姿勢を整え足裏刺激し、美脚を目指す特殊構造」と説明しています。",
      },
    },
  ],
};

export default function SlimUpInsolePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "トップ", "item": "https://sole-laboratory.com/" },
              { "@type": "ListItem", "position": 2, "name": "スリムアップインソールの口コミ・効果を検証", "item": "https://sole-laboratory.com/slim-up-insole/" }
            ]
          }),
        }}
      />

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: "スリムアップインソール 口コミ・効果" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-emerald-50 to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-emerald-600 font-semibold mb-3">
            2026年12月更新 ・ 整体師監修
          </p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            スリムアップインソールの
            <br className="md:hidden" />
            <span className="text-emerald-600">口コミ・効果</span>を検証
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            美容整体師・井上剛志氏（YouTube登録者136万人超）監修のダイエットインソール。
            <br className="hidden md:block" />
            実際の口コミから効果の仕組み、最安値まで、公式情報と実在の口コミ集計をもとにレビューします。
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      {/* AI Overviews 結論ボックス */}
      <div className="max-w-4xl mx-auto px-4 mt-4">
        <div className="bg-[#faf7f3] border-l-4 border-[#8a6a4f] p-4 rounded-r-lg text-sm text-gray-700">
          <p className="font-bold text-gray-900 mb-1">この記事の結論</p>
          <p>スリムアップインソールは美容整体師・井上剛志氏監修のインソールです。土踏まずのサポートにより普段使わない足の筋肉を活性化し、歩行時の姿勢改善をサポートします。価格は単品6,980円（税込）。</p>
          <SupervisorSource className="mt-2" />
        </div>
        <div className="text-center my-8">
          <OfficialCTA product="slimup" />
        </div>
      </div>

      {/* Table of Contents */}
      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">
            この記事の内容
          </p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li>
              <a
                href="#overall"
                className="hover:text-emerald-600 transition-colors"
              >
                1. スリムアップインソールの総合評価
              </a>
            </li>
            <li>
              <a
                href="#bad-reviews"
                className="hover:text-emerald-600 transition-colors"
              >
                2. 悪い口コミ・気になる点
              </a>
            </li>
            <li>
              <a
                href="#good-reviews"
                className="hover:text-emerald-600 transition-colors"
              >
                3. 良い口コミ・評判
              </a>
            </li>
            <li>
              <a
                href="#features"
                className="hover:text-emerald-600 transition-colors"
              >
                4. 特徴と効果の仕組み（整体師監修の3つの構造）
              </a>
            </li>
            <li>
              <a
                href="#pros-cons"
                className="hover:text-emerald-600 transition-colors"
              >
                5. メリット・デメリット
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className="hover:text-emerald-600 transition-colors"
              >
                6. 料金・最安値・販売店情報
              </a>
            </li>
            <li>
              <a
                href="#size-guide"
                className="hover:text-emerald-600 transition-colors"
              >
                7. サイズ選び・使い方ガイド
              </a>
            </li>
            <li>
              <a
                href="#who"
                className="hover:text-emerald-600 transition-colors"
              >
                8. 向いている人・向いていない人
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="hover:text-emerald-600 transition-colors"
              >
                9. よくある質問（FAQ）
              </a>
            </li>
            <li>
              <a
                href="#summary"
                className="hover:text-emerald-600 transition-colors"
              >
                10. まとめ
              </a>
            </li>
          </ol>
        </div>
      </section>

      {/* Section 1: Overall Rating */}
      <section id="overall" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
          スリムアップインソールの総合評価
        </h2>

        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 mb-6">
          <p className="text-sm text-gray-500 mb-1">楽天公式店の商品レビュー</p>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-3xl font-bold text-gray-900">3.57</span>
            <span className="text-sm text-gray-500">/ 5.0（7件）</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            内訳 ★5：3件／★4：1件／★3：1件／★2：1件／★1：1件。出典：イッティ公式 楽天市場店（単品の商品レビュー・2026年12月19日参照）。件数が少なく傾向を断定できる段階ではありません。
            当サイトは商品を使用しておらず、点数での評価は行っていません。掲載しているのは公式サイトの記載と、出典を示せるレビューの実数のみです。
          </p>
        </div>

        <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
          <p>
            スリムアップインソールは、YouTube登録者136万人超を誇る美容整体師・井上剛志氏（アピアランスTV）が監修したダイエットインソールです。販売元は株式会社ロッピングライフ（公式通販「一番星」）で、3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）が特徴です。
          </p>
          <p>
            単品6,980円（税込）という価格帯は、ダイエットインソールの中ではやや高めの印象ですが、整体師監修という専門性の高さと、3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）・抗菌防臭機能といった付加価値を考えると、納得できる設計です。なお、第三者の口コミはまだ少なく（楽天のイッティ公式店の単品商品レビューは7件・総合3.57、2026年12月19日参照）、口コミの傾向を断定できる段階ではありません。
          </p>
          <p>
            結論として、整体師監修の信頼性を重視する方や、歩きながら姿勢を整えたい方にはおすすめできる商品です。ただし、価格を抑えたい方や、幅広い靴に使いたい方は他の選択肢も検討した方がよいでしょう。
          </p>
        </div>
      </section>

      {/* Section 2: Bad Reviews */}
      <section id="bad-reviews" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
            悪い口コミ・気になる点
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            当サイトは出典を確認できない口コミを掲載しない方針です。スリムアップインソールは第三者レビューがまだ少ないため、楽天の公式店レビューで確認できる低い評価の内容と、公式サイトの仕様・案内からわかる注意点を分けて整理します。
          </p>

          <div className="space-y-4">
            {[
              {
                title: "楽天の公式店レビューで見られる低い評価（7件中3件が★3以下）",
                text: "★3は「蒸れ・通気性」と足裏のかゆみ、★2は「使い心地が価格に見合わない」という内容、★1は配送への不満で、商品の使用感への評価ではありません（イッティ公式 楽天市場店・単品の商品レビュー、2026年12月19日参照。本文は転載せず要旨のみ）。件数が少ないため、傾向として読める段階ではありません。",
              },
              {
                title: "価格はインソールとしては高め",
                text: "単品6,980円（税込）は、市販の汎用インソールと比べると高価格帯です。整体師監修・3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）という付加価値をどう評価するかで納得感が変わります。公式通販の商品ページにセットの記載はありません（2026年12月19日確認）。",
              },
              {
                title: "靴の種類ごとの案内は公式にない",
                text: "公式通販のよくあるご質問には、パンプス・ヒールなど靴の種類ごとの案内がありません（2026年12月6日確認）。使いたい靴が決まっている方は、購入前に公式へお問い合わせください。",
              },
              {
                title: "使い始めは違和感が出る場合がある",
                text: "公式通販のよくあるご質問には「最初は突起部分に違和感を感じることがあるかもしれません」とあり、痛みや強い不快感が出たら使用を中止し、和らいでから短時間の使用で再開するよう案内されています。痛みが続く場合は医師への相談が勧められています（2026年12月19日確認）。",
              },
            ].map((point) => (
              <div
                key={point.title}
                className="bg-white border border-gray-200 rounded-lg p-5"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-red-400 text-sm">&#9650;</span>
                  <span className="text-sm font-bold text-gray-900">
                    {point.title}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {point.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm font-bold text-amber-800 mb-1">
              注意点のまとめ
            </p>
            <p className="text-sm text-amber-700 leading-relaxed">
              注意点は「価格の高さ」「靴との相性」「使い始めの違和感」「蒸れ」の4つに整理できます。価格は1足6,980円（税込）で、公式通販の商品ページにセットの記載はありません（2026年12月19日確認）。靴に合わないときは、公式の案内どおり、つま先やサイドのカット部分を少しずつ調整します。
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Good Reviews */}
      <section id="good-reviews" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
          良い口コミ・評判
        </h2>

        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          スリムアップインソールは比較的新しい商品で、第三者が投稿した口コミ・レビューはまだ少ないのが実情です。確認できた範囲のデータを事実にもとづいてお伝えします。
        </p>

        <div className="bg-white border border-emerald-200 rounded-lg p-4 md:p-5 mb-4">
          <p className="text-sm font-bold text-gray-900 mb-2">
            確認できたレビューデータ（2026年12月19日時点）
          </p>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
              <span>
                楽天市場（イッティ公式 楽天市場店）の単品の商品レビュー: 総合3.57 / 5.0（7件。内訳 ★5：3件／★4：1件／★3：1件／★2：1件／★1：1件）。以前参照していた3足+1足セットの商品ページは、2026年10月14日時点で楽天上に見当たりません
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
              <span>
                ★4〜5のレビューでは土踏まず・足裏への刺激が心地よい、快適さを感じたという声が見られます。一方で★3のレビューでは蒸れ・通気性、★2のレビューでは価格に対する使い心地への指摘があり、★1は配送対応に関するもので商品の使用感への評価ではありません。件数が少ないため傾向を断定できる段階ではありません
              </span>
            </li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">
            出典: <a href="https://review.rakuten.co.jp/item/1/304721_10001278/1.1/" target="_blank" rel="nofollow noopener" className="text-emerald-600 underline">イッティ公式 楽天市場店 スリムアップインソール 単品 みんなのレビュー</a>（2026年12月19日参照）。個別レビューの転載はせず、件数・傾向のみ紹介しています。
          </p>
        </div>

        <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-lg p-4">
          <p className="text-sm font-bold text-emerald-800 mb-1">
            口コミが少ない段階での判断材料
          </p>
          <p className="text-sm text-emerald-700 leading-relaxed">
            第三者の口コミが少ない現時点では、監修者（美容整体師・井上剛志氏）の情報がYouTubeで公開されていること、公式の返品ポリシー・サイズ案内が明示されていることなど、確認できる事実を判断材料にするのが現実的です。口コミの蓄積状況は今後も定期的に確認し、本ページを更新します。
          </p>
          <SupervisorSource className="mt-2 !text-emerald-700" />
        </div>
      </section>

      {/* Section 4: Features */}
      <section id="features" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
            特徴と効果の仕組み（整体師監修の3つの構造）
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
                監修者：美容整体師 井上剛志とは
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                井上剛志氏はYouTubeチャンネル「アピアランスTV」を運営する美容整体師で、チャンネル登録者数は136万人超です（公式の商品ページの表記。注記として「2024年4月2日時点・メーカー調べ」とあります）。公式の商品ページには「美容整体師『井上剛志監修』」と明記されています（2026年12月13日確認）。
              </p>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
                3つの構造（公式の3つのPOINT）
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: "フリーフィンガーサポート",
                    description:
                      "公式の説明：「立方骨の押し上げ＋横アーチをサポートすることで指先が自由に。」「しっかり可動させることで美脚サポート。」",
                  },
                  {
                    title: "アーチプッシュアップ",
                    description:
                      "公式の説明：「アーチを押し上げ血流対策！」「凹凸による刺激が指圧効果となり血行をよくします。」（指圧代用器としての効果）",
                  },
                  {
                    title: "スリーアップバランス",
                    description:
                      "公式の説明：「拇趾球・小趾球・踵骨の3つの支点を高め、重心を整えることでバランス保持力をアップ！」。表面は無地のベージュで、抗菌防臭加工済みです。",
                  },
                ].map((tech) => (
                  <div
                    key={tech.title}
                    className="bg-white border border-gray-200 rounded-lg p-5"
                  >
                    <h4 className="text-sm font-bold text-emerald-600 mb-2">
                      {tech.title}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {tech.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
                公式が説明している効果
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">
                公式の商品ページは、この3つの構造を「姿勢を整え足裏刺激し、美脚を目指す特殊構造」と説明し、「いつもの靴のインソールをスリムアップインソールに変えるだけで美姿勢セルフケア」「履いて歩き続けることで下半身痩せを目指せる」としています（2026年11月1日に<a href="https://ichiban-boshi.com/shop/products/B_sui_s" target="_blank" rel="noopener" className="underline">公式通販 一番星</a>で確認）。体重の減り方や期間についての数値は、公式には載っていません。
              </p>
              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                ただし、インソール単体で劇的な体重減少は期待できません。あくまで正しい体の使い方をサポートするものであり、適度な運動や食事管理との併用が効果的です。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Pros & Cons */}
      <section id="pros-cons" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
          メリット・デメリット
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
            <h3 className="text-base font-bold text-emerald-700 mb-4">
              メリット
            </h3>
            <ul className="space-y-3">
              {[
                "美容整体師監修で専門性が高い",
                "抗菌防臭機能で衛生面も安心",
                "足指・アーチ・3つの支点を支える3つの構造",
                "YouTubeで監修者の情報が確認できる信頼性",
              ].map((merit) => (
                <li
                  key={merit}
                  className="flex items-start gap-2 text-sm text-emerald-800"
                >
                  <span className="text-emerald-500 shrink-0 mt-0.5">
                    &#9675;
                  </span>
                  {merit}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <h3 className="text-base font-bold text-red-700 mb-4">
              デメリット
            </h3>
            <ul className="space-y-3">
              {[
                "単品価格が6,980円とやや高め",
                "靴の形状によっては合わない場合がある",
                "使い始めは足が痛くなる可能性がある",
                "市販されていないため実物を試せない",
                "即効性はなく継続使用が必要",
                "効果に個人差がある",
              ].map((demerit) => (
                <li
                  key={demerit}
                  className="flex items-start gap-2 text-sm text-red-800"
                >
                  <span className="text-red-400 shrink-0 mt-0.5">
                    &#9651;
                  </span>
                  {demerit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 6: Pricing */}
      <section id="pricing" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
            料金・最安値・販売店情報
          </h2>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-4">
            公式サイトの料金プラン
          </h3>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border-collapse bg-white rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-emerald-600 text-white">
                  <th className="px-4 py-3 text-left font-semibold">プラン</th>
                  <th className="px-4 py-3 text-right font-semibold">
                    価格（税込）
                  </th>
                  <th className="px-4 py-3 text-right font-semibold">
                    1足あたり
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3 text-gray-900">単品（1足）</td>
                  <td className="px-4 py-3 text-right text-gray-900">
                    6,980円
                  </td>
                  <td className="px-4 py-3 text-right text-gray-500">
                    6,980円
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-4 py-3 text-gray-900">セット販売</td>
                  <td className="px-4 py-3 text-right text-gray-500" colSpan={2}>
                    公式通販にセット販売の記載なし（2026年11月2日確認）
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-8">
            <p className="text-sm font-bold text-emerald-800 mb-1">
              最安値のポイント
            </p>
            <p className="text-sm text-emerald-700 leading-relaxed">
              公式通販「一番星」の価格は、SサイズとMサイズのどちらも1足6,980円（税込）です。公式通販にセット販売や特典の記載はありません（2026年11月2日確認）。
            </p>
          </div>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-4">
            販売店比較
          </h3>

          <div className="overflow-x-auto mb-6">
            <table className="w-full text-sm border-collapse bg-white rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-100">
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">
                    販売店
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-900">
                    取扱い
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">
                    備考
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  {
                    store: "公式通販 一番星",
                    available: true,
                    note: "単品6,980円（税込）・セット販売の記載なし（2026年11月2日確認）",
                  },
                  {
                    store: "楽天市場",
                    available: true,
                    note: "ポイント還元あり",
                  },
                  {
                    store: "Amazon",
                    available: true,
                    note: "プライム対象の場合あり",
                  },
                  {
                    store: "Yahooショッピング",
                    available: true,
                    note: "PayPay還元あり",
                  },
                  {
                    store: "ドラッグストア",
                    available: false,
                    note: "取扱いなし",
                  },
                  {
                    store: "ドン・キホーテ",
                    available: false,
                    note: "取扱いなし",
                  },
                  {
                    store: "薬局・量販店",
                    available: false,
                    note: "取扱いなし",
                  },
                ].map((row) => (
                  <tr key={row.store}>
                    <td className="px-4 py-3 text-gray-900">{row.store}</td>
                    <td className="px-4 py-3 text-center">
                      {row.available ? (
                        <span className="text-emerald-500 font-bold">
                          &#9675;
                        </span>
                      ) : (
                        <span className="text-red-400 font-bold">&#10005;</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-500">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm font-bold text-amber-800 mb-1">
              購入時の注意点
            </p>
            <p className="text-sm text-amber-700 leading-relaxed">
              スリムアップインソールは市販されていません。ドラッグストア・薬局・量販店では購入できないためご注意ください。公式通販の価格は1足6,980円（税込）で、セット販売の記載はありません（2026年11月2日確認）。
            </p>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mt-4">
            販売先ごとの価格と購入時の確認点は、<Link href="/slim-up-insole/price/" className="text-[#8a6a4f] underline">スリムアップインソールの最安値・販売店情報</Link>にまとめています。
          </p>
        </div>
      </section>

      {/* Section 7: Size Guide */}
      <section id="size-guide" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
          サイズ選び・使い方ガイド
        </h2>

        <div className="space-y-8">
          <div>
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
              サイズの選び方
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              スリムアップインソールは公式サイトでS（23.0〜24.5cm）・M（25.0〜26.5cm）の2サイズから選ぶ選択式です（公式サイトにて2026年7月確認）。以下の手順でサイズを選ぶことをおすすめします。
            </p>
            <ol className="space-y-3">
              {[
                "かかとからつま先まで、足の実寸を測ります",
                "実寸が23.0〜24.5cmならSサイズ、25.0〜26.5cmならMサイズを選びます",
                "対応範囲の境目で迷う場合は、購入前に公式サイトのサイズ案内を確認します",
                "靴の元の中敷きが取り外せる場合は、外してから入れます",
                "靴に入れてフィット感を確認し、違和感がないかチェックします",
              ].map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="shrink-0 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="text-sm text-gray-600">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
              効果的な使い方
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: "慣らし期間を設ける",
                  description:
                    "最初は1日2〜3時間から始めて、1週間かけて徐々に使用時間を延ばしてください。急に長時間使うと足が痛くなる場合があります。",
                },
                {
                  title: "歩行量の多い靴に使う",
                  description:
                    "通勤靴やウォーキングシューズなど、歩く時間が長い靴に入れるのが最も効果的です。室内用スリッパでは効果を感じにくい傾向があります。",
                },
                {
                  title: "正しい歩き方を意識する",
                  description:
                    "かかとから着地してつま先で蹴り出す正しい歩行を心がけてください。インソールの効果を最大限に引き出せます。",
                },
                {
                  title: "定期的にお手入れする",
                  description:
                    "公式通販では「汚れが酷い場合は、中性洗剤等で洗い、しっかりと水でゆすいだ後、影干ししてください。」「（頻繁な水洗いは推奨しておりません。）」と案内されています（2026年11月2日確認）。",
                },
              ].map((tip) => (
                <div
                  key={tip.title}
                  className="bg-white border border-gray-200 rounded-lg p-4"
                >
                  <h4 className="text-sm font-bold text-gray-900 mb-2">
                    {tip.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {tip.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Who is it for */}
      <section id="who" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
            向いている人・向いていない人
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-emerald-200 rounded-xl p-6">
              <h3 className="text-base font-bold text-emerald-700 mb-4">
                向いている人
              </h3>
              <ul className="space-y-3">
                {[
                  "整体師監修の信頼性を重視する方",
                  "立ち仕事や歩行が多い方",
                  "姿勢の改善に興味がある方",
                  "歩きながら姿勢を整えたい方",
                  "YouTubeで井上先生を知っている方",
                  "抗菌防臭機能を求める方",
                  "複数の靴にインソールを入れたい方",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <span className="text-emerald-500 shrink-0 mt-0.5">
                      &#9675;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-red-200 rounded-xl p-6">
              <h3 className="text-base font-bold text-red-700 mb-4">
                向いていない人
              </h3>
              <ul className="space-y-3">
                {[
                  "できるだけ安いインソールを探している方",
                  "すぐに効果を実感したい方",
                  "実物を手に取ってから購入したい方",
                  "特許技術を重視する方（ピットソール推奨）",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-gray-700"
                  >
                    <span className="text-red-400 shrink-0 mt-0.5">
                      &#9651;
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 公式スペック */}
      <section id="specs" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
          スリムアップインソールの公式スペック（出典を併記）
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          公式販売ページ・公式EC店舗で確認できたスペックのみを掲載しています（2026年6月12日確認）。公式に記載のない項目は「公式表記なし」としています。
        </p>
        {/* official-figure：公式サイトの画面 */}
        <figure className="mb-8">
          <Image
            src="/images/official-slimup.jpg"
            alt="スリムアップインソールの公式サイトの画面"
            width={900}
            height={570}
            sizes="(max-width: 768px) 100vw, 720px"
            className="w-full h-auto border border-[#e8ded6]"
          />
          <figcaption className="mt-2 text-xs text-[#8a7b7e] leading-relaxed">
            スリムアップインソールの公式サイトの画面（2026年10月21日に取得）。出典：
            <a href="https://ichiban-boshi.com/shop/products/B_sui_s" target="_blank" rel="noopener noreferrer nofollow" className="underline">ロッピング公式ショップ 一番星</a>
          </figcaption>
        </figure>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-4">
          <table className="w-full text-sm">
            <tbody className="divide-y divide-gray-100 text-gray-600">
              <tr><td className="px-4 py-3 font-medium text-gray-900 w-40">販売元</td><td className="px-4 py-3">株式会社ロッピングライフ（旧・株式会社イッティ）／公式ショップ「一番星」</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">監修</td><td className="px-4 py-3">美容整体師・井上剛志氏</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">素材</td><td className="px-4 py-3">EVA、ポリエチレン</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">サイズ展開</td><td className="px-4 py-3">S（23.0〜24.5cm）/ M（25.0〜26.5cm）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">サイズ調整</td><td className="px-4 py-3">カット可（つま先・サイド部分の調整を公式が案内）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">構造</td><td className="px-4 py-3">3つの特殊構造（フリーフィンガーサポート／アーチプッシュアップ／スリーアップバランス）</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">抗菌・防臭</td><td className="px-4 py-3">抗菌防臭加工あり</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">お手入れ</td><td className="px-4 py-3">公式案内：「汚れが酷い場合は、中性洗剤等で洗い、しっかりと水でゆすいだ後、影干ししてください。」「（頻繁な水洗いは推奨しておりません。）」</td></tr>
              <tr><td className="px-4 py-3 font-medium text-gray-900">生産国</td><td className="px-4 py-3">公式表記なし</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed">
          出典: 一番星公式ショップ・イッティ公式楽天市場店・公式Yahoo!店の商品ページ表記（2026年6月12日参照）。仕様は変更される場合があるため、購入前に必ず公式サイトの最新情報をご確認ください。
        </p>
      </section>

      {/* Section 9: FAQ */}
      <section id="faq" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
          よくある質問（FAQ）
        </h2>

        <div className="space-y-4">
          {[
            {
              question: "スリムアップインソールは本当に効果がありますか？",
              answer:
                "個人差はありますが、公式は「履いて歩き続けることで下半身痩せを目指せる」インソールと説明しています。効果が出るまでの期間について、公式の記載はありません。",
            },
            {
              question: "ドラッグストアや薬局で購入できますか？",
              answer:
                "スリムアップインソールは市販されておらず、ドラッグストアや薬局では購入できません。公式サイト・楽天・Amazon・Yahooショッピングのオンライン販売のみとなっています。",
            },
            {
              question: "男性でも使用できますか？",
              answer:
                "スリムアップインソールは公式サイトでS（23.0〜24.5cm）・M（25.0〜26.5cm）の2サイズから選ぶ選択式です（公式サイトにて2026年7月確認）。最大26.5cmまで対応しているため、足のサイズが26.5cm以内であれば男性でも使用できます。サイズ選びは足の実寸を基準にしてください。",
            },
            {
              question: "パンプスやヒールの靴にも使えますか？",
              answer:
                "公式通販「一番星」のよくあるご質問（2026年12月6日確認）に、パンプス・ヒールなど靴の種類ごとの案内はありません。靴に入らないときは、カットしたサイズが元のインソールより大きい可能性があるとの案内があります（下の「靴にうまく入らないとき」をご覧ください）。",
            },
            {
              question: "洗濯はできますか？",
              answer:
                "公式通販では「汚れが酷い場合は、中性洗剤等で洗い、しっかりと水でゆすいだ後、影干ししてください。」「（頻繁な水洗いは推奨しておりません。）」と案内されています（2026年11月2日確認）。",
            },
            {
              question: "どのくらいの期間使えますか？",
              answer:
                "スリムアップの公式には交換目安の記載がありません（ピットソールの公式ショップは3〜6か月を目安としています）。クッション性が低下してきたと感じたら交換をおすすめします。",
            },
            {
              question: "靴にうまく入らないときはどうすればいいですか？",
              answer:
                "公式通販「一番星」のよくあるご質問（2026年12月6日確認）では「インソールをカットしたサイズが、お持ちの靴に元々入っているインソールより大きい可能性がございます。」とし、「つま先やサイドのカット部分を少しずつ調整しながら、靴の形に合わせて調整してください。」と案内しています。",
            },
            {
              question: "足裏の突起が気になります。そのまま使っても大丈夫ですか？",
              answer:
                "公式通販「一番星」のよくあるご質問（2026年12月6日確認）では「最初は突起部分に違和感を感じることがあるかもしれませんが、徐々に慣れていくことが期待されます。」としたうえで、痛みや強い不快感があるときは「無理せず一旦ご使用を中止し」、痛みが続く場合は「かかりつけの医師にご相談ください。」と案内しています。",
            },
            {
              question: "素足（裸足）で使ってもいいですか？",
              answer:
                "公式通販「一番星」のよくあるご質問（2026年12月6日確認）では「素足でもご使用いただけます」としつつ、汗や皮脂が臭いの原因になる可能性があるため「靴下やストッキングを着用した上でのご使用をおすすめいたします。」と案内しています。",
            },
            {
              question: "1日に何時間くらい履いても大丈夫ですか？",
              answer:
                "公式通販「一番星」のよくあるご質問（2026年12月6日確認）では「基本的に、就寝時以外は1日中ご使用いただいても問題ございません。」とし、違和感があるときは着用時間を短くし、激しい痛みがあれば「直ちにご使用を中止してください。」と案内しています。",
            },
            {
              question: "返品・交換はできますか？",
              answer:
                "公式通販「一番星」のよくあるご質問（2026年12月6日確認）では「未使用・未開封の商品に限り、商品到着後8日以内であれば承ります。」とされています。詳しい条件は公式通販の「特定商取引法に基づく表記」をご確認ください。楽天やAmazonでの購入は各プラットフォームの規約に準じます。",
            },
            {
              question: "他のダイエットインソールとの違いは何ですか？",
              answer:
                "最大の特徴は美容整体師・井上剛志氏の監修による3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）です。公式は「姿勢を整え足裏刺激し、美脚を目指す特殊構造」と説明しています。特許技術を重視するならピットソール、姿勢サポートを求めるならランウェイキュアソールも選択肢に入ります。",
            },
          ].map((faq) => (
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
      </section>

      {/* Section 10: Summary */}
      <section id="summary" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-emerald-500">
          まとめ
        </h2>

        <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
          <p>
            スリムアップインソールは、美容整体師・井上剛志氏（YouTube登録者136万人超）が監修した、ダイエットインソールです。公式は「姿勢を整え足裏刺激し、美脚を目指す特殊構造」と説明しています。
          </p>
          <p>
            3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）に、抗菌防臭加工を加えたインソールです。
          </p>
          <p>
            第三者の口コミはまだ少なく（楽天イッティ公式店の単品商品レビューは7件・総合3.57、2026年12月19日参照）、傾向を断定できる段階ではありません。購入判断は、価格・サイズ・靴との相性など確認できる事実をもとに行うのが現実的です。
          </p>
          <p>
            価格は公式通販でSサイズ・Mサイズとも1足6,980円（税込）で、セット販売の記載はありません（2026年11月2日確認）。
          </p>
        </div>

        <div className="mt-8 bg-emerald-50 border border-emerald-200 rounded-xl p-6">
          <h3 className="text-base font-bold text-emerald-800 mb-3">
            スリムアップインソールの評価まとめ
          </h3>
          <ul className="space-y-2">
            {[
              "整体師監修の専門性と信頼性は高い",
              "足指・アーチ・3つの支点を支える3つの構造",
              "立ち仕事・歩行が多い方に特におすすめ",
              "公式通販の価格は1足6,980円（税込）（2026年11月2日確認）",
              "市販なし、オンライン専売のため注意",
            ].map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 text-sm text-emerald-800"
              >
                <span className="text-emerald-500 shrink-0 mt-0.5">
                  &#10003;
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="text-center my-8">
          <OfficialCTA product="slimup" />
        </div>
      </section>

      {/* 効果表記の注記 */}
      <div className="max-w-4xl mx-auto px-4">
        <KeihyoNote />
      </div>

      {/* 関連ページ */}
      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-lg font-bold text-gray-900 mb-4">関連ページ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link href="/articles/slimup-not-working/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">スリムアップインソールは痩せない？口コミから検証</p>
              <p className="text-xs text-gray-500 mt-1">痩せない原因を分析し、効果を最大化する使い方を解説</p>
            </Link>
            <Link href="/articles/slimup-coupon/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">スリムアップインソールの最安値・キャンペーン情報</p>
              <p className="text-xs text-gray-500 mt-1">2026年最新のお得な購入方法を解説</p>
            </Link>
            <Link href="/articles/slimup-guide/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">スリムアップインソールのサイズ選び・使い方ガイド</p>
              <p className="text-xs text-gray-500 mt-1">S/M 2サイズの選び方と効果的な使い方を解説</p>
            </Link>
            <Link href="/articles/slimup-long-review/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">スリムアップインソール 長期レビュー（3ヶ月使用）</p>
              <p className="text-xs text-gray-500 mt-1">継続使用の効果を検証</p>
            </Link>
            <Link href="/ranking/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ダイエットインソールおすすめ3選を比較</p>
              <p className="text-xs text-gray-500 mt-1">ピットソール・ランウェイキュアソール・スリムアップインソールを比較</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-b from-emerald-50 to-white py-12 md:py-16 mb-8">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
            他のインソールと比較してみませんか？
          </h2>
          <p className="text-sm text-gray-600 mb-6 leading-relaxed">
            ピットソール・ランウェイキュアソール・スリムアップインソールの3商品を比較。
            <br className="hidden md:block" />
            あなたの目的や予算に合ったダイエットインソールが見つかります。
          </p>
          <Link href="/ranking/" className="btn-cta text-base md:text-lg">
            おすすめランキングを見る
          </Link>
        </div>
      </section>
    </>
  );
}
