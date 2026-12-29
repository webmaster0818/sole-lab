import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title:
    "ランウェイキュアソールのクーポン・キャンペーン情報【2026年最新】",
  description:
    "ランウェイキュアソールを最安値で購入する方法を解説。2026年最新のクーポン・キャンペーン情報、公式通販（1足9,878円）と楽天公式店（1足6,980円〜）の価格差、セットの価格を紹介。",
  openGraph: { images: ["/og-default.png"],
    title:
      "ランウェイキュアソールのクーポン・キャンペーン情報【2026年最新】｜ソールラボ",
    description:
      "ランウェイキュアソールを最安値で買う方法は？公式通販と楽天公式店の価格差、セットの価格を解説。",
    url: "https://sole-laboratory.com/articles/runway-coupon/",
    type: "article",
  },
  alternates: {
    canonical: "https://sole-laboratory.com/articles/runway-coupon/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "ランウェイキュアソールのクーポン・キャンペーン情報【2026年最新】",
  description:
    "ランウェイキュアソールを最安値で購入する方法。クーポンの有無と、公式通販・楽天公式店の価格差を解説。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-28",
  dateModified: "2026-12-20",
};

const faqs = [
  {
    question: "ランウェイキュアソールにクーポンコードはありますか？",
    answer:
      "当サイトでは、ランウェイキュアソールの公式サイトで常時利用できるクーポンコードを確認できていません（2026年10月17日時点）。割引の有無・内容は時期によって変わるため、最新の条件は公式サイトでご確認ください。",
  },
  {
    question: "ランウェイキュアソールを最安値で買うにはどうすればいいですか？",
    answer:
      "当サイトで確認した販売元の窓口では、楽天市場の公式店が安くなっています。FLORe公式ショップ楽天市場店は1足6,980円〜（2026年12月20日確認。2足11,980円・3足17,960円は2026年11月10日確認）、公式通販（runway-official.jp）は1足9,878円でセット割引はありません（2026年12月20日確認・いずれも税込）。",
  },
  {
    question: "楽天やAmazonで買ったランウェイキュアソールは正規品ですか？",
    answer:
      "楽天市場では、販売元の公式店「FLORe公式ショップ楽天市場店」で購入できます（2026年12月20日確認）。それ以外の出品者やAmazonの出品は、販売元を確認してから購入してください。",
  },
  {
    question: "ランウェイキュアソールのセット割引は何足セットがお得ですか？",
    answer:
      "楽天公式店では3足セットが17,960円（1足あたり約5,987円）、2足セットが11,980円（1足あたり5,990円）で、1足あたりの価格はほぼ同じです（2026年11月10日確認）。公式通販は足数を増やしても1足あたり9,878円のままです（2026年12月20日確認）。",
  },
  {
    question: "ランウェイキュアソールのキャンペーンはいつ開催されますか？",
    answer:
      "開催時期は公表されていません。公式通販では、会員登録やLINEの友だち追加でキャンペーン情報を届けると案内しています（2026年12月20日確認）。",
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
      name: "ランウェイキュアソール",
      item: "https://sole-laboratory.com/runway-cure-sole/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "クーポン情報",
      item: "https://sole-laboratory.com/articles/runway-coupon/",
    },
  ],
};

