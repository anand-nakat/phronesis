/* Phronesis · Learn: visual chapters for Paper 1 Mathematical Aptitude.
   Chapter home = outline + idea cards; each idea = guided screens; worked patterns = problem first;
   then practice (original questions and a few pre-2016 NTA/CBSE questions). Progress lives in store.prefs.learn. */

const F = (a, b) => `<span class="ln-frac"><b>${a}</b><span>${b}</span></span>`;
const r2 = (x) => Math.round(x * 100) / 100;
const pc = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + r2(Math.abs(x)) + '%';
const inr = (x) => '₹' + Number(x).toLocaleString('en-IN');
const R = String.raw;
// a List I / List II table for match-list questions (use in h, q, or practice q with html: true)
const lnML = (intro, L, Rt, lt = 'List I', rt = 'List II') => `${intro ? `<span class="ln-mlq">${intro}</span>` : ''}<table class="ln-ml"><thead><tr><th colspan="2">${lt}</th><th colspan="2">${rt}</th></tr></thead><tbody>${L.map((x, i) => `<tr><td class="k">${String.fromCharCode(65 + i)}.</td><td>${x}</td><td class="k">${['I', 'II', 'III', 'IV', 'V', 'VI'][i]}.</td><td>${Rt[i] ?? ''}</td></tr>`).join('')}</tbody></table>`;
// statements A, B, C ... one per line
const lnST = (intro, list, tail) => `${intro}<span class="ln-stl">${list.map((x, i) => `<span><b>${String.fromCharCode(65 + i)}.</b> ${x}</span>`).join('')}</span>${tail || ''}`;

/* ---------------- maths (KaTeX, loaded on first visit to Learn) ---------------- */
let katexP = null;
const addCss = (href) => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l); };
const addJs = (src) => new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
function loadKatex() {
  if (window.katex) return Promise.resolve();
  return katexP || (katexP = (addCss('vendor/katex/katex.min.css'), addJs('vendor/katex/katex.min.js')).catch((e) => { katexP = null; throw e; }));
}
// each later chapter lives in learn/<id>.js and calls learnAdd({...}); a missing file leaves the chapter as "coming next"
let chaptersP = null;
function loadChapters() {
  return chaptersP || (chaptersP = Promise.all(LEARN.filter((c) => c.soon).map((c) => addJs(`learn/${c.id}.js?v=${LEARN_V}`).catch(() => null))));
}
function learnAdd(ch) {
  const i = LEARN.findIndex((x) => x.id === ch.id);
  if (i < 0) return;
  LEARN[i] = ch;
  if (ch.css) addCss(`learn/${ch.id}.css?v=${LEARN_V}`);
}
const KX = (t, display) => (window.katex ? katex.renderToString(t, { throwOnError: false, strict: false, displayMode: !!display }) : esc(t));
const tx = (s) => String(s ?? '').replace(/\$([^$]+)\$/g, (m, t) => KX(t)); // text with $inline maths$
// the worked solution, one line at a time: [maths, note] rows; a plain string is a note row
function nb(lines, anim) {
  if (!lines || !lines.length) return '';
  const line = (l, i) => (l && typeof l === 'object' && !Array.isArray(l)
    ? `<div class="ln-nl txt" style="--i:${i}"><div class="m">${l.ok === true ? `<span class="ln-tf yes">${ic('check')}True</span>` : l.ok === false ? `<span class="ln-tf no">${ic('x')}False</span>` : ''}<span>${tx(l.t)}</span></div><div class="nt">${tx(l.n || '')}</div></div>`
    : null);
  return `<div class="ln-nb${anim ? ' anim' : ''}"><div class="ln-nbh">${lines.some((l) => Array.isArray(l)) ? 'Working, line by line' : 'Reasoning, step by step'}</div>${lines.map((l, i) => line(l, i) || (Array.isArray(l)
    ? `<div class="ln-nl" style="--i:${i}"><div class="m">${KX(l[0])}</div><div class="nt">${tx(l[1])}</div></div>`
    : `<div class="ln-nl tip" style="--i:${i}">${ic('bulb')}<div class="nt">${tx(l)}</div></div>`)).join('')}</div>`;
}

