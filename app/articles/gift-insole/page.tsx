import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title: "インソールのプレゼントおすすめ｜クリスマス・誕生日に贈る前のサイズ・返品・ラッピング確認",
  description:
    "インソールをクリスマス・誕生日・父の日に贈るときの選び方。ピットソール・ランウェイキュアソール・スリムアップインソールの公式ショップの返品・交換条件とラッピング対応を2026年12月29日に確認して一覧にしました。",
  alternates: { canonical: "https://sole-laboratory.com/articles/gift-insole/" },
  openGraph: { images: ["/og-default.png"],
    title: "インソールのプレゼントおすすめ｜クリスマス・誕生日に贈る前のサイズ・返品・ラッピング確認",
    description: "インソールをクリスマス・誕生日・父の日に贈るときの選び方と、公式ショップの返品・交換条件・ラッピング対応（2026年12月29日確認）。",
    url: "https://sole-laboratory.com/articles/gift-insole/",
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "インソールのプレゼントおすすめ｜クリスマス・誕生日に贈る前のサイズ・返品・ラッピング確認",
  description: "インソールをクリスマス・誕生日・父の日に贈るときの選び方と、公式ショップの返品・交換条件・ラッピング対応（2026年12月29日確認）。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-05-17",
  dateModified: "2026-12-29",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "インソールをプレゼントする場合、サイズはどう選べば良いですか？", acceptedAnswer: { "@type": "Answer", text: "先に相手の靴のサイズを確認してください。ピットソールは21.0〜27.5cmの4サイズで、公式サイトは、境目のサイズのときは大きいほうを選び、つま先側のカットラインで長さを調整する方法を案内しています。スリムアップインソールもカットして調整できます。ランウェイキュアソールは足に直接履くタイプで、普段の靴下のサイズを目安にM（22.5〜23.5cm）・L（24.0〜25.0cm）から選びます（いずれも2026年12月29日確認）。" } },
    { "@type": "Question", name: "インソールのプレゼントは失礼にあたりませんか？", acceptedAnswer: { "@type": "Answer", text: "健康や快適さへの気遣いとして贈れば、失礼にはあたりません。「普段の靴に入れて使ってみてください」のように、使い方と贈る理由を短く添えると意図が伝わります。ただし、体型に関する指摘と受け取られないよう、ダイエット効果を前面に出すのは避けてください。" } },
    { "@type": "Question", name: "予算はどのくらいが適切ですか？", acceptedAnswer: { "@type": "Answer", text: "公式通販の1足の価格（税込・2026年12月29日確認）は、ピットソール6,578円、スリムアップインソール6,980円（送料は一律880円、10,000円以上で無料）、ランウェイキュアソール9,878円です。ランウェイキュアソールは、楽天市場の公式店では1足6,980円からです（2026年12月20日確認）。価格は変わることがあるため、購入前に各ショップでご確認ください。" } },
    { "@type": "Question", name: "どんな方にインソールのプレゼントが喜ばれますか？", acceptedAnswer: { "@type": "Answer", text: "贈った相手の満足度を調べたデータは、当サイトでは確認できていません。向いているのは、靴のサイズが分かっていて、中敷きを入れ替えられる靴を普段履いている方です。足や腰に痛みがある方には、贈る前に使ってよいかを確認してください。痛みが続くときは医療機関への相談が先です。" } },
    { "@type": "Question", name: "サイズが合わなかった場合、交換できますか？", acceptedAnswer: { "@type": "Answer", text: "公式ショップの条件は商品で異なります（2026年12月29日確認）。ピットソール（BACCHUS ONLINE SHOP）は、注文を間違えた・気に入らないなどお客様都合のキャンセル・返品・交換を受け付けていません。ランウェイキュアソール（FLOReSHOP）も、お客様都合の返品・返金・キャンセルは「いかなる場合も」受け付けないと特定商取引法に基づく表記に記載しています。ただしサイズ交換だけは、3足セット以上・未開封・商品到着後3日以内の電話連絡をすべて満たす場合に対象となります（返送料は購入者負担）。スリムアップインソール（一番星）は、未使用・未開封に限り商品到着後8日以内であれば返品・交換を受け付けています。どの商品も、贈る前に相手の靴のサイズを確認してから選ぶのが確実です。" } },
    { "@type": "Question", name: "ラッピングや熨斗は対応していますか？", acceptedAnswer: { "@type": "Answer", text: "スリムアップインソールの公式ショップ（一番星）は、よくある質問で「現在、ラッピングサービスは承っておりません」と案内しています。ピットソール（BACCHUS ONLINE SHOP）とランウェイキュアソール（FLOReSHOP）は、よくある質問・特定商取引法に基づく表記にラッピングの記載を確認できませんでした（2026年12月29日確認）。ラッピングが必要な場合は、ギフトバッグを別に用意し、メッセージカードを添えて渡す方法があります。" } },
  ],
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://sole-laboratory.com" },
    { "@type": "ListItem", position: 2, name: "知識・コラム", item: "https://sole-laboratory.com/articles/" },
    { "@type": "ListItem", position: 3, name: "インソールのプレゼントおすすめ", item: "https://sole-laboratory.com/articles/gift-insole/" },
  ],
};

