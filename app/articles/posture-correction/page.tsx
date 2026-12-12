import type { Metadata } from "next";
import VerificationNote from "../../components/VerificationNote";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import MedicalDisclaimer from "../../components/MedicalDisclaimer";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title:
    "猫背が気になる人のインソールの選び方【公式で確かめられる範囲】",
  description:
    "猫背と足元の関係、姿勢を意識したいときのインソールの選び方、取り扱う3商品の公式仕様を整理。インソールで猫背が治ると示す公開データは確認できていない点も明記したガイド。",
  alternates: {
    canonical: "https://sole-laboratory.com/articles/posture-correction/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "猫背が気になる人のインソールの選び方【公式で確かめられる範囲】",
  description:
    "猫背と足元の関係、インソールの選び方、取り扱う3商品の公式仕様を整理したガイド。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-08",
  dateModified: "2026-12-03",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "インソールだけで猫背は治りますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "インソールで猫背が治ることを示す公開データは、当サイトが取り扱う3商品の公式サイトでは確認できません。姿勢を整える手段としては、医療機関・専門家への相談やストレッチ・筋力づくりが中心で、インソールは足元の補助として考えてください。",
      },
    },
    {
      "@type": "Question",
      name: "姿勢矯正インソールはどのくらいで効果を感じますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "猫背の改善が感じられるまでの期間について、当サイトが取り扱う3商品の公式サイトに記載はありません。なお、ピットソールの公式の臨床試験は「週5日以上・3か月」装着した被験者39名を対象にした脚部骨格筋と体重の結果で、姿勢や猫背の結果ではありません。",
      },
    },
    {
      "@type": "Question",
      name: "猫背改善インソールはどんな靴に使えますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "スニーカー、ウォーキングシューズ、ビジネスシューズなど、インソールが取り外せるタイプの靴であれば使用可能です。対応する靴の種類は商品ごとに異なるため、購入前に各公式サイトの案内をご確認ください。",
      },
    },
    {
      "@type": "Question",
      name: "整体と姿勢矯正インソールはどちらが効果的ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "整体とインソールの効果を比べた公開データは確認できていないため、どちらが効果的かは当サイトでは判断できません。姿勢の悩みが続く場合は、整形外科など医療機関への相談をおすすめします。",
      },
    },
    {
      "@type": "Question",
      name: "子どもの猫背にもインソールは効果がありますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "子どもの猫背に対するインソールの効果を示す公開データは確認できていません。子どもの足は成長途中のため、使う場合はサイズの合ったものを選び、定期的にサイズを見直してください。ピットソールの公式サイズはXS（21.0〜22.5cm）からです。",
      },
    },
  ],
};

