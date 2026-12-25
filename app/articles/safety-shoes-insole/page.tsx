import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import SafetyShoeNotice from "../../components/SafetyShoeNotice";

export const metadata: Metadata = {
  title: "安全靴にインソールは入れてよい？中敷き交換のJISの決まりと選び方",
  description:
    "安全靴の中敷きは、同じ靴メーカーの同等品への交換に限ると取扱説明書で警告することがJISで決まっています。市販インソールを入れる前の確認点と、足が疲れるときの対処を出典つきで解説。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/safety-shoes-insole/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline: "安全靴にインソールは入れてよい？中敷き交換のJISの決まりと選び方",
  description:
    "安全靴の中敷きは、同じ靴メーカーの同等品への交換に限ると取扱説明書で警告することがJISで決まっています。市販インソールを入れる前の確認点と、足が疲れるときの対処を出典つきで解説。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: { "@type": "Organization", name: "ソールラボ", url: "https://sole-laboratory.com" },
  datePublished: "2026-06-05",
  dateModified: "2026-12-25",
};

const faqs = [{"q": "安全靴に市販のインソールを入れてもよいですか？", "a": "JIS規格の安全靴は、中敷きの交換を同じ靴メーカーが供給する同等のものに限ると、取扱説明書で警告することになっています（出典：日本安全靴工業会の資料・2026年12月25日確認）。市販のインソールを入れる前に、靴のメーカーと職場の安全担当者に確認してください。"}, {"q": "元の中敷きを外して入れ替えてもよいですか？", "a": "取り外せる中敷きの安全靴は、中敷きを入れた状態で性能試験をしています。外したまま履かず、替えるときは同じ靴メーカーの同等品を使ってください（出典：日本安全靴工業会の資料・2026年12月25日確認）。"}, {"q": "元の中敷きの上に重ねて敷いてもよいですか？", "a": "重ねると中が狭くなり、つま先部の安全性に影響するおそれがあります。靴のメーカーが認めている場合を除き、重ねて使わないでください。"}, {"q": "静電気対策の安全靴でも使えますか？", "a": "中敷きを替えると、静電気帯電防止の性能が妨げられるおそれがあります。交換は同じ靴メーカーが供給する同等のものに限るとされています（出典：日本安全靴工業会の資料・2026年12月25日確認）。指定品以外は入れず、職場の安全担当者に確認してください。"}, {"q": "中敷きはいつ交換すればよいですか？", "a": "交換の時期は、靴のメーカーと中敷きのメーカーの案内に従ってください。クッションが戻らない、左右で沈み方が違う、表面が破れているときは、早めに状態を確認してください。"}];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://sole-laboratory.com/" },
    { "@type": "ListItem", position: 2, name: "記事一覧", item: "https://sole-laboratory.com/articles/" },
    { "@type": "ListItem", position: 3, name: "安全靴", item: "https://sole-laboratory.com/articles/safety-shoes-insole/" },
  ],
};

const points = [{"t": "靴の取扱説明書で中敷きの決まりを確かめる", "b": "JIS規格の安全靴には、中敷きの交換についての注意を書いた取扱説明書が付いています。手元にないときは、靴のメーカーに品番を伝えて問い合わせてください。"}, {"t": "同じ靴メーカーの交換用中敷きを探す", "b": "JIS規格の安全靴では、同じ靴メーカーが供給する同等のものに限って交換します。へたった中敷きを新しい純正品に替えるのが、最初に試せる方法です。"}, {"t": "職場の安全担当者に確認する", "b": "会社から支給された靴や、靴の種類が決められている現場では、自分の判断で中敷きを替えないでください。静電靴や導電靴は、とくに確認が必要です。"}, {"t": "靴のサイズと幅を見直す", "b": "足が当たる、かかとが浮くといった不具合は、中敷きではなく靴のサイズや幅が合っていないことも考えられます。合わないときは、靴の交換を職場に相談してください。"}];
const related = [{"href": "/articles/factory-work-insole/", "label": "工場の立ち仕事インソール"}, {"href": "/articles/security-guard-insole/", "label": "警備員のインソール"}, {"href": "/articles/standing-work/", "label": "立ち仕事のインソール"}, {"href": "/articles/cheap-insole/", "label": "コスパの良いインソール"}];