/* ---------------- widgets ---------------- */
const LW = {
  // 100-square grid: per cent = squares out of 100
  grid(root, o) {
    const friends = o.friends !== false;
    root.innerHTML = `<div class="ln-gw"><div class="ln-grid">${'<i></i>'.repeat(100)}</div>
      <div><div class="ln-eq"><b class="n"></b><small>of 100</small><em>=</em><b class="p"></b><em>=</em><b class="d"></b></div>
        <input class="ln-slider" type="range" min="0" max="100" step="0.5" value="${o.v ?? 37}" aria-label="Per cent">
        <div class="ln-sl"><span>0%</span><span>50%</span><span>100%</span></div>
        ${friends ? `<div class="ln-friends">${[[1, 2, 50], [1, 4, 25], [1, 5, 20], [1, 8, 12.5], [1, 3, 33.33], [3, 8, 37.5], [3, 4, 75]]
          .map(([a, b, p]) => `<button type="button" data-p="${p}">${a}/${b}<span>${p === 33.33 ? '33⅓' : p}%</span></button>`).join('')}</div>` : ''}</div></div>`;
    const cells = root.querySelectorAll('.ln-grid i'), sl = $('.ln-slider', root);
    const set = (v) => {
      cells.forEach((c, i) => { c.className = i < Math.floor(v) ? 'on' : i < v ? 'half' : ''; });
      $('.n', root).textContent = r2(v); $('.p', root).textContent = r2(v) + '%'; $('.d', root).textContent = r2(v / 100);
      root.querySelectorAll('.ln-friends button').forEach((b) => b.classList.toggle('on', Math.abs(+b.dataset.p - v) < 0.3));
    };
    sl.oninput = () => set(+sl.value);
    root.querySelectorAll('.ln-friends button').forEach((b) => (b.onclick = () => { sl.value = b.dataset.p; set(+b.dataset.p); }));
    set(+sl.value);
  },

  // before/after bars: a change is a multiplier
  change(root, o) {
    root.innerHTML = `<div class="ln-bars">
      <div class="ln-bar"><span>Before</span><div class="t"><div class="f"></div></div><b>100</b></div>
      <div class="ln-bar"><span>After</span><div class="t"><div class="f g"></div><div class="x"></div></div><b class="av"></b></div></div>
      <input class="ln-slider" type="range" min="-50" max="50" step="5" value="${o.v ?? 20}" aria-label="Change">
      <div class="ln-sl"><span>−50%</span><span>no change</span><span>+50%</span></div>
      <div class="ln-mult">Change <b class="ch"></b> <span>means multiply by</span> <b class="m"></b></div>`;
    const sl = $('.ln-slider', root), w = (v) => (v / 150) * 100;
    $('.ln-bar .f', root).style.width = w(100) + '%';
    const set = (c) => {
      const after = 100 + c, g = $('.f.g', root), x = $('.x', root);
      g.style.width = w(Math.min(100, after)) + '%';
      x.classList.toggle('cut', c < 0); x.style.left = w(Math.min(100, after)) + '%'; x.style.width = w(Math.abs(c)) + '%';
      $('.av', root).textContent = after; $('.ch', root).textContent = pc(c); $('.m', root).textContent = (after / 100).toFixed(2);
    };
    sl.oninput = () => set(+sl.value); set(+sl.value);
  },

  // blocks: the same gap over a different whole
  base(root, o) {
    root.innerHTML = `<div class="ln-seg"><button type="button" data-b="lo">Compare with ${o.lo}</button><button type="button" data-b="hi">Compare with ${o.hi}</button></div>
      <div class="ln-blocks">
        <div class="r"><div class="who">${o.lo}<span>${o.a} blocks</span></div><div class="bl lo">${'<i>1</i>'.repeat(o.a)}</div></div>
        <div class="r"><div class="who">${o.hi}<span>${o.b} blocks</span></div><div class="bl hi">${'<i>1</i>'.repeat(o.a)}${'<i class="gap">+1</i>'.repeat(o.b - o.a)}</div></div></div>
      <p class="ln-res"></p>`;
    const g = o.b - o.a;
    const set = (k) => {
      root.querySelectorAll('.ln-seg button').forEach((b) => b.classList.toggle('on', b.dataset.b === k));
      $('.lo', root).classList.toggle('base', k === 'lo'); $('.hi', root).classList.toggle('base', k === 'hi');
      $('.ln-res', root).innerHTML = k === 'lo'
        ? `The gap is <b>${g} block${g > 1 ? 's' : ''}</b>. The whole is ${o.lo}'s <b>${o.a}</b>. So ${o.hi} is ${F(g, o.a)} = <b>${r2((100 * g) / o.a)}% more</b>.`
        : `The gap is still <b>${g} block${g > 1 ? 's' : ''}</b>. Now the whole is ${o.hi}'s <b>${o.b}</b>. So ${o.lo} is ${F(g, o.b)} = <b>${r2((100 * g) / o.b)}% less</b>.`;
    };
    root.querySelectorAll('.ln-seg button').forEach((b) => (b.onclick = () => set(b.dataset.b)));
    set(o.start || 'lo');
  },

  // a fixed chain of values and multipliers
  chain(root, o) {
    root.innerHTML = `<div class="ln-chain">${o.steps.map((s, i) => (i % 2 === 0
      ? `<div class="nd${i === o.steps.length - 1 ? ' end' : ''}"><b>${s[0]}</b><span>${s[1]}</span></div>`
      : `<div class="ar"><span class="op">${s[0]}</span><svg viewBox="0 0 34 14"><path d="M1 7h30M25 2l6 5-6 5"/></svg><span>${s[1]}</span></div>`)).join('')}</div>
      ${o.note ? `<p class="ln-res">${o.note}</p>` : ''}`;
  },

  // two changes in a row, with sliders
  twostep(root, o) {
    root.innerHTML = `<div class="ln-two"><label>First change <b class="la"></b><input class="ln-slider a" type="range" min="-50" max="50" step="5" value="${o.a ?? 20}"></label>
      <label>Second change <b class="lb"></b><input class="ln-slider b" type="range" min="-50" max="50" step="5" value="${o.b ?? -20}"></label></div>
      <div class="cw"></div><div class="ln-formula"></div>`;
    const set = () => {
      const a = +$('.a', root).value, b = +$('.b', root).value, m1 = 1 + a / 100, m2 = 1 + b / 100, v1 = 100 * m1, v2 = v1 * m2, net = v2 - 100;
      $('.la', root).textContent = pc(a); $('.lb', root).textContent = pc(b);
      LW.chain($('.cw', root), { steps: [[100, 'start'], ['× ' + r2(m1), pc(a)], [r2(v1), 'after 1st'], ['× ' + r2(m2), pc(b)], [r2(v2), 'end']] });
      $('.ln-formula', root).innerHTML = `Shortcut: a + b + ab/100 = ${a} ${b < 0 ? '−' : '+'} ${Math.abs(b)} ${a * b < 0 ? '−' : '+'} ${r2(Math.abs(a * b) / 100)} = <b>${pc(net)}</b>`;
    };
    root.querySelectorAll('input').forEach((i) => (i.oninput = set)); set();
  },

  // rectangle: area = length × breadth (or bill = price × quantity)
  rect(root, o) {
    const bill = o.mode === 'bill';
    const L = bill ? ['Price', 'Quantity', 'Bill'] : ['Length', 'Breadth', 'Area'];
    root.innerHTML = `<div class="ln-rect"><svg viewBox="0 62 222 168" class="pic"></svg>
      <div class="ctl"><label>${L[0]} change <b class="la"></b><input class="ln-slider a" type="range" min="-40" max="50" step="5" value="${o.a ?? 20}"></label>
      ${bill ? '' : `<label>${L[1]} change <b class="lb"></b><input class="ln-slider b" type="range" min="-40" max="50" step="5" value="${o.b ?? 10}"></label>`}
      <div class="ln-formula"></div></div></div>`;
    const set = () => {
      const a = +$('.a', root).value, b = bill ? r2(-(100 * a) / (100 + a)) : +$('.b', root).value;
      const ma = 1 + a / 100, mb = 1 + b / 100, area = ma * mb * 100, S = 120;
      const W0 = S, H0 = S * 0.75, W1 = W0 * ma, H1 = H0 * mb, x = 30, y = 205;
      $('.pic', root).innerHTML = `<rect x="${x}" y="${y - H1}" width="${W1}" height="${H1}" rx="6" class="nw"/>
        <rect x="${x}" y="${y - H0}" width="${W0}" height="${H0}" rx="6" class="old"/>
        <text x="${x + W1 / 2}" y="${y + 18}" text-anchor="middle">${L[0]} ${pc(a)}</text>
        <text x="${x - 8}" y="${y - H1 / 2}" text-anchor="middle" transform="rotate(-90 ${x - 8} ${y - H1 / 2})">${L[1]} ${pc(b)}</text>`;
      $('.la', root).textContent = pc(a); if (!bill) $('.lb', root).textContent = pc(b);
      $('.ln-formula', root).innerHTML = bill
        ? `To keep the bill at 100: quantity = 100 ÷ ${r2(ma)} = ${r2(100 / ma)}. Cut use by <b>${r2(-b)}%</b> = ${F(Math.abs(a), 100 + a)} × 100`
        : `${L[2]}: ${r2(ma)} × ${r2(mb)} × 100 = ${r2(area)} → <b>${pc(area - 100)}</b>`;
    };
    root.querySelectorAll('input').forEach((i) => (i.oninput = set)); set();
  },

  // failed A, failed B, failed both: a strip of 100 students
  venn(root, o) {
    const onlyA = o.a - o.both, onlyB = o.b - o.both, pass = 100 - (o.a + o.b - o.both);
    const seg = (w, cls, t) => (w > 0 ? `<div class="${cls}" style="flex:${w}"><b>${w}</b><span>${t}</span></div>` : '');
    root.innerHTML = `<div class="ln-venn">
      <div class="brace top" style="width:${o.a}%">${o.la}: ${o.a}</div>
      <div class="strip">${seg(onlyA, 'a', 'only ' + o.sa)}${seg(o.both, 'ab', 'both')}${seg(onlyB, 'b', 'only ' + o.sb)}${seg(pass, 'p', o.lp)}</div>
      <div class="brace bot" style="margin-left:${onlyA}%;width:${o.b}%">${o.lb}: ${o.b}</div></div>
      <p class="ln-res">Failed at least one = ${o.a} + ${o.b} − ${o.both} = <b>${o.a + o.b - o.both}</b>. ${o.lp} = 100 − ${o.a + o.b - o.both} = <b>${pass}%</b>.</p>`;
  },

  // a per cent of a per cent: groups inside a whole
  mix(root, o) {
    root.innerHTML = `<div class="ln-mix"><div class="strip">${o.groups.map((g) => `<div class="grp" style="flex:${g.share}">
        <div class="fill" style="height:${g.rate}%"></div><div class="lab"><b>${g.name}</b><span>${g.share}% of all</span><span>${g.rate}% of them</span></div></div>`).join('')}</div>
      <p class="ln-res">${o.groups.map((g) => `${g.share}% × ${g.rate}% = <b>${r2((g.share * g.rate) / 100)}%</b>`).join(' &nbsp;·&nbsp; ')} → total <b>${r2(o.groups.reduce((m, g) => m + (g.share * g.rate) / 100, 0))}%</b> of all.</p></div>`;
  },
};
/* ---------------- fact widgets (for the non-maths units) ---------------- */
// sort: put each item in the right group. o = { buckets: ['A', 'B'], items: [{ t, b, why }], ask }
LW.sort = function (root, o) {
  const st = {};
  const draw = () => {
    const done = Object.keys(st).length, right = o.items.filter((it, i) => st[i] === it.b).length;
    root.innerHTML = `<div class="ln-sort"><p class="ln-say sm">${o.ask || 'Put each one in the right group.'}</p>
      ${o.items.map((it, i) => `<div class="ln-sr${st[i] == null ? '' : st[i] === it.b ? ' good' : ' bad'}"><span class="it">${it.t}</span>
        <span class="bk">${o.buckets.map((b, k) => `<button type="button" data-i="${i}" data-k="${k}" class="${st[i] === k ? 'on' : ''}${st[i] != null && k === it.b ? ' ok' : ''}">${b}</button>`).join('')}</span>
        ${st[i] != null && it.why ? `<span class="why">${st[i] === it.b ? '' : '<b>Not quite.</b> '}${it.why}</span>` : ''}</div>`).join('')}
      <p class="ln-res">${done ? `<b>${right} of ${done}</b> right so far${done === o.items.length ? (right === done ? '. All correct.' : '. Look at the red rows again.') : '.'}` : 'Tap a group for each row.'}
      ${done ? ' <button type="button" class="linkbtn" data-r="1">Start again</button>' : ''}</p></div>`;
    root.querySelectorAll('.bk button').forEach((b) => (b.onclick = () => { if (st[b.dataset.i] == null) { st[b.dataset.i] = +b.dataset.k; draw(); } }));
    const r = root.querySelector('[data-r]'); if (r) r.onclick = () => { for (const k in st) delete st[k]; draw(); };
  };
  draw();
};
// match: tap a left item, then its partner. o = { lt, rt, left: [], right: [] } (right[i] belongs to left[i])
LW.match = function (root, o) {
  // Rows: chair i sits in row i. A matched subject moves into the row of its chair, so each pair reads across.
  const n = o.left.length, start = o.right.map((_, i) => i);
  const rnd = lnRand(lnHash(o.left.join('|')));
  for (let k = n - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [start[k], start[r]] = [start[r], start[k]]; }
  let pos = start.slice(); const got = {}; let sel = null, miss = null;
  const place = (i) => { const r = pos.indexOf(i); [pos[i], pos[r]] = [pos[r], pos[i]]; got[i] = true; };
  const draw = () => {
    const before = {}; root.querySelectorAll('[data-r]').forEach((b) => (before[b.dataset.r] = b.getBoundingClientRect().top));
    const done = Object.keys(got).length;
    root.innerHTML = `<div class="ln-match"><div class="hd">${o.lt || 'List I'}</div><div class="hd">${o.rt || 'List II'}</div>
        ${o.left.map((t, i) => { const j = pos[i], ok = got[i], rd = Object.prototype.hasOwnProperty.call(got, j) && pos[j] === j;
          return `<button type="button" data-l="${i}" class="${ok ? 'done' : sel === i ? 'sel' : ''}${miss && miss[0] === i ? ' miss' : ''}"><span>${t}</span></button>
          <button type="button" data-r="${j}" class="${rd ? 'done' : ''}${miss && miss[1] === j ? ' miss' : ''}">${rd ? '<span class="pn">✓</span>' : ''}<span>${o.right[j]}</span></button>`; }).join('')}</div>
      <p class="ln-res">${done === n ? `<b>All ${n} pairs matched.</b> Each pair now reads across.` : sel == null ? `Tap an item in ${o.lt || 'List I'}, then its partner. <b>${done} of ${n}</b> done.` : 'Now tap its partner on the right.'}
      ${done < n ? ' <button type="button" class="linkbtn" data-show="1">Show the answers</button>' : ' <button type="button" class="linkbtn" data-again="1">Start again</button>'}</p>`;
    // slide the moved subjects from their old place to the new one
    root.querySelectorAll('[data-r]').forEach((b) => { const t0 = before[b.dataset.r]; if (t0 == null) return; const d = t0 - b.getBoundingClientRect().top;
      if (Math.abs(d) > 1 && b.animate) b.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
    root.querySelectorAll('[data-l]').forEach((b) => (b.onclick = () => { const i = +b.dataset.l; if (!got[i]) { sel = i; miss = null; draw(); } }));
    root.querySelectorAll('[data-r]').forEach((b) => (b.onclick = () => {
      const j = +b.dataset.r; if (sel == null || got[j]) return;
      if (j === sel) { place(j); sel = null; miss = null; } else { miss = [sel, j]; sel = null; }
      draw();
    }));
    const sh = root.querySelector('[data-show]'); if (sh) sh.onclick = () => { o.left.forEach((_, i) => { if (!got[i]) place(i); }); sel = null; draw(); };
    const ag = root.querySelector('[data-again]'); if (ag) ag.onclick = () => { for (const k in got) delete got[k]; pos = start.slice(); draw(); };
  };
  draw();
};
// list: every stop of a timeline at once. o = { items: [{ k, t, d, tag, tagc }] }
LW.list = function (root, o) {
  root.innerHTML = `<div class="ln-tlall">${o.items.map((it) => `<div class="r"><span class="k">${it.k}</span><div>${it.tag ? `<span class="ln-chip ${it.tagc || 'blue'}">${it.tag}</span>` : ''}<b>${it.t}</b><p>${it.d}</p></div></div>`).join('')}</div>`;
};
// flip: cards with a front and a back. o = { cards: [{ f, b }], ask }
LW.flip = function (root, o) {
  root.innerHTML = `<div class="ln-flip"><p class="ln-say sm">${o.ask || 'Say the answer in your head, then tap the card.'}</p>
    <div class="cards">${o.cards.map((c, i) => `<button type="button" class="fc" data-i="${i}"><span class="f">${c.f}</span><span class="b">${c.b}</span></button>`).join('')}</div>
    <p class="ln-res"><button type="button" class="linkbtn" data-all="1">Turn all over</button> · <button type="button" class="linkbtn" data-none="1">Hide all</button></p></div>`;
  root.querySelectorAll('.fc').forEach((b) => (b.onclick = () => b.classList.toggle('on')));
  root.querySelector('[data-all]').onclick = () => root.querySelectorAll('.fc').forEach((b) => b.classList.add('on'));
  root.querySelector('[data-none]').onclick = () => root.querySelectorAll('.fc').forEach((b) => b.classList.remove('on'));
};
// scale: items placed on a number line (years, longitudes). o = { items: [{ t, v, d }], min, max, unit, lo, hi, say }
LW.scale = function (root, o) {
  const its = o.items.map((x, i) => ({ ...x, i })).sort((a, b) => a.v - b.v);
  const lo = o.min ?? its[0].v, hi = o.max ?? its[its.length - 1].v, x = (v) => (100 * (v - lo)) / (hi - lo || 1);
  let cur = its[0].i;
  const draw = () => {
    const c = o.items[cur];
    root.innerHTML = `<div class="ln-scale"><div class="track">
        ${its.map((it, k) => `<button type="button" class="pt${it.i === cur ? ' on' : ''} ${k % 2 ? 'dn' : 'up'}" data-i="${it.i}" style="left:${x(it.v)}%"><i></i><span>${it.t}</span></button>`).join('')}
      </div><div class="ends"><span>${o.lo || lo + (o.unit || '')}</span><span>${o.hi || hi + (o.unit || '')}</span></div>
      <div class="order">${its.map((it) => `<button type="button" data-i="${it.i}" class="${it.i === cur ? 'on' : ''}">${it.t}<small>${it.v}${o.unit || ''}</small></button>`).join('<span class="ar">→</span>')}</div>
      <div class="ln-formula"><b>${c.t}</b> · ${c.v}${o.unit || ''}${c.d ? `<br>${c.d}` : ''}</div>
      ${o.say ? `<p class="ln-res">${o.say}</p>` : ''}</div>`;
    root.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { cur = +b.dataset.i; draw(); }));
  };
  draw();
};
// steps: a timeline you step through. o = { items: [{ k, t, d, tag }] }
LW.steps = function (root, o) {
  let cur = 0;
  const draw = () => {
    const it = o.items[cur];
    root.innerHTML = `<div class="ln-tl"><div class="dots${o.items.length > 7 ? ' many' : ''}">${o.items.map((x, i) => `<button type="button" data-i="${i}" class="${i < cur ? 'past' : i === cur ? 'on' : ''}"><i></i><span>${x.k}</span></button>`).join('')}</div>
      <input class="ln-slider" type="range" min="0" max="${o.items.length - 1}" value="${cur}" aria-label="Move along the timeline">
      <div class="card1">${it.tag ? `<span class="ln-chip ${it.tagc || 'blue'}">${it.tag}</span>` : ''}<b>${it.t}</b><p>${it.d}</p></div></div>`;
    root.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { cur = +b.dataset.i; draw(); }));
    root.querySelector('input').oninput = (e) => { cur = +e.target.value; draw(); root.querySelector('input').focus(); };
  };
  draw();
};

function mountW(el, spec) { if (el && spec && LW[spec.type]) LW[spec.type](el, spec); }