export default function PostureCorrectionPage() {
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
      <Breadcrumb items={[{ label: "知識・コラム", href: "/articles/" }, { label: "猫背改善インソール" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">
            姿勢矯正ガイド
          </p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            猫背が気になる人の
            <br className="md:hidden" />
            <span className="text-[#8a6a4f]">インソール</span>の選び方
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            「姿勢が悪い」と言われ続けていませんか？
            <br className="hidden md:block" />
            猫背と足元の関係、インソールの選び方、当サイトが取り扱う3商品の公式仕様を整理します。
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4">
        <MedicalDisclaimer />
      </div>

      {/* Table of Contents */}
      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      <div className="max-w-3xl mx-auto px-4 mt-6">
        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5">
          <p className="text-sm font-bold text-gray-900 mb-3">インソールでの対策に進む</p>
          <div className="space-y-2">
          <a href="/articles/flat-feet/" className="block bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-[#6f543c] hover:bg-[#faf7f3] transition-colors">扁平足とインソール対策</a>
          <a href="/articles/how-to-choose/" className="block bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-[#6f543c] hover:bg-[#faf7f3] transition-colors">失敗しないインソールの選び方</a>
          <a href="/diagnosis/" className="block bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-medium text-[#6f543c] hover:bg-[#faf7f3] transition-colors">30秒診断で自分に合うインソールを探す</a>
          </div>
        </div>
      </div>

      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事の内容</p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li>
              <a href="#cause" className="hover:text-[#8a6a4f] transition-colors">
                1. 猫背の原因と足元の関係
              </a>
            </li>
            <li>
              <a href="#mechanism" className="hover:text-[#8a6a4f] transition-colors">
                2. インソールと姿勢の関係
              </a>
            </li>
            <li>
              <a href="#how-to-choose" className="hover:text-[#8a6a4f] transition-colors">
                3. 姿勢矯正インソールの選び方
              </a>
            </li>
            <li>
              <a href="#recommend" className="hover:text-[#8a6a4f] transition-colors">
                4. 猫背改善におすすめのインソール3選
              </a>
            </li>
            <li>
              <a href="#other-methods" className="hover:text-[#8a6a4f] transition-colors">
                5. インソール以外の猫背改善方法
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-[#8a6a4f] transition-colors">
                6. よくある質問（FAQ）
              </a>
            </li>
            <li>
              <a href="#summary" className="hover:text-[#8a6a4f] transition-colors">
                7. まとめ
              </a>
            </li>
          </ol>
        </div>
      </section>

      {/* 猫背の原因と足元の関係 */}
      <section id="cause" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#8a6a4f]">
          猫背の原因と足元の関係
        </h2>

        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
          猫背は見た目の問題だけでなく、肩こり・腰痛・頭痛など多くの不調の原因となります。「姿勢を正そう」と意識しても、すぐに元に戻ってしまう経験はありませんか？姿勢には筋力・生活習慣・足元など複数の要因が関わります。
        </p>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 md:p-6 mb-6">
          <p className="text-sm font-bold text-gray-900 mb-3">猫背の主な原因</p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] font-bold mt-0.5">1.</span>
              <span><strong>足裏アーチの崩れ</strong> -- 扁平足や開張足によって重心バランスが乱れ、無意識に前かがみの姿勢になる</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] font-bold mt-0.5">2.</span>
              <span><strong>デスクワーク中心の生活</strong> -- 長時間の座位で胸の筋肉が縮み、背中が丸まるクセがつく</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] font-bold mt-0.5">3.</span>
              <span><strong>体幹筋力の低下</strong> -- 腹筋・背筋が弱まり、正しい姿勢を維持できなくなる</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] font-bold mt-0.5">4.</span>
              <span><strong>スマホの長時間使用</strong> -- 下を向く姿勢が続くことで、頭部が前方に突出する「スマホ首」になる</span>
            </li>
          </ul>
        </div>

        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
          人間の身体は「足元 → 膝 → 骨盤 → 背骨 → 頭」と下から上に積み上げる構造になっています。建物の基礎が傾いていれば上の階も歪むように、<strong>足裏のアーチが崩れると身体全体のアライメント（配列）が乱れます</strong>。
        </p>
        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
          特に扁平足の方は、足裏のアーチが低下することで膝が内側に入り（ニーイン）、骨盤が前傾または後傾し、その代償として背中が丸まりやすくなります。足元は姿勢に関わる要因の1つですが、猫背の原因が足元だけとは限りません。
        </p>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-4">
          <p className="text-sm font-bold text-gray-900 mb-2">猫背が身体に与える悪影響</p>
          <p className="text-sm text-gray-700 leading-relaxed">
            猫背を放置すると、見た目の問題だけでは済みません。背中が丸まった状態が続くと、肺が圧迫されて呼吸が浅くなり、酸素の取り込み量が減少します。その結果、疲れやすさや集中力の低下を招きます。さらに、首の前傾により頸椎への負荷が増大し、ストレートネックや慢性的な頭痛の原因にもなります。消化器官も圧迫されるため、胃腸の不調を感じる方も少なくありません。
          </p>
        </div>

        <p className="text-sm md:text-base text-gray-700 leading-relaxed">
          また、猫背は年齢とともに進行する傾向があります。筋力の低下や骨密度の減少により、一度崩れた姿勢がさらに悪化していくためです。気になる症状がある場合は、早めに医療機関に相談してください。
        </p>
      </section>

      {/* インソールで姿勢が改善する仕組み */}
      <section id="mechanism" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#8a6a4f]">
          インソールと姿勢の関係（公式で確かめられる範囲）
        </h2>

        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
          姿勢をうたうインソールの多くは、足裏のアーチを支える構造を持っています。ただし、インソールで猫背が改善することを示す公開データは、当サイトが取り扱う3商品の公式サイトでは確認できません。各商品の公式の説明は次のとおりです。
        </p>

        <div className="grid gap-4 md:grid-cols-3 mb-6">
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <div className="w-10 h-10 bg-[#f3ece4] rounded-lg flex items-center justify-center mb-3">
              <span className="text-[#8a6a4f] font-bold text-lg">1</span>
            </div>
            <h3 className="font-bold text-gray-900 text-sm mb-2">ピットソール</h3>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
              BMZ社の足裏アーチサポート構造の特許（株式会社セレスの公式ニュースリリース 2022年4月）を採用。特許は構造について認められたもので、効果を保証するものではありません。
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <div className="w-10 h-10 bg-[#f3ece4] rounded-lg flex items-center justify-center mb-3">
              <span className="text-[#8a6a4f] font-bold text-lg">2</span>
            </div>
            <h3 className="font-bold text-gray-900 text-sm mb-2">ランウェイキュアソール</h3>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
              公式（FLORe）は「足元から身体バランスを整える機能性インソール」と案内しています。猫背への効果の記載はありません。
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
            <div className="w-10 h-10 bg-[#f3ece4] rounded-lg flex items-center justify-center mb-3">
              <span className="text-[#8a6a4f] font-bold text-lg">3</span>
            </div>
            <h3 className="font-bold text-gray-900 text-sm mb-2">スリムアップインソール</h3>
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
              公式通販（一番星）は美容整体師「井上剛志監修」と案内しています。監修の具体的な内容や、猫背への効果の記載はありません。
            </p>
            <SupervisorSource className="mt-2" />
          </div>
        </div>

        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
          一般的なクッションインソールとの違いも押さえておいてください。100円ショップなどで手に入るクッションインソールは、衝撃吸収が主な目的です。アーチを支える構造を持たないものが多いため、目的が違います。一方、姿勢矯正をうたうインソールは足裏のアーチを「支える」構造を持つものが多く、選ぶときはその構造が公式に説明されているかを確認してください。
        </p>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-6">
          <p className="text-sm font-bold text-gray-900 mb-2">ポイント</p>
          <p className="text-sm text-gray-700 leading-relaxed">
            インソールは医療機器ではなく、猫背を治療するものではありません。姿勢の悩みや痛みが続く場合は、整形外科など医療機関に相談してください。
          </p>
        </div>

        <p className="text-sm md:text-base text-gray-700 leading-relaxed">
          なお、使い始めに足裏に違和感や痛みが出た場合は、無理をせず使用を中止し、各公式サイトの案内をご確認ください。
        </p>
      </section>

      {/* 姿勢矯正インソールの選び方 */}
      <section id="how-to-choose" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#8a6a4f]">
          姿勢矯正インソールの選び方
        </h2>

        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
          猫背改善のためのインソールを選ぶ際は、以下の5つのポイントをチェックしてください。
        </p>
        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
          インソールは大きく分けて「オーダーメイド型」と「既製品型」の2種類があります。オーダーメイドは足型を採取して個人に合わせて作製します。既製品型は多くの方に合うようサイズ別に作られています。足に痛みや変形がある場合は、医療機関で相談のうえ選んでください。
        </p>

        <div className="space-y-4 mb-6">
          <div className="border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              <span className="text-[#8a6a4f] mr-2">1</span>アーチサポート構造があるか
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              アーチを支える構造があるか、その構造が公式に説明されているかを確認してください。特許は構造について認められたもので、効果を保証するものではありません。
            </p>
          </div>
          <div className="border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              <span className="text-[#8a6a4f] mr-2">2</span>かかと周りの安定性
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              ヒールカップ（かかとを包み込む形状）の有無は商品ごとに異なります。公式の形状の説明を確認してください。
            </p>
          </div>
          <div className="border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              <span className="text-[#8a6a4f] mr-2">3</span>サイズ展開の豊富さ
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              自分の足のサイズに合った商品を選ぶことが大切です。サイズ展開が豊富な商品ほど、自分の足に合ったものを見つけやすくなります。
            </p>
          </div>
          <div className="border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              <span className="text-[#8a6a4f] mr-2">4</span>素材と耐久性
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              素材と交換の目安は商品ごとに異なります（ピットソール公式ショップの案内は3〜6か月。ランウェイ・スリムアップは公式に記載なし）。
            </p>
          </div>
          <div className="border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              <span className="text-[#8a6a4f] mr-2">5</span>エビデンスと実績
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              特許技術の有無や専門家の監修など、確認できる裏付けがある商品を選ぶことをおすすめします。「姿勢矯正」をうたうインソールは多いため、何が公式に確認できるかを見てください。
            </p>
          </div>
        </div>
      </section>

      {/* 猫背改善におすすめのインソール3選 */}
      <section id="recommend" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#8a6a4f]">
          猫背改善におすすめのインソール3選
        </h2>

        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
          当サイトで取り扱っているダイエットインソール3商品について、公式で確認できる仕様を整理します。
        </p>
        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
          なお、ここで紹介するインソールは「ダイエットインソール」として販売されていますが、足裏のアーチを支える設計です。姿勢を意識するきっかけにはなりますが、猫背の改善効果を示す公開データは確認できていません。
        </p>

        {/* ピットソール */}
        <div className="border-2 border-[#8a6a4f] rounded-xl p-5 md:p-6 mb-6 relative">
          <span className="absolute -top-3 left-4 bg-[#8a6a4f] text-white text-xs font-bold px-3 py-1 rounded-full">
            特許表記あり
          </span>
          <h3 className="font-bold text-gray-900 text-base md:text-lg mt-2 mb-3">
            ピットソール（Pitsole）
          </h3>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                BMZ社の足裏アーチサポート構造の特許（株式会社セレスの公式ニュースリリース 2022年4月）を採用したインソールです。累計200万足（2025年4月時点）の販売実績は株式会社セレスの公式リリースによるもので、効果を示すものではありません。
              </p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>-- 特許（BMZ社）の足裏アーチサポート構造</li>
                <li>-- サイズ展開：XS〜L（21.0〜27.5cm）</li>
                <li>-- 3点アーチサポートの設計</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">特許技術</p>
              <p className="text-sm font-medium text-gray-900 mb-2">世界特許あり（BMZ社）</p>
              <p className="text-xs text-gray-500 mb-1">価格（税込）</p>
              <p className="text-sm font-medium text-gray-900">1足あたり 6,578円〜</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pitsole"
              className="inline-block bg-[#8a6a4f] text-white text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-[#8a6a4f] transition-colors"
            >
              ピットソールの詳細を見る
            </Link>
            <Link
              href="/pitsole/price"
              className="inline-block border border-[#8a6a4f] text-[#8a6a4f] text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-[#faf7f3] transition-colors"
            >
              料金プランを確認
            </Link>
          </div>
        </div>

        {/* ランウェイキュアソール */}
        <div className="border border-gray-200 rounded-xl p-5 md:p-6 mb-6">
          <h3 className="font-bold text-gray-900 text-base md:text-lg mb-3">
            ランウェイキュアソール（RunwayCureSole）
          </h3>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                <strong>3点アーチサポート</strong>の設計。公式（FLORe）は「足元から身体バランスを整える機能性インソール」と案内しています。
              </p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>-- 3点アーチサポート構造</li>
                <li>-- サイズ展開：M（22.5〜23.5cm）・L（24.0〜25.0cm）</li>
                              </ul>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">特許技術</p>
              <p className="text-sm font-medium text-gray-900 mb-2">なし（独自設計）</p>
              <p className="text-xs text-gray-500 mb-1">価格（税込）</p>
              <p className="text-sm font-medium text-gray-900">1足6,980円（FLORe公式ショップ楽天市場店・2026年11月10日確認）</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/runway-cure-sole"
              className="inline-block bg-[#8a6a4f] text-white text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-[#8a6a4f] transition-colors"
            >
              ランウェイキュアソールの詳細を見る
            </Link>
            <Link
              href="/runway-cure-sole/price"
              className="inline-block border border-[#8a6a4f] text-[#8a6a4f] text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-[#faf7f3] transition-colors"
            >
              料金プランを確認
            </Link>
          </div>
        </div>

        {/* スリムアップインソール */}
        <div className="border border-gray-200 rounded-xl p-5 md:p-6 mb-6">
          <h3 className="font-bold text-gray-900 text-base md:text-lg mb-3">
            スリムアップインソール（SlimUpInsole）
          </h3>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                公式通販（一番星）は美容整体師「<strong>井上剛志監修</strong>」と案内しています。監修の具体的な内容や姿勢への効果の記載はありません。
              </p>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>-- 美容整体師監修の設計</li>
                <li>-- S（23.0〜24.5cm）/M（25.0〜26.5cm）の2サイズ展開</li>
                              </ul>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">特許技術</p>
              <p className="text-sm font-medium text-gray-900 mb-2">なし（美容整体師監修）</p>
              <p className="text-xs text-gray-500 mb-1">価格（税込）</p>
              <p className="text-sm font-medium text-gray-900">単品6,980円（公式通販・セット販売の記載なし、2026年11月2日確認）</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/slim-up-insole"
              className="inline-block bg-[#8a6a4f] text-white text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-[#8a6a4f] transition-colors"
            >
              スリムアップインソールの詳細を見る
            </Link>
            <Link
              href="/slim-up-insole/price"
              className="inline-block border border-[#8a6a4f] text-[#8a6a4f] text-sm font-bold px-5 py-2.5 rounded-lg hover:bg-[#faf7f3] transition-colors"
            >
              料金プランを確認
            </Link>
          </div>
        </div>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 text-center">
          <p className="text-sm text-gray-700 mb-3">
            3商品の詳しい比較は総合ランキングをご覧ください
          </p>
          <Link
            href="/ranking"
            className="inline-block bg-[#8a6a4f] text-white text-sm font-bold px-6 py-3 rounded-lg hover:bg-[#8a6a4f] transition-colors"
          >
            ダイエットインソールおすすめランキングを見る
          </Link>
        </div>
      </section>

      {/* インソール以外の猫背改善方法 */}
      <section id="other-methods" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#8a6a4f]">
          インソール以外の猫背改善方法
        </h2>

        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
          インソール以外に、日常で取り入れやすい方法を紹介します。痛みがある場合や症状が続く場合は、医療機関に相談してください。
        </p>
        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
          猫背は長年の生活習慣で身体に染みついたクセです。以下の方法から、取り入れやすいものから始めてみてください。
        </p>

        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              胸椎ストレッチ
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              猫背で固まった胸椎（背中の中間部分）の柔軟性を取り戻すストレッチです。フォームローラーを背中の下に置いて仰向けになり、胸を反らす動きを10回ほど繰り返してください。デスクワークの合間にも、椅子の背もたれを使った簡易ストレッチが有効です。
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              体幹トレーニング
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              正しい姿勢を維持するための筋力をつけてください。プランク（30秒〜1分）やデッドバグ（左右10回ずつ）など、体幹を使う運動があります。無理のない範囲で行ってください。
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              デスクワーク環境の見直し
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              モニターの高さを目線の位置に合わせ、椅子の高さを足裏が床にしっかりつく位置に調整してください。キーボードの位置は肘が90度になる高さが理想です。30分に1回は立ち上がって軽いストレッチを行うと、猫背の定着を防げます。
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              正しい歩き方の意識
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              インソールを入れた靴で歩く際は、かかとから着地し、足の指で地面を蹴り出す意識を持ってください。目線はやや前方を見て、胸を軽く張ると自然と姿勢が良くなります。
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              整体・カイロプラクティック
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              猫背が長期間続いている場合や痛みを伴う場合は、まず整形外科など医療機関に相談してください。
            </p>
          </div>
        </div>
      </section>

      {/* よくある質問（FAQ） */}
      <section id="faq" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#8a6a4f]">
          よくある質問（FAQ）
        </h2>

        <div className="space-y-4">
          <div className="border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              Q. インソールだけで猫背は治りますか？
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              A. インソールで猫背が治ることを示す公開データは、当サイトが取り扱う3商品の公式サイトでは確認できません。姿勢を整える手段としては、医療機関・専門家への相談やストレッチ・筋力づくりが中心で、インソールは足元の補助として考えてください。
            </p>
          </div>
          <div className="border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              Q. 姿勢矯正インソールはどのくらいで効果を感じますか？
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              A. 猫背の改善が感じられるまでの期間について、当サイトが取り扱う3商品の公式サイトに記載はありません。なお、ピットソールの公式の臨床試験は「週5日以上・3か月」装着した被験者39名を対象にした脚部骨格筋と体重の結果で、姿勢や猫背の結果ではありません。
            </p>
          </div>
          <div className="border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              Q. 猫背改善インソールはどんな靴に使えますか？
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              A. スニーカー、ウォーキングシューズ、ビジネスシューズなど、インソールが取り外せるタイプの靴であれば使用可能です。対応する靴の種類は商品ごとに異なるため、購入前に各公式サイトの案内をご確認ください。
            </p>
          </div>
          <div className="border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              Q. 整体と姿勢矯正インソールはどちらが効果的ですか？
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              A. 整体とインソールの効果を比べた公開データは確認できていないため、どちらが効果的かは当サイトでは判断できません。姿勢の悩みが続く場合は、整形外科など医療機関への相談をおすすめします。
            </p>
          </div>
          <div className="border border-gray-200 rounded-xl p-5">
            <h3 className="font-bold text-gray-900 text-sm md:text-base mb-2">
              Q. 子どもの猫背にもインソールは効果がありますか？
            </h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              A. 子どもの猫背に対するインソールの効果を示す公開データは確認できていません。子どもの足は成長途中のため、使う場合はサイズの合ったものを選び、定期的にサイズを見直してください。ピットソールの公式サイズはXS（21.0〜22.5cm）からです。
            </p>
          </div>
        </div>
      </section>

      {/* まとめ */}
      <section id="summary" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-[#8a6a4f]">
          まとめ
        </h2>

        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-4">
          この記事では、猫背と足元の関係、インソールの選び方、取り扱う3商品の公式仕様を整理しました。インソールで猫背が治ることを示す公開データは確認できていないため、足元の補助として考え、悩みが続く場合は医療機関に相談してください。
        </p>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 md:p-6 mb-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事のポイント</p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] font-bold shrink-0">--</span>
              <span>姿勢には筋力・生活習慣・足元など複数の要因が関わる</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] font-bold shrink-0">--</span>
              <span>インソールで猫背が治ることを示す公開データは確認できていない</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] font-bold shrink-0">--</span>
              <span>選ぶ際はアーチサポート構造・サイズ・公式に確認できる情報を見る</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] font-bold shrink-0">--</span>
              <span>特許の表記があるのはピットソール（特許は構造についてで、効果の保証ではない）</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#8a6a4f] font-bold shrink-0">--</span>
              <span>痛みや悩みが続く場合は医療機関に相談する</span>
            </li>
          </ul>
        </div>
        <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-6">
          インソールを選ぶときは、公式で確認できる仕様・サイズ・価格を比べてから決めてください。
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/ranking"
            className="inline-block bg-[#8a6a4f] text-white text-sm font-bold px-6 py-3 rounded-lg hover:bg-[#8a6a4f] transition-colors text-center"
          >
            インソールおすすめランキングを見る
          </Link>
          <Link
            href="/pitsole"
            className="inline-block border border-[#8a6a4f] text-[#8a6a4f] text-sm font-bold px-6 py-3 rounded-lg hover:bg-[#faf7f3] transition-colors text-center"
          >
            ピットソールの詳細を見る
          </Link>
        </div>
      </section>
      {/* 関連記事 */}
      <section className="py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-xl font-bold text-gray-900 mb-6">関連記事</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/articles/pelvis-correction/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">骨盤矯正インソールの考え方と選び方</p>
            </Link>
            <Link href="/articles/walking-diet/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">歩くだけダイエットは本当に効果ある？インソールで効率UP</p>
            </Link>
            <Link href="/articles/how-to-choose/" className="block p-4 border border-[#e8ded6] rounded-xl hover:bg-[#faf7f3] transition-colors">
              <p className="text-sm font-semibold text-gray-900">ダイエットインソールの選び方5つのポイント【失敗しない】</p>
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
