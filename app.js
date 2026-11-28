var CSS = `
@page { size: A4; margin: 0 }
@media print { .btn{display:none} .wrap{max-width:none} }
* { box-sizing: border-box; margin: 0; padding: 0 }
body { font-family: 'Noto Sans CJK JP','IPAGothic',sans-serif; color:#17324D; background:#FBF4E6; font-size:10.5pt; line-height:1.55 }
.wrap { max-width:794px; margin:0 auto; background:#FBF4E6 } .page { position:relative; overflow:hidden; background:#FBF4E6 }
.hero { position:relative; height:clamp(168px,29.2vw,232px); overflow:hidden } .hero svg { position:absolute; left:0; top:0 }
.hero .t { position:absolute; left:0; right:0; top:0; padding:clamp(14px,3.8vw,30px) clamp(16px,5.5vw,44px) 0 }
.kicker { font-size:10pt; letter-spacing:.28em; color:#0A5E69; font-weight:700 }
h1 { font-size:clamp(23px,6.4vw,45px); line-height:1.15; font-weight:900; color:#0A4A55; margin-top:6px; letter-spacing:.02em }
h1 small { display:block; font-size:clamp(12px,3vw,20px); font-weight:700; color:#F26B5B; letter-spacing:.14em; margin-top:2px }
.dim { display:flex; align-items:center; gap:8px; margin-top:12px; font-size:9pt; color:#0A5E69; font-weight:700; width:300px }
.dim .l { flex:1; height:0; border-top:1.5px solid #0A5E69; position:relative }
.dim .l:before,.dim .l:after { content:''; position:absolute; top:-6px; height:11px; border-left:1.5px solid #0A5E69 }
.dim .l:before { left:0 } .dim .l:after { right:0 }
.body { padding:0 clamp(12px,5vw,40px) 12px } .scroll { overflow-x:auto } .scroll svg { min-width:620px }
.lead { margin:6px 0 10px; font-size:10.5pt }
.chips { display:flex; gap:10px; margin-bottom:6px }
.chip { flex:1; background:#fff; border-radius:12px; padding:7px 12px; box-shadow:0 1px 0 rgba(10,94,105,.15); border-left:5px solid #0E7C86 }
.chip b { font-size:19pt; color:#0A5E69; line-height:1 } .chip span { font-size:8.5pt; color:#5B7083; display:block }
.chip.c2 { border-color:#F26B5B } .chip.c2 b { color:#D2503F } .chip.c3 { border-color:#F4B860 } .chip.c3 b { color:#B07412 }
h2 { font-size:13.5pt; font-weight:900; color:#0A4A55; margin:11px 0 5px; display:flex; align-items:center; gap:8px }
h2:before { content:''; width:10px; height:22px; border-radius:5px; background:linear-gradient(#0E7C86,#7FD1CF) }
h2 em { font-style:normal; font-size:9pt; font-weight:500; color:#5B7083 }
.card { background:#fff; border-radius:14px; padding:10px 14px; box-shadow:0 1px 0 rgba(10,94,105,.15) }
.two { display:flex; gap:12px } .two > * { flex:1 }
.sub { font-size:9.5pt; font-weight:700; color:#0A5E69; margin-bottom:2px }
.legend { display:flex; gap:12px; margin-top:5px; font-size:8.5pt; flex-wrap:wrap } .lg i { display:inline-block; width:10px; height:10px; border-radius:3px; margin-right:4px; vertical-align:-1px }
.frow { display:flex; align-items:center; gap:6px; margin:5px 0; font-size:9pt }
.fname { width:56%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
.ftrack { flex:1; height:14px; background:#F1F4F5; border-radius:6px; overflow:hidden } .fbar { height:100%; border-radius:6px }
.fval { width:18px; text-align:right; font-weight:700 }
.note { font-size:8.5pt; color:#5B7083; margin-top:4px }
.gh { position:relative; overflow:hidden }
.gh .veil { position:absolute; top:0; bottom:0; right:0; width:52%; background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.95) 16%,rgba(255,255,255,.97) 100%); display:flex; align-items:center; justify-content:center; padding:10px 16px 10px 30px; text-align:left }
.gh .msg { font-size:13.5px; line-height:1.7; color:#0A4A55; font-weight:700; max-width:300px }
.gh .msg small { display:block; font-weight:400; color:#5B7083; font-size:11.5px; margin-top:4px }
.gh .badge { position:absolute; top:8px; right:10px; z-index:2; background:#F26B5B; color:#fff; font-size:11px; font-weight:700; padding:2px 9px; border-radius:99px; letter-spacing:.06em }
@media (max-width:520px){ .gh .veil { width:60%; padding-left:22px } .gh .msg { font-size:12px } }
.empty { font-size:9.5pt; color:#5B7083; padding:8px 0 }
.info li { margin:6px 0 6px 18px; font-size:10.2pt } .info b { color:#0A4A55 }
.cta { display:flex; gap:16px; align-items:center; background:linear-gradient(120deg,#0E7C86,#2FA3A6); color:#fff; border-radius:16px; padding:16px 20px; margin-top:16px }
.cta h3 { font-size:13pt } .cta p { font-size:9.3pt; margin-top:2px } .cta .url { font-size:7.2pt; word-break:break-all; opacity:.9; margin-top:4px }
.foot { position:absolute; left:0; right:0; bottom:0 } .foot p { position:absolute; bottom:8px; left:0; right:0; text-align:center; color:#fff; font-size:8pt; letter-spacing:.1em }

body { font-size:15px } .lead { font-size:14px } .card { padding:12px 14px } .info li { font-size:14px } .note { font-size:12px }
.two { flex-wrap:wrap } .two > * { min-width:260px } .fname { font-size:12.5px } .frow { font-size:12.5px }
.chip b { font-size:24px } .chip span { font-size:11px } h2 { font-size:18px; flex-wrap:wrap } h2 em { font-size:12px }
.btn { display:inline-block; margin-top:8px; background:#fff; color:#0A5E69; font-weight:900; padding:10px 18px; border-radius:999px; text-decoration:none; font-size:14px }
.cta h3 { font-size:17px } .cta p { font-size:13px } .cta { flex-wrap:wrap }
.foot { position:static; margin-top:6px } .foot svg { display:block }
@media (max-width:520px){ .chips{gap:6px} .chip{padding:6px 8px} }
.banq { font-size:14px; line-height:1.9 } .banq b { color:#B3362E } .c { color:#5B7083; font-size:12px; margin-left:4px; font-weight:400 }
.who { display:grid; gap:8px }
.dcard { background:#fff; border-radius:12px; padding:9px 12px; box-shadow:0 1px 0 rgba(10,94,105,.15) }
.dcard h3 { font-size:15px; color:#0A4A55; margin-bottom:2px } .dcard h3 small { font-size:11.5px; color:#B3362E; margin-left:8px }
.wrow { display:grid; grid-template-columns:8.2em 1fr; gap:2px 8px; font-size:13.5px; padding:4px 0; border-top:1px dashed #E3E9EA }
.wlab { font-weight:700; color:#0A4A55; white-space:nowrap } .wlab i { display:inline-block; width:10px; height:10px; border-radius:3px; margin-right:5px; vertical-align:-1px }
.wnames { min-width:0; overflow-wrap:anywhere }
.pscroll { overflow-x:auto; background:#fff; border-radius:12px; box-shadow:0 1px 0 rgba(10,94,105,.15) }
.ptable { border-collapse:collapse; font-size:12.5px; min-width:660px; width:100% }
.ptable th, .ptable td { border-bottom:1px solid #E3E9EA; padding:5px 5px; text-align:center; white-space:nowrap }
.ptable th { background:#EAF6F5; color:#0A4A55; font-weight:700; line-height:1.25 }
.ptable .n { position:sticky; left:0; background:#fff; text-align:left; font-weight:700; z-index:1; box-shadow:1px 0 0 #E3E9EA }
.ptable th.n { background:#EAF6F5 }
.k { display:inline-block; min-width:1.7em; border-radius:4px; padding:0 3px; font-weight:700; line-height:1.6 }
@media (max-width:520px){ .wrow { grid-template-columns:1fr; gap:0 } }
.topbtn { display:flex; align-items:center; justify-content:center; text-align:center; background:#0E7C86; color:#fff; font-weight:900; text-decoration:none; border-radius:14px; padding:16px 18px; font-size:19px; margin:10px 0 4px; box-shadow:0 2px 0 rgba(10,94,105,.25); animation:topglow 2.4s ease-in-out infinite }
@keyframes topglow { 0%,100% { box-shadow:0 2px 0 rgba(10,94,105,.25), 0 0 0 0 rgba(14,124,134,.45) } 50% { box-shadow:0 2px 0 rgba(10,94,105,.25), 0 0 0 10px rgba(14,124,134,0) } }
@media (prefers-reduced-motion: reduce) { .topbtn { animation:none } }
.topbtn:active { transform:scale(.98) } .topnote { font-size:12.5px; color:#5B7083; text-align:center; margin:0 0 6px }
.ptable tr.demo td { opacity:.6 } .ptable .sm { font-size:10px; font-weight:400 }
.ptable th.sat { color:#1F5FA8; background:#E4EEF9 } .ptable th.sun { color:#B3362E; background:#FBE6E3 } .ptable th.party { color:#8A4B12; background:#FCE9C9 }
.ptable tfoot td { background:#F6FAFA; font-size:11.5px; line-height:1.5; font-weight:700; border-bottom:0; vertical-align:top }
`;
function wavePath(w, y, amp, len, ph, h) {
  var d = 'M0 ' + h;
  for (var x = 0; x <= w + 6; x += 6) d += ' L' + x + ' ' + f1(y + amp * Math.sin((x / len) * 2 * Math.PI + ph));
  return d + ' L' + w + ' ' + h + ' Z';
}
function hibiscus(cx, cy, s, fill, centre, rot) {
  var p = '';
  for (var a = 0; a < 360; a += 72) p += '<ellipse cx="0" cy="' + f1(-s * 0.55) + '" rx="' + f1(s * 0.42) + '" ry="' + f1(s * 0.62) + '" fill="' + fill + '" opacity="0.92" transform="rotate(' + a + ')"/>';
  return '<g transform="translate(' + cx + ',' + cy + ') rotate(' + rot + ')">' + p + '<circle r="' + f1(s * 0.22) + '" fill="' + centre + '"/><path d="M0 0 L' + f1(s * 0.15) + ' ' + f1(-s * 0.95) + '" stroke="#B3362E" stroke-width="' + f1(s * 0.05) + '"/></g>';
}
function headerSvg() {
  var W = 794, H = 232, g = '', i;
  var cols = [['#7FD1CF', .75], ['#2FA3A6', .85], ['#0E7C86', .95], ['#0A5E69', 1]], w = '';
  for (i = 0; i < 4; i++) w += '<path d="' + wavePath(W, 176 + i * 13, 8 - i, 120 + i * 35, i * 1.3, H) + '" fill="' + cols[i][0] + '" opacity="' + cols[i][1] + '"/>';
  for (i = 0; i < W; i += 24) g += '<line x1="' + i + '" y1="0" x2="' + i + '" y2="' + H + '" stroke="#0E7C86" stroke-opacity=".07"/>';
  for (i = 0; i < H; i += 24) g += '<line x1="0" y1="' + i + '" x2="' + W + '" y2="' + i + '" stroke="#0E7C86" stroke-opacity=".07"/>';
  var sun = '<circle cx="655" cy="95" r="62" fill="#F4B860" opacity=".35"/><circle cx="655" cy="95" r="44" fill="#F7C873"/>';
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMax slice" width="100%" height="100%" style="display:block"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDF3F1"/><stop offset="1" stop-color="#FBF4E6"/></linearGradient></defs><rect width="' + W + '" height="' + H + '" fill="url(#sky)"/>' + g + sun + w + hibiscus(716, 160, 30, '#F26B5B', '#F4B860', 15) + hibiscus(88, 200, 20, '#F4B860', '#F26B5B', 40) + '</svg>';
}
function footerSvg() {
  return '<svg viewBox="0 0 794 64" width="100%" style="display:block"><path d="' + wavePath(794, 26, 6, 150, 0, 64) + '" fill="#7FD1CF" opacity=".7"/><path d="' + wavePath(794, 38, 6, 110, 1.5, 64) + '" fill="#0E7C86"/></svg>';
}

var FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfY57bL8tmOHeUlXVzl31QgiKv_OIZ5ojKhbNFUEA4MCMbHjA/viewform';
var SAMPLE_ROWS = [["","サンプル1","","","観光・町ブラに参加","ゴルフに参加","観光・町ブラに参加","ゴルフに参加","観光・町ブラに参加","観光・町ブラに参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","出席する","沖縄近海魚の刺身・グルクン唐揚げ, ラフテー・てびち","沖縄そば / ソーキそば, ポークたまごおにぎり, アメリカンバーガー, ステーキ丼 / タコス, サーターアンダギー","","4/9(金) 午前","4/12(月) 午後"],["","サンプル2","","","観光・町ブラに参加","ゴルフに参加","ゴルフに参加","観光・町ブラに参加","ゴルフに参加","観光・町ブラに参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","自由行動(個別夕食)","出席する","やんばる若鶏の焼き鳥・鳥料理, 沖縄近海魚の刺身・グルクン唐揚げ","ポークたまごおにぎり, ぜんざい(沖縄風かき氷), 天ぷら(奥武島風などの惣菜系), 骨付きフライドチキン / やんばるチキン","","4/8(木) 午前","4/13(火) 午前"],["","サンプル3","","","自由行動","観光・町ブラに参加","観光・町ブラに参加","観光・町ブラに参加","観光・町ブラに参加","観光・町ブラに参加","自由行動(個別夕食)","自由行動(個別夕食)","みんなで食事に参加","みんなで食事に参加","出席する","もずく天ぷら・さつま揚げ, 石垣牛・アグー豚の焼肉, やんばる若鶏の焼き鳥・鳥料理, 海ぶどう・島ラッキョウ, アグー豚しゃぶしゃぶ, ゴーヤチャンプルー","ぜんざい(沖縄風かき氷), サーターアンダギー","","4/8(木) 午後","4/13(火) 午前"],["","サンプル4","","","不在(到着前・帰着後)","観光・町ブラに参加","自由行動","ゴルフに参加","観光・町ブラに参加","自由行動","自由行動(個別夕食)","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","出席する","ラフテー・てびち, やんばる若鶏の焼き鳥・鳥料理, アグー豚しゃぶしゃぶ, 沖縄近海魚の刺身・グルクン唐揚げ, 石垣牛・アグー豚の焼肉","沖縄そば / ソーキそば, 骨付きフライドチキン / やんばるチキン","","4/9(金) 午後","未定"],["","サンプル5","","","自由行動","ゴルフに参加","観光・町ブラに参加","観光・町ブラに参加","ゴルフに参加","観光・町ブラに参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","自由行動(個別夕食)","出席する","沖縄近海魚の刺身・グルクン唐揚げ, 沖縄風チヂミ・ヒラヤーチー, ステーキ","ポークたまごおにぎり, タコライス, ブルーシールアイスクリーム, アメリカンバーガー, 骨付きフライドチキン / やんばるチキン","","4/8(木) 午後","4/12(月) 夜"],["","サンプル6","","","観光・町ブラに参加","観光・町ブラに参加","自由行動","不在(到着前・帰着後)","自由行動","観光・町ブラに参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","出席する","もずく天ぷら・さつま揚げ, 海ぶどう・島ラッキョウ","骨付きフライドチキン / やんばるチキン, 沖縄そば / ソーキそば, タコライス, アメリカンバーガー","","4/9(金) 午前","4/13(火) 午後"],["","サンプル7","","","観光・町ブラに参加","ゴルフに参加","自由行動","自由行動","観光・町ブラに参加","自由行動","みんなで食事に参加","自由行動(個別夕食)","自由行動(個別夕食)","自由行動(個別夕食)","出席する","沖縄風チヂミ・ヒラヤーチー, やんばる若鶏の焼き鳥・鳥料理, ステーキ, 沖縄近海魚の刺身・グルクン唐揚げ, ゴーヤチャンプルー, もずく天ぷら・さつま揚げ","沖縄そば / ソーキそば, アメリカンバーガー, ポークたまごおにぎり, ブルーシールアイスクリーム, ぜんざい(沖縄風かき氷)","","4/8(木) 午後","4/13(火) 午前"],["","サンプル8","","","ゴルフに参加","ゴルフに参加","ゴルフに参加","ゴルフに参加","観光・町ブラに参加","ゴルフに参加","自由行動(個別夕食)","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","出席する","やんばる若鶏の焼き鳥・鳥料理, 石垣牛・アグー豚の焼肉, もずく天ぷら・さつま揚げ, ゴーヤチャンプルー","ブルーシールアイスクリーム, 天ぷら(奥武島風などの惣菜系)","","4/9(金) 午前","4/13(火) 午前"],["","サンプル9","","","ゴルフに参加","自由行動","自由行動","観光・町ブラに参加","自由行動","観光・町ブラに参加","みんなで食事に参加","自由行動(個別夕食)","みんなで食事に参加","自由行動(個別夕食)","出席する","ステーキ, アグー豚しゃぶしゃぶ","骨付きフライドチキン / やんばるチキン, ぜんざい(沖縄風かき氷)","","4/8(木) 夜","4/12(月) 夜"],["","サンプル10","","","自由行動","観光・町ブラに参加","自由行動","観光・町ブラに参加","ゴルフに参加","自由行動","不在(到着前・帰着後)","自由行動(個別夕食)","自由行動(個別夕食)","自由行動(個別夕食)","出席する","沖縄近海魚の刺身・グルクン唐揚げ, ステーキ, もずく天ぷら・さつま揚げ","沖縄そば / ソーキそば, 天ぷら(奥武島風などの惣菜系), 骨付きフライドチキン / やんばるチキン, アメリカンバーガー","","4/8(木) 午後","4/13(火) 午後"],["","サンプル11","","","不在(到着前・帰着後)","観光・町ブラに参加","自由行動","不在(到着前・帰着後)","自由行動","観光・町ブラに参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","出席する","やんばる若鶏の焼き鳥・鳥料理, ゴーヤチャンプルー, もずく天ぷら・さつま揚げ, 石垣牛・アグー豚の焼肉, 海ぶどう・島ラッキョウ, ステーキ","サーターアンダギー, アメリカンバーガー","","4/8(木) 夜","4/12(月) 夜"],["","サンプル12","","","自由行動","観光・町ブラに参加","自由行動","自由行動","観光・町ブラに参加","観光・町ブラに参加","自由行動(個別夕食)","自由行動(個別夕食)","みんなで食事に参加","みんなで食事に参加","出席する","やんばる若鶏の焼き鳥・鳥料理, もずく天ぷら・さつま揚げ, 海ぶどう・島ラッキョウ","ステーキ丼 / タコス, タコライス, ぜんざい(沖縄風かき氷), 沖縄そば / ソーキそば, サーターアンダギー","","4/9(金) 夜","4/13(火) 午後"],["","サンプル13","","","ゴルフに参加","自由行動","ゴルフに参加","不在(到着前・帰着後)","ゴルフに参加","自由行動","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","自由行動(個別夕食)","出席する","アグー豚しゃぶしゃぶ, ステーキ, 沖縄風チヂミ・ヒラヤーチー, もずく天ぷら・さつま揚げ","沖縄そば / ソーキそば, ステーキ丼 / タコス, ブルーシールアイスクリーム","","4/9(金) 午後","4/13(火) 夜"],["","サンプル14","","","観光・町ブラに参加","自由行動","自由行動","ゴルフに参加","ゴルフに参加","観光・町ブラに参加","自由行動(個別夕食)","自由行動(個別夕食)","みんなで食事に参加","自由行動(個別夕食)","出席する","海ぶどう・島ラッキョウ, やんばる若鶏の焼き鳥・鳥料理, もずく天ぷら・さつま揚げ","ぜんざい(沖縄風かき氷), 沖縄そば / ソーキそば","","4/8(木) 午後","4/13(火) 午後"],["","サンプル15","","","観光・町ブラに参加","自由行動","ゴルフに参加","観光・町ブラに参加","ゴルフに参加","ゴルフに参加","自由行動(個別夕食)","みんなで食事に参加","みんなで食事に参加","自由行動(個別夕食)","出席する","もずく天ぷら・さつま揚げ, 石垣牛・アグー豚の焼肉","骨付きフライドチキン / やんばるチキン, ブルーシールアイスクリーム, ぜんざい(沖縄風かき氷)","","4/9(金) 午前","4/13(火) 午前"],["","サンプル16","","","観光・町ブラに参加","自由行動","自由行動","自由行動","自由行動","ゴルフに参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","出席する","沖縄風チヂミ・ヒラヤーチー, ラフテー・てびち, 沖縄近海魚の刺身・グルクン唐揚げ","ポークたまごおにぎり, タコライス, ステーキ丼 / タコス, 天ぷら(奥武島風などの惣菜系)","","4/8(木) 午後","4/12(月) 夜"],["","サンプル17","","","観光・町ブラに参加","自由行動","ゴルフに参加","自由行動","ゴルフに参加","自由行動","みんなで食事に参加","自由行動(個別夕食)","不在(到着前・帰着後)","みんなで食事に参加","出席する","沖縄近海魚の刺身・グルクン唐揚げ, 石垣牛・アグー豚の焼肉, ステーキ, ゴーヤチャンプルー, もずく天ぷら・さつま揚げ","沖縄そば / ソーキそば, ステーキ丼 / タコス, ブルーシールアイスクリーム, アメリカンバーガー","","4/9(金) 午後","4/13(火) 午後"],["","サンプル18","","","観光・町ブラに参加","ゴルフに参加","自由行動","ゴルフに参加","自由行動","ゴルフに参加","自由行動(個別夕食)","みんなで食事に参加","みんなで食事に参加","自由行動(個別夕食)","出席する","アグー豚しゃぶしゃぶ, 海ぶどう・島ラッキョウ, 沖縄風チヂミ・ヒラヤーチー","サーターアンダギー, タコライス, ブルーシールアイスクリーム, ステーキ丼 / タコス","","4/8(木) 午後","4/13(火) 午前"],["","サンプル19","","","自由行動","ゴルフに参加","自由行動","ゴルフに参加","ゴルフに参加","ゴルフに参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","みんなで食事に参加","出席する","もずく天ぷら・さつま揚げ, ゴーヤチャンプルー","ぜんざい(沖縄風かき氷), サーターアンダギー, 骨付きフライドチキン / やんばるチキン, ブルーシールアイスクリーム","","4/8(木) 午前","4/13(火) 午後"],["","サンプル20","","","ゴルフに参加","ゴルフに参加","ゴルフに参加","ゴルフに参加","ゴルフに参加","観光・町ブラに参加","みんなで食事に参加","自由行動(個別夕食)","みんなで食事に参加","みんなで食事に参加","出席する","アグー豚しゃぶしゃぶ, 石垣牛・アグー豚の焼肉, ゴーヤチャンプルー","沖縄そば / ソーキそば, 天ぷら(奥武島風などの惣菜系), ぜんざい(沖縄風かき氷), ステーキ丼 / タコス","","4/9(金) 午前","未定"],["","サンプル21","","","観光・町ブラに参加","ゴルフに参加","観光・町ブラに参加","観光・町ブラに参加","観光・町ブラに参加","自由行動","みんなで食事に参加","自由行動(個別夕食)","不在(到着前・帰着後)","みんなで食事に参加","出席する","沖縄近海魚の刺身・グルクン唐揚げ, 石垣牛・アグー豚の焼肉, やんばる若鶏の焼き鳥・鳥料理","サーターアンダギー, ステーキ丼 / タコス, 沖縄そば / ソーキそば","","4/9(金) 夜","4/12(月) 午後"]];
var ROSTER = 28;
// 見本用の架空の3人（表に見せるだけ。同窓会のスプレッドシートには入れない）
var DEMO_PEOPLE = [
  ['','架空Aさん（見本）','','','ゴルフに参加','ゴルフに参加','自由行動','観光・町ブラに参加','自由行動','不在(到着前・帰着後)','自由行動(個別夕食)','みんなで食事に参加','みんなで食事に参加','不在(到着前・帰着後)','出席する','ゴーヤチャンプルー, 海ぶどう・島ラッキョウ','ぜんざい(沖縄風かき氷)','','4/8(木) 午前','4/12(月) 午後'],
  ['','架空Bさん（見本）','','','不在(到着前・帰着後)','観光・町ブラに参加','観光・町ブラに参加','ゴルフに参加','ゴルフに参加','不在(到着前・帰着後)','不在(到着前・帰着後)','みんなで食事に参加','みんなで食事に参加','自由行動(個別夕食)','やむを得ず欠席','アグー豚しゃぶしゃぶ','タコライス, サーターアンダギー','','4/9(金) 午前','4/13(火) 午前'],
  ['','架空Cさん（見本）','','','不在(到着前・帰着後)','自由行動','観光・町ブラに参加','自由行動','観光・町ブラに参加','観光・町ブラに参加','みんなで食事に参加','自由行動(個別夕食)','自由行動(個別夕食)','みんなで食事に参加','出席する','ラフテー・てびち, 石垣牛・アグー豚の焼肉','ブルーシールアイスクリーム','','4/8(木) 午後','4/14(水) 以降']
];
// 表に足す見本の行。本物の回答が1人増えるたびに1人ずつ減り、合計4人以上になったら0人になる（Cさん→Bさん→Aさんの順に消える）
function demoFor_(n) { return DEMO_PEOPLE.slice(0, Math.max(0, 4 - n)); }
var FLOW = [['4/8(木) 午前','4/8','午前'],['4/8(木) 午後','','午後'],['4/8(木) 夜','','夜'],
  ['4/9(金) 午前','4/9','午前'],['4/9(金) 午後','','午後'],['4/9(金) 夜','','夜'],
  ['4/10(土) 午前','4/10★宴会','午前'],['4/10(土) 午後','','午後'],
  [null,'4/11','一日'],
  ['4/12(月) 午後','4/12','午後'],['4/12(月) 夜','','夜'],
  ['4/13(火) 午前','4/13','午前'],['4/13(火) 午後','','午後'],['4/13(火) 夜','','夜'],
  ['4/14(水)以降','4/14','以降']];
