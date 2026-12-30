// クサカベ油絵具171色 画材データベース (kusakabe171.json と同一内容)
// 生成: build_kusakabe171.py / 出典は meta.sources 参照。hiding・tinting は推定値(estimated:true)
(function (global) {
  var data = {
 "meta": {
  "title": "クサカベ油絵具171色 画材データベース",
  "generatedAt": "2026-12-22",
  "productCount": 171,
  "pigmentCount": 64,
  "transparencyExtracted": 171,
  "transparencyCounts": {
   "半透明": 50,
   "不透明": 91,
   "透明": 30
  },
  "dryingDaysConfirmed": 171,
  "dryingDaysNote": "171色全て公式チャート詳細表の乾燥日数欄から座標対応で抽出できたため dryingDaysEstimated は全件 null(推定で埋めていない)。条件は0.2mm厚・室温・指触乾燥の平均日数で、厚み・画用液・温度で大きく変わる目安",
  "transparencyNote": "クサカベは透明/半透明/不透明の3段階表記(半不透明はミノー側の表記で171色には無い)。記号□=透明・■=不透明・無記号=半透明と詳細表でも整合確認。記号とテキストが食い違う色は symbolMismatch 参照",
  "symbolMismatch": [],
  "hexNote": "hexは公式チャートPDF色見本(グラデーション左寄りの原色側)から抽出した画面表示用近似。実物の色ではない",
  "correctionsFromSource": [
   {
    "code": "010",
    "field": "pigment",
    "from": "PR122,PV23,PR",
    "to": "PR122,PV23,PR177",
    "reason": "公式チャート詳細表の使用顔料名欄で照合し修正"
   },
   {
    "code": "011",
    "field": "pigment",
    "from": "PV23,PR,177",
    "to": "PV23,PR177",
    "reason": "公式チャート詳細表の使用顔料名欄で照合し修正"
   },
   {
    "code": "138",
    "field": "pigment",
    "from": "PW6",
    "to": "PW6,PBr11,PBr7",
    "reason": "公式チャート詳細表の使用顔料名欄で照合し修正"
   },
   {
    "code": "177",
    "field": "pigment",
    "from": "PY53",
    "to": "PR149",
    "reason": "公式チャート詳細表の使用顔料名欄で照合し修正"
   },
   {
    "code": "177",
    "field": "name",
    "from": "145 チタニウムイエロー",
    "to": "ペリレンレッド",
    "reason": "公式チャート詳細表の色名欄で照合し修正"
   }
  ],
  "excludedFrom171": "詳細表には白系8品番(271シルバーホワイト、272同軟練り、274ジンクホワイト中練り、275同軟練り、277チタニウムホワイト、278パーマネントホワイト、279スタディーパーマネントホワイト、280クイックパーマネントホワイト)もあるが、元データ171色に含まれないため本DBにも入れていない。白は134アイボリーホワイトのみ収録",
  "hidingTintingModel": {
   "estimated": true,
   "hidingBaseByTransparency": {
    "透明": 0.2,
    "半透明": 0.48,
    "半不透明": 0.72,
    "不透明": 0.88
   },
   "hidingAdjustByPigmentClass": {
    "白顔料": 0.08,
    "カドミウム/朱系無機": 0.06,
    "土性/酸化鉄": 0.05,
    "黒顔料": 0.04,
    "フタロシアニン": -0.1,
    "キナクリドン/レーキ系有機": -0.06,
    "ウルトラマリン": -0.04,
    "コバルト系無機": 0.03,
    "高耐光性有機/複合酸化物": 0.02,
    "その他有機": -0.02
   },
   "tintingByPigmentClass": {
    "フタロシアニン": 0.95,
    "黒顔料": 0.85,
    "キナクリドン/レーキ系有機": 0.85,
    "カドミウム/朱系無機": 0.75,
    "高耐光性有機/複合酸化物": 0.75,
    "その他有機": 0.7,
    "ウルトラマリン": 0.6,
    "コバルト系無機": 0.55,
    "白顔料": 0.5,
    "土性/酸化鉄": 0.45
   },
   "note": "hiding=下地を隠す力0..1、tinting=混色で他色を染める力0..1。どちらも透明性と顔料種別からの推定で実測ではない。白のtintingは明度を上げる力として扱う"
  },
  "sources": [
   "paint-colors-20261221/kusakabe-oil-chart-colors.json (171色 code/name/pigment/hex)",
   "paint-colors-20261221/bbox.xml (公式チャートPDF k_oil_colour_chart_202504.pdf のテキスト座標。色見本ページp2-4は同一内容の複製、詳細表ページp1/p5/p6も複製)"
  ]
 },
 "products": [
  {
   "code": "001",
   "name": "コバルトバイオレット ディープ",
   "hex": "#857B8F",
   "pigments": [
    "PV14"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｇ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.51,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "002",
   "name": "コバルトバイオレット",
   "hex": "#7E2F64",
   "pigments": [
    "PV47"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｇ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.91,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "003",
   "name": "コバルトバイオレット (ヒュー)",
   "hex": "#9692B1",
   "pigments": [
    "PW6",
    "PV23",
    "PR122"
   ],
   "pigmentUnknown": true,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.9,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "004",
   "name": "ローズコバルトバイオレット",
   "hex": "#993563",
   "pigments": [
    "PV14"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｇ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.51,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "005",
   "name": "ミネラルバイオレット",
   "hex": "#442D46",
   "pigments": [
    "PV16"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "D",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "006",
   "name": "マリンバイオレット",
   "hex": "#494173",
   "pigments": [
    "PB29"
   ],
   "pigmentUnknown": true,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.44,
   "tinting": 0.6,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 ウルトラマリン-0.04 / tinting: ウルトラマリン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "007",
   "name": "パーマネントバイオレット",
   "hex": "#252122",
   "pigments": [
    "PV23"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.14,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "008",
   "name": "キナクリドンマゼンタ",
   "hex": "#97283F",
   "pigments": [
    "PR122"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.42,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "009",
   "name": "ローズバイオレット",
   "hex": "#AF3875",
   "pigments": [
    "PW6",
    "PR122",
    "PV23"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.5,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 白顔料+0.08 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "010",
   "name": "モーブ レッドシェード",
   "hex": "#4E1232",
   "pigments": [
    "PR122",
    "PV23",
    "PR177"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.14,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "011",
   "name": "モーブ ブルーシェード",
   "hex": "#6C3859",
   "pigments": [
    "PV23",
    "PR177"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.14,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "012",
   "name": "マルスバイオレット",
   "hex": "#67393C",
   "pigments": [
    "PR101"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "021",
   "name": "ウルトラマリン",
   "hex": "#2D2B51",
   "pigments": [
    "PB29"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 7,
   "dryingDaysEstimated": null,
   "hiding": 0.16,
   "tinting": 0.6,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 ウルトラマリン-0.04 / tinting: ウルトラマリン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "022",
   "name": "ウルトラマリン ライト",
   "hex": "#243D93",
   "pigments": [
    "PB29"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 7,
   "dryingDaysEstimated": null,
   "hiding": 0.16,
   "tinting": 0.6,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 ウルトラマリン-0.04 / tinting: ウルトラマリン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "023",
   "name": "コバルトブルー ディープ",
   "hex": "#0059A7",
   "pigments": [
    "PB28"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｆ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.51,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "024",
   "name": "コバルトブルー",
   "hex": "#1E75B8",
   "pigments": [
    "PB28"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｆ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.51,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "025",
   "name": "コバルトブルー ( ヒュー )",
   "hex": "#21479A",
   "pigments": [
    "PW6",
    "PB29",
    "PB15"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.82,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 ウルトラマリン-0.04 フタロシアニン-0.10 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "026",
   "name": "コバルトブルー デルフト",
   "hex": "#194F7A",
   "pigments": [
    "PB36"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｆ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.91,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "027",
   "name": "コバルトブルー マリン",
   "hex": "#126079",
   "pigments": [
    "PB36"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｆ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.91,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "028",
   "name": "セルリアンブルー",
   "hex": "#0D6FA7",
   "pigments": [
    "PB35"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｆ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.91,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "029",
   "name": "セルリアンブルー ( ヒュー )",
   "hex": "#006EB1",
   "pigments": [
    "PW6",
    "PB15",
    "PB27"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.84,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 フタロシアニン-0.10 その他有機-0.02 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "030",
   "name": "コバルトターコイズ",
   "hex": "#2C8D9E",
   "pigments": [
    "PG19",
    "PB28"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.91,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "031",
   "name": "ターコイズブルー",
   "hex": "#0CA3A8",
   "pigments": [
    "PB28",
    "PB36",
    "PG36"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "C",
   "lightfastness": 4,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.41,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 コバルト系無機+0.03 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "032",
   "name": "マンガニーズブルー ( ヒュー )",
   "hex": "#006DAC",
   "pigments": [
    "PW6",
    "PB15:3",
    "PG36"
   ],
   "pigmentUnknown": true,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 白顔料+0.08 フタロシアニン-0.10 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "033",
   "name": "プルシャンブルー",
   "hex": "#2D2B2F",
   "pigments": [
    "PB27"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 4,
   "dryingDays": 1,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "034",
   "name": "インジゴ",
   "hex": "#2B292A",
   "pigments": [
    "PB15",
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.42,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 フタロシアニン-0.10 黒顔料+0.04 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "035",
   "name": "オリエンタルブルー",
   "hex": "#2C375E",
   "pigments": [
    "PB15:3"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.1,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "036",
   "name": "サファイアブルー",
   "hex": "#1D1B27",
   "pigments": [
    "PG7",
    "PB15:3"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.1,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "037",
   "name": "オーロラブルー",
   "hex": "#0087C8",
   "pigments": [
    "PW6"
   ],
   "pigmentUnknown": true,
   "transparency": "半透明",
   "series": "Ｃ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.56,
   "tinting": 0.5,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 白顔料+0.08 / tinting: 白顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "038",
   "name": "ブルーコンポーゼ",
   "hex": "#13ADBA",
   "pigments": [
    "PW6",
    "PB15:3",
    "PG7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.86,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 フタロシアニン-0.10 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "039",
   "name": "バジターブルー",
   "hex": "#5393CA",
   "pigments": [
    "PW6",
    "PB29",
    "PB15:3"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｃ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.82,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 ウルトラマリン-0.04 フタロシアニン-0.10 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "040",
   "name": "スカイブルー",
   "hex": "#6BCCEA",
   "pigments": [
    "PW6",
    "PB15:3"
   ],
   "pigmentUnknown": true,
   "transparency": "不透明",
   "series": "Ｃ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.86,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 フタロシアニン-0.10 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "041",
   "name": "ウォーターブルー",
   "hex": "#A1D9DF",
   "pigments": [
    "PW6",
    "PB28"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.5,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 コバルト系無機+0.03 / tinting: コバルト系無機+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "042",
   "name": "コバルトライトブルー",
   "hex": "#0098B4",
   "pigments": [
    "PB28"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｆ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.51,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "061",
   "name": "ビリジャン",
   "hex": "#2D3633",
   "pigments": [
    "PG18"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "D",
   "lightfastness": 5,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "062",
   "name": "ビリジャン ( ヒュー )",
   "hex": "#476E54",
   "pigments": [
    "PG7",
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ａ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.15,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 フタロシアニン-0.10 土性/酸化鉄+0.05 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "063",
   "name": "オキサイドグリーン",
   "hex": "#466A3A",
   "pigments": [
    "PG17"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 5,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "064",
   "name": "カドミウムグリーン ディープ",
   "hex": "#375B40",
   "pigments": [
    "PG18",
    "PY35"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.92,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 その他有機-0.02 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "065",
   "name": "カドミウムグリーン",
   "hex": "#0D673C",
   "pigments": [
    "PG18",
    "PY35"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.92,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 その他有機-0.02 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "066",
   "name": "カドミウムグリーン ライト",
   "hex": "#58A652",
   "pigments": [
    "PG18",
    "PY35"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.92,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 その他有機-0.02 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "067",
   "name": "カドミウムグリーン ペール",
   "hex": "#9BC63C",
   "pigments": [
    "PY35",
    "PG18"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.92,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 その他有機-0.02 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "068",
   "name": "コバルトグリーン ディープ",
   "hex": "#184C3D",
   "pigments": [
    "PG19"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｄ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.91,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "069",
   "name": "コバルトグリーン ライト",
   "hex": "#157C7A",
   "pigments": [
    "PG19"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｄ",
   "lightfastness": 5,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.91,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "070",
   "name": "コバルトグリーン ペール",
   "hex": "#02A29B",
   "pigments": [
    "PG19"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｄ",
   "lightfastness": 5,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.91,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "071",
   "name": "パーマネントグリーン ディープ",
   "hex": "#123925",
   "pigments": [
    "PB15",
    "PY14"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.36,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 フタロシアニン-0.10 その他有機-0.02 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "072",
   "name": "パーマネントグリーン",
   "hex": "#5B6A56",
   "pigments": [
    "PY14",
    "PG7",
    "PB15"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.36,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "073",
   "name": "パーマネントグリーン ライト",
   "hex": "#339748",
   "pigments": [
    "PY14",
    "PY53",
    "PG7"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.38,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 高耐光性有機/複合酸化物+0.02 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "074",
   "name": "パーマネントグリーン ペール",
   "hex": "#BDC632",
   "pigments": [
    "PY53",
    "PY14",
    "PG7"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.38,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 高耐光性有機/複合酸化物+0.02 その他有機-0.02 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "076",
   "name": "エメラルドグリーン ネオ",
   "hex": "#8BC4A2",
   "pigments": [
    "PW6",
    "PG7",
    "PY3"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.44,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 白顔料+0.08 フタロシアニン-0.10 その他有機-0.02 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "077",
   "name": "エメラルドグリーン ( ヒュー )",
   "hex": "#A5CB8E",
   "pigments": [
    "PW6",
    "PG36",
    "PY154"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｃ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.44,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 白顔料+0.08 フタロシアニン-0.10 その他有機-0.02 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "078",
   "name": "テールベルト",
   "hex": "#6D713F",
   "pigments": [
    "PY42",
    "PG17",
    "PBr7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 4,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "079",
   "name": "アースグリーン",
   "hex": "#778355",
   "pigments": [
    "PG23"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｃ",
   "lightfastness": 5,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "080",
   "name": "クロムグリーン ( ヒュー )",
   "hex": "#224B28",
   "pigments": [
    "PY42",
    "PY17",
    "PG7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.81,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 その他有機-0.02 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "081",
   "name": "クロムグリーン ライト ( ヒュー )",
   "hex": "#4A6937",
   "pigments": [
    "PY53",
    "PY17",
    "PBr11",
    "PG36"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.83,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 高耐光性有機/複合酸化物+0.02 その他有機-0.02 土性/酸化鉄+0.05 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "082",
   "name": "クロムグリーン ペール ( ヒュー )",
   "hex": "#A9AD38",
   "pigments": [
    "PY53",
    "PG17",
    "PY14"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 高耐光性有機/複合酸化物+0.02 土性/酸化鉄+0.05 その他有機-0.02 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "083",
   "name": "オリエンタルグリーン",
   "hex": "#252622",
   "pigments": [
    "PG7"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.1,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "084",
   "name": "ジャングルグリーン",
   "hex": "#2A412E",
   "pigments": [
    "PG36"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.1,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "085",
   "name": "サップグリーン",
   "hex": "#2C3D27",
   "pigments": [
    "PY100",
    "PY83",
    "PG7",
    "PB15:3"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.08,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 その他有機-0.02 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "086",
   "name": "オリーブグリーン",
   "hex": "#533A26",
   "pigments": [
    "PY100",
    "PBk9",
    "PG7",
    "PBr25"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.12,
   "tinting": 0.95,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 その他有機-0.02 黒顔料+0.04 フタロシアニン-0.10 / tinting: フタロシアニン",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "087",
   "name": "オリーブグリーン ライト",
   "hex": "#9C8549",
   "pigments": [
    "PY110",
    "PW6",
    "PG8"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.56,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 高耐光性有機/複合酸化物+0.02 白顔料+0.08 その他有機-0.02 / tinting: 高耐光性有機/複合酸化物+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "088",
   "name": "グラスグリーン",
   "hex": "#679D51",
   "pigments": [
    "PG17",
    "PY35"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.59,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 土性/酸化鉄+0.05 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "089",
   "name": "モスグリーン",
   "hex": "#51A076",
   "pigments": [
    "PG17",
    "PW6",
    "PY184"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 5,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 白顔料+0.08 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "090",
   "name": "ベールコンポーゼ",
   "hex": "#74C08B",
   "pigments": [
    "PY53",
    "PW6",
    "PY42",
    "PB15:3",
    "PG36"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｃ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 高耐光性有機/複合酸化物+0.02 白顔料+0.08 土性/酸化鉄+0.05 フタロシアニン-0.10 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "091",
   "name": "ミストグリーン",
   "hex": "#97BDB1",
   "pigments": [
    "PW6",
    "PG17",
    "PB28"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.5,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 コバルト系無機+0.03 / tinting: コバルト系無機+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "092",
   "name": "チタニウムコバルトグリーン",
   "hex": "#769663",
   "pigments": [
    "PG50"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｄ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.91,
   "tinting": 0.55,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 コバルト系無機+0.03 / tinting: コバルト系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "111",
   "name": "カドミウムイエロー オレンジ",
   "hex": "#F9A71C",
   "pigments": [
    "PY35",
    "PO20"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "112",
   "name": "カドミウムイエロー ディープ",
   "hex": "#FFC51B",
   "pigments": [
    "PY35",
    "PO20"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "113",
   "name": "カドミウムイエロー",
   "hex": "#FFCF19",
   "pigments": [
    "PY35"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "114",
   "name": "カドミウムイエロー ライト",
   "hex": "#FFE10F",
   "pigments": [
    "PY35"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "115",
   "name": "カドミウムイエロー ペール",
   "hex": "#FFE702",
   "pigments": [
    "PY35"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "116",
   "name": "カドミウムイエロー レモン",
   "hex": "#FFE954",
   "pigments": [
    "PY35"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "117",
   "name": "オーレオリン",
   "hex": "#EACC1C",
   "pigments": [
    "PY40"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "G",
   "lightfastness": 4,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "118",
   "name": "プライムイエロー オレンジ",
   "hex": "#FBAC1E",
   "pigments": [
    "PY184",
    "PO62"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.5,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "119",
   "name": "プライムイエロー ディープ",
   "hex": "#FDC11A",
   "pigments": [
    "PY184",
    "PY110"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.9,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "120",
   "name": "プライムイエロー ライト",
   "hex": "#FFCF19",
   "pigments": [
    "PY184",
    "PY110"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.9,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "121",
   "name": "プライムイエロー レモン",
   "hex": "#FFEE31",
   "pigments": [
    "PY184"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.9,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "122",
   "name": "パーマネントイエロー オレンジ",
   "hex": "#F69421",
   "pigments": [
    "PY3",
    "PY14",
    "PO16"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "123",
   "name": "パーマネントイエロー ディープ",
   "hex": "#FBBD1C",
   "pigments": [
    "PY14",
    "PY3",
    "PO16"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "124",
   "name": "パーマネントイエロー ライト",
   "hex": "#FFE409",
   "pigments": [
    "PY14"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "125",
   "name": "パーマネントイエロー レモン",
   "hex": "#FFD217",
   "pigments": [
    "PY3"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "126",
   "name": "クロムイエロー オレンジ (ヒュー)",
   "hex": "#E25F29",
   "pigments": [
    "PO16",
    "PY42",
    "PY53"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 その他有機-0.02 土性/酸化鉄+0.05 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "127",
   "name": "クロムイエロー ディープ ( ヒュー )",
   "hex": "#E7C61F",
   "pigments": [
    "PY53",
    "PY14",
    "PY42",
    "PO16"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 高耐光性有機/複合酸化物+0.02 その他有機-0.02 土性/酸化鉄+0.05 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "128",
   "name": "クロムイエロー ライト ( ヒュー )",
   "hex": "#E2D023",
   "pigments": [
    "PY53",
    "PY14",
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 高耐光性有機/複合酸化物+0.02 その他有機-0.02 土性/酸化鉄+0.05 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "129",
   "name": "レモンイエロー ディープ",
   "hex": "#FFDC71",
   "pigments": [
    "PY53",
    "PW6",
    "PY3",
    "PY154"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.96,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 高耐光性有機/複合酸化物+0.02 白顔料+0.08 その他有機-0.02 / tinting: 高耐光性有機/複合酸化物+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "130",
   "name": "レモンイエロー ペール",
   "hex": "#FFE18C",
   "pigments": [
    "PW6",
    "PY53",
    "PY3",
    "PY154"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.96,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 高耐光性有機/複合酸化物+0.02 その他有機-0.02 / tinting: 高耐光性有機/複合酸化物+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "131",
   "name": "ジョンブリアン No.1",
   "hex": "#FAC492",
   "pigments": [
    "PW6",
    "PR242",
    "PY83"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.65,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 その他有機-0.02 / tinting: その他有機+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "132",
   "name": "ジョンブリアン No.2",
   "hex": "#FFD261",
   "pigments": [
    "PW6",
    "PY110",
    "PR242"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.96,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 高耐光性有機/複合酸化物+0.02 その他有機-0.02 / tinting: 高耐光性有機/複合酸化物+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "133",
   "name": "ジョンブリアン No.3",
   "hex": "#FFE177",
   "pigments": [
    "PW6",
    "PY110",
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 高耐光性有機/複合酸化物+0.02 土性/酸化鉄+0.05 / tinting: 高耐光性有機/複合酸化物+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "134",
   "name": "アイボリーホワイト",
   "hex": "#FFF6DD",
   "pigments": [
    "PW6",
    "PY53",
    "PY35"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 高耐光性有機/複合酸化物+0.02 カドミウム/朱系無機+0.06 / tinting: 高耐光性有機/複合酸化物+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "135",
   "name": "ネープルスイエロー",
   "hex": "#F7DB9E",
   "pigments": [
    "PW6",
    "PY53",
    "PY110"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "136",
   "name": "ネープルスイエロー フレンチ",
   "hex": "#EFAC79",
   "pigments": [
    "PW6",
    "PR101",
    "PY97",
    "PY83"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.65,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 その他有機-0.02 / tinting: その他有機+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "137",
   "name": "ベージュ",
   "hex": "#DDB19C",
   "pigments": [
    "PW6",
    "PBr7",
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 / tinting: 白顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "138",
   "name": "ピンクベージュ",
   "hex": "#F7D0BD",
   "pigments": [
    "PW6",
    "PBr11",
    "PBr7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 / tinting: 白顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "139",
   "name": "イエローオーカー",
   "hex": "#BA7238",
   "pigments": [
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "140",
   "name": "イエローオーカー ライト",
   "hex": "#B67633",
   "pigments": [
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "141",
   "name": "ナチュラルオーカー",
   "hex": "#AB6432",
   "pigments": [
    "PY42",
    "PBr11",
    "PG17"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.53,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "142",
   "name": "ナチュラルオーカー ライト",
   "hex": "#CB8030",
   "pigments": [
    "PY42",
    "PG17"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 5,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.53,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "143",
   "name": "ゴールドオーカー",
   "hex": "#A75B32",
   "pigments": [
    "PY42",
    "PBr11"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.53,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "144",
   "name": "インディアンイエロー",
   "hex": "#DD5728",
   "pigments": [
    "PY100",
    "PBr25",
    "PBk9"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.22,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 その他有機-0.02 黒顔料+0.04 / tinting: 黒顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "145",
   "name": "チタニウムイエロー",
   "hex": "#FFF592",
   "pigments": [
    "PY53"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｃ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.9,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "161",
   "name": "カドミウムレッド パープル",
   "hex": "#B2272D",
   "pigments": [
    "PR108"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "162",
   "name": "カドミウムレッド ディープ",
   "hex": "#CC293A",
   "pigments": [
    "PR108"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "163",
   "name": "カドミウムレッド",
   "hex": "#DF2334",
   "pigments": [
    "PR108"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "164",
   "name": "カドミウムレッド ライト",
   "hex": "#EB3329",
   "pigments": [
    "PR108",
    "PO20"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "165",
   "name": "カドミウムレッド オレンジ",
   "hex": "#F69422",
   "pigments": [
    "PO20",
    "PR108"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "166",
   "name": "バーミリオン",
   "hex": "#C6272C",
   "pigments": [
    "PR106"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｈ",
   "lightfastness": 3,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "167",
   "name": "バーミリオン ( ヒュー )",
   "hex": "#D03C2D",
   "pigments": [
    "PR48:1",
    "PR48:3",
    "PO16"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 2,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "168",
   "name": "フレンチバーミリオン",
   "hex": "#DE8028",
   "pigments": [
    "PR106"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｈ",
   "lightfastness": 3,
   "dryingDays": 6,
   "dryingDaysEstimated": null,
   "hiding": 0.94,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 カドミウム/朱系無機+0.06 / tinting: カドミウム/朱系無機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "169",
   "name": "プライムレッド ディープ",
   "hex": "#AD292E",
   "pigments": [
    "PR177",
    "PR254"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.44,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 キナクリドン/レーキ系有機-0.06 高耐光性有機/複合酸化物+0.02 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "170",
   "name": "プライムレッド",
   "hex": "#CD262B",
   "pigments": [
    "PR254"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.5,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "171",
   "name": "プライムレッド ライト",
   "hex": "#DD2629",
   "pigments": [
    "PR254",
    "PO62"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｅ",
   "lightfastness": 5,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.5,
   "tinting": 0.75,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "172",
   "name": "クリムソンレーキ",
   "hex": "#5B161B",
   "pigments": [
    "PR177",
    "PR144"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.12,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 キナクリドン/レーキ系有機-0.06 その他有機-0.02 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "173",
   "name": "アリザリンクリムソン",
   "hex": "#6A1A1F",
   "pigments": [
    "PR83",
    "PR177"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.14,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "174",
   "name": "ローズマダー",
   "hex": "#A92A33",
   "pigments": [
    "PR187"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.18,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "175",
   "name": "ピンクマダー",
   "hex": "#DF3B42",
   "pigments": [
    "PV19",
    "PR83",
    "PR177",
    "PY100"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.12,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 キナクリドン/レーキ系有機-0.06 その他有機-0.02 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "176",
   "name": "キナクリドンローズ",
   "hex": "#CE2D3A",
   "pigments": [
    "PR209"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.14,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "177",
   "name": "ペリレンレッド",
   "hex": "#B92E3A",
   "pigments": [
    "PR149"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｅ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.14,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "178",
   "name": "ピオニーレッド",
   "hex": "#895635",
   "pigments": [
    "PR185"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.18,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "179",
   "name": "ブライトレッド",
   "hex": "#AD6337",
   "pigments": [
    "PR170"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "180",
   "name": "ピュアレッド",
   "hex": "#D2242A",
   "pigments": [
    "PR170"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.46,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "181",
   "name": "スカーレットレーキ",
   "hex": "#E16D28",
   "pigments": [
    "PR48:1",
    "PO34"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.86,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "182",
   "name": "チャペルローズ",
   "hex": "#F17B5F",
   "pigments": [
    "PW6",
    "PR242",
    "PY110"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.96,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 その他有機-0.02 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "183",
   "name": "コーラルレッド",
   "hex": "#F19063",
   "pigments": [
    "PW6",
    "PR242",
    "PY110"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.96,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 その他有機-0.02 高耐光性有機/複合酸化物+0.02 / tinting: 高耐光性有機/複合酸化物+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "184",
   "name": "ローズピンク",
   "hex": "#DE2A42",
   "pigments": [
    "PV19",
    "PW6"
   ],
   "pigmentUnknown": true,
   "transparency": "半透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.5,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 キナクリドン/レーキ系有機-0.06 白顔料+0.08 / tinting: キナクリドン/レーキ系有機+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "185",
   "name": "オーロラピンク",
   "hex": "#EB5464",
   "pigments": [
    "PR122"
   ],
   "pigmentUnknown": true,
   "transparency": "透明",
   "series": "Ｃ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.14,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "186",
   "name": "ルミナスレッド",
   "hex": "#EE6B42",
   "pigments": [],
   "pigmentUnknown": true,
   "transparency": "半透明",
   "series": "Ｄ",
   "lightfastness": 2,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.43,
   "tinting": 0.6,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 顔料非公開(蛍光系と推定)-0.05 / tinting: 顔料非公開のため中位推定",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "187",
   "name": "ルミナスピンク",
   "hex": "#F4987C",
   "pigments": [
    "PW6"
   ],
   "pigmentUnknown": true,
   "transparency": "半透明",
   "series": "Ｄ",
   "lightfastness": 2,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.56,
   "tinting": 0.5,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 白顔料+0.08 / tinting: 白顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "188",
   "name": "フレッシュピンク",
   "hex": "#F080A4",
   "pigments": [
    "PW6"
   ],
   "pigmentUnknown": true,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 2,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.96,
   "tinting": 0.5,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 / tinting: 白顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "201",
   "name": "ライトレッド",
   "hex": "#8C3C2A",
   "pigments": [
    "PR101"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "202",
   "name": "テラローザ",
   "hex": "#964132",
   "pigments": [
    "PR101",
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "203",
   "name": "ベネチアンレッド",
   "hex": "#853126",
   "pigments": [
    "PR101"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "204",
   "name": "ローシェンナ",
   "hex": "#98522F",
   "pigments": [
    "PY42",
    "PBr7"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.53,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "205",
   "name": "ローシェンナ トランス",
   "hex": "#9C522E",
   "pigments": [
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.25,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "206",
   "name": "バーントシェンナ",
   "hex": "#4C3630",
   "pigments": [
    "PBr7",
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.53,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "207",
   "name": "バーントシェンナ トランス",
   "hex": "#572927",
   "pigments": [
    "PR101"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.25,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "208",
   "name": "ローアンバー",
   "hex": "#393532",
   "pigments": [
    "PBr7"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.53,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "209",
   "name": "バーントアンバー",
   "hex": "#3E3838",
   "pigments": [
    "PBr7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "210",
   "name": "バンダイクブラウン",
   "hex": "#5E4340",
   "pigments": [
    "PR101",
    "PBk9",
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 4,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.57,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 土性/酸化鉄+0.05 黒顔料+0.04 / tinting: 黒顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "211",
   "name": "セピア",
   "hex": "#352927",
   "pigments": [
    "PBr7",
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.57,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 土性/酸化鉄+0.05 黒顔料+0.04 / tinting: 黒顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "212",
   "name": "マルスブラウン",
   "hex": "#4D3633",
   "pigments": [
    "PR101",
    "PBr7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｂ",
   "lightfastness": 5,
   "dryingDays": 2,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "213",
   "name": "クラシックアンバー",
   "hex": "#5D4C3E",
   "pigments": [
    "PG17",
    "PBr7",
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ｃ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.93,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 土性/酸化鉄+0.05 / tinting: 土性/酸化鉄",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "214",
   "name": "イタリアンピンク",
   "hex": "#E76D28",
   "pigments": [
    "PY100",
    "PBk9",
    "PBr25"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.22,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 その他有機-0.02 黒顔料+0.04 / tinting: 黒顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "215",
   "name": "ブラウンピンク",
   "hex": "#562F1F",
   "pigments": [
    "PY100",
    "PR83",
    "PBk9"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "C",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.16,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 その他有機-0.02 キナクリドン/レーキ系有機-0.06 黒顔料+0.04 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "216",
   "name": "ブラウンマダー",
   "hex": "#511819",
   "pigments": [
    "PY100",
    "PR83",
    "PBr25"
   ],
   "pigmentUnknown": false,
   "transparency": "透明",
   "series": "Ｂ",
   "lightfastness": 3,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.12,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 その他有機-0.02 キナクリドン/レーキ系有機-0.06 / tinting: キナクリドン/レーキ系有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "231",
   "name": "モノクロームクール No.1",
   "hex": "#5B5F61",
   "pigments": [
    "PW1",
    "PBr7",
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "C",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 黒顔料+0.04 / tinting: 黒顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "232",
   "name": "モノクロームクール No.2",
   "hex": "#959FA7",
   "pigments": [
    "PW1",
    "PBr7",
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "C",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 黒顔料+0.04 / tinting: 黒顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "233",
   "name": "モノクロームウォーム No.1",
   "hex": "#A38F6B",
   "pigments": [
    "PW1",
    "PBk9",
    "PY42",
    "PBr7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "C",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 黒顔料+0.04 土性/酸化鉄+0.05 / tinting: 黒顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "234",
   "name": "モノクロームウォーム No.2",
   "hex": "#A79576",
   "pigments": [
    "PW1",
    "PBk9",
    "PY42",
    "PBr7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "C",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 黒顔料+0.04 土性/酸化鉄+0.05 / tinting: 黒顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "235",
   "name": "バイオレットグレー No.1",
   "hex": "#7197CD",
   "pigments": [
    "PW6",
    "PV23",
    "PB15:3"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.8,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 キナクリドン/レーキ系有機-0.06 フタロシアニン-0.10 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "236",
   "name": "バイオレットグレー No.2",
   "hex": "#8DA2D1",
   "pigments": [
    "PW6",
    "PV23",
    "PB15:3",
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.84,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 キナクリドン/レーキ系有機-0.06 フタロシアニン-0.10 黒顔料+0.04 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "237",
   "name": "バイオレットグレー No.3",
   "hex": "#C5CDE7",
   "pigments": [
    "PW6",
    "PV23",
    "PB15:3"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.8,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 キナクリドン/レーキ系有機-0.06 フタロシアニン-0.10 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "238",
   "name": "ブルーグレー No.1",
   "hex": "#445362",
   "pigments": [
    "PW6",
    "PB29",
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.96,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 ウルトラマリン-0.04 黒顔料+0.04 / tinting: 黒顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "239",
   "name": "ブルーグレー No.2",
   "hex": "#3DA8CE",
   "pigments": [
    "PW6",
    "PB29",
    "PG7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.82,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 ウルトラマリン-0.04 フタロシアニン-0.10 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "240",
   "name": "グリーングレー No.1",
   "hex": "#476233",
   "pigments": [
    "PG7",
    "PY42",
    "PW6",
    "PR101"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.91,
   "tinting": 0.9,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 フタロシアニン-0.10 土性/酸化鉄+0.05 白顔料+0.08 / tinting: フタロシアニン+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "241",
   "name": "グリーングレー No.2",
   "hex": "#71986F",
   "pigments": [
    "PW6",
    "PG17"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 / tinting: 白顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "242",
   "name": "イエローグレー No.1",
   "hex": "#A17355",
   "pigments": [
    "PW6",
    "PY42",
    "PBr7",
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 黒顔料+0.04 / tinting: 黒顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "243",
   "name": "イエローグレー No.2",
   "hex": "#D5A96B",
   "pigments": [
    "PW6",
    "PY42",
    "PG17"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 / tinting: 白顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "244",
   "name": "ローズグレー No.1",
   "hex": "#7E4245",
   "pigments": [
    "PW6",
    "PBr7",
    "PR101",
    "PR144"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.65,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 その他有機-0.02 / tinting: その他有機+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "245",
   "name": "ローズグレー No.2",
   "hex": "#D77A61",
   "pigments": [
    "PW6",
    "PR101",
    "PY42"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 3,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.45,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 土性/酸化鉄+0.05 / tinting: 白顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "246",
   "name": "グレーオブグレー No.1",
   "hex": "#6C767C",
   "pigments": [
    "PW6",
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 黒顔料+0.04 / tinting: 黒顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "247",
   "name": "グレーオブグレー No.2",
   "hex": "#CAD1CD",
   "pigments": [
    "PW6",
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 4,
   "dryingDays": 4,
   "dryingDaysEstimated": null,
   "hiding": 0.98,
   "tinting": 0.8,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 白顔料+0.08 黒顔料+0.04 / tinting: 黒顔料+白混入で-0.05",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "248",
   "name": "ペインズグレー",
   "hex": "#37393D",
   "pigments": [
    "PB29",
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.48,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 ウルトラマリン-0.04 黒顔料+0.04 / tinting: 黒顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "249",
   "name": "デービスグレー DAVY’S",
   "hex": "#45423F",
   "pigments": [
    "PBr9",
    "PG8"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 4,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.51,
   "tinting": 0.7,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 土性/酸化鉄+0.05 その他有機-0.02 / tinting: その他有機",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "261",
   "name": "アイボリーブラック",
   "hex": "#2A2828",
   "pigments": [
    "PBk9",
    "PBk6"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.92,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 黒顔料+0.04 / tinting: 黒顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "262",
   "name": "ピーチブラック",
   "hex": "#242424",
   "pigments": [
    "PBk7",
    "PB27"
   ],
   "pigmentUnknown": false,
   "transparency": "半透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.5,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「半透明」基準0.48 黒顔料+0.04 その他有機-0.02 / tinting: 黒顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "263",
   "name": "ランプブラック",
   "hex": "#323534",
   "pigments": [
    "PBk7"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.92,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 黒顔料+0.04 / tinting: 黒顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "264",
   "name": "マルスブラック",
   "hex": "#343533",
   "pigments": [
    "PBk11"
   ],
   "pigmentUnknown": false,
   "transparency": "不透明",
   "series": "Ａ",
   "lightfastness": 5,
   "dryingDays": 3,
   "dryingDaysEstimated": null,
   "hiding": 0.92,
   "tinting": 0.85,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「不透明」基準0.88 黒顔料+0.04 / tinting: 黒顔料",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   }
  },
  {
   "code": "322",
   "name": "ルミナスグリーン ライト",
   "hex": "#A8CE38",
   "pigments": [],
   "pigmentUnknown": true,
   "transparency": "透明",
   "series": "Ｄ",
   "lightfastness": 2,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.15,
   "tinting": 0.6,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 顔料非公開(蛍光系と推定)-0.05 / tinting: 顔料非公開のため中位推定",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "331",
   "name": "ルミナスオレンジ",
   "hex": "#F8A045",
   "pigments": [],
   "pigmentUnknown": true,
   "transparency": "透明",
   "series": "Ｄ",
   "lightfastness": 2,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.15,
   "tinting": 0.6,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 顔料非公開(蛍光系と推定)-0.05 / tinting: 顔料非公開のため中位推定",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "332",
   "name": "ルミナスイエロー ディープ",
   "hex": "#FECA0F",
   "pigments": [],
   "pigmentUnknown": true,
   "transparency": "透明",
   "series": "Ｄ",
   "lightfastness": 2,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.15,
   "tinting": 0.6,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 顔料非公開(蛍光系と推定)-0.05 / tinting: 顔料非公開のため中位推定",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  },
  {
   "code": "335",
   "name": "ルミナスレモン",
   "hex": "#FFF200",
   "pigments": [],
   "pigmentUnknown": true,
   "transparency": "透明",
   "series": "Ｄ",
   "lightfastness": 2,
   "dryingDays": 5,
   "dryingDaysEstimated": null,
   "hiding": 0.15,
   "tinting": 0.6,
   "estimated": true,
   "estimateBasis": "hiding: 透明性「透明」基準0.20 顔料非公開(蛍光系と推定)-0.05 / tinting: 顔料非公開のため中位推定",
   "source": {
    "hex": "クサカベ公式カラーチャート2025(k_oil_colour_chart_202504.pdf)色見本から抽出。印刷用画像由来のため実物とは差がある",
    "transparency": "公式チャート色見本ページの品番ブロック表記をbbox.xml座標で対応付け(p3/p4は同一内容の複製で一致確認)",
    "dryingDays": "公式チャート詳細表の乾燥日数欄(0.2mm厚・室温・指触乾燥の平均日数)をbbox.xml座標で対応付け",
    "pigment": "公式チャート詳細表の使用顔料名(C.I.Name)欄",
    "hidingTinting": "推定値。透明性基準値+顔料種別補正(estimateBasis参照)。実測ではない"
   },
   "pigmentNote": "メラミン系顔料を含む。C.I.Nameは公式にN/A（2026-12-31点検）。"
  }
 ],
 "pigments": {
  "N/A": {
   "products": [
    "003",
    "006",
    "032",
    "037",
    "040",
    "184",
    "185",
    "186",
    "187",
    "188",
    "322",
    "331",
    "332",
    "335"
   ],
   "count": 14
  },
  "PB15": {
   "products": [
    "025",
    "029",
    "034",
    "071",
    "072"
   ],
   "count": 5
  },
  "PB15:3": {
   "products": [
    "032",
    "035",
    "036",
    "038",
    "039",
    "040",
    "085",
    "090",
    "235",
    "236",
    "237"
   ],
   "count": 11
  },
  "PB27": {
   "products": [
    "029",
    "033",
    "262"
   ],
   "count": 3
  },
  "PB28": {
   "products": [
    "023",
    "024",
    "030",
    "031",
    "041",
    "042",
    "091"
   ],
   "count": 7
  },
  "PB29": {
   "products": [
    "006",
    "021",
    "022",
    "025",
    "039",
    "238",
    "239",
    "248"
   ],
   "count": 8
  },
  "PB35": {
   "products": [
    "028"
   ],
   "count": 1
  },
  "PB36": {
   "products": [
    "026",
    "027",
    "031"
   ],
   "count": 3
  },
  "PBk11": {
   "products": [
    "264"
   ],
   "count": 1
  },
  "PBk6": {
   "products": [
    "261"
   ],
   "count": 1
  },
  "PBk7": {
   "products": [
    "034",
    "211",
    "231",
    "232",
    "236",
    "238",
    "242",
    "246",
    "247",
    "248",
    "262",
    "263"
   ],
   "count": 12
  },
  "PBk9": {
   "products": [
    "086",
    "144",
    "210",
    "214",
    "215",
    "233",
    "234",
    "261"
   ],
   "count": 8
  },
  "PBr11": {
   "products": [
    "081",
    "138",
    "141",
    "143"
   ],
   "count": 4
  },
  "PBr25": {
   "products": [
    "086",
    "144",
    "214",
    "216"
   ],
   "count": 4
  },
  "PBr7": {
   "products": [
    "078",
    "137",
    "138",
    "204",
    "206",
    "208",
    "209",
    "211",
    "212",
    "213",
    "231",
    "232",
    "233",
    "234",
    "242",
    "244"
   ],
   "count": 16
  },
  "PBr9": {
   "products": [
    "249"
   ],
   "count": 1
  },
  "PG17": {
   "products": [
    "063",
    "078",
    "082",
    "088",
    "089",
    "091",
    "141",
    "142",
    "213",
    "241",
    "243"
   ],
   "count": 11
  },
  "PG18": {
   "products": [
    "061",
    "064",
    "065",
    "066",
    "067"
   ],
   "count": 5
  },
  "PG19": {
   "products": [
    "030",
    "068",
    "069",
    "070"
   ],
   "count": 4
  },
  "PG23": {
   "products": [
    "079"
   ],
   "count": 1
  },
  "PG36": {
   "products": [
    "031",
    "032",
    "077",
    "081",
    "084",
    "090"
   ],
   "count": 6
  },
  "PG50": {
   "products": [
    "092"
   ],
   "count": 1
  },
  "PG7": {
   "products": [
    "036",
    "038",
    "062",
    "072",
    "073",
    "074",
    "076",
    "080",
    "083",
    "085",
    "086",
    "239",
    "240"
   ],
   "count": 13
  },
  "PG8": {
   "products": [
    "087",
    "249"
   ],
   "count": 2
  },
  "PO16": {
   "products": [
    "122",
    "123",
    "126",
    "127",
    "167"
   ],
   "count": 5
  },
  "PO20": {
   "products": [
    "111",
    "112",
    "164",
    "165"
   ],
   "count": 4
  },
  "PO34": {
   "products": [
    "181"
   ],
   "count": 1
  },
  "PO62": {
   "products": [
    "118",
    "171"
   ],
   "count": 2
  },
  "PR101": {
   "products": [
    "012",
    "136",
    "201",
    "202",
    "203",
    "207",
    "210",
    "212",
    "240",
    "244",
    "245"
   ],
   "count": 11
  },
  "PR106": {
   "products": [
    "166",
    "168"
   ],
   "count": 2
  },
  "PR108": {
   "products": [
    "161",
    "162",
    "163",
    "164",
    "165"
   ],
   "count": 5
  },
  "PR122": {
   "products": [
    "003",
    "008",
    "009",
    "010",
    "185"
   ],
   "count": 5
  },
  "PR144": {
   "products": [
    "172",
    "244"
   ],
   "count": 2
  },
  "PR149": {
   "products": [
    "177"
   ],
   "count": 1
  },
  "PR170": {
   "products": [
    "179",
    "180"
   ],
   "count": 2
  },
  "PR177": {
   "products": [
    "010",
    "011",
    "169",
    "172",
    "173",
    "175"
   ],
   "count": 6
  },
  "PR185": {
   "products": [
    "178"
   ],
   "count": 1
  },
  "PR187": {
   "products": [
    "174"
   ],
   "count": 1
  },
  "PR209": {
   "products": [
    "176"
   ],
   "count": 1
  },
  "PR242": {
   "products": [
    "131",
    "132",
    "182",
    "183"
   ],
   "count": 4
  },
  "PR254": {
   "products": [
    "169",
    "170",
    "171"
   ],
   "count": 3
  },
  "PR48:1": {
   "products": [
    "167",
    "181"
   ],
   "count": 2
  },
  "PR48:3": {
   "products": [
    "167"
   ],
   "count": 1
  },
  "PR83": {
   "products": [
    "173",
    "175",
    "215",
    "216"
   ],
   "count": 4
  },
  "PV14": {
   "products": [
    "001",
    "004"
   ],
   "count": 2
  },
  "PV16": {
   "products": [
    "005"
   ],
   "count": 1
  },
  "PV19": {
   "products": [
    "175",
    "184"
   ],
   "count": 2
  },
  "PV23": {
   "products": [
    "003",
    "007",
    "009",
    "010",
    "011",
    "235",
    "236",
    "237"
   ],
   "count": 8
  },
  "PV47": {
   "products": [
    "002"
   ],
   "count": 1
  },
  "PW1": {
   "products": [
    "231",
    "232",
    "233",
    "234"
   ],
   "count": 4
  },
  "PW6": {
   "products": [
    "003",
    "009",
    "025",
    "029",
    "032",
    "037",
    "038",
    "039",
    "040",
    "041",
    "076",
    "077",
    "087",
    "089",
    "090",
    "091",
    "129",
    "130",
    "131",
    "132",
    "133",
    "134",
    "135",
    "136",
    "137",
    "138",
    "182",
    "183",
    "184",
    "187",
    "188",
    "235",
    "236",
    "237",
    "238",
    "239",
    "240",
    "241",
    "242",
    "243",
    "244",
    "245",
    "246",
    "247"
   ],
   "count": 44
  },
  "PY100": {
   "products": [
    "085",
    "086",
    "144",
    "175",
    "214",
    "215",
    "216"
   ],
   "count": 7
  },
  "PY110": {
   "products": [
    "087",
    "119",
    "120",
    "132",
    "133",
    "135",
    "182",
    "183"
   ],
   "count": 8
  },
  "PY14": {
   "products": [
    "071",
    "072",
    "073",
    "074",
    "082",
    "122",
    "123",
    "124",
    "127",
    "128"
   ],
   "count": 10
  },
  "PY154": {
   "products": [
    "077",
    "129",
    "130"
   ],
   "count": 3
  },
  "PY17": {
   "products": [
    "080",
    "081"
   ],
   "count": 2
  },
  "PY184": {
   "products": [
    "089",
    "118",
    "119",
    "120",
    "121"
   ],
   "count": 5
  },
  "PY3": {
   "products": [
    "076",
    "122",
    "123",
    "125",
    "129",
    "130"
   ],
   "count": 6
  },
  "PY35": {
   "products": [
    "064",
    "065",
    "066",
    "067",
    "088",
    "111",
    "112",
    "113",
    "114",
    "115",
    "116",
    "134"
   ],
   "count": 12
  },
  "PY40": {
   "products": [
    "117"
   ],
   "count": 1
  },
  "PY42": {
   "products": [
    "062",
    "078",
    "080",
    "090",
    "126",
    "127",
    "128",
    "133",
    "137",
    "139",
    "140",
    "141",
    "142",
    "143",
    "202",
    "204",
    "205",
    "206",
    "210",
    "213",
    "233",
    "234",
    "240",
    "242",
    "243",
    "245"
   ],
   "count": 26
  },
  "PY53": {
   "products": [
    "073",
    "074",
    "081",
    "082",
    "090",
    "126",
    "127",
    "128",
    "129",
    "130",
    "134",
    "135",
    "145"
   ],
   "count": 13
  },
  "PY83": {
   "products": [
    "085",
    "131",
    "136"
   ],
   "count": 3
  },
  "PY97": {
   "products": [
    "136"
   ],
   "count": 1
  }
 }
};
  global.Kusakabe171 = data;
  if (typeof module !== 'undefined' && module.exports) { module.exports = data; }
})(typeof window !== 'undefined' ? window : globalThis);
