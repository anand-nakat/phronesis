/* Learn chapter: Time and work */
(() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const near = (x) => Math.abs(x - Math.round(x)) < 1e-9;
  // 4.5 -> "4 ½" (HTML); 6.666 -> "6 ⅔"
  const mixed = (x) => {
    if (near(x)) return String(Math.round(x));
    const w = Math.floor(x + 1e-9), f = x - w;
    for (const d of [2, 3, 4, 5, 6, 7, 8, 9, 10, 12]) {
      const n = Math.round(f * d);
      if (n > 0 && n < d && Math.abs(f * d - n) < 1e-6) { const g = gcd(n, d); return (w ? w + ' ' : '') + F(n / g, d / g); }
    }
    return String(r2(x));
  };
  const units = (x) => `${mixed(x)} unit${near(x) && Math.round(x) === 1 ? '' : 's'}`;
  const many = (x, word) => `${mixed(x)} ${word}${near(x) && Math.round(x) === 1 ? '' : 's'}`;
  const names = (list) => (list.length < 3 ? list.join(' and ') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1]);
  const ratio = (ws) => {
    const ints = ws.map((w) => Math.round(w)), g = ints.reduce((a, b) => gcd(a, b));
    return ints.join(' : ') + (g > 1 ? ' = ' + ints.map((x) => x / g).join(' : ') : '');
  };
  const slider = (lab, val) => `<label class="ln-wk-sl">${lab} <b class="lt"></b><input class="ln-slider" type="range" min="0" step="1" value="${val}" aria-label="${lab}"></label>`;

  // a job split into LCM units; blocks fill day by day, one colour for each worker
  LW.wkJob = function (root, o) {
    const N = o.units, per = o.per || 'day';
    const P = o.people.map((p, i) => ({ n: p.n, d: p.d, r: p.r ?? N / p.d, c: 'c' + i }));
    const all = P.map((_, i) => i);
    const modes = o.seg ? [...P.map((p, i) => ['p' + i, esc(p.n)]), ['all', 'Together']] : null;
    let mode = o.mode || 'all';
    const plan = () => (modes ? (mode === 'all' ? [{ who: all }] : [{ who: [+mode.slice(1)] }]) : o.plan || [{ who: all }]);
    const sim = (pl) => {
      let done = 0, t = 0;
      const days = [], phases = [];
      for (let k = 0; k < pl.length && done < N - 1e-9; k++) {
        const ph = pl[k], rate = ph.who.reduce((s, i) => s + P[i].r, 0), lim = ph.days ?? Infinity, from = done, t0 = t;
        for (let j = 0; j < lim && done < N - 1e-9 && t < 500; j++) {
          const f = Math.min(1, (N - done) / rate);
          days.push({ who: ph.who, f, start: done });
          done += rate * f; t += f;
        }
        phases.push({ who: ph.who, rate, time: t - t0, work: done - from });
      }
      return { fin: t, days, phases };
    };
    const cols = N <= 16 ? N : [15, 14, 13, 12, 11, 10, 9, 8].find((c) => N % c === 0) || 12;
    root.innerHTML = `<div class="ln-wk">${modes ? `<div class="ln-seg">${modes.map(([k, t]) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>` : ''}
      <div class="ln-wk-key">${P.map((p) => `<span><i class="${p.c}"></i>${esc(p.n)}${p.d ? `: alone ${many(p.d, per)}` : ''} → <b>${units(p.r)} a ${per}</b></span>`).join('')}</div>
      <div class="ln-wk-job" style="grid-template-columns:repeat(${cols},minmax(0,1fr));max-width:${cols * 34}px">${'<i></i>'.repeat(N)}</div>
      ${slider(cap(per), o.day ?? 0)}<p class="ln-res"></p><div class="ln-formula"></div></div>`;
    const sl = $('.ln-slider', root), cells = root.querySelectorAll('.ln-wk-job i');
    let S = null;
    const draw = () => {
      const t = +sl.value, last = Math.min(t, S.days.length), work = P.map(() => 0);
      $('.lt', root).textContent = t;
      // owner of each block: the worker whose share covers the block's middle
      const own = new Array(N).fill(null), dayOf = new Array(N).fill(0);
      S.days.forEach((dd, j) => {
        let pos = dd.start;
        dd.who.forEach((i) => {
          const add = P[i].r * dd.f;
          for (let b = Math.ceil(pos - 0.5 + 1e-9); b + 0.5 < pos + add + 1e-9 && b < N; b++) if (b >= 0) { own[b] = i; dayOf[b] = j + 1; }
          pos += add;
          if (j < last) work[i] += add;
        });
      });
      let seen = 0;
      cells.forEach((c, b) => {
        const on = own[b] != null && dayOf[b] <= last;
        c.className = on ? P[own[b]].c : '';
        c.textContent = on && dayOf[b] !== seen ? dayOf[b] : '';
        if (on) seen = dayOf[b];
      });
      const done = work.reduce((a, b) => a + b, 0), fin = done >= N - 1e-9, res = $('.ln-res', root);
      const parts = P.map((p, i) => [p.n, work[i]]).filter((x) => x[1] > 1e-9);
      if (!t) res.innerHTML = `Nothing is done yet. The whole job is <b>${N} units</b>.`;
      else if (!fin) res.innerHTML = `After ${many(t, per)}: ${parts.map(([n, w]) => `${esc(n)} ${mixed(w)}`).join(' + ')} = <b>${mixed(done)} of ${N} units</b>. Left: ${units(N - done)}.`;
      else res.innerHTML = `The job is done in <b>${many(S.fin, per)}</b>. ${parts.length > 1 ? names(parts.map(([n, w], k) => (k ? `${esc(n)} ${mixed(w)}` : `${esc(n)} did ${units(w)}`))) + '.' : ''}`;
      const ph = S.phases, rateTxt = (p) => (p.who.length > 1 ? `${p.who.map((i) => mixed(P[i].r)).join(' + ')} = ${mixed(p.rate)}` : mixed(p.rate));
      let fm;
      if (ph.length === 1) fm = `Rate = <b>${rateTxt(ph[0])} unit${near(ph[0].rate) && Math.round(ph[0].rate) === 1 ? '' : 's'} a ${per}</b>. Time = ${N} ÷ ${mixed(ph[0].rate)} = <b>${many(S.fin, per)}</b>.`;
      else {
        fm = ph.map((p, k) => {
          const who = names(p.who.map((i) => esc(P[i].n)));
          return k < ph.length - 1
            ? `${k ? 'Next' : 'First'} ${many(p.time, per)}: ${who}, ${rateTxt(p)} a ${per} → ${units(p.work)}.`
            : `Then ${who}: ${mixed(p.work)} ÷ ${mixed(p.rate)} = ${many(p.time, per)}.`;
        }).join('<br>') + ` Total: <b>${many(S.fin, per)}</b>.`;
      }
      if (o.pay) {
        fm += fin
          ? `<br>Pay ${inr(o.pay)} in the ratio of work done, ${ratio(work)}. ${P.map((p, i) => `${esc(p.n)} <b>${inr(Math.round((o.pay * work[i]) / N))}</b>`).join(', ')}.`
          : `<br>The pay of ${inr(o.pay)} is shared at the end, in the ratio of the work done.`;
      }
      $('.ln-formula', root).innerHTML = fm;
    };
    const setPlan = (keep) => {
      S = sim(plan());
      sl.max = Math.ceil(S.fin - 1e-9);
      sl.value = keep ? Math.min(+sl.value, +sl.max) : sl.max;
      root.querySelectorAll('.ln-seg button').forEach((b) => b.classList.toggle('on', b.dataset.k === mode));
      draw();
    };
    root.querySelectorAll('.ln-seg button').forEach((b) => (b.onclick = () => { mode = b.dataset.k; setPlan(false); }));
    sl.oninput = draw;
    setPlan(true);
  };

  // a tank with filling pipes on top and outlets at the side; tap a pipe to close it
  LW.wkTank = function (root, o) {
    const C = o.cap, P = o.pipes.map((p) => ({ ...p, r: (C / p.h) * (p.out ? -1 : 1), on: p.on !== false }));
    root.innerHTML = `<div class="ln-wk"><div class="ln-wk-pipes">${P.map((p, i) => `<button type="button" class="${p.out ? 'out' : 'in'}" data-i="${i}">
        <b>${esc(p.n)}</b><span>${p.out ? 'empties' : 'fills'} in ${p.h} h</span><em>${p.out ? '−' : '+'}${mixed(Math.abs(p.r))} an hour</em></button>`).join('')}</div>
      <p class="ln-wk-cap">Tap a pipe to close it or open it.</p>
      <svg class="ln-wk-svg" viewBox="0 0 340 204" role="img" aria-label="Tank"></svg>
      ${slider('Time', o.t ?? 0)}<p class="ln-res"></p><div class="ln-formula"></div></div>`;
    const sl = $('.ln-slider', root), svg = $('svg', root), start = o.full ? C : 0;
    const net = () => P.reduce((s, p) => s + (p.on ? p.r : 0), 0);
    const endT = () => { const n = net(); return !o.full && n > 1e-9 ? C / n : o.full && n < -1e-9 ? C / -n : null; };
    const draw = () => {
      const t = +sl.value, n = net(), e = endT(), lev = Math.max(0, Math.min(C, start + n * t));
      $('.lt', root).textContent = t + ' h';
      const X0 = 120, X1 = 250, Y0 = 44, Y1 = 178, H = Y1 - Y0, wy = Y1 - (H * lev) / C;
      const ins = P.filter((p) => !p.out), outs = P.filter((p) => p.out);
      let s = `<rect class="body" x="${X0}" y="${Y0}" width="${X1 - X0}" height="${H}"/>`;
      if (lev > 0) s += `<rect class="water" x="${X0}" y="${wy}" width="${X1 - X0}" height="${Y1 - wy}"/>`;
      s += `<path class="wall" d="M${X0} ${Y0 - 4}V${Y1}H${X1}V${Y0 - 4}"/>`;
      [0, 0.5, 1].forEach((k) => {
        const y = Y1 - H * k;
        s += `<line class="tick" x1="${X0 - 8}" y1="${y}" x2="${X0}" y2="${y}"/><text x="${X0 - 12}" y="${y + 4}" text-anchor="end">${r2(C * k)}${k === 1 ? ' units' : ''}</text>`;
      });
      ins.forEach((p, j) => {
        const x = X0 + ((j + 1) * (X1 - X0)) / (ins.length + 1), cl = p.on ? '' : ' off';
        s += `<text class="${p.on ? 'ac' : 'mu'}" x="${x}" y="13" text-anchor="middle">${esc(p.n)} ${p.on ? '+' + mixed(p.r) : 'off'}</text>
          <line class="pipe in${cl}" x1="${x}" y1="20" x2="${x}" y2="${Y0 + 2}"/>`;
        if (p.on && (lev < C - 1e-9 || n <= 0)) s += `<line class="flow" x1="${x}" y1="${Y0 + 6}" x2="${x}" y2="${Math.max(Y0 + 10, wy - 2)}"/>`;
      });
      outs.forEach((p, j) => {
        const y = Y1 - 14 - j * 34, cl = p.on ? '' : ' off';
        s += `<line class="pipe out${cl}" x1="${X1 - 2}" y1="${y}" x2="${X1 + 46}" y2="${y}"/>
          ${p.on && lev > 0 ? `<path class="drip" d="M${X1 + 52} ${y - 5}l6 5-6 5"/>` : ''}
          <text class="${p.on ? 'wa' : 'mu'}" x="${X1 + 26}" y="${y - 10}" text-anchor="middle">${esc(p.n)} ${p.on ? '−' + mixed(-p.r) : 'off'}</text>`;
      });
      s += `<text class="ink" x="${(X0 + X1) / 2}" y="${Y1 + 20}" text-anchor="middle">${r2(lev)} of ${C} units</text>`;
      svg.innerHTML = s;
      const on = P.filter((p) => p.on), res = $('.ln-res', root), fm = $('.ln-formula', root);
      const sum = on.map((p, k) => (p.r > 0 ? (k ? '+ ' : '') + mixed(p.r) : '− ' + mixed(-p.r))).join(' ');
      const netTxt = `Net rate = ${on.length > 1 ? sum + ' = ' : ''}<b>${n < 0 ? '−' : ''}${units(Math.abs(n))} an hour</b>.`;
      if (!on.length) { res.innerHTML = 'All pipes are closed. The level does not change.'; fm.innerHTML = ''; return; }
      if (Math.abs(n) < 1e-9) res.innerHTML = `${netTxt} What comes in goes out. The level stays at ${r2(lev)}.`;
      else if (e == null) res.innerHTML = `${netTxt} ${o.full ? 'The pipes bring in more than goes out, so a full tank stays full.' : 'More goes out than comes in, so an empty tank stays empty.'}`;
      else if (t >= e - 1e-9) res.innerHTML = `${netTxt} The tank is ${o.full ? 'empty' : 'full'} after <b>${mixed(e)} h</b>.`;
      else res.innerHTML = `${netTxt} After ${t} h: <b>${r2(lev)} of ${C} units</b>.`;
      fm.innerHTML = e == null ? `The tank holds ${C} units, the LCM of the times.` : `Time to ${o.full ? 'empty' : 'fill'} = ${C} ÷ ${mixed(Math.abs(n))} = <b>${mixed(e)} h</b>.`;
    };
    const setT = () => {
      const e = endT();
      sl.max = e ? Math.ceil(e - 1e-9) : o.T || 12;
      if (+sl.value > +sl.max) sl.value = sl.max;
      root.querySelectorAll('.ln-wk-pipes button').forEach((b) => { const p = P[+b.dataset.i]; b.classList.toggle('on', p.on); b.setAttribute('aria-pressed', p.on); });
      draw();
    };
    root.querySelectorAll('.ln-wk-pipes button').forEach((b) => (b.onclick = () => { const p = P[+b.dataset.i]; p.on = !p.on; setT(); }));
    sl.oninput = draw;
    setT();
  };

  // men × days: one square = one man for one day; the job keeps the same number of squares
  LW.wkMen = function (root, o) {
    const T = o.total, w = o.who || ['man', 'men'], lo = o.range ? o.range[0] : 3, hi = o.range ? o.range[1] : 8;
    const opts = [];
    for (let m = lo; m <= hi; m++) if (T % m === 0) opts.push(m);
    const maxM = opts[opts.length - 1], maxD = T / opts[0], cs = Math.min(30, 270 / maxD, 150 / maxM), Hh = maxM * cs + 46;
    root.innerHTML = `<div class="ln-wk"><svg class="ln-wk-svg" viewBox="0 0 340 ${Hh}" role="img" aria-label="${cap(w[1])} and days"></svg>
      <label class="ln-wk-sl">${cap(w[1])} <b class="lt"></b><input class="ln-slider" type="range" min="0" max="${opts.length - 1}" step="1" value="${Math.max(0, opts.indexOf(o.men))}" aria-label="${cap(w[1])}"></label>
      <p class="ln-res"></p></div>`;
    const sl = $('.ln-slider', root), svg = $('svg', root);
    const draw = () => {
      const M = opts[+sl.value], D = T / M, x0 = Math.max(76, (340 - D * cs) / 2), y0 = 8;
      $('.lt', root).textContent = M;
      let s = '';
      for (let r = 0; r < M; r++) for (let c = 0; c < D; c++) s += `<rect class="cell" x="${x0 + c * cs + 1}" y="${y0 + r * cs + 1}" width="${cs - 2}" height="${cs - 2}" rx="2"/>`;
      s += `<text class="ink" x="${x0 - 8}" y="${y0 + (M * cs) / 2 + 4}" text-anchor="end">${M} ${w[1]}</text>
        <text class="ink" x="${x0 + (D * cs) / 2}" y="${y0 + M * cs + 20}" text-anchor="middle">${D} days</text>`;
      svg.innerHTML = s;
      $('.ln-res', root).innerHTML = `${M} ${w[1]} × ${D} days = <b>${T} ${w[0]}-days</b>. Each square is one ${w[0]} for one day. More ${w[1]} need fewer days, but the job stays ${T} squares.`;
    };
    sl.oninput = draw; draw();
  };

  learnAdd({
    id: 'work', title: 'Time and work', minutes: 45, css: true,
    blurb: 'Work as a rate, people working together, efficiency, pipes and tanks, sharing wages.',
    ideas: [
      {
        id: 'rate', title: 'Work is a rate', line: 'If you finish a job in 8 days, you do <em>1/8 of it each day</em>.',
        say: 'Think of the whole job as 1. Ravi paints a fence in 8 days. So each day he paints 1/8 of the fence. In 3 days he paints 3/8 of it.',
        preview: { type: 'wkJob', units: 8, people: [{ n: 'Ravi', d: 8 }], day: 3 },
        screens: [
          { kind: 'explore', h: 'Each day adds 1/8 of the fence.', say: 'The fence is 8 equal blocks. Ravi paints 1 block a day. Move the day slider. After 3 days, 3 of the 8 blocks are done. The small number shows the day.',
            w: { type: 'wkJob', units: 8, people: [{ n: 'Ravi', d: 8 }], day: 3 } },
          { kind: 'check', h: 'Meena can type a report in 12 days. What part of the report does she type in 3 days?', opts: ['1/4', '3/4', '1/3', '1/9'], ans: 0, trap: 1,
            trapWhy: '3/4 is the part that is still <b>left</b> after 3 days. The question asks for the part she types.',
            work: [
              [R`\text{Rate} = \dfrac{1}{12} \text{ of the report a day}`, 'She types the whole report in 12 days.'],
              [R`\text{In 3 days: } 3 \times \dfrac{1}{12}`, 'Work = rate × time.'],
              [R`= \dfrac{3}{12} = \boxed{\dfrac{1}{4}}`, 'Divide the top and the bottom by 3.'],
              [R`\text{Left} = 1 - \dfrac{1}{4} = \dfrac{3}{4}`, 'This is the part still to type. It is not the answer.'],
              'Work = rate × time, like distance = speed × time. You learnt that rule in Time, speed and distance.',
            ], w: { type: 'wkJob', units: 12, people: [{ n: 'Meena', d: 12 }], day: 3 } },
          { kind: 'explore', h: 'Turn it round: from a part to the whole.', say: 'Karan builds 2/5 of a wall in 6 days. So 1/5 of the wall takes 3 days. The whole wall is 5 fifths, so it takes 5 × 3 = 15 days.',
            w: { type: 'chain', steps: [[F(2, 5), 'in 6 days'], ['÷ 2', 'halve both'], [F(1, 5), 'in 3 days'], ['× 5', 'five fifths'], [F(5, 5), 'in 15 days']],
              note: 'Time for the whole job = days ÷ part done = 6 ÷ 2/5 = 6 × 5/2 = <b>15 days</b>.' } },
          { kind: 'check', h: 'A tailor stitches 3/8 of an order in 9 days. At the same rate, how many more days does she need to finish the order?', opts: ['24 days', '12 days', '15 days', '27 days'], ans: 2, trap: 0,
            trapWhy: '24 days is the time for the <b>whole</b> order. She has already worked 9 of those days.',
            work: [
              [R`\dfrac{3}{8} \text{ of the order in } 9 \text{ days}`, 'What she has done.'],
              [R`\dfrac{1}{8} \text{ in } 9 \div 3 = 3 \text{ days}`, 'Divide the part and the days by 3.'],
              [R`\dfrac{8}{8} \text{ in } 8 \times 3 = 24 \text{ days}`, 'The whole order is 8 eighths.'],
              [R`\text{More days} = 24 - 9 = \boxed{15}`, 'She has already worked 9 days.'],
              [R`\text{Check: } \dfrac{5}{8} \text{ left} = 5 \times 3 = 15 \;\checkmark`, 'Each eighth takes 3 days.'],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Whole job in $n$ days: the rate is $\dfrac{1}{n}$ of the job a day.`,
            R`Work done $=$ rate $\times$ days. In $d$ days: $\dfrac{d}{n}$ of the job.`,
            R`A part $p$ done in $d$ days: the whole job takes $d \div p$ days.`] },
        ],
      },
      {
        id: 'together', title: 'Working together', line: 'People on one job <em>add their rates</em>. They never add their days.',
        say: 'Take the job as the LCM of the times. Arun takes 10 days and Bala 15 days, so take the job as 30 units. Arun does 3 units a day and Bala 2. Together they do 5 units a day, so they need 30 ÷ 5 = 6 days.',
        preview: { type: 'wkJob', units: 30, people: [{ n: 'Arun', d: 10 }, { n: 'Bala', d: 15 }], seg: true, mode: 'all', day: 3 },
        screens: [
          { kind: 'explore', h: 'Make the job 30 blocks.', say: '30 is the LCM of 10 and 15, so both rates are whole numbers. Tap each name to see that person alone. Then tap "Together" and move the day slider. Each day adds 3 blocks for Arun and 2 for Bala.',
            w: { type: 'wkJob', units: 30, people: [{ n: 'Arun', d: 10 }, { n: 'Bala', d: 15 }], seg: true, mode: 'all', day: 2 } },
          { kind: 'check', h: 'Neha can finish a project in 12 days. Om takes 24 days for the same project. How long will they take together?', opts: ['8 days', '18 days', '12 days', '36 days'], ans: 0, trap: 1,
            trapWhy: '18 is the average of 12 and 24. Two people together must be faster than the faster one alone. So the answer is less than 12 days.',
            work: [
              [R`\text{Job} = 24 \text{ units}`, 'The LCM of 12 and 24 is 24. Then both rates are whole numbers.'],
              [R`\text{Neha: } \dfrac{24}{12} = 2 \text{ units a day}`, 'Rate = work ÷ time.'],
              [R`\text{Om: } \dfrac{24}{24} = 1 \text{ unit a day}`, ''],
              [R`\text{Together} = 2 + 1 = 3 \text{ a day}`, 'They work on the same job, so the rates add.'],
              [R`\text{Time} = \dfrac{24}{3} = \boxed{8 \text{ days}}`, 'Time = work ÷ rate.'],
              [R`\text{Check: } 2 \times 8 + 1 \times 8 = 24 \;\checkmark`, 'Neha does 16 units and Om does 8.'],
              R`Shortcut for two people: $\dfrac{ab}{a + b} = \dfrac{12 \times 24}{36} = 8$ days.`,
              R`It comes from $\dfrac{1}{a} + \dfrac{1}{b} = \dfrac{a + b}{ab}$, so time $= \dfrac{ab}{a + b}$.`,
            ], w: { type: 'wkJob', units: 24, people: [{ n: 'Neha', d: 12 }, { n: 'Om', d: 24 }], day: 8 } },
          { kind: 'explore', h: 'Take a rate away to find one person.', say: 'Together, Arun and Bala finish the 30 blocks in 6 days. So they do 5 blocks a day. Arun alone does 3. So Bala does 5 − 3 = 2 blocks a day and needs 30 ÷ 2 = 15 days. Tap the names to check.',
            w: { type: 'wkJob', units: 30, people: [{ n: 'Arun', d: 10 }, { n: 'Bala', d: 15 }], seg: true, mode: 'p1' } },
          { kind: 'check', h: 'Raju and Sonu build a wall together in 8 days. Raju alone takes 12 days. How long does Sonu take alone?', opts: ['4 days', '20 days', '10 days', '24 days'], ans: 3, trap: 0,
            trapWhy: '4 days is 12 − 8. Days do not subtract. Rates do. Sonu alone must be slower than the two together, so he needs more than 8 days.',
            work: [
              [R`\text{Wall} = 24 \text{ units}`, 'The LCM of 8 and 12 is 24.'],
              [R`\text{Together: } \dfrac{24}{8} = 3 \text{ a day}`, ''],
              [R`\text{Raju: } \dfrac{24}{12} = 2 \text{ a day}`, ''],
              [R`\text{Sonu} = 3 - 2 = 1 \text{ unit a day}`, "Take Raju's rate away from the joint rate."],
              [R`\text{Time} = \dfrac{24}{1} = \boxed{24 \text{ days}}`, ''],
              [R`\text{Check: } \dfrac{12 \times 24}{12 + 24} = \dfrac{288}{36} = 8 \;\checkmark`, 'Together they take 8 days.'],
            ], w: { type: 'wkJob', units: 24, people: [{ n: 'Raju', d: 12 }, { n: 'Sonu', d: 24 }], seg: true, mode: 'all' } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Take the job as the LCM of the times. Rate $=$ job $\div$ time.`,
            R`Together: add the rates. Time $= \dfrac{\text{job}}{\text{sum of the rates}}$. Two people: $\dfrac{ab}{a + b}$.`,
            R`One person from a pair: rate $=$ joint rate $-$ the other's rate.`] },
        ],
      },
      {
        id: 'efficiency', title: 'Efficiency and man-days', line: 'Twice as efficient means <em>twice the rate and half the time</em>.',
        say: 'Efficiency is the rate. If Deepa does twice as much each day as Esha, Deepa needs half Esha\'s time. For a team, men × days measures the work. The same job always needs the same number of man-days.',
        preview: { type: 'wkMen', total: 24, men: 6 },
        screens: [
          { kind: 'explore', h: 'Twice the rate, half the time.', say: 'Deepa is twice as efficient as Esha. On a job of 12 blocks, Deepa does 2 blocks a day and Esha does 1. Tap each name. Deepa takes 6 days and Esha takes 12.',
            w: { type: 'wkJob', units: 12, people: [{ n: 'Deepa', d: 6 }, { n: 'Esha', d: 12 }], seg: true, mode: 'p0' } },
          { kind: 'check', h: 'Kiran is 50% more efficient than Lata. Lata needs 18 days for a job. How many days does Kiran need?', opts: ['9 days', '27 days', '12 days', '13½ days'], ans: 2, trap: 0,
            trapWhy: '9 days cuts the time by 50%. But 50% more <b>rate</b> does not mean 50% less time. The rates are 3 : 2, so the times are in the ratio 2 : 3. Kiran needs 2/3 of Lata\'s 18 days.',
            work: [
              [R`\text{Lata's rate} = 2 \text{ units a day}`, "Take Lata's rate as 2. Then 50% more is a whole number."],
              [R`\text{Kiran's rate} = 2 + 1 = 3`, "50% of 2 is 1. The base is Lata's rate."],
              [R`\text{Job} = 2 \times 18 = 36 \text{ units}`, 'Lata does 2 units a day for 18 days.'],
              [R`\text{Kiran} = \dfrac{36}{3} = \boxed{12 \text{ days}}`, 'Time = work ÷ rate.'],
              [R`\text{Check: } 3 \times 12 = 36 \;\checkmark`, ''],
              R`Rates $3 : 2$ mean times $2 : 3$. So Kiran needs $\dfrac{2}{3}$ of 18 days $= 12$ days.`,
            ], w: { type: 'wkJob', units: 36, people: [{ n: 'Kiran', r: 3 }, { n: 'Lata', d: 18 }], seg: true, mode: 'p0' } },
          { kind: 'explore', h: 'Men × days = the work.', say: 'This job needs 24 man-days. Each square is one man working for one day. Move the slider. More men need fewer days, but the number of squares stays 24.',
            w: { type: 'wkMen', total: 24, men: 4 } },
          { kind: 'check', h: '8 men, working 6 hours a day, build a road in 15 days. How many days will 12 men take to build the same road if they work 5 hours a day?', opts: ['10 days', '18 days', '15 days', '12 days'], ans: 3, trap: 0,
            trapWhy: '10 days uses only the men: 8 × 15 ÷ 12. But the hours a day also changed, from 6 to 5. Fewer hours a day need more days.',
            work: [
              [R`M_1 D_1 H_1 = M_2 D_2 H_2`, 'Same road, so the man-hours are the same.'],
              [R`8 \times 15 \times 6 = 720`, 'Man-hours for the road: men × days × hours a day.'],
              [R`12 \times D \times 5 = 60D`, 'The new team. D is the number of days.'],
              [R`60D = 720`, 'Both teams do the same road.'],
              [R`D = \dfrac{720}{60} = \boxed{12 \text{ days}}`, 'Divide both sides by 60.'],
              [R`\text{Check: } 12 \times 12 \times 5 = 720 \;\checkmark`, ''],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`A is $k$ times as efficient as B: A's rate is $k$ times, A's time is $\dfrac{1}{k}$ of B's.`,
            R`50% more efficient: rates $3 : 2$, so times $2 : 3$.`,
            R`Same job: $M_1 D_1 H_1 = M_2 D_2 H_2$. Different work: $\dfrac{M_1 D_1 H_1}{W_1} = \dfrac{M_2 D_2 H_2}{W_2}$.`] },
        ],
      },
      {
        id: 'pipes', title: 'Pipes and tanks', line: 'A filling pipe <em>adds</em>. A leak or an outlet <em>takes away</em>.',
        say: 'A tank is a job, and each pipe is a worker. A pipe that fills has a plus rate. A leak or an outlet has a minus rate. Add all the rates to get the net rate.',
        preview: { type: 'wkTank', cap: 60, pipes: [{ n: 'A', h: 20 }, { n: 'B', h: 30 }, { n: 'C', h: 60, out: true }], t: 5 },
        screens: [
          { kind: 'explore', h: 'Turn the pipes on and off.', say: 'The tank holds 60 units, the LCM of 20, 30 and 60. Pipe A adds 3 units an hour and B adds 2. Outlet C takes away 1. Tap a pipe to close it. Then move the time slider.',
            w: { type: 'wkTank', cap: 60, pipes: [{ n: 'A', h: 20 }, { n: 'B', h: 30 }, { n: 'C', h: 60, out: true }], t: 5 } },
          { kind: 'check', h: 'Pipe P fills a tank in 8 hours. Pipe Q empties the full tank in 12 hours. Both are opened on an empty tank. After how long is the tank full?', opts: ['4.8 h', '24 h', '20 h', '10 h'], ans: 1, trap: 0,
            trapWhy: '4.8 h adds the two rates, as if both pipes fill. But Q takes water out. Subtract its rate.',
            work: [
              [R`\text{Tank} = 24 \text{ units}`, 'The LCM of 8 and 12 is 24.'],
              [R`P: +\dfrac{24}{8} = +3 \text{ an hour}`, 'P fills.'],
              [R`Q: -\dfrac{24}{12} = -2 \text{ an hour}`, 'Q empties. Its rate is a minus.'],
              [R`\text{Net} = 3 - 2 = 1 \text{ unit an hour}`, ''],
              [R`\text{Time} = \dfrac{24}{1} = \boxed{24 \text{ h}}`, 'Time = tank ÷ net rate.'],
              R`Shortcut: $\dfrac{ab}{b - a} = \dfrac{8 \times 12}{12 - 8} = \dfrac{96}{4} = 24$ h.`,
              R`It comes from $\dfrac{1}{a} - \dfrac{1}{b} = \dfrac{b - a}{ab}$, so time $= \dfrac{ab}{b - a}$.`,
            ], w: { type: 'wkTank', cap: 24, pipes: [{ n: 'P', h: 8 }, { n: 'Q', h: 12, out: true }], t: 12 } },
          { kind: 'explore', h: 'A leak makes the filling slower.', say: 'A tap fills this tank in 6 hours. With the leak open, it takes 8 hours. The tank holds 24 units. The tap adds 24 ÷ 6 = 4 units an hour. With the leak, the net rate is 24 ÷ 8 = 3. So the leak takes away 4 − 3 = 1 unit an hour. Close the leak to see the difference.',
            w: { type: 'wkTank', cap: 24, pipes: [{ n: 'Tap', h: 6 }, { n: 'Leak', h: 24, out: true }], t: 4 } },
          { kind: 'check', h: 'A pipe fills a cistern in 10 hours. Because of a leak in the bottom, it takes 12 hours. How long would the leak take to empty the full cistern?', opts: ['2 h', '60 h', '22 h', '120 h'], ans: 1, trap: 0,
            trapWhy: '2 h is only the extra time, 12 − 10. The leak is slow: it takes away only a little each hour. Find its rate first.',
            work: [
              [R`\text{Cistern} = 60 \text{ units}`, 'The LCM of 10 and 12 is 60.'],
              [R`\text{Pipe alone: } \dfrac{60}{10} = 6 \text{ an hour}`, ''],
              [R`\text{With the leak: } \dfrac{60}{12} = 5`, 'This is the net rate, in units an hour.'],
              [R`\text{Leak} = 6 - 5 = 1 \text{ unit an hour}`, 'The leak takes away the difference.'],
              [R`\text{Time to empty} = \dfrac{60}{1} = \boxed{60 \text{ h}}`, ''],
              R`Shortcut: leak time $= \dfrac{ab}{b - a} = \dfrac{10 \times 12}{12 - 10} = 60$ h.`,
            ], w: { type: 'wkTank', cap: 60, pipes: [{ n: 'Pipe', h: 10 }, { n: 'Leak', h: 60, out: true }], t: 6 } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Filling pipe: $+\dfrac{1}{a}$ of the tank an hour. Leak or outlet: $-\dfrac{1}{b}$.`,
            R`Net rate $=$ the plus rates $-$ the minus rates.`,
            R`Fill in $a$ h, empty in $b$ h, both open: full in $\dfrac{ab}{b - a}$ h (when $b > a$).`] },
        ],
      },
      {
        id: 'share', title: 'Leaving midway and wages', line: 'Count the work <em>stage by stage</em>. Share the pay <em>in the ratio of work done</em>.',
        say: 'When someone joins or leaves, the rate changes. Find the work done at each rate, then add. Pay goes by the work each person did, not by the days.',
        preview: { type: 'wkJob', units: 36, people: [{ n: 'Usha', d: 12 }, { n: 'Vani', d: 18 }], plan: [{ who: [0, 1], days: 4 }, { who: [1] }], day: 4 },
        screens: [
          { kind: 'explore', h: 'Together for 4 days, then Usha leaves.', say: 'The job is 36 units. Usha does 3 a day and Vani does 2. Move the day slider. After day 4, only Vani works. She needs 16 ÷ 2 = 8 more days.',
            w: { type: 'wkJob', units: 36, people: [{ n: 'Usha', d: 12 }, { n: 'Vani', d: 18 }], plan: [{ who: [0, 1], days: 4 }, { who: [1] }], day: 6 } },
          { kind: 'check', h: 'Ajay can do a job in 15 days and Vijay in 10 days. They work together for 4 days. Then Vijay leaves. In how many more days does Ajay finish the job?', opts: ['11 days', '6 days', '3⅓ days', '5 days'], ans: 3, trap: 0,
            trapWhy: '11 days is 15 − 4. But in those 4 days Vijay also worked. Together they did 20 of the 30 units, much more than 4 days of Ajay\'s work.',
            work: [
              [R`\text{Job} = 30 \text{ units}`, 'The LCM of 15 and 10 is 30.'],
              [R`\text{Ajay } 2,\; \text{Vijay } 3 \text{ a day}`, '30 ÷ 15 = 2 and 30 ÷ 10 = 3.'],
              [R`4 \text{ days together: } 4 \times 5 = 20`, '2 + 3 = 5 units a day.'],
              [R`\text{Left} = 30 - 20 = 10 \text{ units}`, ''],
              [R`\text{Ajay alone: } \dfrac{10}{2} = \boxed{5 \text{ days}}`, ''],
              [R`\text{Check: } 20 + 5 \times 2 = 30 \;\checkmark`, ''],
            ], w: { type: 'wkJob', units: 30, people: [{ n: 'Ajay', d: 15 }, { n: 'Vijay', d: 10 }], plan: [{ who: [0, 1], days: 4 }, { who: [0] }], day: 9 } },
          { kind: 'explore', h: 'Pay follows the work, not the days.', say: 'Arun and Bala get ₹1,500 for the 30-block job. They work together for 6 days. Arun does 18 blocks and Bala does 12. So the pay splits 18 : 12 = 3 : 2. Move the slider to the end to see the shares.',
            w: { type: 'wkJob', units: 30, people: [{ n: 'Arun', d: 10 }, { n: 'Bala', d: 15 }], day: 4, pay: 1500 } },
          { kind: 'check', h: 'Priya can do a job in 9 days and Ritu in 18 days. They do it together and get ₹2,700. What is Priya\'s share?', opts: ['₹1,800', '₹900', '₹1,350', '₹2,000'], ans: 0, trap: 1,
            trapWhy: '₹900 shares the pay in the ratio of the days, 9 : 18. But Priya is the faster worker. She does more of the work, so she gets more.',
            work: [
              [R`\text{Job} = 18 \text{ units}`, 'The LCM of 9 and 18 is 18.'],
              [R`\text{Priya } 2,\; \text{Ritu } 1 \text{ a day}`, '18 ÷ 9 = 2 and 18 ÷ 18 = 1.'],
              [R`\text{Work ratio} = 2 : 1`, 'Both work for the same days, so the work is in the ratio of the rates.'],
              [R`\text{Priya} = \dfrac{2}{3} \times 2700`, 'Her part is 2 of the 2 + 1 = 3 parts.'],
              [R`= 2 \times 900 = \boxed{1800}`, '2,700 ÷ 3 = 900. So Priya gets ₹1,800.'],
              [R`\text{Check: } 1800 + 900 = 2700 \;\checkmark`, 'Ritu gets 1 part, ₹900.'],
            ], w: { type: 'wkJob', units: 18, people: [{ n: 'Priya', d: 9 }, { n: 'Ritu', d: 18 }], day: 6, pay: 2700 } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Work in stages: find rate $\times$ days for each stage. The stages add up to the whole job.`,
            R`Wages: share the pay in the ratio of work done $=$ rate $\times$ days.`,
            R`Same days for all: pay ratio $=$ rate ratio $= \dfrac{1}{a} : \dfrac{1}{b}$.`] },
        ],
      },
    ],
    patterns: [
      {
        id: 'one-then-other', title: 'One starts, the other finishes',
        q: 'Farhan can finish a report in 16 days and Gita in 24 days. Farhan works alone for 6 days. Then Gita finishes the report alone. How many days does Gita work?',
        opts: ['18 days', '10 days', '9 days', '15 days'], ans: 3, trap: 0,
        trapWhy: '18 days is 24 − 6. But Farhan\'s 6 days are not 6 of Gita\'s days. He works faster. Take away the work he did, not his days.',
        steps: [
          { h: 'Give the report a size', work: [
            [R`\text{Report} = 48 \text{ units}`, 'The LCM of 16 and 24 is 48.'],
            [R`\text{Farhan: } \dfrac{48}{16} = 3 \text{ a day}`, 'Rate = work ÷ time.'],
            [R`\text{Gita: } \dfrac{48}{24} = 2 \text{ a day}`, ''],
          ] },
          { h: 'Count Farhan\'s part, then the rest', work: [
            [R`\text{Farhan, 6 days: } 6 \times 3 = 18`, 'Work = rate × days.'],
            [R`\text{Left} = 48 - 18 = 30 \text{ units}`, ''],
            [R`\text{Gita: } \dfrac{30}{2} = \boxed{15 \text{ days}}`, 'Time = work ÷ rate.'],
            [R`\text{Check: } 18 + 15 \times 2 = 48 \;\checkmark`, ''],
          ], w: { type: 'wkJob', units: 48, people: [{ n: 'Farhan', d: 16 }, { n: 'Gita', d: 24 }], plan: [{ who: [0], days: 6 }, { who: [1] }], day: 21 } },
        ],
        idea: 'Find the work the first person did. The rest is the second person\'s job.', shortcut: R`\dfrac{d_1}{a} + \dfrac{d_2}{b} = 1`,
        trapNote: 'In the shortcut, a and b are the times each person needs alone, and d₁ and d₂ are the days each person works. Do not take days away from the other person\'s time. Take work away from the whole job.',
      },
      {
        id: 'pairs', title: 'Three people in pairs',
        q: 'P and Q can do a job in 12 days, Q and R in 15 days, and R and P in 20 days. How long will P, Q and R take if they work together?',
        opts: ['5 days', '12 days', '10 days', '20 days'], ans: 2, trap: 0,
        trapWhy: '5 days uses 12 units a day. But 12 counts each person twice, because each person is in two pairs. Halve it first.',
        steps: [
          { h: 'Take the job as the LCM', work: [
            [R`\text{Job} = 60 \text{ units}`, 'The LCM of 12, 15 and 20 is 60.'],
            [R`P + Q = \dfrac{60}{12} = 5`, 'Units a day.'],
            [R`Q + R = \dfrac{60}{15} = 4`, ''],
            [R`R + P = \dfrac{60}{20} = 3`, ''],
          ] },
          { h: 'Add the three pairs and halve', work: [
            [R`2(P + Q + R) = 5 + 4 + 3 = 12`, 'Each person is in two pairs.'],
            [R`P + Q + R = 12 \div 2 = 6`, 'Halve to count each person once.'],
            [R`\text{Time} = \dfrac{60}{6} = \boxed{10 \text{ days}}`, 'Time = work ÷ rate.'],
            R`To find one person, take a pair away: $P = 6 - 4 = 2$ units a day. So P alone takes $60 \div 2 = 30$ days.`,
          ], w: { type: 'wkJob', units: 60, people: [{ n: 'P', r: 2 }, { n: 'Q', r: 3 }, { n: 'R', r: 1 }], day: 10 } },
        ],
        idea: 'Each person is in two pairs. Add the pair rates and halve.', shortcut: R`P + Q + R = \dfrac{\text{sum of pair rates}}{2}`,
        trapNote: 'Halve the sum of the pair rates before you divide the job by it.',
      },
      {
        id: 'chain-rule', title: 'Men, days, hours and work',
        q: '12 workers, working 8 hours a day, lay 3 km of pipeline in 25 days. How many workers are needed to lay 5 km in 20 days, working 10 hours a day?',
        opts: ['12', '20', '15', '25'], ans: 1, trap: 0,
        trapWhy: '12 workers would lay only the same 3 km. The new job is 5 km, so it needs more man-hours.',
        steps: [
          { h: 'Find the man-hours for 1 km', work: [
            [R`12 \times 25 \times 8 = 2400`, 'Man-hours for 3 km: men × days × hours a day.'],
            [R`\text{For 1 km: } \dfrac{2400}{3} = 800`, 'Divide by the work, 3 km.'],
          ] },
          { h: 'Use them for the new job', work: [
            [R`\text{For 5 km: } 800 \times 5 = 4000`, 'Man-hours the new job needs.'],
            [R`\text{One worker: } 20 \times 10 = 200`, 'Hours one worker gives: 20 days at 10 hours a day.'],
            [R`\text{Workers} = \dfrac{4000}{200} = \boxed{20}`, ''],
            [R`\text{Check: } \dfrac{20 \times 20 \times 10}{5} = 800 \;\checkmark`, 'The new team gives the same 800 man-hours for each km.'],
          ], w: { type: 'chain', steps: [['2,400', 'man-hours, 3 km'], ['÷ 3 × 5', 'to 5 km'], ['4,000', 'man-hours, 5 km'], ['÷ 200', '20 days × 10 h'], ['20', 'workers']] } },
        ],
        idea: 'Men × days × hours measures the work. Each km needs the same man-hours.', shortcut: R`\dfrac{M_1 D_1 H_1}{W_1} = \dfrac{M_2 D_2 H_2}{W_2}`,
        trapNote: 'Put every factor in: the men, the days, the hours a day and the amount of work.',
      },
      {
        id: 'tank-outlet', title: 'Two pipes and an outlet',
        q: 'Pipe A fills a tank in 12 hours and pipe B in 15 hours. Outlet C empties the full tank in 20 hours. All three are opened on an empty tank. When is the tank full?',
        opts: ['10 h', '5 h', '6⅔ h', '20 h'], ans: 0, trap: 1,
        trapWhy: '5 h adds all three rates. But C is an outlet: it takes water out. Its rate is a minus.',
        steps: [
          { h: 'Give the tank a size', work: [
            [R`\text{Tank} = 60 \text{ units}`, 'The LCM of 12, 15 and 20 is 60.'],
            [R`A: +\dfrac{60}{12} = +5,\; B: +\dfrac{60}{15} = +4`, 'Units an hour. A and B fill.'],
            [R`C: -\dfrac{60}{20} = -3`, 'C empties. Its rate is a minus.'],
          ] },
          { h: 'Find the net rate', work: [
            [R`\text{Net} = 5 + 4 - 3 = 6 \text{ an hour}`, 'Add the filling rates. Take away the emptying rate.'],
            [R`\text{Time} = \dfrac{60}{6} = \boxed{10 \text{ h}}`, 'Time = tank ÷ net rate.'],
            [R`\text{Check: } 50 + 40 - 30 = 60 \;\checkmark`, 'In 10 h, A adds 50, B adds 40 and C takes out 30.'],
          ], w: { type: 'wkTank', cap: 60, pipes: [{ n: 'A', h: 12 }, { n: 'B', h: 15 }, { n: 'C', h: 20, out: true }], t: 10 } },
        ],
        idea: 'Add the filling rates. Take away the emptying rates.', shortcut: R`\text{Time} = \dfrac{\text{tank}}{\text{in} - \text{out}}`,
        trapNote: 'An outlet has a minus rate. Never add it to the filling pipes.',
      },
      {
        id: 'helper-wages', title: 'A helper\'s share of the pay',
        q: 'Ramesh can do a job in 6 days and Suresh in 8 days. They take the job for ₹3,200. With the help of Mahesh, the three finish it in 3 days. How much should Mahesh get?',
        opts: ['₹1,066.67', '₹800', '₹400', '₹1,200'], ans: 2, trap: 0,
        trapWhy: '₹1,066.67 shares the pay equally, because all three worked for 3 days. But pay goes by the work done, and Mahesh did the least.',
        steps: [
          { h: 'Find each person\'s work', work: [
            [R`\text{Job} = 24 \text{ units}`, 'The LCM of 6 and 8 is 24.'],
            [R`\text{Ramesh: } \dfrac{24}{6} = 4 \text{ a day}`, 'Rate = work ÷ time.'],
            [R`\text{Ramesh, 3 days: } 4 \times 3 = 12`, 'Work = rate × days.'],
            [R`\text{Suresh: } \dfrac{24}{8} = 3 \text{ a day}`, ''],
            [R`\text{Suresh, 3 days: } 3 \times 3 = 9`, ''],
            [R`\text{Mahesh} = 24 - 12 - 9 = 3`, 'The rest of the job is his.'],
          ] },
          { h: 'Share the pay by the work', work: [
            [R`12 : 9 : 3 = 4 : 3 : 1`, 'Divide each part by 3.'],
            [R`\text{Mahesh} = \dfrac{1}{8} \times 3200`, 'His part is 1 of the 4 + 3 + 1 = 8 parts.'],
            [R`= \boxed{400}`, '3,200 ÷ 8 = 400. So Mahesh gets ₹400.'],
            [R`\text{Check: } 1600 + 1200 + 400 = 3200 \;\checkmark`, 'Ramesh gets 4 parts and Suresh 3 parts.'],
          ], w: { type: 'wkJob', units: 24, people: [{ n: 'Ramesh', d: 6 }, { n: 'Suresh', d: 8 }, { n: 'Mahesh', r: 1 }], day: 3, pay: 3200 } },
        ],
        idea: 'Find the work each person did. Share the pay in that ratio.', shortcut: R`\text{Share} = \dfrac{\text{own work}}{\text{whole job}} \times \text{pay}`,
        trapNote: 'Equal days do not mean equal pay. A slower worker earns less.',
      },
    ],
    practice: [
      { q: 'Anil can paint a house in 14 days. Bhavna can paint it in 21 days. How long will they take if they work together?', opts: ['17.5 days', '8.4 days', '7 days', '35 days'], ans: 1, trap: 0,
        trapWhy: '17.5 is the average of 14 and 21. Together they must be faster than Anil alone.',
        work: [
          [R`\text{Job} = 42 \text{ units}`, 'The LCM of 14 and 21 is 42.'],
          [R`\text{Anil: } \dfrac{42}{14} = 3,\; \text{Bhavna: } \dfrac{42}{21} = 2`, 'Units a day.'],
          [R`\text{Together} = 3 + 2 = 5 \text{ a day}`, 'The rates add.'],
          [R`\text{Time} = \dfrac{42}{5} = \boxed{8.4 \text{ days}}`, '42 ÷ 5 = 8.4.'],
          R`Shortcut: $\dfrac{14 \times 21}{14 + 21} = \dfrac{294}{35} = 8.4$ days.`,
          'The trap: 17.5 averages the days. Never add or average the days. Add the rates.',
        ], w: { type: 'wkJob', units: 42, people: [{ n: 'Anil', d: 14 }, { n: 'Bhavna', d: 21 }], day: 9 } },
      { q: 'Gopal can finish a job in 25 days. He works on it for 10 days. What part of the job is still left?', opts: ['2/5', '3/10', '1/15', '3/5'], ans: 3, trap: 0,
        trapWhy: '2/5 is the part he has <b>done</b>. The question asks for the part still left.',
        work: [
          [R`\text{Rate} = \dfrac{1}{25} \text{ of the job a day}`, 'He does the whole job in 25 days.'],
          [R`\text{Done} = 10 \times \dfrac{1}{25} = \dfrac{10}{25}`, 'Work = rate × days.'],
          [R`= \dfrac{2}{5}`, 'Divide the top and the bottom by 5.'],
          [R`\text{Left} = 1 - \dfrac{2}{5} = \boxed{\dfrac{3}{5}}`, 'The whole job is 1.'],
          'The trap: 2/5 is the part done, not the part left.',
        ] },
      { q: 'Sita is 25% more efficient than Gita. Gita alone can finish a job in 15 days. How long will they take together?', opts: ['6⅔ days', '13½ days', '7½ days', '12 days'], ans: 0, trap: 2,
        trapWhy: '7½ days treats Sita and Gita as equal workers. Sita is faster, so the answer is less than 7½ days.',
        work: [
          [R`\text{Gita's rate} = 4 \text{ units a day}`, "Take Gita's rate as 4, so that 25% of it is a whole number."],
          [R`\text{Sita's rate} = 4 + 1 = 5`, "25% of 4 is 1. The base is Gita's rate."],
          [R`\text{Job} = 4 \times 15 = 60 \text{ units}`, 'Gita does 4 units a day for 15 days.'],
          [R`\text{Together} = 5 + 4 = 9 \text{ a day}`, ''],
          [R`\text{Time} = \dfrac{60}{9} = \dfrac{20}{3}`, 'Divide the top and the bottom by 3.'],
          [R`= \boxed{6\tfrac{2}{3} \text{ days}}`, '20 ÷ 3 = 6, remainder 2.'],
          'The trap: 7½ days is right only for two equal workers.',
        ], w: { type: 'wkJob', units: 60, people: [{ n: 'Sita', r: 5 }, { n: 'Gita', d: 15 }], day: 7 } },
      { q: '9 machines print 5,400 books in 6 hours. How many books can 6 such machines print in 10 hours?', opts: ['3,600', '8,100', '6,000', '5,400'], ans: 2, trap: 0,
        trapWhy: '3,600 changes only the number of machines. The machines also run longer, 10 hours instead of 6.',
        work: [
          [R`9 \times 6 = 54 \text{ machine-hours}`, 'For 5,400 books.'],
          [R`\text{One machine-hour} = \dfrac{5400}{54} = 100`, 'Books printed by one machine in one hour.'],
          [R`6 \times 10 = 60 \text{ machine-hours}`, 'The new plan.'],
          [R`60 \times 100 = \boxed{6{,}000 \text{ books}}`, ''],
          'The trap: 3,600 changes only the machines. Use machines × hours.',
        ] },
      { q: 'A tap fills a tank in 9 hours. An outlet empties the full tank in 6 hours. The tank is full, and both are opened. How long does the tank take to become empty?', opts: ['3.6 h', '18 h', '3 h', '15 h'], ans: 1, trap: 0,
        trapWhy: '3.6 h adds the two rates, as if both empty the tank. But the tap brings water in, so it slows the emptying.',
        work: [
          [R`\text{Tank} = 18 \text{ units}`, 'The LCM of 9 and 6 is 18.'],
          [R`\text{Tap: } +\dfrac{18}{9} = +2 \text{ an hour}`, 'The tap fills.'],
          [R`\text{Outlet: } -\dfrac{18}{6} = -3 \text{ an hour}`, 'The outlet empties.'],
          [R`\text{Net} = 2 - 3 = -1 \text{ an hour}`, 'The level goes down by 1 unit each hour.'],
          [R`\text{Time} = \dfrac{18}{1} = \boxed{18 \text{ h}}`, ''],
          'The trap: 3.6 h adds the rates. The tap works against the outlet.',
        ], w: { type: 'wkTank', cap: 18, full: true, pipes: [{ n: 'Tap', h: 9 }, { n: 'Outlet', h: 6, out: true }], t: 6 } },
      { q: 'Two taps can fill a tank in 10 hours and 15 hours. With both open, a leak makes the tank take 7 hours 30 minutes to fill. How long would the leak alone take to empty the full tank?', opts: ['1½ h', '15 h', '45 h', '30 h'], ans: 3, trap: 0,
        trapWhy: '1½ h is only the extra time, 7½ − 6 hours. The leak takes away only a little each hour. Find its rate first.',
        work: [
          [R`\text{Tank} = 30 \text{ units}`, 'The LCM of 10 and 15 is 30.'],
          [R`\text{Taps} = 3 + 2 = 5 \text{ an hour}`, '30 ÷ 10 = 3 and 30 ÷ 15 = 2.'],
          [R`7 \text{ h } 30 \text{ min} = 7\tfrac{1}{2} = \dfrac{15}{2} \text{ h}`, '30 minutes is half an hour, not 0.3 h.'],
          [R`\text{Net} = 30 \div \dfrac{15}{2} = 30 \times \dfrac{2}{15}`, 'Rate = tank ÷ time. Turn the fraction upside down.'],
          [R`= 4 \text{ units an hour}`, '30 ÷ 15 = 2, and 2 × 2 = 4.'],
          [R`\text{Leak} = 5 - 4 = 1 \text{ an hour}`, 'The leak takes away the difference.'],
          [R`\text{Time to empty} = \dfrac{30}{1} = \boxed{30 \text{ h}}`, ''],
          'The trap: 1½ h is the extra time, not the time for the leak.',
        ], w: { type: 'wkTank', cap: 30, pipes: [{ n: 'A', h: 10 }, { n: 'B', h: 15 }, { n: 'Leak', h: 30, out: true }], t: 4 } },
      { q: 'Pipe A can fill a tank in 4 hours and pipe B in 6 hours. Both are opened together. After 1 hour, A is closed. How much longer does B take to fill the tank?', opts: ['5 h', '2 h', '3½ h', '4½ h'], ans: 2, trap: 0,
        trapWhy: '5 h is 6 − 1. But in the first hour A also filled the tank. Count the work, not the hours.',
        work: [
          [R`\text{Tank} = 12 \text{ units}`, 'The LCM of 4 and 6 is 12.'],
          [R`A: \dfrac{12}{4} = 3,\; B: \dfrac{12}{6} = 2`, 'Units an hour.'],
          [R`\text{First hour: } 3 + 2 = 5`, 'Both pipes are open.'],
          [R`\text{Left} = 12 - 5 = 7 \text{ units}`, ''],
          [R`B \text{ alone: } \dfrac{7}{2} = \boxed{3\tfrac{1}{2} \text{ h}}`, 'Time = work ÷ rate.'],
          'The trap: 5 h is 6 − 1. Count the work, not the hours.',
        ], w: { type: 'wkJob', per: 'hour', units: 12, people: [{ n: 'A', d: 4 }, { n: 'B', d: 6 }], plan: [{ who: [0, 1], days: 1 }, { who: [1] }], day: 3 } },
      { q: 'Mala starts a job that she can finish alone in 20 days. After 5 days, Nisha joins her. Nisha alone could do the job in 30 days. In how many days, from the start, is the job finished?', opts: ['14 days', '9 days', '12 days', '17 days'], ans: 0, trap: 1,
        trapWhy: '9 days is only the time after Nisha joins. The question asks for the whole time, which also has Mala\'s first 5 days.',
        work: [
          [R`\text{Job} = 60 \text{ units}`, 'The LCM of 20 and 30 is 60.'],
          [R`\text{Mala } 3,\; \text{Nisha } 2 \text{ a day}`, '60 ÷ 20 = 3 and 60 ÷ 30 = 2.'],
          [R`\text{Mala, 5 days: } 5 \times 3 = 15`, 'She works alone first.'],
          [R`\text{Left} = 60 - 15 = 45 \text{ units}`, ''],
          [R`\text{Together: } \dfrac{45}{3 + 2} = 9 \text{ days}`, 'Now both work.'],
          [R`\text{Total} = 5 + 9 = \boxed{14 \text{ days}}`, 'Count from the start.'],
          'The trap: 9 days is only the second stage.',
        ], w: { type: 'wkJob', units: 60, people: [{ n: 'Mala', d: 20 }, { n: 'Nisha', d: 30 }], plan: [{ who: [0], days: 5 }, { who: [0, 1] }], day: 14 } },
      { q: 'Imran can paint a house in 20 days and Joseph in 30 days. They work together for 8 days. Then Imran leaves, and Joseph finishes the house. They are paid ₹6,000 in all. What is Imran\'s share?', opts: ['₹3,600', '₹2,400', '₹3,000', '₹1,600'], ans: 1, trap: 0,
        trapWhy: '₹3,600 uses the ratio of the rates, 3 : 2. That works only when both work the same days. Joseph worked 10 days more.',
        work: [
          [R`\text{Job} = 60 \text{ units}`, 'The LCM of 20 and 30 is 60.'],
          [R`\text{Imran } 3,\; \text{Joseph } 2 \text{ a day}`, '60 ÷ 20 = 3 and 60 ÷ 30 = 2.'],
          [R`\text{Imran: } 8 \times 3 = 24 \text{ units}`, 'He works only the first 8 days.'],
          [R`\text{Joseph} = 60 - 24 = 36 \text{ units}`, 'Joseph does all the rest.'],
          [R`24 : 36 = 2 : 3`, 'Divide both by 12.'],
          [R`\text{Imran} = \dfrac{2}{5} \times 6000 = \boxed{2400}`, '6,000 ÷ 5 = 1,200, and 2 × 1,200 = 2,400.'],
          'The trap: share by work done, not by the rates alone.',
        ], w: { type: 'wkJob', units: 60, people: [{ n: 'Imran', d: 20 }, { n: 'Joseph', d: 30 }], plan: [{ who: [0, 1], days: 8 }, { who: [1] }], day: 18, pay: 6000 } },
      { q: '2 men or 3 women can do a job in 12 days. How long will 4 men and 3 women take to do it together?', opts: ['6 days', '8 days', '3 days', '4 days'], ans: 3, trap: 0,
        trapWhy: '6 days counts only the 4 men. The 3 women also help, so the job takes less time.',
        work: [
          [R`2 \text{ men} = 3 \text{ women}`, 'They do the same job in the same time.'],
          [R`4 \text{ men} = 6 \text{ women}`, 'Double both sides.'],
          [R`4 \text{ men} + 3 \text{ women} = 9 \text{ women}`, '4 men = 6 women, so 6 + 3 = 9 women.'],
          [R`\text{Job} = 3 \times 12 = 36 \text{ woman-days}`, '3 women for 12 days.'],
          [R`\text{Time} = \dfrac{36}{9} = \boxed{4 \text{ days}}`, ''],
          'The trap: 6 days leaves out the 3 women.',
        ], w: { type: 'wkMen', total: 36, men: 9, range: [3, 9], who: ['woman', 'women'] } },
      { q: 'Reena can do a job in 10 days if she works 6 hours a day. How many days will she take if she works 8 hours a day?', opts: ['13⅓ days', '8 days', '7½ days', '7 days'], ans: 2, trap: 0,
        trapWhy: '13⅓ days goes the wrong way. More hours a day finish the job sooner, so the days must go down.',
        work: [
          [R`\text{Job} = 10 \times 6 = 60 \text{ hours}`, 'Days × hours a day.'],
          [R`\text{Days} = \dfrac{60}{8} = \dfrac{15}{2}`, 'Divide the top and the bottom by 4.'],
          [R`= \boxed{7\tfrac{1}{2} \text{ days}}`, ''],
          [R`\text{Check: } 7\tfrac{1}{2} \times 8 = 60 \;\checkmark`, ''],
          'The trap: 10 × 8 ÷ 6 = 13⅓ moves the days the wrong way.',
        ] },
      { q: 'A can do 1/3 of a job in 5 days. B can do 2/5 of the same job in 8 days. How long will they take to do the whole job together?', opts: ['8 4/7 days', '17½ days', '6½ days', '10 days'], ans: 0, trap: 1,
        trapWhy: '17½ is the average of the two full times, 15 and 20 days. Two people together are faster than either one alone.',
        work: [
          [R`A: \dfrac{1}{3} \text{ in 5 days} \;\Rightarrow\; 15 \text{ days}`, 'The whole job is 3 thirds: 3 × 5 = 15.'],
          [R`B: \dfrac{1}{5} \text{ in } 8 \div 2 = 4 \text{ days}`, 'Halve the part and the days.'],
          [R`B: \text{whole job in } 5 \times 4 = 20 \text{ days}`, 'The whole job is 5 fifths.'],
          [R`\text{Job} = 60 \text{ units}`, 'The LCM of 15 and 20 is 60.'],
          [R`\text{Together} = 4 + 3 = 7 \text{ a day}`, '60 ÷ 15 = 4 and 60 ÷ 20 = 3.'],
          [R`\text{Time} = \dfrac{60}{7} = \boxed{8\tfrac{4}{7} \text{ days}}`, '60 ÷ 7 = 8, remainder 4.'],
          'The trap: 17½ averages the days. Add the rates.',
        ], w: { type: 'wkJob', units: 60, people: [{ n: 'A', d: 15 }, { n: 'B', d: 20 }], day: 9 } },
    ],
    sheet: [
      ['Rate', R`Job in $n$ days: $\dfrac{1}{n}$ a day. Work $=$ rate $\times$ time. Take the job as the LCM of the times.`],
      ['Together', R`Add the rates. Two people: $\dfrac{ab}{a + b}$. One from a pair: joint rate $-$ the other's rate.`],
      ['Pairs', R`$P + Q + R = \dfrac{\text{sum of the pair rates}}{2}$. One person: take a pair away from the sum.`],
      ['Efficiency', R`$k$ times as efficient: rate $\times k$, time $\div k$. 50% more: rates $3 : 2$, times $2 : 3$.`],
      ['Man-days', R`$\dfrac{M_1 D_1 H_1}{W_1} = \dfrac{M_2 D_2 H_2}{W_2}$. Extra men $=$ men needed $-$ men already there.`],
      ['Pipes', R`Fill: $+$. Leak or outlet: $-$. Fill in $a$, empty in $b$: full in $\dfrac{ab}{b - a}$ ($b > a$). 30 min $= \tfrac12$ h, not 0.3 h.`],
      ['Stages', R`Add rate $\times$ days for each stage. Someone joins or leaves: count the work before and after.`],
      ['Wages', R`Share the pay in the ratio of work done $=$ rate $\times$ days. Not in the ratio of the days.`],
    ],
  });
})();