var DAYS = ['4/8(木)','4/9(金)','4/10(土)','4/11(日)','4/12(月)','4/13(火)'];
var DINNER_DAYS = ['4/8(木)','4/9(金)','4/11(日)','4/12(月)'];
var FOOD_NIGHT = ['ゴーヤチャンプルー','ラフテー・てびち','海ぶどう・島ラッキョウ','沖縄近海魚の刺身・グルクン唐揚げ','アグー豚しゃぶしゃぶ','石垣牛・アグー豚の焼肉','沖縄風チヂミ・ヒラヤーチー','もずく天ぷら・さつま揚げ','ステーキ','やんばる若鶏の焼き鳥・鳥料理'];
var FOOD_LUNCH = ['沖縄そば / ソーキそば','ポークたまごおにぎり','タコライス','アメリカンバーガー','骨付きフライドチキン / やんばるチキン','ステーキ丼 / タコス','サーターアンダギー','ブルーシールアイスクリーム','ぜんざい(沖縄風かき氷)','天ぷら(奥武島風などの惣菜系)'];
var COL = {'ゴルフ':'#0E7C86','観光・町ブラ':'#F26B5B','みんなで食事':'#7B5EA7','宴会':'#D2503F','自由行動':'#F4B860','不在':'#C9D3D6'};

