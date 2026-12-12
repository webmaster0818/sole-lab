import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title:
    "産後にダイエットインソールを使う前に｜始める時期の考え方と3商品の公式情報",
  description:
    "産後にダイエットインソールを使いたい方向けに、始める時期の考え方（主治医・健診での確認）、3商品の公式サイトの記載、靴選びと歩くときの注意をまとめました。3商品の公式サイトに産後・骨盤についての記載はありません。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/postpartum-insole/",
  },
  openGraph: { images: ["/og-default.png"],
    title:
      "産後にダイエットインソールを使う前に｜始める時期の考え方と3商品の公式情報｜ソールラボ",
    description:
      "産後にダイエットインソールを使いたい方向けに、始める時期の考え方（主治医・健診での確認）、3商品の公式サイトの記載、靴選びと歩くときの注意をまとめました。3商品の公式サイトに産後・骨盤についての記載はありません。",
    url: "https://sole-laboratory.com/articles/postpartum-insole/",
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "産後にダイエットインソールを使う前に｜始める時期の考え方と3商品の公式情報",
  description:
    "産後にダイエットインソールを使いたい方向けに、始める時期の考え方（主治医・健診での確認）、3商品の公式サイトの記載、靴選びと歩くときの注意をまとめました。3商品の公式サイトに産後・骨盤についての記載はありません。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-16",
  dateModified: "2026-12-09",
};

const faqs = [
  {
    question: "産後いつからインソールを使い始められますか？",
    answer:
      "産後の体の回復には個人差があり、帝王切開かどうかでも変わります。3商品の公式サイトには産後の使用時期についての記載がないため、出産した医療機関の健診や主治医・助産師に、歩く量を増やしてよいかを確認してから始めてください。ピットソールの公式サイトは、最初は1日2〜3時間程度から始め、様子を見ながら装着時間を延ばすことをすすめています（2026年12月9日確認）。",
  },
  {
    question: "産後ダイエットにインソールは効果がありますか？",
    answer:
      "3商品の公式サイトに、産後の体型や骨盤についての記載はありません（2026年12月9日確認）。当サイトでは産後の効果を示す出典を確認できていないため、効果があるとは書いていません。ピットソールの公式サイトには「医療機器ではありません」と明記されています。",
  },
  {
    question: "骨盤ベルトとインソールは併用できますか？",
    answer:
      "併用について3商品の公式サイトに記載はありません。骨盤ベルトの使い方は、出産した医療機関や製品の説明書の案内に従ってください。",
  },
  {
    question: "足に痛みがある場合も使えますか？",
    answer:
      "ピットソールの公式サイトは「足に痛みや疾患がある場合は、専門機関にご相談のうえご使用ください」と案内しています（2026年12月9日確認）。産後に足や腰、骨盤まわりの痛みがある場合は、使う前に医療機関に相談してください。",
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
      name: "産後ダイエット",
      item: "https://sole-laboratory.com/articles/postpartum-insole/",
    },
  ],
};

