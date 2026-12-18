import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import OfficialCTA from "../../components/OfficialCTA";
import VerificationNote from "../../components/VerificationNote";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title:
    "ピットソール vs スリムアップインソール比較！違いと選び方｜ソールラボ",
  description:
    "ピットソールとスリムアップインソールを比較。価格・効果・技術・サイズ展開・口コミの違いを表で整理し、あなたに合うダイエットインソールの選び方を解説します。",
  alternates: {
    canonical: "https://sole-laboratory.com/compare/pitsole-vs-slimup/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "ピットソール vs スリムアップインソール比較！違いと選び方",
  description:
    "ピットソールとスリムアップインソールを価格・効果・技術・サイズ・口コミの5項目で比較。あなたに合ったダイエットインソールの選び方を解説。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-08",
  dateModified: "2026-12-19",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "ピットソールとスリムアップインソールはどっちがおすすめ？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "重視する点で変わります。特許を採用した構造・21.0〜22.5cmの小さめサイズや27.5cmまでの対応・単品価格の安さを重視するならピットソール、整体師監修と抗菌防臭加工を重視するならスリムアップインソールが候補です。どちらのインソールも、体型の変化には個人差があります。",
      },
    },
    {
      "@type": "Question",
      name: "ピットソールとスリムアップインソールの価格差はどのくらい？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "単品価格はピットソール6,578円、スリムアップインソール6,980円でスリムアップインソールの方がやや高めです。スリムアップインソールは公式通販の商品ページにセットの記載がありません（2026年12月19日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "男性が使うならどっちが良い？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "サイズ展開で比較すると、ピットソールはXS〜L（21.0〜27.5cm）、スリムアップインソールはS（23.0〜24.5cm）・M（25.0〜26.5cm）の2サイズで最大26.5cmです（公式サイトにて2026年7月確認）。足が小さめの方や26.5cmを超える方はピットソールが選べます。",
      },
    },
    {
      "@type": "Question",
      name: "両方とも洗えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ピットソールは水洗いが推奨されておらず、使用後は陰干しで乾燥させるのが基本のお手入れ方法です。スリムアップインソールは、公式通販で「汚れが酷い場合は、中性洗剤等で洗い、しっかりと水でゆすいだ後、影干ししてください。」「（頻繁な水洗いは推奨しておりません。）」と案内されています（2026年11月2日確認）。スリムアップインソールには抗菌防臭加工が施されているため、臭いが気になる方にはアドバンテージがあります。",
      },
    },
  ],
};

const comparisonItems = [
  {
    label: "単品価格（税込）",
    pitsole: "6,578円",
    slimup: "6,980円",
    winner: "pitsole" as const,
  },
  {
    label: "2足セット価格",
    pitsole: "12,364円（6,182円/足）",
    slimup: "公式通販の商品ページにセットの記載なし（2026年12月19日確認）",
    winner: "pitsole" as const,
  },
  {
    label: "まとめ買いセット",
    pitsole: "4足18,120円（4,530円/足）／6足24,156円（4,026円/足）",
    slimup: "公式通販の商品ページにセットの記載なし（2026年12月19日確認）",
    winner: "pitsole" as const,
  },
  {
    label: "技術・特許",
    pitsole: "BMZ社 世界特許取得",
    slimup: "整体師監修（井上剛志）",
    winner: "draw" as const,
  },
  {
    label: "サイズ展開",
    pitsole: "XS〜L（21.0〜27.5cm）",
    slimup: "S・M（23.0〜26.5cm）",
    winner: "pitsole" as const,
  },
  {
    label: "累計販売実績",
    pitsole: "200万足突破（2025年4月時点）",
    slimup: "非公開",
    winner: "pitsole" as const,
  },
  {
    label: "抗菌防臭",
    pitsole: "公式に記載なし",
    slimup: "加工済み（公式表記）",
    winner: "slimup" as const,
  },
  {
    label: "監修・権威性",
    pitsole: "BMZ社（特許技術企業）",
    slimup: "井上剛志（YouTube136万人超）",
    winner: "draw" as const,
  },
  {
    label: "対象",
    pitsole: "男女兼用",
    slimup: "公式表記なし（〜26.5cm）",
    winner: "pitsole" as const,
  },
];