/* ---------------- content ---------------- */
const LEARN = [
  {
    id: 'percentage', title: 'Percentage', minutes: 40,
    blurb: 'Per cent, change as a multiplier, the base, changes in a row, area and bills.',
    ideas: [
      {
        id: 'out-of-100', title: 'Per cent = out of 100', line: '"Per cent" means <em>out of 100</em>.',
        say: '37% is 37 squares out of 100. It is also 0.37 and 37/100. These are three names for one amount.',
        preview: { type: 'grid', v: 37 },
        screens: [
          { kind: 'explore', h: '37% is 37 squares out of 100.', say: 'Move the slider. The grid, the per cent and the decimal change together.', w: { type: 'grid', v: 37, friends: false } },
          { kind: 'explore', h: 'Some per cents are simple fractions.', say: 'Tap a fraction. See how many squares it fills. Learn these seven. They turn most sums into mental maths.', w: { type: 'grid', v: 25 } },
          { kind: 'check', h: 'What is 12.5% of 640?', opts: ['96', '72', '64', '80'], ans: 3, trap: 2,
            trapWhy: '64 is 10% of 640. But 12.5% is a little more than 10%.',
            work: [
              [R`12.5\% = \dfrac{12.5}{100}`, 'Per cent means "out of 100". So write it over 100.'],
              [R`= \dfrac{125}{1000}`, 'Multiply the top and the bottom by 10. Now there is no decimal.'],
              [R`= \dfrac{1}{8}`, 'Divide the top and the bottom by 125. (125 × 8 = 1000.)'],
              [R`12.5\% \text{ of } 640 = \dfrac{1}{8} \times 640`, '"Of" means multiply.'],
              [R`= 640 \div 8 = \boxed{80}`, 'One-eighth of a number = the number ÷ 8.'],
              R`Learn $12.5\% = \tfrac{1}{8}$ by heart. Then you can go straight to "640 ÷ 8".`,
            ] },
          { kind: 'check', h: 'Which is the largest?', opts: ['3/8', '0.4', '35%', 'All are equal'], ans: 1, trap: 0,
            trapWhy: '3/8 has the biggest numbers in it, but it is not the biggest amount. Change all three to per cent first.',
            work: [
              'Change all three to per cent. Then you can compare them.',
              [R`\dfrac{3}{8} = 3 \times \dfrac{1}{8}`, '3/8 is three pieces of one-eighth.'],
              [R`= 3 \times 12.5\% = 37.5\%`, 'From the last question: 1/8 = 12.5%.'],
              [R`0.4 = 0.4 \times 100\% = 40\%`, 'To change a decimal to a per cent, multiply by 100.'],
              [R`35\% = 35\%`, 'This one is already a per cent.'],
              [R`40\% > 37.5\% > 35\%`, 'Now all three use the same unit.'],
              [R`\text{Largest} = \boxed{0.4}`, ''],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Per cent means out of 100: $37\% = \dfrac{37}{100} = 0.37$.`,
            R`Fraction to per cent: multiply by 100. $\dfrac{1}{8} \times 100 = 12.5\%$.`,
            R`Learn these: $\tfrac12 = 50\%$, $\tfrac14 = 25\%$, $\tfrac15 = 20\%$, $\tfrac18 = 12.5\%$, $\tfrac13 = 33\tfrac13\%$, $\tfrac38 = 37.5\%$, $\tfrac34 = 75\%$.`] },
        ],
      },
      {
        id: 'multiplier', title: 'A change is a multiplier', line: 'A % change is a <em>multiplier</em>.',
        say: '+20% means 120 for every 100, so multiply by 1.20. A 20% cut means multiply by 0.80.',
        preview: { type: 'change', v: 20 },
        screens: [
          { kind: 'explore', h: '+20% means "multiply by 1.20".', say: 'Move the slider. The bar and the multiplier change together. A cut gives a multiplier below 1.', w: { type: 'change', v: 20 } },
          { kind: 'check', h: 'A price falls by 15%. You multiply the old price by:', opts: ['1.15', '0.15', '1.85', '0.85'], ans: 3, trap: 1,
            trapWhy: '0.15 gives only the <b>fall</b> (15 out of 100). The question asks for the <b>new</b> price.',
            work: [
              [R`\text{Old price} = 100`, 'Take the old price as 100. It makes per cents easy.'],
              [R`\text{Fall} = 15\% \text{ of } 100 = 15`, ''],
              [R`\text{New price} = 100 - 15 = 85`, ''],
              [R`\text{Multiplier} = \dfrac{\text{new}}{\text{old}} = \dfrac{85}{100} = \boxed{0.85}`, 'The multiplier turns the old value into the new value.'],
              R`Quick way: a fall of r% means multiply by $1 - \dfrac{r}{100}$. Here $1 - 0.15 = 0.85$.`,
            ] },
          { kind: 'explore', h: 'To go back, divide.', say: 'A salary rose by 25% to ₹50,000. To find the old salary, undo the multiplier: 50,000 ÷ 1.25 = ₹40,000.',
            w: { type: 'chain', steps: [['₹40,000', 'old salary'], ['× 1.25', '+25%'], ['₹50,000', 'new salary']], note: 'Going forward: × 1.25. Going back: ÷ 1.25. Do <b>not</b> take 25% of ₹50,000. That uses the wrong base.' } },
          { kind: 'check', h: 'After a 20% rise, a fee is ₹1,800. What was the fee before?', opts: ['₹1,500', '₹1,440', '₹1,550', '₹1,600'], ans: 0, trap: 1,
            trapWhy: '₹1,440 is ₹1,800 minus 20% <b>of ₹1,800</b>. But the 20% was of the old fee, not the new one.',
            work: [
              [R`\text{Old fee} \times 1.2 = 1800`, 'A 20% rise means multiply by 1 + 20/100 = 1.2.'],
              [R`\text{Old fee} = \dfrac{1800}{1.2}`, 'To undo "× 1.2", divide by 1.2.'],
              [R`= \dfrac{18000}{12}`, 'Multiply the top and the bottom by 10. Now there is no decimal.'],
              [R`= \boxed{1500}`, '12 × 1,500 = 18,000. So the old fee was ₹1,500.'],
              [R`\text{Check: } 1500 + 20\% \text{ of } 1500 = 1500 + 300 = 1800 \;\checkmark`, 'Always check by going forward again.'],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Up r%: multiply by $1 + \dfrac{r}{100}$. Down r%: multiply by $1 - \dfrac{r}{100}$.`,
            R`To find the value before the change, divide by the same multiplier: $1800 \div 1.2 = 1500$.`] },
        ],
      },
      {
        id: 'base', title: 'The base decides', line: 'The <em>base</em> decides the answer.',
        say: 'Riya earns 25% more than Aman. Aman does not earn 25% less than Riya. The gap is the same, but the whole is different.',
        preview: { type: 'base', lo: 'Aman', hi: 'Riya', a: 4, b: 5, start: 'hi' },
        screens: [
          { kind: 'explore', h: 'Riya earns 25% more than Aman.', say: 'Aman has 4 blocks. 25% of 4 is 1 block. So Riya has 5 blocks.', w: { type: 'base', lo: 'Aman', hi: 'Riya', a: 4, b: 5, start: 'lo' } },
          { kind: 'explore', h: 'Now compare Aman with Riya.', say: 'Tap "Compare with Riya". The gap is still 1 block. But now you divide it by Riya\'s 5 blocks.', w: { type: 'base', lo: 'Aman', hi: 'Riya', a: 4, b: 5, start: 'hi' } },
          { kind: 'check', h: 'A tank holds 50% more water than a drum. By what per cent does the drum hold less than the tank?', opts: ['25%', '66⅔%', '33⅓%', '50%'], ans: 2, trap: 3,
            trapWhy: '50% is the gap divided by the <b>drum</b>. The question compares with the <b>tank</b>.',
            work: [
              [R`\text{Drum} = 100`, 'Take the drum as 100, because the 50% is of the drum.'],
              [R`\text{Tank} = 100 + 50 = 150`, '50% more than 100.'],
              [R`\text{Gap} = 150 - 100 = 50`, ''],
              [R`\text{Drum is less by } \dfrac{\text{gap}}{\text{tank}} \times 100\%`, '"Less than the tank": so the tank is the base. Divide by the tank.'],
              [R`= \dfrac{50}{150} \times 100\% = \dfrac{1}{3} \times 100\%`, 'Divide the top and the bottom of 50/150 by 50.'],
              [R`= \boxed{33\tfrac{1}{3}\%}`, '100 ÷ 3 = 33.33…'],
            ], w: { type: 'base', lo: 'Drum', hi: 'Tank', a: 2, b: 3, start: 'hi' } },
          { kind: 'check', h: 'A is 20% less than B. By what per cent is B more than A?', opts: ['16⅔%', '20%', '80%', '25%'], ans: 3, trap: 1,
            trapWhy: 'The 20% was taken of B. Now the base is A, which is smaller. So the answer must be more than 20%.',
            work: [
              [R`B = 100`, 'Take B as 100, because the 20% is of B.'],
              [R`A = 100 - 20 = 80`, '20% less than 100.'],
              [R`\text{Gap} = 100 - 80 = 20`, ''],
              [R`\text{B is more by } \dfrac{\text{gap}}{A} \times 100\% = \dfrac{20}{80} \times 100\%`, '"More than A": so A is the base. Divide by A.'],
              [R`= \dfrac{1}{4} \times 100\% = \boxed{25\%}`, 'Divide the top and the bottom of 20/80 by 20.'],
            ], w: { type: 'base', lo: 'A', hi: 'B', a: 4, b: 5, start: 'lo' } },
          { kind: 'recap', h: 'In one line', lines: [
            'Always ask: per cent <b>of what</b>? That "what" is the base. Divide the gap by the base.',
            R`If A is r% more than B, then B is less than A by $\dfrac{r}{100 + r} \times 100\%$.`,
            R`If A is r% less than B, then B is more than A by $\dfrac{r}{100 - r} \times 100\%$.`,
            'Not sure? Take the first base as 100 and find the gap.'] },
        ],
      },
      {
        id: 'in-a-row', title: 'Changes in a row', line: 'Changes in a row <em>multiply</em>. They do not add.',
        say: 'A 20% rise and then a 20% cut does not bring you back to 100. 100 × 1.2 × 0.8 = 96.',
        preview: { type: 'chain', steps: [[100, 'start'], ['× 1.2', '+20%'], [120, 'after rise'], ['× 0.8', '−20%'], [96, 'end']] },
        screens: [
          { kind: 'explore', h: 'Up 20%, then down 20%.', say: 'The second 20% is of 120, not of 100. So the cut (24) is bigger than the rise (20). You end at 96.',
            w: { type: 'chain', steps: [[100, 'start'], ['× 1.2', '+20%'], [120, 'after rise'], ['× 0.8', '−20%'], [96, 'end']] } },
          { kind: 'explore', h: 'Try any two changes.', say: 'Move both sliders. Then look at the shortcut below the chain: a + b + ab/100. Use a minus sign for a fall.', w: { type: 'twostep', a: 10, b: 20 } },
          { kind: 'check', h: 'A price rises 10% and then falls 10%. The net change is:', opts: ['1% fall', 'No change', '2% fall', '1% rise'], ans: 0, trap: 1,
            trapWhy: 'The 10% fall is of 110, not of 100. So the fall is bigger than the rise.',
            work: [
              [R`\text{Start} = 100`, 'Take the price as 100.'],
              [R`\text{After the rise: } 100 + 10 = 110`, '10% of 100 = 10.'],
              [R`\text{After the fall: } 110 - 11 = 99`, 'The fall is 10% of 110, not of 100. 10% of 110 = 11.'],
              [R`100 \to 99 = \boxed{1\% \text{ fall}}`, 'The price lost 1 for every 100.'],
              R`Multiplier way: $1.1 \times 0.9 = 0.99$.`,
            ] },
          { kind: 'check', h: 'Two successive discounts of 20% and 10% are equal to one discount of:', opts: ['25%', '30%', '28%', '32%'], ans: 2, trap: 1,
            trapWhy: 'Discounts in a row multiply. They do not add. The second discount is taken of a smaller price.',
            work: [
              [R`\text{Marked price} = 100`, 'Take the marked price as 100.'],
              [R`\text{After 20\% off: } 100 - 20 = 80`, '20% of 100 = 20.'],
              [R`\text{After 10\% off: } 80 - 8 = 72`, 'The second discount is 10% of 80, not of 100. 10% of 80 = 8.'],
              [R`\text{Total off} = 100 - 72 = 28`, 'You pay 72. You save 28.'],
              [R`\text{Single discount} = \boxed{28\%}`, 'The saving is 28 for every 100.'],
              R`Shortcut for two discounts: $a + b - \dfrac{ab}{100} = 20 + 10 - \dfrac{20 \times 10}{100} = 28$.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Each change works on the <b>new</b> value, not on the start.',
            R`Two changes of a% and b%: net change $= a + b + \dfrac{ab}{100}$. Write a fall as a minus number.`,
            R`Example: +20% then −20%: $20 - 20 + \dfrac{20 \times (-20)}{100} = -4$. A 4% fall.`] },
        ],
      },
      {
        id: 'area-bill', title: 'Area and the bill', line: 'Area and bills are <em>two changes that multiply</em>.',
        say: 'Area = length × breadth. Bill = price × quantity. So a change in each side works like two changes in a row.',
        preview: { type: 'rect', a: 20, b: 10 },
        screens: [
          { kind: 'explore', h: 'Length +20%, breadth +10%. Area?', say: 'The dashed box is the old shape. Move the sliders and watch the area.', w: { type: 'rect', a: 20, b: 10 } },
          { kind: 'check', h: 'Each side of a square grows by 10%. The area grows by:', opts: ['10%', '20%', '21%', '11%'], ans: 2, trap: 1,
            trapWhy: '20% adds the two 10% changes. But both sides grow, so the growth also grows.',
            work: [
              [R`\text{Old side} = 10 \;\Rightarrow\; \text{old area} = 10 \times 10 = 100`, 'Take the side as 10. Then the area is 100.'],
              [R`\text{New side} = 10 + 1 = 11`, '10% of 10 = 1.'],
              [R`\text{New area} = 11 \times 11 = 121`, ''],
              [R`\text{Growth} = 121 - 100 = 21 \text{ out of } 100 = \boxed{21\%}`, 'The old area was 100, so the growth is already a per cent.'],
              R`Shortcut: $a + b + \dfrac{ab}{100} = 10 + 10 + \dfrac{10 \times 10}{100} = 21$.`,
            ] },
          { kind: 'explore', h: 'Price up, use down, bill the same.', say: 'Now the width is the price and the height is the quantity. Move the price. The quantity changes so that the area (the bill) stays at 100.', w: { type: 'rect', mode: 'bill', a: 25 } },
          { kind: 'check', h: 'The price of tea rises by 20%. By how much must a family cut its use to keep the bill the same?', opts: ['20%', '16⅔%', '25%', '15%'], ans: 1, trap: 0,
            trapWhy: 'The cut is taken against the new, bigger price. So it is smaller than 20%.',
            work: [
              [R`\text{Old bill} = 1 \times 100 = 100`, 'Bill = price × use. Take the price as ₹1 a kg and the use as 100 kg.'],
              [R`\text{New price} = 1 + 0.2 = 1.2`, 'A 20% rise.'],
              [R`\text{New use} = \dfrac{\text{bill}}{\text{price}} = \dfrac{100}{1.2}`, 'The bill must stay at 100.'],
              [R`= \dfrac{1000}{12} = 83\tfrac{1}{3}`, 'Multiply the top and the bottom by 10. 1000 ÷ 12 = 83.33…'],
              [R`\text{Cut} = 100 - 83\tfrac{1}{3} = \boxed{16\tfrac{2}{3}\%}`, 'The old use was 100, so the cut is already a per cent.'],
              R`Shortcut: $\dfrac{r}{100 + r} \times 100 = \dfrac{20}{120} \times 100 = 16\tfrac{2}{3}\%$.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Area = length × breadth. Bill = price × use. So multiply the two multipliers.',
            R`Price up r%: cut use by $\dfrac{r}{100 + r} \times 100\%$.`,
            R`Price down r%: raise use by $\dfrac{r}{100 - r} \times 100\%$.`] },
        ],
      },
    ],
    patterns: [
      {
        id: 'pass-fail', title: 'Passed both, failed both',
        q: 'In a test, 40% of the students failed in English, 30% failed in Hindi and 15% failed in both. What per cent passed in both?',
        opts: ['30%', '55%', '25%', '45%'], ans: 3, trap: 1,
        trapWhy: '55% is the per cent who failed in <b>at least one</b> subject. The question asks for those who passed both.',
        steps: [
          { h: 'Find who failed at least one subject', work: [
            [R`40 + 30 = 70`, 'Add the two "failed" groups.'],
            [R`70 - 15 = 55`, 'The 15% who failed both are in <b>both</b> groups. So 70 counts them twice. Take them away once.'],
            '55% failed in at least one subject.',
          ], w: { type: 'venn', a: 40, b: 30, both: 15, la: 'Failed English', lb: 'Failed Hindi', sa: 'English', sb: 'Hindi', lp: 'Passed both' } },
          { h: 'The rest passed both', work: [
            [R`100 - 55 = \boxed{45\%}`, 'A student who did not fail any subject passed both.'],
          ] },
        ],
        idea: 'The "both" group sits inside each of the two groups. Count it once.', shortcut: R`\text{Passed both} = 100 - (A + B - \text{both})`, trapNote: 'Do not stop at A + B − both. That is "failed at least one".',
      },
      {
        id: 'reverse', title: 'Find the value before the change',
        q: 'After a 20% discount, a phone costs ₹12,000. What was its marked price?',
        opts: ['₹15,000', '₹14,000', '₹14,400', '₹9,600'], ans: 0, trap: 2,
        trapWhy: '₹14,400 adds 20% of ₹12,000. But the discount was 20% of the <b>marked</b> price.',
        steps: [
          { h: 'Write the discount as a multiplier', work: [
            [R`20\% \text{ off} \;\Rightarrow\; \times (1 - 0.2) = \times\, 0.8`, 'After the discount you pay 80 for every 100.'],
            [R`\text{Marked price} \times 0.8 = 12000`, ''],
          ], w: { type: 'chain', steps: [['?', 'marked price'], ['× 0.8', '−20%'], ['₹12,000', 'sale price']] } },
          { h: 'Undo it', work: [
            [R`\text{Marked price} = \dfrac{12000}{0.8}`, 'To undo "× 0.8", divide by 0.8.'],
            [R`= \dfrac{120000}{8}`, 'Multiply the top and the bottom by 10. Now there is no decimal.'],
            [R`= \boxed{15000}`, '120,000 ÷ 8 = 15,000. So the marked price was ₹15,000.'],
            [R`\text{Check: } 20\% \text{ of } 15000 = 3000,\; 15000 - 3000 = 12000 \;\checkmark`, ''],
          ] },
        ],
        idea: 'Going back means dividing by the multiplier.', shortcut: R`\text{Original} = \dfrac{\text{new}}{1 \pm \frac{r}{100}}`, trapNote: 'Never take the per cent of the new value to go back.',
      },
      {
        id: 'growth', title: 'Growth over two years',
        q: 'A town grows by 10% in the first year and by 20% in the second year. What is the total growth over the two years?',
        opts: ['28%', '31%', '32%', '30%'], ans: 2, trap: 3,
        trapWhy: '30% adds the two rates. But the second year grows on the bigger, first-year total.',
        steps: [
          { h: 'Follow the town year by year', work: [
            [R`\text{Start} = 100`, 'Take the town as 100 people.'],
            [R`\text{Year 1: } 100 + 10 = 110`, '10% of 100 = 10.'],
            [R`\text{Year 2: } 110 + 22 = 132`, 'Year 2 grows on 110, not on 100. 20% of 110 = 22.'],
          ], w: { type: 'chain', steps: [[100, 'start'], ['× 1.1', '+10%'], [110, 'year 1'], ['× 1.2', '+20%'], [132, 'year 2']] } },
          { h: 'Read the growth', work: [
            [R`132 - 100 = 32 \text{ out of } 100 = \boxed{32\%}`, 'The start was 100, so the growth is already a per cent.'],
            R`Shortcut: $10 + 20 + \dfrac{10 \times 20}{100} = 32$.`,
          ] },
        ],
        idea: 'Each year grows on the new total.', shortcut: R`a + b + \dfrac{ab}{100}`, trapNote: 'Adding the rates ignores the growth on the growth.',
      },
      {
        id: 'part-of-part', title: 'A per cent of a per cent',
        q: '60% of a class are girls. 25% of the girls and 50% of the boys play chess. What per cent of the whole class plays chess?',
        opts: ['37.5%', '35%', '75%', '30%'], ans: 1, trap: 0,
        trapWhy: '37.5% is the simple average of 25% and 50%. But the two groups are not the same size.',
        steps: [
          { h: 'Take each per cent of its own group', work: [
            [R`\text{Girls} = 60\%,\; \text{Boys} = 100 - 60 = 40\%`, 'Every student who is not a girl is a boy.'],
            [R`\text{Girls who play} = 25\% \text{ of } 60 = \dfrac{1}{4} \times 60 = 15\%`, '25% = 1/4. A quarter of 60 is 15.'],
            [R`\text{Boys who play} = 50\% \text{ of } 40 = \dfrac{1}{2} \times 40 = 20\%`, '50% = 1/2. Half of 40 is 20.'],
          ], w: { type: 'mix', groups: [{ name: 'Girls', share: 60, rate: 25 }, { name: 'Boys', share: 40, rate: 50 }] } },
          { h: 'Add the two groups', work: [
            [R`15\% + 20\% = \boxed{35\%}`, 'Both numbers are now per cents of the <b>whole class</b>. So you can add them.'],
          ] },
        ],
        idea: 'Take each per cent of its own group first. Then add.', shortcut: R`\text{Total} = \sum \dfrac{\text{share} \times \text{rate}}{100}`, trapNote: 'Do not average per cents of groups of different sizes.',
      },
      {
        id: 'error', title: 'Measurement error in area',
        q: 'A field\'s length is measured 5% too long and its breadth 5% too short. What is the error in the area?',
        opts: ['No error', '0.25% too large', '10% too small', '0.25% too small'], ans: 3, trap: 0,
        trapWhy: 'The two errors do not cancel. An equal rise and fall always ends below the start.',
        steps: [
          { h: 'Work out both areas', work: [
            [R`\text{True area} = 100 \times 100 = 10000`, 'Take the true length and breadth as 100 each.'],
            [R`\text{Measured area} = 105 \times 95`, 'Length 5% too long: 105. Breadth 5% too short: 95.'],
            [R`105 \times 95 = 9975`, 'Or: (100 + 5)(100 − 5) = 100² − 5² = 10000 − 25.'],
          ], w: { type: 'rect', a: 5, b: -5 } },
          { h: 'Compare with the true area', work: [
            [R`10000 - 9975 = 25`, 'The measured area is 25 too small.'],
            [R`\dfrac{25}{10000} \times 100\% = \boxed{0.25\% \text{ too small}}`, 'Divide by the true area. The error is "of" the true area.'],
            R`Shortcut: $5 - 5 + \dfrac{5 \times (-5)}{100} = -0.25$.`,
          ] },
        ],
        idea: 'Area errors work like two changes in a row.', shortcut: R`\text{Error} = a + b + \dfrac{ab}{100}`, trapNote: R`Equal and opposite errors of r% leave a small loss of $\dfrac{r^2}{100}\%$.`,
      },
    ],
    practice: [
      { q: 'What is 37.5% of 480?', opts: ['175', '190', '180', '160'], ans: 2, work: [
        [R`37.5\% = 3 \times 12.5\%`, '37.5 is 3 × 12.5.'],
        [R`= 3 \times \dfrac{1}{8} = \dfrac{3}{8}`, '12.5% = 1/8.'],
        [R`\dfrac{3}{8} \times 480 = 3 \times (480 \div 8)`, '"Of" means multiply. Divide by 8 first: the numbers stay small.'],
        [R`= 3 \times 60 = \boxed{180}`, ''],
      ] },
      { q: 'A\'s income is 60% more than B\'s income. By what per cent is B\'s income less than A\'s?', opts: ['60%', '40%', '37.5%', '62.5%'], ans: 2, work: [
        [R`B = 100`, 'Take B as 100, because the 60% is of B.'],
        [R`A = 100 + 60 = 160`, ''],
        [R`\text{Gap} = 160 - 100 = 60`, ''],
        [R`\text{B is less by } \dfrac{60}{160} \times 100\%`, '"Less than A": so A is the base. Divide by A.'],
        [R`= \dfrac{3}{8} \times 100\% = \boxed{37.5\%}`, 'Divide the top and the bottom of 60/160 by 20. And 3/8 = 37.5%.'],
      ], w: { type: 'base', lo: 'B', hi: 'A', a: 5, b: 8, start: 'hi' } },
      { ref: 'p1-2010-12-I-q022', work: [
        [R`35 + 45 = 80`, 'Add the two "failed" groups.'],
        [R`80 - 20 = 60`, 'The 20% who failed both are counted twice. Take them away once. So 60% failed at least one subject.'],
        [R`100 - 60 = \boxed{40\%}`, 'The rest passed in both subjects.'],
      ], w: { type: 'venn', a: 35, b: 45, both: 20, la: 'Failed Hindi', lb: 'Failed English', sa: 'Hindi', sb: 'English', lp: 'Passed both' } },
      { q: 'A shirt is marked ₹1,500. Two successive discounts of 10% and 20% are given. What is the selling price?', opts: ['₹1,200', '₹1,125', '₹1,050', '₹1,080'], ans: 3, work: [
        [R`\text{After 10\% off: } 1500 - 150 = 1350`, '10% of 1,500 = 150.'],
        [R`\text{After 20\% off: } 1350 - 270 = 1080`, 'The second discount is 20% of 1,350, not of 1,500. 20% = 1/5, and 1,350 ÷ 5 = 270.'],
        [R`\text{Selling price} = \boxed{1080}`, 'So the shirt sells for ₹1,080.'],
        R`Multiplier way: $1500 \times 0.9 \times 0.8 = 1500 \times 0.72 = 1080$.`,
      ] },
      { ref: 'p1-2012-06-I-q020', work: [
        [R`\text{Old bill} = 1 \times 100 = 100`, 'Bill = price × use. Take the price as ₹1 a litre and the use as 100 litres.'],
        [R`\text{New price} = 1 + 0.25 = 1.25`, 'A 25% rise.'],
        [R`\text{New use} = \dfrac{100}{1.25} = \dfrac{10000}{125} = 80`, 'The bill must stay at 100. Multiply the top and the bottom by 100. 125 × 80 = 10,000.'],
        [R`\text{Cut} = 100 - 80 = \boxed{20\%}`, 'The old use was 100, so the cut is already a per cent.'],
        R`Shortcut: $\dfrac{r}{100 + r} \times 100 = \dfrac{25}{125} \times 100 = 20\%$.`,
      ], w: { type: 'rect', mode: 'bill', a: 25 } },
      { q: 'A town has 50,000 people. It grows by 10% every year. How many people will it have after 2 years?', opts: ['60,500', '60,000', '55,000', '61,000'], ans: 0, work: [
        [R`\text{Year 1: } 50000 + 5000 = 55000`, '10% of 50,000 = 5,000.'],
        [R`\text{Year 2: } 55000 + 5500 = \boxed{60500}`, 'Year 2 grows on 55,000. 10% of 55,000 = 5,500.'],
        'The trap: 10% + 10% = 20% of 50,000 gives 60,000. That misses the growth on the first year\'s growth.',
      ] },
      { ref: 'p1-2011-12-I-q019', work: [
        [R`\text{Old side} = 10 \;\Rightarrow\; \text{old area} = 10 \times 10 = 100`, 'Take the side as 10. Then the area is 100.'],
        [R`\text{New side} = 10 + 4 = 14`, '40% of 10 = 4.'],
        [R`\text{New area} = 14 \times 14 = 196`, ''],
        [R`\text{Growth} = 196 - 100 = \boxed{96\%}`, 'The old area was 100, so the growth is already a per cent.'],
        'The trap: 196% is the new area. The question asks for the growth.',
      ], w: { type: 'rect', a: 40, b: 40 } },
      { q: 'After a 12.5% cut, a salary is ₹28,000. What was the salary before the cut?', opts: ['₹31,500', '₹32,000', '₹31,000', '₹30,800'], ans: 1, work: [
        [R`12.5\% = \dfrac{1}{8}`, 'You learnt this in idea 1.'],
        [R`\text{Left after the cut} = 1 - \dfrac{1}{8} = \dfrac{7}{8}`, 'The cut takes away one-eighth. Seven-eighths are left.'],
        [R`\text{Salary} \times \dfrac{7}{8} = 28000`, ''],
        [R`\text{Salary} = 28000 \times \dfrac{8}{7}`, 'To undo "× 7/8", multiply by 8/7.'],
        [R`= 4000 \times 8 = \boxed{32000}`, '28,000 ÷ 7 = 4,000. So the salary was ₹32,000.'],
      ] },
      { ref: 'p1-2011-06-I-q022', work: [
        [R`\text{Old bill} = 1 \times 100 = 100`, 'Take the price as ₹1 a litre and the use as 100 litres.'],
        [R`\text{New use} = \dfrac{100}{1.25} = 80`, 'The price is now 1.25. The bill must stay at 100.'],
        [R`\text{Reduction} = 100 - 80 = 20`, ''],
        [R`\text{Reduction} : \text{original} = 20 : 100 = \boxed{1 : 5}`, 'Divide both sides by 20.'],
      ] },
      { q: 'The length of a rectangle rises by 25% and its breadth falls by 20%. What happens to the area?', opts: ['5% fall', '1% rise', '5% rise', 'No change'], ans: 3, work: [
        [R`\text{Old area} = 100 \times 100 = 10000`, 'Take the length and the breadth as 100 each.'],
        [R`\text{New area} = 125 \times 80 = 10000`, '25% more than 100 is 125. 20% less than 100 is 80.'],
        [R`10000 \to 10000 = \boxed{\text{no change}}`, ''],
        R`Shortcut: $25 - 20 + \dfrac{25 \times (-20)}{100} = 25 - 20 - 5 = 0$.`,
      ], w: { type: 'rect', a: 25, b: -20 } },
      { ref: 'p1-2013-06-I-q021', work: [
        [R`\text{Perimeter of a circle} = 2\pi r`, ''],
        [R`\text{Old: } r = 10 \;\Rightarrow\; 2\pi \times 10 = 20\pi`, 'Take the radius as 10.'],
        [R`\text{New: } r = 15 \;\Rightarrow\; 2\pi \times 15 = 30\pi`, '50% of 10 = 5. So the new radius is 15.'],
        [R`\text{Growth} = \dfrac{30\pi - 20\pi}{20\pi} \times 100\%`, 'Growth ÷ old value × 100.'],
        [R`= \dfrac{10}{20} \times 100\% = \boxed{50\%}`, 'π cancels from the top and the bottom.'],
        'The perimeter uses r once, so it grows like r. Only the area (πr²) uses r twice.',
      ] },
      { q: 'Of 800 voters, 45% voted for X and 35% voted for Y. The others did not vote. How many did not vote?', opts: ['160', '200', '140', '180'], ans: 0, work: [
        [R`100 - 45 - 35 = 20\%`, 'The voters who did not vote for X or for Y.'],
        [R`20\% = \dfrac{20}{100} = \dfrac{1}{5}`, ''],
        [R`\dfrac{1}{5} \times 800 = 800 \div 5 = \boxed{160}`, ''],
      ] },
    ],
    sheet: [
      ['Per cent', R`$r\% = \dfrac{r}{100}$. Learn: $\tfrac12 = 50\%$, $\tfrac14 = 25\%$, $\tfrac15 = 20\%$, $\tfrac18 = 12.5\%$, $\tfrac13 = 33\tfrac13\%$, $\tfrac38 = 37.5\%$, $\tfrac34 = 75\%$.`],
      ['Change', R`Up r%: $\times \left(1 + \dfrac{r}{100}\right)$. Down r%: $\times \left(1 - \dfrac{r}{100}\right)$. To go back: divide by the same multiplier.`],
      ['Base', R`A is r% more than B → B is $\dfrac{r}{100 + r} \times 100\%$ less than A. A is r% less than B → B is $\dfrac{r}{100 - r} \times 100\%$ more than A.`],
      ['In a row', R`Multiply the multipliers. Two changes: $a + b + \dfrac{ab}{100}$ (a fall is minus). Equal rise and fall of r%: a loss of $\dfrac{r^2}{100}\%$.`],
      ['Area', R`Sides change a% and b%: area changes by $a + b + \dfrac{ab}{100}$ %. Square, side +r%: area $2r + \dfrac{r^2}{100}$ %.`],
      ['Bill', R`Price up r%: cut use by $\dfrac{r}{100 + r} \times 100\%$. Price down r%: raise use by $\dfrac{r}{100 - r} \times 100\%$.`],
      ['Two groups', R`Passed both $= 100 - (A + B - \text{both})$. Groups of different size: add share × rate. Never average.`],
    ],
  },
  { id: 'profit-loss', title: 'Profit, loss and discount', soon: true, blurb: 'Cost, selling and marked price; profit and loss per cent; discounts and false weights.' },
  { id: 'interest', title: 'Simple and compound interest', soon: true, blurb: 'Simple interest as a straight line, compound interest as a multiplier, the gap between them.' },
  { id: 'averages', title: 'Averages', soon: true, blurb: 'The average as a balance point, weighted averages, adding or removing a member.' },
  { id: 'ratio', title: 'Ratio and proportion', soon: true, blurb: 'Ratios as blocks, sharing in a ratio, mixtures and alligation.' },
  { id: 'speed', title: 'Time, speed and distance', soon: true, blurb: 'Speed as a rate, average speed, relative speed, trains and boats.' },
  { id: 'fractions', title: 'Fractions and simplification', soon: true, blurb: 'Fractions, decimals and per cents as one number; comparing fractions; BODMAS; quick simplification.' },
  { id: 'number', title: 'Numbers and algebra', soon: true, blurb: 'Divisibility, primes, LCM and HCF, powers and roots, simple equations, sums of number patterns.' },
  { id: 'work', title: 'Time and work', soon: true, blurb: 'Work as a rate, people working together, efficiency, pipes and tanks, sharing wages.' },
  { id: 'mensuration', title: 'Area and perimeter', soon: true, blurb: 'Rectangles, squares, triangles and circles; paths and borders; how area changes with the sides.' },
  { id: 'sets', title: 'Venn counting', soon: true, blurb: 'Two and three overlapping groups: only, both, at least one, neither.' },
  { id: 'counting', title: 'Counting and arrangements', soon: true, blurb: 'The multiply rule, arrangements, selections, handshakes, digits and shapes in a figure.' },
  { id: 'calendar', title: 'Calendar and clock', soon: true, blurb: 'Odd days and the day of the week; the angle between clock hands; when hands meet.' },
  { id: "teach-concept", title: "Teaching: concept, objectives and levels", soon: true, blurb: "What teaching is, its objectives, the memory, understanding and reflective levels, and the factors that affect it." },
  { id: "teach-learner", title: "Learner's characteristics", soon: true, blurb: "Adolescent and adult learners and individual differences." },
  { id: "teach-learning", title: "How people learn", soon: true, blurb: "Learning theories and laws, memory, metacognition, transfer of learning and motivation." },
  { id: "teach-methods", title: "Methods of teaching", soon: true, blurb: "Teacher-centred and learner-centred methods, cooperative learning, models of teaching, offline and online methods, SWAYAM." },
  { id: "teach-support-eval", title: "Teaching support and evaluation", soon: true, blurb: "Traditional, modern and ICT-based support; types of evaluation, CBCS, computer-based testing." },
  { id: "res-meaning", title: "Research: meaning, types and paradigms", soon: true, blurb: "Objectives of research, methods of knowing, theory and hypothesis terms, types of research, positivism and other paradigms." },
  { id: "res-methods", title: "Methods of research", soon: true, blurb: "Experimental, descriptive, historical and qualitative methods; validity and reliability; data collection tools." },
  { id: "res-quant", title: "Variables, sampling, hypothesis and statistics", soon: true, blurb: "Variables and scales, sampling methods, hypotheses and errors, and the statistics NTA asks." },
  { id: "res-steps", title: "Steps of research and writing", soon: true, blurb: "The order of steps, literature review and design, research tools, thesis and article format, referencing styles." },
  { id: "res-ict-ethics", title: "ICT in research and research ethics", soon: true, blurb: "ICT at each stage, research metrics and identifiers, ethics, misconduct, plagiarism rules, UGC-CARE." },
  { id: "comm-meaning", title: "Communication: meaning, types and models", soon: true, blurb: "Definitions, characteristics, functions, elements and process, models, types and levels, semiotics." },
  { id: "comm-effective", title: "Effective communication", soon: true, blurb: "Principles of effective communication, listening, verbal and non-verbal communication." },
  { id: "comm-groups", title: "Barriers, culture, groups and the classroom", soon: true, blurb: "Barriers to communication, inter-cultural, group and classroom communication." },
  { id: "comm-theories", title: "Mass media: functions and theories", soon: true, blurb: "Mass communication, functions of the media, effects and audience theories, normative theories, McLuhan, critical approaches, new media." },
  { id: "comm-media-history", title: "Media history, institutions and journalism", soon: true, blurb: "World and Indian media history, press, radio, TV and cinema, media laws and committees, journalism terms." },
  { id: "lr-arguments", title: "Arguments and argument forms", soon: true, blurb: "Premises and conclusions, deductive validity, propositional argument forms and laws of thought." },
  { id: "lr-categorical", title: "Categorical propositions and the syllogism", soon: true, blurb: "A, E, I, O propositions, the square of opposition, immediate inference, mood and figure, syllogism rules." },
  { id: "lr-fallacies", title: "Fallacies, language and terms", soon: true, blurb: "Formal and informal fallacies, uses of language, definitions, connotation and denotation." },
  { id: "lr-induction", title: "Induction, analogy and Venn diagrams", soon: true, blurb: "Deductive and inductive reasoning, analogies, testing validity with Venn diagrams." },
  { id: "lr-indian", title: "Indian logic: pramanas and anumana", soon: true, blurb: "The pramanas, the structure and kinds of anumana, vyapti and the hetvabhasas." },
  { id: "ict-hardware", title: "Hardware, memory and number systems", soon: true, blurb: "The CPU, input and output devices, memory, data units, number systems and computer generations." },
  { id: "ict-software", title: "Software, files, security and new technology", soon: true, blurb: "Operating systems and software, office tools, file formats, abbreviations, cyber security, emerging technology." },
  { id: "ict-internet", title: "Internet, e-mail and conferencing", soon: true, blurb: "The internet and the web, intranet and extranet, e-mail, conferencing, networks and protocols." },
  { id: "ict-digital", title: "Digital initiatives and e-governance", soon: true, blurb: "SWAYAM, INFLIBNET and other platforms, open licences, Digital India and e-governance." },
  { id: "pde-sdgs", title: "Development and environment: MDGs and SDGs", soon: true, blurb: "Sustainable development, environmental ethics, the MDGs and the 17 SDGs." },
  { id: "pde-human", title: "Human impact on the environment", soon: true, blurb: "Impacts of human activity, footprints and assessment tools, mining, ecosystem basics." },
  { id: "pde-pollution", title: "Air, water, soil and noise pollution", soon: true, blurb: "Pollutants, standards and treatment for air, water, soil and noise." },
  { id: "pde-waste-climate", title: "Waste and climate change", soon: true, blurb: "Solid, biomedical, hazardous and e-waste; climate change and India's climate missions." },
  { id: "pde-health", title: "Pollutants and human health", soon: true, blurb: "Toxicology terms, risk assessment, metals and their diseases, radionuclides, water-related diseases, POPs." },
  { id: "pde-resources", title: "Natural and energy resources", soon: true, blurb: "Forests and biodiversity, India's power mix, solar, wind, biomass, nuclear and other energy." },
  { id: "pde-hazards", title: "Natural hazards and disasters", soon: true, blurb: "Types of disasters, earthquakes and other hazards, disaster management, industrial disasters." },
  { id: "pde-law", title: "Environmental law and agreements", soon: true, blurb: "The Constitution, Indian Acts and missions, movements, UNFCCC, Kyoto, Paris, ozone and biodiversity treaties." },
  { id: "he-ancient", title: "Higher learning in ancient India", soon: true, blurb: "Gurukulas, the Vedangas, schools of philosophy, thinkers and texts, Takshashila, Nalanda and the other centres." },
  { id: "he-modern", title: "Higher learning after 1947", soon: true, blurb: "Commissions and committees, Five-Year Plans, universities and their founding years, research councils, statistics." },
  { id: "he-programmes", title: "Oriental, conventional and non-conventional learning", soon: true, blurb: "Medieval and oriental learning, the national education movement, open and distance learning." },
  { id: "he-professional", title: "Professional, technical and skill education", soon: true, blurb: "Definitions, technical institutions and Acts, skill development." },
  { id: "he-value", title: "Value, inclusion and environmental education", soon: true, blurb: "Value education, inclusion and equity, environmental education." },
  { id: "he-policy", title: "Colonial landmarks and national policies", soon: true, blurb: "Colonial Acts, despatches and commissions, NPE 1986 and POA 1992, literacy and mass programmes." },
  { id: "he-nep", title: "NEP 2020, regulators and schemes", soon: true, blurb: "NEP 2020 and its instruments, regulators and apex bodies, schemes, rankings and initiatives." },
  { id: "he-governance", title: "Constitution, universities and governance", soon: true, blurb: "The Constitution and education, university types, officers and bodies, internationalisation." },
  { id: 'mixed', title: 'Mixed statements', soon: true, blurb: 'The new NTA format: one question with four small sums. Check the easy statements first and cross out options.' },
];

