import React from "react";

import { Navbar } from "@/components/layout/Navbar"

export default function DragonsDen() {
  // Use exact HTML content that we were given by the management team.
  // This is a static HTML page that we will render inside a React component.
  const body = `
<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>

<title>Masjid Al Ezz Dragon&#39;s Den</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,600..800&family=Inter:wght@400;500;600;700&family=Amiri:wght@400;700&display=swap">
<style>
/* Layout concept: plum masjid-hall hero with an arch window holding the prize stack,
   then light sections that walk from prizes to the night's order, workshops, entry options and the form. */
:root {
  --plum: #620043;
  --plum-deep: #3F002B;
  --amber: #F59E0B;
  --gold: #FCD34D;
  --paper: #FFFFFF;
  --wash: #FBF4F8;
  --line: #E8D5E0;
  --text: #21242C;
  --muted: #5E5563;
  --accent: #620043;
  --on-plum: #FFFFFF;
  --on-plum-muted: #E7CFDD;
  --focus: #B45309;
  --good: #166534;
  --good-bg: #E7F5EC;
  --warn: #92400E;
  --warn-bg: #FEF3C7;
  --display: "Source Serif 4", Georgia, "Times New Roman", serif;
  --body: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --arabic: "Amiri", "Noto Naskh Arabic", "Times New Roman", serif;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --paper: #170810; --wash: #21101A; --line: #4A2A3D; --text: #F6EBF1; --muted: #C9B3C0;
    --accent: #FCD34D; --focus: #FCD34D; --good: #86EFAC; --good-bg: #12301D; --warn: #FDE68A; --warn-bg: #3A2A08;
    color-scheme: dark;
  }
}
:root[data-theme="dark"] {
  --paper: #170810; --wash: #21101A; --line: #4A2A3D; --text: #F6EBF1; --muted: #C9B3C0;
  --accent: #FCD34D; --focus: #FCD34D; --good: #86EFAC; --good-bg: #12301D; --warn: #FDE68A; --warn-bg: #3A2A08;
  color-scheme: dark;
}

* { box-sizing: border-box; }
body { margin: 0; background: var(--paper); color: var(--text); font-family: var(--body); font-size: 1.0625rem; line-height: 1.6; -webkit-font-smoothing: antialiased; }
h1, h2, h3 { font-family: var(--display); margin: 0; text-wrap: balance; }
h1 { font-weight: 800; font-size: clamp(2.5rem, 6.6vw, 4.8rem); line-height: 1.02; letter-spacing: -0.02em; }
h2 { font-weight: 700; font-size: clamp(1.9rem, 4.2vw, 3rem); line-height: 1.08; letter-spacing: -0.015em; color: var(--accent); }
h3 { font-weight: 700; font-size: 1.4rem; line-height: 1.2; }
p { margin: 0; }
a { color: inherit; }
:focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; }

.wrap { max-width: 1140px; margin: 0 auto; padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); }
.eyebrow { font-size: 0.78rem; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: var(--accent); }
.on-plum .eyebrow { color: var(--gold); }

.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; font: 700 1rem/1 var(--body); padding: 1rem 1.6rem; border-radius: 10px; border: 2px solid var(--amber); background: var(--amber); color: #2A1500; text-decoration: none; cursor: pointer; transition: transform .15s ease, background .15s ease; }
.btn:hover { transform: translateY(-2px); background: #FFB020; }
.btn-line { background: transparent; color: var(--on-plum); border-color: rgba(255,255,255,.55); }
.btn-line:hover { background: rgba(255,255,255,.1); }
.btn-plum { background: var(--plum); border-color: var(--plum); color: #fff; }
.btn-plum:hover { background: #7A0A56; }
.btn-sm { padding: .7rem 1.1rem; font-size: .92rem; }

/* ---------- plum hero ---------- */
.on-plum { background: var(--plum); color: var(--on-plum); position: relative; overflow: hidden; }
.plus { position: absolute; inset: 0; width: 100%; height: 100%; }
.plus path { stroke: rgba(255,255,255,.08); stroke-width: 1.5; fill: none; }

.nav { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-block: 14px; }
.brand { display: flex; align-items: center; gap: 12px; text-decoration: none; }
.brand .ar { font-family: var(--arabic); font-size: 2.1rem; line-height: 1; color: var(--gold); }
.brand .nm { display: flex; flex-direction: column; line-height: 1.15; font-weight: 600; font-size: .95rem; }
.brand .nm small { font-weight: 500; font-size: .72rem; letter-spacing: .12em; text-transform: uppercase; color: var(--on-plum-muted); }

.hero-grid { position: relative; display: grid; grid-template-columns: 1.15fr .85fr; gap: clamp(28px, 5vw, 64px); align-items: center; padding-block: clamp(28px, 5vw, 64px) clamp(44px, 6vw, 84px); }
.hero-grid > * { min-width: 0; }
.hero-copy { display: flex; flex-direction: column; gap: 22px; align-items: flex-start; }
.hero-copy h1 em { font-style: normal; color: var(--gold); }
.lede { font-size: clamp(1.08rem, 2vw, 1.28rem); color: var(--on-plum-muted); max-width: 33em; }
.lede strong { color: #fff; font-weight: 600; }
.cta-row { display: flex; flex-wrap: wrap; gap: 12px; }
.facts { list-style: none; margin: 6px 0 0; padding: 20px 0 0; border-top: 1px solid rgba(255,255,255,.22); width: 100%; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px 24px; }
.facts li { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.facts b { font-family: var(--display); font-size: clamp(1.15rem, 3vw, 1.5rem); line-height: 1.15; }
.facts span { font-size: .74rem; letter-spacing: .14em; text-transform: uppercase; color: var(--on-plum-muted); }

.arch-wrap { display: grid; place-items: center; }
.arch { width: min(100%, 410px); height: auto; display: block; }
.a-out { fill: var(--plum-deep); stroke: var(--amber); stroke-width: 3; }
.a-in { fill: none; stroke: var(--gold); stroke-width: 1.2; stroke-dasharray: 2 6; }
.a-star { fill: var(--gold); }
.a-lab { font: 700 12px var(--body); letter-spacing: .24em; fill: var(--on-plum-muted); }
.a-big { font: 800 62px var(--display); fill: var(--gold); letter-spacing: -.02em; }
.a-row { stroke: rgba(255,255,255,.2); stroke-width: 1; }
.a-place { font: 700 15px var(--body); letter-spacing: .1em; fill: var(--on-plum-muted); }
.a-amt { font: 800 28px var(--display); fill: #fff; }
.a-amt.first { fill: var(--amber); }

/* ---------- sections ---------- */
section.s { padding-block: clamp(52px, 8vw, 104px); }
.head { display: flex; flex-direction: column; gap: 14px; max-width: 40rem; margin-bottom: clamp(28px, 5vw, 52px); }
.head p { color: var(--muted); }

.prizes-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(28px, 6vw, 80px); align-items: end; }
.prizes-grid > * { min-width: 0; }
.prizes-copy { display: flex; flex-direction: column; gap: 18px; align-items: flex-start; align-self: center; }
.prizes-copy p { color: var(--muted); max-width: 30em; }
.podium { list-style: none; margin: 0; padding: 0; display: flex; align-items: flex-end; gap: 10px; border-bottom: 4px solid var(--amber); }
.step { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
.p1 { order: 2; } .p2 { order: 1; } .p3 { order: 3; }
.amt { font-family: var(--display); font-weight: 800; font-size: clamp(1.3rem, 4.2vw, 2.1rem); letter-spacing: -.02em; line-height: 1; text-align: center; font-variant-numeric: tabular-nums; color: var(--accent); }
.bar { border-radius: 10px 10px 0 0; padding: 14px 8px; display: flex; justify-content: center; align-items: flex-start; }
.place { font-family: var(--display); font-weight: 800; font-size: clamp(1.6rem, 5vw, 2.8rem); line-height: 1; }
.p1 .bar { height: 250px; background: var(--amber); color: #2A1500; }
.p2 .bar { height: 185px; background: var(--plum); color: #fff; }
.p3 .bar { height: 130px; background: transparent; border: 2px solid var(--plum); border-bottom: 0; color: var(--accent); }

.wash { background: var(--wash); border-block: 1px solid var(--line); }
.flow { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; position: relative; }
.flow li { position: relative; padding: 0 24px 0 0; display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.flow li::before { content: ""; height: 4px; background: var(--plum); border-radius: 2px; margin-bottom: 14px; }
.flow li:nth-child(2)::before { background: var(--amber); }
.flow li:nth-child(3)::before { background: var(--gold); }
.flow .when { font-size: .78rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--accent); }
.flow p { color: var(--muted); }

.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
.card { background: var(--paper); border: 1px solid var(--line); border-radius: 12px; padding: 26px; display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.card .ic { width: 52px; height: 52px; border-radius: 12px; background: var(--plum); display: grid; place-items: center; }
.card .ic svg { width: 28px; height: 28px; fill: none; stroke: var(--gold); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.card p { color: var(--muted); }
.chips { list-style: none; margin: 2px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
.chips li { font-size: .84rem; font-weight: 600; padding: 5px 12px; border-radius: 999px; background: var(--wash); border: 1px solid var(--line); color: var(--accent); }

.tiers { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 18px; }
.tier { text-align: left; font: inherit; color: inherit; background: var(--paper); border: 2px solid var(--line); border-radius: 12px; padding: 24px; display: flex; flex-direction: column; gap: 8px; cursor: pointer; min-width: 0; transition: border-color .15s ease, transform .15s ease; }
.tier:hover { border-color: var(--plum); transform: translateY(-3px); }
.tier .k { font-size: .76rem; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: var(--muted); }
.tier .v { font-family: var(--display); font-weight: 800; font-size: 2.6rem; line-height: 1; color: var(--accent); }
.tier .v small { font-family: var(--body); font-size: .95rem; font-weight: 500; color: var(--muted); }
.tier p { color: var(--muted); font-size: .98rem; }
.tier .go { margin-top: 6px; font-weight: 700; color: var(--accent); }

/* ---------- registration ---------- */
.reg { background: var(--plum); color: var(--on-plum); position: relative; overflow: hidden; }
.reg-grid { position: relative; display: grid; grid-template-columns: .8fr 1.2fr; gap: clamp(28px, 6vw, 72px); align-items: start; }
.reg-grid > * { min-width: 0; }
.reg-side { display: flex; flex-direction: column; gap: 18px; position: sticky; top: 24px; }
.reg-side h2 { color: #fff; }
.reg-side p { color: var(--on-plum-muted); }
.sum { margin-top: 6px; padding: 18px 20px; border: 1px solid rgba(255,255,255,.28); border-radius: 12px; background: rgba(0,0,0,.16); display: flex; flex-direction: column; gap: 4px; }
.sum .k { font-size: .74rem; letter-spacing: .14em; text-transform: uppercase; color: var(--on-plum-muted); }
.sum .t { font-family: var(--display); font-weight: 800; font-size: 2.4rem; line-height: 1.1; color: var(--gold); font-variant-numeric: tabular-nums; }
.sum .n { font-size: .92rem; color: var(--on-plum-muted); }

.panel { background: var(--paper); color: var(--text); border-radius: 16px; padding: clamp(20px, 4vw, 40px); }
form { display: flex; flex-direction: column; gap: 22px; }
fieldset { border: 0; margin: 0; padding: 0; min-width: 0; display: flex; flex-direction: column; gap: 16px; }
fieldset[hidden] { display: none; }
legend { font-family: var(--display); font-weight: 700; font-size: 1.2rem; color: var(--accent); padding: 0; margin-bottom: 4px; }
.modes { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.mode input { position: absolute; opacity: 0; pointer-events: none; }
.mode span { display: flex; flex-direction: column; gap: 2px; padding: 14px 16px; border: 2px solid var(--line); border-radius: 12px; cursor: pointer; height: 100%; }
.mode b { font-size: 1rem; }
.mode small { color: var(--muted); font-size: .86rem; }
.mode input:checked + span { border-color: var(--plum); background: var(--wash); box-shadow: inset 0 0 0 1px var(--plum); }
.mode input:focus-visible + span { outline: 3px solid var(--focus); outline-offset: 2px; }
.mode { position: relative; display: block; }

.row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.row2 > * { min-width: 0; }
.f { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.f label, .f .lab { font-weight: 600; font-size: .95rem; }
.f .opt { font-weight: 400; color: var(--muted); }
.f .hint { font-size: .86rem; color: var(--muted); }
input[type="text"], input[type="email"], input[type="tel"], input[type="number"], select, textarea {
  font: inherit; color: var(--text); background: var(--paper); border: 1.5px solid var(--line); border-radius: 10px; padding: 12px 14px; width: 100%; min-width: 0;
}
textarea { min-height: 110px; resize: vertical; }
input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 3px solid var(--focus); outline-offset: 1px; border-color: var(--plum); }
.checks { display: flex; flex-direction: column; gap: 10px; }
.chk { display: flex; gap: 10px; align-items: flex-start; font-size: .98rem; }
.chk input { width: 20px; height: 20px; margin: 2px 0 0; accent-color: var(--plum); flex: none; }
.notice { font-size: .92rem; padding: 12px 14px; border-radius: 10px; background: var(--warn-bg); color: var(--warn); }
.submit-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
.submit-row p { font-size: .88rem; color: var(--muted); }

.result { display: flex; flex-direction: column; gap: 16px; }
.result[hidden] { display: none; }
.result h3 { color: var(--accent); font-size: 1.7rem; }
.badge { display: inline-flex; align-self: flex-start; font-weight: 700; font-size: .84rem; padding: 6px 12px; border-radius: 999px; }
.badge.ok { background: var(--good-bg); color: var(--good); }
.badge.no { background: var(--warn-bg); color: var(--warn); }
.copy-box { width: 100%; font: .9rem/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; min-height: 190px; background: var(--wash); }
.copy-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
.mono { font-weight: 700; word-break: break-all; }

footer { background: var(--plum-deep); color: var(--on-plum-muted); }
.foot { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px 28px; padding-block: 28px; font-size: .92rem; }
.foot a { color: #fff; text-underline-offset: 4px; }
.foot .ar { font-family: var(--arabic); font-size: 1.6rem; color: var(--gold); }

@media (max-width: 860px) {
  .hero-grid, .prizes-grid, .reg-grid { grid-template-columns: 1fr; }
  .arch-wrap { order: -1; }
  .arch { width: min(78vw, 330px); }
  .p1 .bar { height: 200px; } .p2 .bar { height: 145px; } .p3 .bar { height: 100px; }
  .flow { grid-template-columns: 1fr; gap: 28px; }
  .flow li { padding-right: 0; }
  .reg-side { position: static; }
  .row2 { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .btn, .tier { transition: none; }
  .btn:hover, .tier:hover { transform: none; }
}
.logo{height:64px;width:auto;display:block}
.logo-f{height:56px;width:auto;display:block}
.tier{text-decoration:none;color:inherit}
.zlink{font-size:.9rem;word-break:break-all;opacity:.9}
.zmail{color:var(--gold)}
.qr{margin:0;justify-self:center;background:#fff;color:#21242C;border-radius:16px;padding:20px 20px 14px;display:flex;flex-direction:column;align-items:center;gap:10px;max-width:100%}
.qr img{width:min(220px,100%);height:auto;image-rendering:pixelated;display:block}
.qr figcaption{font-weight:700;font-size:.95rem}
</style>

<header class="on-plum">
  <svg class="plus" aria-hidden="true" focusable="false">
    <defs><pattern id="plus" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M15 11v8M11 15h8"/></pattern></defs>
    <rect width="100%" height="100%" fill="url(#plus)"/>
  </svg>
  <div class="wrap">
    <div class="hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">Al-Ezz Pitch Competition</p>
        <h1>Masjid Al Ezz <em>Dragon's Den</em></h1>
        <p class="lede">Got an idea that could change the neighbourhood? Step into the Den. Build a presentation or live demo with AI tools, face the masjid board, and show them the good it can do and the revenue it can earn. One pitch takes the prize. <strong>Open to high school students and up. Free to watch.</strong></p>
        <div class="cta-row">
          <a class="btn" href="https://www.zeffy.com/en-CA/ticketing/masjid-al-ezz-pitch-competition" target="_blank" rel="noopener">Get tickets</a>
          <a class="btn btn-line" href="#night">How the night runs</a>
        </div>
        <ul class="facts">
          <li><b>Sun, Jan 3</b><span>2027</span></li>
          <li><b>3 to 9 PM</b><span>Pitches after Isha, snacks served</span></li>
          <li><b>Masjid Al-Ezz</b><span>10 Falconer Dr, Unit 8</span></li>
        </ul>
      </div>

      <div class="arch-wrap">
        <svg class="arch" viewBox="0 0 400 490" role="img" aria-label="Prize stack: first place $200, second place $100">
          <path class="a-out" d="M30 470V200A170 170 0 0 1 370 200V470Z"/>
          <path class="a-in" d="M54 470V204A146 146 0 0 1 346 204V470Z"/>
          <g class="a-star" transform="translate(200 104)">
            <rect x="-17" y="-17" width="34" height="34"/>
            <rect x="-17" y="-17" width="34" height="34" transform="rotate(45)"/>
          </g>
          <text class="a-lab" x="200" y="166" text-anchor="middle">PRIZE POOL</text>
          <text class="a-big" x="200" y="232" text-anchor="middle">$300</text>
          <line class="a-row" x1="96" y1="272" x2="304" y2="272"/>
          <text class="a-place" x="104" y="322">1ST</text><text class="a-amt first" x="296" y="326" text-anchor="end">$200</text>
          <line class="a-row" x1="96" y1="346" x2="304" y2="346"/>
          <text class="a-place" x="104" y="396">2ND</text><text class="a-amt" x="296" y="400" text-anchor="end">$100</text>
          <line class="a-row" x1="96" y1="420" x2="304" y2="420"/>
          
        </svg>
      </div>
    </div>
  </div>
</header>

<main>
  <section class="s wash" id="theme">
    <div class="wrap">
      <div class="head">
        <p class="eyebrow">The challenge</p>
        <h2>Bring an idea that helps the community.</h2>
        <p>Use AI tools to build a presentation or live demo, then show the masjid board the good it can do and the revenue it can earn.</p>
      </div>
      <ol class="flow">
        <li><span class="when">Bring</span><h3>The idea</h3><p>Something that helps the community, whether a business, a product, a service or a creative project.</p></li>
        <li><span class="when">Build</span><h3>The presentation</h3><p>Use AI tools to put together a presentation or a live demo.</p></li>
        <li><span class="when">Pitch</span><h3>The business case</h3><p>Show the masjid board the good it can do and the revenue it can earn. Best pitch presentation wins.</p></li>
      </ol>
    </div>
  </section>

  <section class="s" id="prizes">
    <div class="wrap prizes-grid">
      <div class="prizes-copy">
        <p class="eyebrow">The prizes</p>
        <h2>Two pitches walk away with cash.</h2>
        <p>First place takes $200 and second place takes $100. The best presentation wins. A business, a product, a service or a creative project: bring the idea that helps the community, then defend it in the Den.</p>
        <a class="btn btn-plum" href="https://www.zeffy.com/en-CA/ticketing/masjid-al-ezz-pitch-competition" target="_blank" rel="noopener">Get tickets</a>
      </div>
      <ol class="podium" aria-label="Prize amounts by place">
        <li class="step p1"><span class="amt">$200</span><div class="bar"><span class="place">1st</span></div></li>
        <li class="step p2"><span class="amt">$100</span><div class="bar"><span class="place">2nd</span></div></li>
        
      </ol>
    </div>
  </section>

  <section class="s wash" id="night">
    <div class="wrap">
      <div class="head">
        <p class="eyebrow">The night</p>
        <h2>Settle in. Pitch after Isha. Refresh together.</h2>
        <p>Doors open at 3 PM and we wrap up by 9 PM.</p>
      </div>
      <ol class="flow">
        <li><span class="when">3 PM</span><h3>Doors open</h3><p>Come in, find a seat and meet the community before the pitches begin.</p></li>
        <li><span class="when">After Isha</span><h3>The pitches</h3><p>Participants take the floor and pitch their ideas to the masjid board and the community.</p></li>
        <li><span class="when">After the pitches</span><h3>Snacks and refreshments</h3><p>Snacks and refreshments only. No dinner is served.</p></li>
      </ol>
    </div>
  </section>

    <section class="s wash" id="entry">
    <div class="wrap">
      <div class="head">
        <p class="eyebrow">Ways to join</p>
        <h2>Free to watch. A small fee to pitch.</h2>
        <p>Pick an option, then grab your ticket on Zeffy.</p>
      </div>
      <div class="tiers">
        <a class="tier" href="https://www.zeffy.com/en-CA/ticketing/masjid-al-ezz-pitch-competition" target="_blank" rel="noopener">
          <span class="k">Watch</span>
          <span class="v">Free</span>
          <p>Come watch the pitches and stay for snacks and refreshments. Grab a free ticket so we plan enough for everyone.</p>
          <span class="go">Get a free ticket &rarr;</span>
        </a>
        <a class="tier" href="https://www.zeffy.com/en-CA/ticketing/masjid-al-ezz-pitch-competition" target="_blank" rel="noopener">
          <span class="k">Pitch solo</span>
          <span class="v">$5 <small>per person</small></span>
          <p>One person, one idea. Pitch for your chance at the $300 prize pool.</p>
          <span class="go">Get a pitch ticket &rarr;</span>
        </a>
        <a class="tier" href="https://www.zeffy.com/en-CA/ticketing/masjid-al-ezz-pitch-competition" target="_blank" rel="noopener">
          <span class="k">Pitch as a team</span>
          <span class="v">$10 <small>per team</small></span>
          <p>Build the idea together and pitch as one. One fee covers the whole team.</p>
          <span class="go">Get a team ticket &rarr;</span>
        </a>
      </div>
    </div>
  </section>

  <section class="s reg" id="tickets">
    <div class="wrap reg-grid">
      <div class="reg-side">
        <p class="eyebrow" style="color:var(--gold)">Tickets</p>
        <h2>Grab your seat in the Den.</h2>
        <p>Every ticket, including the free ones for watching, is on Zeffy. Scan the QR code with your phone or use the link.</p>
        <a class="btn" href="https://www.zeffy.com/en-CA/ticketing/masjid-al-ezz-pitch-competition" target="_blank" rel="noopener">Get tickets on Zeffy</a>
        <p class="zlink">https://www.zeffy.com/en-CA/ticketing/masjid-al-ezz-pitch-competition</p>
        <p>Questions? <span class="zmail">events@masjidalezz.com</span></p>
      </div>
      <figure class="qr">
        <img src="data:image/png;base64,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" alt="QR code that opens the Zeffy ticket page for the Masjid Al Ezz Pitch Competition" width="220" height="220">
        <figcaption>Scan to get tickets</figcaption>
      </figure>
    </div>
  </section>
</main>

<footer>
  <div class="wrap foot">
    <span>Masjid Al-Ezz · 10 Falconer Drive, Unit 8, Mississauga, ON</span>
    <img class="logo-f" src="data:image/png;base64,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" alt="Masjid Al-Ezz" width="107" height="56">
  </div>
</footer>

</body></html>
  `;

  return (
    <div>
      <Navbar />
      <div dangerouslySetInnerHTML={{ __html: body }} />
    </div>
  );
}
