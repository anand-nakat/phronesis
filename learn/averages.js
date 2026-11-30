/* Learn chapter: Averages */
(() => {
  const num = (x) => { const v = r2(x); return Math.abs(v) >= 10000 ? v.toLocaleString('en-IN') : String(v); };
  const sg = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + num(Math.abs(x));
  const zero = (x) => Math.abs(x) < 1e-6;

  // bars with a line: move the line until the ups and downs cancel (mode 'guess'), or share the total equally (mode 'level')
  LW.avgbal = function (root, o) {
    const v = o.vals, n = v.length, lo = o.lo ?? 0, hi = o.hi ?? Math.ceil(Math.max(...v) * 1.15);
    const names = o.names || v.map((_, i) => String(i + 1)), f = (x) => (o.pre || '') + num(x) + (o.unit || '');
    const total = v.reduce((s, x) => s + x, 0), avg = total / n, level = o.mode === 'level';
    const y = (x) => Math.max(0, Math.min(100, ((x - lo) / (hi - lo)) * 100));
    root.innerHTML = `${level ? '<div class="ln-seg"><button type="button" data-m="0">As they are</button><button type="button" data-m="1">Shared equally</button></div>' : ''}
      <div class="ln-avg-plot"><div class="area">
        <div class="cols">${v.map(() => '<div class="c"><i class="f"></i><i class="d"></i><span class="dv"></span></div>').join('')}</div>
        <div class="ln-avg-line"><span></span></div></div>
        <div class="labs">${v.map((_, i) => `<div><b></b><span>${esc(names[i])}</span></div>`).join('')}</div></div>
      ${level ? '' : `<input class="ln-slider" type="range" min="${lo}" max="${hi}" step="${o.step || 1}" value="${o.g ?? lo}" aria-label="Move the line">
      <div class="ln-sl"><span>${f(lo)}</span><span>Move the line</span><span>${f(hi)}</span></div>`}
      <p class="ln-res"></p>`;
    const cols = root.querySelectorAll('.c'), labs = root.querySelectorAll('.labs b'), line = $('.ln-avg-line', root);
    const set = (g, shared) => {
      line.style.bottom = y(g) + '%'; $('span', line).textContent = f(g);
      v.forEach((x, i) => {
        const c = cols[i], val = shared ? avg : x, d = val - g, top = Math.max(val, g), bot = Math.min(val, g);
        $('.f', c).style.height = y(val) + '%';
        const dd = $('.d', c); dd.className = 'd' + (zero(d) ? '' : d > 0 ? ' up' : ' dn'); dd.style.bottom = y(bot) + '%'; dd.style.height = y(top) - y(bot) + '%';
        const dv = $('.dv', c); dv.className = 'dv' + (d > 0 ? ' up' : ' dn'); dv.textContent = zero(d) ? '' : sg(d); dv.style.bottom = y(top) + '%';
        labs[i].textContent = f(val);
      });
      const dev = v.map((x) => x - g), up = dev.filter((d) => d > 0).reduce((s, d) => s + d, 0), dn = dev.filter((d) => d < 0).reduce((s, d) => s + d, 0), net = up + dn;
      $('.ln-res', root).innerHTML = level
        ? (shared ? `Share the total equally: ${f(total)} ÷ ${n} = <b>${f(avg)}</b> each. The total is still <b>${f(total)}</b>.`
          : `Total = ${v.map(num).join(' + ')} = <b>${f(total)}</b>. The line is the average, ${f(avg)}. Above it: <b>${sg(up)}</b>. Below it: <b>${sg(dn)}</b>. They cancel.`)
        : `Above the line: <b>${sg(up)}</b>. Below the line: <b>${sg(dn)}</b>. Net: <b>${zero(net) ? '0' : sg(net)}</b>. ` + (zero(net)
          ? `The ups and downs cancel. So the line is at the average, <b>${f(g)}</b>.`
          : `Average = ${num(g)} ${net > 0 ? '+' : '−'} ${num(Math.abs(net))} ÷ ${n} = <b>${f(avg)}</b>. Move the line there.`);
    };
    if (level) {
      const bs = root.querySelectorAll('.ln-seg button');
      const m = (k) => { bs.forEach((b) => b.classList.toggle('on', +b.dataset.m === k)); set(avg, k === 1); };
      bs.forEach((b) => (b.onclick = () => m(+b.dataset.m))); m(o.shared ? 1 : 0);
    } else { const sl = $('.ln-slider', root); sl.oninput = () => set(+sl.value, false); set(+sl.value, false); }
  };

  // a group (block = count × average) and a member who joins, or one member replaced by another
  LW.avgjoin = function (root, o) {
    const rep = o.mode === 'replace', n = o.n, a = o.a, out = o.out ?? 0, who = o.who || 'New member', grp = o.grp || 'members';
    const f = (x) => (o.pre || '') + num(x) + (o.unit || '');
    const Y0 = 168, H = 130, L = 6, Rx = 240, lo = o.lo || 0, ymax = Math.max(o.max, a, out) * 1.05, yv = (x) => Y0 - (Math.max(0, x - lo) / (ymax - lo)) * H;
    const cw = rep ? 28 : n <= 12 ? (Rx - L - 5) / (n + 1) : 30, gw = Rx - L - 5 - (rep ? 2 * cw + 4 : cw), cx = L + gw + 5;
    const n1 = (x) => String(Math.round(x * 10) / 10);
    root.innerHTML = `<svg class="ln-avg-join" viewBox="0 0 300 212" role="img" aria-label="Group and new member"></svg>
      <label class="ln-avg-lab">${esc(who)}${rep ? ' (joins)' : ''}: <b class="xv"></b>
        <input class="ln-slider" type="range" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${o.x}" aria-label="${esc(who)}"></label>
      <p class="ln-res"></p>`;
    const sl = $('.ln-slider', root);
    const rect = (x, y1, y2, w, cls) => `<rect x="${x}" y="${Math.min(y1, y2)}" width="${w}" height="${Math.abs(y2 - y1)}" class="${cls}"/>`;
    const set = () => {
      const x = +sl.value, nw = rep ? a + (x - out) / n : (n * a + x) / (n + 1);
      const lt = Math.min(yv(a), yv(nw)), lb = Math.max(yv(a), yv(nw));
      const vlab = (xc, v, fill) => {
        const t = yv(v);
        if (t > lb + 4 && Y0 - t >= 22) return `<text class="v${fill ? ' in' : ''}" x="${xc}" y="${t + 16}" text-anchor="middle">${num(v)}</text>`;
        return `<text class="v" x="${xc}" y="${Math.max(14, t < lt - 2 ? t - 5 : lt - 6)}" text-anchor="middle">${num(v)}</text>`;
      };
      let s = rect(L, yv(a), Y0, gw, 'grp');
      if (!zero(nw - a)) { const ya = yv(a), yn = Math.abs(yv(nw) - ya) < 3 ? ya + (nw > a ? -3 : 3) : yv(nw); s += rect(L, ya, yn, gw, nw > a ? 'gain' : 'loss'); }
      if (rep) {
        const jx = cx + cw + 4;
        s += rect(cx, yv(out), Y0, cw, 'out') + rect(jx, yv(x), Y0, cw, 'mem');
        if (x > out) s += rect(jx, yv(x), yv(out), cw, 'extra');
        s += `${vlab(cx + cw / 2, out, false)}${vlab(jx + cw / 2, x, true)}
          <text x="${cx + cw / 2}" y="206" text-anchor="middle" class="sm">leaves</text><text x="${jx + cw / 2}" y="206" text-anchor="middle" class="sm">joins</text>`;
      } else {
        s += rect(cx, yv(x), Y0, cw, 'mem');
        if (x > nw) s += rect(cx, yv(x), yv(nw), cw, 'extra');
        if (!zero(x - nw)) s += `<text x="${cx - 4}" y="${(yv(x) + yv(nw)) / 2 + 4}" text-anchor="end" class="${x > nw ? 'gn' : 'ls'}">${n1(Math.abs(x - nw))} ${x > nw ? 'shared' : 'short'}</text>`;
        s += `${vlab(cx + cw / 2, x, true)}
          <text x="${cx + cw}" y="206" text-anchor="end">${esc(who)}</text>`;
      }
      if (!zero(nw - a)) s += `<text x="${L + 4}" y="${Math.min(yv(a), yv(nw)) - 6}" class="${nw > a ? 'gn' : 'ls'}">${nw > a ? '+' : '−'}${n1(Math.abs(nw - a))} for each</text>`;
      let l1 = yv(a), l2 = yv(nw);
      if (Math.abs(l1 - l2) < 14) { const mid = (l1 + l2) / 2, u = nw >= a ? 1 : -1; l2 = mid - 7 * u; l1 = mid + 7 * u; }
      s += `<line x1="${L}" x2="${Rx}" y1="${yv(a)}" y2="${yv(a)}" class="old"/>
        <line x1="${L}" x2="${Rx}" y1="${yv(nw)}" y2="${yv(nw)}" class="new"/>
        <line x1="2" x2="${Rx + 4}" y1="${Y0}" y2="${Y0}" class="base"/>
        <text x="${Rx + 4}" y="${l1 + 4}" class="ln">old ${n1(a)}</text><text x="${Rx + 4}" y="${l2 + 4}" class="ln nw">new ${n1(nw)}</text>
        <text x="${L + gw / 2}" y="188" text-anchor="middle">${n} ${esc(grp)}: ${n} × ${num(a)} = ${num(n * a)}</text>`;
      $('svg', root).innerHTML = s;
      $('.xv', root).textContent = f(x);
      const T = n * a, d = x - a;
      $('.ln-res', root).innerHTML = rep
        ? `The count stays ${n}. The total changes by ${num(x)} − ${num(out)} = <b>${zero(x - out) ? '0' : sg(x - out)}</b>. So the average changes by ${zero(x - out) ? '0' : sg(x - out)} ÷ ${n} = ${zero(x - out) ? '0' : sg((x - out) / n)}. New average = <b>${f(nw)}</b>.`
        : `Old total = ${n} × ${num(a)} = ${num(T)}. New total = ${num(T)} + ${num(x)} = ${num(T + x)}. New average = ${num(T + x)} ÷ ${n + 1} = <b>${f(nw)}</b>. `
          + (zero(d) ? 'The new member is at the old average, so the average does not change.'
            : `The new member is ${num(Math.abs(d))} ${d > 0 ? 'above' : 'below'} the old average. All ${n + 1} share that ${d > 0 ? 'extra' : 'gap'}: the average ${d > 0 ? 'rises' : 'falls'} by ${num(Math.abs(d))} ÷ ${n + 1} = ${num(Math.abs(d) / (n + 1))}.`);
    };
    sl.oninput = set; set();
  };

  // two groups on a beam: the combined average is the balance point, nearer the bigger group
  LW.avgmix = function (root, o) {
    const a1 = o.a1, a2 = o.a2, l1 = o.l1 || 'Group 1', l2 = o.l2 || 'Group 2', mx = o.max || 50, st = o.step || 1;
    root.innerHTML = `<div class="ln-two"><label>${esc(l1)}: <b class="b1"></b><input class="ln-slider s1" type="range" min="${st}" max="${mx}" step="${st}" value="${o.n1}" aria-label="${esc(l1)} size"></label>
      <label>${esc(l2)}: <b class="b2"></b><input class="ln-slider s2" type="range" min="${st}" max="${mx}" step="${st}" value="${o.n2}" aria-label="${esc(l2)} size"></label></div>
      <svg class="ln-avg-mix" viewBox="0 0 300 162" role="img" aria-label="Two groups on a beam"></svg><p class="ln-res"></p>`;
    const X = (v) => 50 + ((v - a1) / (a2 - a1)) * 200, B = 106;
    const set = () => {
      const n1 = +$('.s1', root).value, n2 = +$('.s2', root).value, N = n1 + n2, T = n1 * a1 + n2 * a2, M = T / N, P = (a1 + a2) / 2;
      const h1 = 20 + (50 * n1) / mx, h2 = 20 + (50 * n2) / mx, xm = X(M);
      $('svg', root).innerHTML = `
        <line x1="${X(P)}" x2="${X(P)}" y1="${B - 9}" y2="${B + 9}" class="plain"/><text x="${X(P)}" y="${B - 13}" text-anchor="middle" class="sm">plain ${num(P)}</text>
        <rect x="${X(a1) - 22}" y="${B - 2 - h1}" width="44" height="${h1}" rx="6" class="g1"/><text x="${X(a1)}" y="${B - 2 - h1 / 2 + 5}" text-anchor="middle" class="in">${n1}</text>
        <rect x="${X(a2) - 22}" y="${B - 2 - h2}" width="44" height="${h2}" rx="6" class="g2"/><text x="${X(a2)}" y="${B - 2 - h2 / 2 + 5}" text-anchor="middle" class="in">${n2}</text>
        <text x="${X(a1)}" y="${B - 8 - h1}" text-anchor="middle">${esc(l1)}</text><text x="${X(a2)}" y="${B - 8 - h2}" text-anchor="middle">${esc(l2)}</text>
        <line x1="${X(a1) - 22}" x2="${X(a2) + 22}" y1="${B}" y2="${B}" class="beam"/>
        <path d="M${xm} ${B + 2}L${xm - 9} ${B + 17}H${xm + 9}Z" class="ful"/>
        <text x="${X(a1)}" y="${B + 33}" text-anchor="middle" class="v">${num(a1)}</text><text x="${X(a2)}" y="${B + 33}" text-anchor="middle" class="v">${num(a2)}</text>
        <text x="${xm}" y="${B + 53}" text-anchor="middle" class="m">combined ${num(M)}</text>`;
      $('.b1', root).textContent = n1; $('.b2', root).textContent = n2;
      const big = n1 > n2 ? [l1, a1] : [l2, a2];
      $('.ln-res', root).innerHTML = `Combined = (${n1} × ${num(a1)} + ${n2} × ${num(a2)}) ÷ ${N} = ${num(T)} ÷ ${N} = <b>${num(M)}</b>. `
        + (n1 === n2 ? 'The groups are the same size. Only now is it the plain average of the two averages.'
          : `It sits nearer ${esc(big[0])} (${num(big[1])}), because that group is bigger. The plain average, ${num(P)}, is wrong here.`);
    };
    root.querySelectorAll('input').forEach((i) => (i.oninput = set)); set();
  };

  learnAdd({
    id: 'averages', title: 'Averages', minutes: 40, css: true,
    blurb: 'Totals, the balance point, a member who joins or leaves, two groups, evenly spaced numbers.',
    ideas: [
      {
        id: 'totals', title: 'Work with totals', line: 'An average is <em>a total shared equally</em>.',
        say: 'Five friends have ₹40, ₹55, ₹35, ₹60 and ₹40. Put the money together: ₹230. Share it equally: ₹46 each. That ₹46 is the average.',
        preview: { type: 'avgbal', mode: 'level', vals: [40, 55, 35, 60, 40], names: ['Asha', 'Ravi', 'Meena', 'Arjun', 'Kiran'], pre: '₹', lo: 0, hi: 70 },
        screens: [
          { kind: 'explore', h: 'Put it together, then share it.', say: 'Tap "Shared equally". The tall bars give to the short bars. The total stays ₹230. So average = total ÷ count, and total = average × count.',
            w: { type: 'avgbal', mode: 'level', vals: [40, 55, 35, 60, 40], names: ['Asha', 'Ravi', 'Meena', 'Arjun', 'Kiran'], pre: '₹', lo: 0, hi: 70 } },
          { kind: 'check', h: 'A batsman averages 36 runs in 8 matches. He scores 165 runs in the first 5 matches. What is his average in the last 3 matches?', opts: ['123', '41', '36', '33'], ans: 1, trap: 0,
            trapWhy: '123 is the <b>total</b> of the last 3 matches. The question asks for the average. Divide by 3.',
            work: [
              [R`\text{Total in 8 matches} = 36 \times 8 = 288`, 'Total = average × count.'],
              [R`\text{Last 3 matches} = 288 - 165 = 123`, 'Take the first 5 matches away from the total.'],
              [R`\text{Their average} = \dfrac{123}{3} = \boxed{41}`, 'The 3 matches share the 123 runs.'],
              [R`\text{Check: } 165 + 3 \times 41 = 288 \;\checkmark`, '165 + 123 = 288.'],
            ] },
          { kind: 'check', h: 'The average of four test scores is 72. What must the fifth score be to make the average of all five 75?', opts: ['75', '78', '87', '90'], ans: 2, trap: 1,
            trapWhy: '78 adds the rise of 3 only once. The fifth score must lift each of the 4 old scores by 3, and also be 75 itself.',
            work: [
              [R`\text{Total of 4 scores} = 72 \times 4 = 288`, 'Total = average × count.'],
              [R`\text{Total for 5 scores} = 75 \times 5 = 375`, 'The new average is 75 over 5 scores.'],
              [R`\text{Fifth score} = 375 - 288 = \boxed{87}`, 'The fifth score fills the gap between the two totals.'],
              [R`\text{Check: } \dfrac{288 + 87}{5} = \dfrac{375}{5} = 75 \;\checkmark`, ''],
              R`Shortcut: the fifth score is 75, plus 3 for each of the 4 old scores: $75 + 4 \times 3 = 87$.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Average $= \dfrac{\text{total}}{\text{count}}$. So total $=$ average $\times$ count.`,
            'Change every average into a total first. Add or take away totals. Divide at the end.',
            R`Average of the rest $= \dfrac{\text{total} - \text{known part}}{\text{count left}}$.`] },
        ],
      },
      {
        id: 'balance', title: 'The balance point', line: 'The average is the <em>balance point</em>: the ups and downs cancel.',
        say: 'Measure each value from the average. The amounts above it and below it are equal. So you can guess a round number, add the ups and downs, and correct the guess.',
        preview: { type: 'avgbal', vals: [43, 51, 46, 54, 41], names: ['T1', 'T2', 'T3', 'T4', 'T5'], lo: 30, hi: 60, g: 47 },
        screens: [
          { kind: 'explore', h: 'Move the line until the ups and downs cancel.', say: 'These are the marks of a student in five tests. The bars start at 30, so the gaps are easy to see. Parts above the line count plus. Parts below the line count minus.',
            w: { type: 'avgbal', vals: [43, 51, 46, 54, 41], names: ['T1', 'T2', 'T3', 'T4', 'T5'], lo: 30, hi: 60, g: 50 } },
          { kind: 'check', h: 'The marks of five students are 62, 68, 74, 59 and 66. Take 65 as a guess. What is the true average?', opts: ['65', '65.8', '69', '66.5'], ans: 1, trap: 2,
            trapWhy: '69 adds the whole net of 4 to the guess. But the net belongs to all five students. Divide it by 5 first.',
            work: [
              [R`\text{Guess} = 65`, 'Take a round number near the middle.'],
              [R`62 - 65 = -3,\;\; 68 - 65 = +3`, 'Find how far each mark is from the guess.'],
              [R`74 - 65 = +9,\;\; 59 - 65 = -6`, ''],
              [R`66 - 65 = +1`, ''],
              [R`\text{Net} = -3 + 3 + 9 - 6 + 1 = +4`, 'Add the ups and the downs.'],
              [R`\text{Share of each} = \dfrac{4}{5} = 0.8`, 'The net is shared by all 5 students.'],
              [R`\text{Average} = 65 + 0.8 = \boxed{65.8}`, 'Correct the guess.'],
              [R`\text{Check: } \dfrac{329}{5} = 65.8 \;\checkmark`, '62 + 68 + 74 + 59 + 66 = 329.'],
            ], w: { type: 'avgbal', vals: [62, 68, 74, 59, 66], names: ['A', 'B', 'C', 'D', 'E'], lo: 50, hi: 80, g: 65, step: 0.2 } },
          { kind: 'check', h: 'The average of 12 numbers is 20. Multiply each number by 3. Then take 4 away from each. What is the new average?', opts: ['56', '60', '12', '64'], ans: 0, trap: 2,
            trapWhy: '12 takes 48 away from the average. But the 48 comes off the <b>total</b>. The average falls by only 4.',
            work: [
              [R`\text{Old total} = 20 \times 12 = 240`, 'Total = average × count.'],
              [R`240 \times 3 = 720`, 'Each number is multiplied by 3. So the total is multiplied by 3.'],
              [R`4 \times 12 = 48`, 'You take 4 from each of the 12 numbers. That is 48 in all.'],
              [R`720 - 48 = 672`, 'This is the new total.'],
              [R`\text{New average} = \dfrac{672}{12} = \boxed{56}`, 'The count is still 12.'],
              R`Quick way: do the same steps to the average. $20 \times 3 - 4 = 56$.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'The ups and downs from the average always add up to 0.',
            R`Average $=$ guess $+ \dfrac{\text{net of ups and downs}}{\text{count}}$.`,
            R`Add k to every value: the average goes up by k. Multiply every value by k: the average is multiplied by k.`] },
        ],
      },
      {
        id: 'join-leave', title: 'A member joins or leaves', line: 'When a member joins or leaves, <em>compare the totals</em>.',
        say: 'Find the total before and the total after. The difference is the member who joined or left. A wrong entry that is corrected works in the same way.',
        preview: { type: 'avgjoin', n: 9, a: 30, x: 50, min: 20, max: 60, who: 'New worker', grp: 'workers' },
        screens: [
          { kind: 'explore', h: 'A tenth worker joins nine workers.', say: 'The block is the group: 9 workers with an average age of 30. Its total is 9 × 30 = 270. The bars start at 20 years. Move the slider. The part of the new worker above the new line is shared by all 10. It fills the thin strip on top of the group.',
            w: { type: 'avgjoin', n: 9, a: 30, x: 50, min: 20, max: 60, lo: 20, who: 'New worker', grp: 'workers' } },
          { kind: 'check', h: 'The average age of the 11 players in a team is 24 years. When the coach is included, the average becomes 26 years. How old is the coach?', opts: ['46', '50', '26', '48'], ans: 3, trap: 0,
            trapWhy: '46 starts from the old average, 24. The coach must give 2 years to each of the 11 players and also have the new average, 26.',
            work: [
              [R`\text{Players' total} = 24 \times 11 = 264`, 'Total = average × count.'],
              [R`\text{Total with the coach} = 26 \times 12 = 312`, 'Now there are 12 people.'],
              [R`\text{Coach} = 312 - 264 = \boxed{48}`, 'The coach is the difference between the two totals. So 48 years.'],
              R`Shortcut: the coach has the new average, plus 2 years for each of the 11 players: $26 + 11 \times 2 = 48$.`,
            ], w: { type: 'avgjoin', n: 11, a: 24, x: 48, min: 20, max: 60, who: 'Coach', grp: 'players' } },
          { kind: 'explore', h: 'One member is replaced.', say: 'A member of 58 kg leaves a group of 8, and a new member joins. The count stays 8. Only the total changes, by (new − old). The bars start at 30 kg. Move the slider.',
            w: { type: 'avgjoin', mode: 'replace', n: 8, a: 50, out: 58, x: 42, min: 30, max: 80, lo: 30, who: 'New member', grp: 'members' } },
          { kind: 'check', h: 'A teacher finds that the average of 20 marks is 56. Later she sees that she read one mark of 38 as 83. What is the correct average?', opts: ['53.75', '58.25', '54', '56'], ans: 0, trap: 1,
            trapWhy: '58.25 adds the error. The wrong mark (83) was bigger than the right mark (38). So the true average is lower.',
            work: [
              [R`\text{Wrong total} = 56 \times 20 = 1120`, 'Total = average × count.'],
              [R`1120 - 83 = 1037`, 'Take out the wrong mark.'],
              [R`1037 + 38 = 1075`, 'Put in the right mark. This is the correct total.'],
              [R`\text{Correct average} = \dfrac{1075}{20} = \boxed{53.75}`, 'The count is still 20.'],
              R`Shortcut: the total was $83 - 38 = 45$ too big. So the average was $45 \div 20 = 2.25$ too big: $56 - 2.25 = 53.75$.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Member who joins or leaves $=$ new total $-$ old total (or the other way round).`,
            R`Joiner $=$ new average $+$ old count $\times$ rise.`,
            R`Replacement: new member $-$ old member $=$ count $\times$ change in average.`,
            R`Wrong entry: correct total $=$ total $-$ wrong value $+$ right value.`] },
        ],
      },
      {
        id: 'two-groups', title: 'Two groups together', line: 'Two groups: the combined average sits <em>nearer the bigger group</em>.',
        say: 'Do not take the plain average of two averages. Add the two totals and divide by the total count. The bigger group pulls the answer towards its own average.',
        preview: { type: 'avgmix', a1: 60, a2: 80, n1: 30, n2: 10, l1: 'Section A', l2: 'Section B', max: 50 },
        screens: [
          { kind: 'explore', h: 'Change the sizes of the two groups.', say: 'The block on each side is a group. Its height shows how many people it has. The beam balances at the combined average. Make one group bigger: the balance point moves towards it.',
            w: { type: 'avgmix', a1: 60, a2: 80, n1: 30, n2: 10, l1: 'Section A', l2: 'Section B', max: 50 } },
          { kind: 'check', h: '30 girls have an average height of 150 cm. 20 boys have an average height of 160 cm. What is the average height of all 50?', opts: ['155 cm', '154 cm', '156 cm', '152 cm'], ans: 1, trap: 0,
            trapWhy: '155 is the plain average of 150 and 160. It is right only when the two groups are the same size. Here there are more girls.',
            work: [
              [R`\text{Girls' total} = 150 \times 30 = 4500`, 'Total = average × count.'],
              [R`\text{Boys' total} = 160 \times 20 = 3200`, ''],
              [R`\text{All} = 4500 + 3200 = 7700`, 'Add the two totals.'],
              [R`\text{Average} = \dfrac{7700}{50} = \boxed{154}`, 'Divide by all 50 students. So 154 cm.'],
              R`The answer is nearer 150 than 160, because there are more girls than boys.`,
            ], w: { type: 'avgmix', a1: 150, a2: 160, n1: 30, n2: 20, l1: 'Girls', l2: 'Boys', max: 50 } },
          { kind: 'explore', h: 'When is the plain average right?', say: 'Make the two sizes equal. Only then does the beam balance at the plain average of the two averages.',
            w: { type: 'avgmix', a1: 40, a2: 70, n1: 10, n2: 30, l1: 'Batch 1', l2: 'Batch 2', max: 40 } },
          { kind: 'check', h: 'The average mark of a class is 60. The boys average 54 and the girls average 69. What is the ratio of boys to girls?', opts: ['1 : 1', '2 : 3', '5 : 4', '3 : 2'], ans: 3, trap: 1,
            trapWhy: '2 : 3 is 6 : 9, the distances in the same order. But the bigger group sits nearer the average. 60 is nearer 54, so there are more boys.',
            work: [
              [R`54b + 69g = 60(b + g)`, 'Let there be b boys and g girls. Both sides are the total of all marks.'],
              [R`54b + 69g = 60b + 60g`, 'Open the bracket.'],
              [R`69g - 60g = 60b - 54b`, 'Put the g terms on one side and the b terms on the other.'],
              [R`9g = 6b`, ''],
              [R`\dfrac{b}{g} = \dfrac{9}{6} = \dfrac{3}{2}`, 'Divide both sides by 6g. Then divide the top and the bottom of 9/6 by 3.'],
              [R`b : g = \boxed{3 : 2}`, ''],
              [R`\text{Check: } \dfrac{3 \times 54 + 2 \times 69}{5} = 60 \;\checkmark`, '162 + 138 = 300, and 300 ÷ 5 = 60.'],
              R`Quick way: the distances from 60 are $60 - 54 = 6$ and $69 - 60 = 9$. The groups are in the opposite ratio, $9 : 6 = 3 : 2$.`,
            ], w: { type: 'avgmix', a1: 54, a2: 69, n1: 30, n2: 20, l1: 'Boys', l2: 'Girls', max: 50 } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Combined average $= \dfrac{n_1 a_1 + n_2 a_2}{n_1 + n_2}$.`,
            'It lies between the two averages, nearer the bigger group.',
            R`The distances are in the opposite ratio: $n_1 : n_2 = (a_2 - M) : (M - a_1)$.`] },
        ],
      },
      {
        id: 'evenly-spaced', title: 'Evenly spaced numbers', line: 'For evenly spaced numbers, the average is <em>the middle number</em>.',
        say: 'In 11, 13, 15, 17, 19 the steps are equal. The ends pair up around the middle. So the average is the middle number, 15. It is also (first + last) ÷ 2.',
        preview: { type: 'avgbal', vals: [11, 13, 15, 17, 19], names: ['1st', '2nd', '3rd', '4th', '5th'], lo: 8, hi: 22, g: 15 },
        screens: [
          { kind: 'explore', h: 'Find the balance point of five odd numbers.', say: 'Move the line. It balances on the middle bar. The first and the last bars are the same distance from it. So are the second and the fourth.',
            w: { type: 'avgbal', vals: [11, 13, 15, 17, 19], names: ['1st', '2nd', '3rd', '4th', '5th'], lo: 8, hi: 22, g: 12 } },
          { kind: 'check', h: 'The average of five consecutive numbers is 34. What is the largest of them?', opts: ['38', '35', '36', '34'], ans: 2, trap: 0,
            trapWhy: '38 takes 34 as the smallest number. But 34 is the average, so it is the middle number.',
            work: [
              [R`\text{Middle number} = 34`, 'For evenly spaced numbers, the average is the middle number.'],
              [R`32,\; 33,\; 34,\; 35,\; 36`, 'Consecutive numbers go up by 1. Write two numbers on each side of 34.'],
              [R`\text{Largest} = \boxed{36}`, ''],
              [R`32 + 33 + 34 + 35 + 36 = 170`, 'Check: add the five numbers.'],
              [R`170 \div 5 = 34 \;\checkmark`, 'The average is 34.'],
            ], w: { type: 'avgbal', vals: [32, 33, 34, 35, 36], names: ['1st', '2nd', '3rd', '4th', '5th'], lo: 28, hi: 38, g: 34 } },
          { kind: 'check', h: 'What is the sum of all the odd numbers from 21 to 59?', opts: ['1,600', '760', '840', '800'], ans: 3, trap: 1,
            trapWhy: '760 uses 19 numbers. 59 − 21 = 38 gives 19 steps of 2. But there is one more number than steps, so there are 20 numbers.',
            work: [
              [R`\text{Average} = \dfrac{21 + 59}{2} = \dfrac{80}{2} = 40`, 'Odd numbers go up in equal steps of 2. So average = (first + last) ÷ 2.'],
              [R`\text{Count} = \dfrac{59 - 21}{2} + 1`, 'Count the steps of 2. Then add 1 for the first number.'],
              [R`= \dfrac{38}{2} + 1 = 19 + 1 = 20`, ''],
              [R`\text{Sum} = 40 \times 20 = \boxed{800}`, 'Sum = average × count.'],
              R`Why "+ 1"? From 21 to 25 there are 2 steps but 3 numbers: 21, 23, 25.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Evenly spaced: average $=$ middle number $= \dfrac{\text{first} + \text{last}}{2}$.`,
            R`Count $= \dfrac{\text{last} - \text{first}}{\text{step}} + 1$. Sum $=$ average $\times$ count.`,
            R`First n natural numbers: average $\dfrac{n + 1}{2}$. First n odd numbers: average n, sum $n^2$.`] },
        ],
      },
    ],
    patterns: [
      {
        id: 'teacher', title: 'The teacher joins the class',
        q: 'The average age of 24 students in a class is 14 years. When the teacher\'s age is included, the average rises by 1 year. How old is the teacher?',
        opts: ['38 years', '15 years', '39 years', '40 years'], ans: 2, trap: 0,
        trapWhy: '38 adds 24 years to the <b>old</b> average, 14. But the teacher must also have the <b>new</b> average, 15, for the teacher\'s own place. So 15 + 24 = 39.',
        steps: [
          { h: 'Find both totals', work: [
            [R`\text{Students' total} = 14 \times 24 = 336`, 'Total = average × count.'],
            [R`\text{New average} = 14 + 1 = 15`, 'The average rises by 1.'],
            [R`15 \times 25 = 375`, 'This is the total with the teacher. Now there are 25 people.'],
          ], w: { type: 'avgjoin', n: 24, a: 14, x: 39, min: 10, max: 60, who: 'Teacher', grp: 'students' } },
          { h: 'Take the difference', work: [
            [R`\text{Teacher} = 375 - 336 = \boxed{39}`, 'The teacher is the only new member. So 39 years.'],
            R`Shortcut: $15 + 24 \times 1 = 39$. The teacher has the new average, plus 1 year for each of the 24 students.`,
          ] },
        ],
        idea: 'The member who joins = new total − old total.', shortcut: R`\text{Joiner} = \text{new avg} + n \times \text{rise}`, trapNote: R`Start from the <b>new</b> average: $15 + 24$, not $14 + 24$.`,
      },
      {
        id: 'wrong-entry', title: 'Marks copied wrongly',
        q: 'The average of 30 marks is 45. Later, the teacher finds two copying errors: 62 was copied as 26, and 35 as 53. What is the correct average?',
        opts: ['44.4', '45.6', '45', '46.2'], ans: 1, trap: 0,
        trapWhy: '44.4 takes the error away. The right marks (97 in all) are bigger than the copied marks (79 in all). So the true average is higher.',
        steps: [
          { h: 'Find the wrong total', work: [
            [R`\text{Wrong total} = 45 \times 30 = 1350`, 'Total = average × count.'],
            [R`\text{Copied marks} = 26 + 53 = 79`, 'These two marks are in the wrong total.'],
            [R`\text{Right marks} = 62 + 35 = 97`, 'These two marks should be there.'],
          ] },
          { h: 'Correct the total', work: [
            [R`1350 - 79 = 1271`, 'Take out the copied marks.'],
            [R`1271 + 97 = 1368`, 'Put in the right marks. This is the correct total.'],
            [R`\text{Average} = \dfrac{1368}{30} = \boxed{45.6}`, 'This is the correct average. The count is still 30.'],
            R`Shortcut: the total was $97 - 79 = 18$ too small. So add $18 \div 30 = 0.6$ to 45.`,
          ] },
        ],
        idea: 'A wrong entry changes the total. It does not change the count.', shortcut: R`\text{Correct avg} = \text{avg} + \dfrac{\text{right} - \text{wrong}}{n}`, trapNote: 'Check the direction. If the right value is bigger than the wrong one, the average goes up.',
      },
      {
        id: 'batsman', title: 'One more innings',
        q: 'A batsman has an average of 42 runs after 15 innings. How many runs must he score in the 16th innings to raise his average to 45?',
        opts: ['90', '87', '48', '93'], ans: 0, trap: 1,
        trapWhy: '87 adds the rise to the <b>old</b> average: 42 + 15 × 3. The 16th innings must also reach the <b>new</b> average itself: 45 + 15 × 3 = 90.',
        steps: [
          { h: 'Find both totals', work: [
            [R`\text{15 innings: } 42 \times 15 = 630`, 'Runs so far. Total = average × count.'],
            [R`\text{16 innings: } 45 \times 16 = 720`, 'Runs needed for the new average over 16 innings.'],
          ], w: { type: 'avgjoin', n: 15, a: 42, x: 90, min: 30, max: 120, who: '16th innings', grp: 'innings' } },
          { h: 'The difference is the 16th innings', work: [
            [R`720 - 630 = \boxed{90}`, 'He must score 90 runs.'],
            [R`\text{Check: } \dfrac{630 + 90}{16} = \dfrac{720}{16} = 45 \;\checkmark`, ''],
            R`Shortcut: $45 + 15 \times 3 = 90$.`,
          ] },
        ],
        idea: 'The new innings lifts every old innings by the rise, and also reaches the new average.', shortcut: R`\text{Score} = \text{new avg} + n \times \text{rise}`, trapNote: R`Do not add $n \times$ rise to the old average.`,
      },
      {
        id: 'two-sections', title: 'Two sections together',
        q: 'Section A has 40 students with an average of 68 marks. Section B has 24 students with an average of 76 marks. What is the average of all 64 students?',
        opts: ['73', '72', '70', '71'], ans: 3, trap: 1,
        trapWhy: '72 is the plain average of 68 and 76. Section A is bigger, so the answer must be nearer 68.',
        steps: [
          { h: 'Find each total', work: [
            [R`\text{A} = 68 \times 40 = 2720`, 'Total = average × count.'],
            [R`\text{B} = 76 \times 24 = 1824`, ''],
            [R`2720 + 1824 = 4544`, 'This is the total of all 64 students.'],
          ] },
          { h: 'Divide by the full count', work: [
            [R`\dfrac{4544}{64} = \boxed{71}`, '64 × 71 = 4,544.'],
            R`Check with distances: $71 - 68 = 3$ and $76 - 71 = 5$. And $3 : 5 = 24 : 40$. The bigger section is nearer.`,
          ], w: { type: 'avgmix', a1: 68, a2: 76, n1: 40, n2: 24, l1: 'Section A', l2: 'Section B', max: 60 } },
        ],
        idea: 'Add the totals. Divide by the total count. The answer leans to the bigger group.', shortcut: R`M = \dfrac{n_1 a_1 + n_2 a_2}{n_1 + n_2}`, trapNote: 'Never take the plain average of two averages, unless the two groups are the same size.',
      },
      {
        id: 'consecutive', title: 'Consecutive even numbers',
        q: 'The sum of five consecutive even numbers is 140. What is the largest of them?',
        opts: ['32', '28', '36', '30'], ans: 0, trap: 2,
        trapWhy: '36 starts at 28 and goes up. But 28 is the average, so it is the middle number, not the smallest.',
        steps: [
          { h: 'Find the middle number', work: [
            [R`\text{Average} = \dfrac{140}{5} = 28`, 'Average = total ÷ count.'],
            [R`\text{Middle number} = 28`, 'For evenly spaced numbers, the average is the middle number.'],
          ], w: { type: 'avgbal', vals: [24, 26, 28, 30, 32], names: ['1st', '2nd', '3rd', '4th', '5th'], lo: 20, hi: 36, g: 28 } },
          { h: 'Step out from the middle', work: [
            [R`24,\; 26,\; 28,\; 30,\; 32`, 'Even numbers go up in steps of 2. Take two steps on each side of 28.'],
            [R`\text{Largest} = \boxed{32}`, ''],
            [R`24 + 26 + 28 + 30 + 32`, 'Check: add the five numbers.'],
            [R`= 140 \;\checkmark`, 'This is the given sum.'],
          ] },
        ],
        idea: 'For evenly spaced numbers, the average is the middle number.', shortcut: R`\text{Largest} = \text{avg} + \dfrac{n - 1}{2} \times \text{step}`, trapNote: 'The average is the middle number. It is not the first number.',
      },
    ],
    practice: [
      { ref: 'p1-2012-12-I-q009', work: [
        [R`\text{First 10: } 4.5 \times 10 = 45`, 'Total = average × count.'],
        [R`\text{Other 30: } 3.5 \times 30 = 105`, ''],
        [R`\text{All 40: } 45 + 105 = 150`, 'Add the two totals.'],
        [R`\dfrac{150}{40} = \boxed{\dfrac{15}{4}}`, 'This is the average. Divide the top and the bottom by 10. 15/4 = 3.75.'],
        R`The trap: the plain average of 4.5 and 3.5 is 4. But the group of 30 is bigger, so the answer is nearer 3.5.`,
      ], w: { type: 'avgmix', a1: 3.5, a2: 4.5, n1: 30, n2: 10, l1: 'Remaining', l2: 'First', max: 40 } },
      { q: 'In a group of 12 friends, one friend who weighs 58 kg leaves. A new friend takes the place. The average weight of the group rises by 1.5 kg. What is the weight of the new friend?',
        opts: ['59.5 kg', '76 kg', '70 kg', '40 kg'], ans: 1, trap: 0,
        trapWhy: '59.5 kg adds only 1.5 kg. The rise of 1.5 kg is for each of the 12 people.',
        work: [
          [R`\text{Rise in total} = 1.5 \times 12 = 18`, 'The count stays 12. Each of the 12 gains 1.5 kg on average.'],
          [R`\text{New friend} = 58 + 18 = \boxed{76}`, 'The new friend brings the old weight plus the whole rise. So 76 kg.'],
          R`The trap: 59.5 kg adds only 1.5 kg. The rise is for every one of the 12 people.`,
        ] },
      { ref: 'p1-2013-06-I-q020', work: [
        [R`a + b + c + d = 100 \times 4 = 400`, 'Total = mean × count.'],
        [R`a + b + d = 400 - 70 = 330`, 'Take c = 70 out.'],
        [R`\text{Mean of the other three} = \dfrac{330}{3} = \boxed{110}`, ''],
        R`Balance check: 70 is 30 below 100. The other three share that 30, so each is 10 above 100 on average: 110.`,
      ] },
      { q: 'The average salary of 10 workers is ₹15,000 a month. One worker leaves. The average salary of the other 9 is ₹14,500. What is the salary of the worker who left?',
        opts: ['₹19,500', '₹15,500', '₹14,500', '₹20,000'], ans: 0, trap: 1,
        trapWhy: '₹15,500 adds only one ₹500. When the worker leaves, the average of each of the 9 who stay falls by ₹500. So the worker had ₹15,000 + 9 × ₹500 = ₹19,500.',
        work: [
          [R`\text{Total of 10} = 15{,}000 \times 10`, 'Total = average × count.'],
          [R`= 1{,}50{,}000`, ''],
          [R`\text{Total of 9} = 14{,}500 \times 9`, ''],
          [R`= 1{,}30{,}500`, ''],
          [R`\text{Left} = 1{,}50{,}000 - 1{,}30{,}500`, 'The worker who left is the difference.'],
          [R`= \boxed{19{,}500}`, 'So the salary was ₹19,500.'],
          R`The trap: ₹15,500 adds only one ₹500. When the worker leaves, the average of each of the 9 who stay falls by ₹500. So the worker had $15{,}000 + 9 \times 500 = 19{,}500$.`,
        ] },
      { ref: 'p1-2013-12-I-q042', work: [
        [R`\text{Total of 40} = 65 \times 40 = 2600`, 'Total = mean × count.'],
        [R`\text{Half} = 40 \div 2 = 20 \text{ students}`, ''],
        [R`\text{Their total} = 45 \times 20 = 900`, ''],
        [R`\text{Other 20} = 2600 - 900 = 1700`, 'Take the first half away from the whole.'],
        [R`\text{Their mean} = \dfrac{1700}{20} = \boxed{85}`, ''],
        R`Balance check: 45 is 20 below 65. The other half is the same size, so it must be 20 above: 85.`,
      ] },
      { q: 'A shop\'s sales in one week are ₹4,150, ₹3,900, ₹4,250, ₹4,000, ₹3,800, ₹4,300 and ₹3,950. What is the average daily sale?',
        opts: ['₹4,000', '₹4,050', '₹4,350', '₹4,100'], ans: 1, trap: 2,
        trapWhy: '₹4,350 adds the whole net of 350 to the guess. The net is shared by 7 days.',
        work: [
          [R`\text{Guess} = 4000`, 'Take a round number near the middle.'],
          [R`+150,\; -100,\; +250,\; 0`, 'Days 1 to 4: each sale minus 4,000.'],
          [R`-200,\; +300,\; -50`, 'Days 5 to 7: each sale minus 4,000.'],
          [R`\text{Net} = 700 - 350 = +350`, 'Ups: 150 + 250 + 300 = 700. Downs: 100 + 200 + 50 = 350.'],
          [R`\text{Share} = 350 \div 7 = 50`, 'Share the net over the 7 days.'],
          [R`\text{Average} = 4000 + 50 = \boxed{4050}`, 'So ₹4,050 a day.'],
          R`The trap: ₹4,350 adds the net without dividing it by 7.`,
        ], w: { type: 'avgbal', vals: [4150, 3900, 4250, 4000, 3800, 4300, 3950], names: ['D1', 'D2', 'D3', 'D4', 'D5', 'D6', 'D7'], lo: 3600, hi: 4400, step: 50, g: 4000 } },
      { q: 'What is the average of all the multiples of 7 from 7 to 140?', opts: ['70', '147', '80.5', '73.5'], ans: 3, trap: 1,
        trapWhy: '147 is first + last. It is the sum of a pair. Divide it by 2 to get the average.',
        work: [
          [R`7,\; 14,\; 21,\; \dots,\; 140`, 'Multiples of 7 go up in equal steps of 7.'],
          [R`\text{Average} = \dfrac{7 + 140}{2}`, 'Evenly spaced: average = (first + last) ÷ 2.'],
          [R`= \dfrac{147}{2} = \boxed{73.5}`, ''],
          R`Another way: the numbers are $7 \times 1, 7 \times 2, \dots, 7 \times 20$. The average of 1 to 20 is $(20 + 1) \div 2 = 10.5$, so the average is $7 \times 10.5 = 73.5$.`,
        ] },
      { q: 'Six years ago, a husband and wife had an average age of 30 years. Today they have a child aged 3 years. What is the average age of the family today?',
        opts: ['21 years', '33 years', '25 years', '26 years'], ans: 2, trap: 0,
        trapWhy: '21 forgets that the husband and the wife are each 6 years older now.',
        work: [
          [R`\text{Couple then} = 30 \times 2 = 60`, 'Total = average × count.'],
          [R`\text{Couple now} = 60 + 6 + 6 = 72`, 'Each of the two is 6 years older.'],
          [R`\text{Family now} = 72 + 3 = 75`, 'Add the child.'],
          [R`\text{Average} = \dfrac{75}{3} = \boxed{25}`, 'There are 3 people now. So 25 years.'],
          R`The trap: $(60 + 3) \div 3 = 21$ forgets that the couple grew 6 years older each.`,
        ] },
      { q: 'The average of 9 results is 50. The average of the first 5 results is 48, and the average of the last 5 results is 54. What is the 5th result?',
        opts: ['62', '60', '51', '58'], ans: 1, trap: 2,
        trapWhy: '51 is the plain average of 48 and 54. The 5th result is in both groups, so find it from the totals.',
        work: [
          [R`\text{All 9} = 50 \times 9 = 450`, 'Total = average × count.'],
          [R`\text{First 5} = 48 \times 5 = 240`, ''],
          [R`\text{Last 5} = 54 \times 5 = 270`, ''],
          [R`240 + 270 = 510`, 'The 5th result is in both groups. So it is counted twice here.'],
          [R`\text{5th result} = 510 - 450 = \boxed{60}`, 'Take away the total of all 9. Only the extra copy of the 5th result is left.'],
          [R`\text{Check: } 240 + 270 - 60 = 450 \;\checkmark`, ''],
        ] },
      { ref: 'p1-2015-12-I-q026', work: [
        [R`\tfrac{1}{3} \times 210 = 70 \text{ students}`, 'One-third of the group.'],
        [R`\text{Others} = 210 - 70 = 140`, ''],
        [R`70 \times 60 = 4200`, 'Total of the first group: total = mean × count.'],
        [R`140 \times 78 = 10{,}920`, 'Total of the second group.'],
        [R`4200 + 10{,}920 = 15{,}120`, 'Total of all 210.'],
        [R`\dfrac{15{,}120}{210} = \boxed{72}`, '210 × 72 = 15,120.'],
        R`Quick way: the groups are $70 : 140 = 1 : 2$. So the mean is $\dfrac{1 \times 60 + 2 \times 78}{3} = \dfrac{216}{3} = 72$.`,
      ], w: { type: 'avgmix', a1: 60, a2: 78, n1: 70, n2: 140, l1: 'One-third', l2: 'Two-thirds', max: 200, step: 10 } },
      { q: 'In the first 10 overs of a 50-over match, a team scores at 6 runs an over. What run rate does it need in the other 40 overs to make 282 runs in all?',
        opts: ['5.55', '7.05', '6.6', '5.4'], ans: 0, trap: 1,
        trapWhy: '7.05 is 282 ÷ 40. It forgets the 60 runs that the team has already made.',
        work: [
          [R`\text{Runs so far} = 6 \times 10 = 60`, 'Total = average × count.'],
          [R`\text{Runs still needed} = 282 - 60 = 222`, ''],
          [R`\text{Rate} = \dfrac{222}{40} = \boxed{5.55}`, '222 ÷ 40 = 5.55 runs an over.'],
          R`The trap: $282 \div 40 = 7.05$ forgets the 60 runs already made.`,
        ] },
      { q: 'Which statement about an average is always true?',
        opts: ['If every value is doubled, the average does not change.', 'The average is always one of the values.', 'If every value falls by 3, the average falls by 3.', 'Two groups together have the plain average of their two averages.'], ans: 2, trap: 3,
        trapWhy: 'The plain average of two averages is right only when the two groups are the same size.',
        work: [
          [R`2,\; 4,\; 9:\;\; \text{average} = 15 \div 3 = 5`, 'Take three small numbers. Test each statement on them.'],
          [R`4,\; 8,\; 18:\;\; \text{average} = 30 \div 3 = 10`, 'Statement 1: double them. The average doubles too. False.'],
          [R`5 \text{ is not in } 2,\; 4,\; 9`, 'Statement 2: the average need not be one of the values. False.'],
          [R`-1,\; 1,\; 6:\;\; \text{average} = 6 \div 3 = 2`, 'Statement 3: take 3 from each. The average falls from 5 to 2. True.'],
          [R`\text{Total falls by } 3 \times n = 3n`, 'Statement 3 in general: take 3 from each of n values.'],
          [R`\text{Average falls by } \dfrac{3n}{n} = 3`, 'This is true for any n values.'],
          [R`\text{Statement 4: false}`, 'It works only when the two groups are the same size (idea 4).'],
          [R`\text{Always true} = \boxed{\text{statement 3}}`, ''],
        ] },
    ],
    sheet: [
      ['Average', R`Average $= \dfrac{\text{total}}{\text{count}}$. Total $=$ average $\times$ count. Work with totals.`],
      ['Balance', R`Ups and downs from the average add to 0. Average $=$ guess $+ \dfrac{\text{net}}{n}$.`],
      ['Same change', R`Add k to every value: the average goes up by k. Multiply every value by k: the average is multiplied by k.`],
      ['Joins, leaves', R`Member $=$ new total $-$ old total. Joiner $=$ new average $+ n \times$ rise.`],
      ['Replaced', R`New $-$ old member $= n \times$ change in average. Wrong entry: average changes by $\dfrac{\text{right} - \text{wrong}}{n}$.`],
      ['Two groups', R`$M = \dfrac{n_1 a_1 + n_2 a_2}{n_1 + n_2}$, nearer the bigger group. $n_1 : n_2 = (a_2 - M) : (M - a_1)$.`],
      ['Evenly spaced', R`Average $=$ middle $= \dfrac{\text{first} + \text{last}}{2}$. Count $= \dfrac{\text{last} - \text{first}}{\text{step}} + 1$. First n odd numbers: sum $n^2$.`],
    ],
  });
})();