// Learn is organised by syllabus unit; a unit can have sub-groups of chapters.
const LEARN_UNITS = [
  { n: 5, name: 'Mathematical aptitude', groups: [
    ['Number basics', ['fractions', 'number']],
    ['Arithmetic', ['percentage', 'profit-loss', 'interest', 'averages', 'ratio', 'speed', 'work']],
    ['Shapes, sets and counting', ['mensuration', 'sets', 'counting', 'calendar']],
    ['Exam format', ['mixed']],
  ], note: 'Series, codes and relationships are not here: practise them in Practice (Paper 1, Unit 5).' },
  { n: 1, name: "Teaching aptitude", groups: [['', ["teach-concept", "teach-learner", "teach-learning", "teach-methods", "teach-support-eval"]]] },
  { n: 2, name: "Research aptitude", groups: [['', ["res-meaning", "res-methods", "res-quant", "res-steps", "res-ict-ethics"]]] },
  { n: 4, name: "Communication", groups: [['', ["comm-meaning", "comm-effective", "comm-groups", "comm-theories", "comm-media-history"]]] },
  { n: 6, name: "Logical reasoning", groups: [['', ["lr-arguments", "lr-categorical", "lr-fallacies", "lr-induction", "lr-indian"]]] },
  { n: 8, name: "ICT", groups: [['', ["ict-hardware", "ict-software", "ict-internet", "ict-digital"]]] },
  { n: 9, name: "People, development and environment", groups: [['', ["pde-sdgs", "pde-human", "pde-pollution", "pde-waste-climate", "pde-health", "pde-resources", "pde-hazards", "pde-law"]]] },
  { n: 10, name: "Higher education system", groups: [['', ["he-ancient", "he-modern", "he-programmes", "he-professional", "he-value", "he-policy", "he-nep", "he-governance"]]] },
];
const lnUnit = (c) => LEARN_UNITS.find((u) => u.groups.some((g) => g[1].includes(c.id)));
{ const order = LEARN_UNITS.slice().sort((a, b) => a.n - b.n).flatMap((u) => u.groups.flatMap((g) => g[1])); LEARN.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)); }

