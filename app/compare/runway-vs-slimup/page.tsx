import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import OfficialCTA from "../../components/OfficialCTA";
import VerificationNote from "../../components/VerificationNote";
import SupervisorSource from "../../components/SupervisorSource";

export const metadata: Metadata = {
  title:
    "ランウェイキュアソールとスリムアップインソールを比較！類似品ならどっち？",
  description:
    "ランウェイキュアソールとスリムアップインソールを比較。価格・サイズ・機能・監修・口コミ評価まで全項目を比較表付きで解説。あなたに合うダイエットインソールが分かります。",
  alternates: {
    canonical: "https://sole-laboratory.com/compare/runway-vs-slimup/",
  },
  openGraph: { images: ["/og-default.png"],
    title:
      "ランウェイキュアソール vs スリムアップインソール比較！｜ソールラボ",
    description:
      "ランウェイキュアソールとスリムアップインソールを全項目で比較。価格・機能・口コミの違いが一目で分かる。",
    url: "https://sole-laboratory.com/compare/runway-vs-slimup/",
    type: "article",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Article", image: "https://sole-laboratory.com/og-image.png",
  headline:
    "ランウェイキュアソールとスリムアップインソールを比較！類似品ならどっち？",
  description:
    "ランウェイキュアソールとスリムアップインソールを価格・サイズ・機能・口コミなど全項目で比較。",
  author: { "@type": "Organization", name: "ソールラボ 編集部", url: "https://sole-laboratory.com/about/" },
  publisher: {
    "@type": "Organization",
    name: "ソールラボ",
    url: "https://sole-laboratory.com",
  },
  datePublished: "2026-04-08",
  dateModified: "2026-12-29",
};

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "ランウェイキュアソールとスリムアップインソールはどちらが安いですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "公式通販どうしで比べると、ランウェイキュアソールは1足9,878円、スリムアップインソールは1足6,980円です（税込・2026年12月29日確認）。ランウェイキュアソールは楽天市場の公式店なら1足6,980円から（2026年12月20日確認）で、3足セットは17,960円、1足あたり約5,987円です（2026年11月10日確認）。スリムアップインソールは公式通販にセット販売の記載がありません（2026年11月2日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "男性が使えるのはどちらですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "スリムアップインソールはS（23.0〜24.5cm）・M（25.0〜26.5cm）の2サイズ展開で最大26.5cmまで対応しており（公式サイトにて2026年7月確認）、足のサイズが26.5cm以内であれば男性も使用可能です。ランウェイキュアソールはM（22.5〜23.5cm）とL（24.0〜25.0cm）の女性向けサイズのみのため、男性には対応していません。",
      },
    },
    {
      "@type": "Question",
      name: "抗菌防臭機能があるのはどちらですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "スリムアップインソールには抗菌防臭加工が施されています。ランウェイキュアソールの公式通販には抗菌防臭の記載がなく、手洗いと自然乾燥が案内されています（2026年12月20日確認）。",
      },
    },
    {
      "@type": "Question",
      name: "どちらが初めてのダイエットインソールにおすすめですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "女性で美姿勢を重視するならランウェイキュアソール、専門家監修や抗菌防臭などの機能性を重視するならスリムアップインソールがおすすめです。価格面ではランウェイキュアソールの方が単品で安いため、まず1足試したい方にはランウェイキュアソールが始めやすいでしょう。",
      },
    },
  ],
};

