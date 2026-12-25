/** 安全靴・作業靴の中敷きについての注意（出典・確認日をここで一元管理） */
export default function SafetyShoeNotice() {
  return (
    <div className="bg-[#faf7f3] border border-[#c9a76c] rounded-xl p-5 mb-6">
      <p className="font-bold text-gray-900 text-sm md:text-base mb-2">安全靴の中敷きは、同じ靴メーカーの同等品に替えるのが決まりです</p>
      <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">
        日本安全靴工業会の資料によると、JIS規格の安全靴（JIS T8101）と作業靴（JIS T8108）の取扱説明書には、中敷きの交換を「同じ靴メーカーが供給する同等のもの」に限る警告を入れることになっています。厚い中敷きを入れると、安全靴ではつま先部の安全性が下がり、静電靴では静電気帯電防止の性能が妨げられるおそれがあるためです。
      </p>
      <p className="text-sm md:text-base text-gray-700 leading-relaxed mb-3">
        市販のインソールを入れたり重ねたりする前に、靴の取扱説明書を読み、靴のメーカーと職場の安全担当者に確認してください。
      </p>
      <p className="text-xs text-gray-500">
        出典：<a href="https://anzengutsu.jp/wp/wp-content/themes/anzengutsu/pdf/youyaku2024.pdf" target="_blank" rel="noopener noreferrer" className="underline">日本安全靴工業会「安全靴のJISと作業靴のJISについて」概要要約 改訂版（2024年11月改訂）</a>（2026年12月25日確認）
      </p>
    </div>
  );
}