export default function RunwayCouponPage() {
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
          { label: "ランウェイキュアソール", href: "/runway-cure-sole/" },
          { label: "クーポン情報" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-amber-50 to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#c9a76c] font-medium mb-2">
            お得な購入情報
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ランウェイキュアソールの
            <span className="text-[#c9a76c]">クーポン</span>・
            <span className="text-[#c9a76c]">キャンペーン</span>情報
            <br />
            <span className="text-lg md:text-2xl text-gray-600">
              【2026年最新】
            </span>
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            ランウェイキュアソールを少しでもお得に購入したい方へ。クーポンの有無、公式通販と楽天公式店の価格差、セットの価格をまとめます。
          </p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="bg-amber-100 text-[#c9a76c] px-3 py-1 rounded-full font-medium">
              ランウェイキュアソール クーポン
            </span>
            <span className="bg-amber-100 text-[#c9a76c] px-3 py-1 rounded-full font-medium">
              最安値
            </span>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
              2026年12月更新
            </span>
          </div>
        </div>
      </section>

      {/* 現在のキャンペーン情報 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            キャンペーン・割引情報について
          </h2>
            <p className="text-xs text-gray-500 mt-3">※ 以前に掲載していた割引内容（2026年4月時点）は、2026年10月17日の再確認で当サイトから内容を確認できませんでした。そのため具体的な割引条件の記載を取り下げています。最新のキャンペーン・割引は、ランウェイキュアソールの公式サイトでご確認ください。</p>

          <div className="bg-amber-50 border-2 border-[#c9a76c] rounded-xl p-5 md:p-6 mb-6">
            <h3 className="text-base font-bold text-[#c9a76c] mb-3">
              公式通販：セットにしても1足あたりの価格は同じ
            </h3>
            <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
              <p>
                公式通販（runway-official.jp）の表示価格は、1足9,878円・2足19,756円・3足29,634円・4足39,512円です（税込・2026年12月20日確認）。
              </p>
              <p>
                トップページには「キャンペーン価格を見る」という案内がありますが、その金額は当サイトでは確認できていません。
              </p>
            </div>
          </div>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              当サイトで使えるクーポンコードは確認できていません。確認できた価格だけを掲載しています。
            </p>
          </div>
        </div>
      </section>

      {/* 公式サイトのセット割引 */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            楽天公式店のセット価格を比較
          </h2>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      購入パターン
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      総額（税込）
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      1足あたり
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      割引率
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      おすすめ度
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-gray-900">1足単品</td>
                    <td className="py-3 px-4 text-gray-900">6,980円（楽天公式店）／公式通販 9,878円</td>
                    <td className="py-3 px-4 text-gray-900">6,980円</td>
                    <td className="py-3 px-4 text-gray-500">-</td>
                    <td className="py-3 px-4 text-gray-500">△</td>
                  </tr>
                  <tr className="border-b border-gray-100 bg-amber-50">
                    <td className="py-3 px-4 text-gray-900 font-bold">
                      2足セット
                    </td>
                    <td className="py-3 px-4 text-gray-900 font-bold">
                      11,980円
                    </td>
                    <td className="py-3 px-4 text-[#c9a76c] font-bold">
                      5,990円
                    </td>
                    <td className="py-3 px-4 text-[#c9a76c] font-bold">
                      約14%OFF
                    </td>
                    <td className="py-3 px-4 text-[#c9a76c] font-bold">◎</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-gray-900 font-bold">
                      3足セット
                    </td>
                    <td className="py-3 px-4 text-gray-900 font-bold">
                      17,960円
                    </td>
                    <td className="py-3 px-4 text-[#c9a76c] font-bold">
                      約5,987円
                    </td>
                    <td className="py-3 px-4 text-[#c9a76c] font-bold">
                      約14%OFF
                    </td>
                    <td className="py-3 px-4 text-[#c9a76c] font-bold">◎</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              初めての方には<strong>2足セット（1足あたり5,990円、約14%OFF）</strong>が試しやすい選択です。通勤用・プライベート用の2足で日常使用に対応できます。
            </p>
            <p>
              ローテーション用に3足そろえるなら3足セット（17,960円、1足あたり約5,987円）が1足単価の最安です。価格は楽天公式店の表示（2026年11月10日確認）に基づくため、購入前に最新の表示をご確認ください。
            </p>
          </div>

          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-5">
            <h3 className="text-base font-bold text-[#c9a76c] mb-2">
              編集部おすすめ
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              足に履いて使う製品なので、靴の数に合わせてそろえる必要はありません。手洗いできるため、洗い替えがほしい方は2足セットが目安になります。
            </p>
          </div>
        </div>
      </section>

      {/* 楽天・Amazon比較 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            公式通販と楽天公式店の価格比較
          </h2>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      購入先
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      1足あたり（税込）
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      ポイント還元
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      販売元
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      確認日
                    </th>
                  </tr>
                </thead>
                <tbody>
                <tr>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">公式通販（1足）</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">9,878円</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">-</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">販売元が直接販売</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">2026年12月20日</td>
                </tr>
                <tr>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">楽天公式店（1足）</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">6,980円〜</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">楽天ポイント</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">販売元の公式店</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">2026年12月20日</td>
                </tr>
                <tr>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">楽天公式店（3足）</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">約5,987円</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">楽天ポイント</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">販売元の公式店</td>
                  <td className="px-3 py-3 border-b border-gray-100 text-center text-gray-700">2026年11月10日</td>
                </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              確認できた範囲では、<strong>楽天市場の公式店（FLORe公式ショップ）</strong>が販売元の公式通販より安くなっています。
            </p>
            <p>
              フリマサイトの出品は使用済みの品や販売元の分からない品が混ざるため、足に直接履く製品としては新品を販売元から購入するほうが安心です。
            </p>
          </div>
        </div>
      </section>

      {/* お得に買う方法ランキング */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            お得な購入方法ランキング
          </h2>

          <div className="space-y-4">
            {[
              {
                rank: "1",
                title: "楽天公式店 3足セット",
                desc: "1足あたり約5,987円。当サイトで確認した価格のなかで1足あたりが最も低い組み合わせです。",
                price: "総額17,960円（1足あたり約5,987円）",
                badge: "最安値",
              },
              {
                rank: "2",
                title: "楽天公式店 2足セット",
                desc: "1足あたり5,990円。3足セットと1足あたりの差は約3円なので、洗い替え1足分で足りる方はこちらで十分です。",
                price: "総額11,980円（1足あたり5,990円）",
                badge: "おすすめ",
              },
              {
                rank: "3",
                title: "公式通販",
                desc: "販売元が直接販売する窓口です。足数を増やしても1足あたりの価格は変わりません。",
                price: "1足9,878円（税込・2026年12月20日確認）",
                badge: "販売元直営",
              },
            ].map((item) => (
              <div key={item.rank} className="bg-white border border-gray-200 rounded-xl p-5 md:p-6">
                <div className="flex items-start gap-4">
                  <span className="text-2xl font-bold text-[#c9a76c] shrink-0">
                    {item.rank}位
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-base font-bold text-gray-900">
                        {item.title}
                      </h3>
                      <span className="text-xs bg-amber-100 text-[#c9a76c] px-2 py-0.5 rounded-full font-medium">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed mb-2">
                      {item.desc}
                    </p>
                    <p className="text-sm font-medium text-[#c9a76c]">
                      {item.price}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 偽物の見分け方 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            偽物・コピー品の見分け方
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-8">
            <p>
              フリマサイトや公式店以外の出品で購入する場合に、確認しておきたい点です。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "パッケージの確認",
                desc: "正規品には公式のロゴとパッケージが施されています。安すぎる価格やパッケージ写真がない出品は要注意。",
              },
              {
                title: "販売元の確認",
                desc: "販売元の窓口は公式通販（runway-official.jp）とFLORe公式ショップ楽天市場店です。それ以外では、出品者名を必ず確認してください。",
              },
              {
                title: "価格の確認",
                desc: "楽天公式店は6,980円〜、公式通販は9,878円です。これより極端に安い出品は、状態と販売元を確認してください。",
              },
              {
                title: "形と素材",
                desc: "公式の商品は、つま先に指を通す穴と甲のクロスベルトがある、足に履くタイプです。素材はポリエステル75％・ポリウレタン25％と案内されています。",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-gray-200 rounded-xl p-5">
                <h3 className="text-base font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-5">
            <p className="text-sm text-gray-700 leading-relaxed">
              <span className="font-bold text-red-600">注意：</span>
              当サイトは偽物の流通を確認したわけではありません。販売元の分からない出品は避け、公式通販か楽天公式店で購入してください。
            </p>
          </div>
        </div>
      </section>

      {/* 他製品との価格比較 */}
      <section className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ダイエットインソール3社の価格比較
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed mb-6">
            <p>
              ランウェイキュアソールの価格は、他のダイエットインソールと比較してどのポジションにあるのでしょうか。3社の価格を比較します。
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden mb-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      商品名
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      単品価格
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      セット最安値
                    </th>
                    <th className="py-3 px-4 text-left text-gray-500 font-medium">
                      コスパ評価
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-gray-900 font-medium">
                      ランウェイキュアソール
                    </td>
                    <td className="py-3 px-4 text-gray-900">6,980円（楽天公式店）／公式通販 9,878円</td>
                    <td className="py-3 px-4 text-[#c9a76c] font-bold">
                      約5,987円/足
                    </td>
                    <td className="py-3 px-4 text-gray-700">○</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-gray-900 font-medium">
                      ピットソール
                    </td>
                    <td className="py-3 px-4 text-gray-900">6,578円</td>
                    <td className="py-3 px-4 text-gray-700">4,026円/足（6足セット）</td>
                    <td className="py-3 px-4 text-gray-700">○</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3 px-4 text-gray-900 font-medium">
                      スリムアップインソール
                    </td>
                    <td className="py-3 px-4 text-gray-900">6,980円</td>
                    <td className="py-3 px-4 text-gray-700">公式通販にセット販売の記載なし（2026年11月2日確認）</td>
                    <td className="py-3 px-4 text-gray-700">○</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              セット購入時の1足あたりで比較すると、ピットソール（4,026円/足・6足セット、公式サイトにて2026年7月確認）の方が安く、ランウェイキュアソールは約5,987円/足です。スリムアップインソールは公式通販にセット販売の記載がなく、1足6,980円（税込）です（2026年11月2日確認）。ただしピットソールはエビデンスの強さ、スリムアップインソールは整体師監修という強みがあるため、価格だけでなく総合的に判断するのがおすすめです。
            </p>
            <SupervisorSource className="mt-2" />
          </div>
        </div>
      </section>

      {/* 関連ページ */}
      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-lg font-bold text-gray-900 mb-4">関連ページ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Link href="/runway-cure-sole/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランウェイキュアソールの口コミ・効果を検証</p>
              <p className="text-xs text-gray-500 mt-1">3点アーチサポートの仕組みから最安値情報まで詳しく解説</p>
            </Link>
            <Link href="/articles/runway-not-working/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランウェイキュアソールは痩せない？効果の真相</p>
              <p className="text-xs text-gray-500 mt-1">痩せない原因を分析し、正しい期待値を解説</p>
            </Link>
            <Link href="/articles/runway-size-guide/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ランウェイキュアソールのサイズ選びガイド</p>
              <p className="text-xs text-gray-500 mt-1">外反母趾でも使える？サイズ別フィッティング解説</p>
            </Link>
            <Link href="/ranking/" className="block p-3 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ダイエットインソールおすすめ3選を比較</p>
              <p className="text-xs text-gray-500 mt-1">ピットソール・ランウェイキュアソール・スリムアップインソールを比較</p>
            </Link>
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
              <details key={faq.question} className="bg-white border border-gray-200 rounded-lg group">
                <summary className="cursor-pointer text-base font-bold text-gray-900 list-none flex items-center justify-between gap-2 px-5 py-4">
                  <span className="flex items-start gap-2">
                    <span className="text-[#c9a76c] shrink-0">Q.</span>
                    {faq.question}
                  </span>
                  <span className="text-gray-400 group-open:rotate-180 transition-transform shrink-0">
                    &#9662;
                  </span>
                </summary>
                <p className="px-5 pb-4 text-sm text-gray-600 leading-relaxed pl-10">
                  <span className="text-[#c9a76c] font-bold">A.</span>{" "}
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
            まとめ：ランウェイキュアソールを最安値で購入する方法
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              当サイトで確認した価格では、<strong>楽天市場の公式店（FLORe公式ショップ）</strong>が1足6,980円〜で、公式通販の1足9,878円より安くなっています（税込・2026年12月20日確認）。
            </p>
            <p>
              セットで1足あたりの価格が下がるのも楽天公式店です。公式通販は足数を増やしても1足あたりの価格は同じです。
            </p>
            <p>
              価格は変わることがあるため、購入前に両方の表示を確認してから選んでください。
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/runway-cure-sole/"
              className="inline-block bg-[#8a6a4f] hover:bg-[#6f543c] text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              ランウェイキュアソールの詳細レビューを見る
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