export default function GiftInsolePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "インソールのプレゼントおすすめ" }]} />

      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">ギフトガイド</p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            インソールのプレゼント
            <br className="md:hidden" />
            <span className="text-[#8a6a4f]">おすすめ</span>ガイド
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            クリスマス・誕生日・父の日・母の日・敬老の日に、インソールを贈るときの確認ガイドです。
            <br className="hidden md:block" />
            サイズの選び方と、公式ショップの購入・返品の条件を先に確認できます。
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事の内容</p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li><a href="#why" className="hover:text-[#8a6a4f] transition-colors">1. インソールがプレゼントに向いている点</a></li>
            <li><a href="#scene" className="hover:text-[#8a6a4f] transition-colors">2. シーン別おすすめプレゼント</a></li>
            <li><a href="#recommend" className="hover:text-[#8a6a4f] transition-colors">3. プレゼントにおすすめのインソール3選</a></li>
            <li><a href="#before-gift" className="hover:text-[#8a6a4f] transition-colors">4. 贈る前に確認したい公式ショップの返品・交換とラッピング</a></li>
            <li><a href="#choose" className="hover:text-[#8a6a4f] transition-colors">5. プレゼント用インソールの選び方</a></li>
            <li><a href="#wrap" className="hover:text-[#8a6a4f] transition-colors">6. 贈り方のコツとメッセージ例</a></li>
            <li><a href="#faq" className="hover:text-[#8a6a4f] transition-colors">7. よくある質問（FAQ）</a></li>
            <li><a href="#summary" className="hover:text-[#8a6a4f] transition-colors">8. まとめ</a></li>
          </ol>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <section id="why" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">インソールがプレゼントに向いている点</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">インソールを贈り物に選ぶときの、使いやすさと価格の面を整理します。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">毎日使える実用的なギフト</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">インソールは靴に入れるだけで毎日使える実用的なアイテムです。ピットソールの公式サイトは、最初は1日2〜3時間から慣らす使い方を案内しています。すぐに一日中使うものではないことも、渡すときに伝えてください。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">健康への気遣いが伝わる</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">「元気に歩いてほしい」という気持ちを、毎日使うもので伝えられます。インソールは痛みや病気を治すものではないため、体の不調がある相手には、贈る前に使ってよいかを確認してください。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">自分では買わないけれど嬉しいもの</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">靴に最初から入っている中敷きをそのまま使っている方なら、入れ替えて試すきっかけになります。欲しいかどうかは人によって分かれるので、事前に好みを聞けると安心です。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">1足6,000円台から選べる</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">公式通販の1足の価格は、ピットソール6,578円、スリムアップインソール6,980円、ランウェイキュアソール9,878円です（税込・2026年12月29日確認）。ランウェイキュアソールは、楽天市場の公式店では1足6,980円からです（2026年12月20日確認）。</p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-amber-700">ポイント：</span>
              インソールは「毎日使える」「健康への気遣いが伝わる」「自分では買わない」という点で、プレゼントに向いています。
            </p>
          </div>
        </section>

        <section id="scene" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">シーン別おすすめプレゼント</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">贈るシーンに合わせたインソールの選び方を紹介します。</p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">父の日（6月第3日曜日）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">男性の足のサイズに合うのは、21.0〜27.5cmのピットソールと、23.0〜26.5cmのスリムアップインソールです。ランウェイキュアソールは25.0cmまでなので、サイズが合わないことがあります。安全靴を履く仕事の場合は、市販の中敷きへの入れ替えを避けてください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">母の日（5月第2日曜日）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">靴に入れて使うならピットソールかスリムアップインソール、家の中でも使うなら、足に直接履くランウェイキュアソールが候補です。姿勢や脚の見た目が変わると約束できるものではないので、履き心地の好みで選んでください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">敬老の日（9月第3月曜日）</h3>
              <p className="text-sm text-gray-700 leading-relaxed">紹介している3商品の商品ページに、転倒予防の効果の記載は確認できませんでした（2026年12月29日確認）。中敷きを替えると靴の中の高さやきつさが変わるため、ご高齢の方には、本人が靴を履いて歩いて確かめられる形で贈るか、別の贈り物を検討してください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">誕生日・クリスマス</h3>
              <p className="text-sm text-gray-700 leading-relaxed">相手の趣味や生活スタイルに合わせて選ぶことをおすすめします。確認したいのは、普段いちばん長く履く靴と、その靴の中敷きを外せるかどうかです。スポーツ用の靴に使う場合は、その競技向けの商品も含めて比べてください。</p>
            </div>
          </div>
        </section>

        <section id="recommend" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">プレゼントにおすすめのインソール3選</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">当サイトで紹介している3商品を、贈り物として見たときのサイズと条件で整理しました。</p>

          <div className="bg-white border-2 border-[#8a6a4f] rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">おすすめ 1</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ピットソール（Pitsole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">XS〜Lの4サイズ（21.0〜27.5cm・公式サイト2026年12月29日確認）で、3商品のうちサイズの幅がいちばん広い商品です。つま先側のカットラインで長さを調整できます。公式ショップは「個人使用以外の購入をお断りしており、転売または譲渡を目的とした注文は一切お受けできません」と案内しています。プレゼントのための購入がこれに当たるかは書かれていないため、贈る目的で買う場合は、注文前に公式ショップへ確認してください。</p>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>21.0〜27.5cmの4サイズで、男女どちらのサイズもある</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>つま先側のカットラインで長さを調整できる</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>公式通販の価格は1足6,578円（税込）</span></li>
            </ul>
            <Link href="/pitsole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ピットソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">おすすめ 2</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ランウェイキュアソール（RUNWAY CURE SOLE）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">靴に入れる中敷きではなく、足に直接履いて使う3点アーチサポートです。サイズはM（22.5〜23.5cm）・L（24.0〜25.0cm）の2つで、公式通販は普段の靴下のサイズを目安に選ぶよう案内しています。屋外では上から靴を履きます。</p>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>家の中でも、靴の中でも使える</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>M・Lの2サイズ（22.5〜25.0cm）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>手洗いで手入れできる</span></li>
            </ul>
            <Link href="/runway-cure-sole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ランウェイキュアソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">おすすめ 3</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">スリムアップインソール（Slim Up Insole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">公式通販の商品説明に、美容整体師の監修と書かれているインソールです。サイズはS（23.0〜24.5cm）・M（25.0〜26.5cm）の2サイズのため、贈る相手の足の実寸に合うかを確認して選ぶことをおすすめします。</p>
            <SupervisorSource className="mt-2" />
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>未使用・未開封なら、到着後8日以内の返品・交換に対応</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>S/Mの2サイズ・抗菌防臭仕様</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>つま先やサイドをカットして調整できる</span></li>
            </ul>
            <Link href="/slim-up-insole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">スリムアップインソールの詳細レビューを見る &rarr;</Link>
          </div>
        </section>

        <section id="before-gift" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">贈る前に確認したい公式ショップの返品・交換とラッピング</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">インソールは靴のサイズに合わせて選ぶものなので、プレゼントでは「サイズが合わなかったときに交換できるか」が大切です。3商品の公式ショップの案内を2026年12月29日に確認しました。</p>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-[640px] w-full text-sm border border-gray-200">
              <thead className="bg-[#faf7f3]">
                <tr>
                  <th className="p-3 text-left border-b border-gray-200">商品（公式ショップ）</th>
                  <th className="p-3 text-left border-b border-gray-200">お客様都合の返品・交換</th>
                  <th className="p-3 text-left border-b border-gray-200">不良品の連絡期限</th>
                  <th className="p-3 text-left border-b border-gray-200">ラッピング</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border-b border-gray-200 font-bold">ピットソール<br /><span className="font-normal text-xs text-gray-500">BACCHUS ONLINE SHOP</span></td>
                  <td className="p-3 border-b border-gray-200">受け付けていない（注文を間違えた・気に入らない等）</td>
                  <td className="p-3 border-b border-gray-200">商品受け取り後7日以内</td>
                  <td className="p-3 border-b border-gray-200">記載を確認できず</td>
                </tr>
                <tr>
                  <td className="p-3 border-b border-gray-200 font-bold">ランウェイキュアソール<br /><span className="font-normal text-xs text-gray-500">FLOReSHOP</span></td>
                  <td className="p-3 border-b border-gray-200">受け付けていない（「いかなる場合も」と記載）。サイズ交換のみ、3足セット以上・未開封・到着後3日以内の電話連絡で対象</td>
                  <td className="p-3 border-b border-gray-200">商品到着後3日以内</td>
                  <td className="p-3 border-b border-gray-200">記載を確認できず</td>
                </tr>
                <tr>
                  <td className="p-3 font-bold">スリムアップインソール<br /><span className="font-normal text-xs text-gray-500">一番星（ロッピング公式ショップ）</span></td>
                  <td className="p-3">未使用・未開封に限り、商品到着後8日以内なら可</td>
                  <td className="p-3">商品到着後2日以内（初期不良）</td>
                  <td className="p-3">対応していない（「現在、ラッピングサービスは承っておりません」）</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed mb-4">出典：<a href="https://bacchus-inc.jp/shop/faq" className="underline" target="_blank" rel="noopener noreferrer">BACCHUS ONLINE SHOP よくある質問</a>／<a href="https://runway-official.jp/shop/law_info" className="underline" target="_blank" rel="noopener noreferrer">FLOReSHOP 特定商取引法に基づく表記</a>／<a href="https://ichiban-boshi.com/shop/faq" className="underline" target="_blank" rel="noopener noreferrer">一番星 よくある質問</a>（2026年12月29日確認）。楽天市場など公式ショップ以外で買う場合は、その店舗の条件が適用されます。</p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-amber-700">ポイント：</span>
              ピットソールはサイズ違いでも交換できず、ランウェイキュアソールも3足セット以上などの条件を満たす場合に限られます。クリスマスなどで相手に内緒で贈る場合は、普段履いている靴のサイズをさりげなく確認してから選んでください。
            </p>
          </div>
        </section>

        <section id="choose" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">プレゼント用インソールの選び方</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">プレゼントとしてインソールを選ぶ際のチェックポイントを紹介します。</p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">サイズ調整が可能な製品を選ぶ</h3>
              <p className="text-sm text-gray-700 leading-relaxed">プレゼントで最も気をつけたいのがサイズ問題です。カットして調整できるインソールは、大きいほうを選んで短くすることはできますが、小さいものを大きくすることはできません。相手の靴のサイズを事前にリサーチし、該当するサイズレンジの製品を選ぶことをおすすめします。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">使い方がわかりやすい製品を選ぶ</h3>
              <p className="text-sm text-gray-700 leading-relaxed">インソールに馴染みのない方でもすぐに使い始められるよう、使い方の説明が丁寧な製品を選ぶことをおすすめします。カットラインの印刷がある、使い方ガイドが同梱されている、などの製品が安心です。必要に応じて<Link href="/articles/size-adjustment/" className="text-[#8a6a4f] hover:underline">サイズ調整方法の記事</Link>のURLを添えるのもおすすめです。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">相手のライフスタイルに合わせる</h3>
              <p className="text-sm text-gray-700 leading-relaxed">普段履いている靴の種類、中敷きを外せるか、家の中で使いたいかを先に確認します。中敷きを外せない靴では、入れると中がきつくなることがあります。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">複数足で贈るときは価格を比べる</h3>
              <p className="text-sm text-gray-700 leading-relaxed">公式通販のランウェイキュアソールは、2足セット19,756円・3足セット29,634円で、1足あたりの価格は単品と同じです（2026年12月29日確認）。サイズが合うか分からないうちは、1足だけ贈るほうが無駄になりにくくなります。</p>
            </div>
          </div>
        </section>

        <section id="wrap" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">贈り方のコツとメッセージ例</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">インソールをプレゼントする際の贈り方のコツと、添えるメッセージの例を紹介します。</p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">メッセージカードを添える</h3>
              <p className="text-sm text-gray-700 leading-relaxed">インソールだけを渡すと「何これ？」となりかねません。必ずメッセージカードを添え、贈る理由と使い方を簡単に伝えてください。例えば「いつも歩き回って頑張っているお父さんへ。普段の靴に入れて使うインソールです。最初は短い時間から試してみてね」のように書くと、贈り物の意図が伝わります。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">効果ではなく使い方を伝える</h3>
              <p className="text-sm text-gray-700 leading-relaxed">インソールのダイエット効果を強調すると、「太っていると思っているのか」と受け取られる可能性があります。「普段の靴に入れて使えるもの」と、使い方を中心に伝えてください。「疲れが取れる」「姿勢が良くなる」のような効果の約束は避けます。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">一緒に使うことを提案する</h3>
              <p className="text-sm text-gray-700 leading-relaxed">「自分も使っていて良かったから」「一緒にウォーキングしよう」など、相手と一緒に使うことを提案すると、プレゼントの受け取りハードルが下がります。自分用にも購入し、一緒に散歩やウォーキングを楽しむきっかけにするのも素敵です。</p>
            </div>
          </div>
        </section>

        <section id="faq" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">よくある質問（FAQ）</h2>
          <div className="space-y-4">
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">インソールをプレゼントする場合、サイズはどう選べば良いですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">先に相手の靴のサイズを確認してください。ピットソールは21.0〜27.5cmの4サイズで、公式サイトは、境目のサイズのときは大きいほうを選び、つま先側のカットラインで長さを調整する方法を案内しています。スリムアップインソールもカットして調整できます。ランウェイキュアソールは足に直接履くタイプで、普段の靴下のサイズを目安にM（22.5〜23.5cm）・L（24.0〜25.0cm）から選びます（いずれも2026年12月29日確認）。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">インソールのプレゼントは失礼にあたりませんか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">健康や快適さへの気遣いとして贈れば、失礼にはあたりません。「普段の靴に入れて使ってみてください」のように、使い方と贈る理由を短く添えると意図が伝わります。ただし、体型に関する指摘と受け取られないよう、ダイエット効果を前面に出すのは避けてください。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">予算はどのくらいが適切ですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">公式通販の1足の価格（税込・2026年12月29日確認）は、ピットソール6,578円、スリムアップインソール6,980円（送料は一律880円、10,000円以上で無料）、ランウェイキュアソール9,878円です。ランウェイキュアソールは、楽天市場の公式店では1足6,980円からです（2026年12月20日確認）。価格は変わることがあるため、購入前に各ショップでご確認ください。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">どんな方にインソールのプレゼントが喜ばれますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">贈った相手の満足度を調べたデータは、当サイトでは確認できていません。向いているのは、靴のサイズが分かっていて、中敷きを入れ替えられる靴を普段履いている方です。足や腰に痛みがある方には、贈る前に使ってよいかを確認してください。痛みが続くときは医療機関への相談が先です。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">サイズが合わなかった場合、交換できますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">公式ショップの条件は商品で異なります（2026年12月29日確認）。ピットソール（BACCHUS ONLINE SHOP）は、注文を間違えた・気に入らないなどお客様都合のキャンセル・返品・交換を受け付けていません。ランウェイキュアソール（FLOReSHOP）も、お客様都合の返品・返金・キャンセルは「いかなる場合も」受け付けないと特定商取引法に基づく表記に記載しています。ただしサイズ交換だけは、3足セット以上・未開封・商品到着後3日以内の電話連絡をすべて満たす場合に対象となります（返送料は購入者負担）。スリムアップインソール（一番星）は、未使用・未開封に限り商品到着後8日以内であれば返品・交換を受け付けています。どの商品も、贈る前に相手の靴のサイズを確認してから選ぶのが確実です。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">ラッピングや熨斗は対応していますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">スリムアップインソールの公式ショップ（一番星）は、よくある質問で「現在、ラッピングサービスは承っておりません」と案内しています。ピットソール（BACCHUS ONLINE SHOP）とランウェイキュアソール（FLOReSHOP）は、よくある質問・特定商取引法に基づく表記にラッピングの記載を確認できませんでした（2026年12月29日確認）。ラッピングが必要な場合は、ギフトバッグを別に用意し、メッセージカードを添えて渡す方法があります。</div>
            </details>
          </div>
        </section>

        <section id="summary" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">まとめ</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">インソールは毎日使えて、健康への気遣いが伝わる贈り物です。相手のライフスタイルに合わせて選び、ポジティブなメッセージを添えて贈ってください。</p>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 mb-6">
            <p className="text-sm font-bold text-gray-900 mb-3">プレゼントにおすすめ3商品</p>
            <ul className="text-sm text-gray-700 space-y-2">
              <li><Link href="/pitsole/" className="text-[#8a6a4f] font-bold hover:underline">ピットソール</Link>：21.0〜27.5cmの4サイズ。譲渡目的の注文を断る案内があるため、贈る目的なら注文前に確認。</li>
              <li><Link href="/runway-cure-sole/" className="text-[#8a6a4f] font-bold hover:underline">ランウェイキュアソール</Link>：足に直接履くタイプ。22.5〜25.0cmの2サイズ。</li>
              <li><Link href="/slim-up-insole/" className="text-[#8a6a4f] font-bold hover:underline">スリムアップインソール</Link>：23.0〜26.5cmの2サイズ。未使用・未開封なら到着後8日以内の返品・交換に対応。</li>
            </ul>
          </div>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">大切な人の健康を願う気持ちを形にできるインソールのプレゼント。クリスマスや誕生日、父の日・母の日・敬老の日の贈り物として検討してみてください。ピットソールとランウェイキュアソールは公式ショップでお客様都合の返品・交換ができないため、贈る前に相手の靴のサイズを確認してください。</p>

          <div className="text-center">
            <Link href="/ranking/" className="inline-block bg-[#8a6a4f] text-white font-bold text-sm md:text-base px-8 py-3 rounded-full hover:bg-[#8a6a4f] transition-colors shadow-md">3商品の詳細比較ランキングを見る</Link>
          </div>
        </section>
      </article>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/how-to-choose/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">ダイエットインソールの選び方5つのポイント</p></Link>
            <Link href="/articles/standing-work/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">立ち仕事のインソールの選び方｜厚労省の指針と3商品の公式情報</p></Link>
            <Link href="/articles/size-adjustment/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">インソールのサイズ調整方法</p></Link>
            <Link href="/ranking/" className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50"><p className="text-sm font-semibold text-[#8a6a4f]">おすすめダイエットインソール3選を見る</p></Link>
          </div>
        </div>
      </section>
    </>
  );
}