export default function SafetyShoesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

      <Breadcrumb items={[{ label: "記事一覧", href: "/articles/" }, { label: "安全靴" }]} />

      <article className="max-w-3xl mx-auto px-4 py-8 md:py-12">
        <header className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-block bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">靴タイプ別</span>
            <time dateTime="2026-06-05" className="text-xs text-gray-500">2026年6月5日</time>
          </div>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">安全靴にインソールは入れてよい？中敷き交換のJISの決まりと選び方</h1>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed">つま先に保護芯の入った安全靴は、底が硬く中敷きも薄いため、長時間履くと足が疲れたり痛くなりがち。ただし、JIS規格の安全靴は、中敷きを自由に替えられるわけではありません。入れる前に確かめることを整理します。</p>
        </header>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 mb-10">
          <p className="font-bold text-[#8a6a4f] text-sm mb-2">この記事の結論</p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed">JIS規格の安全靴の中敷きは、同じ靴メーカーの同等品に替えるのが決まりです。市販のインソールを入れたいときは、先に靴のメーカーと職場の安全担当者に確認してください。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">安全靴の中敷きを替える前に知っておくこと</h2>
          <SafetyShoeNotice />
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">以前から履いている靴や、JISの表示がない作業用の靴では、扱いが違うことがあります。靴に付いている表示と取扱説明書を確認してください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">安全靴で足が疲れるときに確かめる4つのこと</h2>
          {points.map((p, i) => (
            <div key={p.t} className="bg-white border border-gray-200 rounded-xl p-5 md:p-6 mb-4 shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-[#8a6a4f] text-white rounded-full flex items-center justify-center text-sm font-bold">{i + 1}</span>
                <h3 className="text-base md:text-lg font-bold text-gray-900">{p.t}</h3>
              </div>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">{p.b}</p>
            </div>
          ))}
        </section>

        <section id="recommend" className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">当サイトで紹介している3商品は安全靴で使えるか</h2>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">当サイトで紹介しているピットソール・ランウェイキュアソール・スリムアップインソールは、公式サイトに安全靴で使えるという記載が見つかりませんでした（2026年12月25日確認）。ピットソールは「中敷きを取り外せるスニーカー・パンプス・革靴」を推奨しています。</p>
          <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">安全靴用としてはおすすめしていません。通勤や普段の靴で使うインソールを探している方は、<Link href="/ranking/" className="text-[#8a6a4f] underline font-medium">おすすめランキング</Link>で3商品の価格とレビューを比べられます。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 border-l-4 border-[#8a6a4f] pl-3 mb-6">よくある質問（FAQ）</h2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="border border-gray-200 rounded-xl p-4 group">
                <summary className="font-bold text-gray-900 text-sm cursor-pointer list-none flex justify-between items-center">{f.q}<span className="text-[#8a6a4f] group-open:rotate-45 transition-transform">＋</span></summary>
                <p className="text-sm text-gray-700 leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="bg-[#8a6a4f] rounded-xl p-6 md:p-8 text-center mb-12">
          <p className="text-white font-bold text-lg mb-2">自分に合うインソールを見つけよう</p>
          <p className="text-white/90 text-sm mb-5">通勤や普段の靴で使うインソールは、価格とレビューで比べられます。</p>
          <Link href="/ranking/" className="inline-block bg-white text-[#8a6a4f] font-bold px-6 py-3 rounded-lg hover:bg-[#faf7f3] transition-colors">おすすめインソールランキングを見る</Link>
        </div>

        <section className="mb-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {related.map((r) => (
              <Link key={r.href} href={r.href} className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
                <p className="text-sm font-bold text-gray-900">{r.label}</p>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
