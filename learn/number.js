/* Learn chapter: Numbers and algebra */
(() => {
  const nf = (x) => Number(x).toLocaleString('en-IN');
  const fac = (n) => { const m = new Map(); let x = n; for (let p = 2; p * p <= x; p++) while (x % p === 0) { m.set(p, (m.get(p) || 0) + 1); x /= p; } if (x > 1) m.set(x, (m.get(x) || 0) + 1); return m; };
  const flat = (m) => [...m].flatMap(([p, e]) => Array(e).fill(p));
  const prod = (a) => a.reduce((s, x) => s * x, 1);
  const times = (a) => (a.length ? a.join(' × ') : '1');
  const pows = (m) => [...m].map(([p, e]) => p + (e > 1 ? `<sup>${e}</sup>` : '')).join(' × ');
  const blk = (p, k, cls = '') => `<i class="ln-nu-k${k % 5}${cls}">${p}</i>`;
  const digs = (n) => String(n).split('').map(Number);

  // one number as prime blocks, with the divisibility tests
  function one(root, o) {
    let n = o.n;
    root.innerHTML = `<div class="ln-nu-one">
      <div class="ln-nu-top"><b class="nv"></b><span class="eq"></span></div>
      <div class="ln-nu-line"></div>
      ${o.max ? `<input class="ln-slider" type="range" min="${o.min || 2}" max="${o.max}" step="1" value="${n}" aria-label="Number"><div class="ln-sl"><span>${o.min || 2}</span><span>${o.max}</span></div>` : ''}
      ${o.presets ? `<div class="ln-nu-pre">${o.presets.map((p) => `<button type="button" data-n="${p}">${nf(p)}</button>`).join('')}</div>` : ''}
      ${o.tests === false ? '' : '<div class="ln-nu-tests"></div>'}
      <p class="ln-res"></p></div>`;
    const set = () => {
      const m = fac(n), P = [...m.keys()], f = flat(m), d = digs(n), s = d.reduce((a, b) => a + b, 0);
      $('.nv', root).textContent = nf(n);
      $('.eq', root).innerHTML = f.length > 1 ? `= ${times(f)}${[...m.values()].some((e) => e > 1) ? ` = ${pows(m)}` : ''}` : '= a prime';
      $('.ln-nu-line', root).innerHTML = f.map((p) => blk(p, P.indexOf(p))).join('');
      const tw = $('.ln-nu-tests', root);
      if (tw) {
        const r = [...d].reverse(), A = r.filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0), B = r.filter((_, i) => i % 2).reduce((a, b) => a + b, 0);
        const why = { 2: `last digit ${n % 10}`, 3: `digit sum ${s}`, 4: `last two ${String(n % 100).padStart(n >= 10 ? 2 : 1, '0')}`, 5: `last digit ${n % 10}`,
          6: `${n % 2 ? 'odd' : 'even'}, sum ${s}`, 8: `last three ${n % 1000}`, 9: `digit sum ${s}`, 11: `${A} − ${B} = ${A - B}` };
        tw.innerHTML = [2, 3, 4, 5, 6, 8, 9, 11].map((k) => { const ok = n % k === 0; return `<div class="${ok ? 'ok' : 'no'}"><b>÷ ${k}</b>${ic(ok ? 'check' : 'x')}<span>${why[k]}</span></div>`; }).join('');
      }
      $('.ln-res', root).innerHTML = f.length === 1
        ? `${nf(n)} is <b>prime</b>: one block only. Its factors are just 1 and ${nf(n)}.${n > 3 ? ` No prime up to √${n} (about ${Math.floor(Math.sqrt(n))}) divides it.` : ''}`
        : `${nf(n)} is <b>composite</b>. Number of factors = ${[...m.values()].map((e) => `(${e} + 1)`).join(' × ')} = <b>${prod([...m.values()].map((e) => e + 1))}</b>.`;
      root.querySelectorAll('.ln-nu-pre button').forEach((b) => b.classList.toggle('on', +b.dataset.n === n));
    };
    const sl = $('.ln-slider', root);
    if (sl) sl.oninput = () => { n = +sl.value; set(); };
    root.querySelectorAll('.ln-nu-pre button').forEach((b) => (b.onclick = () => { n = +b.dataset.n; if (sl && n <= +sl.max) sl.value = n; set(); }));
    set();
  }

  // two or three numbers in aligned columns: HCF = shared blocks, LCM = all blocks
  function many(root, o) {
    const nums = o.nums.slice(), lab = o.names, lim = o.sliders ? o.lim || [2, 120] : null;
    let show = o.show || 'hcf';
    root.innerHTML = `<div class="ln-nu-bk">
      <div class="ln-seg"><button type="button" data-m="hcf">HCF: shared blocks</button><button type="button" data-m="lcm">LCM: all blocks</button></div>
      <div class="ln-nu-tab"></div>
      ${lim ? `<div class="ln-nu-sls">${nums.map((n, i) => `<label>${lab ? lab[i] : 'Number ' + (i + 1)} <b class="v${i}">${n}</b><input class="ln-slider" data-i="${i}" type="range" min="${lim[0]}" max="${lim[1]}" step="1" value="${n}" aria-label="Number ${i + 1}"></label>`).join('')}</div>` : ''}
      <p class="ln-res"></p></div>`;
    const tab = $('.ln-nu-tab', root);
    const set = () => {
      const F = nums.map(fac), primes = [...new Set(F.flatMap((m) => [...m.keys()]))].sort((a, b) => a - b);
      const cols = primes.flatMap((p, k) => { const e = Math.max(...F.map((m) => m.get(p) || 0)); return Array.from({ length: e }, (_, j) => ({ p, j, k, all: F.every((m) => (m.get(p) || 0) > j) })); });
      const take = cols.filter((c) => show === 'lcm' || c.all), val = prod(take.map((c) => c.p));
      tab.style.gridTemplateColumns = `minmax(50px, auto) repeat(${Math.max(cols.length, 1)}, minmax(0, 64px))`;
      tab.innerHTML = nums.map((n, i) => `<span class="lb"><b>${nf(n)}</b>${lab ? `<small>${lab[i]}</small>` : ''}</span>${cols.map((c) => ((F[i].get(c.p) || 0) > c.j
        ? blk(c.p, c.k, show === 'hcf' ? (c.all ? ' sh' : ' dim') : '') : '<i class="no"></i>')).join('')}`).join('')
        + `<hr><span class="lb tot"><b>${show.toUpperCase()}</b><small>${nf(val)}</small></span>${cols.map((c) => (show === 'lcm' || c.all ? blk(c.p, c.k) : '<i class="no"></i>')).join('')}`;
      root.querySelectorAll('.ln-seg button').forEach((b) => b.classList.toggle('on', b.dataset.m === show));
      nums.forEach((n, i) => { const v = $('.v' + i, root); if (v) v.textContent = n; });
      const tk = take.map((c) => c.p);
      let res = show === 'hcf'
        ? (tk.length ? `Blocks in every number: ${times(tk)}. So <b>HCF = ${nf(val)}</b>.` : 'No block is in every number. So <b>HCF = 1</b>: the numbers are co-prime.')
        : `Every block, a shared block only once: ${times(tk)}. So <b>LCM = ${nf(val)}</b>.`;
      if (show === 'lcm' && nums.length === 2) {
        const h = prod(cols.filter((c) => c.all).map((c) => c.p));
        res += ` Check: HCF × LCM = ${nf(h)} × ${nf(val)} = ${nf(h * val)} = ${nf(nums[0])} × ${nf(nums[1])}.`;
      }
      $('.ln-res', root).innerHTML = res;
    };
    root.querySelectorAll('.ln-seg button').forEach((b) => (b.onclick = () => { show = b.dataset.m; set(); }));
    root.querySelectorAll('.ln-nu-sls .ln-slider').forEach((s) => (s.oninput = () => { nums[+s.dataset.i] = +s.value; set(); }));
    set();
  }

  // square or cube root: group equal blocks in pairs or threes
  function rootW(root, o) {
    let n = o.n, k = o.k || 2;
    root.innerHTML = `<div class="ln-nu-rt">
      <div class="ln-seg"><button type="button" data-k="2">Square root</button><button type="button" data-k="3">Cube root</button></div>
      <div class="ln-nu-top"><b class="nv"></b><span class="eq"></span></div>
      <div class="ln-nu-groups"></div>
      ${o.presets ? `<div class="ln-nu-pre">${o.presets.map((p) => `<button type="button" data-n="${p}">${nf(p)}</button>`).join('')}</div>` : ''}
      <p class="ln-res"></p></div>`;
    const set = () => {
      const m = fac(n), P = [...m.keys()], sym = k === 2 ? '√' : '∛', grp = k === 2 ? 'pair' : 'group of three';
      let out = 1, ins = 1, outs = [], left = 0, html = '';
      m.forEach((e, p) => {
        const g = Math.floor(e / k), r = e % k, c = P.indexOf(p);
        for (let i = 0; i < g; i++) { html += `<span class="grp">${blk(p, c).repeat(k)}</span>`; out *= p; outs.push(p); }
        if (r) { html += `<span class="grp left">${blk(p, c).repeat(r)}</span>`; ins *= p ** r; left += r; }
      });
      $('.nv', root).textContent = nf(n);
      $('.eq', root).innerHTML = `= ${pows(m)}`;
      $('.ln-nu-groups', root).innerHTML = html;
      $('.ln-res', root).innerHTML = ins === 1
        ? `Take one block from each ${grp}: ${times(outs)} = ${nf(out)}. So <b>${sym}${nf(n)} = ${nf(out)}</b>. Check: ${Array(k).fill(nf(out)).join(' × ')} = ${nf(n)}.`
        : out > 1
          ? `${left} block${left > 1 ? 's have' : ' has'} no ${grp} (dashed). So ${nf(n)} is not a perfect ${k === 2 ? 'square' : 'cube'}. One block from each ${grp} comes out: ${times(outs)} = ${out}. The rest stays inside: <b>${sym}${nf(n)} = ${out}${sym}${ins}</b>.`
          : `No block has a full ${grp}. So ${nf(n)} is not a perfect ${k === 2 ? 'square' : 'cube'}, and ${sym}${nf(n)} cannot be made simpler.`;
      root.querySelectorAll('.ln-seg button').forEach((b) => b.classList.toggle('on', +b.dataset.k === k));
      root.querySelectorAll('.ln-nu-pre button').forEach((b) => b.classList.toggle('on', +b.dataset.n === n));
    };
    root.querySelectorAll('.ln-seg button').forEach((b) => (b.onclick = () => { k = +b.dataset.k; set(); }));
    root.querySelectorAll('.ln-nu-pre button').forEach((b) => (b.onclick = () => { n = +b.dataset.n; set(); }));
    set();
  }

  LW.nublocks = function (root, o) {
    if (o.mode === 'root') return rootW(root, o);
    if (o.nums) return many(root, o);
    return one(root, o);
  };

  // the last digit of a power goes round a cycle
  LW.nucycle = function (root, o) {
    let b = o.base ?? 7, n = o.n ?? 45;
    const max = o.max || 60, bases = o.bases || [2, 3, 7, 8];
    root.innerHTML = `<div class="ln-nu-cy">
      ${bases.length > 1 ? `<div class="ln-seg">${bases.map((x) => `<button type="button" data-b="${x}">Base ${x}</button>`).join('')}</div>` : ''}
      <div class="ln-nu-cyw"><svg viewBox="-34 -12 268 224" class="ln-nu-ring" role="img" aria-label="Cycle of last digits"></svg><div class="ln-nu-pw"></div></div>
      <label class="ln-nu-n">Power n = <b class="nv"></b><input class="ln-slider" type="range" min="1" max="${max}" step="1" value="${n}" aria-label="Power"></label>
      <p class="ln-res"></p></div>`;
    const set = () => {
      const c = []; let x = b % 10;
      while (!c.includes(x)) { c.push(x); x = (x * b) % 10; }
      const L = c.length, r = n % L, pos = r === 0 ? L : r, dg = c[pos - 1], R0 = 66;
      const at = (i, rad) => { const a = ((-90 + (i * 360) / L) * Math.PI) / 180; return [100 + rad * Math.cos(a), 100 + rad * Math.sin(a)]; };
      let s = `<circle cx="100" cy="100" r="${R0}" class="trk"/>`;
      if (L > 1) for (let i = 0; i < L; i++) { const mid = -90 + ((i + 0.5) * 360) / L, [ax, ay] = at(i + 0.5, R0); s += `<path class="arr" d="M-5,-5 L5,0 L-5,5 Z" transform="translate(${ax} ${ay}) rotate(${mid + 90})"/>`; }
      c.forEach((d, i) => {
        const [cx, cy] = at(i, R0), on = i === pos - 1, side = Math.abs(cx - 100) > 20, [lx, ly] = at(i, R0 + (side ? 27 : 34));
        s += `<circle cx="${cx}" cy="${cy}" r="21" class="nd${on ? ' on' : ''}"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" class="dg${on ? ' on' : ''}">${d}</text>
          <text x="${lx}" y="${ly + 4}" text-anchor="${side ? (cx > 100 ? 'start' : 'end') : 'middle'}" class="lb">rem ${(i + 1) % L}</text>`;
      });
      s += `<text x="100" y="92" text-anchor="middle" class="lb">${b}<tspan dy="-6" font-size="9">${n}</tspan></text><text x="100" y="122" text-anchor="middle" class="big">${dg}</text>`;
      $('.ln-nu-ring', root).innerHTML = s;
      $('.ln-nu-pw', root).innerHTML = c.map((d, i) => { const v = nf(b ** (i + 1)); return `<div class="${i === pos - 1 ? 'on' : ''}"><span>${b}<sup>${i + 1}</sup> = ${v.slice(0, -1)}<b>${v.slice(-1)}</b></span><small>rem ${(i + 1) % L}</small></div>`; }).join('')
        + `<p>${b}<sup>${L + 1}</sup> ends in ${c[0]} again.</p>`;
      $('.nv', root).textContent = n;
      root.querySelectorAll('.ln-seg button').forEach((t) => t.classList.toggle('on', +t.dataset.b === b));
      $('.ln-res', root).innerHTML = L === 1
        ? `Every power of ${b} ends in ${b}. So ${b}<sup>${n}</sup> ends in <b>${dg}</b>.`
        : `The cycle has ${L} digits. ${n} ÷ ${L} = ${Math.floor(n / L)}, remainder ${r}. ${r === 0 ? `Remainder 0 means the last place (place ${L}).` : `Remainder ${r} means place ${r}.`} So ${b}<sup>${n}</sup> ends in <b>${dg}</b>.`;
    };
    const sl = $('.ln-slider', root);
    sl.oninput = () => { n = +sl.value; set(); };
    root.querySelectorAll('.ln-seg button').forEach((t) => (t.onclick = () => { b = +t.dataset.b; set(); }));
    set();
  };

  // bars: two numbers from their sum and gap; or a staircase sum with its upside-down copy
  function sumdiff(root, o) {
    let S = o.sum, D = o.diff, st = o.start || 'two';
    const nm = o.names || ['Larger', 'Smaller'], f = (x) => (o.unit === '₹' ? inr(x) : nf(x)), lo = (s) => s.toLowerCase();
    root.innerHTML = `<div class="ln-nu-sd">
      <div class="ln-seg"><button type="button" data-s="two">The two numbers</button><button type="button" data-s="minus">Take the gap away</button><button type="button" data-s="plus">Add the gap</button></div>
      <div class="ln-nu-bars"></div>
      ${o.sliders ? `<div class="ln-nu-sls"><label>Sum <b class="vs"></b><input class="ln-slider s" type="range" min="20" max="120" step="2" value="${S}" aria-label="Sum"></label>
        <label>Gap <b class="vd"></b><input class="ln-slider d" type="range" min="2" max="40" step="2" value="${D}" aria-label="Gap"></label></div>` : ''}
      <p class="ln-res"></p></div>`;
    const set = () => {
      if (D >= S) D = S - 2;
      const big = (S + D) / 2, sm = (S - D) / 2;
      const row = (name, val, inner) => `<div class="r"><span class="nm">${name}</span><div class="t">${inner}</div><b>${st === 'two' ? f(val) : ''}</b></div>`;
      $('.ln-nu-bars', root).innerHTML = row(nm[0], big, `<div class="s" style="flex:${sm}">${f(sm)}</div><div class="g${st === 'minus' ? ' off' : ''}" style="flex:${D}">${st === 'minus' ? '−' : ''}${f(D)}</div>`)
        + row(nm[1], sm, `<div class="s" style="flex:${sm}">${f(sm)}</div>${st === 'plus' ? `<div class="g add" style="flex:${D}">+${f(D)}</div>` : `<div class="sp" style="flex:${D}"></div>`}`);
      $('.ln-res', root).innerHTML = st === 'two'
        ? `${nm[0]} ${f(big)} + ${lo(nm[1])} ${f(sm)} = <b>${f(S)}</b> (the sum). The gap is <b>${f(D)}</b>.`
        : st === 'minus'
          ? `Take the gap away from the ${lo(nm[0])}. Two equal bars are left: ${f(S)} − ${f(D)} = ${f(S - D)}. So the ${lo(nm[1])} = ${f(S - D)} ÷ 2 = <b>${f(sm)}</b>.`
          : `Add the gap to the ${lo(nm[1])}. Two equal bars: ${f(S)} + ${f(D)} = ${f(S + D)}. So the ${lo(nm[0])} = ${f(S + D)} ÷ 2 = <b>${f(big)}</b>.`;
      root.querySelectorAll('.ln-seg button').forEach((b) => b.classList.toggle('on', b.dataset.s === st));
      if (o.sliders) { $('.vs', root).textContent = f(S); $('.vd', root).textContent = f(D); $('.ln-slider.d', root).value = D; }
    };
    root.querySelectorAll('.ln-seg button').forEach((b) => (b.onclick = () => { st = b.dataset.s; set(); }));
    if (o.sliders) { $('.ln-slider.s', root).oninput = (e) => { S = +e.target.value; set(); }; $('.ln-slider.d', root).oninput = (e) => { D = +e.target.value; set(); }; }
    set();
  }

  function stairs(root, o) {
    const a = o.a ?? 1, d = o.d ?? 1;
    let n = o.n ?? 10;
    root.innerHTML = `<div class="ln-nu-st">
      <div class="ln-nu-ser"></div>
      <div class="ln-nu-cols"></div>
      <div class="ln-nu-key"><span><i class="ln-nu-k1"></i>The terms</span><span><i class="ln-nu-k0"></i>The same terms, upside down</span></div>
      ${o.slider ? `<label class="ln-nu-n">Number of terms n = <b class="nv"></b><input class="ln-slider" type="range" min="2" max="${o.max || 15}" step="1" value="${n}" aria-label="Number of terms"></label>` : ''}
      <p class="ln-res"></p></div>`;
    const set = () => {
      const T = Array.from({ length: n }, (_, i) => a + i * d), last = T[n - 1], tot = a + last, lbl = n <= 12;
      $('.ln-nu-ser', root).textContent = n <= 6 ? T.join(' + ') : `${T[0]} + ${T[1]} + ${T[2]} + … + ${last}`;
      const cols = $('.ln-nu-cols', root);
      cols.classList.toggle('many', n > 12);
      cols.innerHTML = T.map((t) => `<div class="c"><div class="u ln-nu-k0" style="flex:${tot - t}">${lbl ? tot - t : ''}</div><div class="l ln-nu-k1" style="flex:${t}">${lbl ? t : ''}</div></div>`).join('');
      if (o.slider) $('.nv', root).textContent = n;
      let res = `Each column = first + last = ${nf(a)} + ${nf(last)} = <b>${nf(tot)}</b>. ${n} columns hold ${n} × ${nf(tot)} = ${nf(n * tot)}. That is two copies of the sum. So the sum = ${nf(n * tot)} ÷ 2 = <b>${nf((n * tot) / 2)}</b>.`;
      if (a === 1 && d === 1) res += ' Rule: n(n + 1) ÷ 2.';
      else if (a === 1 && d === 2) res += ` The first ${n} odd numbers add up to ${n} × ${n} = ${n * n}.`;
      else res += ` The average term is ${nf(tot)} ÷ 2 = ${nf(tot / 2)}.`;
      $('.ln-res', root).innerHTML = res;
    };
    const sl = $('.ln-slider', root);
    if (sl) sl.oninput = () => { n = +sl.value; set(); };
    set();
  }

  LW.nubars = function (root, o) { return o.mode === 'stairs' ? stairs(root, o) : sumdiff(root, o); };

  learnAdd({
    id: 'number', title: 'Numbers and algebra', minutes: 45, css: true,
    blurb: 'Divisibility, primes, LCM and HCF, powers and roots, simple equations, sums of number patterns.',
    ideas: [
      {
        id: 'primes', title: 'Kinds of numbers and primes', line: 'Every whole number above 1 is built from <em>prime blocks</em>.',
        say: 'A prime has exactly two factors: 1 and itself. Every other number above 1 breaks into prime blocks. The blocks tell you what divides the number.',
        preview: { type: 'nublocks', n: 84, min: 2, max: 200 },
        screens: [
          { kind: 'explore', h: 'Break a number into prime blocks.', say: 'Move the slider or tap a number. A prime stays as one block. A number divides by 6 only when it has a block of 2 and a block of 3.',
            w: { type: 'nublocks', n: 84, min: 2, max: 200, presets: [91, 97, 128, 180] } },
          { kind: 'check', h: 'Which of these numbers is a prime?', opts: ['91', '87', '89', '93'], ans: 2, trap: 0,
            trapWhy: '91 looks prime: it is odd and does not end in 5. But 91 = 7 × 13. Always test 7.',
            work: [
              'A number below 100 that is not prime has a prime factor below 10. So test 2, 3, 5 and 7.',
              R`Why stop at 7? If $89 = a \times b$, the smaller factor is at most $\sqrt{89}$, and $\sqrt{89} < 10$ because $10 \times 10 = 100$.`,
              [R`91 \div 7 = 13`, '7 divides 91. So 91 = 7 × 13 is not prime.'],
              [R`87:\; 8 + 7 = 15`, 'The digit sum 15 divides by 3. So 3 divides 87 (87 = 3 × 29).'],
              [R`93:\; 9 + 3 = 12`, 'The digit sum 12 divides by 3. So 93 = 3 × 31.'],
              [R`89:\; 8 + 9 = 17`, '89 is odd. 17 does not divide by 3. 89 does not end in 0 or 5.'],
              [R`7 \times 12 = 84,\;\; 7 \times 13 = 91`, '89 falls between two multiples of 7. So 7 does not divide 89.'],
              [R`89 \text{ is } \boxed{\text{prime}}`, 'No prime below 10 divides it.'],
            ], w: { type: 'nublocks', n: 91, tests: false } },
          { kind: 'explore', h: 'Divisibility rules read the digits.', say: 'Tap a number. Each box tests one rule. 2 and 5: last digit. 4: last two digits. 8: last three. 3 and 9: digit sum. 11: alternate digits.',
            w: { type: 'nublocks', n: 7425, presets: [7425, 1316, 5128, 2178, 9372] } },
          { kind: 'check', h: 'The 4-digit number 52★6 divides by 9. Here ★ is one digit. What is ★?', opts: ['5', '2', '7', '0'], ans: 0, trap: 1,
            trapWhy: 'With ★ = 2 the digit sum is 15. 15 divides by 3, but not by 9. The rule for 9 needs a digit sum that divides by 9.',
            work: [
              [R`5 + 2 + 6 = 13`, 'Add the digits you know.'],
              [R`\text{Digit sum} = 13 + \star`, 'For 9, the digit sum must divide by 9.'],
              [R`13 \le 13 + \star \le 22`, '★ is one digit, from 0 to 9.'],
              [R`13 + \star = 18`, '18 is the only multiple of 9 from 13 to 22.'],
              [R`\star = 18 - 13 = \boxed{5}`, 'Take 13 from both sides.'],
              [R`5256 \div 9 = 584 \;\checkmark`, 'Check: 9 × 584 = 5,256.'],
            ], w: { type: 'nublocks', n: 5256 } },
          { kind: 'recap', h: 'In one line', lines: [
            'Natural numbers: 1, 2, 3 … Whole numbers add 0. Integers add the negative numbers.',
            R`Rational: $\dfrac{p}{q}$, and the decimal ends or repeats. Irrational: $\sqrt{2}$, $\pi$.`,
            '1 is neither prime nor composite. 2 is the only even prime. There are 25 primes below 100.',
            R`To test a prime, divide by the primes up to $\sqrt{n}$.`,
            '2 and 5: last digit. 4: last two digits. 8: last three. 3 and 9: digit sum. 11: the alternate sums differ by a multiple of 11 (0, 11, 22 …). 6: test 2 and 3.'] },
        ],
      },
      {
        id: 'hcf-lcm', title: 'Factors, HCF and LCM', line: 'HCF = the <em>shared</em> blocks. LCM = <em>all</em> the blocks, each once.',
        say: 'Write each number as prime blocks. The HCF takes only the blocks that every number has. The LCM takes every block, but a shared block only once.',
        preview: { type: 'nublocks', nums: [24, 60], show: 'hcf' },
        screens: [
          { kind: 'explore', h: 'Line up the blocks of two numbers.', say: 'Move the sliders. Tap HCF, then LCM. A column with a block in every row is a shared block.',
            w: { type: 'nublocks', nums: [24, 36], sliders: true, lim: [2, 120], show: 'hcf' } },
          { kind: 'check', h: 'What is the HCF of 84 and 126?', opts: ['42', '14', '252', '21'], ans: 0, trap: 2,
            trapWhy: '252 is the LCM: it takes every block. The HCF takes only the blocks that both numbers share.',
            work: [
              [R`84 = 2 \times 2 \times 3 \times 7`, 'Divide by primes: 84 ÷ 2 = 42, 42 ÷ 2 = 21, 21 ÷ 3 = 7.'],
              [R`126 = 2 \times 3 \times 3 \times 7`, '126 ÷ 2 = 63, 63 ÷ 3 = 21, 21 ÷ 3 = 7.'],
              [R`\text{Shared: } 2,\; 3,\; 7`, 'Both numbers have at least one 2, one 3 and one 7.'],
              [R`\text{HCF} = 2 \times 3 \times 7 = \boxed{42}`, 'Multiply the shared blocks.'],
              [R`84 \div 42 = 2,\;\; 126 \div 42 = 3 \;\checkmark`, 'Check: 42 divides both. 2 and 3 share no block, so no bigger number divides both.'],
            ], w: { type: 'nublocks', nums: [84, 126], show: 'hcf' } },
          { kind: 'explore', h: 'Things that repeat meet again at the LCM.', say: 'Three lights flash every 6, 10 and 15 seconds. They flash together again after a time that all three numbers divide. The first such time is the LCM. Tap LCM.',
            w: { type: 'nublocks', nums: [6, 10, 15], names: ['every 6 s', 'every 10 s', 'every 15 s'], show: 'lcm' } },
          { kind: 'check', h: 'Three bells ring every 8, 12 and 18 minutes. They ring together at 9:00 a.m. When do they next ring together?', opts: ['9:38 a.m.', '9:24 a.m.', '10:48 a.m.', '10:12 a.m.'], ans: 3, trap: 1,
            trapWhy: '24 minutes is the LCM of 8 and 12 only. 24 is not a multiple of 18, so the third bell does not ring at 9:24.',
            work: [
              [R`8 = 2 \times 2 \times 2`, ''],
              [R`12 = 2 \times 2 \times 3`, ''],
              [R`18 = 2 \times 3 \times 3`, ''],
              [R`\text{LCM} = 2 \times 2 \times 2 \times 3 \times 3`, 'Take each block the most times it appears in one number: three 2s (from 8) and two 3s (from 18).'],
              [R`= 72 \text{ minutes}`, ''],
              [R`72 \text{ min} = 1 \text{ h } 12 \text{ min}`, '60 minutes make 1 hour.'],
              [R`9{:}00 + 1{:}12 = \boxed{10{:}12 \text{ a.m.}}`, ''],
              [R`72 \div 8 = 9,\;\; 72 \div 12 = 6`, 'Check: all three numbers divide 72.'],
              [R`72 \div 18 = 4 \;\checkmark`, ''],
            ], w: { type: 'nublocks', nums: [8, 12, 18], show: 'lcm' } },
          { kind: 'recap', h: 'In one line', lines: [
            'HCF: the blocks that every number shares.',
            'LCM: every block, as many times as it appears in the number that has the most of it.',
            R`For two numbers: $\text{HCF} \times \text{LCM} = a \times b$.`,
            '"Largest that divides", "largest tile", "longest rope": HCF. "Together again", "smallest that all divide": LCM.'] },
        ],
      },
      {
        id: 'powers', title: 'Powers and roots', line: 'A power counts <em>equal blocks multiplied</em>. A root splits them into <em>equal groups</em>.',
        say: '2⁵ is five blocks of 2 multiplied together. With the same base, multiplying means adding the powers. A square root takes one block from each pair. A cube root takes one from each group of three.',
        preview: { type: 'nublocks', mode: 'root', n: 1764, k: 2 },
        screens: [
          { kind: 'explore', h: 'Same base: count the blocks.', say: '2³ is 3 blocks of 2. 2⁴ is 4 blocks of 2. Put them together and you have 7 blocks. Dividing takes blocks away.',
            w: { type: 'chain', steps: [['2³ × 2⁴', '3 blocks + 4 blocks'], ['join', 'add the powers'], ['2⁷ = 128', '7 blocks of 2']],
              note: 'Divide: 2⁵ ÷ 2² = 2³ (take 2 blocks away). Power of a power: (2³)² = 2⁶ (2 sets of 3 blocks). Zero blocks: 2⁰ = 1. A minus power means "1 over": 2⁻³ = 1/2³ = 1/8.' } },
          { kind: 'check', h: 'What is 3⁵ × 9² ÷ 27³?', opts: ['81', '3', '1', '9'], ans: 2, trap: 0,
            trapWhy: '81 = 3⁴ uses 5 + 2 − 3. But the bases 9 and 27 are not 3. Change every base to 3 first: 9 = 3², 27 = 3³.',
            work: [
              [R`9 = 3^2,\;\; 27 = 3^3`, 'Write every base as a power of 3.'],
              [R`9^2 = (3^2)^2 = 3^4`, 'Power of a power: multiply the powers. 2 × 2 = 4.'],
              [R`27^3 = (3^3)^3 = 3^9`, '3 × 3 = 9.'],
              [R`3^5 \times 3^4 \div 3^9`, 'Now every base is 3.'],
              [R`= 3^{5 + 4 - 9}`, 'Multiply: add the powers. Divide: take the power away.'],
              [R`= 3^0 = \boxed{1}`, 'Any number (except 0) to the power 0 is 1.'],
              R`Check: $3^5 \times 9^2 = 243 \times 81 = 19{,}683$, and $27^3 = 19{,}683$ too.`,
            ] },
          { kind: 'explore', h: 'A root splits the blocks into equal groups.', say: 'For a square root, put the blocks in pairs and take one block from each pair. For a cube root, use groups of three. A block with no group stays inside the root.',
            w: { type: 'nublocks', mode: 'root', n: 1764, k: 2, presets: [324, 1764, 2744, 3375, 72, 1200] } },
          { kind: 'check', h: 'Which statement is true?', opts: ['√9 + √16 = √25', '√9 × √16 = √144', '√0.09 = 0.03', '2³ × 2² = 2⁶'], ans: 1, trap: 0,
            trapWhy: '√9 + √16 = 3 + 4 = 7, but √25 = 5. Roots do not add. They multiply: √a × √b = √(ab).',
            work: [
              [R`\sqrt{9} + \sqrt{16} = 3 + 4 = 7`, 'But √25 = 5. So statement 1 is false.'],
              [R`\sqrt{9} \times \sqrt{16} = 3 \times 4 = 12`, ''],
              [R`\sqrt{144} = 12`, '12 × 12 = 144. So statement 2 is true.'],
              [R`0.3 \times 0.3 = 0.09`, 'So √0.09 = 0.3, not 0.03. Statement 3 is false.'],
              [R`2^3 \times 2^2 = 2^{3 + 2} = 2^5`, 'Add the powers. Do not multiply them. Statement 4 is false.'],
              [R`\boxed{\sqrt{9} \times \sqrt{16} = \sqrt{144}}`, 'The only true statement.'],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`$a^m \times a^n = a^{m+n}$, $\;a^m \div a^n = a^{m-n}$, $\;(a^m)^n = a^{mn}$.`,
            R`$a^0 = 1$, $\;a^{-n} = \dfrac{1}{a^n}$, $\;8^{2/3} = (\sqrt[3]{8})^2 = 4$.`,
            'Square root: pair the prime blocks and take one from each pair. Cube root: groups of three.',
            R`$\sqrt{a} \times \sqrt{b} = \sqrt{ab}$, but $\sqrt{a} + \sqrt{b} \ne \sqrt{a + b}$. Simplify: $\sqrt{72} = 6\sqrt{2}$.`] },
        ],
      },
      {
        id: 'equations', title: 'Simple equations', line: 'An equation is a <em>balance</em>: do the same to both sides.',
        say: 'Call the unknown x. Undo the steps in reverse order: undo "add" with "take away", and "multiply" with "divide". With two unknowns, add or take away the two facts.',
        preview: { type: 'nubars', sum: 48, diff: 12, start: 'minus' },
        screens: [
          { kind: 'explore', h: '"Think of a number": undo the steps backwards.', say: 'Ravi thinks of a number. He multiplies it by 3 and adds 7. He gets 31. Undo the last step first.',
            w: { type: 'chain', steps: [['x', 'the number'], ['× 3', ''], ['3x', ''], ['+ 7', ''], ['31', 'the result']],
              note: 'Go back: 31 − 7 = 24 (undo "+ 7"). Then 24 ÷ 3 = 8 (undo "× 3"). So x = <b>8</b>. Check: 8 × 3 + 7 = 31.' } },
          { kind: 'check', h: 'Asha thinks of a number. She doubles it and then takes away 9. She gets 35. What is her number?', opts: ['13', '17.5', '26', '22'], ans: 3, trap: 0,
            trapWhy: '13 takes away 9 again. To undo "take away 9", you add 9.',
            work: [
              [R`2x - 9 = 35`, 'Let the number be x. Double it: 2x. Then take away 9.'],
              [R`2x = 35 + 9`, 'Undo "take away 9": add 9 to both sides.'],
              [R`2x = 44`, ''],
              [R`x = 44 \div 2 = \boxed{22}`, 'Undo "double": divide both sides by 2.'],
              [R`2 \times 22 - 9 = 35 \;\checkmark`, 'Check: do the steps forward.'],
            ] },
          { kind: 'explore', h: 'Two numbers from their sum and their gap.', say: 'The larger bar is the smaller bar plus the gap. Take the gap away and you have two equal bars. Or add the gap to the smaller bar. Tap the buttons and move the sliders.',
            w: { type: 'nubars', sum: 48, diff: 12, sliders: true } },
          { kind: 'check', h: 'Two numbers add up to 50 and differ by 8. What is the difference of their squares?', opts: ['64', '400', '2,436', '58'], ans: 1, trap: 0,
            trapWhy: '64 is 8², the square of the difference. The question asks for the difference of the squares: a² − b².',
            work: [
              [R`a + b = 50,\;\; a - b = 8`, 'Call the larger number a and the smaller number b.'],
              [R`a = (50 + 8) \div 2 = 29`, 'Add the gap to the sum, then halve. You saw this with the bars.'],
              [R`b = (50 - 8) \div 2 = 21`, 'Take the gap away from the sum, then halve.'],
              [R`a^2 - b^2 = 841 - 441`, '29 × 29 = 841. 21 × 21 = 441.'],
              [R`= \boxed{400}`, ''],
              R`Shortcut: $a^2 - b^2 = (a + b)(a - b) = 50 \times 8 = 400$. You do not need the two numbers.`,
            ], w: { type: 'nubars', sum: 50, diff: 8, start: 'plus' } },
          { kind: 'recap', h: 'In one line', lines: [
            'Undo the steps in reverse order. Do the same thing to both sides.',
            R`Sum S and gap D: larger $= \dfrac{S + D}{2}$, smaller $= \dfrac{S - D}{2}$.`,
            R`$(a + b)^2 = a^2 + 2ab + b^2$ and $(a - b)^2 = a^2 - 2ab + b^2$.`,
            R`$a^2 - b^2 = (a + b)(a - b)$ and $a^2 + b^2 = (a + b)^2 - 2ab$.`] },
        ],
      },
      {
        id: 'patterns', title: 'Number patterns and unit digits', line: 'Sum of equal steps = <em>number of terms × middle term</em>. Last digits of powers <em>repeat</em>.',
        say: 'Write 1 + 2 + … + 10 forwards and backwards. Each pair makes 11, so the sum is 10 × 11 ÷ 2 = 55. The last digit of 7, 7², 7³ … repeats every 4 powers: 7, 9, 3, 1.',
        preview: { type: 'nubars', mode: 'stairs', a: 1, d: 1, n: 10 },
        screens: [
          { kind: 'explore', h: 'Two copies of a staircase make a rectangle.', say: 'The green columns are 1, 2, 3 … n. The blue copy sits upside down on top. Now every column holds n + 1. Move the slider.',
            w: { type: 'nubars', mode: 'stairs', a: 1, d: 1, n: 10, slider: true, max: 15 } },
          { kind: 'check', h: 'What is 1 + 2 + 3 + … + 40?', opts: ['1,600', '1,640', '800', '820'], ans: 3, trap: 1,
            trapWhy: '1,640 is 40 × 41: that is two copies of the staircase. Halve it.',
            work: [
              [R`n = 40`, 'There are 40 terms: 1 to 40.'],
              [R`\text{First} + \text{last} = 1 + 40 = 41`, 'Each pair (1 and 40, 2 and 39 …) makes 41.'],
              [R`\text{Two copies} = 40 \times 41 = 1640`, '40 columns, each holding 41.'],
              [R`\text{Sum} = 1640 \div 2 = \boxed{820}`, 'Two copies, so halve.'],
              R`Rule: $1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$. Or: sum = number of terms × average term $= 40 \times 20.5 = 820$ (see Averages).`,
            ] },
          { kind: 'explore', h: 'The last digit of a power goes round a cycle.', say: 'Pick a base and move the power. Only the last digit matters. Divide the power by the length of the cycle and use the remainder.',
            w: { type: 'nucycle', base: 7, n: 45 } },
          { kind: 'check', h: 'What is the unit digit of 3⁴⁰?', opts: ['3', '9', '1', '7'], ans: 2, trap: 0,
            trapWhy: 'Remainder 0 does not point to the first digit. It means the power ends a full cycle, so it lands on the last digit, 1.',
            work: [
              [R`3^1 = 3,\;\; 3^2 = 9`, 'Find the last digits of the first few powers.'],
              [R`3^3 = 27,\;\; 3^4 = 81`, ''],
              [R`\text{Cycle: } 3, 9, 7, 1`, 'The last digit repeats every 4 powers.'],
              [R`40 \div 4 = 10 \text{ rem } 0`, 'Divide the power by 4, the length of the cycle.'],
              [R`\text{rem } 0 \;\Rightarrow\; 4\text{th digit}`, 'Remainder 0 means the end of a full cycle.'],
              [R`\text{Unit digit} = \boxed{1}`, ''],
              R`Check: $3^{40} = (3^4)^{10} = 81^{10}$. Every power of a number that ends in 1 ends in 1.`,
            ], w: { type: 'nucycle', base: 3, n: 40 } },
          { kind: 'recap', h: 'In one line', lines: [
            R`$1 + 2 + \dots + n = \dfrac{n(n + 1)}{2}$. The first $n$ odd numbers add up to $n^2$.`,
            R`Equal steps (an AP): sum $= \dfrac{n}{2}(\text{first} + \text{last})$.`,
            R`Number of terms $= \dfrac{\text{last} - \text{first}}{\text{step}} + 1$.`,
            'Last digits: 2 → 2, 4, 8, 6. 3 → 3, 9, 7, 1. 7 → 7, 9, 3, 1. 8 → 8, 4, 2, 6. 4 → 4, 6. 9 → 9, 1. 0, 1, 5, 6 stay the same.',
            'Divide the power by the cycle length. Remainder 0 means the last digit of the cycle.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'bells', title: 'Together again: the LCM',
        q: 'Three bells ring every 9, 12 and 15 minutes. They ring together at 7:00 a.m. How many times do they ring together from 7:00 a.m. to 7:00 p.m., counting both of these times?',
        opts: ['4', '5', '6', '20'], ans: 1, trap: 0,
        trapWhy: '4 counts the gaps between the meetings. The first meeting at 7:00 a.m. also counts, so there is one more.',
        steps: [
          { h: 'Find when they meet again', work: [
            [R`9 = 3 \times 3`, ''],
            [R`12 = 2 \times 2 \times 3`, ''],
            [R`15 = 3 \times 5`, ''],
            [R`\text{LCM} = 2 \times 2 \times 3 \times 3 \times 5`, 'Every block, each the most times it appears in one number: two 2s, two 3s, one 5.'],
            [R`= 180 \text{ min} = 3 \text{ hours}`, '180 ÷ 60 = 3.'],
          ], w: { type: 'nublocks', nums: [9, 12, 15], show: 'lcm' } },
          { h: 'Count the meetings', work: [
            [R`7 \text{ a.m. to } 7 \text{ p.m.} = 12 \text{ h}`, ''],
            [R`\text{Gaps} = 12 \div 3 = 4`, 'They meet every 3 hours.'],
            [R`\text{Meetings} = 4 + 1 = \boxed{5}`, 'Count the start too. 4 gaps have 5 ends, like posts in a fence.'],
            'The times are 7:00, 10:00, 1:00, 4:00 and 7:00.',
          ], w: { type: 'chain', steps: [['7:00', 'a.m.'], ['+ 3 h', ''], ['10:00', 'a.m.'], ['+ 3 h', ''], ['1:00', 'p.m.'], ['+ 3 h', ''], ['4:00', 'p.m.'], ['+ 3 h', ''], ['7:00', 'p.m.']] } },
        ],
        idea: 'Things that repeat meet again after the LCM of their gaps.', shortcut: R`\text{Meetings} = \dfrac{\text{time span}}{\text{LCM}} + 1`,
        trapNote: 'Count the first meeting too. Use the LCM of all the numbers, not of two of them.',
      },
      {
        id: 'tiles', title: 'Largest tile: the HCF',
        q: 'A floor is 5 m 40 cm long and 4 m 20 cm wide. You cover it with square tiles of one size and cut no tile. What is the least number of tiles needed?',
        opts: ['252', '60', '63', '2,268'], ans: 2, trap: 1,
        trapWhy: '60 cm is the side of the largest tile. The question asks for the number of tiles.',
        steps: [
          { h: 'Find the largest tile side', work: [
            [R`540 \text{ cm and } 420 \text{ cm}`, 'Change both lengths to cm. 1 m = 100 cm.'],
            'Fewest tiles means the largest tile. Its side must divide both 540 and 420. So find the HCF.',
            [R`540 = 2 \times 2 \times 3 \times 3 \times 3 \times 5`, ''],
            [R`420 = 2 \times 2 \times 3 \times 5 \times 7`, ''],
            [R`\text{HCF} = 2 \times 2 \times 3 \times 5 = 60`, 'Shared blocks: two 2s, one 3 and one 5.'],
          ], w: { type: 'nublocks', nums: [540, 420], show: 'hcf' } },
          { h: 'Count the tiles', work: [
            [R`\text{Length: } 540 \div 60 = 9`, '9 tiles fit along the length.'],
            [R`\text{Width: } 420 \div 60 = 7`, '7 tiles fit along the width.'],
            [R`\text{Tiles} = 9 \times 7 = \boxed{63}`, 'Rows × columns.'],
            [R`9 \times 60 = 540,\;\; 7 \times 60 = 420 \;\checkmark`, 'Check: the tiles fill the floor exactly.'],
          ] },
        ],
        idea: 'Cutting into the largest equal pieces uses the HCF.', shortcut: R`\text{Tiles} = \dfrac{L}{\text{HCF}} \times \dfrac{B}{\text{HCF}}`,
        trapNote: 'Read what is asked: the tile side (the HCF) or the number of tiles.',
      },
      {
        id: 'add-subtract', title: 'Two equations: add, then take away',
        q: 'Two pens and three notebooks cost ₹110. Three pens and two notebooks cost ₹100. What is the cost of one notebook?',
        opts: ['₹26', '₹42', '₹16', '₹20'], ans: 0, trap: 1,
        trapWhy: '₹42 is the cost of one pen and one notebook together. You still have to split it.',
        steps: [
          { h: 'Add the two facts', work: [
            [R`2p + 3n = 110`, 'Let a pen cost p rupees and a notebook n rupees.'],
            [R`3p + 2n = 100`, ''],
            [R`5p + 5n = 210`, 'Add the two lines: 2p + 3p = 5p and 3n + 2n = 5n.'],
            [R`p + n = 42`, 'Divide both sides by 5.'],
          ] },
          { h: 'Take one fact from the other', work: [
            [R`n - p = 110 - 100 = 10`, 'Take the second line from the first: 3n − 2n = n and 2p − 3p = −p.'],
            [R`n + p = 42,\;\; n - p = 10`, 'Now you have a sum and a gap.'],
            [R`n = (42 + 10) \div 2 = \boxed{26}`, 'Larger = (sum + gap) ÷ 2.'],
            [R`p = 42 - 26 = 16`, 'A pen costs ₹16.'],
            [R`2 \times 16 + 3 \times 26 = 110 \;\checkmark`, 'Check: 32 + 78 = 110.'],
            [R`3 \times 16 + 2 \times 26 = 100 \;\checkmark`, '48 + 52 = 100.'],
          ], w: { type: 'nubars', sum: 42, diff: 10, names: ['Notebook', 'Pen'], unit: '₹', start: 'plus' } },
        ],
        idea: 'When two equations swap their numbers, add them to get the sum and take them away to get the gap.', shortcut: R`p + n = \dfrac{110 + 100}{5},\;\; n - p = 110 - 100`,
        trapNote: 'p + n is not the answer. Split the sum with the gap.',
      },
      {
        id: 'unit-digit', title: 'Unit digit of a product of powers',
        q: 'What is the unit digit of 7⁹⁵ × 3⁵⁸?',
        opts: ['3', '9', '1', '7'], ans: 3, trap: 0,
        trapWhy: '3 is the unit digit of 7⁹⁵ alone. You must still multiply it by the unit digit of 3⁵⁸.',
        steps: [
          { h: 'The last digit of 7⁹⁵', work: [
            [R`\text{Cycle of } 7:\; 7, 9, 3, 1`, '7² = 49, 7³ = 343, 7⁴ = 2,401.'],
            [R`95 \div 4 = 23 \text{ rem } 3`, '4 × 23 = 92, and 95 − 92 = 3.'],
            [R`\text{3rd digit} = 3`, 'So 7⁹⁵ ends in 3.'],
          ], w: { type: 'nucycle', base: 7, n: 95, max: 100 } },
          { h: 'The last digit of 3⁵⁸', work: [
            [R`\text{Cycle of } 3:\; 3, 9, 7, 1`, '3² = 9, 3³ = 27, 3⁴ = 81.'],
            [R`58 \div 4 = 14 \text{ rem } 2`, '4 × 14 = 56, and 58 − 56 = 2.'],
            [R`\text{2nd digit} = 9`, 'So 3⁵⁸ ends in 9.'],
          ], w: { type: 'nucycle', base: 3, n: 58, max: 100 } },
          { h: 'Multiply the last digits', work: [
            [R`3 \times 9 = 27`, 'Only the last digits decide the last digit of a product.'],
            [R`\text{Unit digit} = \boxed{7}`, 'The last digit of 27.'],
          ] },
        ],
        idea: 'Only last digits matter. Find each one from its cycle, then multiply.', shortcut: R`a^n \to a^r,\;\; r = \text{rem}(n \div 4),\; 0 \to 4`,
        trapNote: 'Find the last digit of each power, then multiply them. Remainder 0 means the last digit of the cycle.',
      },
      {
        id: 'ap-sum', title: 'Sum of equal steps (an AP)',
        q: 'What is the sum of all the multiples of 6 between 100 and 200?',
        opts: ['2,400', '2,550', '2,700', '2,448'], ans: 1, trap: 0,
        trapWhy: '2,400 uses 16 terms. (198 − 102) ÷ 6 = 16 counts the gaps. The number of terms is one more: 17.',
        steps: [
          { h: 'Find the first term, the last term and the count', work: [
            [R`\text{First} = 102`, '100 ÷ 6 = 16 rem 4. So the next multiple is 6 × 17 = 102.'],
            [R`\text{Last} = 198`, '200 ÷ 6 = 33 rem 2. So the last multiple is 6 × 33 = 198.'],
            [R`\dfrac{198 - 102}{6} = \dfrac{96}{6} = 16`, 'This counts the steps (the gaps) between the terms.'],
            [R`n = 16 + 1 = 17`, 'Terms = gaps + 1. Small check: 2, 4, 6 has 2 gaps and 3 terms.'],
          ] },
          { h: 'Pair the first and the last', work: [
            [R`102 + 198 = 300`, 'Every pair (102 + 198, 108 + 192 …) makes 300.'],
            [R`\text{Average term} = 300 \div 2 = 150`, 'With equal steps, the average is the middle: (first + last) ÷ 2.'],
            [R`\text{Sum} = 17 \times 150 = \boxed{2550}`, 'Sum = number of terms × average.'],
          ], w: { type: 'nubars', mode: 'stairs', a: 102, d: 6, n: 17 } },
        ],
        idea: 'With equal steps, the average term is (first + last) ÷ 2. Sum = count × average.', shortcut: R`S = \dfrac{n}{2}(\text{first} + \text{last})`,
        trapNote: R`Count the terms with $\dfrac{\text{last} - \text{first}}{d} + 1$. Do not forget the $+1$.`,
      },
    ],
    practice: [
      { q: 'How many factors (divisors) does 180 have, counting 1 and 180?', opts: ['4', '18', '12', '9'], ans: 1, trap: 0,
        trapWhy: '4 multiplies the powers: 2 × 2 × 1. But each power can also be 0, so add 1 to each power first.', work: [
          [R`180 = 2 \times 2 \times 3 \times 3 \times 5`, '180 ÷ 2 = 90, ÷ 2 = 45, ÷ 3 = 15, ÷ 3 = 5.'],
          [R`= 2^2 \times 3^2 \times 5^1`, 'Count the blocks of each prime.'],
          'A factor takes 0, 1 or 2 blocks of 2 (3 choices), 0, 1 or 2 blocks of 3 (3 choices), and 0 or 1 block of 5 (2 choices).',
          [R`(2 + 1)(2 + 1)(1 + 1)`, 'Add 1 to each power, then multiply.'],
          [R`= 3 \times 3 \times 2 = \boxed{18}`, ''],
        ], w: { type: 'nublocks', n: 180, tests: false } },
      { ref: 'p1-2013-06-I-q019', trap: 0, trapWhy: '18 is the 6th multiple of 3. But the question wants only the odd multiples: 3, 9, 15 …', work: [
        'An odd multiple of 3 is 3 × an odd number: 3 × 1, 3 × 3, 3 × 5 …',
        [R`3,\; 9,\; 15,\; 21,\; 27,\; 33`, 'They go up in equal steps of 6.'],
        [R`6\text{th} = 3 + (6 - 1) \times 6`, 'nth term = first + (n − 1) × step.'],
        [R`= 3 + 30 = \boxed{33}`, ''],
        [R`33 = 3 \times 11 \;\checkmark`, 'Check: 33 is odd, divides by 3, and is below 45.'],
      ] },
      { q: 'Which of these numbers divides exactly by 24?', opts: ['3,612', '1,350', '5,420', '2,184'], ans: 3, trap: 0,
        trapWhy: '3,612 divides by 4 and by 6. But 4 and 6 share a block of 2, so that is not enough for 24. Test 3 and 8: 612 ÷ 8 is not whole.', work: [
          [R`24 = 3 \times 8`, '3 and 8 share no block. So test 3 and 8.'],
          [R`3612:\; 612 \div 8 = 76.5`, 'Last three digits. Not whole, so 8 does not divide it.'],
          [R`1350:\; \text{last two digits } 50`, '50 does not divide by 4. So 8 does not divide it either.'],
          [R`5420:\; 5 + 4 + 2 + 0 = 11`, '11 does not divide by 3.'],
          [R`2184:\; 184 \div 8 = 23`, '8 divides the last three digits.'],
          [R`2 + 1 + 8 + 4 = 15`, '15 divides by 3.'],
          [R`\boxed{2184} = 24 \times 91 \;\checkmark`, ''],
        ], w: { type: 'nublocks', n: 2184 } },
      { q: 'The HCF of two numbers is 12 and their LCM is 360. One of the numbers is 72. What is the other number?', opts: ['30', '120', '60', '72'], ans: 2, trap: 0,
        trapWhy: '30 is LCM ÷ HCF. The rule is HCF × LCM = the product of the two numbers.', work: [
          [R`\text{HCF} \times \text{LCM} = a \times b`, 'This is true for two numbers.'],
          [R`12 \times 360 = 72 \times b`, ''],
          [R`b = \dfrac{12 \times 360}{72}`, 'Divide both sides by 72.'],
          [R`= \dfrac{360}{6} = \boxed{60}`, '72 ÷ 12 = 6. So cancel 12 against 72.'],
          [R`72 = 2^3 \times 3^2,\;\; 60 = 2^2 \times 3 \times 5`, ''],
          [R`\text{HCF} = 2^2 \times 3 = 12 \;\checkmark`, 'Check: the shared blocks.'],
        ], w: { type: 'nublocks', nums: [72, 60], show: 'lcm' } },
      { ref: 'p1-2014-06-I-q007', trap: 3, trapWhy: '29 looks hard to make, but 7 + 7 + 7 + 8 = 29.', work: [
        'Test each option. Try to build it from 7, 8 and 10.',
        [R`20 = 10 + 10`, 'Can be made.'],
        [R`23 = 7 + 8 + 8`, 'Can be made.'],
        [R`29 = 7 + 7 + 7 + 8`, 'Can be made.'],
        [R`19 - 10 = 9`, 'Start with 10: 9 cannot be made from 7, 8 and 10.'],
        [R`19 - 8 = 11`, 'Start with 8: 11 cannot be made (11 − 7 = 4, 11 − 8 = 3, 11 − 10 = 1).'],
        [R`19 - 7 = 12`, 'Start with 7: 12 cannot be made (12 − 7 = 5, 12 − 8 = 4, 12 − 10 = 2).'],
        [R`\boxed{19} \text{ cannot be made}`, 'Every way to start fails.'],
      ] },
      { q: 'What is the smallest number that leaves a remainder of 4 when it is divided by 6, by 9 and by 15?', opts: ['86', '94', '90', '274'], ans: 1, trap: 2,
        trapWhy: '90 divides exactly by 6, 9 and 15. It leaves remainder 0, not 4. Add the 4.', work: [
          [R`6 = 2 \times 3,\;\; 9 = 3 \times 3`, ''],
          [R`15 = 3 \times 5`, ''],
          [R`\text{LCM} = 2 \times 3 \times 3 \times 5 = 90`, 'The smallest number that all three divide.'],
          [R`90 + 4 = \boxed{94}`, 'Add the remainder. 4 is less than 6, 9 and 15, so each division leaves 4.'],
          [R`94 = 6 \times 15 + 4 = 9 \times 10 + 4`, 'Check each division.'],
          [R`94 = 15 \times 6 + 4 \;\checkmark`, ''],
        ], w: { type: 'nublocks', nums: [6, 9, 15], show: 'lcm' } },
      { q: 'What is the value of 64<sup>2/3</sup> ÷ 2<sup>−2</sup>?', opts: ['64', '4', '16', '256'], ans: 0, trap: 1,
        trapWhy: '4 multiplies by 2⁻² instead of dividing. Dividing by 2⁻² = ¼ means multiplying by 4.', work: [
          [R`64^{2/3} = \left(\sqrt[3]{64}\right)^2`, 'The bottom of the power (3) is the root. The top (2) is the power.'],
          [R`= 4^2 = 16`, '4 × 4 × 4 = 64, so the cube root of 64 is 4.'],
          [R`2^{-2} = \dfrac{1}{2^2} = \dfrac{1}{4}`, 'A minus power means "1 over".'],
          [R`16 \div \dfrac{1}{4} = 16 \times 4 = \boxed{64}`, 'Dividing by ¼ is the same as multiplying by 4.'],
          R`Same-base way: $64 = 2^6$, so $64^{2/3} = 2^4$, and $2^4 \div 2^{-2} = 2^{4 + 2} = 2^6 = 64$.`,
        ] },
      { ref: 'p1-2013-09-I-q012', trap: 3, trapWhy: '256 is about 30 × ₹8.50 = ₹255. ₹8.50 is 204 ÷ 24, as if every km cost the same. But each fare has a fixed part.', work: [
        [R`F + 16r = 156`, 'Let the fixed charge be F and the rate be r rupees a km.'],
        [R`F + 24r = 204`, ''],
        [R`8r = 204 - 156 = 48`, 'Take the first line from the second. F cancels.'],
        [R`r = 48 \div 8 = 6`, '₹6 a km.'],
        [R`F = 156 - 16 \times 6 = 60`, '16 × 6 = 96, and 156 − 96 = 60.'],
        [R`30 \text{ km: } 60 + 30 \times 6`, ''],
        [R`= 60 + 180 = \boxed{240}`, ''],
        [R`60 + 24 \times 6 = 204 \;\checkmark`, 'Check with the second fare.'],
      ] },
      { q: 'If a + b = 12 and ab = 32, what is a² + b²?', opts: ['112', '144', '80', '208'], ans: 2, trap: 0,
        trapWhy: '112 takes away ab only once. (a + b)² has 2ab in it, so take away 2ab = 64.', work: [
          [R`(a + b)^2 = a^2 + 2ab + b^2`, ''],
          [R`a^2 + b^2 = (a + b)^2 - 2ab`, 'Take 2ab from both sides.'],
          [R`= 12^2 - 2 \times 32`, ''],
          [R`= 144 - 64 = \boxed{80}`, ''],
          R`Check: the numbers are 4 and 8, because $4 + 8 = 12$ and $4 \times 8 = 32$. Then $16 + 64 = 80$.`,
        ] },
      { ref: 'p1-2013-12-I-q039', trap: 2, trapWhy: '3 apples cost ₹21. The ₹17 left does not buy a whole number of mangoes (17 ÷ 5 = 3.4).', work: [
        [R`7a + 5m = 38`, 'a apples and m mangoes use all ₹38. Both are whole numbers, at least 1.'],
        [R`a = 1:\; 38 - 7 = 31`, '31 ÷ 5 is not whole.'],
        [R`a = 2:\; 38 - 14 = 24`, '24 ÷ 5 is not whole.'],
        [R`a = 3:\; 38 - 21 = 17`, '17 ÷ 5 is not whole.'],
        [R`a = 4:\; 38 - 28 = 10`, '10 ÷ 5 = 2 mangoes. This works.'],
        [R`a = \boxed{4}`, '5 apples cost ₹35 and leave ₹3: not enough for a mango.'],
        R`Short way: $38 - 7a$ must be a multiple of 5, so $7a$ must end in 3 or 8. $7 \times 4 = 28$.`,
      ] },
      { q: 'A two-digit number is 4 times the sum of its digits. If you add 18 to it, the two digits change places. What is the number?', opts: ['42', '36', '12', '24'], ans: 3, trap: 0,
        trapWhy: '42 is the number after you add 18. The question asks for the number before.', work: [
          [R`\text{Number} = 10x + y`, 'x is the tens digit and y is the units digit.'],
          [R`10x + y = 4(x + y)`, '4 times the sum of the digits.'],
          [R`10x + y = 4x + 4y`, 'Open the bracket.'],
          [R`6x = 3y \;\Rightarrow\; y = 2x`, 'Take 4x and y from both sides. Then divide by 3.'],
          [R`(10y + x) - (10x + y) = 18`, 'The reversed number is 18 more.'],
          [R`9y - 9x = 18`, '10y − y = 9y and x − 10x = −9x.'],
          [R`y - x = 2`, 'Divide both sides by 9.'],
          [R`2x - x = 2 \;\Rightarrow\; x = 2`, 'Put y = 2x.'],
          [R`y = 4,\;\; \text{number} = \boxed{24}`, ''],
          [R`24 = 4 \times 6,\;\; 24 + 18 = 42 \;\checkmark`, 'Check: 2 + 4 = 6, and 42 is 24 reversed.'],
        ] },
      { q: 'What is the sum 1 + 3 + 5 + … + 49?', opts: ['625', '1,225', '576', '650'], ans: 0, trap: 1,
        trapWhy: '1,225 is 1 + 2 + 3 + … + 49, all the numbers. Here you add only the odd ones.', work: [
          [R`n = \dfrac{49 - 1}{2} + 1 = 25`, 'Count the terms: steps of 2 from 1 to 49, plus 1.'],
          [R`\text{First} + \text{last} = 1 + 49 = 50`, ''],
          [R`\text{Sum} = \dfrac{25}{2} \times 50`, 'Sum = n ÷ 2 × (first + last).'],
          [R`= 25 \times 25 = \boxed{625}`, '50 ÷ 2 = 25.'],
          R`Shortcut: the first n odd numbers add up to $n^2$. Here $25^2 = 625$.`,
        ], w: { type: 'nubars', mode: 'stairs', a: 1, d: 2, n: 25 } },
    ],
    sheet: [
      ['Numbers', R`Natural: 1, 2, 3 … Whole: add 0. Rational: $\dfrac{p}{q}$; $\sqrt{2}$ and $\pi$ are irrational. 1 is not prime. 2 is the only even prime.`],
      ['Divisibility', '2, 5: last digit. 4: last 2 digits. 8: last 3 digits. 3, 9: digit sum. 11: alternate sums differ by a multiple of 11 (0, 11, 22 …). 6 = 2 and 3. 24 = 3 and 8.'],
      ['Primes, factors', R`Test the primes up to $\sqrt{n}$. $n = p^a q^b$ has $(a + 1)(b + 1)$ factors.`],
      ['HCF, LCM', R`HCF: shared blocks. LCM: all blocks. Two numbers: $\text{HCF} \times \text{LCM} = a \times b$. Largest tile: HCF. Together again: LCM. Same remainder r: LCM + r.`],
      ['Powers, roots', R`$a^m a^n = a^{m+n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$, $a^{-n} = \dfrac{1}{a^n}$. Roots: pairs (√) or threes (∛) of blocks. $\sqrt{a} + \sqrt{b} \ne \sqrt{a + b}$.`],
      ['Equations', R`Undo the steps in reverse. Sum S, gap D: larger $= \dfrac{S + D}{2}$. Swapped numbers: add, then take away. Two digits: $10x + y$.`],
      ['Identities', R`$(a \pm b)^2 = a^2 \pm 2ab + b^2$. $a^2 - b^2 = (a + b)(a - b)$. $a^2 + b^2 = (a + b)^2 - 2ab$.`],
      ['Sums, last digits', R`$1 + \dots + n = \dfrac{n(n + 1)}{2}$. Odd numbers: $n^2$. AP: $\dfrac{n}{2}(\text{first} + \text{last})$, $n = \dfrac{\text{last} - \text{first}}{d} + 1$. Last digits: cycles of 4; remainder 0 → 4th.`],
    ],
  });
})();
