import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";

export const metadata: Metadata = {
  title:
    "ピットソールは痩せない？やめた理由の真相と正しい使い方",
  description:
    "ピットソールで痩せないという口コミはどのくらいあるのか。体重に触れた38件では痩せた12件・痩せなかった26件（ダイエットカフェ集計）。楽天公式店の評価、痛みや筋肉痛が出たときの公式の案内、返品条件を出典つきで整理しました。",
  openGraph: { images: ["/og-default.png"],
    title:
      "ピットソールは痩せない？やめた理由の真相と正しい使い方｜ソールラボ",
    description:
      "ピットソールで痩せないという口コミはどのくらいあるのか。体重に触れた38件では痩せた12件・痩せなかった26件（ダイエットカフェ集計）。楽天公式店の評価、痛みや筋肉痛が出たときの公式の案内、返品条件を出典つきで整理しました。",
    url: "https://sole-laboratory.com/articles/pitsole-not-working/",
    type: "article",
  },
  alternates: {
    canonical: "https://sole-laboratory.com/articles/pitsole-not-working/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "ピットソールは痩せない？やめた理由の真相と正しい使い方",
  description:
    "ピットソールで痩せないという口コミはどのくらいあるのか。体重に触れた38件では痩せた12件・痩せなかった26件（ダイエットカフェ集計）。楽天公式店の評価、痛みや筋肉痛が出たときの公式の案内、返品条件を出典つきで整理しました。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-16",
  dateModified: "2026-12-22",
};

const faqs = [
  {
    question: "ピットソールを履くだけで痩せますか？",
    answer:
      "履くだけで体重が減ると期待して買うのはおすすめしません。ダイエットカフェの集計では、1ヶ月以上使って体重に触れた口コミ38件のうち、1kg以上減ったという報告が12件、減らなかったという報告が26件でした（2026年12月22日参照）。公式の商品ページにも、医療機器ではないこと、感じ方には個人差があることが書かれています。",
  },
  {
    question: "ピットソールをやめた理由で多いのは何ですか？",
    answer:
      "やめた理由を人数や割合で集計した公開データは、当サイトでは見つけられていません。ダイエットカフェの口コミのまとめでは「効果が感じられない」「高い割に効果がなかった」という意見が目立つとされています（2026年12月22日参照）。",
  },
  {
    question: "ピットソールで筋肉痛や足の痛みが出たらどうすればよいですか？",
    answer:
      "公式の商品ページは、最初は1日2〜3時間程度から始め、様子を見ながら装着時間を延ばすことをすすめています。足に痛みや疾患がある場合は、専門機関に相談のうえ使用するよう案内しています（2026年12月22日確認）。痛みが続くときは使用を中止し、医療機関に相談してください。",
  },
  {
    question: "痩せなかった場合、返品や返金はできますか？",
    answer:
      "公式通販では、商品が気に入らないなどお客様都合のキャンセル・返品・交換を受け付けていません。不良品や破損の場合は、受け取り後7日以内に連絡すると交換してもらえます（公式「よくあるご質問」・2026年12月22日確認）。",
  },
  {
    question: "ピットソールはどのくらいの期間使えますか？",
    answer:
      "公式の「よくあるご質問」では、インソールの寿命は毎日使用した場合で約3ヵ月と言われていると説明しています。突起部分がつぶれて硬くなった、表皮が破れた、底や表面が変形したときが交換の目安です（2026年12月22日確認）。",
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
      name: "ピットソール",
      item: "https://sole-laboratory.com/pitsole/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "痩せない？の真相",
      item: "https://sole-laboratory.com/articles/pitsole-not-working/",
    },
  ],
};