function f1(x) { return (Math.round(x * 10) / 10).toFixed(1); }
function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function cnt(o, k) { return o[k] || 0; }
function sumPrefix(o, p) { var t = 0; for (var k in o) { if (k.indexOf(p) === 0) t += o[k]; } return t; }
function inc(o, k) { o[k] = (o[k] || 0) + 1; }

function aggregate(rows) {
  var rs = rows.filter(function (r) { return String(r[1] == null ? '' : r[1]).trim() !== ''; });
  var a = { n: rs.length, arr: {}, dep: {}, lunch: [{},{},{},{},{},{}], dinner: [{},{},{},{}], banquet: 0, fn: {}, fl: {} };
  rs.forEach(function (r) {
    var v = function (i) { return r[i] == null ? '' : String(r[i]); };
    inc(a.arr, v(18)); inc(a.dep, v(19));
    for (var i = 0; i < 6; i++) inc(a.lunch[i], v(4 + i));
    for (var j = 0; j < 4; j++) inc(a.dinner[j], v(10 + j));
    if (v(14) === '出席する') a.banquet++;
    v(15).split(', ').forEach(function (s) { s = s.trim(); if (s) inc(a.fn, s); });
    v(16).split(', ').forEach(function (s) { s = s.trim(); if (s) inc(a.fl, s); });
  });
  return a;
}

