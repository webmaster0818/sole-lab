import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title: "立ち仕事のインソールの選び方｜厚労省の指針と3商品の公式情報",
  description:
    "立ち仕事の足腰の負担を減らす方法を、厚生労働省「職場における腰痛予防対策指針」の立ち作業の項目から整理。靴に入れる前の確認点と、ピットソール・ランウェイキュアソール・スリムアップインソールの公式の記載をまとめました。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/standing-work/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "立ち仕事のインソールの選び方｜厚労省の指針と3商品の公式情報",
  description:
    "立ち仕事の足腰の負担を減らす方法を、厚生労働省「職場における腰痛予防対策指針」の立ち作業の項目から整理。靴に入れる前の確認点と、ピットソール・ランウェイキュアソール・スリムアップインソールの公式の記載をまとめました。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-08",
  dateModified: "2026-12-25",
};

const FAQS = [
  { q: "立ち仕事用のインソールはどのくらいで効果を実感できますか？", a: "期間の目安は示せません。当サイトで紹介している3商品の公式サイトに、立ち仕事の疲れが軽くなるまでの期間は書かれていません（2026年12月25日確認）。痛みやしびれが続く場合は、インソールで様子を見ずに整形外科で相談してください。" },
  { q: "安全靴や作業靴にもインソールは入れられますか？", a: "3商品の公式サイトに、安全靴で使えるという記載は見つかりませんでした（2026年12月25日確認）。ピットソールは「中敷きを取り外せるスニーカー・パンプス・革靴」を推奨しています。安全靴や指定の作業靴は、中敷きを替えてよいかを職場と靴のメーカーに確認してください。" },
  { q: "インソールは毎日洗う必要がありますか？", a: "洗い方は商品で違います。スリムアップインソールは頻繁な水洗いを推奨していません。ランウェイキュアソールは手洗いができます。ピットソールは商品ページで「水洗いは推奨しておりません。固く絞った布で拭き、陰干ししてください。」と案内しています（いずれも2026年12月25日に公式で確認）。" },
  { q: "扁平足でも立ち仕事用インソールは使えますか？", a: "3商品の公式サイトに、扁平足の人の疲れが軽くなるという記載はありません。扁平足で痛みがある場合は、市販のインソールを選ぶ前に整形外科で相談してください。" },
  { q: "インソールの交換時期の目安はどのくらいですか？", a: "商品ごとに違います。ピットソールの公式ショップは3〜6か月を目安としています。ほかの2商品は、公式で交換時期の記載を確認できていません。表面のすり減りやへたりが見えたら交換を検討してください。" },
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function StandingWorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />

      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "立ち仕事インソール" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">
            2026年12月25日更新
          </p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            立ち仕事の<br className="md:hidden" />インソールの選び方
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            レジ・販売・工場・厨房など、長く立つ仕事の方へ。<br className="hidden md:block" />
            厚生労働省の指針にある対策と、インソールを選ぶときの確認点をまとめました。
          </p>
        </div>
      </section>

      {/* AI Overviews 結論ボックス */}
      <div className="max-w-4xl mx-auto px-4 mt-4">
        <div className="bg-[#faf7f3] border-l-4 border-[#8a6a4f] p-4 rounded-r-lg text-sm text-gray-700">
          <p className="font-bold text-gray-900 mb-1">この記事の結論</p>
          <p>厚生労働省の腰痛予防対策指針は、立ち作業の対策として、長時間立ったままを避けること、1時間に1〜2回程度の小休止、床が硬い場合のクッション性のある靴やマットの利用を挙げています。インソールは、靴の中で余裕があるか、職場で中敷きを替えてよいかを確かめてから選んでください。当サイトで紹介している3商品の公式サイトに、立ち仕事の疲れが軽くなるという効果の記載はありません。</p>
        </div>
      </div>

      {/* Table of Contents */}
      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">
            この記事の内容
          </p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li>
              <a
                href="#cause"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                1. 厚生労働省の指針にある立ち作業の対策
              </a>
            </li>
            <li>
              <a
                href="#mechanism"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                2. インソールでできること・できないこと
              </a>
            </li>
            <li>
              <a
                href="#how-to-choose"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                3. 立ち仕事用に選ぶ前の3つの確認点
              </a>
            </li>
            <li>
              <a
                href="#recommend"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                4. 3商品の公式の記載を比べる
              </a>
            </li>
            <li>
              <a
                href="#other-tips"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                5. インソール以外に見直せること
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                6. よくある質問（FAQ）
              </a>
            </li>
            <li>
              <a
                href="#summary"
                className="hover:text-[#8a6a4f] transition-colors"
              >
                7. 立ち仕事のインソール選びの要点
              </a>
            </li>
          </ol>
        </div>
      </section>

      {/* Main Content */}
      <article className="max-w-4xl mx-auto px-4 pb-16">
        <section id="cause" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">厚生労働省の指針にある立ち作業の対策</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">厚生労働省の「職場における腰痛予防対策指針」には、レジ打ちや機械・製品の組み立てのような立ち作業の項目があります。滋賀労働局の資料では、次の対策が挙げられています。</p>
          <ul className="text-sm md:text-base text-gray-700 space-y-2 mb-4 list-disc pl-5"><li>作業機器や作業台は、不自然な姿勢にならないよう、作業する人の体格を考えて配置する</li><li>長時間立ったままの作業を避けるため、ほかの作業を組み合わせる</li><li>1時間に1〜2回程度の小休止・休息を取り、屈伸運動やマッサージなどを行うことが望ましい</li><li>床面が硬い場合は立っているだけでも腰に負担がかかるので、クッション性のある靴やマットを利用する</li></ul>
          <p className="text-xs text-gray-500 mb-6">出典：<a href="https://jsite.mhlw.go.jp/shiga-roudoukyoku/content/contents/001019600.pdf" target="_blank" rel="noopener noreferrer" className="underline">滋賀労働局「立ち作業やオフィスでの腰痛対策を進めましょう」（職場における腰痛予防対策指針の概要・PDF）</a>（2026年12月25日確認）</p>
        </section>

        <section id="mechanism" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソールでできること・できないこと</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">指針が挙げているのは「クッション性のある靴やマット」で、市販のインソールの効果を示したものではありません。インソールは靴の中の当たり方を変える道具として考え、休憩や作業台の高さの見直しと合わせて使ってください。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">当サイトで紹介している3商品の公式サイトを2026年12月25日に確認しましたが、立ち仕事の疲れやむくみが軽くなるという効果の記載はありませんでした。足の痛み、しびれ、強いむくみが続く場合は、医療機関で相談してください。</p>
        </section>

        <section id="how-to-choose" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">立ち仕事用に選ぶ前の3つの確認点</h2>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">1. 職場で中敷きを替えてよいか</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">安全靴や、会社から支給された靴は、中敷きを替えると本来の性能が変わることがあります。職場の担当者と靴のメーカーに確認してください。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">2. 靴の中に余裕があるか</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">元の中敷きを外せる靴かどうかを先に見ます。ピットソールの公式ショップは、元の中敷きを取り外して使うよう案内しています。重ねる場合は、元の中敷きが薄く、靴にゆとりがあるものに限るとしています。</p>
          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">3. 仕事のあとに手入れできるか</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">毎日長く履く靴では、手入れのしやすさも選ぶ基準になります。洗えるかどうかは商品で違うため、下の一覧で確かめてください。</p>
        </section>

        <section id="recommend" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">3商品の公式の記載を比べる</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">いずれもダイエットや姿勢を目的に販売されている商品で、立ち仕事専用ではありません。公式サイトに書かれている内容だけをまとめます（2026年12月25日確認）。</p>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-6"><h3 className="text-base md:text-xl font-bold text-gray-900 mb-3">ピットソール</h3><p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">靴の中敷きと入れ替えて使うインソールです。</p><ul className="text-sm md:text-base text-gray-700 space-y-2 mb-4 list-disc pl-5"><li>サイズ：XS〜Lの4サイズ（21.0〜27.5cm）</li><li>使える靴：中敷きを取り外せるスニーカー・パンプス・革靴を推奨。ヒールの高い靴やサンダルには適さないと案内</li><li>手入れ：商品ページは「水洗いは推奨しておりません」、よくある質問は汚れた場合に中性洗剤で手早く手洗いと案内</li></ul><Link href="/pitsole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ピットソールの詳細レビューを見る &rarr;</Link></div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-6"><h3 className="text-base md:text-xl font-bold text-gray-900 mb-3">ランウェイキュアソール</h3><p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">足に直接履いて、甲のベルトで留めるタイプです。公式サイトは使う場面のひとつに「家事・立ち仕事」を挙げています。</p><ul className="text-sm md:text-base text-gray-700 space-y-2 mb-4 list-disc pl-5"><li>サイズ：M（22.5〜23.5cm）・L（24.0〜25.0cm）</li><li>使い方：屋外では靴を履いて使用。窮屈に感じる場合は靴の中敷きを外すよう案内</li><li>手入れ：手洗いのあと自然乾燥</li></ul><Link href="/runway-cure-sole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ランウェイキュアソールの詳細レビューを見る &rarr;</Link></div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-6"><h3 className="text-base md:text-xl font-bold text-gray-900 mb-3">スリムアップインソール</h3><p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">足指・アーチ・3つの支点を支える構造と説明されているインソールです。</p><ul className="text-sm md:text-base text-gray-700 space-y-2 mb-4 list-disc pl-5"><li>靴に入らないとき：つま先やサイドを少しずつカットして調整</li><li>手入れ：汚れがひどい場合は中性洗剤などで洗って陰干し。頻繁な水洗いは推奨していない</li><li>抗菌防臭機能があると案内</li></ul><Link href="/slim-up-insole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">スリムアップインソールの詳細レビューを見る &rarr;</Link></div>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">3商品の料金・機能・口コミは<Link href="/ranking/" className="text-[#8a6a4f] font-bold hover:underline">おすすめランキングページ</Link>で比べられます。</p>
        </section>

        <section id="other-tips" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソール以外に見直せること</h2>
          <ul className="text-sm md:text-base text-gray-700 space-y-2 mb-4 list-disc pl-5"><li>立ちっぱなしの時間を区切り、座ってできる作業を間に入れられないか職場に相談する</li><li>1時間に1〜2回、屈伸や足首を動かす時間を取る</li><li>床が硬い持ち場では、クッション性のあるマットを敷けるか確認する</li><li>つま先に余裕があり、かかとが浮かない靴に替える</li></ul>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">初めの3つは、厚生労働省の指針の概要にある対策を、働く人の側でできる形に言い換えたものです。</p>
        </section>

        <section id="faq" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">よくある質問（FAQ）</h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <details key={f.q} className="bg-white border border-gray-200 rounded-lg">
                <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900">{f.q}</summary>
                <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section id="summary" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">立ち仕事のインソール選びの要点</h2>
          <ul className="text-sm md:text-base text-gray-700 space-y-2 mb-4 list-disc pl-5"><li>まず、立ちっぱなしの時間・休憩・床のクッションを見直す</li><li>中敷きを替えてよい靴か、靴の中に余裕があるかを確かめる</li><li>3商品の公式サイトに、立ち仕事の疲れが軽くなるという効果の記載はない</li><li>痛みやしびれが続くときは医療機関で相談する</li></ul>
        </section>

        </article>
      {/* 関連記事 */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/desk-work/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">デスクワークの疲れにインソールは効果ある？</p>
            </Link>
            <Link href="/articles/walking-insole/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ウォーキング用インソールの選び方ガイド</p>
            </Link>
            <Link href="/articles/back-pain/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">インソールと腰痛の関係｜公式情報で確かめられること</p>
            </Link>
            <Link href="/articles/swelling-insole/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">足のむくみとインソール｜原因・対策と公式情報</p>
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
