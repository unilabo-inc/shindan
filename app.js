(() => {
"use strict";
const CFG = window.UNILABO_CONFIG || {};
const API = (CFG.API_URL || "").trim();
const DEMO = !API;
const KEY = "unilabo_shindan_v1";

/* ===== コンテンツ ===== */
/* 面談前の「準備チェック」：できていることを確認する（できていなくても進める） */
const READY = [
  "この3ヶ月、週2〜3時間の「自分枠」を確保できそう",
  "「3ヶ月後こうなっていたい」を一行で書けた",
  "家族や一緒に働く人に、取り組むことを伝えられそう",
];
const QUESTIONS = [
  { q: "今いちばん近い気持ちは？", o: [
    ["時間が足りない", "A"], ["がんばっているのに空回りしている", "B"],
    ["何をがんばればいいかわからない", "C"], ["特に困っていない、もっと伸ばしたい", "OK"]]},
  { q: "予定どおりにいかなかった日は？", o: [
    ["原因を考えて次に活かす", "OK"], ["落ち込んで手が止まる", "B"],
    ["そもそも予定に入れる時間がない", "A"], ["予定の立て方がよくわからない", "C"]]},
  { q: "「3ヶ月後、これがラクになっていたい」を一行で書ける？", o: [
    ["すぐ書けるし、動き出せる", "OK"], ["書けるけど、やる時間がない", "A"],
    ["書けるけど、前も同じ目標で止まった", "B"], ["まだぼんやりしている", "C"]]},
  { q: "これまで、習慣化や仕組み化に挑戦したことは？", o: [
    ["続いているものがある", "OK"], ["始めては止まる", "B"],
    ["時間が取れず、始められない", "A"], ["何から始めればいいかわからない", "C"]]},
  { q: "うまくいかなかったとき、頭に浮かびやすいのは？", o: [
    ["「次はこうしよう」", "OK"], ["「また自分はダメだった」", "B"],
    ["「そもそも時間がないから仕方ない」", "A"], ["「何が正解なんだろう」", "C"]]},
  { q: "目標、いくつ抱えてる？", o: [
    ["1つに絞れている", "OK"], ["決めたけど、やる時間がない", "A"],
    ["3つ以上ある", "B"], ["まだ決めていない", "C"]]},
  { q: "1日の終わり、頭に浮かぶのは？", o: [
    ["明日の段取り", "OK"], ["時間が足りなかった", "A"],
    ["今日できなかったこと", "B"], ["結局、何がしたいんだろう", "C"]]},
  { q: "人に頼まれごとをしたら？", o: [
    ["調整して引き受ける", "OK"], ["全部受けて、自分の時間が消える", "A"],
    ["受けたら、完璧にしようとする", "B"], ["断っていいのかわからない", "C"]]},
  { q: "自分のための時間は、週にどれくらい？", o: [
    ["決まった枠がある", "OK"], ["空いたらやる（ほぼ空かない）", "A"],
    ["あるけど、気づくと別のことをしている", "B"], ["何に使えばいいかわからない", "C"]]},
  { q: "3ヶ月後、どうなっていたい？", o: [
    ["具体的に言える", "OK"], ["時間に余裕がほしい", "A"],
    ["がんばりが報われたい", "B"], ["やりたいことを見つけたい", "C"]]},
];
const TYPES = {
  A: { name: "時間迷子さん", color: "#FCEE4A",
       lead: "やる気は十分。足りないのは、時間と道具の“足場”だけ。",
       body: "「時間が足りない」はあなたの能力の問題ではありません。時間の置き場所がまだ決まっていないだけ。まずは自分のための枠を先に確保するところから始めましょう。" },
  B: { name: "がんばり空回りさん", color: "#FCEE4A",
       lead: "あなたはサボっていません。",
       body: "がんばる量は十分。整えるのは「方向」と「量」です。できなかった日に自分を責めるのをやめて、記録に変えるだけで、成果が見え始めるタイプです。" },
  C: { name: "もやもやスタートさん", color: "#FCEE4A",
       lead: "変わりたい気持ちは、もうある。",
       body: "何をどうしたいかがぼんやりしているのは、悪いことではありません。まずは「なぜ変わりたいのか」を一行にするところから。そこが決まると、一気に進みます。" },
};
let ROADMAP = {
  A: [
    { id: "A1", t: "1週間、時間の使い方を記録してみる", d: "まずは今の時間の使い方を知るところから。責めずに、ありのまま書き出します。", h: ["30分単位で、何をしていたかをメモ", "評価はしない。記録するだけ"], v: "" },
    { id: "A2", t: "週◯時間の「自分枠」をカレンダーに入れる", d: "空いたらやる、ではなく先に予定に入れる。これが一番効きます。", h: ["曜日と時間を決めて、繰り返し予定で登録", "最初は週2時間でOK"], v: "" },
    { id: "A3", t: "スプレッドシートとカレンダーの基本操作", d: "道具でつまずかないように、最低限の操作だけ押さえます。", h: ["動画を見ながら、一緒に手を動かす", "わからないところは勉強会で相談"], v: "" },
    { id: "A4", t: "周りの人に「3ヶ月これに使う」と伝える", d: "家族や一緒に働く人に宣言しておくと、途中で崩れにくくなります。", h: ["誰に伝えるかを決める", "伝えたらチェック"], v: "" },
    { id: "A5", t: "3ヶ月後のゴールを一行で書く", d: "「何がラクになっていたら嬉しいか」を一行に。", h: ["例：毎週金曜は18時に仕事を終えられている", "書いたら見える場所に貼る"], v: "" },
  ],
  B: [
    { id: "B1", t: "3ヶ月後のゴールを一行に絞る", d: "目標が多いほど、何も進みません。一番ラクにしたいことを1つだけ。", h: ["今の目標を全部書き出す", "3ヶ月で一番ラクにしたいものに丸を1つ"], v: "" },
    { id: "B2", t: "反省会をやめて「記録会」にする", d: "できなかったことは、責めずにデータとして残します。", h: ["できなかったことを1行で書く", "横に「なぜ」を1つだけ書く（責める言葉は禁止）"], v: "" },
    { id: "B3", t: "やめることを3つ選ぶ", d: "がんばりを足すのではなく、減らす。空いたところに大事なことが入ります。", h: ["今やっていることを全部書き出す", "やめる・減らす候補を3つ選ぶ"], v: "" },
    { id: "B4", t: "週の「自分枠」を固定する", d: "気合いではなく、カレンダーで守る時間をつくります。", h: ["曜日と時間を決めて繰り返し予定に", "その時間は他の予定を入れない"], v: "" },
    { id: "B5", t: "空回りから抜けた人の話を見て、自分版を書く", d: "先に抜けた人のビフォーアフターを見て、3ヶ月後の自分を具体的に描きます。", h: ["事例動画を見る", "「3ヶ月後の自分」を3行で書く"], v: "" },
  ],
  C: [
    { id: "C1", t: "今しんどいことを10個書き出す", d: "まずは頭の中のもやもやを外に出します。", h: ["大きいことも小さいことも全部", "10個出なくてもOK"], v: "" },
    { id: "C2", t: "「変わりたい理由」を一行にする", d: "しんどいことがなくなったら、何ができる？を考えると見えてきます。", h: ["書き出したものから1つ選ぶ", "それがなくなったら何ができるかを一行で"], v: "" },
    { id: "C3", t: "「自分で回す」か「任せる」かを選ぶ", d: "どちらも正解。自分に合う進め方を選びます。", h: ["自分で回せるようになりたい → このまま次へ", "任せたい → 代行の案内へ"], v: "" },
    { id: "C4", t: "先に変わった人の事例を見る", d: "同じところから始めた人が、どう変わったかを見てみましょう。", h: ["事例動画を見る", "真似したいことを1つメモ"], v: "" },
    { id: "C5", t: "週の「自分枠」を仮で入れてみる", d: "まずは仮でOK。予定に入れてみるだけで、動き出せます。", h: ["来週のどこかに1時間だけ入れる", "できたらチェック"], v: "" },
  ],
};

/* ===== 状態 ===== */
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
let S = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const newId = () => "D" + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $app = document.getElementById("app");
const $consult = document.getElementById("consult");

/* ===== 通信 ===== */
async function apiGet(action) {
  if (DEMO) return null;
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 10000);
  try { const r = await fetch(API + "?action=" + encodeURIComponent(action), { signal: ctl.signal }); return await r.json(); }
  catch (e) { return null; } finally { clearTimeout(tm); }
}
async function apiPost(payload) {
  if (DEMO) return { ok: true, demo: true };
  try {
    const r = await fetch(API, { method: "POST", body: JSON.stringify(payload) }); // text/plain → CORSの事前確認なし
    return await r.json();
  } catch (e) { return { ok: false, error: "通信できませんでした。電波の良いところで、もう一度お試しください。" }; }
}

/* ===== 判定 ===== */
function judge(answers) {
  const v = { A: 0, B: 0, C: 0, OK: 0 };
  answers.forEach((a, i) => { v[QUESTIONS[i].o[a][1]]++; });
  if (v.OK >= 5) return { type: "READY", votes: v };
  const max = Math.max(v.A, v.B, v.C);
  const top = ["A", "B", "C"].filter(k => v[k] === max);
  if (top.length === 1) return { type: top[0], votes: v };
  const q1 = QUESTIONS[0].o[answers[0]][1];
  if (top.includes(q1)) return { type: q1, votes: v };
  return { type: top.includes("B") ? "B" : top[0], votes: v };
}
const steps = () => ROADMAP[S.type] || [];
const doneCount = () => steps().filter(s => S.checks && S.checks[s.id]).length;

/* ===== 画面 ===== */
function render(html, consult = false) {
  $app.innerHTML = html; $consult.hidden = !consult; window.scrollTo(0, 0);
}
const demoNote = () => DEMO ? `<div class="demo">デモモードです（config.js の API_URL が未設定のため、保存・予約は送信されません）</div>` : "";

function viewHome() {
  const resume = S.type && ROADMAP[S.type];
  render(`
    ${demoNote()}
    <span class="eyebrow">本気の10問・約2分</span>
    <h1>がんばってるのに、<br>なんだか空回り？</h1>
    <p>その原因、根性ではなく「仕組み」かもしれません。<br>10の質問で、あなたのタイプと、次にやることがわかります。</p>
    <div class="hero-ill" aria-hidden="true"><span style="background:var(--yellow)"></span><span style="background:var(--gray)"></span><span style="background:var(--cloud)"></span></div>
    <a class="btn btn-yellow" href="#/diagnosis">診断をはじめる</a>
    ${resume ? `<a class="btn btn-line" href="#/roadmap">ロードマップの続きから（${doneCount()}/5）</a>` : ""}
    <p class="muted center">回答はあなたの進め方を整えるためだけに使います。</p>`);
}

function viewStart() {
  S.id = S.id || newId(); S.checks = S.checks || {}; S.answers = []; save();
  go("#/q/1");
}
function dots(cur) {
  return Array.from({ length: QUESTIONS.length }, (_, i) => `<span class="${i < cur ? "done" : i === cur ? "on" : ""}"></span>`).join("");
}
function viewQ(n) {
  const Q = QUESTIONS[n - 1]; if (!Q) return go("#/diagnosis");
  S.id = S.id || newId();
  S.answers = S.answers || [];
  render(`
    <div class="dots">${dots(n - 1)}</div>
    <span class="qno">Q${n} / ${QUESTIONS.length}</span>
    <h2>${esc(Q.q)}</h2>
    <div class="choices">${Q.o.map((o, i) => `<button class="choice ${S.answers[n - 1] === i ? "on" : ""}" data-i="${i}">${esc(o[0])}</button>`).join("")}</div>
    ${n > 1 ? `<a class="link" href="#/q/${n - 1}">← ひとつ戻る</a>` : `<a class="link" href="#/">← トップへ</a>`}`);
  $app.querySelectorAll("[data-i]").forEach(b => b.onclick = () => {
    S.answers[n - 1] = +b.dataset.i; S.answers.length = Math.max(S.answers.length, n); save();
    if (n < QUESTIONS.length) go("#/q/" + (n + 1));
    else {
      const r = judge(S.answers.slice(0, QUESTIONS.length)); S.type = r.type; S.votes = r.votes; S.checks = S.checks || {}; save();
      apiPost({ action: "diagnose", id: S.id, gate: "", answers: S.answers, type: r.type, votes: r.votes });
      go("#/result");
    }
  });
}

function viewResult() {
  if (!S.type) return go("#/");
  if (S.type === "READY") return render(`
    <span class="eyebrow">診断結果</span>
    <h1>準備OK！<br>土台は、もうあります。</h1>
    <div class="card"><p style="margin:0">ロードマップは飛ばして大丈夫。月1作業会で、実際に手を動かしながら一気に進めましょう。ほぼ個別相談のように、直接壁打ちできる場です。</p></div>
    <a class="btn btn-yellow" href="#/reserve?k=work">月1作業会を予約する</a>
    <a class="btn btn-line" href="#/reserve?k=study">まずは勉強会で話を聞く</a>
    <a class="link" href="#/diagnosis">もう一度診断する</a>`);
  const T = TYPES[S.type];
  render(`
    <span class="eyebrow">あなたのタイプ</span>
    <h1><span class="typebadge">型${S.type}</span><br>${esc(T.name)}</h1>
    <div class="card"><p style="font-weight:700">${esc(T.lead)}</p><p style="margin:0">${esc(T.body)}</p></div>
    <p>あなた専用のロードマップを用意しました。5つのステップを、ひとつずつクリアしていきましょう。</p>
    <a class="btn btn-yellow" href="#/roadmap">ロードマップを見る</a>
    ${CFG.DELEGATE_URL ? `<a class="link" href="${esc(CFG.DELEGATE_URL)}" target="_blank" rel="noopener">自分でやるより任せたい方はこちら →</a><br>` : ""}
    <a class="link" href="#/diagnosis">もう一度診断する</a>`);
}

function viewRoadmap() {
  if (!ROADMAP[S.type]) return go("#/");
  const T = TYPES[S.type], st = steps(), dc = doneCount(), all = dc === st.length;
  render(`
    <span class="eyebrow">型${S.type}　${esc(T.name)}</span>
    <h1>あなたのロードマップ</h1>
    <div class="bar"><i style="width:${dc / st.length * 100}%"></i></div>
    <p class="muted">${dc} / ${st.length} クリア</p>
    ${all ? `<div class="card"><h2>全部クリア！おめでとうございます</h2><p>土台ができました。月1作業会で、実践に進みましょう。</p><a class="btn btn-yellow" href="#/reserve?k=work">月1作業会を予約する</a></div>` : ""}
    <ul class="steps">${st.map((s, i) => `
      <li><a class="step ${S.checks[s.id] ? "done" : ""}" href="#/step/${s.id}">
        <span class="no">${S.checks[s.id] ? "✓" : i + 1}</span>
        <span class="ttl">${esc(s.t)}</span><span class="st">${S.checks[s.id] ? "クリア" : "→"}</span></a></li>`).join("")}</ul>
    ${!all ? `<p class="muted">途中で止まっても大丈夫。下のボタンから、いつでも勉強会で相談できます。</p>` : ""}`, true);
}

function viewStep(id) {
  const st = steps(), i = st.findIndex(s => s.id === id), s = st[i];
  if (!s) return go("#/roadmap");
  const on = !!S.checks[s.id];
  const vid = ytEmbed(s.v);
  render(`
    <a class="link" href="#/roadmap">← ロードマップ</a>
    <p class="qno" style="margin-top:12px">STEP ${i + 1} / ${st.length}</p>
    <h1>${esc(s.t)}</h1>
    <p>${esc(s.d)}</p>
    <div class="video">${vid ? `<iframe src="${esc(vid)}" title="${esc(s.t)}" allowfullscreen loading="lazy"></iframe>` : `<div class="ph">動画は近日公開</div>`}</div>
    <div class="card white"><p style="font-weight:700;margin-bottom:4px">やること</p>
      <ul class="ex" style="font-size:15px">${s.h.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <label class="check ${on ? "on" : ""}"><input type="checkbox" id="ck" ${on ? "checked" : ""}> できた！</label>
    ${i < st.length - 1 ? `<a class="btn btn-line" href="#/step/${st[i + 1].id}">次のステップへ</a>` : `<a class="btn btn-line" href="#/roadmap">ロードマップに戻る</a>`}`, true);
  document.getElementById("ck").onchange = e => {
    S.checks[s.id] = e.target.checked; save();
    e.target.closest(".check").classList.toggle("on", e.target.checked);
    apiPost({ action: "progress", id: S.id, stepId: s.id, done: e.target.checked });
  };
  $consult.querySelector("a").href = "#/reserve?from=" + s.id;
}
function ytEmbed(u) {
  if (!u) return "";
  const m = String(u).match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? "https://www.youtube-nocookie.com/embed/" + m[1] : "";
}

/* ----- 予約 ----- */
const KINDS = { seminar: "セミナー", study: "勉強会", work: "月1作業会", interview: "個別面談" };
const PUBLIC_KINDS = ["seminar", "study"]; // 入口LINE（誰でも）向け。月1作業会は参加者LINE・準備OKの人に直接リンク
const DEMO_SLOTS = (() => {
  const d = new Date(); const out = [];
  for (let w = 0; w < 3; w++) { const f = new Date(d); f.setDate(d.getDate() + ((5 - d.getDay() + 7) % 7 || 7) + w * 7); f.setHours(20, 0, 0, 0);
    out.push({ slotId: "demo-s" + w, kind: "study", start: f.toISOString(), place: "オンライン（Google Meet）", left: 10 }); }
  const s = new Date(d); s.setDate(d.getDate() + 20); s.setHours(13, 0, 0, 0);
  out.push({ slotId: "demo-w1", kind: "work", start: s.toISOString(), place: "品川アトリエ", left: 4 });
  const iv = new Date(d); iv.setDate(d.getDate() + 5); iv.setHours(11, 0, 0, 0);
  out.push({ slotId: "demo-i1", kind: "interview", start: iv.toISOString(), place: "オンライン", left: 1 });
  return out;
})();
const fmt = iso => { const d = new Date(iso); const w = "日月火水木金土"[d.getDay()];
  return `${d.getMonth() + 1}/${d.getDate()}（${w}）${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };

async function viewReserve(params, members = false) {
  const from = params.get("from");
  let kind = members ? "interview" : (["work", "seminar"].includes(params.get("k")) ? params.get("k") : "study"); // 個別面談は参加者用URLからのみ
  const TITLE = members ? "個別面談の予約" : kind === "work" ? "月1作業会の予約" : "セミナー・勉強会の予約";
  render(`<a class="link" href="javascript:history.back()">← もどる</a><h1>${TITLE}</h1><p class="muted">空き枠を読み込んでいます…</p>`);
  let slots = DEMO ? DEMO_SLOTS : null;
  if (!DEMO) { const r = await apiGet("slots"); slots = r && r.ok ? r.slots : []; if (!r) return render(`<h1>読み込めませんでした</h1><p>時間をおいて、もう一度お試しください。</p><a class="btn btn-line" href="#/">トップへ</a>`); }
  let picked = null;
  const st = steps(), dc = doneCount(), stepT = from ? (st.find(s => s.id === from) || {}).t : "";
  const draw = () => {
    const viaBooking = kind === "interview" && CFG.INTERVIEW_BOOKING_URL;
    const list = viaBooking ? [{ slotId: "__booking" }] : slots.filter(s => s.kind === kind);
    render(`
      ${demoNote()}
      <a class="link" href="javascript:history.back()">← もどる</a>
      ${members ? `<div style="margin-top:12px"><span class="eyebrow">勉強会参加者限定</span></div>` : ""}
      <h1>${TITLE}</h1>
      ${S.type && TYPES[S.type] ? `<div class="card"><p class="muted" style="margin:0">あなたの状況（予約と一緒に共有されます）</p>
        <p style="margin:4px 0 0;font-weight:700">型${S.type} ${esc(TYPES[S.type].name)}・${dc}/${st.length} クリア${stepT ? `<br>相談したいステップ：${esc(stepT)}` : ""}</p></div>` : ""}
      <div class="tabs" ${members || kind === "work" ? "hidden" : ""}>${Object.entries(KINDS).filter(([k]) => PUBLIC_KINDS.includes(k)).map(([k, n]) => `<button data-k="${k}" class="${k === kind ? "on" : ""}">${n}</button>`).join("")}</div>
      <p class="muted">${kind === "seminar" ? "テーマ別のセミナー。働き方を整えるヒントを持ち帰れます。" : kind === "study" ? "毎週金曜。止まっているところを気軽に質問できます。" : kind === "work" ? "月1回のリアル開催。ほぼ個別相談のように、一緒に手を動かして壁打ちします。" : "勉強会に参加してくださった方だけの、1対1の時間です。更生プログラムのご相談もこちらから。"}</p>
      <div id="slots">${viaBooking ? `<div class="card"><p style="margin:0">お名前とメールを入れて進むと、空いている日時の一覧が開きます。予約ページでも<b>同じメールアドレス</b>で予約してください。</p></div>` : list.length ? list.map(s => `<button class="slot ${picked === s.slotId ? "on" : ""}" data-s="${esc(s.slotId)}" ${s.left <= 0 ? "disabled" : ""}>
        <span class="k ${s.kind !== "study" ? "y" : ""}">${KINDS[s.kind]}</span><b>${fmt(s.start)}</b><small>${esc(s.place || "")}・残り${s.left}席</small></button>`).join("")
        : `<div class="card"><p style="margin:0">今は予約できる枠がありません。LINEでお知らせしますね。</p></div>`}</div>
      <form id="fm" novalidate ${list.length ? "" : "hidden"}>
        <label class="f" for="nm">お名前 <span class="muted">（必須）</span></label><input class="t" id="nm" autocomplete="name" value="${esc(S.name || "")}">
        <div class="err" id="e-nm"></div>
        <label class="f" for="em">メールアドレス <span class="muted">（必須・招待をお送りします）</span></label><input class="t" id="em" type="email" autocomplete="email" value="${esc(S.email || "")}">
        <div class="err" id="e-em"></div>
        <label class="f" for="ln">LINEの表示名 <span class="muted">（任意）</span></label><input class="t" id="ln" value="${esc(S.lineName || "")}">
        ${members ? `<div class="card" style="margin-top:20px"><p style="font-weight:700;margin-bottom:4px">準備チェック</p>
          <p class="muted" style="margin-bottom:8px">できているものにチェックしてください。ついていなくても大丈夫。面談で一緒に整えます。</p>
          ${READY.map((r, i) => `<label class="check" style="margin:8px 0;font-weight:500"><input type="checkbox" class="rd" value="${i}"> ${esc(r)}</label>`).join("")}</div>` : ""}
        <label class="f" for="nt">${members ? "今いちばん気になっていること" : "相談したいこと"} <span class="muted">（任意）</span></label><textarea class="t" id="nt" rows="3" placeholder="例：自分枠を入れても、つい他の予定を入れてしまう">${stepT ? esc("「" + stepT + "」で止まっています。") : ""}</textarea>
        <div class="err" id="e-sl"></div>
        <button class="btn btn-yellow" type="submit" id="sb">${viaBooking ? "空いている日時を選ぶ" : "この内容で予約する"}</button>
      </form>`);
    $app.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { kind = b.dataset.k; picked = null; draw(); });
    $app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { picked = b.dataset.s; $app.querySelectorAll(".slot").forEach(x => x.classList.toggle("on", x === b)); document.getElementById("e-sl").textContent = ""; });
    $app.querySelectorAll(".rd").forEach(c => c.onchange = () => c.closest(".check").classList.toggle("on", c.checked));
    ["nm", "em"].forEach(id => { const el = document.getElementById(id); if (el) el.oninput = () => document.getElementById("e-" + id).textContent = ""; });
    const fm = document.getElementById("fm");
    if (fm) fm.onsubmit = async ev => {
      ev.preventDefault();
      const nm = document.getElementById("nm").value.trim(), em = document.getElementById("em").value.trim();
      let bad = false;
      if (!nm) { document.getElementById("e-nm").textContent = "お名前を入力してください"; bad = true; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { document.getElementById("e-em").textContent = "メールアドレスを正しく入力してください"; bad = true; }
      if (viaBooking) picked = "__booking";
      if (!picked) { document.getElementById("e-sl").textContent = "日程を選んでください"; bad = true; }
      if (bad) return;
      const btn = document.getElementById("sb"); btn.disabled = true; btn.textContent = "送信中…";
      S.name = nm; S.email = em; S.lineName = document.getElementById("ln").value.trim(); S.id = S.id || newId(); save();
      const done = st.filter(s => S.checks && S.checks[s.id]).map(s => s.id);
      const ready = [...$app.querySelectorAll(".rd")].filter(c => c.checked).map(c => READY[+c.value]);
      if (viaBooking) {
        const r2 = await apiPost({ action: "intent", id: S.id, name: nm, email: em, lineName: S.lineName,
          note: document.getElementById("nt").value.trim(), type: S.type || "", progress: `${done.length}/${st.length}`, doneSteps: done, fromStep: from || "", ready });
        if (r2 && r2.ok) { location.href = CFG.INTERVIEW_BOOKING_URL; return; }
        btn.disabled = false; btn.textContent = "空いている日時を選ぶ"; document.getElementById("e-sl").textContent = (r2 && r2.error) || "うまく進めませんでした。もう一度お試しください。"; return;
      }
      const r = await apiPost({ action: "reserve", id: S.id, slotId: picked, name: nm, email: em, lineName: S.lineName,
        note: document.getElementById("nt").value.trim(), type: S.type || "", progress: `${done.length}/${st.length}`, doneSteps: done, fromStep: from || "", ready });
      if (r && r.ok) { const sl = slots.find(s => s.slotId === picked); S.lastReserve = { kind: sl.kind, start: sl.start, place: sl.place }; save(); go("#/done"); }
      else { btn.disabled = false; btn.textContent = "この内容で予約する"; document.getElementById("e-sl").textContent = (r && r.error) || "予約できませんでした。もう一度お試しください。"; }
    };
  };
  draw();
}
function viewDone() {
  const r = S.lastReserve; if (!r) return go("#/");
  render(`
    <span class="eyebrow">予約完了</span>
    <h1>ご予約ありがとうございます！</h1>
    <div class="card"><p style="margin:0"><b>${KINDS[r.kind]}</b><br>${fmt(r.start)}<br>${esc(r.place || "")}</p></div>
    <p>確認メールをお送りしました。当日は、あなたの状況をふまえてお話しします。</p>
    ${S.type && ROADMAP[S.type] ? `<a class="btn btn-yellow" href="#/roadmap">ロードマップに戻る</a>` : `<a class="btn btn-yellow" href="#/">トップへ</a>`}
    <a class="btn btn-line" href="${esc(CFG.LINE_URL)}" target="_blank" rel="noopener">LINEに戻る</a>`);
}

/* ===== ルーター ===== */
function go(h) { if (location.hash === h) route(); else location.hash = h; }
function route() {
  const [path, qs] = (location.hash.slice(1) || "/").split("?");
  const p = new URLSearchParams(qs || ""), seg = path.split("/").filter(Boolean);
  $consult.querySelector("a").href = "#/reserve";
  if (!seg.length) return viewHome();
  switch (seg[0]) {
    case "diagnosis": case "gate": return viewStart();
    case "q": return viewQ(+seg[1]);
    case "result": return viewResult();
    case "roadmap": return ROADMAP[S.type] ? viewRoadmap() : (S.type ? viewResult() : viewHome());
    case "step": return viewStep(seg[1]);
    case "reserve": return viewReserve(p);
    case "interview": return viewReserve(p, true);
    case "done": return viewDone();
    default: return viewHome();
  }
}
window.addEventListener("hashchange", route);

/* シートのロードマップを優先（あれば） */
(async () => {
  route();
  const m = await apiGet("master");
  if (m && m.ok && m.roadmap && Object.keys(m.roadmap).length) {
    ROADMAP = Object.assign({}, ROADMAP, m.roadmap);
    if (/^#\/(roadmap|step|result)/.test(location.hash) || !location.hash || location.hash === "#/") route();
  }
})();
})();
