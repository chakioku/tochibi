/* =============================================================
   栃木県美容専門学校 — オープンキャンパス日程 単一データソース
   -------------------------------------------------------------
   ここが日程の唯一の情報源です。サイト内のどのページも
   この配列を読んで表示します。日程を変えるときはこのファイルだけ
   を直してください（ヒーロー・日程一覧・CTA・構造化データに自動反映）。

   2026-10-21: 企画室「OC追加／高3英才教育 スケジュール」（令和8年10月19日）を反映。
   11/14を追加し、11月以降の回はすべて「プレミアムレセプション（限定予約制）」。2月は未定のため未掲載。
   同資料の「高3英才教育（FAST PASSビューティークラス）」「大会種目練習会」はOCではないため載せていません。

   2026-11-24: 年間スケジュール表のため、4/19・5/24・6/21・8/18（公式サイトの開催レポート）を過去分として追加。

   2026-12-24: 公式サイト（tochibi.ac.jp）に掲載済みの 11/28・12/5・1/30・2/13・2/27 を追加。
   3/13・3/27 は公式サイトでも2月に掲載する方針のため未掲載。時間は公式と同じ 10:00〜12:00 の仮置き。

   内容は公式サイトの「OPEN CAMPUS 2026」日程表
   （https://tochibi.ac.jp/opencampus/ の img_opcamp.png）に準拠しています。
   受付は9:30から、プログラムは10:00〜12:00頃です。

   STEP4（WordPress化）では、このファイルを
   カスタム投稿タイプ「oc_schedule」に置き換え、
   同じ形の JSON を wp_localize_script() で出力すれば
   assets/js/oc.js はそのまま使えます。

   date        … YYYY-MM-DD（曜日は自動計算するので書かない）
   type        … 体験入学 / スペシャルイベント
   title       … カード見出し（その回の体験内容）
   start / end … "HH:MM"（プログラムの開始・終了。受付は reception）
   tags        … TOPの#タグ絞り込み用
   reserveUrl  … 回ごとに予約先が違う場合のみ指定。null なら reserveUrl 既定値
   status      … open / few（残席わずか）/ full（満席）/ closed（受付終了）
   note        … カードに出す補足。空でよい
   ============================================================= */
window.TOCHIBI_OC = {
  updated: "2026-12-24",
  reserveUrl: "https://r-shingaku.com/ce/form/3522/input",
  requestUrl: "https://r-shingaku.com/ce/form/3028/input",
  contactUrl: "https://tochibi.ac.jp/contact/",
  reception: "9:30",
  venue: {
    name: "栃木県美容専門学校",
    postalCode: "321-0945",
    address: "栃木県宇都宮市宿郷2-10-11",
    tel: "028-651-5210"
  },
  /* 年間スケジュール表で「日程調整中」と出す月（YYYY-MM） */
  undecided: [],
  events: [
    {
      date: "2026-04-19", type: "体験入学", title: "ヘアアレンジ・メイク",
      start: "10:00", end: "12:00", tags: ["open-campus", "tochibi", "hair", "makeup", "parent"],
      reserveUrl: null, status: "closed", note: "保護者学校説明会・奨学金説明会を同時開催"
    },
    {
      date: "2026-05-24", type: "体験入学", title: "AO入試対策講座 パーマ実習",
      start: "10:00", end: "12:00", tags: ["open-campus", "tochibi", "hair"],
      reserveUrl: null, status: "closed", note: ""
    },
    {
      date: "2026-06-21", type: "体験入学", title: "まつエク・ヘアエクステ&カット",
      start: "10:00", end: "12:00", tags: ["open-campus", "tochibi", "hair"],
      reserveUrl: null, status: "closed", note: ""
    },
    {
      date: "2026-08-18", type: "体験入学", title: "ワインディング・浴衣着付け",
      start: "10:00", end: "12:00", tags: ["open-campus", "tochibi", "hair"],
      reserveUrl: null, status: "closed", note: ""
    },
    {
      date: "2026-08-23", type: "体験入学", title: "入試対策講座 ヘアカラー",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi", "hair", "parent"],
      reserveUrl: null, status: "open",
      note: "ムラなく綺麗にカラークリームを塗ってみよう。AO入試をご検討の方を対象とした講座です"
    },
    {
      date: "2026-09-12", type: "体験入学", title: "ネイル・ワインディング",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi", "nail", "hair"],
      reserveUrl: null, status: "open",
      note: "ハンドマッサージで潤いリラックス体験"
    },
    {
      date: "2026-10-18", type: "体験入学", title: "傷メイク",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi", "makeup"],
      reserveUrl: null, status: "open",
      note: "リアルな傷をメイクでどのくらい作れるかチャレンジ"
    },
    {
      date: "2026-11-14", type: "プレミアムレセプション", title: "オープンキャンパス",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi"],
      reserveUrl: null, status: "open",
      note: "限定予約制のプレミアムレセプションです。体験内容は決まりしだいお知らせします"
    },
    {
      date: "2026-11-28", type: "体験入学", title: "ワインディング＆カット",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi", "hair"],
      reserveUrl: null, status: "closed",
      note: ""
    },
    {
      date: "2026-12-05", type: "体験入学", title: "ワインディング＆ネイル",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi", "hair", "nail"],
      reserveUrl: null, status: "closed",
      note: ""
    },
    {
      date: "2026-12-13", type: "プレミアムレセプション", title: "クリスマス レジン",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi", "nail"],
      reserveUrl: null, status: "open",
      note: "レジンでアクセサリーを作ってクリスマスを楽しもう。限定予約制です"
    },
    {
      date: "2027-01-23", type: "プレミアムレセプション", title: "ヘアエクステ&カット・ヘアアレンジ",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi", "hair"],
      reserveUrl: null, status: "open",
      note: "ヘアエクステとカットを体験してみよう。限定予約制です"
    },
    {
      date: "2027-01-30", type: "体験入学", title: "オープンキャンパス",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi"],
      reserveUrl: null, status: "open",
      note: "体験内容は決まりしだいお知らせします"
    },
    {
      date: "2027-02-13", type: "体験入学", title: "オープンキャンパス",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi"],
      reserveUrl: null, status: "open",
      note: "体験内容は決まりしだいお知らせします"
    },
    {
      date: "2027-02-27", type: "体験入学", title: "オープンキャンパス",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "tochibi"],
      reserveUrl: null, status: "open",
      note: "体験内容は決まりしだいお知らせします"
    },
    {
      date: "2027-03-06", type: "プレミアムレセプション", title: "カトリーナメイク講座",
      start: "10:00", end: "12:00",
      tags: ["open-campus", "makeup"],
      reserveUrl: null, status: "open",
      note: "メキシコ伝統文化のカトリーナメイクに挑戦してみよう。奨学金説明会も同時開催します。限定予約制です"
    }
  ]
};