const faqs = [
  {
    question: "ピットソールとスリムアップインソールはどっちがおすすめ？",
    answer:
      "重視する点で変わります。特許を採用した構造・21.0〜22.5cmの小さめサイズや27.5cmまでの対応・単品価格の安さを重視するならピットソール、整体師監修と抗菌防臭加工を重視するならスリムアップインソールが候補です。どちらのインソールも、体型の変化には個人差があります。",
  },
  {
    question: "両方を併用することはできますか？",
    answer:
      "構造が異なるため併用はできません。1足の靴にはどちらか一方のインソールを入れて使用してください。靴ごとに使い分けるのは問題ありません。",
  },
  {
    question: "男性が使うならどちらが良いですか？",
    answer:
      "ピットソールは男女兼用でXS（21cm〜）〜L（〜27.5cm）の展開です。スリムアップインソールはS（23.0〜24.5cm）・M（25.0〜26.5cm）の2サイズで最大26.5cmです（公式サイトにて2026年7月確認）。足のサイズが26.5cmを超える男性はピットソールを選ぶことをおすすめします。",
  },
  {
    question: "どちらも返品・交換は可能ですか？",
    answer:
      "条件が違います（2026年12月19日に両公式のよくあるご質問を確認）。ピットソールのBACCHUS ONLINE SHOPは、注文間違い・気に入らないなどお客様都合のキャンセル・返品・交換を受け付けておらず、不良・破損などの場合に商品受け取り後7日以内の連絡で交換となります。スリムアップインソールの公式通販 一番星は「未使用・未開封の商品に限り、商品到着後8日以内であれば承ります。」としています。",
  },
  {
    question: "臭いが気になるのですが、どちらがおすすめ？",
    answer:
      "スリムアップインソールは、公式の商品ページに「抗菌防臭加工済み」と書かれています。ピットソールは、公式ショップの商品ページとよくあるご質問に抗菌防臭の記載が見当たりません（いずれも2026年12月19日確認）。",
  },
];

