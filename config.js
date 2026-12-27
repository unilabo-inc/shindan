// ===== UNILABO 診断アプリ 設定 =====
// ここだけ書き換えれば動きます。
window.UNILABO_CONFIG = {
  // GASをウェブアプリとしてデプロイしたURL（…/exec）。空のままだとデモモード（保存・予約は送信されません）
  API_URL: "",

  // 配色："lemon"（レモン×グレー）／"teal"（ティール×ネイビー）／"nuance"（ラベンダー系ニュアンス）／"lemongray"（黄色×グレーのニュアンス）。URL末尾に ?theme=teal を付けても試せます
  THEME: "lemongray",

  // 社畜アニマル診断（shachiku.html）のGASのURL（…/exec）。質問・動物・案内先・ログはこのGASのスプレッドシートで管理
  ANIMAL_API_URL: "https://script.google.com/macros/s/AKfycbzfFhDayP1He03vXorvU4b6gvCdl55lVrhZXppeu0UoT8ho7cc9gbtqZkW9X1OsSkaofQ/exec",

  // 公式LINEの友だち追加・トークURL
  LINE_URL: "https://lin.ee/LcmQhiH",

  // YouTube再生リストURL
  YOUTUBE_PLAYLIST_URL: "https://www.youtube.com/@mikipeeee",

  // 社畜フェスの申込ページURL（Peatixなど）。入れると「社畜フェス」タブから名前・メールを記録してこのページへ進みます
  // 空のままなら、カレンダーの【社畜フェス】の予定から、勉強会と同じように予約できます
  FES_URL: "",

  // 勉強会参加者LINEのリッチメニュー「資料・アーカイブ」のリンク先（Googleドライブのフォルダなど）※アプリ内では未使用・控え用
  ARCHIVE_URL: "",

  // 「自分でやるより任せたい方」の案内先（代行サービスのページなど）
  DELEGATE_URL: "",
};