export default function PitsoleNotWorkingPage() {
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
          { label: "ピットソール", href: "/pitsole/" },
          { label: "痩せない？の真相" },
        ]}
      />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm text-[#8a6a4f] font-medium mb-2">
            ピットソールの口コミ
          </p>
          <h1 className="text-2xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ピットソールは
            <span className="text-[#8a6a4f]">痩せない</span>？
            <br />
            やめた理由の真相と正しい使い方
          </h1>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-4">
            体重が減らなかったという口コミは、減ったという口コミより多くあります。件数を確認できる公開データと、公式サイトの案内をもとに、買う前に知っておきたいことを整理しました。当サイトは商品を使用していません。
          </p>
          <p className="text-xs text-gray-500">最終更新: 2026年12月22日</p>
          <div className="card mt-6 border-l-4 border-l-[#8a6a4f]">
            <p className="font-bold text-gray-900 mb-3">この記事の要点</p>
            <ul className="space-y-2 text-sm text-gray-700 leading-relaxed list-disc pl-5">
              <li>1ヶ月以上使って体重に触れた口コミ38件のうち、1kg以上減ったのは12件、減らなかったのは26件（ダイエットカフェ）</li>
              <li>評価は掲載先で差があり、ダイエットカフェは5点満点中2.6点（52件）、楽天の公式店は3.98点（461件）</li>
              <li>痛みや違和感が心配な人には、公式が1日2〜3時間程度から始めるよう案内している</li>
              <li>「痩せなかった」を理由にした返品は、公式通販では受け付けていない</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 mt-8">
        <VerificationNote />
      </div>

      <section id="kensu" className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            痩せた人と痩せなかった人の件数
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              口コミサイトのダイエットカフェは、体重の変化がわかる口コミを数えて公開しています。結果は次のとおりで、痩せなかったという報告が2倍以上ありました。
            </p>
          </div>
          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead>
                <tr className="bg-[#faf7f3]">
                  <th className="p-3 text-left border border-gray-200">区分</th>
                  <th className="p-3 text-left border border-gray-200">件数</th>
                  <th className="p-3 text-left border border-gray-200">ダイエットカフェの数え方</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200">痩せた</td>
                  <td className="p-3 border border-gray-200">12件</td>
                  <td className="p-3 border border-gray-200">使用期間が1ヶ月以上で、体重が1kg以上減った</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">痩せなかった</td>
                  <td className="p-3 border border-gray-200">26件</td>
                  <td className="p-3 border border-gray-200">使用期間が1ヶ月以上で、体重が1kgも減らなかった</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              どちらも1ヶ月以上使った人だけを数えています。そのため「すぐにやめたから痩せなかった」とは言い切れません。
            </p>
            <p>
              この数字は体重の変化を数えたもので、ピットソールが原因かどうかを確かめたものではありません。痩せたと数えられた人の中にも、病気で体重が落ちたと思うと書いている人がいます。食事や運動の条件もそろっていません。
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://www.diet-cafe.jp/2022/06/pitsole.html" target="_blank" rel="nofollow noopener" className="underline">ダイエットカフェ「ピットソール（Pitsole）の効果と52件の口コミ」</a>（2026年12月22日参照）
          </p>
        </div>
      </section>

      <section id="hyouka" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            口コミの掲載状況（評価点と件数）
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              同じ商品でも、口コミを集めている場所によって評価が変わります。
            </p>
          </div>
          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead>
                <tr className="bg-[#faf7f3]">
                  <th className="p-3 text-left border border-gray-200">掲載先</th>
                  <th className="p-3 text-left border border-gray-200">口コミの評価</th>
                  <th className="p-3 text-left border border-gray-200">件数</th>
                  <th className="p-3 text-left border border-gray-200">★5〜★1の内訳</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200">ダイエットカフェ</td>
                  <td className="p-3 border border-gray-200">2.6点</td>
                  <td className="p-3 border border-gray-200">52件</td>
                  <td className="p-3 border border-gray-200">2件・7件・21件・13件・9件</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">楽天市場 公式店（2足SET）</td>
                  <td className="p-3 border border-gray-200">3.98点</td>
                  <td className="p-3 border border-gray-200">461件</td>
                  <td className="p-3 border border-gray-200">198件・141件・69件・23件・30件</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">楽天市場 公式店（3足+1足セット）</td>
                  <td className="p-3 border border-gray-200">4.11点</td>
                  <td className="p-3 border border-gray-200">680件</td>
                  <td className="p-3 border border-gray-200">339件・187件・90件・20件・44件</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              楽天の公式店は商品を購入した人のレビュー、ダイエットカフェはダイエット商品の口コミを集めたサイトの評価です。痩せるかどうかを知りたい場合は、体重の変化まで書かれているダイエットカフェのほうが参考になります。
            </p>
            <p>
              口コミの本文は投稿者の著作物のため、当サイトでは転載していません。ほかの掲載先の評価は<Link href="/pitsole/" className="text-[#8a6a4f] underline">ピットソールの口コミ・評判のページ</Link>にまとめています。
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://www.diet-cafe.jp/2022/06/pitsole.html" target="_blank" rel="nofollow noopener" className="underline">ダイエットカフェ「ピットソール（Pitsole）の効果と52件の口コミ」</a>／<a href="https://review.rakuten.co.jp/item/1/409507_10000004/1.1/" target="_blank" rel="nofollow noopener" className="underline">楽天市場 公式店 2足SETのレビュー</a>／<a href="https://review.rakuten.co.jp/item/1/409507_10000010/1.1/" target="_blank" rel="nofollow noopener" className="underline">楽天市場 公式店 3足+1足セットのレビュー</a>（いずれも2026年12月22日参照）
          </p>
        </div>
      </section>

      <section id="yameta" className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            ピットソールをやめた理由として挙がっている内容
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              やめた理由を人数や割合で集計した公開データは、当サイトでは見つけられていません。ダイエットカフェに掲載されている口コミから、不満として読み取れる内容を4つに分けました。順番は多さを示すものではありません。
            </p>
          </div>
          <div className="space-y-4 mt-6">
            {[
              { t: "体重が変わらなかった", d: "体重に触れた口コミでは、減らなかったという報告が26件と多数です。姿勢や歩きやすさには良い変化を感じたものの、体重は変わらなかったという声もあります。" },
              { t: "価格に見合わないと感じた", d: "公式通販の価格は1足6,578円（税込）です。ダイエットカフェの口コミのまとめでも、高い割に効果がなかったという意見が目立つとされています。" },
              { t: "まとめ買いをして後悔した", d: "セット販売につられて多めに買ったことを悔やむ声があります。初めて使う場合は、1足で足に合うかを確かめてから買い足すほうが無駄がありません。" },
              { t: "注文の取り消しができなかった", d: "誤って2回注文し、取り消せなかったという投稿があります。公式通販は、不良品を除いて注文後のキャンセルを受け付けていません。" },
            ].map((x) => (
              <div key={x.t} className="card">
                <h3 className="text-base font-bold text-gray-900 mb-2">{x.t}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{x.d}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://www.diet-cafe.jp/2022/06/pitsole.html" target="_blank" rel="nofollow noopener" className="underline">ダイエットカフェ「ピットソール（Pitsole）の効果と52件の口コミ」</a>／<a href="https://bacchus-inc.jp/shop/products/N-PITSOLE-S_ec" target="_blank" rel="nofollow noopener" className="underline">BACCHUS ONLINE SHOP ピットソール商品ページ</a>／<a href="https://bacchus-inc.jp/shop/faq" target="_blank" rel="nofollow noopener" className="underline">BACCHUS ONLINE SHOP「よくあるご質問」</a>（いずれも2026年12月22日参照）
          </p>
        </div>
      </section>

      <section id="itami" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            筋肉痛や足の痛みが出たときの公式の案内
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              使い始めの痛みや筋肉痛を「効果が出ている証拠」と説明する情報もありますが、公式サイトにそのような記載は見当たりません。公式の商品ページで確認できる案内は次の2点です。
            </p>
          </div>
          <ul className="list-disc pl-5 space-y-2 my-6 text-sm md:text-base text-gray-700 leading-relaxed">
            <li>最初は1日2〜3時間程度から始め、様子を見ながら装着時間を延ばす</li>
            <li>足に痛みや疾患がある場合は、専門機関に相談のうえで使う</li>
          </ul>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              痛みが続くときは我慢して使い続けず、使用を中止して医療機関に相談してください。ピットソールは医療機器ではないため、足の不調を治す目的では使えません。
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://bacchus-inc.jp/shop/products/N-PITSOLE-S_ec" target="_blank" rel="nofollow noopener" className="underline">BACCHUS ONLINE SHOP ピットソール商品ページ</a>（2026年12月22日参照）
          </p>
        </div>
      </section>

      <section id="tsukaikata" className="py-12 md:py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            公式が案内している正しい使い方
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              合わないと感じている場合は、次の点が公式の案内どおりになっているかを確かめてください。
            </p>
          </div>
          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border border-gray-200 bg-white">
              <thead>
                <tr className="bg-[#faf7f3]">
                  <th className="p-3 text-left border border-gray-200">確認する点</th>
                  <th className="p-3 text-left border border-gray-200">公式の案内</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border border-gray-200">元の中敷き</td>
                  <td className="p-3 border border-gray-200">取り外して使う。重ねると機能が失われる可能性がある</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">サイズ</td>
                  <td className="p-3 border border-gray-200">ふだん履いている靴のサイズを基準に選ぶ（21.0〜27.5cmの4サイズ）</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">靴の種類</td>
                  <td className="p-3 border border-gray-200">中敷きを取り外せるスニーカー・パンプス・革靴を推奨。ヒールの高い靴やサンダルには適していない</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">使う時間</td>
                  <td className="p-3 border border-gray-200">1日2〜3時間程度から始め、少しずつ延ばす</td>
                </tr>
                <tr>
                  <td className="p-3 border border-gray-200">交換の時期</td>
                  <td className="p-3 border border-gray-200">毎日使った場合で約3ヵ月。突起がつぶれて硬くなった、表皮が破れた、変形したときは交換する</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              1日に何歩歩けばよいか、何ヶ月で体重が減るかについて、公式サイトに目安の記載は見当たりません。サイズで迷う場合は<Link href="/pitsole/size/" className="text-[#8a6a4f] underline">ピットソールのサイズの選び方</Link>をご覧ください。
            </p>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://bacchus-inc.jp/shop/products/N-PITSOLE-S_ec" target="_blank" rel="nofollow noopener" className="underline">BACCHUS ONLINE SHOP ピットソール商品ページ</a>／<a href="https://bacchus-inc.jp/shop/faq" target="_blank" rel="nofollow noopener" className="underline">BACCHUS ONLINE SHOP「よくあるご質問」</a>（いずれも2026年12月22日参照）
          </p>
        </div>
      </section>

      <section id="mae" className="py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
            買う前に確認したいこと
          </h2>
          <div className="space-y-4 text-gray-700 text-sm md:text-base leading-relaxed">
            <p>
              体重を減らすことが一番の目的なら、インソールだけに頼らず、食事と運動を見直すほうが確実です。ピットソールは、歩くときの足元を支える中敷きとして使いたい人に向いています。
            </p>
            <p>
              公式通販では、商品が気に入らないなどの理由による返品・交換を受け付けていません。不良品や破損の場合に限り、受け取り後7日以内に連絡すると交換してもらえます。試してから決めたい人は、この条件を理解したうえで1足から購入してください。
            </p>
            <p>
              ほかの商品と比べたい場合は<Link href="/ranking/" className="text-[#8a6a4f] underline">ダイエットインソール3商品の比較</Link>、体重が減る仕組みの考え方は<Link href="/articles/diet-mechanism/" className="text-[#8a6a4f] underline">ダイエットインソールで痩せるのは本当か</Link>で整理しています。
            </p>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/pitsole/"
              className="inline-block bg-[#8a6a4f] hover:bg-[#6f543c] text-white font-medium px-8 py-3 rounded-lg transition-colors text-sm md:text-base"
            >
              ピットソールの口コミ・価格を詳しく見る
            </Link>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            出典: <a href="https://bacchus-inc.jp/shop/faq" target="_blank" rel="nofollow noopener" className="underline">BACCHUS ONLINE SHOP「よくあるご質問」</a>（2026年12月22日参照）
          </p>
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

      {/* 関連記事 */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/pitsole/"
              className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900">
                ピットソールの口コミ・効果を検証【累計200万足（2025年4月時点）の実力】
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
            <Link
              href="/articles/pitsole-timeline/"
              className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900">
                ピットソールの効果はいつから？期間別ビフォーアフター検証
              </p>
            </Link>
            <Link
              href="/articles/insole-truth/"
              className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors"
            >
              <p className="text-sm font-semibold text-gray-900">
                ダイエットインソールは嘘？効果の科学的根拠を検証
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