function flowChart(agg) {
  var W = 700, pl = 34, pr = 8, n = FLOW.length, bw = (W - pl - pr) / n;
  var arr = FLOW.map(function (f) { return f[0] ? cnt(agg.arr, f[0]) : 0; });
  var dep = FLOW.map(function (f) { return f[0] ? cnt(agg.dep, f[0]) : 0; });
  var m = Math.max.apply(null, arr.concat(dep).concat([3]));
  var topH = 50, botH = 50, cy = 22 + topH, labY = cy + botH + 16, areaTop = labY + 36, areaH = 46;
  var H = areaTop + areaH + 14;
  var o = ['<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">'];
  var dayIdx = [];
  FLOW.forEach(function (f, i) { if (f[1]) dayIdx.push(i); });
  dayIdx.forEach(function (i, j) {
    var e = j + 1 < dayIdx.length ? dayIdx[j + 1] : n;
    if (j % 2 === 0) o.push('<rect x="' + f1(pl + i * bw) + '" y="10" width="' + f1((e - i) * bw) + '" height="' + (H - 24) + '" fill="#EAF6F5" opacity=".7" rx="6"/>');
  });
  o.push('<line x1="' + pl + '" y1="' + cy + '" x2="' + (W - pr) + '" y2="' + cy + '" stroke="#17324D" stroke-opacity=".45"/>');
  o.push('<text x="' + (pl + 4) + '" y="' + (cy - topH + 8) + '" font-size="9.5" fill="#0A5E69" font-weight="700">▲ 到着</text>');
  o.push('<text x="' + (pl + 4) + '" y="' + (cy + botH - 2) + '" font-size="9.5" fill="#D2503F" font-weight="700">▼ 出発</text>');
  FLOW.forEach(function (f, i) {
    var x = pl + i * bw + bw * 0.18, w = bw * 0.64, cx = pl + i * bw + bw * 0.5;
    if (arr[i]) {
      var h = topH * arr[i] / m;
      o.push('<rect x="' + f1(x) + '" y="' + f1(cy - h) + '" width="' + f1(w) + '" height="' + f1(h) + '" rx="3" fill="#0E7C86"/>');
      o.push('<text x="' + f1(cx) + '" y="' + f1(cy - h - 3) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0A5E69">' + arr[i] + '</text>');
    }
    if (dep[i]) {
      var h2 = botH * dep[i] / m;
      o.push('<rect x="' + f1(x) + '" y="' + cy + '" width="' + f1(w) + '" height="' + f1(h2) + '" rx="3" fill="#F26B5B"/>');
      o.push('<text x="' + f1(cx) + '" y="' + f1(cy + h2 + 11) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="#D2503F">' + dep[i] + '</text>');
    }
    o.push('<text x="' + f1(cx) + '" y="' + labY + '" font-size="9" text-anchor="middle" fill="#17324D">' + f[2] + '</text>');
    if (f[1]) o.push('<text x="' + f1(pl + i * bw + 2) + '" y="' + (labY + 13) + '" font-size="9.5" font-weight="700" fill="#0A4A55">' + f[1] + '</text>');
  });
  var stay = [], c = 0;
  for (var i = 0; i < n; i++) { c += arr[i] - dep[i]; stay.push(c); }
  var sm = Math.max.apply(null, stay.concat([1]));
  var base = areaTop + areaH;
  var d = 'M' + pl + ' ' + base;
  stay.forEach(function (s, i) {
    var y = base - areaH * Math.max(s, 0) / sm;
    d += ' L' + f1(pl + i * bw) + ' ' + f1(y) + ' L' + f1(pl + (i + 1) * bw) + ' ' + f1(y);
  });
  d += ' L' + (W - pr) + ' ' + base + ' Z';
  o.push('<path d="' + d + '" fill="#F4B860" opacity=".55"/>');
  o.push('<line x1="' + pl + '" y1="' + base + '" x2="' + (W - pr) + '" y2="' + base + '" stroke="#17324D" stroke-opacity=".35"/>');
  o.push('<text x="' + (pl + 4) + '" y="' + (areaTop + 22) + '" font-size="9.5" fill="#8A5A0B" font-weight="700">現地にいる人数</text>');
  [2, 5, 7, 8, 10, 13].forEach(function (i) {
    if (stay[i] > 0) {
      var x = pl + i * bw + bw * 0.5, y = base - areaH * stay[i] / sm;
      o.push('<text x="' + f1(x) + '" y="' + f1(y - 3) + '" font-size="10" font-weight="700" text-anchor="middle" fill="#7A4E08">' + stay[i] + '</text>');
    }
  });
  o.push('</svg>');
  var leg = '<div class="legend" style="margin-top:2px"><span class="lg"><i style="background:#0E7C86"></i>到着(上向き)</span>' +
    '<span class="lg"><i style="background:#F26B5B"></i>出発(下向き)</span>' +
    '<span class="lg"><i style="background:#F4B860"></i>現地にいる人数(下の山)</span>' +
    '<span class="lg" style="color:#5B7083">未定: 到着' + cnt(agg.arr, '未定') + '人 / 出発' + cnt(agg.dep, '未定') + '人</span></div>';
  return o.join('') + leg;
}

function activityChart(agg) {
  var n = agg.n, W = 700, pl = 30, pr = 6, H = 272, top = 14, bot = 46, ch = H - top - bot;
  var gw = (W - pl - pr) / 6, bw = gw * 0.36;
  var o = ['<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">'];
  DAYS.forEach(function (d, g) {
    if (g % 2 === 0) o.push('<rect x="' + f1(pl + g * gw) + '" y="4" width="' + f1(gw) + '" height="' + (H - 10) + '" fill="#EAF6F5" opacity=".7" rx="6"/>');
  });
  [0, n / 2, n].forEach(function (v) {
    var y = top + ch - ch * v / n;
    o.push('<line x1="' + pl + '" y1="' + f1(y) + '" x2="' + (W - pr) + '" y2="' + f1(y) + '" stroke="#17324D" stroke-opacity="' + (v === 0 ? '.4' : '.12') + '"/>');
    o.push('<text x="' + (pl - 4) + '" y="' + f1(y + 3) + '" font-size="8.5" fill="#5B7083" text-anchor="end">' + Math.round(v) + '</text>');
  });
  function col(x, parts, label) {
    var y = top + ch;
    parts.forEach(function (p) {
      var name = p[0], v = p[1];
      if (!v) return;
      var h = ch * v / n; y -= h;
      o.push('<rect x="' + f1(x) + '" y="' + f1(y) + '" width="' + f1(bw) + '" height="' + f1(h) + '" fill="' + COL[name] + '"/>');
      if (h >= 12) {
        var fc = (name === '自由行動' || name === '不在') ? '#17324D' : '#fff';
        o.push('<text x="' + f1(x + bw / 2) + '" y="' + f1(y + h / 2 + 3.5) + '" font-size="10" font-weight="700" fill="' + fc + '" text-anchor="middle">' + v + '</text>');
      }
    });
    o.push('<text x="' + f1(x + bw / 2) + '" y="' + (top + ch + 12) + '" font-size="9" text-anchor="middle" fill="#17324D">' + label + '</text>');
  }
  DAYS.forEach(function (d, g) {
    var x0 = pl + g * gw + gw * 0.5 - bw - 2, c = agg.lunch[g];
    col(x0, [['ゴルフ', cnt(c, 'ゴルフに参加')], ['観光・町ブラ', cnt(c, '観光・町ブラに参加')], ['自由行動', cnt(c, '自由行動')], ['不在', sumPrefix(c, '不在')]], '昼');
    var x1 = x0 + bw + 4, di = DINNER_DAYS.indexOf(d);
    if (d === '4/10(土)') {
      col(x1, [['宴会', agg.banquet], ['不在', n - agg.banquet]], '夜');
    } else if (di >= 0) {
      var c2 = agg.dinner[di];
      col(x1, [['みんなで食事', cnt(c2, 'みんなで食事に参加')], ['自由行動', cnt(c2, '自由行動(個別夕食)')], ['不在', sumPrefix(c2, '不在')]], '夜');
    } else {
      o.push('<text x="' + f1(x1 + bw / 2) + '" y="' + (top + ch + 12) + '" font-size="9" text-anchor="middle" fill="#17324D">夜</text>');
      o.push('<text x="' + f1(x1 + bw / 2) + '" y="' + (top + ch - 6) + '" font-size="8.5" text-anchor="middle" fill="#5B7083">なし</text>');
    }
    o.push('<text x="' + f1(pl + g * gw + gw / 2) + '" y="' + (top + ch + 28) + '" font-size="10.5" font-weight="700" text-anchor="middle" fill="#0A4A55">' + d + '</text>');
    if (d === '4/10(土)') o.push('<text x="' + f1(pl + g * gw + gw / 2) + '" y="' + (top + ch + 41) + '" font-size="8.5" text-anchor="middle" fill="#B3362E" font-weight="700">★夜は全員で宴会 17:00〜</text>');
  });
  o.push('</svg>');
  var leg = ['ゴルフ','観光・町ブラ','みんなで食事','宴会','自由行動','不在'].map(function (k) { return '<span class="lg"><i style="background:' + COL[k] + '"></i>' + k + '</span>'; }).join('');
  return o.join('') + '<div class="legend" style="margin-top:2px">' + leg + '<span class="lg" style="color:#5B7083">縦軸は人数</span></div>';
}

function foodBars(counter, order, color) {
  var items = order.map(function (k, i) { return { k: k, v: cnt(counter, k), i: i }; });
  items.sort(function (a, b) { return (b.v - a.v) || (a.i - b.i); });
  var m = Math.max.apply(null, items.map(function (x) { return x.v; }).concat([1]));
  return items.map(function (it, rank) {
    var c = (rank < 3 && it.v) ? color : (it.v ? '#8FCBCB' : '#E3E9EA');
    return '<div class="frow"><div class="fname">' + esc(it.k) + '</div><div class="ftrack"><div class="fbar" style="width:' + f1(it.v / m * 100) + '%;background:' + c + '"></div></div><div class="fval">' + it.v + '</div></div>';
  }).join('');
}

function ghost(inner, msg, sub, scroll) {
  return '<div class="card gh"><span class="badge">見本</span>' + (scroll ? '<div class="scroll">' + inner + '</div>' : inner) +
    '<div class="veil"><div class="msg">' + msg + '<small>' + sub + '</small></div></div></div>';
}

// ===== 名前で見せる部分（2026-11-28 追加）=====
var ABBR = {
  'ゴルフに参加': ['ゴ', 'ゴルフ'], '観光・町ブラに参加': ['観', '観光・町ブラ'], '自由行動': ['自', '自由行動'],
  'みんなで食事に参加': ['食', 'みんなで食事'], '自由行動(個別夕食)': ['自', '自由行動'],
  '出席する': ['宴', '宴会'], 'やむを得ず欠席': ['欠', '不在']
};
function people_(rows) {
  var ps = rows.filter(function (r) { return String(r[1] == null ? '' : r[1]).trim() !== ''; }).map(function (r) {
    var v = function (i) { return r[i] == null ? '' : String(r[i]); };
    return { name: v(1).trim(), arr: v(18), dep: v(19), banq: v(14),
      lunch: [v(4), v(5), v(6), v(7), v(8), v(9)], dinner: [v(10), v(11), v(12), v(13)] };
  });
  return ps;  // 並びは getRows_ で名簿の順にそろえてある
}
function namesOf_(list) { return list.map(function (p) { return esc(p.name); }).join('、'); }
function shortDate_(v) { v = String(v || ''); return v ? v.replace(/\([^)]*\)/, '') : '－'; }
function cell_(v) {
  v = String(v == null ? '' : v);
  if (!v) return '<td></td>';
  var a = ABBR[v] || (v.indexOf('不在') === 0 ? ['－', '不在'] : [v.slice(0, 1), '不在']);
  var dark = (a[1] === '自由行動' || a[1] === '不在');
  return '<td><span class="k" style="background:' + COL[a[1]] + ';color:' + (dark ? '#17324D' : '#fff') + '">' + esc(a[0]) + '</span></td>';
}
function banquetBlock_(ps) {
  var yes = ps.filter(function (p) { return p.banq === '出席する'; });
  var no = ps.filter(function (p) { return p.banq === 'やむを得ず欠席'; }).length;
  return '<div class="card banq"><b>出席 ' + yes.length + '人</b>' + (no ? '<span class="c">(欠席 ' + no + '人)</span>' : '') +
    '<br><span class="c">名前は、下の「一人ずつの予定」の表で見られます</span></div>';
}
function dayBlock_(ps) {
  return '<div class="who">' + DAYS.map(function (d, g) {
    var out = [];
    function add(label, color, list) {
      if (!list.length) return;
      out.push('<div class="wrow"><span class="wlab"><i style="background:' + color + '"></i>' + label + '</span><span class="wnames">' + namesOf_(list) + '<span class="c">' + list.length + '人</span></span></div>');
    }
    function by(f) { return ps.filter(f); }
    add('到着', '#0E7C86', by(function (p) { return p.arr.indexOf(d) === 0; }));
    add('昼 ゴルフ', COL['ゴルフ'], by(function (p) { return p.lunch[g] === 'ゴルフに参加'; }));
    add('昼 観光・町ブラ', COL['観光・町ブラ'], by(function (p) { return p.lunch[g] === '観光・町ブラに参加'; }));
    add('昼 自由行動', COL['自由行動'], by(function (p) { return p.lunch[g] === '自由行動'; }));
    if (d === '4/10(土)') {
      add('夜 メイン宴会', COL['宴会'], by(function (p) { return p.banq === '出席する'; }));
    } else {
      var di = DINNER_DAYS.indexOf(d);
      if (di >= 0) {
        add('夜 みんなで食事', COL['みんなで食事'], by(function (p) { return p.dinner[di] === 'みんなで食事に参加'; }));
        add('夜 自由行動', COL['自由行動'], by(function (p) { return p.dinner[di] === '自由行動(個別夕食)'; }));
      }
    }
    add('出発', '#F26B5B', by(function (p) { return p.dep.indexOf(d) === 0; }));
    if (d === '4/13(火)') add('4/14以降に出発', '#F26B5B', by(function (p) { return p.dep.indexOf('4/14') === 0; }));
    var star = d === '4/10(土)' ? '<small>★夜は全員で宴会 17:00〜</small>' : '';
    return '<div class="dcard"><h3>' + d + star + '</h3>' + (out.length ? out.join('') : '<div class="empty">この日の予定は、まだ入っていません。</div>') + '</div>';
  }).join('') + '</div>';
}
// 一列の中で、活動ごとの人数を「ゴ3」「観2」のように並べる（人数の行に使う）
function dayCount_(vals) {
  var order = [['ゴ', 'ゴルフ', '#0E7C86'], ['観', '観光・町ブラ', '#D2503F'], ['食', 'みんなで食事', '#7B5EA7'], ['宴', '宴会', '#B3362E'], ['自', '自由行動', '#8A5A0B']];
  var c = {};
  vals.forEach(function (v) { var a = ABBR[v]; if (a) c[a[1]] = (c[a[1]] || 0) + 1; });
  return order.filter(function (o) { return c[o[1]]; })
    .map(function (o) { return '<span style="color:' + o[2] + '">' + o[0] + c[o[1]] + '</span>'; }).join('<br>');
}
// ps は本物の回答のあとに見本の行をつないだ全員。nReal は本物の人数（人数の行は本物だけで数える）
// 日付の見出しの色：土曜は青、日曜は赤、宴会の日（4/10）はオレンジ
function dayClass_(d) {
  if (d === '4/10(土)') return 'party';
  if (d.indexOf('(土)') >= 0) return 'sat';
  if (d.indexOf('(日)') >= 0) return 'sun';
  return '';
}
function personTable_(ps, nReal) {
  var h = '<tr><th class="n">名前</th>';
  DAYS.forEach(function (d) {
    var c = dayClass_(d);
    h += '<th class="' + c + '">' + d + '<br>昼</th>' + (d === '4/13(火)' ? '' : '<th class="' + c + '">' + d + '<br>夜</th>');
  });
  h += '</tr>';
  ps.forEach(function (p, pi) {
    h += '<tr' + (pi >= nReal ? ' class="demo"' : '') + '><td class="n">' + esc(p.name) + '</td>';
    DAYS.forEach(function (d, g) {
      h += cell_(p.lunch[g]);
      if (d === '4/10(土)') h += cell_(p.banq);
      else if (d !== '4/13(火)') h += cell_(p.dinner[DINNER_DAYS.indexOf(d)]);
    });
    h += '</tr>';
  });
  var leg = [['ゴ', 'ゴルフ', 'ゴルフ'], ['観', '観光・町ブラ', '観光・町ブラ'], ['食', 'みんなで食事', 'みんなで食事'], ['宴', '宴会', 'メイン宴会'], ['自', '自由行動', '自由行動'], ['－', '不在', '不在'], ['欠', '不在', '宴会を欠席']].map(function (x) {
    var dark = (x[1] === '自由行動' || x[1] === '不在');
    return '<span class="lg"><span class="k" style="background:' + COL[x[1]] + ';color:' + (dark ? '#17324D' : '#fff') + '">' + x[0] + '</span> ' + x[2] + '</span>';
  }).join('');
  var rs = ps.slice(0, nReal);
  var foot = '<tr><td class="n">人数' + (ps.length > nReal ? '<br><span class="sm">本物のみ</span>' : '') + '</td>';
  DAYS.forEach(function (d, g) {
    foot += '<td>' + dayCount_(rs.map(function (p) { return p.lunch[g]; })) + '</td>';
    if (d === '4/10(土)') foot += '<td>' + dayCount_(rs.map(function (p) { return p.banq; })) + '</td>';
    else if (d !== '4/13(火)') foot += '<td>' + dayCount_(rs.map(function (p) { return p.dinner[DINNER_DAYS.indexOf(d)]; })) + '</td>';
  });
  foot += '</tr>';
  return '<div class="pscroll"><table class="ptable">' + h + '<tfoot>' + foot + '</tfoot></table></div><div class="legend">' + leg + '</div>';
}

function buildHtml(rows, dateStr, only) {
  var onlyFood = (only === 'food');
  var agg = aggregate(rows), n = agg.n, ps = people_(rows);
  var allPs = ps.concat(people_(demoFor_(ps.length)));
  var nodata = '<div class="empty">まだ回答がありません。回答が入ると、ここに自動でグラフが出ます。</div>';
  var chips = '<div class="chip"><b>' + n + '</b><span>回答した人 / 名簿' + ROSTER + '名</span></div>' +
    '<div class="chip c2"><b>' + agg.banquet + '</b><span>4/10 メイン宴会 出席</span></div>' +
    '<div class="chip c3"><b>' + Math.max(ROSTER - n, 0) + '</b><span>まだ回答していない人</span></div>';
  var sa = n ? null : aggregate(SAMPLE_ROWS);
  var flow = n ? '<div class="card"><div class="scroll">' + flowChart(agg) + '</div></div>' : ghost(flowChart(sa), 'これは見本です。回答が入ると、いつ来て・いつ帰るかの人数が、ここにグラフで出ます。', '上が到着、下が出発。回答が増えるほど山が高くなります。', true);
  var foods = '<div class="two"><div><div class="sub">夜ごはん</div>' + foodBars(n ? agg.fn : sa.fn, FOOD_NIGHT, '#F26B5B') + '</div><div><div class="sub">昼ごはん・軽食</div>' + foodBars(n ? agg.fl : sa.fl, FOOD_LUNCH, '#0E7C86') + '</div></div>';
  var food = n ? '<div class="card">' + foods + '</div>' : ghost(foods, '票が入ると、人気の順に自動で並び替わり、上位3つの色が濃くなります。', 'いまは見本です。夜ごはんも昼ごはんも同じです。', false);
  if (only === 'flow') return '<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>いつ来て、いつ帰る</title><style>' + CSS + '</style></head><body><div class="wrap"><div class="page"><div class="body"><h2>いつ来て、いつ帰る？ <em>上が到着、下が出発。下の山は現地にいる人数</em></h2>' + flow + '</div></div></div></body></html>';
  if (onlyFood) return '<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>食べたいものランキング</title><style>' + CSS + '</style></head><body><div class="wrap"><div class="page"><div class="body"><h2>食べたいものランキング <em>回答の多い順・上位3つは色が濃くなります</em></h2>' + food + '</div></div></div></body></html>';
  return '<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>同窓会 in 沖縄 2027 だより</title><style>' + CSS + '</style></head><body>' +
    '<div class="wrap"><div class="page">' +
    '<div class="hero">' + headerSvg() + '<div class="t"><div class="kicker">ALUMNI NEWS ─ いつでも最新</div><h1>同窓会 in 沖縄 2027<small>潮風と、再会と。</small></h1>' +
    '<div class="dim"><span>4/8(木)</span><div class="l"></div><span>4/13(火) 5泊6日</span></div></div></div>' +
    '<div class="body"><p class="lead">南の島の風にあたりながら、ゆっくり集まりましょう。このページは、開くたびに最新の回答からグラフを作っています(' + dateStr + ' 現在)。</p>' +
    '<div class="chips">' + chips + '</div>' +
    '<a class="topbtn" href="' + FORM_URL + '" target="_top">✎ 参加する日の予定を入れる（約2分）</a><div class="topnote">まだの方はこちら。締切は 11月30日（仮）です</div>' +
    (n ?
      '<h2>一人ずつの予定 <em>各日の昼と夜。表は横に動かせます</em></h2>' + personTable_(allPs, ps.length) +
        (allPs.length > ps.length ? '<p class="note">※「架空○さん（見本）」の行は、人が増えるとどう見えるかを見せる見本です（実際の回答ではありません）。本物の回答が1人入るたびに、1行ずつ消えます。</p>' : '')
      : '<h2>だれが参加する? <em>名前で見る</em></h2><div class="card empty">まだ回答がありません。回答が入ると、ここに名前と予定が出ます。</div>') +
    '<h2>食べたいものランキング <em>回答の多い順・上位3つは色が濃くなります</em></h2>' +
    food +
    '<h2>お知らせ</h2><div class="card info"><ul>' +
    '<li><b>回答の締切:</b> 2026年11月30日(仮)。予定が変わったら、同じフォームから入力し直してください(最後の回答を使います)。</li>' +
    '<li><b>昼の手配:</b> ゴルフ・観光は、沖縄在住の津嘉山さんと石橋さんにお願いする予定です(調整中)。</li>' +
    '<li><b>宿泊:</b> 各自でお願いします。目安はホテルルートイン那覇旭橋駅東(約8,500円)、東横INN那覇旭橋駅前(約7,200円〜)で、徒歩圏内です。料金は時期で変わります。</li>' +
    '<li><b>航空券:</b> JALは搭乗の360日前の午前0時、ANAは355日前の午前9時から予約できます。4/8〜4/13分は、すでに予約できます。JALのウルトラ先得は75日前(4/8搭乗なら2027年1月23日)まで、スーパー先得は55日前(同2月12日)までです。</li>' +
    '<li><b>格安航空・LCC:</b> 2026年12月中旬〜2027年1月下旬に順次発売の見込みです(予測)。</li></ul></div>' +
    '<p class="note">ページを開き直すと、最新の状況になります。印刷するときは、ブラウザの「印刷」からPDFにもできます。</p>' +
    '</div><div class="foot">' + footerSvg() + '</div></div></div></body></html>';
}