/* ---------------- your weak areas (from the same answers as Stats) ---------------- */
// Each chapter maps to the syllabus topics (or, for maths, the sub-items) that its questions are tagged with.
const LN_TOPICS = {
  'teach-concept': ['00.1.1', '00.1.3'], 'teach-learner': ['00.1.2'], 'teach-learning': ['00.1.2'], 'teach-methods': ['00.1.4'], 'teach-support-eval': ['00.1.5', '00.1.6'],
  'res-meaning': ['00.2.1'], 'res-methods': ['00.2.2'], 'res-quant': ['00.2.2'], 'res-steps': ['00.2.3', '00.2.4'], 'res-ict-ethics': ['00.2.5', '00.2.6'],
  'comm-meaning': ['00.4.1'], 'comm-effective': ['00.4.2'], 'comm-groups': ['00.4.2', '00.4.3'], 'comm-theories': ['00.4.4'], 'comm-media-history': ['00.4.4'],
  fractions: ['00.5.3.1'], speed: ['00.5.3.2'], ratio: ['00.5.3.3'], percentage: ['00.5.3.4'], 'profit-loss': ['00.5.3.5'], interest: ['00.5.3.6'], averages: ['00.5.3.7'],
  number: ['00.5.3.8'], work: ['00.5.3.8'], mensuration: ['00.5.3.8'], sets: ['00.5.3.8'], counting: ['00.5.3.8'], calendar: ['00.5.3.8'], mixed: ['00.5.3.8'],
  'lr-arguments': ['00.6.1'], 'lr-categorical': ['00.6.1'], 'lr-fallacies': ['00.6.1'], 'lr-induction': ['00.6.2', '00.6.3', '00.6.4'], 'lr-indian': ['00.6.5', '00.6.6'],
  'ict-hardware': ['00.8.1'], 'ict-software': ['00.8.1'], 'ict-internet': ['00.8.2'], 'ict-digital': ['00.8.3', '00.8.4'],
  'pde-sdgs': ['00.9.1'], 'pde-human': ['00.9.2'], 'pde-pollution': ['00.9.3'], 'pde-waste-climate': ['00.9.3'], 'pde-health': ['00.9.4'], 'pde-resources': ['00.9.5'], 'pde-hazards': ['00.9.6'], 'pde-law': ['00.9.7'],
  'he-ancient': ['00.10.1'], 'he-modern': ['00.10.2'], 'he-programmes': ['00.10.3'], 'he-professional': ['00.10.4'], 'he-value': ['00.10.5'], 'he-policy': ['00.10.6'], 'he-nep': ['00.10.6'], 'he-governance': ['00.10.6'],
};
const LN_MIN = { unit: 10, chapter: 5 }; // fewer scored answers than this: "not enough answers yet"
// Paper 1 answers from the previous-year papers, as in Stats → "All papers" (mocks are kept out there too)
function lnPerf() {
  const unit = {}, tag = {}, add = (m, k, ok) => { if (!k) return; const r = m[k] || (m[k] = { sc: 0, c: 0 }); r.sc++; if (ok) r.c++; };
  for (const p of DB.papers) {
    if (p.subject_code !== '00') continue;
    for (const q of p.questions) {
      const a = store.attempts[q.id];
      if (!a || a.c == null || q.answer_status === 'dropped') continue;
      add(unit, q.unit, a.c); add(tag, q.topic, a.c); add(tag, q.item, a.c);
    }
  }
  const chapter = (id) => (LN_TOPICS[id] || []).reduce((r, k) => (tag[k] ? { sc: r.sc + tag[k].sc, c: r.c + tag[k].c } : r), { sc: 0, c: 0 });
  return { unit: (n) => unit[n] || { sc: 0, c: 0 }, chapter };
}
const lnAcc = (r) => (r.sc ? Math.round((100 * r.c) / r.sc) : null);
function lnLevel(r, min) {
  if (!r || r.sc < min) return null;
  const a = lnAcc(r);
  return a < 50 ? ['weak', 'Weak'] : a < 65 ? ['fair', 'Needs work'] : ['strong', 'Strong'];
}
function lnTag(r, min, prefix) {
  const L = lnLevel(r, min);
  if (!L) return r && r.sc ? `<span class="ln-perf none" title="${r.sc} answer${r.sc === 1 ? '' : 's'} so far">${prefix || ''}few answers yet</span>` : '';
  return `<span class="ln-perf ${L[0]}" title="${r.c} of ${r.sc} correct in Stats">${prefix || ''}${lnAcc(r)}% · ${L[1]}</span>`;
}

