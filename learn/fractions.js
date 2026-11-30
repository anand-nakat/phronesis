/* Learn chapter: Fractions and simplification */
(() => {
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const lcm = (a, b) => (a / gcd(a, b)) * b;
  const num = (x) => { const v = r2(x); return Math.abs(v) >= 1000 ? v.toLocaleString('en-IN') : String(v); };
  const ends = (b) => { while (b % 2 === 0) b /= 2; while (b % 5 === 0) b /= 5; return b === 1; };
  const d3 = (a, b) => String(+(a / b).toFixed(3));
  // 3/8 -> 0.375; 4/11 -> 0.3636… (a decimal that does not end gets "…")
  const dec = (a, b) => {
    const g = gcd(a, b);
    if (ends(b / g)) return String(+(a / b).toFixed(6));
    let r = a % b, s = '';
    for (let i = 0; i < 4; i++) { r *= 10; s += Math.floor(r / b); r %= b; }
    return Math.floor(a / b) + '.' + s + '…';
  };
  // per cent; when it does not end, keep a small fraction: 1/3 -> 33⅓%
  const pct = (a, b) => {
    const g = gcd(a, b), n = 100 * a;
    if (ends(b / g)) return r2(n / b) + '%';
    const w = Math.floor(n / b), r = n % b, h = gcd(r, b);
    return `${w}${F(r / h, b / h)}%`;
  };
  const mx = (w, a, b) => `${w}<sup>${a}</sup>⁄<sub>${b}</sub>`; // a mixed number for option text

  // bar cut into equal parts; modes: 'one' (top and bottom sliders, or "of" an amount), 'equiv' (cut each part again), 'add' (same-size parts)
  LW.frbar = function (root, o) {
    const m = o.mode || 'one';
    const bar = (cls, per = 1, txt = '') => {
      let h = '';
      for (let g = 0; g < cls.length; g += per) h += `<span class="g">${cls.slice(g, g + per).map((c) => `<i class="${c}">${txt}</i>`).join('')}</span>`;
      return `<div class="ln-fr-bar">${h}</div>`;
    };
    const fill = (n, on, c = 'on') => Array.from({ length: n }, (_, i) => (i < on ? c : ''));
    const row = (lab, b, cls = '') => `<div class="ln-fr-row"><div class="lab ${cls}">${lab}</div>${b}</div>`;

    if (m === 'equiv') {
      const a = o.a, b = o.b;
      root.innerHTML = `<label class="ln-fr-lab">Cut each part into <b class="lk"></b> pieces
        <input class="ln-slider k" type="range" min="1" max="${o.kmax || 4}" step="1" value="${o.k || 1}" aria-label="Pieces in each part"></label>
        <div class="ln-fr-rows"></div><div class="ln-fr-eq"></div><p class="ln-res"></p>`;
      const sl = $('.k', root);
      const set = () => {
        const k = +sl.value;
        $('.lk', root).textContent = k;
        $('.ln-fr-rows', root).innerHTML = row(F(a, b), bar(fill(b, a))) + row(F(a * k, b * k), bar(fill(b * k, a * k), k));
        $('.ln-fr-eq', root).innerHTML = `${F(a, b)} <em>=</em> ${F(`${a} × ${k}`, `${b} × ${k}`)} <em>=</em> <b class="v">${F(a * k, b * k)}</b>`;
        $('.ln-res', root).innerHTML = k === 1
          ? `Both bars show ${F(a, b)}. Move the slider to cut each part into smaller, equal pieces.`
          : `Each of the ${b} parts is cut into ${k} pieces. Now there are ${b} × ${k} = ${b * k} pieces, and ${a} × ${k} = ${a * k} are shaded. The shaded length is the same. So ${F(a, b)} = <b>${F(a * k, b * k)}</b>. To go back, divide the top and the bottom by ${k}.`;
      };
      sl.oninput = set; set(); return;
    }

    if (m === 'add') {
      const [p0, p1] = o.p, [q0, q1] = o.q, L = lcm(p1, q1), n1 = (p0 * L) / p1, n2 = (q0 * L) / q1, s = n1 + n2, g = gcd(s, L);
      const big = p0 / p1 >= q0 / q1 ? [p0, p1] : [q0, q1];
      root.innerHTML = `<div class="ln-seg"><button type="button" data-k="0">As they are</button><button type="button" data-k="1">Same-size parts</button></div>
        <div class="ln-fr-rows"></div><p class="ln-res"></p>`;
      const bs = root.querySelectorAll('.ln-seg button');
      const set = (k) => {
        bs.forEach((b) => b.classList.toggle('on', +b.dataset.k === k));
        if (k === 0) {
          $('.ln-fr-rows', root).innerHTML = row(F(p0, p1), bar(fill(p1, p0))) + row(F(q0, q1), bar(fill(q1, q0, 'on2')))
            + row(F(p0 + q0, p1 + q1), bar(fill(p1 + q1, p0 + q0, 'bad')), 'bad');
          $('.ln-res', root).innerHTML = `The parts are different sizes: ${p1} parts in one bar, ${q1} in the other. You cannot count them together yet. Adding the tops and the bottoms gives ${F(p0 + q0, p1 + q1)} (the dashed bar). That is <b>wrong</b>: it is less than ${F(big[0], big[1])} alone.`;
        } else {
          const sum = fill(L, n1).map((c, i) => (i < n1 ? 'on' : i < s ? 'on2' : ''));
          $('.ln-fr-rows', root).innerHTML = row(F(n1, L), bar(fill(L, n1), L / p1)) + row(F(n2, L), bar(fill(L, n2, 'on2'), L / q1)) + row(F(s, L), bar(sum));
          $('.ln-res', root).innerHTML = `Cut both bars into ${L} equal parts. (${L} is the LCM of ${p1} and ${q1}.) ${F(p0, p1)} = ${F(n1, L)} and ${F(q0, q1)} = ${F(n2, L)}. The parts are now the same size, so add the tops: ${n1} + ${n2} = ${s}. The sum is <b>${F(s, L)}</b>${g > 1 ? ` = <b>${F(s / g, L / g)}</b>` : ''}.`;
        }
      };
      bs.forEach((b) => (b.onclick = () => set(+b.dataset.k))); set(o.same ? 1 : 0); return;
    }

    const of = o.of, fixed = !!o.fixed, f = (x) => (o.pre || '') + num(x);
    const bots = Array.from({ length: 12 }, (_, i) => i + 1).filter((d) => !of || of % d === 0);
    root.innerHTML = `${fixed ? '' : `<div class="ln-two"><label>Bottom: equal parts <b class="lb"></b>
        <input class="ln-slider b" type="range" min="0" max="${bots.length - 1}" step="1" value="${Math.max(0, bots.indexOf(o.b))}" aria-label="Bottom"></label>
      <label>Top: parts you take <b class="la"></b><input class="ln-slider a" type="range" min="0" max="${o.b}" step="1" value="${o.a}" aria-label="Top"></label></div>`}
      <div class="ln-fr-rows"></div><div class="ln-fr-eq"></div><p class="ln-res"></p>`;
    const set = () => {
      const b = fixed ? o.b : bots[+$('.b', root).value], ta = fixed ? null : $('.a', root);
      if (ta) { ta.max = b; if (+ta.value > b) ta.value = b; }
      const a = fixed ? o.a : +ta.value, g = gcd(a, b), part = of ? of / b : 0;
      if (!fixed) { $('.lb', root).textContent = b; $('.la', root).textContent = a; }
      $('.ln-fr-rows', root).innerHTML = row(F(a, b), bar(fill(b, a), 1, of ? f(part) : ''));
      if (of) {
        $('.ln-fr-eq', root).innerHTML = `${F(a, b)} of ${f(of)} <em>=</em> ${f(of)} ÷ ${b} × ${a} <em>=</em> <b class="v">${f(part * a)}</b>`;
        $('.ln-res', root).innerHTML = `One part = ${f(of)} ÷ ${b} = ${f(part)}. ${a} part${a === 1 ? '' : 's'} = ${a} × ${f(part)} = <b>${f(part * a)}</b>. So ${F(a, b)} of ${f(of)} is ${f(part * a)}: divide by the bottom, then multiply by the top.`;
        return;
      }
      $('.ln-fr-eq', root).innerHTML = `${F(a, b)} <em>=</em> <span>${a} ÷ ${b}</span> <em>=</em> <b class="v">${dec(a, b)}</b> <em>=</em> <b class="v">${pct(a, b)}</b>`;
      const simp = a === 0 ? ' No parts are taken, so the value is 0.'
        : a === b ? ' The top and the bottom are the same, so this is 1 whole.'
          : g > 1 ? ` Simplest form: divide the top and the bottom by ${g}, their HCF. ${F(a, b)} = <b>${F(a / g, b / g)}</b>.`
            : b > 1 ? ` ${F(a, b)} is in its simplest form: no number above 1 divides both ${a} and ${b}.` : '';
      $('.ln-res', root).innerHTML = `${a} of the ${b} equal parts ${a === 1 ? 'is' : 'are'} shaded. So ${F(a, b)} = ${a} ÷ ${b} = <b>${dec(a, b)}</b> = <b>${pct(a, b)}</b>.${simp}`;
    };
    root.querySelectorAll('input').forEach((i) => (i.oninput = set)); set();
  };

  // fractions on a number line; o.play adds "your fraction" with sliders; o.lo/o.hi zoom in
  LW.frline = function (root, o) {
    const lo = o.lo ?? 0, hi = o.hi ?? 1, fx = o.fr || [], nm = o.names || [], P = o.play;
    root.innerHTML = `${P ? `<div class="ln-two"><label>Your top <b class="ta"></b><input class="ln-slider a" type="range" min="1" max="12" step="1" value="${P[0]}" aria-label="Your top"></label>
      <label>Your bottom <b class="tb"></b><input class="ln-slider b" type="range" min="2" max="12" step="1" value="${P[1]}" aria-label="Your bottom"></label></div>` : ''}
      <svg class="ln-fr-line" role="img" aria-label="Fractions on a number line"></svg><div class="ln-fr-ord"></div><p class="ln-res"></p>`;
    const W = 340, X0 = 26, X1 = 314, X = (v) => X0 + ((Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo)) * (X1 - X0);
    const st = [0.25, 0.1, 0.05, 0.01].find((s) => (hi - lo) / s >= 2 - 1e-9) || 0.01;
    const cross = (p, q) => {
      const l = p.a * q.b, r = p.b * q.a;
      return `${F(p.a, p.b)} vs ${F(q.a, q.b)}: ${p.a} × ${q.b} = ${l} and ${p.b} × ${q.a} = ${r}. ` + (l === r
        ? 'The products are equal, so the two fractions are <b>equal</b>.'
        : `${l} ${l < r ? '<' : '>'} ${r}, so ${F(p.a, p.b)} is <b>${l < r ? 'smaller' : 'bigger'}</b>.`);
    };
    const set = () => {
      const items = fx.map((f, i) => ({ a: f[0], b: f[1], n: nm[i] || '', you: false }));
      if (P) {
        const tb = $('.b', root), ta = $('.a', root);
        ta.max = tb.value; if (+ta.value > +tb.value) ta.value = tb.value;
        $('.ta', root).textContent = ta.value; $('.tb', root).textContent = tb.value;
        items.push({ a: +ta.value, b: +tb.value, n: '', you: true });
      }
      items.forEach((it) => { it.v = it.a / it.b; it.x = X(it.v); });
      const so = [...items].sort((p, q) => p.v - q.v || (p.you ? 1 : -1));
      const last = [];
      so.forEach((it) => { let L = 0; while (last[L] != null && it.x - last[L] < 36) L++; last[L] = it.x; it.L = L; });
      const nL = Math.max(1, last.length), LH = nm.length ? 50 : 40, base = 12 + nL * LH + 6;
      let s = `<line x1="${X0 - 8}" x2="${X1 + 8}" y1="${base}" y2="${base}" class="ax"/>`;
      for (let t = Math.ceil(lo / st - 1e-9) * st; t <= hi + 1e-9; t += st) {
        const x = X(t);
        s += `<line x1="${x}" x2="${x}" y1="${base - 6}" y2="${base + 6}" class="tick"/><text x="${x}" y="${base + 24}" text-anchor="middle" class="tk">${+t.toFixed(3)}</text>`;
      }
      so.forEach((it) => {
        const yb = base - 14 - it.L * LH;
        s += `<g class="${it.you ? 'you' : ''}"><line x1="${it.x}" x2="${it.x}" y1="${base - 7}" y2="${yb + 4}" class="lead"/>
          ${it.n ? `<text x="${it.x}" y="${yb - 38}" text-anchor="middle" class="nm">${esc(it.n)}</text>` : ''}
          <text x="${it.x}" y="${yb - 20}" text-anchor="middle">${it.a}</text><line x1="${it.x - 11}" x2="${it.x + 11}" y1="${yb - 15}" y2="${yb - 15}" class="fb"/>
          <text x="${it.x}" y="${yb}" text-anchor="middle">${it.b}</text><circle cx="${it.x}" cy="${base}" r="6" class="pt"/></g>`;
      });
      const svg = $('svg', root); svg.setAttribute('viewBox', `0 0 ${W} ${base + 32}`); svg.innerHTML = s;
      $('.ln-fr-ord', root).innerHTML = so.map((it, i) => (i ? `<i>${Math.abs(it.v - so[i - 1].v) < 1e-12 ? '=' : '&lt;'}</i>` : '')
        + `<span class="${it.you ? 'you' : ''}">${it.n ? `<em>${esc(it.n)}</em>` : ''}${F(it.a, it.b)}<small>${d3(it.a, it.b)}</small></span>`).join('');
      let msg;
      if (P) {
        const you = items[items.length - 1], near = fx.length ? items.slice(0, -1).reduce((m, it) => (Math.abs(it.v - you.v) < Math.abs(m.v - you.v) ? it : m)) : null;
        msg = `Your fraction: ${F(you.a, you.b)} = ${you.a} ÷ ${you.b} ≈ ${d3(you.a, you.b)}.` + (near ? ` Cross-multiply with the nearest one. ${cross(you, near)}` : '');
      } else {
        let k = 1;
        for (let i = 2; i < so.length; i++) if (so[i].v - so[i - 1].v < so[k].v - so[k - 1].v) k = i;
        msg = (nm.length ? `Ascending order (smallest first): <b>${so.map((it) => esc(it.n)).join(', ')}</b>. ` : '')
          + (so.length > 2 ? `The closest pair decides most options. Cross-multiply to be sure. ` : 'Cross-multiply to be sure. ') + cross(so[k - 1], so[k]);
      }
      $('.ln-res', root).innerHTML = msg;
    };
    root.querySelectorAll('input').forEach((i) => (i.oninput = set)); set();
  };

  // BODMAS step machine: one operation per line, the letter in use lights up
  const RN = { B: 'Brackets', O: 'Of', D: 'Divide', M: 'Multiply', A: 'Add', S: 'Subtract' };
  const rd = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
  const toR = (t) => {
    if (t.includes('/')) { const [a, b] = t.split('/'); return rd(+a, +b); }
    const p = (t.split('.')[1] || '').length, d = 10 ** p;
    return rd(Math.round(+t * d), d);
  };
  const calc = ([a, b], op, [c, d]) => (op === '+' ? rd(a * d + c * b, b * d) : op === '−' ? rd(a * d - c * b, b * d)
    : op === '÷' ? rd(a * d, b * c) : rd(a * c, b * d));
  LW.bodmas = function (root, o) {
    const decs = /\d\.\d/.test(o.e);
    const fmt = ([n, d]) => {
      const sg = n < 0 ? '−' : '', a = Math.abs(n);
      if (d === 1) return sg + a;
      if (decs && ends(d)) return sg + String(+(a / d).toFixed(6));
      return sg + F(a, d);
    };
    const t0 = o.e.match(/\d+\/\d+|\d+(?:\.\d+)?|of|[−+×÷()]/g).map((t) => (/\d/.test(t) ? { v: toR(t) } : { op: t }));
    const rows = [];
    let t = t0.slice();
    for (let guard = 0; guard < 40; guard++) {
      const close = t.findIndex((x) => x.op === ')');
      let open = -1, s = 0, e = t.length;
      if (close >= 0) { for (let i = close; i >= 0; i--) if (t[i].op === '(') { open = i; break; } s = open + 1; e = close; }
      const seg = t.slice(s, e);
      if (seg.length === 1 && close >= 0) { t.splice(open, close - open + 1, seg[0]); continue; }
      if (seg.length === 1) break;
      let j = seg.findIndex((x) => x.op === 'of'), L = 'O';
      if (j < 0) { j = seg.findIndex((x) => x.op === '×' || x.op === '÷'); if (j >= 0) L = seg[j].op === '×' ? 'M' : 'D'; }
      if (j < 0) { j = seg.findIndex((x) => x.op === '+' || x.op === '−'); L = seg[j].op === '+' ? 'A' : 'S'; }
      const i = s + j, a = t[i - 1].v, b = t[i + 1].v, op = t[i].op, v = calc(a, op === 'of' ? '×' : op, b);
      const rest = seg.slice(j + 1).map((x) => x.op), before = seg.slice(0, j).map((x) => x.op);
      let why = '';
      if (L === 'O') why = '"Of" means ×. It comes before ÷ and ×.';
      else if (L === 'D' || L === 'M') {
        why = rest.some((x) => x === '×' || x === '÷') ? '÷ and × have the same rank. Take the one on the left first.'
          : [...rest, ...before].some((x) => x === '+' || x === '−') ? '÷ and × come before + and −.' : '';
        if (op === '÷' && b[1] !== 1) why += ` To divide by ${fmt(b)}, multiply by its flip, ${F(b[1], b[0])}.`;
      } else if (rest.some((x) => x === '+' || x === '−')) why = '+ and − have the same rank. Take the one on the left first.';
      rows.push({ t: t.slice(), hi: [i - 1, i + 1], L, br: close >= 0, a, b, op, v, why });
      t.splice(i - 1, 3, { v });
    }
    const N = rows.length, ans = t[0].v;
    const line = (r, k) => {
      const tk = r ? r.t : [{ v: ans }];
      let h = '';
      tk.forEach((x, i) => {
        if (r && i === r.hi[0]) h += '<span class="hi">';
        h += x.v ? fmt(x.v) : x.op === '(' ? '(' : x.op === ')' ? ')' : ` ${x.op} `;
        if (r && i === r.hi[1]) h += '</span>';
      });
      return h.replace(/\( /g, '(').replace(/ \)/g, ')');
    };
    root.innerHTML = `<div class="ln-fr-lets">${'BODMAS'.split('').map((c) => `<span data-l="${c}"><b>${c}</b><small>${RN[c]}</small></span>`).join('')}</div>
      <div class="ln-fr-steps"></div>
      <div class="ln-fr-ctl"><button type="button" class="btn small" data-a="back">Back</button><button type="button" class="btn small primary" data-a="next">Next step</button><button type="button" class="btn small ghost" data-a="all">Show all</button></div>
      <p class="ln-res"></p>`;
    let k = Math.min(o.k || 0, N);
    const set = () => {
      let h = '';
      for (let r = 0; r <= k; r++) {
        const R0 = rows[r], pre = r ? '= ' : '';
        h += r < N
          ? `<div class="r${r === k ? ' cur' : ''}"><div class="ex">${pre}${r === k ? line(R0) : line({ ...R0, hi: [-1, -1] })}</div>${r < k ? `<div class="nt"><b>${R0.L}</b>${fmt(R0.a)} ${R0.op} ${fmt(R0.b)} = ${fmt(R0.v)}</div>` : ''}</div>`
          : `<div class="r cur"><div class="ex">= <span class="ans">${fmt(ans)}</span></div><div class="nt">the value</div></div>`;
      }
      $('.ln-fr-steps', root).innerHTML = h;
      const cur = rows[k];
      root.querySelectorAll('.ln-fr-lets span').forEach((s) => s.classList.toggle('on', !!cur && (s.dataset.l === cur.L || (cur.br && s.dataset.l === 'B'))));
      $('.ln-res', root).innerHTML = cur
        ? `Step ${k + 1} of ${N}: <b>${RN[cur.L]}</b>${cur.br ? ', inside the bracket' : ''}. ${cur.why ? cur.why + ' ' : ''}${fmt(cur.a)} ${cur.op} ${fmt(cur.b)} = <b>${fmt(cur.v)}</b>.`
        : `Done in ${N} steps, one operation per line. The value is <b>${fmt(ans)}</b>.`;
      root.querySelector('[data-a="back"]').disabled = k === 0;
      root.querySelector('[data-a="next"]').disabled = k === N;
      root.querySelector('[data-a="all"]').disabled = k === N;
    };
    root.querySelectorAll('.ln-fr-ctl button').forEach((b) => (b.onclick = () => {
      k = b.dataset.a === 'back' ? Math.max(0, k - 1) : b.dataset.a === 'next' ? Math.min(N, k + 1) : N; set();
    }));
    set();
  };

  learnAdd({
    id: 'fractions', title: 'Fractions and simplification', minutes: 40, css: true,
    blurb: 'Fractions, decimals and per cents as one number; simplest form; comparing and ordering; the four operations; BODMAS.',
    ideas: [
      {
        id: 'share', title: 'A fraction is a share', line: 'A fraction is <em>a share of equal parts</em>.',
        say: '3/4 means: cut a whole into 4 equal parts and take 3. It is also 3 ÷ 4 = 0.75, and 75%. These are three names for one amount.',
        preview: { type: 'frbar', a: 3, b: 4 },
        screens: [
          { kind: 'explore', h: 'The bottom cuts. The top takes.', say: 'The bottom says how many equal parts the whole has. The top says how many parts you take. Move the sliders. The decimal and the per cent change with the bar.',
            w: { type: 'frbar', a: 3, b: 4 } },
          { kind: 'check', h: 'What is 5/8 as a decimal and as a per cent?', opts: ['0.58 and 58%', '0.625 and 62.5%', '0.6 and 60%', '0.85 and 85%'], ans: 1, trap: 0,
            trapWhy: '0.58 only writes the 5 and the 8 next to each other. A fraction is a division: 5 ÷ 8.',
            work: [
              [R`\dfrac{5}{8} = 5 \div 8`, 'The line in a fraction means "divide". The top is divided by the bottom.'],
              [R`= \dfrac{5 \times 125}{8 \times 125}`, 'Make the bottom 1000, because 8 × 125 = 1000. Multiply the top by the same number.'],
              [R`= \dfrac{625}{1000}`, '5 × 125 = 625.'],
              [R`= 0.625`, '625 thousandths. 1000 has three zeros, so put three digits after the point.'],
              [R`0.625 \times 100\% = \boxed{62.5\%}`, 'Decimal to per cent: multiply by 100.'],
              R`Quick way: $\tfrac{1}{8} = 0.125$. So $\tfrac{5}{8} = 5 \times 0.125 = 0.625$.`,
            ], w: { type: 'frbar', a: 5, b: 8, fixed: true } },
          { kind: 'explore', h: 'A per cent is a fraction out of 100.', say: '45% is 45 squares out of 100. So 45% = 45/100 = 0.45. Move the slider, or tap a fraction to see how many squares it fills.',
            w: { type: 'grid', v: 45 } },
          { kind: 'check', h: 'Write 0.45 as a fraction in its simplest form.', opts: ['45/10', '4/5', '9/20', '9/25'], ans: 2, trap: 0,
            trapWhy: '0.45 has two digits after the point. So it is 45 hundredths, not 45 tenths. 45/10 is 4.5.',
            work: [
              [R`0.45 = \dfrac{45}{100}`, 'Two digits after the point, so the bottom is 100 (two zeros).'],
              [R`= \dfrac{45 \div 5}{100 \div 5}`, '45 and 100 can both be divided by 5.'],
              [R`= \boxed{\dfrac{9}{20}}`, '45 ÷ 5 = 9 and 100 ÷ 5 = 20. No number above 1 divides both 9 and 20.'],
              [R`\text{Check: } 9 \div 20 = 0.45 \;\checkmark`, 'Go back the other way.'],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`A fraction is top ÷ bottom: $\dfrac{3}{4} = 3 \div 4 = 0.75$.`,
            R`Fraction or decimal to per cent: multiply by 100. $0.75 \times 100 = 75\%$.`,
            R`Per cent to fraction: write it over 100, then simplify. $45\% = \dfrac{45}{100} = \dfrac{9}{20}$.`,
            R`Decimal to fraction: one digit after the point → over 10; two → over 100; three → over 1000.`,
            R`Learn: $\tfrac12 = 0.5$, $\tfrac14 = 0.25$, $\tfrac15 = 0.2$, $\tfrac18 = 0.125$, $\tfrac13 = 0.333\ldots$` ] },
        ],
      },
      {
        id: 'simplest', title: 'Equal fractions, simplest form', line: 'Multiply or divide the top and the bottom by <em>the same number</em>: the value stays.',
        say: '2/3, 4/6 and 6/9 are the same amount, cut into smaller pieces. The simplest form uses the smallest numbers. To get it, divide the top and the bottom by their HCF.',
        preview: { type: 'frbar', mode: 'equiv', a: 2, b: 3, k: 2 },
        screens: [
          { kind: 'explore', h: 'Cut every part into smaller pieces.', say: 'Move the slider. Each part is cut into the same number of pieces. The top and the bottom are both multiplied by that number. The shaded length does not change.',
            w: { type: 'frbar', mode: 'equiv', a: 2, b: 3, k: 1 } },
          { kind: 'check', h: 'Write 84/126 in its simplest form.', opts: ['42/63', '3/4', '7/9', '2/3'], ans: 3, trap: 0,
            trapWhy: '42/63 is equal to 84/126, but it is not the simplest form. 42 and 63 can still both be divided by 21.',
            work: [
              [R`84 = 2 \times 42`, 'Break 84 into prime factors. Divide by the smallest prime again and again.'],
              [R`= 2 \times 2 \times 21`, '42 = 2 × 21.'],
              [R`= 2 \times 2 \times 3 \times 7`, '21 = 3 × 7. Both are prime.'],
              [R`126 = 2 \times 63`, 'Now 126. Divide by the smallest prime again and again.'],
              [R`= 2 \times 3 \times 21`, '63 = 3 × 21.'],
              [R`= 2 \times 3 \times 3 \times 7`, '21 = 3 × 7.'],
              [R`\text{HCF} = 2 \times 3 \times 7 = 42`, 'The HCF (highest common factor) takes the factors that both numbers share.'],
              [R`\dfrac{84 \div 42}{126 \div 42} = \boxed{\dfrac{2}{3}}`, 'Divide the top and the bottom by the HCF. 84 ÷ 42 = 2 and 126 ÷ 42 = 3.'],
              R`No time for factors? Divide in small steps. By 2: $\tfrac{42}{63}$. By 3: $\tfrac{14}{21}$. By 7: $\tfrac{2}{3}$. Stop only when no number above 1 divides both.`,
            ], w: { type: 'frbar', a: 2, b: 3, fixed: true } },
          { kind: 'explore', h: 'Go the other way: simplify.', say: 'Set the bottom to 8 and the top to 6. The line below gives the HCF and the simplest form. Then try 9 out of 12.',
            w: { type: 'frbar', a: 6, b: 8 } },
          { kind: 'check', h: 'Which of these is NOT equal to 3/5?', opts: ['5/7', '15/25', '24/40', '0.6'], ans: 0, trap: 2,
            trapWhy: '24/40 looks different, but divide its top and bottom by 8: you get 3/5. So it is equal.',
            work: [
              [R`\dfrac{15}{25} = \dfrac{15 \div 5}{25 \div 5} = \dfrac{3}{5}`, 'Divide the top and the bottom by 5. Equal.'],
              [R`\dfrac{24}{40} = \dfrac{24 \div 8}{40 \div 8} = \dfrac{3}{5}`, 'Divide the top and the bottom by 8. Equal.'],
              [R`0.6 = \dfrac{6}{10} = \dfrac{3}{5}`, 'One digit after the point: over 10. Then divide by 2. Equal.'],
              [R`\dfrac{5}{7} = \dfrac{3 + 2}{5 + 2}`, 'This one adds 2 to the top and the bottom.'],
              [R`\dfrac{5}{7} \approx 0.714 \ne 0.6`, 'Adding the same number changes the value.'],
              [R`\text{Not equal: } \boxed{\dfrac{5}{7}}`, ''],
              R`Multiply or divide the top and the bottom by the same number: the value stays. Add or take away the same number: the value changes.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`$\dfrac{a}{b} = \dfrac{a \times k}{b \times k}$: same value, smaller pieces.`,
            R`Simplest form: divide the top and the bottom by their HCF. $\dfrac{84}{126} = \dfrac{2}{3}$.`,
            'Adding the same number to the top and the bottom changes the value.'] },
        ],
      },
      {
        id: 'compare', title: 'Compare and order', line: 'To compare fractions, <em>cross-multiply</em> or change them to decimals.',
        say: 'With the same bottom, the bigger top wins. With the same top, the smaller bottom wins. Otherwise, cross-multiply, or change each fraction to a decimal with 3 places.',
        preview: { type: 'frline', fr: [[1, 2], [2, 3], [3, 4]], play: [3, 5] },
        screens: [
          { kind: 'explore', h: 'Put fractions on one line.', say: 'The line goes from 0 to 1. A point further to the right is bigger. Move the sliders to place your own fraction. The line below checks it by cross-multiplying.',
            w: { type: 'frline', fr: [[1, 2], [2, 3], [3, 4]], play: [3, 5] } },
          { kind: 'check', h: 'Which is bigger: 7/18 or 3/8?', opts: ['3/8', '7/18', 'They are equal', 'You cannot tell without a calculator'], ans: 1, trap: 0,
            trapWhy: '3/8 has bigger pieces (eighths are bigger than eighteenths). But 7/18 takes many more pieces. Cross-multiply to be sure.',
            work: [
              'The tops and the bottoms are both different. So cross-multiply.',
              [R`7 \times 8 = 56`, 'Top of the first × bottom of the second.'],
              [R`18 \times 3 = 54`, 'Bottom of the first × top of the second.'],
              [R`56 > 54`, '56 is bigger than 54. 56 came from the top of 7/18, so 7/18 is bigger.'],
              [R`\text{So } \boxed{\dfrac{7}{18}} > \dfrac{3}{8}`, ''],
              [R`\text{Check: } 0.389 > 0.375 \;\checkmark`, '7 ÷ 18 = 0.388… and 3 ÷ 8 = 0.375.'],
              R`Why it works: make the bottoms the same, $18 \times 8 = 144$. Then $\tfrac{7}{18} = \tfrac{56}{144}$ and $\tfrac{3}{8} = \tfrac{54}{144}$. Only the tops differ.`,
            ], w: { type: 'frline', fr: [[7, 18], [3, 8]], lo: 0.3, hi: 0.45 } },
          { kind: 'explore', h: 'Close fractions: zoom in.', say: 'These four fractions are all near 0.7. The line now runs from 0.65 to 0.75 only. Each fraction is also shown as a decimal with 3 places. Read them from left to right.',
            w: { type: 'frline', fr: [[5, 7], [7, 10], [8, 11], [2, 3]], names: ['A', 'B', 'C', 'D'], lo: 0.65, hi: 0.75 } },
          { kind: 'check', h: 'Which is the largest: 10/13, 11/15, 4/5 or 7/9?', opts: ['10/13', '11/15', '4/5', '7/9'], ans: 2, trap: 1,
            trapWhy: '11/15 has the biggest numbers. But big numbers do not make a big fraction. 11 ÷ 15 is only about 0.733.',
            work: [
              'Change each fraction to a decimal with 3 places.',
              [R`\dfrac{10}{13} \approx 0.769`, '10 ÷ 13 = 0.7692…'],
              [R`\dfrac{11}{15} \approx 0.733`, '11 ÷ 15 = 0.7333…'],
              [R`\dfrac{4}{5} = 0.8`, '4 ÷ 5 = 0.8 exactly.'],
              [R`\dfrac{7}{9} \approx 0.778`, '7 ÷ 9 = 0.7777…'],
              [R`\text{Largest} = 0.8 = \boxed{\dfrac{4}{5}}`, ''],
              R`Gap rule for fractions just below 1: look at the part that is missing. $\tfrac45$ misses $\tfrac15 = 0.2$. The others miss $\tfrac{3}{13}$, $\tfrac{4}{15}$ and $\tfrac29$ (about 0.231, 0.267 and 0.222), which are all more than 0.2. The smallest gap gives the largest fraction.`,
            ], w: { type: 'frline', fr: [[10, 13], [11, 15], [4, 5], [7, 9]], lo: 0.7, hi: 0.85 } },
          { kind: 'recap', h: 'In one line', lines: [
            'Same bottom: the bigger top is bigger. Same top: the smaller bottom is bigger.',
            R`Cross-multiply: for $\dfrac{a}{b}$ and $\dfrac{c}{d}$, compare $a \times d$ with $b \times c$.`,
            'Many fractions: change each to a decimal with 3 places. Then cross-check the closest pair.',
            '<b>Ascending</b> means smallest first. <b>Descending</b> means largest first.'] },
        ],
      },
      {
        id: 'operations', title: 'Add, take away, multiply, divide', line: 'Add only <em>parts of the same size</em>. "Of" means multiply.',
        say: 'To add or take away, make the bottoms the same first. To multiply, multiply the tops and the bottoms. To divide by a fraction, multiply by its flip.',
        preview: { type: 'frbar', mode: 'add', p: [1, 3], q: [1, 4], same: true },
        screens: [
          { kind: 'explore', h: 'Add only parts of the same size.', say: 'Thirds and quarters are different sizes. Tap "Same-size parts". Both bars are cut into twelfths. Now you can count: 4 twelfths + 3 twelfths = 7 twelfths.',
            w: { type: 'frbar', mode: 'add', p: [1, 3], q: [1, 4] } },
          { kind: 'check', h: 'What is 2⅓ + 1¾?', opts: [mx(3, 4, 7), mx(3, 1, 12), mx(4, 1, 7), mx(4, 1, 12)], ans: 3, trap: 0,
            trapWhy: 'This adds the tops (1 + 3) and the bottoms (3 + 4). That is never right. ⅓ + ¾ is more than 1, but 4/7 is less than 1.',
            work: [
              'Add the whole numbers and the fraction parts separately.',
              [R`2 + 1 = 3`, 'The whole numbers.'],
              [R`\dfrac{1}{3} + \dfrac{3}{4} = \dfrac{4}{12} + \dfrac{9}{12}`, 'Make the bottoms the same. 12 is the LCM: the smallest number that 3 and 4 both go into. 1/3 = 4/12 (× 4). 3/4 = 9/12 (× 3).'],
              [R`= \dfrac{13}{12}`, 'Same bottom, so add the tops: 4 + 9 = 13.'],
              [R`= 1\tfrac{1}{12}`, '13 twelfths = 12 twelfths (1 whole) + 1 twelfth.'],
              [R`3 + 1\tfrac{1}{12} = \boxed{4\tfrac{1}{12}}`, 'Add the whole parts.'],
            ] },
          { kind: 'explore', h: '"Of" means multiply.', say: '3/8 of ₹240: cut ₹240 into 8 equal parts. Each part is ₹30. Take 3 parts: ₹90. So divide by the bottom, then multiply by the top. Move the sliders to try other fractions of ₹240.',
            w: { type: 'frbar', a: 3, b: 8, of: 240, pre: '₹' } },
          { kind: 'check', h: 'A ribbon is 9 m long. How many pieces of ¾ m each can you cut from it?', opts: ['12', '6¾', '9', '13½'], ans: 0, trap: 1,
            trapWhy: '6¾ is 9 × ¾. It multiplies by the fraction. But "how many pieces" asks you to divide. Each piece is shorter than 1 m, so you get more than 9 pieces.',
            work: [
              [R`9 \div \dfrac{3}{4}`, '"How many pieces of 3/4 m in 9 m?" is a division.'],
              [R`= 9 \times \dfrac{4}{3}`, 'To divide by a fraction, multiply by its flip. The flip of 3/4 is 4/3.'],
              [R`= \dfrac{36}{3}`, '9 × 4 = 36.'],
              [R`= \boxed{12}`, '36 ÷ 3 = 12.'],
              [R`\text{Check: } 12 \times \dfrac{3}{4} = 9 \;\checkmark`, '12 pieces of 3/4 m make 9 m.'],
              R`Why the flip works: 1 m holds $\tfrac43$ pieces of $\tfrac34$ m. So 9 m hold $9 \times \tfrac43$ pieces.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Add or take away: same bottom (the LCM) first, then work on the tops. $\tfrac13 + \tfrac14 = \tfrac{4}{12} + \tfrac{3}{12} = \tfrac{7}{12}$.`,
            R`Multiply: top × top, bottom × bottom. "Of" means multiply: $\tfrac38$ of $240 = 240 \div 8 \times 3 = 90$.`,
            R`Divide: multiply by the flip. $9 \div \tfrac34 = 9 \times \tfrac43 = 12$.`,
            R`Mixed number to fraction: $2\tfrac13 = \dfrac{2 \times 3 + 1}{3} = \dfrac{7}{3}$.`] },
        ],
      },
      {
        id: 'bodmas', title: 'BODMAS and quick simplification', line: 'Simplify in a fixed order: <em>BODMAS</em>, one step at a time.',
        say: 'Brackets first, then "of", then ÷ and ×, then + and −. Signs of the same rank go from left to right. For "nearly" questions, round the numbers first.',
        preview: { type: 'bodmas', e: '18 − 12 ÷ 4 × 2 + (5 − 3)' },
        screens: [
          { kind: 'explore', h: 'One operation per line, in a fixed order.', say: 'Tap "Next step". The machine does one operation per line. The yellow part is the next operation. The BODMAS letter it uses lights up.',
            w: { type: 'bodmas', e: '18 − 12 ÷ 4 × 2 + (5 − 3)' } },
          { kind: 'check', h: 'What is 9.6 ÷ 1.2 × 4?', opts: ['2', '32', '24', '8'], ans: 1, trap: 0,
            trapWhy: '2 does the × first: 9.6 ÷ (1.2 × 4) = 9.6 ÷ 4.8. BODMAS lists D before M, but they have the same rank. Do the one on the left first.',
            work: [
              '÷ and × have the same rank. Work from left to right.',
              [R`9.6 \div 1.2 = \dfrac{9.6}{1.2}`, 'Write the division as a fraction.'],
              [R`= \dfrac{9.6 \times 10}{1.2 \times 10} = \dfrac{96}{12}`, 'Multiply the top and the bottom by 10. Now there is no decimal.'],
              [R`= 8`, '12 × 8 = 96.'],
              [R`8 \times 4 = \boxed{32}`, 'Now the ×.'],
            ] },
          { kind: 'explore', h: '"Of" comes before ÷ and ×.', say: 'Step through this one. The bracket goes first. Then "of". Then the division by 3/4, which is × 4/3. The − comes last.',
            w: { type: 'bodmas', e: '40 − 2/3 of (10 + 8) ÷ 3/4' } },
          { kind: 'check', h: 'The value of 47.9 ÷ 8.03 × 3.98 is nearly:', opts: ['1.5', '12', '24', '48'], ans: 2, trap: 0,
            trapWhy: '1.5 does the × first: 48 ÷ 32. But ÷ and × have the same rank, so go from left to right.',
            work: [
              [R`47.9 \approx 48`, 'Round each number to a friendly whole number near it.'],
              [R`8.03 \approx 8,\;\; 3.98 \approx 4`, ''],
              [R`48 \div 8 \times 4`, 'The rounded question.'],
              [R`= 6 \times 4`, 'Left to right: the ÷ first. 48 ÷ 8 = 6.'],
              [R`= \boxed{24}`, ''],
              'The exact value is about 23.74. "Nearly" means: choose the option closest to your rounded answer.',
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'BODMAS: <b>B</b>rackets, <b>O</b>f, then ÷ and × (left to right), then + and − (left to right).',
            'D and M have the same rank. So do A and S. Do the one on the left first.',
            R`Decimal division: move the point by the same number of places in both. $9.6 \div 1.2 = 96 \div 12$.`,
            '"Nearly": round each number to a friendly one first.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'ascending', title: 'Arrange fractions in ascending order',
        q: 'Arrange in ascending order (smallest first): A = 5/11, B = 3/7, C = 7/15, D = 4/9, E = 6/13.',
        opts: ['B, D, A, C, E', 'B, A, D, E, C', 'C, E, A, D, B', 'B, D, A, E, C'], ans: 3, trap: 0,
        trapWhy: 'This swaps the two closest fractions, E and C. They differ only in the third decimal place. Cross-multiply to be sure.',
        steps: [
          { h: 'Change each fraction to a decimal', work: [
            [R`\text{A} = \dfrac{5}{11} \approx 0.455`, '5 ÷ 11 = 0.4545… Three places are enough.'],
            [R`\text{B} = \dfrac{3}{7} \approx 0.429`, '3 ÷ 7 = 0.4285…'],
            [R`\text{C} = \dfrac{7}{15} \approx 0.467`, '7 ÷ 15 = 0.4666…'],
            [R`\text{D} = \dfrac{4}{9} \approx 0.444`, '4 ÷ 9 = 0.4444…'],
            [R`\text{E} = \dfrac{6}{13} \approx 0.462`, '6 ÷ 13 = 0.4615…'],
          ] },
          { h: 'Sort them, smallest first', work: [
            [R`0.429 < 0.444 < 0.455`, 'B, D, A.'],
            [R`< 0.462 < 0.467`, 'E, C.'],
            [R`\text{B, D, A, E, C}`, 'Write the letters in the same order.'],
          ], w: { type: 'frline', fr: [[5, 11], [3, 7], [7, 15], [4, 9], [6, 13]], names: ['A', 'B', 'C', 'D', 'E'], lo: 0.42, hi: 0.47 } },
          { h: 'Cross-check the closest pair', work: [
            [R`\text{E} = \dfrac{6}{13},\;\; \text{C} = \dfrac{7}{15}`, 'E and C are the closest pair: 0.462 and 0.467.'],
            [R`6 \times 15 = 90`, 'Top of E × bottom of C.'],
            [R`13 \times 7 = 91`, 'Bottom of E × top of C.'],
            [R`90 < 91 \;\Rightarrow\; \text{E} < \text{C} \;\checkmark`, 'So E comes before C.'],
            [R`\boxed{\text{B, D, A, E, C}}`, 'This is the ascending order.'],
          ] },
        ],
        idea: 'Change every fraction to a decimal with 3 places. Sort them. Then cross-check the closest pair.', shortcut: R`\dfrac{a}{b} < \dfrac{c}{d} \iff ad < bc`,
        trapNote: 'The wrong options usually swap one close pair. Also read the word: ascending means smallest first.',
      },
      {
        id: 'of-the-rest', title: 'A fraction of the rest',
        q: 'Meena spends 1/4 of her salary on rent. She spends 2/3 of the rest on food and bills. She saves the remaining ₹6,000. What is her salary?',
        opts: ['₹72,000', '₹24,000', '₹18,000', '₹36,000'], ans: 1, trap: 0,
        trapWhy: '₹72,000 takes 2/3 of the whole salary. But the 2/3 is of the rest, after the rent.',
        steps: [
          { h: 'Find what is left after each step', work: [
            [R`\text{Salary} = 1 \text{ whole}`, 'Work with fractions of the whole salary.'],
            [R`\text{After rent: } 1 - \dfrac{1}{4} = \dfrac{3}{4}`, 'Rent takes one quarter.'],
            [R`\text{Food} = \dfrac{2}{3} \text{ of } \dfrac{3}{4}`, 'The base is the rest (3/4), not the whole salary.'],
            [R`= \dfrac{2 \times 3}{3 \times 4} = \dfrac{6}{12} = \dfrac{1}{2}`, '"Of" means multiply. Then divide the top and the bottom by 6.'],
            [R`\text{Saved} = \text{rest} - \text{food}`, 'What is left after the food.'],
            [R`= \dfrac{3}{4} - \dfrac{1}{2}`, ''],
            [R`= \dfrac{3}{4} - \dfrac{2}{4} = \dfrac{1}{4}`, 'Make the bottoms the same: 1/2 = 2/4.'],
          ], w: { type: 'chain', steps: [['?', 'salary'], ['× 3/4', 'after rent'], ['?', 'the rest'], ['× 1/3', 'after food'], ['₹6,000', 'saved']], note: 'Rent leaves 3/4. Food takes 2/3 <b>of the rest</b>, so 1/3 of the rest stays.' } },
          { h: 'Use the saving', work: [
            [R`\dfrac{1}{4} \text{ of salary} = 6000`, 'The saving is ₹6,000.'],
            [R`\text{Salary} = 6000 \times 4 = \boxed{24{,}000}`, 'One quarter is ₹6,000, so 4 quarters make the whole.'],
            [R`\text{Rent} = 6000,\; \text{rest} = 18{,}000`, 'Check. Rent = ¼ of 24,000 = 6,000. Rest = 24,000 − 6,000 = 18,000.'],
            [R`\text{Food} = \dfrac{2}{3} \times 18{,}000 = 12{,}000`, '18,000 ÷ 3 = 6,000. Then 6,000 × 2.'],
            [R`18{,}000 - 12{,}000 = 6000 \;\checkmark`, 'This is the saving.'],
          ] },
        ],
        idea: 'Each fraction is "of" what is left at that point. Multiply the parts that stay.', shortcut: R`\text{Left} = \left(1 - \tfrac14\right)\left(1 - \tfrac23\right) = \tfrac14`,
        trapNote: 'Ask "2/3 of what?" Here it is 2/3 of the rest, not of the salary.',
      },
      {
        id: 'simplify', title: 'Simplify with BODMAS',
        q: 'Simplify: 30 − ¾ of 32 ÷ 4 + 12 ÷ (7 − 3)',
        opts: ['21', '33', '27', '3'], ans: 2, trap: 0,
        trapWhy: '21 does the + before the −: 30 − (6 + 3). But + and − have the same rank. Go from left to right: 30 − 6 = 24, then 24 + 3.',
        steps: [
          { h: 'Brackets, then "of"', work: [
            [R`7 - 3 = 4`, 'B: work inside the bracket first.'],
            [R`\tfrac{3}{4} \text{ of } 32 = \tfrac{3}{4} \times 32`, 'O: "of" means multiply.'],
            [R`= 8 \times 3 = 24`, '32 ÷ 4 = 8. Then 8 × 3 = 24.'],
            [R`30 - 24 \div 4 + 12 \div 4`, 'The line so far.'],
          ], w: { type: 'bodmas', e: '30 − 3/4 of 32 ÷ 4 + 12 ÷ (7 − 3)' } },
          { h: 'Divide, then add and take away', work: [
            [R`24 \div 4 = 6,\;\; 12 \div 4 = 3`, 'D: both divisions, from left to right.'],
            [R`30 - 6 + 3`, 'Only − and + are left.'],
            [R`= 24 + 3`, 'Left to right: 30 − 6 first.'],
            [R`= \boxed{27}`, ''],
          ] },
        ],
        idea: 'Do one operation per line, in BODMAS order. Signs of the same rank go from left to right.', shortcut: R`\text{B} \to \text{O} \to \text{D, M} \to \text{A, S}`,
        trapNote: '+ and − have the same rank. So 30 − 6 + 3 is 27, not 21.',
      },
      {
        id: 'recurring', title: 'Recurring decimal to a fraction',
        q: 'Write 0.363636… (the block 36 repeats for ever) as a fraction in its simplest form.',
        opts: ['4/11', '9/25', '2/5', '3/8'], ans: 0, trap: 1,
        trapWhy: '9/25 is 36/100 = 0.36. That decimal stops. 0.3636… goes on for ever, so it is a little bigger than 0.36.',
        steps: [
          { h: 'Shift the repeating block', work: [
            [R`x = 0.3636\ldots`, 'Call the number x.'],
            [R`100x = 36.3636\ldots`, 'The block has 2 digits. So multiply by 100: the point moves 2 places.'],
            [R`100x - x = 36`, 'Take x away. The endless tails are the same, so they cancel.'],
            [R`99x = 36`, '100x − x = 99x.'],
          ] },
          { h: 'Solve and simplify', work: [
            [R`x = \dfrac{36}{99}`, 'Divide both sides by 99.'],
            [R`= \dfrac{36 \div 9}{99 \div 9} = \boxed{\dfrac{4}{11}}`, 'Divide the top and the bottom by 9, their HCF.'],
            [R`\text{Check: } 4 \div 11 = 0.3636\ldots \;\checkmark`, ''],
            R`Shortcut: write the block over as many 9s as it has digits. The bar marks the block that repeats: $0.\overline{45} = 0.4545\ldots$, so $0.\overline{45} = \tfrac{45}{99} = \tfrac{5}{11}$. $0.\overline{3} = \tfrac39 = \tfrac13$.`,
          ], w: { type: 'frbar', a: 4, b: 11, fixed: true } },
        ],
        idea: 'A block of n repeating digits goes over n nines.', shortcut: R`\text{2-digit block over 99: } 0.\overline{36} = \dfrac{36}{99}`,
        trapNote: R`$0.3636\ldots$ is not $\tfrac{36}{100}$. Only a decimal that stops goes over 10, 100 or 1000.`,
      },
      {
        id: 'increased-by', title: 'Increased by a fraction of itself',
        q: 'A number is increased by 3/5 of itself. The result is 64. What is the number?',
        opts: ['25.6', '38.4', '102.4', '40'], ans: 3, trap: 0,
        trapWhy: '25.6 takes 3/5 of 64 away from 64. But the 3/5 was of the number, not of the result. The base is the number.',
        steps: [
          { h: 'Write the increase as a multiplier', work: [
            [R`\text{Number} = x`, ''],
            [R`x + \dfrac{3}{5}x = \dfrac{5}{5}x + \dfrac{3}{5}x`, 'x is 5 fifths of itself.'],
            [R`= \dfrac{8}{5}x`, '5 fifths + 3 fifths = 8 fifths.'],
            [R`\dfrac{8}{5}x = 64`, 'The result is 64.'],
          ], w: { type: 'chain', steps: [['?', 'the number'], ['× 8/5', '+ its 3/5'], ['64', 'result']], note: 'Going forward: × 8/5. Going back: × 5/8, the flip.' } },
          { h: 'Undo it', work: [
            [R`x = 64 \times \dfrac{5}{8}`, 'To undo "× 8/5", multiply by the flip, 5/8.'],
            [R`= 8 \times 5 = \boxed{40}`, '64 ÷ 8 = 8. Then 8 × 5 = 40.'],
            [R`\tfrac{3}{5} \text{ of } 40 = 24`, 'Check: find the increase. 40 ÷ 5 × 3 = 24.'],
            [R`40 + 24 = 64 \;\checkmark`, ''],
          ] },
        ],
        idea: '"Increased by its 3/5" means multiply by 1 + 3/5 = 8/5. To go back, multiply by the flip.', shortcut: R`\text{Increase of } \tfrac{a}{b}:\; x = \text{result} \times \dfrac{b}{a + b}`,
        trapNote: 'Never take the fraction of the result to go back. The fraction was of the number.',
      },
    ],
    practice: [
      { q: 'Which is the largest: 0.7, 5/7, 7/10 or 72%?', opts: ['0.7', '5/7', '7/10', '72%'], ans: 3, trap: 1,
        trapWhy: '5/7 is about 0.714. It is bigger than 0.7, but 72% = 0.72 is bigger still. Change all four to decimals first.',
        work: [
          'Change all four to decimals. Then they use the same unit.',
          [R`0.7 = 0.700`, 'Add zeros so that every number has 3 places.'],
          [R`\dfrac{5}{7} \approx 0.714`, '5 ÷ 7 = 0.7142…'],
          [R`\dfrac{7}{10} = 0.700`, '7 tenths.'],
          [R`72\% = \dfrac{72}{100} = 0.720`, 'Per cent to decimal: divide by 100.'],
          [R`0.720 > 0.714 > 0.700`, '0.7 and 7/10 are equal.'],
          [R`\text{Largest} = \boxed{72\%}`, ''],
        ], w: { type: 'frline', fr: [[7, 10], [5, 7], [72, 100]], lo: 0.65, hi: 0.75 } },
      { q: '62.5% is equal to which fraction?', opts: ['625/100', '5/8', '5/6', '3/5'], ans: 1, trap: 0,
        trapWhy: '625/100 drops the decimal point. 62.5% is 62.5/100. And 625/100 is 6.25, which is 625%.',
        work: [
          [R`62.5\% = \dfrac{62.5}{100}`, 'Per cent means "out of 100".'],
          [R`= \dfrac{625}{1000}`, 'Multiply the top and the bottom by 10. Now there is no decimal.'],
          [R`= \dfrac{625 \div 125}{1000 \div 125}`, '625 = 5 × 5 × 5 × 5 and 1000 = 2 × 2 × 2 × 5 × 5 × 5. They share 5 × 5 × 5 = 125, the HCF.'],
          [R`= \boxed{\dfrac{5}{8}}`, '625 ÷ 125 = 5 and 1000 ÷ 125 = 8.'],
          [R`\text{Check: } 5 \div 8 = 0.625 \;\checkmark`, '0.625 × 100 = 62.5%.'],
        ], w: { type: 'frbar', a: 5, b: 8, fixed: true } },
      { q: 'Simplify: 5¼ − 2⅔ + 1⅚', opts: ['¾', mx(4, 1, 12), mx(4, 5, 12), mx(3, 5, 12)], ans: 2, trap: 0,
        trapWhy: '¾ does the + first: 5¼ − (2⅔ + 1⅚). There is no bracket, so go from left to right.',
        work: [
          [R`5\tfrac14 = \dfrac{21}{4}`, '5 × 4 + 1 = 21. A mixed number becomes one fraction.'],
          [R`2\tfrac23 = \dfrac{8}{3},\;\; 1\tfrac56 = \dfrac{11}{6}`, '2 × 3 + 2 = 8 and 1 × 6 + 5 = 11.'],
          [R`\text{LCM of } 4, 3, 6 = 12`, 'The smallest number that 4, 3 and 6 all go into.'],
          [R`\dfrac{21}{4} = \dfrac{21 \times 3}{4 \times 3} = \dfrac{63}{12}`, '12 ÷ 4 = 3, so multiply the top and the bottom by 3.'],
          [R`\dfrac{8}{3} = \dfrac{8 \times 4}{3 \times 4} = \dfrac{32}{12}`, '12 ÷ 3 = 4, so multiply by 4.'],
          [R`\dfrac{11}{6} = \dfrac{11 \times 2}{6 \times 2} = \dfrac{22}{12}`, '12 ÷ 6 = 2, so multiply by 2.'],
          [R`\dfrac{63}{12} - \dfrac{32}{12} + \dfrac{22}{12}`, 'The question with the same bottom.'],
          [R`= \dfrac{63 - 32 + 22}{12}`, 'Same bottom: work on the tops, left to right.'],
          [R`= \dfrac{53}{12}`, '63 − 32 = 31. Then 31 + 22 = 53.'],
          [R`= \boxed{4\tfrac{5}{12}}`, '53 = 4 × 12 + 5.'],
        ] },
      { q: 'Arrange in descending order (largest first): A = 5/6, B = 7/9, C = 9/11, D = 4/5.', opts: ['A, C, D, B', 'B, D, C, A', 'A, D, C, B', 'C, A, D, B'], ans: 0, trap: 1,
        trapWhy: 'This is the ascending order, smallest first. Descending means largest first.',
        work: [
          [R`\text{A} = \dfrac{5}{6} \approx 0.833`, '5 ÷ 6 = 0.8333…'],
          [R`\text{B} = \dfrac{7}{9} \approx 0.778`, '7 ÷ 9 = 0.7777…'],
          [R`\text{C} = \dfrac{9}{11} \approx 0.818`, '9 ÷ 11 = 0.8181…'],
          [R`\text{D} = \dfrac{4}{5} = 0.8`, ''],
          [R`0.833 > 0.818 > 0.8 > 0.778`, 'Largest first.'],
          [R`\boxed{\text{A, C, D, B}}`, ''],
          R`Gap rule: the parts missing from 1 are $\tfrac16$, $\tfrac29$, $\tfrac{2}{11}$ and $\tfrac15$. The smallest gap ($\tfrac16$) gives the largest fraction.`,
        ], w: { type: 'frline', fr: [[5, 6], [7, 9], [9, 11], [4, 5]], names: ['A', 'B', 'C', 'D'], lo: 0.75, hi: 0.85 } },
      { q: '3/5 of 2/3 of 3/4 of a number is 54. What is the number?', opts: ['16.2', '120', '180', '270'], ans: 2, trap: 0,
        trapWhy: '16.2 multiplies 54 by the fractions. But 54 is the result. To go back, divide by the fractions.',
        work: [
          [R`\dfrac{3}{5} \times \dfrac{2}{3} \times \dfrac{3}{4}`, '"Of" means multiply.'],
          [R`= \dfrac{3 \times 2 \times 3}{5 \times 3 \times 4}`, 'Top × top, bottom × bottom. Do not multiply out yet: cancel first.'],
          [R`= \dfrac{2 \times 3}{5 \times 4}`, 'There is a 3 on top and a 3 below. Divide both by 3.'],
          [R`= \dfrac{3}{5 \times 2} = \dfrac{3}{10}`, 'The 2 on top and the 4 below share a 2. Divide both by 2: 2 → 1, 4 → 2.'],
          [R`\dfrac{3}{10} \times \text{number} = 54`, ''],
          [R`\text{number} = 54 \times \dfrac{10}{3}`, 'To undo "× 3/10", multiply by the flip.'],
          [R`= 18 \times 10 = \boxed{180}`, '54 ÷ 3 = 18.'],
          [R`\text{Check: } \dfrac{3}{10} \times 180 = 54 \;\checkmark`, '180 ÷ 10 × 3 = 54.'],
        ] },
      { q: 'What is the value of 48 ÷ 12 × 4 + 6 − 2 × 5?', opts: ['−3', '2', '20', '12'], ans: 3, trap: 0,
        trapWhy: '−3 does the × first: 48 ÷ (12 × 4) = 1. But ÷ and × have the same rank. Work from left to right.',
        work: [
          [R`48 \div 12 = 4`, 'D and M come before A and S. From the left, the ÷ comes first.'],
          [R`4 \times 4 = 16`, 'Then the next ×.'],
          [R`2 \times 5 = 10`, 'The last ×.'],
          [R`16 + 6 - 10`, 'Now only + and − are left.'],
          [R`= 22 - 10 = \boxed{12}`, 'Left to right: 16 + 6 = 22 first.'],
        ], w: { type: 'bodmas', e: '48 ÷ 12 × 4 + 6 − 2 × 5' } },
      { q: 'What is 0.36 ÷ 0.009?', opts: ['4', '40', '400', '0.4'], ans: 1, trap: 0,
        trapWhy: '4 moves the point by different amounts in the two numbers. Move it by the same number of places in both.',
        work: [
          [R`0.36 \div 0.009 = \dfrac{0.36}{0.009}`, 'Write the division as a fraction.'],
          [R`= \dfrac{0.36 \times 1000}{0.009 \times 1000}`, '0.009 has 3 digits after the point. Multiply the top and the bottom by 1000.'],
          [R`= \dfrac{360}{9}`, '0.36 × 1000 = 360 and 0.009 × 1000 = 9: move the point 3 places right.'],
          [R`= \boxed{40}`, '9 × 40 = 360.'],
          [R`\text{Check: } 40 \times 0.009 = 0.36 \;\checkmark`, ''],
        ] },
      { q: 'Write 0.1666… (only the 6 repeats) as a fraction in its simplest form.', opts: ['16/99', '1/60', '4/25', '1/6'], ans: 3, trap: 0,
        trapWhy: '16/99 is 0.1616…, where the block 16 repeats. Here only the 6 repeats.',
        work: [
          [R`x = 0.1666\ldots`, 'Call the number x.'],
          [R`10x = 1.666\ldots`, 'Move the point 1 place. Now only the repeating 6 is after the point.'],
          [R`100x = 16.666\ldots`, 'Move it one more place. The tail is the same.'],
          [R`100x - 10x = 16 - 1`, 'Take the two lines away. The tails cancel.'],
          [R`90x = 15`, ''],
          [R`x = \dfrac{15}{90} = \boxed{\dfrac{1}{6}}`, 'Divide the top and the bottom by 15.'],
          [R`\text{Check: } 1 \div 6 = 0.1666\ldots \;\checkmark`, ''],
        ] },
      { q: 'What is 1/12 + 1/20 + 1/30 + 1/42 + 1/56?', opts: ['5/24', '4/21', '1/4', '5/56'], ans: 0, trap: 1,
        trapWhy: '4/21 is 1/3 − 1/7. It stops one term early. The last term, 1/56 = 1/7 − 1/8, takes you to 1/8.',
        work: [
          [R`12 = 3 \times 4,\;\; 20 = 4 \times 5`, 'Each bottom is the product of two numbers next to each other.'],
          [R`30 = 5 \times 6,\; 42 = 6 \times 7,\; 56 = 7 \times 8`, ''],
          [R`\dfrac{1}{3 \times 4} = \dfrac{1}{3} - \dfrac{1}{4}`, 'Check: 1/3 − 1/4 = 4/12 − 3/12 = 1/12.'],
          [R`(\tfrac13 - \tfrac14) + (\tfrac14 - \tfrac15) + \ldots`, 'Split every term in the same way.'],
          [R`\ldots + (\tfrac16 - \tfrac17) + (\tfrac17 - \tfrac18)`, 'The last two terms.'],
          [R`= \dfrac{1}{3} - \dfrac{1}{8}`, 'The middle parts cancel in pairs. Only the first and the last stay.'],
          [R`= \dfrac{8}{24} - \dfrac{3}{24} = \boxed{\dfrac{5}{24}}`, 'Same bottom, 24.'],
          R`Rule: $\dfrac{1}{n(n + 1)} = \dfrac{1}{n} - \dfrac{1}{n + 1}$.`,
        ] },
      { q: 'Which of these statements are correct?\n\nA. 0.6 ÷ 0.02 = 30\n\nB. 2½ + 1⅔ = 4⅙\n\nC. 0.0909… = 1/11\n\nD. 3/7 is greater than 4/9',
        opts: ['A and C only', 'All four', 'A, B and C only', 'B and D only'], ans: 2, trap: 1,
        trapWhy: 'D is false. Cross-multiply: 3 × 9 = 27 and 7 × 4 = 28. 27 < 28, so 3/7 is smaller than 4/9.',
        work: [
          [R`\text{A: } \dfrac{0.6}{0.02} = \dfrac{60}{2} = 30 \;\checkmark`, 'Multiply the top and the bottom by 100.'],
          [R`\text{B: } 2\tfrac12 = \dfrac{5}{2}`, '2 × 2 + 1 = 5.'],
          [R`1\tfrac23 = \dfrac{5}{3}`, '1 × 3 + 2 = 5.'],
          [R`\dfrac{5}{2} = \dfrac{15}{6},\;\; \dfrac{5}{3} = \dfrac{10}{6}`, 'The LCM of 2 and 3 is 6. Multiply 5/2 by 3 and 5/3 by 2 (top and bottom).'],
          [R`\dfrac{15}{6} + \dfrac{10}{6}`, 'Same bottom. Now add.'],
          [R`= \dfrac{25}{6} = 4\tfrac16 \;\checkmark`, '25 = 4 × 6 + 1.'],
          [R`\text{C: } 0.\overline{09} = \dfrac{9}{99} = \dfrac{1}{11} \;\checkmark`, 'The bar marks the block that repeats: 0.0909… The block 09 has 2 digits, so it goes over 99. Then divide by 9.'],
          [R`\text{D: } 3 \times 9 = 27,\;\; 7 \times 4 = 28`, 'Cross-multiply 3/7 and 4/9.'],
          [R`27 < 28 \;\Rightarrow\; \tfrac37 < \tfrac49`, 'So D is false.'],
          [R`\boxed{\text{A, B and C only}}`, ''],
        ] },
      { q: 'The bottom of a fraction is 3 more than its top. If 2 is added to both the top and the bottom, the fraction becomes 3/4. What is the fraction?', opts: ['7/10', '9/12', '5/8', '4/7'], ans: 0, trap: 1,
        trapWhy: '9/12 is the fraction after you add 2. The question asks for the fraction before.',
        work: [
          [R`\text{Top} = x,\;\; \text{bottom} = x + 3`, 'The bottom is 3 more than the top.'],
          [R`\dfrac{x + 2}{x + 5} = \dfrac{3}{4}`, 'Add 2 to both. The bottom becomes x + 3 + 2 = x + 5.'],
          [R`4(x + 2) = 3(x + 5)`, 'Cross-multiply.'],
          [R`4x + 8 = 3x + 15`, 'Open the brackets.'],
          [R`4x - 3x = 15 - 8`, 'Take 3x and 8 from both sides.'],
          [R`x = 7`, ''],
          [R`\text{Fraction} = \boxed{\dfrac{7}{10}}`, 'Top 7. Bottom 7 + 3 = 10.'],
          [R`\text{Check: } \dfrac{9}{12} = \dfrac{3}{4} \;\checkmark`, '7 + 2 = 9 and 10 + 2 = 12. Divide both by 3.'],
          'Quick way: test the options. Only 7/10 has a bottom 3 more than the top and gives 3/4.',
        ] },
      { q: 'The top of a fraction is increased by 20% and its bottom is decreased by 10%. The new fraction is 16/15. What was the original fraction?', opts: ['64/45', '4/5', '8/9', '2/3'], ans: 1, trap: 0,
        trapWhy: '64/45 applies the changes to 16/15 again. But 16/15 is already the new fraction. Undo the changes to go back.',
        work: [
          [R`\text{New top} = 120\% \text{ of old top}`, 'The 20% is of the old top. 100% + 20% = 120%.'],
          [R`= 1.2 \times \text{old top}`, '120% = 120/100 = 1.2.'],
          [R`\text{New bottom} = 90\% \text{ of old bottom}`, 'The 10% is of the old bottom. 100% − 10% = 90%.'],
          [R`= 0.9 \times \text{old bottom}`, '90% = 90/100 = 0.9.'],
          [R`\dfrac{\text{top} \times 1.2}{\text{bottom} \times 0.9}`, 'The new fraction.'],
          [R`= \dfrac{\text{top}}{\text{bottom}} \times \dfrac{1.2}{0.9}`, 'Split the fraction into two.'],
          [R`\text{New} = \text{old} \times \dfrac{1.2}{0.9}`, 'top/bottom is the old fraction.'],
          [R`\dfrac{1.2}{0.9} = \dfrac{12}{9} = \dfrac{4}{3}`, 'Multiply the top and the bottom by 10. Then divide both by 3.'],
          [R`\text{old} \times \dfrac{4}{3} = \dfrac{16}{15}`, ''],
          [R`\text{old} = \dfrac{16}{15} \times \dfrac{3}{4}`, 'To undo "× 4/3", multiply by the flip.'],
          [R`= \dfrac{48}{60} = \boxed{\dfrac{4}{5}}`, '16 × 3 = 48 and 15 × 4 = 60. Divide both by 12.'],
          [R`\text{Check: } \dfrac{4 \times 1.2}{5 \times 0.9} = \dfrac{4.8}{4.5}`, ''],
          [R`= \dfrac{48}{45} = \dfrac{16}{15} \;\checkmark`, 'Multiply by 10, then divide both by 3.'],
        ] },
    ],
    sheet: [
      ['Fraction', R`$\dfrac{a}{b} = a \div b$. To per cent: $\times 100$. Learn: ½ = 0.5, ¼ = 0.25, ⅕ = 0.2, ⅛ = 0.125, ⅓ = 0.333…`],
      ['Simplest form', R`Divide the top and the bottom by their HCF: $\dfrac{84}{126} = \dfrac{2}{3}$. Adding the same number changes the value.`],
      ['Compare', R`Cross-multiply: $\dfrac{a}{b} > \dfrac{c}{d}$ when $ad > bc$. Many fractions: 3-place decimals, then check the closest pair. Ascending = smallest first.`],
      ['Add, take away', R`Same bottom (the LCM) first, then the tops: $\tfrac13 + \tfrac14 = \tfrac{7}{12}$. Never add the bottoms.`],
      ['Multiply, divide', R`"Of" $= \times$. Top × top, bottom × bottom; cancel first. Divide = multiply by the flip: $9 \div \tfrac34 = 12$.`],
      ['BODMAS', R`Brackets, Of, then ÷ and × (left to right), then + and − (left to right): $9.6 \div 1.2 \times 4 = 32$.`],
      ['Decimals', R`Move the point by the same places in both: $0.36 \div 0.009 = 360 \div 9$. Recurring: $0.\overline{36} = \tfrac{36}{99}$, $0.1\overline{6} = \tfrac{16 - 1}{90}$.`],
      ['Telescoping', R`$\dfrac{1}{n(n + 1)} = \dfrac{1}{n} - \dfrac{1}{n + 1}$. The middle terms cancel.`],
    ],
  });
})();
