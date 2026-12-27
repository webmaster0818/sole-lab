import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title: "登山用インソールおすすめ5選｜トレッキングの疲労軽減",
  description:
    "登山用インソールのおすすめ5選を紹介。トレッキングや山歩きでの足の疲れ・膝の負担を軽減するインソールの選び方を解説。ピットソール・ランウェイキュアソール・スリムアップインソールの比較も。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/hiking-insole/",
  },
  openGraph: { images: ["/og-default.png"],
    title: "登山用インソールおすすめ5選｜トレッキングの疲労軽減",
    description: "登山用インソールのおすすめ5選を紹介。トレッキングや山歩きでの足の疲れ・膝の負担を軽減するインソールの選び方を解説。",
    url: "https://sole-laboratory.com/articles/hiking-insole/",
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "登山用インソールおすすめ5選｜トレッキングの疲労軽減",
  description: "登山用インソールのおすすめ5選を紹介。トレッキングや山歩きでの疲労軽減に最適なインソールの選び方を解説。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-05-17",
  dateModified: "2026-12-27",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "登山靴に最初から入っているインソールを交換した方が良いですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "登山靴の純正インソールは薄くフラットなものが多いため、アーチサポートや衝撃吸収に優れた高機能インソールに交換することをおすすめします。特に長時間の山歩きでは、足の疲れの軽減効果を大きく実感できるでしょう。",
      },
    },
    {
      "@type": "Question",
      name: "登山用インソールはどのくらいで交換すべきですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "使用頻度によりますが、月1〜2回の登山であれば1年程度、週1回以上の場合は6ヶ月程度が交換の目安です。クッション性の低下やアーチサポートのヘタリを感じたら交換時期です。長距離縦走の前には新しいインソールに交換しておくと安心です。",
      },
    },
    {
      "@type": "Question",
      name: "登山中にインソールが蒸れて不快にならないですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "通気性に優れた素材を使用したインソールを選べば、蒸れを大幅に軽減できます。メッシュ素材や吸湿速乾機能を備えた製品がおすすめです。また、休憩時にインソールを取り出して乾かすことで、蒸れ対策になります。",
      },
    },
    {
      "@type": "Question",
      name: "膝が痛くなりやすいのですが、インソールで変わりますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "インソールで膝の痛みが改善するかは、当サイトで紹介している3商品の公式には案内がありません。痛みが続く場合は整形外科で相談し、下山時はトレッキングポールの使用や歩幅を小さくするなど、着地の衝撃を減らす歩き方も合わせて検討してください。",
      },
    },
    {
      "@type": "Question",
      name: "ローカットのトレッキングシューズにもインソールは必要ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ローカットのトレッキングシューズこそインソールの導入をおすすめします。ハイカットの登山靴と比べて足首のサポートが少ないため、インソールで足裏の安定性を高めることが重要です。アーチサポート付きインソールで足元を安定させることで、ローカットでも安心して歩けるようになります。",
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
    { "@type": "ListItem", position: 3, name: "登山用インソールおすすめ", item: "https://sole-laboratory.com/articles/hiking-insole/" },
  ],
};