export default function PostpartumInsolePage() {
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
          { label: "産後ダイエット" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#8a6a4f] font-medium mb-2">
            産後ケア×インソール
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            産後にダイエットインソールを使う前に
            <br />
            <span className="text-[#8a6a4f]">始める時期の考え方</span>
            と3商品の公式情報
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            「出産後、体重が戻らない」「下半身が気になる」と感じて、ダイエットインソールを検討している方向けのページです。産後の体の回復には個人差があるため、このページでは効果をうたうことはせず、使い始める前に確認したいことと、3商品の公式サイトに書かれていることをまとめています。
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-[#faf7f3] text-[#8a6a4f] px-3 py-1 rounded-full font-medium border border-[#e8ded6]">
              産後 インソール
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              2026年12月更新
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 mt-8">
        <VerificationNote />
      </div>

      {/* 先に確認したいこと */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            使い始める前に確認したいこと
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "歩く量を増やしてよいかを確認する",
                desc: "産後の回復の進み方は人によって違い、帝王切開かどうかでも変わります。出産した医療機関の健診や主治医・助産師に、散歩や外出を増やしてよいかを確認してから始めてください。",
              },
              {
                title: "インソールは医療機器ではない",
                desc: "ピットソールの公式サイトは「医療機器ではありません。足に痛みや疾患がある場合は、専門機関にご相談のうえご使用ください。」と案内しています（2026年12月9日確認）。痛みや違和感がある場合は使用をやめ、医療機関に相談してください。",
              },
              {
                title: "最初は短い時間から",
                desc: "ピットソールの公式サイトは、最初は1日2〜3時間程度から始め、様子を見ながら装着時間を延ばしていくことをすすめています（2026年12月9日確認）。",
              },
              {
                title: "3商品の公式サイトに産後の記載はない",
                desc: "ピットソール・ランウェイキュアソール・スリムアップインソールの公式サイトには、産後の体型や骨盤についての記載はありません（2026年12月9日確認）。産後向けの効果を示す出典を当サイトでは確認できていないため、このページでは効果があるとは書いていません。",
              },
            ].map((item) => (
              <div key={item.title} className="card">
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3商品の公式情報 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
            3商品の公式サイトに書かれていること
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            産後向けの順位付けはしていません。公式サイトの記載（2026年12月9日確認）と価格を並べています。
          </p>
          <div className="space-y-6">
            {[
              {
                name: "ピットソール（Pitsole）",
                official: "公式サイトでは、靴の中敷きを入れ替えるだけで通勤や散歩の時間が「足元に意識が向く時間に変わっていきます」と紹介しています。対応する靴は「中敷きを取り外せるスニーカー・パンプス・革靴を推奨」、「ヒールの高い靴やサンダルには適していません」と案内しています。",
                size: "XS（21.0〜22.5cm）・S（23.0〜24.5cm）・M（25.0〜26.0cm）・L（26.5〜27.5cm）",
                price: "6,578円（税込）〜",
                source: { label: "BACCHUS ONLINE SHOP（ピットソール公式）", href: "https://bacchus-inc.jp/shop/products/N-PITSOLE-S_ec" },
              },
              {
                name: "ランウェイキュアソール",
                official: "公式サイトでは「足元から身体のバランスを整えることを目的として開発された機能性インソール」で、「歩行時の姿勢や体重バランスを意識した設計」と紹介しています。",
                size: "M（22.5〜23.5cm）・L（24.0〜25.0cm）",
                price: "6,980円（税込）〜",
                source: { label: "株式会社FLORe（ランウェイキュアソール公式）", href: "https://flore-inc.co.jp/brand/runwaycuresole/" },
              },
              {
                name: "スリムアップインソール",
                official: "公式サイトでは、拇趾球・小趾球・踵骨の3つの支点を高めて重心を整える構造などを紹介し、「履いて歩き続けることで下半身痩せを目指せる」インソールとしています。美容整体師・井上剛志氏の監修と記載されています。",
                size: "公式サイトの商品ページでご確認ください",
                price: "6,980円（税込）〜",
                source: { label: "ロッピング公式ショップ 一番星（スリムアップインソール公式）", href: "https://ichiban-boshi.com/shop/products/B_sui_s" },
              },
            ].map((item) => (
              <div key={item.name} className="card">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">{item.official}</p>
                <SupervisorSource className="mt-2" />
                <p className="text-sm text-gray-600 mb-1">サイズ：{item.size}</p>
                <p className="text-sm text-gray-600 mb-2">価格：{item.price}</p>
                <p className="text-xs text-gray-500">
                  出典：
                  <a href={item.source.href} target="_blank" rel="noopener noreferrer" className="underline">
                    {item.source.label}
                  </a>
                  （2026年12月9日確認）
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/ranking/"
              className="inline-block bg-[#8a6a4f] hover:bg-[#6f543c] text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              3商品の比較を見る
            </Link>
          </div>
        </div>
      </section>

      {/* 靴選びと歩くときの注意 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            靴選びと歩くときの注意
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "中敷きを取り外せる靴に入れる",
                desc: "ダイエットインソールは靴の中敷きを外して入れ替えて使います。入れたときに窮屈に感じる場合は、無理に使わず靴を見直してください。産後は足のサイズや幅の感じ方が変わることもあるため、靴を買い替えるときは試し履きをおすすめします。",
              },
              {
                title: "ヒールの高い靴には入れない",
                desc: "ピットソールの公式サイトは「ヒールの高い靴やサンダルには適していません」と案内しています。ヒールのある靴をいつから履くかは、体の回復に合わせて判断し、不安があれば医療機関に相談してください。",
              },
              {
                title: "ベビーカー・抱っこ紐で歩くとき",
                desc: "ベビーカーはハンドルの高さを調整し、無理のない姿勢で押してください。抱っこ紐は赤ちゃんの重さで体が前に傾きやすいため、長く歩く日はベビーカーにするなど、体の負担に合わせて選んでください。赤ちゃんの体調や天候に合わせ、短い時間から始めるのが安心です。",
              },
              {
                title: "無理のない範囲で続ける",
                desc: "産後は睡眠不足や授乳で体力が落ちやすい時期です。授乳中は必要な栄養もあるため、極端な食事制限はせず、気になることは主治医や助産師に相談してください。散歩の時間を確保するには、パートナーや家族に赤ちゃんを見てもらうなど周りの協力も役立ちます。",
              },
            ].map((item) => (
              <div key={item.title} className="card">
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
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
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            まとめ
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              3商品の公式サイトには、産後の体型や骨盤についての記載はありません。当サイトでは産後向けの効果を示す出典を確認できていないため、効果があるとは書いていません。
            </p>
            <p>
              使い始める時期は、出産した医療機関の健診や主治医・助産師に、歩く量を増やしてよいかを確認してから決めてください。使うときは短い時間から始め、痛みや違和感があればやめて医療機関に相談してください。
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
              href="/articles/pelvis-correction/"
              className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900">
                骨盤矯正インソールの考え方と選び方｜効果の出典の有無も確認
              </p>
            </Link>
            <Link
              href="/articles/walking-diet/"
              className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900">
                歩くだけダイエットの効果と正しい歩き方｜インソールの役割も解説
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