export default function PitsoleVsSlimupPage() {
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
      <Breadcrumb items={[{ label: "ピットソール vs スリムアップインソール" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#8a6a4f] font-medium mb-2">
            比較記事
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ピットソール vs スリムアップインソール
            <br />
            <span className="text-[#8a6a4f]">比較</span>
            ！違いと選び方
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            人気ダイエットインソール「ピットソール」と「スリムアップインソール」を価格・効果・技術・サイズ・口コミの5項目で比較。
            それぞれの強み・弱みを整理し、あなたに合った1足の選び方を解説します。
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-[#f3ece4] text-[#8a6a4f] px-3 py-1 rounded-full font-medium">
              ピットソール
            </span>
            <span className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full font-medium">
              スリムアップインソール
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              2026年12月19日更新
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      {/* 結論ファースト */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            【結論】ピットソールとスリムアップインソール、どっちを選ぶ？
          </h2>
          <div className="card">
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              先に結論をお伝えすると、<span className="font-bold text-gray-900">両商品は「技術アプローチ」と「コスト構造」に明確な違いがあります。</span>どちらが優れているというよりも、あなたが何を重視するかで選ぶべき商品が変わります。
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#faf7f3] border border-[#e8ded6] rounded-lg">
                <h3 className="text-base font-bold text-[#8a6a4f] mb-2">
                  ピットソールが向いている人
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                    特許を採用した構造を重視したい
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                    累計200万足（2025年4月時点）の販売実績を重視したい
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                    まずは単品で試したい（単品価格はピットソールが安い）
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                    21cmからの小さめサイズが必要
                  </li>
                </ul>
              </div>
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                <h3 className="text-base font-bold text-emerald-600 mb-2">
                  スリムアップインソールが向いている人
                </h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
                    整体師監修の商品を選びたい
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
                    抗菌防臭加工の商品を選びたい
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
                    3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）に関心がある
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 基本情報比較 */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            基本情報を比較
          </h2>
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-3 px-2 text-left text-gray-500 font-medium w-1/3">
                    項目
                  </th>
                  <th className="py-3 px-2 text-center font-bold text-[#8a6a4f] w-1/3">
                    ピットソール
                  </th>
                  <th className="py-3 px-2 text-center font-bold text-emerald-600 w-1/3">
                    スリムアップインソール
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-2 text-gray-600">販売元</td>
                  <td className="py-3 px-2 text-center text-gray-900">BACCHUS（バッカス）</td>
                  <td className="py-3 px-2 text-center text-gray-900">株式会社ロッピングライフ（旧イッティ）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-2 text-gray-600">監修・技術</td>
                  <td className="py-3 px-2 text-center text-gray-900">BMZ社（世界特許）</td>
                  <td className="py-3 px-2 text-center text-gray-900">井上剛志（整体師）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-2 text-gray-600">累計販売数</td>
                  <td className="py-3 px-2 text-center text-gray-900 font-medium">200万足（2025年4月時点）</td>
                  <td className="py-3 px-2 text-center text-gray-900">非公開</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-2 text-gray-600">お客様都合の返品・交換</td>
                  <td className="py-3 px-2 text-center text-gray-900">不可（公式ショップ）</td>
                  <td className="py-3 px-2 text-center text-gray-900">未使用・未開封に限り到着後8日以内（公式通販）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-2 text-gray-600">サイズ</td>
                  <td className="py-3 px-2 text-center text-gray-900">XS〜L（21.0〜27.5cm）</td>
                  <td className="py-3 px-2 text-center text-gray-900">S・M（23.0〜26.5cm）</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-2 text-gray-600">対象</td>
                  <td className="py-3 px-2 text-center text-gray-900">男女兼用</td>
                  <td className="py-3 px-2 text-center text-gray-900">公式表記なし（〜26.5cm）</td>
                </tr>
                <tr>
                  <td className="py-3 px-2 text-gray-600">抗菌防臭</td>
                  <td className="py-3 px-2 text-center text-gray-900">公式に記載なし</td>
                  <td className="py-3 px-2 text-center text-emerald-600 font-medium">あり</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3 leading-relaxed">
            返品・抗菌防臭の出典：<a href="https://bacchus-inc.jp/shop/faq" target="_blank" rel="noopener noreferrer" className="underline">BACCHUS ONLINE SHOP よくあるご質問</a>／<a href="https://ichiban-boshi.com/shop/faq" target="_blank" rel="noopener noreferrer" className="underline">一番星 よくあるご質問</a>／<a href="https://ichiban-boshi.com/shop/products/B_sui_s" target="_blank" rel="noopener noreferrer" className="underline">一番星 スリムアップインソール商品ページ</a>（いずれも2026年12月19日確認）。楽天市場店・Amazonなど、購入先によって条件が異なる場合があります。
          </p>
          <SupervisorSource className="mt-3" />
        </div>
      </section>

      {/* 価格比較 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            価格を比較 - どっちがお得？
          </h2>
          <div className="space-y-4">
            <div className="card overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-3 px-2 text-left text-gray-500 font-medium">
                      購入プラン
                    </th>
                    <th className="py-3 px-2 text-center font-bold text-[#8a6a4f]">
                      ピットソール
                    </th>
                    <th className="py-3 px-2 text-center font-bold text-emerald-600">
                      スリムアップインソール
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-600">単品</td>
                    <td className="py-3 px-2 text-center text-gray-900 font-medium">
                      <span className="text-[#8a6a4f]">6,578円</span>
                    </td>
                    <td className="py-3 px-2 text-center text-gray-900">6,980円</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-600">2足セット</td>
                    <td className="py-3 px-2 text-center text-gray-900">12,364円<br /><span className="text-xs text-gray-500">（6,182円/足）</span></td>
                    <td className="py-3 px-2 text-center text-gray-900 font-medium">
                      <span className="text-gray-500 text-xs">公式通販の商品ページにセットの記載なし（2026年12月19日確認）</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-600">まとめ買いセット</td>
                    <td className="py-3 px-2 text-center text-gray-900">4足18,120円<span className="text-xs text-gray-500">（4,530円/足）</span><br />6足24,156円<span className="text-xs text-gray-500">（4,026円/足）</span></td>
                    <td className="py-3 px-2 text-center text-gray-900 font-medium">
                      <span className="text-gray-500 text-xs">公式通販の商品ページにセットの記載なし（2026年12月19日確認）</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm text-gray-700 leading-relaxed">
                <span className="font-bold text-amber-700">価格比較のポイント：</span>
                単品購入ならピットソールが402円安くお得です。スリムアップインソールは公式通販の商品ページにセットの記載がないため（2026年12月19日確認）、
                複数足を購入する場合も1足単価はピットソールが安く、6足セット（24,156円・4,026円/足）が最安になります（ピットソールのセット価格は2026年7月に公式サイトで確認した金額です。単品6,578円は2026年12月19日にも公式ショップで確認しました）。
                家族で使いたい方や靴ごとに入れ替えたい方は、必要な足数に合わせて選ぶことをおすすめします。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 技術・効果の違い */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            構造の違いを比較
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="text-base font-bold text-[#8a6a4f] mb-3 flex items-center gap-2">
                <span className="w-6 h-6 bg-[#f3ece4] rounded-full flex items-center justify-center text-xs font-bold">
                  P
                </span>
                ピットソールの構造
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9679;</span>
                  BMZ社の特許（特許第4733957号ほか）を採用
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9679;</span>
                  足裏の立方骨（キュボイド）を支える構造
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9679;</span>
                  特許番号は株式会社セレスの公式ニュースリリース（2022年4月）で確認できます
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9679;</span>
                  特許は構造について認められたもので、効果を保証するものではありません
                </li>
              </ul>
            </div>
            <div className="card">
              <h3 className="text-base font-bold text-emerald-600 mb-3 flex items-center gap-2">
                <span className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center text-xs font-bold">
                  S
                </span>
                スリムアップインソールの構造
              </h3>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5 shrink-0">&#9679;</span>
                  美容整体師・井上剛志監修の「姿勢を整え足裏刺激し、美脚を目指す特殊構造」
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5 shrink-0">&#9679;</span>
                  3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5 shrink-0">&#9679;</span>
                  公式の説明：「重心を整えることでバランス保持力をアップ！」
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-0.5 shrink-0">&#9679;</span>
                  公式の説明：「脱いでも臭いにくい抗菌防臭加工済み。」
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 card">
            <h3 className="text-base font-bold text-gray-900 mb-3">
              打ち出し方の違い
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              ピットソールは<span className="font-bold text-gray-900">「特許技術」</span>がセールスポイント。BMZ社の、足裏の立方骨（キュボイド）を支える構造の特許を採用しています。
              一方、スリムアップインソールは<span className="font-bold text-gray-900">「整体師監修」</span>を打ち出しています。YouTube登録者136万人超（公式の表記。注記として「2024年4月2日時点・メーカー調べ」とあります）の井上剛志氏が監修しており、公式は3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）を製品の特徴として挙げています。
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              足裏のアーチを下から支える形は共通しています。
              当サイトは両商品を使用して比べたわけではなく、公式の記載をもとに違いを整理しています。
            </p>
          </div>
        </div>
      </section>

      {/* 項目別比較 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            9項目で比較
          </h2>
          <div className="space-y-3">
            {comparisonItems.map((item) => (
              <div
                key={item.label}
                className="card flex flex-col md:flex-row md:items-center gap-2 md:gap-4"
              >
                <span className="text-sm font-bold text-gray-900 md:w-36 shrink-0">
                  {item.label}
                </span>
                <div className="flex-1 grid grid-cols-2 gap-3">
                  <div
                    className={`text-sm text-center p-2 rounded-lg ${
                      item.winner === "pitsole"
                        ? "bg-[#faf7f3] text-[#8a6a4f] font-bold"
                        : "bg-gray-50 text-gray-600"
                    }`}
                  >
                    {item.pitsole}
                    {item.winner === "pitsole" && (
                      <span className="ml-1 text-xs">&#9733;</span>
                    )}
                  </div>
                  <div
                    className={`text-sm text-center p-2 rounded-lg ${
                      item.winner === "slimup"
                        ? "bg-emerald-50 text-emerald-600 font-bold"
                        : "bg-gray-50 text-gray-600"
                    }`}
                  >
                    {item.slimup}
                    {item.winner === "slimup" && (
                      <span className="ml-1 text-xs">&#9733;</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">
            ※ &#9733;は、左右の記載を比べて金額・サイズ範囲・有無がはっきり違う項目にだけ付けています。どちらが良いかが数値や有無で決まらない項目は「引き分け」として強調なしで表示しています。
          </p>
        </div>
      </section>

      {/* メリット・デメリット比較 */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            メリット・デメリットを比較
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* ピットソール */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-[#8a6a4f]">ピットソール</h3>
              <div className="card">
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 bg-[#f3ece4] rounded-full flex items-center justify-center text-xs text-[#8a6a4f]">
                    &#9675;
                  </span>
                  メリット
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                    BMZ社の特許を採用した構造
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                    累計200万足（2025年4月時点）の販売実績
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                    単品価格が402円安い（6,578円・税込）
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                    XS（21cm〜）からの幅広いサイズ展開
                  </li>
                </ul>
              </div>
              <div className="card">
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center text-xs text-red-500">
                    &#9651;
                  </span>
                  デメリット
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5 shrink-0">&#9679;</span>
                    公式ショップはお客様都合の返品・交換ができない
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5 shrink-0">&#9679;</span>
                    抗菌防臭の記載が公式に見当たらない
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5 shrink-0">&#9679;</span>
                    ダイエットカフェの平均評価が2.6点と低め（52件・2026年12月19日参照）
                  </li>
                </ul>
              </div>
            </div>
            {/* スリムアップインソール */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-emerald-600">スリムアップインソール</h3>
              <div className="card">
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center text-xs text-emerald-500">
                    &#9675;
                  </span>
                  メリット
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
                    YouTube136万人超の整体師が監修
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
                    抗菌防臭加工済み（公式表記）
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-0.5 shrink-0">&#10003;</span>
                    足指・アーチ・3つの支点を支える3つの構造
                  </li>
                </ul>
              </div>
              <div className="card">
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 bg-red-100 rounded-full flex items-center justify-center text-xs text-red-500">
                    &#9651;
                  </span>
                  デメリット
                </h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5 shrink-0">&#9679;</span>
                    単品価格はピットソールより402円高い
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5 shrink-0">&#9679;</span>
                    最大26.5cmで、27cm以上のサイズがない
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5 shrink-0">&#9679;</span>
                    第三者のレビューが少ない（楽天の公式店で7件）
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* タイプ別おすすめ */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            タイプ別おすすめ - あなたに合うのはどっち？
          </h2>
          <div className="space-y-4">
            <div className="card border-l-4 border-l-[#8a6a4f]">
              <h3 className="text-base font-bold text-gray-900 mb-2">
                特許・販売実績・サイズの幅で選ぶなら → ピットソール
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                BMZ社の特許を採用した構造で、累計200万足（2025年4月時点）が公表されています。
                サイズはXS〜L（21.0〜27.5cm）の4サイズで、22.5cm以下や27cm台の方が選べるのはこちらです。
              </p>
            </div>
            <div className="card border-l-4 border-l-emerald-500">
              <h3 className="text-base font-bold text-gray-900 mb-2">
                整体師監修の構造を重視するなら → スリムアップインソール
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                スリムアップインソールは、美容整体師・井上剛志氏の監修による3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）が特徴です。
                公式通販の商品ページにセットの記載はないため（2026年12月19日確認）、複数の靴で使う場合は1足6,980円（税込）×足数が目安になります。
              </p>
            </div>
            <div className="card border-l-4 border-l-violet-500">
              <h3 className="text-base font-bold text-gray-900 mb-2">
                臭い対策も兼ねたいなら → スリムアップインソール
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                スリムアップインソールは、公式の商品ページに「脱いでも臭いにくい抗菌防臭加工済み。」と書かれています。
                ピットソールの公式ショップには、抗菌防臭の記載が見当たりません（2026年12月19日確認）。
              </p>
            </div>
            <div className="card border-l-4 border-l-orange-400">
              <h3 className="text-base font-bold text-gray-900 mb-2">
                まずは1足試してみたいなら → ピットソール
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                「ダイエットインソール自体が初めてで、まずは1足だけ試したい」という方には、
                単品価格はピットソールが6,578円で402円安くなります。ただし公式ショップはお客様都合の返品・交換を受け付けていないため、サイズを確かめてから注文してください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 口コミ傾向の比較 */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            口コミの評価と件数を比較
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed mb-4">
            出典を示せるレビューの点数と件数だけを並べました。口コミの本文は転載していません。
          </p>
          <div className="overflow-x-auto bg-white border border-gray-200 rounded-lg">
            <table className="w-full text-sm text-gray-700 min-w-[640px]">
              <thead className="bg-gray-50">
                <tr><th className="p-3 border-b border-gray-200 text-left">商品</th><th className="p-3 border-b border-gray-200 text-left">掲載元</th><th className="p-3 border-b border-gray-200 text-left">評価</th><th className="p-3 border-b border-gray-200 text-left">件数</th><th className="p-3 border-b border-gray-200 text-left">参照日（2026年）</th><th className="p-3 border-b border-gray-200 text-left">内訳</th></tr>
              </thead>
              <tbody>
                <tr><td className="p-3 border-b border-gray-200">ピットソール</td><td className="p-3 border-b border-gray-200"><a href="https://www.diet-cafe.jp/2022/06/pitsole.html" target="_blank" rel="nofollow noopener" className="underline">ダイエットカフェ</a></td><td className="p-3 border-b border-gray-200">2.6点（5点満点）</td><td className="p-3 border-b border-gray-200">52件</td><td className="p-3 border-b border-gray-200">12月19日</td><td className="p-3 border-b border-gray-200">痩せた 12件／痩せなかった 26件</td></tr>
                <tr><td className="p-3 border-b border-gray-200">ピットソール</td><td className="p-3 border-b border-gray-200"><a href="https://review.rakuten.co.jp/item/1/409507_10000004/1.1/" target="_blank" rel="nofollow noopener" className="underline">楽天市場 公式店（2足SET）</a></td><td className="p-3 border-b border-gray-200">3.98（5点満点）</td><td className="p-3 border-b border-gray-200">460件</td><td className="p-3 border-b border-gray-200">12月19日</td><td className="p-3 border-b border-gray-200">—</td></tr>
                <tr><td className="p-3 border-b border-gray-200">ピットソール</td><td className="p-3 border-b border-gray-200"><a href="https://review.rakuten.co.jp/item/1/409507_10000010/1.1/" target="_blank" rel="nofollow noopener" className="underline">楽天市場 公式店（3足+1足）</a></td><td className="p-3 border-b border-gray-200">4.11（5点満点）</td><td className="p-3 border-b border-gray-200">680件</td><td className="p-3 border-b border-gray-200">12月19日</td><td className="p-3 border-b border-gray-200">—</td></tr>
                <tr><td className="p-3 border-b border-gray-200">スリムアップ</td><td className="p-3 border-b border-gray-200"><a href="https://review.rakuten.co.jp/item/1/304721_10001278/1.1/" target="_blank" rel="nofollow noopener" className="underline">楽天市場 公式店（単品）</a></td><td className="p-3 border-b border-gray-200">3.57（5点満点）</td><td className="p-3 border-b border-gray-200">7件</td><td className="p-3 border-b border-gray-200">12月19日</td><td className="p-3 border-b border-gray-200">件数が少なく傾向は読めない</td></tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 p-4 bg-white border border-gray-200 rounded-lg">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-gray-900">読み方：</span>
              ピットソールは、販売店のレビューが3.98〜4.11、第三者の口コミサイトが2.6と、掲載元で評価が分かれています。
              ダイエットカフェでは「痩せなかった」が「痩せた」の2倍以上です。
              スリムアップインソールは7件しかなく、ピットソールとの優劣を点数で比べられる段階ではありません。
            </p>
            <p className="text-sm text-gray-700 mt-4">
              良い口コミ・悪い口コミの出典つきの一覧は、商品ごとのページにまとめています：
              <Link href="/slim-up-insole/#bad-reviews" className="text-emerald-600 underline font-bold">スリムアップインソールの口コミ・評判</Link>
              ／
              <Link href="/pitsole/" className="text-[#8a6a4f] underline font-bold">ピットソールの口コミ・評判</Link>
            </p>
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            まとめ：ピットソール vs スリムアップインソール
          </h2>
          <div className="card">
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-3 px-2 text-left text-gray-500 font-medium">重視するポイント</th>
                    <th className="py-3 px-2 text-center font-bold text-gray-900">おすすめ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-600">特許を採用した構造</td>
                    <td className="py-3 px-2 text-center text-[#8a6a4f] font-bold">ピットソール</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-600">公表されている販売実績</td>
                    <td className="py-3 px-2 text-center text-[#8a6a4f] font-bold">ピットソール</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-600">単品購入の安さ</td>
                    <td className="py-3 px-2 text-center text-[#8a6a4f] font-bold">ピットソール</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-600">まとめ買いのコスパ</td>
                    <td className="py-3 px-2 text-center text-[#8a6a4f] font-bold">ピットソール</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-2 text-gray-600">抗菌防臭</td>
                    <td className="py-3 px-2 text-center text-emerald-600 font-bold">スリムアップインソール</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-2 text-gray-600">整体師監修</td>
                    <td className="py-3 px-2 text-center text-emerald-600 font-bold">スリムアップインソール</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              ピットソールは<span className="font-bold text-gray-900">特許を採用した構造・サイズの幅・単品価格</span>、
              スリムアップインソールは<span className="font-bold text-gray-900">整体師監修・抗菌防臭加工・未開封なら返品できる公式通販の条件</span>が違いになります。
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              ピットソールの口コミでは、ダイエットカフェで「痩せなかった」が「痩せた」を上回っています。
              履くだけで体重が減ることを前提にせず、サイズ・価格・返品条件で選ぶのが現実的です。
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="text-center flex flex-col items-center gap-3">
              <Link href="/pitsole/" className="btn-cta text-center w-full">
                ピットソールの詳細を見る
              </Link>
              <OfficialCTA product="pitsole" label="ピットソールを公式サイトでチェック" />
            </div>
            <div className="text-center flex flex-col items-center gap-3">
              <Link href="/slim-up-insole/" className="btn-outline text-center w-full">
                スリムアップインソールの詳細を見る
              </Link>
              <OfficialCTA product="slimup" label="スリムアップインソールを公式サイトでチェック" />
            </div>
          </div>
        </div>
      </section>

      {/* もう1つの選択肢：ランウェイキュアソール */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            もう1つの選択肢：ランウェイキュアソール
          </h2>
          <div className="card">
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              女性で美姿勢を重視するなら、3点アーチサポートの「ランウェイキュアソール」も選択肢になります。
              M（22.5〜23.5cm）／L（24.0〜25.0cm）の女性向け2サイズ展開が特徴です。
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <Link href="/runway-cure-sole/" className="btn-outline text-sm inline-block">
                ランウェイキュアソールの詳細を見る
              </Link>
              <OfficialCTA product="runway" label="ランウェイキュアソールを公式サイトでチェック" />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-light py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            よくある質問
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="card"
              >
                <h3 className="text-sm font-bold text-gray-900 mb-2 flex items-start gap-2">
                  <span className="text-[#8a6a4f] shrink-0">Q.</span>
                  {faq.question}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed pl-6">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 関連ページ */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            関連ページ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              href="/pitsole/"
              className="card block text-center hover:border-[#8a6a4f] transition-colors"
            >
              <p className="text-sm font-bold text-gray-900 mb-1">ピットソール</p>
              <p className="text-xs text-gray-500">口コミ・効果を検証</p>
            </Link>
            <Link
              href="/slim-up-insole/"
              className="card block text-center hover:border-emerald-500 transition-colors"
            >
              <p className="text-sm font-bold text-gray-900 mb-1">スリムアップインソール</p>
              <p className="text-xs text-gray-500">口コミ・効果を検証</p>
            </Link>
            <Link
              href="/ranking/"
              className="card block text-center hover:border-[#a67a56] transition-colors"
            >
              <p className="text-sm font-bold text-gray-900 mb-1">総合ランキング</p>
              <p className="text-xs text-gray-500">ダイエットインソール比較</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