/* ---------------- progress ---------------- */
function lp(ch) {
  const L = store.prefs.learn || (store.prefs.learn = {});
  return L[ch] || (L[ch] = { ideas: {}, patterns: {}, prac: {} });
}
function chapterDone(c) {
  const p = lp(c.id), total = c.ideas.length + c.patterns.length + c.practice.length;
  const done = Object.keys(p.ideas).length + Object.keys(p.patterns).length + Object.keys(p.prac).length;
  return { done, total, pct: Math.round((100 * done) / total) };
}
function pracItem(c, i) { // resolve a practice item (original or a real past question)
  const it = c.practice[i];
  if (!it.ref) return { ...it, src: 'Original question' };
  const q = DB.byQ[it.ref];
  if (!q) return null;
  const ai = Array.isArray(q.answer_index) ? q.answer_index[0] : q.answer_index;
  return { ...it, q: q.question_md, opts: q.options.map((o) => String(o).replace(/(\d)\^(\d+)/g, '$1<sup>$2</sup>')), ans: ai, src: `Asked in ${q.paper.session_label}`, real: q };
}
/* Option order: writers tend to put the trap first. Each chapter's original questions get a fixed,
   balanced reorder, so the right answer and the trap fall evenly on options 1 to 4.
   Real past questions keep the order they had in the exam. A chapter can opt out with shuffle: false. */
