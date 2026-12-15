// ===== UNILABO 診断アプリ 設定 =====
// ここだけ書き換えれば動きます。
window.UNILABO_CONFIG = {
  // GASをウェブアプリとしてデプロイしたURL（…/exec）。空のままだとデモモード（保存・予約は送信されません）
  API_URL: "https://script.google.com/macros/s/AKfycbzBPUtkzY3aTjsvYkkaibbPbBl8vmjJFNJ3ajbgMQWAbzbrBOOnGJE9ZvHPW0SHVI0zAg/exec",

  // 配色："lemon"（レモン×グレー）／"teal"（ティール×ネイビー）／"nuance"（ラベンダー系ニュアンス）／"lemongray"（黄色×グレーのニュアンス）。URL末尾に ?theme=teal を付けても試せます
  THEME: "lemongray",

  // 公式LINEの友だち追加・トークURL
  LINE_URL: "https://lin.ee/WZs5Og5",

  // YouTube再生リストURL
  YOUTUBE_PLAYLIST_URL: "https://www.youtube.com/@mikipeeee",

  // 個別面談（勉強会参加者限定 #/interview）の予約スケジュールURL（空なら開催枠「個別面談」から予約）
  INTERVIEW_BOOKING_URL: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ0NOzfbWmq4qGoi5dmLWj9gRq4DQ_qjkrLmgfaueU1ItTJ68sXCGZC36fDW6jwpmKTzjZj0Cjkz",

  // 勉強会参加者LINEのリッチメニュー「資料・アーカイブ」のリンク先（Googleドライブのフォルダなど）※アプリ内では未使用・控え用
  ARCHIVE_URL: "https://drive.google.com/drive/folders/1-QaQgyafIOzoN4r2WHoXYUIUOSDo8CEE",

  // 「自分でやるより任せたい方」の案内先（代行サービスのページなど）
  DELEGATE_URL: "",
};