export default function RunwayVsSlimupPage() {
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
      <Breadcrumb items={[{ label: "ランウェイキュアソール vs スリムアップインソール" }]} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#faf7f3] to-white pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs md:text-sm text-[#8a6a4f] font-semibold mb-3">
            2026年4月最新版 ・ 比較検証
          </p>
          <h1 className="text-xl md:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-4">
            ランウェイキュアソール vs
            <br className="md:hidden" />
            スリムアップインソール
            <br />
            <span className="text-[#8a6a4f]">比較！</span>
          </h1>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
            女性向け美姿勢インソール「ランウェイキュアソール」と整体師監修の「スリムアップインソール」。
            <br className="hidden md:block" />
            価格・機能・サイズ・口コミを項目別に比較し、あなたに合う1足を見つけてください。
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4">
        <VerificationNote />
      </div>

      {/* Table of Contents */}
      <section className="max-w-4xl mx-auto px-4 mb-12">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm font-bold text-gray-900 mb-3">この記事の内容</p>
          <ol className="space-y-1.5 text-sm text-gray-600">
            <li>
              <a href="#overview" className="hover:text-[#8a6a4f] transition-colors">
                1. 両商品の基本情報を比較
              </a>
            </li>
            <li>
              <a href="#price" className="hover:text-[#8a6a4f] transition-colors">
                2. 価格・コスパ比較
              </a>
            </li>
            <li>
              <a href="#features" className="hover:text-[#8a6a4f] transition-colors">
                3. 機能・技術の違い
              </a>
            </li>
            <li>
              <a href="#size" className="hover:text-[#8a6a4f] transition-colors">
                4. サイズ展開・対象ユーザー
              </a>
            </li>
            <li>
              <a href="#reputation" className="hover:text-[#8a6a4f] transition-colors">
                5. 口コミ・評判の比較
              </a>
            </li>
            <li>
              <a href="#credibility" className="hover:text-[#8a6a4f] transition-colors">
                6. 信頼性・監修・メディア実績
              </a>
            </li>
            <li>
              <a href="#recommend" className="hover:text-[#8a6a4f] transition-colors">
                7. こんな人にはこちらがおすすめ
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-[#8a6a4f] transition-colors">
                8. よくある質問（FAQ）
              </a>
            </li>
            <li>
              <a href="#summary" className="hover:text-[#8a6a4f] transition-colors">
                9. まとめ
              </a>
            </li>
          </ol>
        </div>
      </section>

      {/* Section 1: Overview Comparison */}
      <section id="overview" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          両商品の基本情報を比較
        </h2>

        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          まずはランウェイキュアソールとスリムアップインソールの基本スペックを一覧表で比較します。
          それぞれの強みが一目で分かるようにまとめました。
        </p>

        <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto mb-6">
          <table className="w-full text-sm min-w-[540px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-semibold text-gray-900">比較項目</th>
                <th className="text-center px-4 py-3 font-semibold text-[#8a6a4f]">ランウェイキュアソール</th>
                <th className="text-center px-4 py-3 font-semibold text-emerald-600">スリムアップインソール</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">単品価格（税込）</td>
                <td className="px-4 py-3 text-center text-gray-600">公式通販9,878円／楽天公式店6,980円から</td>
                <td className="px-4 py-3 text-center text-gray-600">公式通販6,980円</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">お得なセット</td>
                <td className="px-4 py-3 text-center text-gray-600">2足11,980円 / 3足17,960円（1足約5,987円）</td>
                <td className="px-4 py-3 text-center text-gray-600">公式通販にセット販売の記載なし（2026年11月2日確認）</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">サイズ</td>
                <td className="px-4 py-3 text-center text-gray-600">M / L（22.5〜25.0cm）</td>
                <td className="px-4 py-3 text-center text-gray-600">S / M（23.0〜26.5cm）</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">対象</td>
                <td className="px-4 py-3 text-center text-gray-600">女性向け</td>
                <td className="px-4 py-3 text-center text-gray-600">性別指定なし（公式表記なし・〜26.5cm）</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">技術・設計</td>
                <td className="px-4 py-3 text-center text-gray-600">3点アーチサポート</td>
                <td className="px-4 py-3 text-center text-gray-600">3つの構造（足指・アーチ・3支点）</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">監修・権威性</td>
                <td className="px-4 py-3 text-center text-gray-600">雑誌掲載実績</td>
                <td className="px-4 py-3 text-center text-gray-600">整体師 井上剛志監修（YouTube136万人超）</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">抗菌防臭</td>
                <td className="px-4 py-3 text-center text-gray-600">記載なし</td>
                <td className="px-4 py-3 text-center text-gray-600">あり</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">販売元</td>
                <td className="px-4 py-3 text-center text-gray-600">FLOReショップ</td>
                <td className="px-4 py-3 text-center text-gray-600">株式会社ロッピングライフ（旧イッティ）</td>
              </tr>
            </tbody>
          </table>
        </div>
        <SupervisorSource className="mt-3" />

        <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
          <p>
            一覧で見ると、<strong>ランウェイキュアソール</strong>は「女性に特化した美姿勢サポート」、
            <strong>スリムアップインソール</strong>は「専門家監修で最大26.5cmまで対応するタイプ」というコンセプトの違いが明確です。
            単品価格は、公式通販どうしではランウェイキュアソールが9,878円、スリムアップインソールが6,980円です（税込・2026年12月29日確認）。ランウェイキュアソールは楽天市場の公式店なら6,980円からで、スリムアップインソールと同額になります（2026年12月20日確認）。
          </p>
          <p>
            一方でスリムアップインソールは抗菌防臭機能やS/Mの2サイズ展開（最大26.5cm・公式サイトにて2026年7月確認）など、日常的な使いやすさに強みがあります。
            以下でそれぞれの項目を詳しく掘り下げていってください。
          </p>
        </div>
      </section>

      {/* Section 2: Price Comparison */}
      <section id="price" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
            価格・コスパ比較
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            ダイエットインソールは継続使用が前提のため、長期的なコストパフォーマンスが重要です。
            両商品の価格体系を詳しく比較してみてください。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Runway */}
            <div className="bg-white border border-[#e8ded6] rounded-xl p-5">
              <p className="text-sm font-bold text-[#8a6a4f] mb-4">ランウェイキュアソール</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex justify-between">
                  <span>1足（単品）</span>
                  <span className="font-medium text-gray-900">6,980円（楽天公式店）／公式通販 9,878円</span>
                </li>
                <li className="flex justify-between">
                  <span>2足セット</span>
                  <span className="font-medium text-gray-900">11,980円（1足5,990円）</span>
                </li>
                <li className="flex justify-between items-center">
                  <span>3足セット</span>
                  <span className="font-bold text-[#8a6a4f]">17,960円（1足約5,987円）</span>
                </li>
              </ul>
              <p className="mt-3 text-xs text-gray-500">FLORe公式ショップ楽天市場店の価格（1足は2026年12月20日、セットは2026年11月10日確認）。販売元の公式通販は1足9,878円でセットの割引なし（2026年12月29日確認）</p>
            </div>

            {/* SlimUp */}
            <div className="bg-white border border-emerald-200 rounded-xl p-5">
              <p className="text-sm font-bold text-emerald-600 mb-4">スリムアップインソール</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex justify-between">
                  <span>1足（単品）</span>
                  <span className="font-medium text-gray-900">6,980円</span>
                </li>
                <li className="flex justify-between items-center gap-3">
                  <span>セット販売</span>
                  <span className="text-xs text-gray-500 text-right">公式通販にセット販売の記載なし（2026年11月2日確認）</span>
                </li>
              </ul>
              <p className="mt-3 text-xs text-gray-500">販売元：株式会社ロッピングライフ（公式通販「一番星」）</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-5">
            <p className="text-sm font-bold text-gray-900 mb-2">
              価格比較のポイント
            </p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                公式通販の単品はランウェイキュアソール9,878円、スリムアップインソール6,980円（税込・2026年12月29日確認）。ランウェイキュアソールは楽天市場の公式店なら6,980円から
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                セット購入はランウェイキュアソールのみ（3足セットで1足約5,987円）。スリムアップインソールは公式通販にセット販売の記載なし（2026年11月2日確認）
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                コスパ重視ならランウェイキュアソールのセット購入がお得
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Features */}
      <section id="features" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          機能・技術の違い
        </h2>

        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          両商品とも「履くだけで姿勢改善をサポートする」という基本コンセプトは同じですが、
          アプローチの仕方に大きな違いがあります。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5">
            <p className="text-sm font-bold text-[#8a6a4f] mb-3">ランウェイキュアソール</p>
            <h3 className="text-base font-bold text-gray-900 mb-3">3点アーチサポート</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              足裏にある「内側縦アーチ」「外側縦アーチ」「横アーチ」の3つを同時にサポートする設計です。
            </p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                3つのアーチを同時にケア
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                M・Lの2サイズ（22.5〜25.0cm）・女性向け
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                骨盤の安定をサポート
              </li>
            </ul>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
            <p className="text-sm font-bold text-emerald-600 mb-3">スリムアップインソール</p>
            <h3 className="text-base font-bold text-gray-900 mb-3">姿勢を整え足裏刺激する3つの構造</h3>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">
              美容整体師・井上剛志氏の監修で、公式は「姿勢を整え足裏刺激し、美脚を目指す特殊構造」と説明しています。
              構造はフリーフィンガーサポート・アーチプッシュアップ・スリーアップバランスの3つです。
            </p>
            <ul className="space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5 shrink-0">&#10003;</span>
                拇趾球・小趾球・踵骨の3つの支点を高める構造
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5 shrink-0">&#10003;</span>
                抗菌防臭加工つき
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5 shrink-0">&#10003;</span>
                お手入れは公式案内「汚れが酷い場合は、中性洗剤等で洗い、しっかりと水でゆすいだ後、影干ししてください。」「（頻繁な水洗いは推奨しておりません。）」
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
          <p>
            技術面での最大の違いは、ランウェイキュアソールが<strong>足裏アーチの形状補正</strong>から姿勢を改善するのに対し、
            スリムアップインソールは<strong>足指・アーチ・3つの支点で重心を整える</strong>というアプローチをとっている点です。
          </p>
          <p>
            実用面では、スリムアップインソールの抗菌防臭機能が大きなアドバンテージです。
            毎日使うインソールだからこそ、衛生面の配慮は見逃せないポイントでしょう。
            一方、ランウェイキュアソールは3点アーチサポート設計で、M（22.5〜23.5cm）・L（24.0〜25.0cm）の2サイズ展開です。
          </p>
        </div>
      </section>

      {/* Section 4: Size & Target */}
      <section id="size" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
            サイズ展開・対象ユーザー
          </h2>

          <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto mb-6">
            <table className="w-full text-sm min-w-[480px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 font-semibold text-gray-900">項目</th>
                  <th className="text-center px-4 py-3 font-semibold text-[#8a6a4f]">ランウェイキュアソール</th>
                  <th className="text-center px-4 py-3 font-semibold text-emerald-600">スリムアップインソール</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-900">サイズ展開</td>
                  <td className="px-4 py-3 text-center text-gray-600">M（22.5〜23.5cm）/ L（24.0〜25.0cm）</td>
                  <td className="px-4 py-3 text-center text-gray-600">S（23.0〜24.5cm）/ M（25.0〜26.5cm）</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-900">対象</td>
                  <td className="px-4 py-3 text-center text-gray-600">女性専用</td>
                  <td className="px-4 py-3 text-center text-gray-600">性別指定なし（公式表記なし・〜26.5cm）</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-900">対応靴の種類</td>
                  <td className="px-4 py-3 text-center text-gray-600">スニーカー・パンプス・ローヒール</td>
                  <td className="px-4 py-3 text-center text-gray-600">スニーカー・ウォーキングシューズ等</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium text-gray-900">サイズ調整</td>
                  <td className="px-4 py-3 text-center text-gray-600">2サイズから選択</td>
                  <td className="px-4 py-3 text-center text-gray-600">2サイズから選択（切って合わせる方式の公式案内なし）</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
            <p>
              サイズ展開の差は、この2商品の最も大きな違いの一つです。
              <strong>ランウェイキュアソール</strong>はM/Lの2サイズで女性専用設計。
              足のサイズが22.5〜25.0cmの女性に限定されますが、その分女性の足に最適化されたフィット感があります。
            </p>
            <p>
              <strong>スリムアップインソール</strong>はS（23.0〜24.5cm）・M（25.0〜26.5cm）の2サイズ展開で、最大26.5cmまで対応します（公式サイトにて2026年7月確認）。
              ランウェイキュアソールより対応範囲が広く、足のサイズが範囲内であれば男性も使用できます。
              カットはつま先・サイドの微調整用のため、足の実寸に合うサイズを選ぶことをおすすめします。
            </p>
            <p>
              女性で足のサイズが22.5〜25.0cmに収まる方は、女性専用設計のランウェイキュアソールが手軽です。
              男性や25.0cmを超える方は、26.5cmまでならスリムアップインソールが選択肢となります。
            </p>
          </div>
        </div>
      </section>

      {/* Section 5: Reviews */}
      <section id="reputation" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          口コミ・評判の比較
        </h2>

        <p className="text-sm text-gray-600 leading-relaxed mb-6">
          出典を確認できた実在レビューデータから、両商品の口コミ傾向を比較します（個別レビューの転載・創作はしません）。
          どちらも「即効性はない」という点は共通していますが、口コミの蓄積量に大きな差があります。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white border border-[#e8ded6] rounded-xl p-5">
            <p className="text-sm font-bold text-[#8a6a4f] mb-4">ランウェイキュアソールの口コミ傾向</p>
            <p className="text-xs text-gray-500 mb-3">
              楽天公式店（FLORe公式ショップ 楽天市場店）の商品レビュー: 総合3.98 / 5.0（865件・2026年10月14日参照）
            </p>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-gray-900 mb-1">良い口コミの傾向</p>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                    背筋が伸びる感覚など姿勢面の変化を挙げる声
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                    立ち仕事・歩行の多い使い方での購入が目立つ
                  </li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-900 mb-1">気になる口コミの傾向</p>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                    装着時のキツさ・外反母趾部分への当たりの指摘
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                    M/Lの2サイズのみで合わないケースがある
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              出典: <a href="https://review.rakuten.co.jp/item/1/405162_10000129/1.1/" target="_blank" rel="nofollow noopener" className="underline">FLORe公式ショップ 楽天市場店 商品レビュー</a>
            </p>
          </div>

          <div className="bg-white border border-emerald-200 rounded-xl p-5">
            <p className="text-sm font-bold text-emerald-600 mb-4">スリムアップインソールの口コミ傾向</p>
            <p className="text-xs text-gray-500 mb-3">
              楽天公式店（イッティ公式 楽天市場店）の単品の商品レビュー: 総合3.6 / 5.0（5件・2026年10月14日参照）
            </p>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-gray-900 mb-1">確認できる範囲の傾向</p>
                <ul className="space-y-1 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-600 mt-0.5 shrink-0">&#9675;</span>
                    好意的なレビューでは姿勢面の声が見られる
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5 shrink-0">&#9651;</span>
                    第三者レビューはまだ少なく、傾向を断定できる段階ではない
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              出典: <a href="https://review.rakuten.co.jp/item/1/304721_10001278/1.1/" target="_blank" rel="nofollow noopener" className="underline">イッティ公式 楽天市場店 商品レビュー</a>
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-5">
          <p className="text-sm font-bold text-gray-900 mb-2">口コミ比較まとめ</p>
          <div className="space-y-2 text-sm text-gray-600 leading-relaxed">
            <p>
              口コミの蓄積量ではランウェイキュアソール（楽天公式店865件）が大きく上回り、姿勢面の変化を挙げる声と、フィット感・サイズに関する指摘の両方が確認できます。
            </p>
            <p>
              スリムアップインソールは第三者レビューがまだ少ないため、整体師監修・抗菌防臭・サイズ（S/M）といった公式に確認できる事実を判断材料にするのが現実的です。
              どちらも「履くだけで痩せる」ことを保証する商品ではなく、食事管理・運動との併用が前提です。
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Credibility */}
      <section id="credibility" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
            信頼性・監修・メディア実績
          </h2>

          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            ダイエットインソールを選ぶ際、商品の信頼性やバックグラウンドも重要な判断材料です。
            両商品の権威性を比較します。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white border border-[#e8ded6] rounded-xl p-5">
              <p className="text-sm font-bold text-[#8a6a4f] mb-4">ランウェイキュアソール</p>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                  <span>有名雑誌での掲載実績あり</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                  <span>FLOReショップが販売元として運営</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#10003;</span>
                  <span>SNSを中心に女性ユーザーの間で話題</span>
                </li>
              </ul>
              <p className="mt-4 text-xs text-gray-500 leading-relaxed">
                雑誌掲載による知名度が高く、美容意識の高い女性層からの支持を集めています。
                専門家による監修の明記はありませんが、メディア露出の実績は信頼材料の一つです。
              </p>
            </div>

            <div className="bg-white border border-emerald-200 rounded-xl p-5">
              <p className="text-sm font-bold text-emerald-600 mb-4">スリムアップインソール</p>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-0.5 shrink-0">&#10003;</span>
                  <span>美容整体師・井上剛志氏が監修</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-0.5 shrink-0">&#10003;</span>
                  <span>YouTube登録者数136万人超の影響力</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-0.5 shrink-0">&#10003;</span>
                  <span>販売元はテレビ朝日グループの株式会社ロッピングライフ</span>
                </li>
              </ul>
              <p className="mt-4 text-xs text-gray-500 leading-relaxed">
                YouTube登録者136万人超を誇る美容整体師が監修しており、専門家のお墨付きという点で信頼性が高い傾向があります。
                公式は「姿勢を整え足裏刺激し、美脚を目指す特殊構造」と説明しています。
              </p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
            <p>
              信頼性の面では、<strong>スリムアップインソール</strong>が「専門家監修」という明確な権威性を持っています。
              井上剛志氏はYouTubeで136万人超の登録者を持つ整体師です（登録者数は公式の表記で、注記として「2024年4月2日時点・メーカー調べ」とあります）。公式は、監修した3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）を製品の特徴として挙げています。
            </p>
            <p>
              <strong>ランウェイキュアソール</strong>は雑誌掲載実績という形でメディアからの評価を受けています。
              専門家の個人名による監修はありませんが、第三者メディアに取り上げられている実績は信頼度を裏付ける要素です。
            </p>
          </div>
        </div>
      </section>

      {/* Section 7: Recommendations */}
      <section id="recommend" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          こんな人にはこちらがおすすめ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5">
            <p className="text-sm font-bold text-[#8a6a4f] mb-4">
              ランウェイキュアソールがおすすめの人
            </p>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                美姿勢を最優先で改善したい女性
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                コスパ重視でセット購入を考えている方
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                パンプスやローヒールなど女性向けの靴で使いたい方
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                まず1足をお手頃価格で試したい方
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8a6a4f] mt-0.5 shrink-0">&#9675;</span>
                産後の骨盤ケアを日常に取り入れたい方
              </li>
            </ul>
            <div className="mt-4">
              <Link
                href="/runway-cure-sole/"
                className="text-sm text-[#8a6a4f] font-semibold hover:underline"
              >
                ランウェイキュアソールの詳細レビューを見る →
              </Link>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
            <p className="text-sm font-bold text-emerald-600 mb-4">
              スリムアップインソールがおすすめの人
            </p>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5 shrink-0">&#9675;</span>
                専門家監修の安心感を重視したい方
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5 shrink-0">&#9675;</span>
                男性やカップル・家族で共用したい方
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5 shrink-0">&#9675;</span>
                抗菌防臭機能を重視する方
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-0.5 shrink-0">&#9675;</span>
                足のサイズが規格外（22.5cm未満や25cm超）の方
              </li>
            </ul>
            <div className="mt-4">
              <Link
                href="/slim-up-insole/"
                className="text-sm text-emerald-600 font-semibold hover:underline"
              >
                スリムアップインソールの詳細レビューを見る →
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-3 text-sm text-gray-600 leading-relaxed">
          <p>
            選び方のポイントをシンプルにまとめると、<strong>「女性で美姿勢+コスパ重視ならランウェイキュアソール」</strong>、
            <strong>「専門家監修+機能性+男女問わずならスリムアップインソール」</strong>という使い分けがおすすめです。
          </p>
          <p>
            なお、どちらも公式サイトでの購入が最もお得です。
            セット販売の有無や価格は販売店ごとに異なるため、まずは公式サイトで最新の価格とキャンペーン情報をご確認ください。
          </p>
        </div>
      </section>

      {/* Section 8: FAQ */}
      <section id="faq" className="section-light py-12 md:py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
            よくある質問（FAQ）
          </h2>
          <div className="space-y-4">
            {faqStructuredData.mainEntity.map((faq) => (
              <details
                key={faq.name}
                className="group border border-gray-200 rounded-lg bg-white"
              >
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 text-sm font-semibold text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
                  <span>{faq.name}</span>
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
                  {faq.acceptedAnswer.text}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Summary */}
      <section id="summary" className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          まとめ
        </h2>

        <div className="space-y-3 text-sm text-gray-600 leading-relaxed mb-6">
          <p>
            ランウェイキュアソールとスリムアップインソールは、どちらも「履くだけで姿勢改善をサポートする」
            ダイエットインソールですが、ターゲット層やアプローチに明確な違いがあります。
          </p>
          <p>
            <strong>ランウェイキュアソール</strong>は、足裏3点アーチサポートによる美姿勢へのアプローチが特徴。
            女性向け設計で、M（22.5〜23.5cm）／L（24.0〜25.0cm）の2サイズから選べます。
            楽天市場の公式店では単品6,980円から、3足セットなら1足あたり約5,987円です（単品は2026年12月20日、セットは2026年11月10日確認）。公式通販は1足9,878円です（2026年12月29日確認）。
            雑誌掲載実績もあり、美容意識の高い女性に支持されている商品です。
          </p>
          <p>
            <strong>スリムアップインソール</strong>は、YouTube登録者136万人超の美容整体師・井上剛志氏が監修。
            3つの構造（フリーフィンガーサポート・アーチプッシュアップ・スリーアップバランス）と抗菌防臭加工を備えたインソールです。
            S（23.0〜24.5cm）・M（25.0〜26.5cm）の2サイズ展開で、最大26.5cmまで対応します（公式サイトにて2026年7月確認）。
            価格は1足6,980円（税込）で、公式通販にセット販売の記載はありません（2026年11月2日確認）。
          </p>
          <p>
            最終的には、<strong>女性で美姿勢×コスパ重視ならランウェイキュアソール</strong>、
            <strong>専門家監修×機能性×26.5cmまでの幅広い対応ならスリムアップインソール</strong>がそれぞれ最適解です。
            どちらも2〜3ヶ月の継続使用が推奨されているため、必要な足数を用意してじっくり試すのが賢い選び方でしょう。
          </p>
        </div>

        <div className="bg-[#faf7f3] border border-[#e8ded6] rounded-xl p-5 md:p-6 text-center">
          <p className="text-sm font-bold text-gray-900 mb-4">
            迷ったらこちらもチェック
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/runway-cure-sole/"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#8a6a4f] border-2 border-[#8a6a4f] rounded-full hover:bg-[#faf7f3] transition-colors"
            >
              ランウェイキュアソール詳細
            </Link>
            <Link
              href="/slim-up-insole/"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-emerald-600 border-2 border-emerald-600 rounded-full hover:bg-emerald-50 transition-colors"
            >
              スリムアップインソール詳細
            </Link>
          </div>
          <div className="mt-5 flex flex-col sm:flex-row gap-4 justify-center">
            <OfficialCTA product="runway" label="ランウェイキュアソールを公式サイトでチェック" />
            <OfficialCTA product="slimup" label="スリムアップインソールを公式サイトでチェック" />
          </div>
          <div className="mt-4">
            <Link href="/ranking/" className="btn-cta text-sm md:text-base">
              ダイエットインソールおすすめランキングを見る
            </Link>
          </div>
          <div className="mt-3">
            <Link href="/ranking/#ruiji" className="text-sm text-[#8a6a4f] underline">
              ランウェイキュアソールの類似品・代わりを探している方はこちら
            </Link>
          </div>
        </div>
      </section>

      {/* もう1つの選択肢：ピットソール */}
      <section className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#8a6a4f]">
          もう1つの選択肢：ピットソール
        </h2>
        <div className="bg-white border border-gray-200 rounded-xl p-5 md:p-6">
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            技術的な裏付けや販売実績を重視するなら、BMZ社の世界特許技術を採用した「ピットソール」も選択肢に入れてみてください。
            単品6,578円、XS〜L（21.0〜27.5cm）の幅広いサイズ展開、累計200万足（2025年4月時点）の販売実績がある定番インソールです。
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              href="/pitsole/"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#8a6a4f] border-2 border-[#8a6a4f] rounded-full hover:bg-[#faf7f3] transition-colors"
            >
              ピットソールの詳細を見る
            </Link>
            <OfficialCTA product="pitsole" label="ピットソールを公式サイトでチェック" />
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="max-w-4xl mx-auto px-4 mb-16">
        <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-6">
          関連記事
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/runway-cure-sole/"
            className="block border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
          >
            <p className="text-sm font-bold text-gray-900 mb-1">
              ランウェイキュアソールの口コミ・効果を検証
            </p>
            <p className="text-xs text-gray-500">
              3点アーチサポートの美姿勢インソールを徹底レビュー
            </p>
          </Link>
          <Link
            href="/slim-up-insole/"
            className="block border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
          >
            <p className="text-sm font-bold text-gray-900 mb-1">
              スリムアップインソールの口コミ・効果を検証
            </p>
            <p className="text-xs text-gray-500">
              整体師監修のスリムアップインソールの実力
            </p>
          </Link>
          <Link
            href="/pitsole/"
            className="block border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
          >
            <p className="text-sm font-bold text-gray-900 mb-1">
              ピットソールの口コミ・効果を検証
            </p>
            <p className="text-xs text-gray-500">
              世界特許取得の骨格矯正インソールの実力を検証
            </p>
          </Link>
        </div>
      </section>
    </>
  );
}