function lnHash(str) { let h = 2166136261; for (const ch of str) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function lnRand(seed) { return () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function lnPerms(c) {
  if (c._perm) return c._perm;
  const m = {}, rnd = lnRand(lnHash(c.id)), items = [];
  const add = (key, s) => {
    if (c.shuffle === false || c.id === 'mixed' || !s || !Array.isArray(s.opts) || s.opts.length !== 4) return;
    if (s.opts.some((o) => /^(all|none|both|neither)\b/i.test(String(o)))) return;
    items.push([key, s]);
  };
  c.ideas.forEach((x, i) => x.screens.forEach((s, j) => s.kind === 'check' && add(`i${i}/${j}`, s)));
  c.patterns.forEach((p, i) => add(`p${i}`, p));
  c.practice.forEach((q, i) => !q.ref && add(`q${i}`, q));
  let block = [];
  const tc = [0, 0, 0, 0];
  items.forEach(([key, s]) => {
    if (!block.length) { block = [0, 1, 2, 3]; for (let k = 3; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [block[k], block[r]] = [block[r], block[k]]; } }
    const a = block.pop(), pos = [];
    pos[s.ans] = a;
    let free = [0, 1, 2, 3].filter((p) => p !== a);
    for (let k = free.length - 1; k > 0; k--) { const r = Math.floor(rnd() * (k + 1)); [free[k], free[r]] = [free[r], free[k]]; }
    if (s.trap != null && s.trap !== s.ans) { // the trap goes to the least-used place
      const t = free.reduce((b, p) => (tc[p] < tc[b] ? p : b), free[0]);
      pos[s.trap] = t; tc[t]++; free = free.filter((p) => p !== t);
    }
    for (let j = 0, k = 0; j < 4; j++) if (pos[j] == null) pos[j] = free[k++];
    m[key] = pos; // pos[original index] = shown index
  });
  return (c._perm = m);
}
function lnPerm(c, key, s) {
  const pos = lnPerms(c)[key];
  if (!pos) return s;
  const opts = [];
  s.opts.forEach((o, j) => (opts[pos[j]] = o));
  return { ...s, opts, ans: pos[s.ans], trap: s.trap == null ? s.trap : pos[s.trap] };
}

const lnState = { checks: {}, pat: {}, fresh: null, ready: false };
const LEARN_V = 12; // bump when chapter files change, so browsers fetch the new copy

/* ---------------- views ---------------- */
function viewLearn(parts) {
  setNav('learn');
  if (!lnState.ready) {
    app().innerHTML = '<p class="muted" style="padding:2rem 0">Loading…</p>';
    Promise.all([loadKatex().catch(() => null), loadChapters()]).then(() => { lnState.ready = true; if (location.hash.startsWith('#/learn')) render(); });
    return;
  }
  const c = LEARN.find((x) => x.id === parts[0] && !x.soon);
  if (!c) return learnIndex();
  if (parts[1] === 'i') return learnIdea(c, +parts[2] || 1, +parts[3] || 1);
  if (parts[1] === 'p') return learnPattern(c, +parts[2] || 1);
  if (parts[1] === 'practice') return learnPractice(c, +parts[2] || 1);
  if (parts[1] === 'notes' && c.notes) return learnNotes(c);
  return learnChapter(c);
}

function learnIndex() {
  const perf = lnPerf(), order = store.prefs.learnOrder === 'weak' ? 'weak' : 'syllabus';
  const card = (c) => {
    const i = LEARN.filter((x) => lnUnit(x) === lnUnit(c)).indexOf(c), pr = c.soon ? null : chapterDone(c);
    const cp = perf.chapter(c.id), L = lnLevel(cp, LN_MIN.chapter);
    return `<${c.soon ? 'div' : 'a'} class="card ln-ch${c.soon ? ' soon' : ''}${L ? ' ' + L[0] : ''}" ${c.soon ? '' : `href="#/learn/${c.id}"`}>
        <span class="ln-num">${i + 1}</span><div class="b"><div class="t">${esc(c.title)}</div><div class="s">${esc(c.blurb)}</div>
        ${pr ? `<div class="row" style="margin-top:.6rem;gap:.6rem;flex-wrap:nowrap"><div class="progress"><div style="width:${pr.pct}%"></div></div><span class="muted small" style="white-space:nowrap">${pr.pct}% learnt</span>${lnTag(cp, LN_MIN.chapter, 'You: ')}</div>` : ''}</div>
        ${c.soon ? '<span class="badge">Coming next</span>' : `<span class="chev">${ic('chevR')}</span>`}</${c.soon ? 'div' : 'a'}>`;
  };
  const uacc = (u) => { const r = perf.unit(u.n); return r.sc >= LN_MIN.unit ? lnAcc(r) : 999; };
  const units = LEARN_UNITS.slice().sort((a, b) => (order === 'weak' ? uacc(a) - uacc(b) : 0) || a.n - b.n);
  // the focus card: weakest units and chapters
  const ranked = LEARN_UNITS.map((u) => ({ u, r: perf.unit(u.n) })).filter((x) => x.r.sc >= LN_MIN.unit).sort((a, b) => lnAcc(a.r) - lnAcc(b.r));
  const weakCh = LEARN.filter((c) => !c.soon).map((c) => ({ c, r: perf.chapter(c.id) }))
    .filter((x) => x.r.sc >= LN_MIN.chapter && lnAcc(x.r) < 65).sort((a, b) => lnAcc(a.r) - lnAcc(b.r)).slice(0, 5);
  const focus = ranked.length
    ? `<section class="ln-card ln-focus"><div class="hd"><h2 class="ln-h2">${ic('target')}Your focus</h2>
        <div class="ln-seg" id="lnOrder"><button type="button" data-o="syllabus" class="${order === 'syllabus' ? 'on' : ''}">Syllabus order</button><button type="button" data-o="weak" class="${order === 'weak' ? 'on' : ''}">Weakest first</button></div></div>
        <p class="ln-say sm">From your Paper 1 answers in <a href="#/stats">Stats</a> (all previous-year papers; mocks are counted in their own view there). Weak: below 50%. Needs work: 50–64%. Strong: 65% or more.</p>
        <div class="lbl">Units, weakest first</div>
        <div class="ln-units ln-ranked">${ranked.map(({ u, r }) => `<a class="ln-perf ${lnLevel(r, LN_MIN.unit)[0]}" href="#ln-u${u.n}">Unit ${u.n} · ${esc(u.name)} · ${lnAcc(r)}%</a>`).join('')}</div>
        ${weakCh.length ? `<div class="lbl">Chapters to study first</div><div class="ln-weakch">${weakCh.map(({ c, r }) => `<a href="#/learn/${c.id}"><span>${esc(c.title)}<small>Unit ${lnUnit(c).n} · ${r.c} of ${r.sc} right</small></span>${lnTag(r, LN_MIN.chapter)}</a>`).join('')}</div>` : ''}
      </section>`
    : `<section class="ln-card ln-focus muted-card"><h2 class="ln-h2">${ic('target')}Your focus</h2><p class="ln-say sm">Learn marks your weak units and chapters from the answers in <a href="#/stats">Stats</a>. Answer some Paper 1 questions in Practice, or take a paper, and the tags appear here.</p></section>`;
  app().innerHTML = `<div class="page-head"><div><h1>Learn</h1><p>Paper 1, unit by unit: pictures you can play with, quick checks, worked exam patterns, and the working or reasoning shown line by line.</p></div></div>
    ${focus}
    ${units.length > 1 ? `<div class="ln-units">${units.map((u) => `<a class="ln-chip" href="#ln-u${u.n}">Unit ${u.n} · ${esc(u.name)}</a>`).join('')}</div>` : ''}
    ${units.map((u) => { const r = perf.unit(u.n), L = lnLevel(r, LN_MIN.unit);
      return `<section class="ln-unit${L ? ' ' + L[0] : ''}" id="ln-u${u.n}"><h2 class="ln-unit-h"><span class="ln-num blue">${u.n}</span>Unit ${u.n} · ${esc(u.name)}${lnTag(r, LN_MIN.unit, 'You: ')}</h2>
      ${u.groups.map(([g, ids]) => `${g ? `<h3 class="ln-h3">${esc(g)}</h3>` : ''}<div class="ln-chapters">${ids.map((id) => LEARN.find((c) => c.id === id)).filter(Boolean).map(card).join('')}</div>`).join('')}
      ${u.note ? `<p class="foot-note">${esc(u.note)}</p>` : ''}</section>`; }).join('')}`;
  app().querySelectorAll('.ln-units a, .ln-ranked a').forEach((a) => (a.onclick = (e) => { e.preventDefault(); $(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
  app().querySelectorAll('#lnOrder button').forEach((b) => (b.onclick = () => { store.prefs.learnOrder = b.dataset.o; save(); learnIndex(); }));
}

function learnChapter(c) {
  const p = lp(c.id), pr = chapterDone(c);
  const nIdeas = Object.keys(p.ideas).length, pracDone = Object.keys(p.prac).length, pracRight = Object.values(p.prac).filter((x) => x.c).length;
  const nextIdea = c.ideas.findIndex((x) => !p.ideas[x.id]), nextPat = c.patterns.findIndex((x) => !p.patterns[x.id]);
  const nPats = Object.keys(p.patterns).length, N = c.practice.length;
  const out = (cls, n, t, href) => `<a class="${cls}" href="${href}"><span class="d">${cls.includes('done') ? ic('check') : n}</span><span>${t}</span></a>`;
  const next = nextIdea >= 0
    ? { stage: 0, href: `#/learn/${c.id}/i/${nextIdea + 1}`, btn: nIdeas ? 'Continue' : 'Start', what: `Idea ${nextIdea + 1} of ${c.ideas.length}: ${esc(c.ideas[nextIdea].title)}`, how: 'A short guided lesson: a picture to play with, a quick check, then a recap. About 3 minutes.' }
    : nextPat >= 0
      ? { stage: 1, href: `#/learn/${c.id}/p/${nextPat + 1}`, btn: nPats ? 'Continue' : 'Start', what: `Worked pattern ${nextPat + 1} of ${c.patterns.length}: ${esc(c.patterns[nextPat].title)}`, how: 'An exam-style question. Try it first, then see the solution one step at a time.' }
      : pracDone < N
        ? { stage: 2, href: `#/learn/${c.id}/practice`, btn: pracDone ? 'Continue' : 'Start', what: 'Practice', how: `${N - pracDone} of ${N} questions left. Each answer shows the solution.` }
        : { stage: 3, href: '#ln-sheet', btn: 'Revision sheet', what: 'You finished this chapter', how: 'Read the revision sheet before the exam. You can go through any idea again.' };
  const sp = (i, t, d, n) => `<div class="sp${d >= n ? ' done' : i === next.stage ? ' cur' : ''}"><span class="d">${d >= n ? ic('check') : i + 1}</span><span>${t}<b>${d}/${n}</b></span></div>`;
  app().innerHTML = `<div class="ln-head"><div><div class="crumb2"><a href="#/learn">Learn</a> · Paper 1 · Unit ${lnUnit(c).n} · ${esc(lnUnit(c).name)}</div><h1>${esc(c.title)}</h1>
      <div class="meta">${c.ideas.length} ideas · ${c.patterns.length} worked patterns · ${N} practice questions · about ${c.minutes} minutes</div>
      ${(() => { const r = lnPerf().chapter(c.id); return r.sc ? `<div class="ln-mine">Your accuracy on this topic in Stats: ${lnTag(r, LN_MIN.chapter)} <span class="muted small">${r.c} of ${r.sc} right</span></div>` : ''; })()}</div></div>
    <section class="ln-card ln-path">
      <div class="go"><div><div class="lbl">${next.stage === 3 ? 'Done' : nIdeas + nPats + pracDone ? 'Next for you' : 'Start here'}</div>
        <div class="what">${next.what}</div><p class="how">${next.how}</p></div>
        <a class="btn primary" href="${next.href}">${ic(next.stage === 3 ? 'book' : 'play')}${next.btn}</a></div>
      <div class="steps">${sp(0, 'Learn the ideas', nIdeas, c.ideas.length)}${sp(1, 'Try the worked patterns', nPats, c.patterns.length)}${sp(2, 'Practise', pracDone, N)}</div>
    </section>
    <div class="ln-layout">
      <aside class="ln-outline"><h4>In this chapter</h4>
        ${c.ideas.map((x, i) => out(p.ideas[x.id] ? 'done' : i === nextIdea ? 'cur' : '', i + 1, esc(x.title), `#/learn/${c.id}/i/${i + 1}`)).join('')}
        <div class="sep">Worked patterns</div>
        ${c.patterns.map((x, i) => out(p.patterns[x.id] ? 'done' : '', 'P' + (i + 1), esc(x.title), `#/learn/${c.id}/p/${i + 1}`)).join('')}
        <div class="sep">Then</div>
        ${out(pracDone === c.practice.length ? 'done' : '', '★', `Practice (${pracDone}/${c.practice.length})`, `#/learn/${c.id}/practice`)}
        <a href="#ln-sheet"><span class="d">≡</span><span>Revision sheet</span></a>
        ${c.notes ? `<a href="#/learn/${c.id}/notes"><span class="d">${ic('file')}</span><span>Full notes</span></a>` : ''}
        <div class="prog"><i style="width:${pr.pct}%"></i></div><div class="pl">${pr.pct}% of the chapter</div></aside>
      <div class="ln-main">
        <h2 class="ln-h2">The ${c.ideas.length} ideas <span class="muted">· a short summary of each. Open one to learn it step by step, or come back here to revise.</span></h2>
        ${c.ideas.map((x, i) => `<section class="ln-card ln-idea${p.ideas[x.id] ? ' done' : ''}${i === nextIdea ? ' next' : ''}"><div class="txt">
          <div class="ln-top"><span class="ln-num">${i + 1}</span>${p.ideas[x.id] ? `<span class="ln-chip green">${ic('check')}Done</span>` : i === nextIdea ? '<span class="ln-chip blue">Next up</span>' : ''}</div>
          <p class="ln-big">${x.line}</p><p class="ln-say">${x.say}</p>
          <a class="btn${i === nextIdea ? ' primary' : ''}" href="#/learn/${c.id}/i/${i + 1}">${p.ideas[x.id] ? 'Go through it again' : 'Learn it step by step'}${ic('arrowR')}</a></div>
          <div class="ln-vis" data-w="${i}"></div></section>`).join('')}
        <h2 class="ln-h2">Worked patterns <span class="muted">· try first, then see the picture</span></h2>
        <div class="ln-pats">${c.patterns.map((x, i) => `<a class="ln-card ln-pat" href="#/learn/${c.id}/p/${i + 1}">
          <div class="ln-top"><span class="ln-num blue">P${i + 1}</span>${p.patterns[x.id] ? `<span class="ln-chip green">${ic('check')}Done</span>` : ''}</div>
          <div class="t">${esc(x.title)}</div><div class="s">${esc(String(x.q).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '))}</div><span class="go">Try it ${ic('arrowR')}</span></a>`).join('')}</div>
        <section class="ln-card ln-prac"><div><h2 class="ln-h2" style="margin:0">Practice</h2>
          <p class="ln-say">${c.practice.length} questions: original questions and a few from NTA/CBSE papers before 2016. Every answer shows the picture behind it.</p>
          ${pracDone ? `<p class="ln-say"><b>${pracRight}/${pracDone}</b> correct so far.</p>` : ''}</div>
          <a class="btn primary" href="#/learn/${c.id}/practice">${ic('target')}${pracDone ? 'Continue practice' : 'Start practice'}</a></section>
        <section class="ln-card" id="ln-sheet"><h2 class="ln-h2" style="margin-top:0">Revision sheet</h2>
          <div class="ln-sheet">${c.sheet.map(([k, v]) => `<div><b>${k}</b><span>${tx(v)}</span></div>`).join('')}</div></section>
        ${c.notes ? `<section class="ln-card ln-prac"><div><h2 class="ln-h2" style="margin:0">Full notes</h2>
          <p class="ln-say">Every fact for this part of the syllabus, with all the tables. Search it, or read it before a mock.</p></div>
          <a class="btn" href="#/learn/${c.id}/notes">${ic('file')}Open the full notes</a></section>` : ''}
      </div></div>`;
  app().querySelectorAll('.ln-vis').forEach((el) => mountW(el, c.ideas[+el.dataset.w].preview));
  app().querySelectorAll('a[href="#ln-sheet"]').forEach((a) => (a.onclick = (e) => { e.preventDefault(); $('#ln-sheet').scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
}

/* ---------------- full notes (markdown from learn/notes/) ---------------- */
const lnNotesCache = {};
function lnSection(src, heading) {
  const L = src.split('\n'), name = (l) => l.replace(/^#+\s*/, '').trim();
  const i = L.findIndex((l) => /^#{2,4}\s/.test(l) && name(l) === heading.trim());
  if (i < 0) return '';
  const lvl = L[i].match(/^#+/)[0].length;
  let j = i + 1;
  while (j < L.length && !(new RegExp(`^#{1,${lvl}}\\s`).test(L[j]))) j++;
  return L.slice(i, j).join('\n');
}
function lnMd(src) {
  const out = [], buf = [];
  const flush = () => { if (buf.length) { out.push(md(buf.join('\n'))); buf.length = 0; } };
  src.split('\n').forEach((l) => {
    const h = l.match(/^(#{2,4})\s+(.*)$/);
    if (h) { flush(); const lv = Math.min(h[1].length + 1, 5); out.push(`<h${lv} class="ln-nh">${mdInline(h[2])}</h${lv}>`); }
    else if (/^\s*-{3,}\s*$/.test(l)) flush();
    else buf.push(l);
  });
  flush();
  return out.join('');
}
function learnNotes(c) {
  const u = lnUnit(c);
  app().innerHTML = `<div class="ln-head"><div><div class="crumb2"><a href="#/learn">Learn</a> · Unit ${u.n} · <a href="#/learn/${c.id}">${esc(c.title)}</a></div><h1>Full notes</h1>
      <div class="meta">${esc(c.title)}: every fact, with the tables. Type a word to find it.</div></div></div>
    <div class="ln-nsearch"><input type="search" id="lnFind" placeholder="Find in these notes (for example: Nalanda, 1980, Panini)" autocomplete="off"><span class="muted small" id="lnFound"></span></div>
    <div class="ln-toc" id="lnToc"></div>
    <article class="ln-card ln-notes" id="lnNotes"><p class="muted">Loading…</p></article>
    <div class="ln-nav wide"><a class="btn" href="#/learn/${c.id}">${ic('arrowL')}Back to the chapter</a></div>`;
  const file = `learn/notes/${c.notes.file}.md?v=${LEARN_V}`;
  if (!lnNotesCache[file]) lnNotesCache[file] = fetch(file).then((r) => (r.ok ? r.text() : Promise.reject(r.status)));
  lnNotesCache[file].then((src) => {
    const box = $('#lnNotes'); if (!box) return;
    box.innerHTML = c.notes.sections.map((h) => lnMd(lnSection(src, h))).join('') || '<p class="muted">These notes are not available.</p>';
    box.querySelectorAll('table').forEach((t) => { // label each cell, so phones can show rows as cards
      const th = [...t.querySelectorAll('thead th')].map((x) => x.textContent.trim());
      t.querySelectorAll('tbody tr').forEach((tr) => [...tr.children].forEach((td, i) => th[i] && td.setAttribute('data-l', th[i])));
    });
    const hs = [...box.querySelectorAll('h3, h4')];
    hs.forEach((h, i) => (h.id = 'ln-n' + i));
    $('#lnToc').innerHTML = hs.filter((h) => h.tagName === 'H4' || hs.length < 12).map((h) => `<a class="ln-chip" href="#${h.id}">${esc(h.textContent)}</a>`).join('');
    $('#lnToc').querySelectorAll('a').forEach((a) => (a.onclick = (e) => { e.preventDefault(); $(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    const parts = [...box.querySelectorAll('tbody tr, li, p')];
    $('#lnFind').oninput = (e) => {
      const q = e.target.value.trim().toLowerCase();
      let n = 0;
      parts.forEach((el) => { const hit = !q || el.textContent.toLowerCase().includes(q); el.hidden = !hit; if (q && hit) n++; });
      box.querySelectorAll('.tablewrap').forEach((t) => (t.hidden = !!q && !t.querySelector('tbody tr:not([hidden])')));
      box.querySelectorAll('ul, ol').forEach((t) => (t.hidden = !!q && !t.querySelector('li:not([hidden])')));
      $('#lnFound').textContent = q ? `${n} match${n === 1 ? '' : 'es'}` : '';
    };
  }).catch(() => { const box = $('#lnNotes'); if (box) box.innerHTML = '<p class="muted">Could not load the notes. Check your connection and try again.</p>'; });
}

function checkBlock(key, s) {
  const st = lnState.checks[key], ok = st === s.ans;
  return `<div class="ln-opts">${s.opts.map((o, i) => `<button type="button" data-i="${i}" class="${st == null ? '' : i === s.ans ? 'right' : i === st ? 'wrong' : 'dim'}">
      <span class="k">${i + 1}</span><span>${md(String(o)).replace(/^<p>|<\/p>$/g, '')}</span></button>`).join('')}</div>
    ${st == null ? '' : `<div class="ln-fb ${ok ? 'good' : 'bad'}">${ic(ok ? 'check' : 'x')}<div>
      ${ok ? `<b>Correct.</b> ${s.good || 'Here is the full working, so no step is missed.'}` : st === s.trap && s.trapWhy ? `<b>This is the common trap.</b> ${tx(s.trapWhy)}` : `<b>Not quite.</b> The answer is option ${s.ans + 1}. Follow the working below, one line at a time.`}</div></div>
      ${nb(s.work, lnState.fresh === key)}${s.w ? '<div class="ln-vis ln-after"></div>' : ''}`}`;
}

function learnIdea(c, n, sn) {
  const idea = c.ideas[n - 1]; if (!idea) return learnChapter(c);
  const S = idea.screens, si = Math.min(sn, S.length) - 1, s = S[si].kind === 'check' ? lnPerm(c, `i${n - 1}/${si}`, S[si]) : S[si], key = `${c.id}/${idea.id}/${sn}`, p = lp(c.id);
  const last = sn >= S.length, answered = s.kind !== 'check' || lnState.checks[key] != null;
  const go = (i) => (location.hash = `#/learn/${c.id}/i/${n}/${i}`);
  const nextHref = last ? (n < c.ideas.length ? `#/learn/${c.id}/i/${n + 1}` : `#/learn/${c.id}/p/1`) : `#/learn/${c.id}/i/${n}/${sn + 1}`;
  app().innerHTML = `<div class="ln-step">
    <div class="ln-stepbar"><a class="ln-x" href="#/learn/${c.id}" aria-label="Close">${ic('x')}</a>
      <div class="ln-dots">${S.map((_, i) => `<i class="${i + 1 < sn ? 'done' : i + 1 === sn ? 'cur' : ''}"></i>`).join('')}</div><span class="cnt">${sn} / ${S.length}</span></div>
    <section class="ln-card ln-stage">
      <div class="ln-kick">${esc(c.title)} · Idea ${n} of ${c.ideas.length} · ${esc(idea.title)}</div>
      ${s.kind === 'recap' ? `<p class="ln-big">${s.h}</p><div class="ln-recap">${s.lines.map((l) => `<div>${ic('check')}<span>${tx(l)}</span></div>`).join('')}</div>`
        : `<p class="ln-big">${s.h}</p>${s.say ? `<p class="ln-say">${s.say}</p>` : ''}
           ${s.kind === 'explore' ? '<div class="ln-vis ln-main-w"></div>' : checkBlock(key, s)}`}
      <div class="ln-nav"><button class="btn" id="lnBack" ${sn === 1 && n === 1 ? 'disabled' : ''}>${ic('arrowL')}<span class="hide-sm">Back</span></button><span class="spacer"></span>
        ${!answered ? '<span class="muted small hide-sm">Choose an answer first</span>' : ''}
        <a class="btn primary" id="lnNext" href="${nextHref}" ${answered ? '' : 'aria-disabled="true"'}>${last ? (n < c.ideas.length ? 'Next idea' : 'Worked patterns') : 'Next'}${ic('arrowR')}</a></div>
    </section>
    <div class="ln-sofar"><span>So far:</span>${c.ideas.map((x, i) => (p.ideas[x.id] || i + 1 === n ? `<span class="ln-chip ${p.ideas[x.id] ? 'green' : 'blue'}">${esc(x.title)}</span>` : '')).join('')}</div></div>`;
  if (s.kind === 'explore') mountW($('.ln-main-w'), s.w);
  if (s.kind === 'check') {
    app().querySelectorAll('.ln-opts button').forEach((b) => (b.onclick = () => { if (lnState.checks[key] == null) { lnState.checks[key] = +b.dataset.i; lnState.fresh = key; learnIdea(c, n, sn); lnState.fresh = null; } }));
    if (lnState.checks[key] != null && s.w) mountW($('.ln-after'), s.w);
  }
  $('#lnBack').onclick = () => (sn > 1 ? go(sn - 1) : (location.hash = `#/learn/${c.id}/i/${n - 1}/${c.ideas[n - 2].screens.length}`));
  $('#lnNext').onclick = (e) => {
    if (!answered) { e.preventDefault(); toast('Choose an answer first. A wrong try is fine: it shows you the trap.', 'info'); return; }
    if (last) { p.ideas[idea.id] = Date.now(); save(); }
  };
}

function learnPattern(c, n) {
  const P = c.patterns[n - 1]; if (!P) return learnChapter(c);
  const st = lnState.pat[P.id] || (lnState.pat[P.id] = { a: null, shown: 0, from: 99 });
  const p = lp(c.id), answered = st.a != null;
  const steps = P.steps.map((s, i) => `<div class="ln-st${i < st.shown ? '' : ' locked'}"><span class="n">${i + 1}</span><div><h4>${s.h}</h4>
      ${i < st.shown ? `${s.t ? `<p>${tx(s.t)}</p>` : ''}${nb(s.work, i >= st.from)}${s.w ? `<div class="ln-vis" data-s="${i}"></div>` : ''}` : ''}</div></div>`).join('');
  app().innerHTML = `<div class="ln-head"><div><div class="crumb2"><a href="#/learn">Learn</a> · <a href="#/learn/${c.id}">${esc(c.title)}</a> · Pattern ${n} of ${c.patterns.length}</div><h1>${esc(P.title)}</h1>
      <div class="meta">Try first. A wrong try is useful: it shows you the trap.</div></div></div>
    <div class="ln-pl"><section class="ln-card">
      <div class="ln-kick">Try first</div><p class="ln-big sm">${String(P.q).replace(/\n/g, '<br>')}</p>
      ${checkBlock('pat/' + P.id, { ...lnPerm(c, `p${n - 1}`, P), work: null, good: 'See the steps below.' })}
      ${answered || st.shown ? `<div class="ln-steps">${steps}</div>
        ${st.shown < P.steps.length ? `<div class="row" style="gap:.6rem"><button class="btn primary" id="lnStep">${ic('arrowR')}Show step ${st.shown + 1}</button><button class="btn ghost" id="lnAll">Show all steps</button></div>` : ''}`
        : `<button class="btn ghost" id="lnHow">I'm stuck: show me how</button>`}
    </section>
    <aside class="ln-side">${answered || st.shown ? `
      <div class="ln-card sm"><h3><span class="i g">${ic('bulb')}</span>The idea</h3><p class="ln-say">${tx(P.idea)}</p></div>
      <div class="ln-card sm"><h3><span class="i b">${ic('target')}</span>Shortcut</h3><div class="ln-formula big">${/[\\^_{}]/.test(P.shortcut) ? KX(P.shortcut, true) : tx(P.shortcut)}</div></div>
      <div class="ln-card sm"><h3><span class="i w">${ic('alert')}</span>Trap</h3><p class="ln-say">${tx(P.trapNote)}</p></div>`
      : `<div class="ln-card sm muted-card"><h3><span class="i b">${ic('info')}</span>How this works</h3><p class="ln-say">Choose an answer. Then you see the idea, a shortcut and the trap, and the solution as a picture, one step at a time.</p></div>`}
    </aside></div>
    <div class="ln-nav wide">${n > 1 ? `<a class="btn" href="#/learn/${c.id}/p/${n - 1}" aria-label="Previous pattern">${ic('arrowL')}<span class="hide-sm">Previous pattern</span></a>` : `<a class="btn" href="#/learn/${c.id}">${ic('arrowL')}Chapter</a>`}<span class="spacer"></span>
      ${n < c.patterns.length ? `<a class="btn primary" href="#/learn/${c.id}/p/${n + 1}">Next pattern${ic('arrowR')}</a>` : `<a class="btn primary" href="#/learn/${c.id}/practice">Start practice${ic('arrowR')}</a>`}</div>`;
  app().querySelectorAll('.ln-opts button').forEach((b) => (b.onclick = () => {
    if (st.a != null) return; st.a = +b.dataset.i; lnState.checks['pat/' + P.id] = st.a; st.from = st.shown; st.shown = Math.max(st.shown, 1);
    p.patterns[P.id] = Date.now(); save(); learnPattern(c, n);
  }));
  if ($('#lnHow')) $('#lnHow').onclick = () => { st.from = 0; st.shown = 1; learnPattern(c, n); };
  if ($('#lnStep')) $('#lnStep').onclick = () => { st.from = st.shown; st.shown++; if (st.shown >= P.steps.length) { p.patterns[P.id] = Date.now(); save(); } learnPattern(c, n); };
  if ($('#lnAll')) $('#lnAll').onclick = () => { st.from = st.shown; st.shown = P.steps.length; p.patterns[P.id] = Date.now(); save(); learnPattern(c, n); };
  app().querySelectorAll('.ln-steps .ln-vis').forEach((el) => mountW(el, P.steps[+el.dataset.s].w));
  st.from = 99;
}

function learnPractice(c, n) {
  const p = lp(c.id), N = c.practice.length;
  if (n > N) return learnPracticeDone(c);
  const it0 = pracItem(c, n - 1); if (!it0) return learnPractice(c, n + 1);
  const it = it0.real ? it0 : lnPerm(c, `q${n - 1}`, it0);
  const key = 'q' + n, st = p.prac[key];
  app().innerHTML = `<div class="ln-step">
    <div class="ln-stepbar"><a class="ln-x" href="#/learn/${c.id}" aria-label="Close">${ic('x')}</a>
      <div class="ln-dots">${c.practice.map((_, i) => { const r = p.prac['q' + (i + 1)]; return `<i class="${r ? (r.c ? 'done' : 'bad') : i + 1 === n ? 'cur' : ''}"></i>`; }).join('')}</div><span class="cnt">${n} / ${N}</span></div>
    <section class="ln-card ln-stage">
      <div class="ln-kick">${esc(c.title)} · Practice <span class="ln-chip ${it.real ? 'warn' : ''}" style="margin-left:.4rem">${esc(it.src)}</span></div>
      <div class="md ln-q">${it.html ? it.q : md(it.q)}</div>
      <div class="ln-opts">${it.opts.map((o, i) => `<button type="button" data-i="${i}" class="${!st ? '' : i === it.ans ? 'right' : i === st.a ? 'wrong' : 'dim'}"><span class="k">${i + 1}</span><span>${md(String(o)).replace(/^<p>|<\/p>$/g, '')}</span></button>`).join('')}</div>
      ${st ? `<div class="ln-fb ${st.c ? 'good' : 'bad'}">${ic(st.c ? 'check' : 'x')}<div>${st.c ? '<b>Correct.</b> Here is the full working, so no step is missed.' : st.a === it.trap && it.trapWhy ? `<b>This is the common trap.</b> ${tx(it.trapWhy)} The answer is option ${it.ans + 1}.` : `<b>Not quite.</b> The answer is option ${it.ans + 1}. Follow the working below, one line at a time.`}</div></div>
        ${nb(it.work, lnState.fresh === c.id + '/' + key)}
        ${it.w ? '<div class="ln-vis ln-after"></div>' : ''}` : ''}
      <div class="ln-nav"><a class="btn" href="#/learn/${c.id}/practice/${Math.max(1, n - 1)}" ${n === 1 ? 'aria-disabled="true"' : ''}>${ic('arrowL')}<span class="hide-sm">Back</span></a><span class="spacer"></span>
        ${st ? `<a class="btn primary" href="#/learn/${c.id}/practice/${n + 1}">${n < N ? 'Next question' : 'See my score'}${ic('arrowR')}</a>` : `<a class="btn ghost" href="#/learn/${c.id}/practice/${n + 1}">Skip</a>`}</div>
    </section></div>`;
  app().querySelectorAll('.ln-opts button').forEach((b) => (b.onclick = () => {
    if (p.prac[key]) return;
    const a = +b.dataset.i, ok = a === it.ans;
    p.prac[key] = { a, c: ok, t: Date.now() };
    if (it.real) recordAttempt(it.real, a);
    save(); lnState.fresh = c.id + '/' + key; learnPractice(c, n); lnState.fresh = null;
  }));
  if (st && it.w) mountW($('.ln-after'), it.w);
}

function learnPracticeDone(c) {
  const p = lp(c.id), N = c.practice.length, vals = Object.values(p.prac), right = vals.filter((x) => x.c).length;
  const wrong = c.practice.map((_, i) => i + 1).filter((i) => p.prac['q' + i] && !p.prac['q' + i].c);
  const nx = LEARN.slice(LEARN.indexOf(c) + 1).find((x) => !x.soon);
  app().innerHTML = `<div class="ln-step"><section class="ln-card ln-stage" style="text-align:center">
    <div class="ln-kick">${esc(c.title)} · Practice</div>
    <p class="ln-big">${right} of ${N} correct</p>
    <p class="ln-say">${right === N ? 'Every answer right. Read the revision sheet once more before the exam.' : `Go back to ${wrong.length ? 'the ones you missed' : 'the ones you skipped'}. Each answer shows the picture behind it.`}</p>
    <div class="row" style="justify-content:center;gap:.6rem;margin-top:1rem">
      ${wrong.map((i) => `<a class="btn" href="#/learn/${c.id}/practice/${i}">Q${i}</a>`).join('')}
      <button class="btn" id="lnReset">${ic('rotate')}Practise all again</button><a class="btn${nx ? '' : ' primary'}" href="#/learn/${c.id}">Back to the chapter</a>
      ${nx ? `<a class="btn primary" href="#/learn/${nx.id}">Next chapter: ${esc(nx.title)}${ic('arrowR')}</a>` : ''}</div>
  </section></div>`;
  $('#lnReset').onclick = () => { p.prac = {}; save(); location.hash = `#/learn/${c.id}/practice/1`; };
}