export default function HikingInsolePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "登山用インソールおすすめ" }]} />

      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">2026年最新版</p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            登山用インソール
            <br className="md:hidden" />
            おすすめ<span className="text-[#8a6a4f]">5選</span>
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            トレッキング・山歩きでの足の疲れと膝への負担を軽減するインソールを厳選。
            <br className="hidden md:block" />
            長時間の山行を快適にする選び方ガイドです。
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事の内容</p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li><a href="#why" className="hover:text-[#8a6a4f] transition-colors">1. 登山にインソールが必要な理由</a></li>
            <li><a href="#how-to-choose" className="hover:text-[#8a6a4f] transition-colors">2. 登山用インソールの選び方</a></li>
            <li><a href="#recommend" className="hover:text-[#8a6a4f] transition-colors">3. 登山用インソールおすすめ5選</a></li>
            <li><a href="#usage" className="hover:text-[#8a6a4f] transition-colors">4. 登山用インソールの使い方とケア</a></li>
            <li><a href="#tips" className="hover:text-[#8a6a4f] transition-colors">5. 登山での足の疲れを軽減する方法</a></li>
            <li><a href="#faq" className="hover:text-[#8a6a4f] transition-colors">6. よくある質問（FAQ）</a></li>
            <li><a href="#summary" className="hover:text-[#8a6a4f] transition-colors">7. まとめ</a></li>
          </ol>
        </div>
      </section>

      <article className="max-w-4xl mx-auto px-4 pb-16">
        <section id="why" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">登山にインソールが必要な理由</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">登山は通常の歩行とは比較にならないほど足に負担がかかるアクティビティです。重い荷物を背負い、不整地を長時間歩き、急な登り下りを繰り返すため、足裏・膝・腰に大きなストレスが蓄積します。インソールの導入は、これらの負担を軽減する最も手軽で効果的な方法です。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">重荷による足裏への過度な圧力</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">日帰り登山でも5〜10kgの荷物を背負うことが多く、テント泊縦走では15〜20kg以上になることもあります。自分の体重に加えてこれだけの荷重がかかるため、足裏への圧力は通常歩行の何倍にもなります。アーチサポート付きインソールで荷重を分散することが、足裏の痛みや疲労の予防に不可欠です。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">下山時の衝撃負荷</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">下山時は体重と荷物の重さが重力で加速され、着地のたびに大きな衝撃が足・膝・腰にかかります。特に急な下りが続くルートでは、膝の痛みや足裏の痛みに悩まされるハイカーが多くいます。衝撃吸収性能の高いインソールは、下山時の足と膝を守る強い味方です。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">不整地でのバランス維持</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">登山道は岩場、木の根、ガレ場など、平坦でない路面が大半です。不安定な路面では足首の捻挫リスクが高まりますが、インソールで足裏を安定させることで、不整地でも安定した歩行が可能になります。アーチサポートにより足裏全体で地面を捉える力が向上し、バランスを崩しにくくなります。</p>

          <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">長時間歩行による足裏アーチの崩れ</h3>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">登山では6〜10時間以上歩くことも珍しくありません。長時間の歩行で筋肉が疲労すると、足裏のアーチが徐々に低下し、足底筋膜炎やシンスプリントのリスクが高まります。インソールのアーチサポートが、疲労時にもアーチを適切な高さに保ち、トラブルを予防します。</p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-amber-700">ポイント：</span>
              登山用インソールは「荷重分散」「衝撃吸収」「バランス維持」「アーチ保護」の4つの機能で、過酷な環境から足を守ります。安全に楽しい登山を続けるために、インソールの導入を強くおすすめします。
            </p>
          </div>
        </section>

        <section id="how-to-choose" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">登山用インソールの選び方</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">登山に最適なインソールを選ぶ際の重要なポイントを解説します。</p>

          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
              <h3 className="text-base md:text-lg font-bold text-gray-900">剛性のあるアーチサポート</h3>
            </div>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">登山用インソールには、ある程度の剛性（硬さ）があるアーチサポートが求められます。柔らかすぎると重荷でアーチが潰れてしまい、サポート効果が失われます。特許技術に基づく3点サポート構造や、硬質プラスチックのアーチシェルを持つインソールは、重荷を背負った状態でもアーチを確実にサポートします。</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
              <h3 className="text-base md:text-lg font-bold text-gray-900">衝撃吸収性能</h3>
            </div>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">下山時の膝への負担を軽減するために、衝撃吸収性能は重要です。かかと部分に高密度のクッション素材が配置されたインソールを選ぶことをおすすめします。EVAやポリウレタンなどの衝撃吸収素材が、着地時の衝撃を吸収・分散し、膝や腰への負担を軽減します。</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
              <h3 className="text-base md:text-lg font-bold text-gray-900">吸湿速乾・防臭機能</h3>
            </div>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">登山中は大量の汗をかくため、吸湿速乾機能は快適さの鍵です。蒸れた状態が続くとマメができやすくなるため、通気性と速乾性に優れた素材のインソールを選ぶことをおすすめします。抗菌・防臭機能があれば、テント泊縦走でも衛生的に使用できます。</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">4</span>
              <h3 className="text-base md:text-lg font-bold text-gray-900">耐久性</h3>
            </div>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">登山用インソールは通常の歩行用よりも過酷な条件で使用されるため、高い耐久性が求められます。安価なインソールは数回の登山でヘタってしまうことがあるため、多少コストが高くても耐久性に優れた製品を選ぶことが、結果的にコストパフォーマンスの向上につながります。</p>
          </div>
        </section>

        <section id="recommend" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">登山用インソールおすすめ5選</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">登山に求められる剛性・衝撃吸収・耐久性を兼ね備えたインソールを5つ厳選しました。</p>

          <div className="bg-white border-2 border-[#8a6a4f] rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">おすすめ 1</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ピットソール（Pitsole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">販売元が「世界特許取得」と案内している3点サポート構造のインソールです。サイズは公式の4サイズ（XS〜L・21.0〜27.5cm）。累計200万足（2025年4月時点）の販売実績があります。公式に登山用途の案内はないため、登山靴に入れる場合は厚みとサイズが合うかを手持ちの靴で確かめてください。</p>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>世界特許取得（販売元の案内）の3点サポート構造</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>公式の4サイズ（XS〜L・21.0〜27.5cm）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>登山用途の案内は公式になし</span></li>
            </ul>
            <Link href="/pitsole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ピットソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">おすすめ 2</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">スリムアップインソール（Slim Up Insole）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">販売元が「美容整体師『井上剛志監修』」と案内しているインソールです。公式に登山用途や疲れにくさの案内はありません。サイズは公式の案内で確認してください。</p>
            <SupervisorSource className="mt-2" />
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>美容整体師の監修（販売元の案内）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>登山用途の案内は公式になし</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>サイズは公式で確認</span></li>
            </ul>
            <Link href="/slim-up-insole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">スリムアップインソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">おすすめ 3</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">ランウェイキュアソール（RUNWAY CURE SOLE）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">公式が「足元から身体バランスを整える機能性インソール」と案内している3点アーチサポート設計のインソールです。サイズはM（22.5〜23.5cm）・L（24.0〜25.0cm）の2つ。公式に登山用途や腰痛についての案内はありません。</p>
            <ul className="text-sm text-gray-700 space-y-1 mb-4">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>3点アーチサポート設計（公式の案内）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>サイズはM・Lの2つ</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>登山用途の案内は公式になし</span></li>
            </ul>
            <Link href="/runway-cure-sole/" className="inline-block text-sm font-bold text-[#8a6a4f] hover:underline">ランウェイキュアソールの詳細レビューを見る &rarr;</Link>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">おすすめ 4</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">SIDAS（シダス） アウトドア3D</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">アウトドア用のモデルです。公式は、クッション性と適度なグリップ力、ボリュームのある厚みを特徴に挙げています。かかとにはソフトEVAパッドを使っています。公式通販の価格は6,600円（税込）です。</p>
            <ul className="text-sm text-gray-700 space-y-1 mb-3">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>サイズはXS（22.0cm）〜XL（29.5cm）の5種類</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>つま先の厚みは4.0mm</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>前足部に通気口があり、表面はマイクロファイバー</span></li>
            </ul>
            <p className="text-xs text-gray-500 leading-relaxed">出典：<a href="https://www.sidas.co.jp/view/item/000000000012" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">シダスジャパン公式オンラインショップ</a>（2026年12月26日確認）。シリーズの違いは<Link href="/articles/sidas-comparison/" className="text-[#8a6a4f] underline">シダスのインソールの選び方</Link>にまとめています。</p>
          </div>

          <div className="bg-white border-2 border-gray-200 rounded-xl p-5 md:p-6 mb-6 shadow-sm relative">
            <span className="absolute -top-3 left-4 bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full">おすすめ 5</span>
            <h3 className="text-base md:text-xl font-bold text-gray-900 mt-2 mb-3">Superfeet（スーパーフィート） All-Purpose Support High Arch（グリーン）</h3>
            <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">公式が「シンボリックなモデル」と紹介している定番品です。深いヒールカップ（かかとを包む部分）が特徴で、ALL PURPOSEシリーズの中で最もサポート力と衝撃吸収機能に優れると説明しています。公式オンラインストアの価格は7,370円です。</p>
            <ul className="text-sm text-gray-700 space-y-1 mb-3">
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>サイズはA（19.5〜21.0cm）〜F（27.0〜30.0cm）の6種類</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>土踏まずが高めの形（ハイアーチ）</span></li>
              <li className="flex items-start gap-2"><span className="text-[#8a6a4f] font-bold mt-0.5">+</span><span>登山・ハイキング向けには、かかとにクッションを入れた「Hike Cushion」（7,700円）もある</span></li>
            </ul>
            <p className="text-xs text-gray-500 leading-relaxed">出典：<a href="https://superfeet-jp.com/products/14" target="_blank" rel="noopener noreferrer" className="text-[#8a6a4f] underline">SUPERFEET公式オンラインストア</a>（2026年12月27日確認）。ブランドの特徴は<Link href="/articles/superfeet-comparison/" className="text-[#8a6a4f] underline">スーパーフィートのインソールはどんな人向け？</Link>にまとめています。</p>
          </div>

          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-lg p-4">
            <p className="text-sm text-gray-700 leading-relaxed">
              3商品の料金・機能・口コミを一覧で比較したい方は
              <Link href="/ranking/" className="text-[#8a6a4f] font-bold hover:underline">おすすめランキングページ</Link>をご覧ください。
            </p>
          </div>
        </section>

        <section id="usage" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">登山用インソールの使い方とケア</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">登山用インソールの効果を最大限に引き出すための使い方とメンテナンス方法を紹介します。</p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">登山前にインソールに慣らす</h3>
              <p className="text-sm text-gray-700 leading-relaxed">いきなり登山で使うのではなく、まず日常の歩行で1〜2週間慣らしてください。足がインソールの形状に馴染んだ状態で登山に臨むことで、山中での靴擦れや違和感を防げます。慣らし期間中は短い散歩から始め、徐々に歩行時間を延ばしていくのがおすすめです。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">登山後のメンテナンス</h3>
              <p className="text-sm text-gray-700 leading-relaxed">下山後はインソールを靴から取り出し、風通しの良い場所で完全に乾かしてください。汚れている場合はぬるま湯で軽く洗い、形を整えて陰干しします。濡れたまま靴に入れっぱなしにすると、カビや雑菌の繁殖の原因になります。詳しいお手入れ方法は<Link href="/articles/washing-guide/" className="text-[#8a6a4f] hover:underline">インソールの洗い方ガイド</Link>をご覧ください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">予備インソールの持参</h3>
              <p className="text-sm text-gray-700 leading-relaxed">テント泊や長期縦走では、予備のインソールを持参することをおすすめします。濡れたインソールを翌日も使い続けると、マメや足の不快感の原因になります。夜間にインソールを乾かし、翌朝乾いた方を使うローテーションが理想的です。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">サイズ調整のポイント</h3>
              <p className="text-sm text-gray-700 leading-relaxed">登山靴は厚手の靴下を履くため、インソールのサイズ調整は登山用靴下を履いた状態で行ってください。つま先には指1本分の余裕を確保し、かかとがしっかりフィットすることを確認します。カット時は少しずつ切り詰め、何度もフィッティングを確認するのがコツです。</p>
            </div>
          </div>
        </section>

        <section id="tips" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">登山での足の疲れを軽減する方法</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">インソールと合わせて実践すると、登山中の足の疲れをさらに軽減できる方法を紹介します。</p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">正しい歩き方を意識する</h3>
              <p className="text-sm text-gray-700 leading-relaxed">登りでは歩幅を小さくし、足裏全体で着地するフラットフッティングを意識してください。下りではかかとから着地し、膝を軽く曲げて衝撃を吸収します。正しい歩き方とインソールの組み合わせで、足への負担は格段に減ります。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">トレッキングポールの活用</h3>
              <p className="text-sm text-gray-700 leading-relaxed">トレッキングポールを使うことで、足にかかる荷重の一部を腕と上半身に分散できます。特に下山時のポール使用は、膝への負担を大幅に軽減します。インソールとポールの併用で、足と膝を二重に守ることができます。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">こまめな休憩と靴の換気</h3>
              <p className="text-sm text-gray-700 leading-relaxed">1〜2時間ごとに休憩を取り、靴を脱いで足を休ませてください。インソールを取り出して乾かし、靴下の蒸れを取ることで、マメの予防と足の疲労軽減に効果があります。足指を動かしてストレッチすることも忘れずに行ってください。</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm md:text-base font-bold text-gray-900 mb-2">靴下の選び方</h3>
              <p className="text-sm text-gray-700 leading-relaxed">インソールの効果を最大限に引き出すには、靴下選びも重要です。吸湿速乾性に優れたメリノウール素材の登山用靴下を選ぶことをおすすめします。適度な厚さでクッション性があり、マメや靴擦れを防ぐ効果もあります。薄すぎる靴下はインソールとの摩擦が増えるため避けてください。</p>
            </div>
          </div>
        </section>

        <section id="faq" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">よくある質問（FAQ）</h2>
          <div className="space-y-4">
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">登山靴に最初から入っているインソールを交換した方が良いですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">登山靴の純正インソールは薄くフラットなものが多いため、アーチサポートや衝撃吸収に優れた高機能インソールに交換することをおすすめします。特に長時間の山歩きでは、足の疲れの軽減効果を大きく実感できるでしょう。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">登山用インソールはどのくらいで交換すべきですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">使用頻度によりますが、月1〜2回の登山であれば1年程度、週1回以上の場合は6ヶ月程度が交換の目安です。クッション性の低下やアーチサポートのヘタリを感じたら交換時期です。長距離縦走の前には新しいインソールに交換しておくと安心です。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">登山中にインソールが蒸れて不快にならないですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">通気性に優れた素材を使用したインソールを選べば、蒸れを大幅に軽減できます。メッシュ素材や吸湿速乾機能を備えた製品がおすすめです。また、休憩時にインソールを取り出して乾かすことで、蒸れ対策になります。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">膝が痛くなりやすいのですが、インソールで変わりますか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">インソールで膝の痛みが改善するかは、当サイトで紹介している3商品の公式には案内がありません。痛みが続く場合は整形外科で相談し、下山時はトレッキングポールの使用や歩幅を小さくするなど、着地の衝撃を減らす歩き方も合わせて検討してください。</div>
            </details>
            <details className="group bg-white border border-gray-200 rounded-lg">
              <summary className="cursor-pointer p-4 text-sm md:text-base font-bold text-gray-900 flex items-center justify-between">ローカットのトレッキングシューズにもインソールは必要ですか？<span className="ml-2 text-gray-400 group-open:rotate-180 transition-transform">&#9662;</span></summary>
              <div className="px-4 pb-4 text-sm text-gray-700 leading-relaxed">ローカットのトレッキングシューズこそインソールの導入をおすすめします。ハイカットの登山靴と比べて足首のサポートが少ないため、インソールで足裏の安定性を高めることが重要です。アーチサポート付きインソールで足元を安定させることで、ローカットでも安心して歩けるようになります。</div>
            </details>
          </div>
        </section>

        <section id="summary" className="mb-14">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">まとめ</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">登山用インソールは「荷重分散」「衝撃吸収」「バランス維持」「アーチ保護」の4つの機能で、過酷な登山環境から足を守ります。選ぶ際は剛性のあるアーチサポート・衝撃吸収性能・吸湿速乾機能・耐久性の4つをチェックしてください。</p>

          <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6 mb-6">
            <p className="text-sm font-bold text-gray-900 mb-3">今回紹介した主要3商品</p>
            <ul className="text-sm text-gray-700 space-y-2">
              <li><Link href="/pitsole/" className="text-[#8a6a4f] font-bold hover:underline">ピットソール</Link>：世界特許取得（販売元の案内）の3点サポート構造。公式の4サイズ（XS〜L）。</li>
              <li><Link href="/slim-up-insole/" className="text-[#8a6a4f] font-bold hover:underline">スリムアップインソール</Link>：美容整体師の監修（販売元の案内）。</li>
              <li><Link href="/runway-cure-sole/" className="text-[#8a6a4f] font-bold hover:underline">ランウェイキュアソール</Link>：3点アーチサポート設計（公式の案内）。サイズはM・Lの2つ。</li>
            </ul>
          </div>

          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">登山用インソールは、快適で安全な山歩きのための最もコストパフォーマンスの高い投資です。足の疲れや膝の痛みに悩んでいる方は、まずインソールの交換を試してみてください。きっと登山がもっと楽しくなるはずです。</p>

          <div className="text-center">
            <Link href="/ranking/" className="inline-block bg-[#8a6a4f] text-white font-bold text-sm md:text-base px-8 py-3 rounded-full hover:bg-[#8a6a4f] transition-colors shadow-md">3商品の詳細比較ランキングを見る</Link>
          </div>
        </section>
      </article>

      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/walking-insole/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">ウォーキング用インソールおすすめ</p></Link>
            <Link href="/articles/running-insole/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">ランニング用インソールおすすめ5選</p></Link>
            <Link href="/articles/size-adjustment/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"><p className="text-sm font-semibold text-gray-900">インソールのサイズ調整方法</p></Link>
            <Link href="/ranking/" className="block p-4 border border-[#8a6a4f] rounded-xl hover:bg-[#faf7f3] transition-colors bg-[#faf7f3]/50"><p className="text-sm font-semibold text-[#8a6a4f]">おすすめダイエットインソール3選を見る</p></Link>
          </div>
        </div>
      </section>
    </>
  );
}
