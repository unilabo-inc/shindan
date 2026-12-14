// ===== UNILABO 診断アプリ 設定 =====
// ここだけ書き換えれば動きます。
window.UNILABO_CONFIG = {
  // GASをウェブアプリとしてデプロイしたURL（…/exec）。空のままだとデモモード（保存・予約は送信されません）
  API_URL: "",

  // 配色："lemon"（レモンイエロー×グレー）／"teal"（ティール×ネイビー）。URL末尾に ?theme=teal を付けても試せます
  THEME: "lemon",

  // 公式LINEの友だち追加・トークURL
  LINE_URL: "https://lin.ee/XXXXXXX",

  // YouTube再生リストURL
  YOUTUBE_PLAYLIST_URL: "https://www.youtube.com/",

  // 個別面談（勉強会参加者限定 #/interview）の予約スケジュールURL（空なら開催枠「個別面談」から予約）
  INTERVIEW_BOOKING_URL: "",

  // 勉強会参加者LINEのリッチメニュー「資料・アーカイブ」のリンク先（Googleドライブのフォルダなど）※アプリ内では未使用・控え用
  ARCHIVE_URL: "",

  // 「自分でやるより任せたい方」の案内先（代行サービスのページなど）
  DELEGATE_URL: "",
};
