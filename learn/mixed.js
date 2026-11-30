/* Learn chapter: Mixed statements (the NTA statement-check and match-list format) */
(() => {
  const letters = (s) => String(s).match(/\b[A-E]\b/g) || [];
  const andList = (a) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
  const pairs = (s) => Object.fromEntries((String(s).match(/[A-E]\s*-\s*[IV]+/g) || []).map((p) => p.split(/\s*-\s*/)));
  const anc = (x) => (x < 60 ? 'start' : x > 280 ? 'end' : 'middle');
  // question text for idea checks (raw HTML): statements as block lines
  const SQ = (lead, sts, ask) => `${lead}<span class="ln-mx-q">${sts.map(([k, t]) => `<span><b>${k}.</b> ${t}</span>`).join('')}</span>${ask ? `<span class="ln-mx-ask">${ask}</span>` : ''}`;
  const MQ = (lead, l1, l2, ask) => `${lead}<span class="ln-mx-q"><span class="h">List-I</span>${l1.map(([k, t]) => `<span><b>${k}.</b> ${t}</span>`).join('')}
    <span class="h">List-II</span><span>${l2.map(([k, t]) => `<b>${k}.</b> ${t}`).join(' &nbsp; ')}</span></span>${ask ? `<span class="ln-mx-ask">${ask}</span>` : ''}`;
  // pattern question text (plain text: shown with line breaks on the pattern page and the pattern card)
  const PQ = (lead, sts, tail) => [lead, ...sts.map(([k, t]) => `${k}. ${t}`), ...(tail ? [tail] : [])].join('\n');
  // practice question text (markdown)
  const MD = (lead, sts) => `${lead}\n\n${sts.map(([k, t]) => `${k}. ${t}`).join('\n')}\n\nChoose the correct answer from the options below.`;
  const MDT = (l1, l2, h2) => `Match List-I with List-II.\n\n| List-I | List-II${h2 ? ' ' + h2 : ''} |\n|---|---|\n${l1.map(([k, t], i) => `| ${k}. ${t} | ${l2[i][0]}. ${l2[i][1]} |`).join('\n')}\n\nChoose the correct answer from the options below.`;

  // option-elimination board: mark statements True / False; options that disagree are crossed out
  LW.mxElim = function (root, o) {
    const keys = o.st.map((s) => s[0]), sets = o.opts.map((t) => new Set(letters(t))), marks = { ...(o.marks || {}) };
    root.innerHTML = `<div class="ln-mx"><div class="ln-mx-sts">${o.st.map(([k, t, cost]) => `<div class="ln-mx-row" data-k="${k}">
        <b class="ln-mx-l">${k}</b><div class="ln-mx-tx">${t ? `<span>${t}</span>` : `<span class="muted">Statement ${k}</span>`}${cost ? ` <span class="ln-mx-cost ${cost}">${cost}</span>` : ''}<small class="ln-mx-in"></small></div>
        <div class="ln-mx-tg" role="group" aria-label="Statement ${k}">${[['t', 'True'], ['f', 'False'], ['u', '?']].map(([v, l]) => `<button type="button" data-v="${v}">${l}</button>`).join('')}</div></div>`).join('')}</div>
      <div class="ln-mx-opts">${o.opts.map((t, i) => `<div class="ln-mx-o"><span class="k">${i + 1}</span><span><span class="ot">${esc(t)}</span><small class="why"></small></span></div>`).join('')}</div>
      <p class="ln-res"></p></div>`;
    const why = (i) => {
      for (const k of keys) {
        if (marks[k] === 't' && !sets[i].has(k)) return `${k} is true, but this option leaves it out`;
        if (marks[k] === 'f' && sets[i].has(k)) return `${k} is false, but this option holds it`;
      }
      return '';
    };
    const draw = () => {
      const W = o.opts.map((_, i) => why(i)), live = W.map((w, i) => (w ? -1 : i)).filter((i) => i >= 0);
      root.querySelectorAll('.ln-mx-o').forEach((el, i) => {
        el.classList.toggle('out', !!W[i]); el.classList.toggle('win', live.length === 1 && live[0] === i); $('.why', el).textContent = W[i];
      });
      root.querySelectorAll('.ln-mx-row').forEach((row) => {
        const k = row.dataset.k, m = marks[k] || 'u', n = live.filter((i) => sets[i].has(k)).length, el = $('.ln-mx-in', row);
        row.dataset.m = m;
        row.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === m));
        const free = m === 'u' && live.length > 0 && (n === 0 || n === live.length);
        el.textContent = m !== 'u' ? (m === 't' ? 'checked: true' : 'checked: false') : !live.length ? '' : n === live.length ? 'in every option left: no need to check'
          : n === 0 ? 'in no option left: no need to check' : `in ${n} of the ${live.length} options left`;
        el.classList.toggle('free', free);
      });
      const done = keys.filter((k) => marks[k] === 't' || marks[k] === 'f').length, s = done === 1 ? '' : 's';
      $('.ln-res', root).innerHTML = !done ? 'Tap True or False after you check a statement. Options that disagree are crossed out.'
        : !live.length ? 'No option fits these marks. One mark must be wrong: check that sum again.'
          : live.length === 1 ? `You checked <b>${done}</b> statement${s}. Only option <b>${live[0] + 1}</b> is left: <b>${esc(o.opts[live[0]])}</b>.`
            : `You checked <b>${done}</b> statement${s}. Options <b>${andList(live.map((i) => i + 1))}</b> are left. Check a statement that is in some of them, not all.`;
    };
    root.querySelectorAll('.ln-mx-row').forEach((row) => row.querySelectorAll('button').forEach((b) => (b.onclick = () => { marks[row.dataset.k] = b.dataset.v; draw(); })));
    draw();
  };

  // match-list board: fix pairs; options that disagree are crossed out; the last pair fills itself
  LW.mxMatch = function (root, o) {
    const maps = o.opts.map(pairs), pick = { ...(o.fix || {}) }, val = Object.fromEntries(o.L2);
    root.innerHTML = `<div class="ln-mx"><div class="ln-mx-l2"><span>List-II</span>${o.L2.map(([r, v]) => `<b><small>${r}</small>${v}</b>`).join('')}</div>
      <div class="ln-mx-sts">${o.L1.map(([k, t]) => `<div class="ln-mx-row mt" data-k="${k}"><b class="ln-mx-l">${k}</b><div class="ln-mx-tx"><span>${t}</span><small class="ln-mx-in"></small></div>
        <div class="ln-mx-tg" role="group" aria-label="Pair for ${k}">${o.L2.map(([r]) => `<button type="button" data-v="${r}">${r}</button>`).join('')}</div></div>`).join('')}</div>
      <div class="ln-mx-opts">${o.opts.map((t, i) => `<div class="ln-mx-o"><span class="k">${i + 1}</span><span><span class="ot">${esc(t)}</span><small class="why"></small></span></div>`).join('')}</div>
      <p class="ln-res"></p></div>`;
    const draw = () => {
      const set = { ...pick }, open = o.L1.map((x) => x[0]).filter((k) => !set[k]), used = new Set(Object.values(set));
      const left = o.L2.map((x) => x[0]).filter((r) => !used.has(r));
      let free = null;
      if (open.length === 1 && left.length === 1) { free = open[0]; set[free] = left[0]; }
      const W = maps.map((m) => { for (const [k] of o.L1) if (set[k] && m[k] !== set[k]) return `${k} goes with ${set[k]}, not ${m[k]}`; return ''; });
      const live = W.map((w, i) => (w ? -1 : i)).filter((i) => i >= 0);
      root.querySelectorAll('.ln-mx-o').forEach((el, i) => {
        el.classList.toggle('out', !!W[i]); el.classList.toggle('win', live.length === 1 && live[0] === i); $('.why', el).textContent = W[i];
      });
      root.querySelectorAll('.ln-mx-row').forEach((row) => {
        const k = row.dataset.k;
        row.classList.toggle('free', k === free); row.dataset.m = set[k] ? 'set' : 'u';
        row.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === set[k]));
        $('.ln-mx-in', row).textContent = k === free ? `free: ${set[k]} is the only item left` : set[k] ? `${k}-${set[k]} (${val[set[k]]})` : 'tap the List-II item that fits';
      });
      const n = Object.keys(pick).length, s = n === 1 ? '' : 's';
      $('.ln-res', root).innerHTML = !n ? 'Tap the List-II item for the pair you are surest of. Options that disagree are crossed out. Tap again to clear.'
        : !live.length ? 'No option has all these pairs. One pair must be wrong: check that sum again.'
          : live.length === 1 ? `You fixed <b>${n}</b> pair${s}${free ? ` and <b>${free}-${set[free]}</b> came free` : ''}. Only option <b>${live[0] + 1}</b> is left.`
            : `You fixed <b>${n}</b> pair${s}. Options <b>${andList(live.map((i) => i + 1))}</b> are left. Fix a pair on which they differ.`;
    };
    root.querySelectorAll('.ln-mx-row').forEach((row) => row.querySelectorAll('button').forEach((b) => (b.onclick = () => {
      const k = row.dataset.k, v = b.dataset.v;
      if (pick[k] === v) delete pick[k];
      else { for (const j of Object.keys(pick)) if (pick[j] === v) delete pick[j]; pick[k] = v; }
      draw();
    })));
    draw();
  };

  // estimate on a number line: is the true value near the claim, or clearly on one side?
  LW.mxEst = function (root, o) {
    const X0 = 20, X1 = 320, X = (v) => X0 + ((v - o.lo) / (o.hi - o.lo)) * (X1 - X0), y = 58;
    root.innerHTML = `<div class="ln-mx"><p class="ln-mx-claim">${o.claim}</p>
      <div class="ln-seg">${o.steps.map((s, i) => `<button type="button" data-i="${i}">${s.b}</button>`).join('')}</div>
      <svg class="ln-mx-svg" viewBox="0 0 340 92" role="img" aria-label="Number line"></svg><p class="ln-res"></p></div>`;
    const draw = (i) => {
      const s = o.steps[i];
      root.querySelectorAll('.ln-seg button').forEach((b) => b.classList.toggle('on', +b.dataset.i === i));
      let g = `<line class="axis" x1="${X0}" y1="${y}" x2="${X1}" y2="${y}"/>`;
      for (let v = o.lo; v <= o.hi + 1e-9; v += o.step) g += `<line class="tick" x1="${X(v)}" y1="${y - 4}" x2="${X(v)}" y2="${y + 4}"/><text x="${X(v)}" y="${y + 20}" text-anchor="middle">${r2(v)}</text>`;
      if (s.band) {
        const a = X(s.band[0]), b = X(s.band[1]);
        g += `<rect class="band" x="${a}" y="${y - 9}" width="${b - a}" height="18" rx="4"/><text class="ac" x="${(a + b) / 2}" y="${y - 16}" text-anchor="${anc((a + b) / 2)}">${s.lab || 'true value is here'}</text>`;
      } else g += `<circle class="est" cx="${X(s.v)}" cy="${y}" r="7"/><text class="ac" x="${X(s.v)}" y="${y - 16}" text-anchor="${anc(X(s.v))}">${s.lab || r2(s.v)}</text>`;
      g += `<line class="claim" x1="${X(o.cv)}" y1="8" x2="${X(o.cv)}" y2="${y + 10}"/><text class="wa" x="${X(o.cv)}" y="10" text-anchor="${anc(X(o.cv)) === 'end' ? 'end' : 'start'}" dx="${anc(X(o.cv)) === 'end' ? -5 : 5}">claim ${o.cv}</text>`;
      $('svg', root).innerHTML = g;
      $('.ln-res', root).innerHTML = s.say;
    };
    root.querySelectorAll('.ln-seg button').forEach((b) => (b.onclick = () => draw(+b.dataset.i)));
    draw(o.start || 0);
  };

  /* ---------- shared examples ---------- */
  const S1 = [['A', '25% of 360 is 90.'], ['B', '₹2,000 at 10% simple interest for 3 years earns ₹600.'], ['C', 'The average of 12, 15 and 21 is 17.'], ['D', 'A cyclist at 18 km/h covers 300 m in one minute.']];
  const O1 = ['A, B and C only', 'A, B and D only', 'A and D only', 'B, C and D only'];
  const S2 = [['A', '15% of 80 is 12.', 'quick'], ['B', '₹10,000 at 10% compound interest for 2 years earns ₹2,100.', 'long'],
    ['C', 'The average of the first five odd numbers is 5.', 'quick'], ['D', '₹6,000 shared in the ratio 2 : 3 gives a larger share of ₹3,000.', 'quick']];
  const O2 = ['A and B only', 'A, B and C only', 'B, C and D only', 'A, C and D only'];
  const M1 = { L1: [['A', '20% of 45'], ['B', 'Simple interest (₹) on ₹500 at 4% a year for 3 years'], ['C', 'The average of 8, 12, 14 and 18'], ['D', 'Hours to cover 156 km at 52 km/h']],
    L2: [['I', '3'], ['II', '9'], ['III', '13'], ['IV', '60']], opts: ['A-II, B-IV, C-I, D-III', 'A-IV, B-II, C-III, D-I', 'A-II, B-IV, C-III, D-I', 'A-III, B-IV, C-II, D-I'] };
  const E1 = { claim: 'Claim: 21% of 389 is 91.7.', cv: 91.7, lo: 70, hi: 100, step: 5, steps: [
    { b: 'Round', v: 80, lab: 'about 80', say: 'Round: 21% is about 20% = 1/5, and 389 is about 400. 400 ÷ 5 = <b>80</b>. The claim 91.7 is far from 80.' },
    { b: 'Bounds', band: [77.8, 84], say: 'Bounds: the true value is more than 20% of 389 = 77.8 and less than 21% of 400 = 84. The claim 91.7 is outside this band, so it is <b>false</b>.' },
    { b: 'Exact', v: 81.69, say: 'Exact: 0.21 × 389 = <b>81.69</b>. You did not need it to reject the claim.' }] };
  const E2 = { claim: 'Claim: a car goes 60 km at 30 km/h and 60 km more at 60 km/h. Its average speed is 45 km/h.', cv: 45, lo: 25, hi: 65, step: 5, steps: [
    { b: 'Range', band: [30, 60], lab: 'between the speeds', say: 'The average speed must lie between the two speeds, 30 and 60 km/h. The claim 45 is inside this range, so it is not decided yet.' },
    { b: 'Which side?', band: [30, 45], lab: 'below the middle', say: 'The distances are equal, so the car spends more time at 30 km/h. The average leans to 30 and is <b>below 45</b>. The claim is false.' },
    { b: 'Exact', v: 40, lab: '40', say: 'Exact: 2 × 30 × 60 ÷ 90 = <b>40 km/h</b>. You did not need it to reject 45.' }] };

  learnAdd({
    id: 'mixed', title: 'Mixed statements', minutes: 45, css: true,
    blurb: 'The new NTA format: one question with four small sums. Read the options, check the easy statements first and cross out.',
    ideas: [
      {
        id: 'read-options', title: 'Read the options first', line: 'Read the <em>options</em> before you calculate.',
        say: 'Each option is a list of statements. A statement in every option must be correct, so you need not check it. Check first a statement that splits the options.',
        preview: { type: 'mxElim', st: S1, opts: O1 },
        screens: [
          { kind: 'explore', h: 'Each option is a list of statements.', say: 'Each row shows how many options hold that statement. Tap True or False for a statement. The options that disagree are crossed out.',
            w: { type: 'mxElim', st: S1, opts: O1 } },
          { kind: 'check', h: SQ('The four options of a question are:', [['1', 'A and B only'], ['2', 'A, B and C only'], ['3', 'A, B and D only'], ['4', 'A, C and D only']], 'Which statement do you <b>not</b> need to check?'),
            opts: ['B', 'C', 'A', 'D'], ans: 2, trap: 0,
            trapWhy: 'B is in three options, but option 4 leaves it out. If B is false, option 4 is still possible. So the answer to B can still change the result.',
            work: [
              [R`\text{A: options } 1, 2, 3, 4`, 'List the options that hold each statement.'],
              [R`\text{B: options } 1, 2, 3`, 'Option 4 leaves B out.'],
              [R`\text{C: options } 2, 4`, ''],
              [R`\text{D: options } 3, 4`, ''],
              [R`\text{Every option holds A}`, 'Whatever the answer is, A is in it. So A must be correct.'],
              [R`\boxed{\text{A}}`, 'A check of A cannot cross out any option.'],
              'In the same way, a statement that is in no option must be false. Do not spend time on it.',
            ] },
          { kind: 'explore', h: 'A statement in half the options splits them.', say: 'C is in 2 of the 4 options. It is false: 12 + 15 + 21 = 48, and 48 ÷ 3 = 16, not 17. So two options are gone. Now A and D are in every option left. Only B can decide. Mark B True.',
            w: { type: 'mxElim', st: S1, opts: O1, marks: { C: 'f' } } },
          { kind: 'check', h: SQ('The options are:', [['1', 'A and B only'], ['2', 'A, B and C only'], ['3', 'C and D only'], ['4', 'B and D only']], 'You find that A is correct. Which <b>one</b> statement do you check next?'),
            opts: ['B', 'C', 'D', 'All of B, C and D'], ans: 1, trap: 0,
            trapWhy: 'B is in both options that are left (1 and 2). Its answer cannot split them. Only C is in one of them and not in the other.',
            work: [
              [R`\text{A true} \Rightarrow \text{drop options } 3, 4`, 'Options 3 and 4 leave A out.'],
              [R`\text{Left: } 1 \text{ (A, B)},\; 2 \text{ (A, B, C)}`, ''],
              [R`\text{B: in both}`, 'B cannot split them.'],
              [R`\text{D: in neither}`, 'D cannot split them either.'],
              [R`\text{C: in option 2 only}`, 'C true gives option 2. C false gives option 1.'],
              [R`\boxed{\text{C}}`, 'One more check decides the answer.'],
            ], w: { type: 'mxElim', st: [['A'], ['B'], ['C'], ['D']], opts: ['A and B only', 'A, B and C only', 'C and D only', 'B and D only'], marks: { A: 't' } } },
          { kind: 'recap', h: 'In one line', lines: [
            'Before you calculate, list which options hold each statement.',
            'A statement in every option is correct. A statement in no option is false. Skip both.',
            'Check first a statement that is in about half the options. Its answer crosses out the most.',
            'True: cross out the options without it. False: cross out the options with it.'] },
        ],
      },
      {
        id: 'cheapest-first', title: 'Do the cheapest check first', line: 'Check the <em>cheapest</em> statement first, then cross out.',
        say: 'Some statements take ten seconds, some take two minutes. Do the quick ones first. Each answer crosses out options, and often you never need the long sum.',
        preview: { type: 'mxElim', st: S2, opts: O2 },
        screens: [
          { kind: 'explore', h: 'Quick checks first.', say: 'The chips show how long each sum takes. Do the quick ones. D is false: 3/5 of 6,000 is 3,600. C is true: 1 + 3 + 5 + 7 + 9 = 25, and 25 ÷ 5 = 5. Mark them and see what is left. You never need the long sum B.',
            w: { type: 'mxElim', st: S2, opts: O2 } },
          { kind: 'check', h: SQ('Which statements are correct?', [['A', '₹12,000 at 10% compound interest for 2 years earns ₹2,520.'], ['B', 'A train 150 m long at 54 km/h passes a pole in 10 seconds.'], ['C', '12.5% of 720 is 80.'], ['D', 'The average of 10, 20, 30 and 40 is 25.']]),
            opts: ['A, B and D only', 'B, C and D only', 'A, C and D only', 'A, B and C only'], ans: 0, trap: 3,
            trapWhy: 'This option says C is correct and D is false. But 12.5% = 1/8, and 720 ÷ 8 = 90, not 80. And 10 + 20 + 30 + 40 = 100, and 100 ÷ 4 = 25.',
            work: [
              'Each option leaves out exactly one statement. So exactly one statement is false. Find it with the quickest check.',
              [R`12.5\% = \dfrac{1}{8}`, 'Statement C, the quickest. You learnt this in Percentage, idea 1.'],
              [R`\dfrac{1}{8} \times 720 = 720 \div 8 = 90`, ''],
              [R`90 \ne 80`, 'C is false.'],
              [R`\text{Drop options 2, 3, 4}`, 'They all hold C.'],
              [R`\boxed{\text{A, B and D only}}`, 'Only option 1 leaves C out.'],
              [R`12000 \times 1.1 \times 1.1 = 14520`, 'Check A if time allows. Amount after 2 years.'],
              [R`14520 - 12000 = 2520 \;\checkmark`, 'A is true.'],
              [R`54 \times \dfrac{5}{18} = 15 \text{ m/s}`, 'Check B. km/h to m/s: multiply by 5/18.'],
              [R`150 \div 15 = 10 \text{ s} \;\checkmark`, 'B is true.'],
            ], w: { type: 'mxElim', st: [['A', 'CI on ₹12,000 is ₹2,520', 'long'], ['B', 'Train passes the pole in 10 s', 'long'], ['C', '12.5% of 720 is 80', 'quick'], ['D', 'Average of 10, 20, 30, 40 is 25', 'quick']],
              opts: ['A, B and D only', 'B, C and D only', 'A, C and D only', 'A, B and C only'], marks: { C: 'f' } } },
          { kind: 'check', h: SQ('Which statements are correct?', [['A', '3/5 of 85 is 51.'], ['B', '₹7,500 at 6% simple interest for 4 years earns ₹1,800.'], ['C', 'A man walks 6 km in 1 hour 15 minutes. His speed is 5 km/h.'], ['D', 'If a : b = 2 : 3 and b : c = 4 : 5, then a : c = 2 : 5.']], 'Check only A and D. Which option is left?'),
            opts: ['B and C only', 'C and D only', 'A and B only', 'A, C and D only'], ans: 2, trap: 3,
            trapWhy: 'This option says D is correct. But you cannot join 2 : 3 and 4 : 5 by taking the first and the last numbers. b is 3 in one ratio and 4 in the other.',
            work: [
              [R`85 \div 5 = 17`, 'Statement A. First find one-fifth of 85.'],
              [R`17 \times 3 = 51 \;\checkmark`, 'Three-fifths is 3 times one-fifth. A is true.'],
              [R`\text{Drop options 1 and 2}`, 'They leave A out.'],
              [R`\dfrac{a}{c} = \dfrac{a}{b} \times \dfrac{b}{c}`, 'Statement D. b cancels. You learnt this in Ratio and proportion.'],
              [R`= \dfrac{2}{3} \times \dfrac{4}{5} = \dfrac{8}{15}`, 'Multiply the tops and the bottoms.'],
              [R`8 : 15 \ne 2 : 5`, 'D is false.'],
              [R`\text{Drop option 4}`, 'It holds D.'],
              [R`\boxed{\text{A and B only}}`, 'Only option 3 is left.'],
              [R`\dfrac{7500 \times 6 \times 4}{100} = 1800 \;\checkmark`, 'Check B if time allows. SI = P × R × T ÷ 100. 7,500 ÷ 100 = 75, and 75 × 24 = 1,800.'],
              [R`6 \div 1.25 = 4.8 \text{ km/h}`, 'Check C. 1 hour 15 minutes = 1.25 hours. 4.8, not 5: C is false.'],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Sort the statements: quick (a per cent, a fraction, a unit change) and long (compound interest, several steps).',
            'Do the quick ones first. After each one, cross out options.',
            'When one option is left, stop. Check the rest only if time allows.',
            'If each option leaves out one statement, look for the one false statement.'] },
        ],
      },
      {
        id: 'estimate', title: 'Estimate, do not compute', line: 'Often you only need to know: is it <em>bigger or smaller</em>?',
        say: 'A statement claims a number. You do not need the exact value, only enough to say yes or no. Round to friendly numbers and see which side of the claim you land on.',
        preview: { type: 'mxEst', ...E1, start: 1 },
        screens: [
          { kind: 'explore', h: 'Round first. Go exact only if you must.', say: 'Tap Round, Bounds and Exact. Watch where the true value can be. The claim is far outside, so the rough work is enough.',
            w: { type: 'mxEst', ...E1 } },
          { kind: 'check', h: 'Which claim is surely false, without a full sum?',
            opts: ['19% of 410 is 77.9', '₹1,000 at 10% compound interest for 2 years earns ₹210', '0.25 × 0.4 = 0.1', 'The average of 48, 52 and 61 is 47'], ans: 3, trap: 1,
            trapWhy: '₹210 looks wrong because 10% for 2 years is ₹200. But compound interest also earns interest on the first year\'s ₹100: 1,000 × 1.1 × 1.1 = 1,210. So ₹210 is right.',
            work: [
              [R`\text{Smallest} = 48,\; \text{largest} = 61`, 'An average is a balance point (Averages). It lies between the smallest and the largest value.'],
              [R`47 < 48`, 'The claim is below the smallest value.'],
              [R`\boxed{\text{Average } 47 \text{ is false}}`, 'No sum was needed.'],
              [R`48 + 52 + 61 = 161`, 'Check: the true average.'],
              [R`161 \div 3 = 53\tfrac{2}{3}`, '3 × 53 = 159, and 2 is left over.'],
              R`The other three are true: $0.19 \times 410 = 77.9$; $1000 \times 1.21 - 1000 = 210$; $0.25 \times 0.4 = 0.1$.`,
            ] },
          { kind: 'explore', h: 'Which side of the middle?', say: 'Some claims fail on a "bigger or smaller" test. Tap the buttons. Equal distances at two speeds always give an average below the simple average.',
            w: { type: 'mxEst', ...E2 } },
          { kind: 'check', h: SQ('Estimate. Do not work out exact values. Which statements are correct?', [['A', '2.9% of 7,960 is more than 240.'], ['B', 'A car at 62 km/h covers more than 300 km in 5 hours.'], ['C', '4/7 is more than 55%.'], ['D', '₹9,800 at 9.5% simple interest earns more than ₹1,000 in a year.']]),
            opts: ['A and B only', 'B and C only', 'A, C and D only', 'B, C and D only'], ans: 1, trap: 0,
            trapWhy: 'This option says A is correct. 3% of 8,000 is exactly 240. But the true numbers, 2.9% and 7,960, are both smaller. So the value is less than 240.',
            work: [
              [R`3\% \text{ of } 8000 = 240`, 'Statement A. Round both numbers up: 2.9% to 3%, 7,960 to 8,000.'],
              [R`2.9\% \text{ of } 7960 < 240`, 'Both true numbers are smaller, so the value is less. A is false.'],
              [R`60 \times 5 = 300`, 'Statement B. Round 62 down to 60.'],
              [R`62 \times 5 > 300`, 'The true speed is higher, so the distance is more. B is true.'],
              [R`55\% \text{ of } 7 = 3.85`, 'Statement C. Compare 4/7 with 55%: find 55% of the bottom number, 7.'],
              [R`4 > 3.85 \;\Rightarrow\; \dfrac{4}{7} > 55\%`, 'C is true.'],
              [R`10\% \text{ of } 10000 = 1000`, 'Statement D. Round both numbers up.'],
              [R`9.5\% \text{ of } 9800 < 1000`, 'Both true numbers are smaller. D is false.'],
              [R`\boxed{\text{B and C only}}`, 'Option 2.'],
              R`Exact values, if you want them: $0.029 \times 7960 = 230.84$; $62 \times 5 = 310$; $\tfrac47 \approx 0.571$; $0.095 \times 9800 = 931$.`,
            ], w: { type: 'mxElim', st: [['A', '2.9% of 7,960 > 240'], ['B', '62 km/h for 5 h > 300 km'], ['C', '4/7 > 55%'], ['D', '9.5% of ₹9,800 > ₹1,000']], opts: ['A and B only', 'B and C only', 'A, C and D only', 'B, C and D only'], marks: { A: 'f', D: 'f' } } },
          { kind: 'recap', h: 'In one line', lines: [
            'You only need enough accuracy to say yes or no.',
            'Round both numbers up. If the result is not above the claim, the true value is below it.',
            'An average lies between the smallest and the largest value.',
            R`Equal distances: the average speed is below the simple average. It is $\dfrac{2xy}{x + y}$.`,
            R`Fraction against a per cent: take the per cent of the bottom number. $55\%$ of $7 = 3.85 < 4$, so $\tfrac47 > 55\%$.`] },
        ],
      },
      {
        id: 'match-list', title: 'Match lists: fix the surest pair', line: 'In a match list, fix the <em>surest pair</em> first. The last pair is free.',
        say: 'Each option is a full set of four pairs. Fix the pair you are surest of and cross out the options that disagree. One or two pairs usually decide. When three pairs are fixed, the fourth has no choice.',
        preview: { type: 'mxMatch', ...M1, fix: { A: 'II' } },
        screens: [
          { kind: 'explore', h: 'Fix one pair, cross out options.', say: 'A is the quickest: 10% of 45 is 4.5, so 20% is 9. Tap II for A. Two options go. Then fix one pair on which the last two options differ.',
            w: { type: 'mxMatch', ...M1 } },
          { kind: 'check', h: MQ('Match the lists.', [['A', '3/8 written as a per cent'], ['B', 'Profit % when the cost is ₹400 and the selling price is ₹450'], ['C', 'Rise % when a price goes from ₹80 to ₹100'], ['D', 'Loss % when the cost is ₹250 and the selling price is ₹200']],
            [['I', '12.5%'], ['II', '20%'], ['III', '25%'], ['IV', '37.5%']], 'Which option is correct?'),
            opts: ['A-III, B-I, C-IV, D-II', 'A-IV, B-I, C-III, D-II', 'A-IV, B-I, C-II, D-III', 'A-I, B-IV, C-III, D-II'], ans: 1, trap: 2,
            trapWhy: 'This option divides by the new price. A rise % and a loss % use the old value as the base: 20 ÷ 80 = 25% and 50 ÷ 250 = 20%.',
            work: [
              [R`\dfrac{3}{8} = 3 \times 12.5\% = 37.5\%`, 'Pair A. 1/8 = 12.5% (Percentage, idea 1). So A-IV. Cross out options 1 and 4.'],
              'Options 2 and 3 are left. They differ in C and D.',
              [R`100 - 80 = 20`, 'Pair C. The rise.'],
              [R`\dfrac{20}{80} \times 100\% = 25\%`, 'Divide by the old price, 80. It is the base. So C-III.'],
              [R`\boxed{\text{A-IV, B-I, C-III, D-II}}`, 'Option 2 pairs C with III.'],
              [R`\dfrac{50}{400} \times 100\% = 12.5\% \;\checkmark`, 'Check B. Profit 50 on the cost 400. B-I.'],
              [R`\dfrac{50}{250} \times 100\% = 20\% \;\checkmark`, 'Check D. Loss 50 on the cost 250. D-II.'],
            ], w: { type: 'mxMatch', L1: [['A', '3/8 as a per cent'], ['B', 'Profit %: cost 400, sold 450'], ['C', 'Rise %: 80 to 100'], ['D', 'Loss %: cost 250, sold 200']],
              L2: [['I', '12.5%'], ['II', '20%'], ['III', '25%'], ['IV', '37.5%']], opts: ['A-III, B-I, C-IV, D-II', 'A-IV, B-I, C-III, D-II', 'A-IV, B-I, C-II, D-III', 'A-I, B-IV, C-III, D-II'], fix: { A: 'IV', C: 'III' } } },
          { kind: 'explore', h: 'The last pair is free.', say: 'Three pairs are fixed here. Row C has only one List-II item left, so it fills itself. Tap a fixed pair again to clear it and see the options come back.',
            w: { type: 'mxMatch', ...M1, fix: { A: 'II', B: 'IV', D: 'I' } } },
          { kind: 'check', h: MQ('You have matched A-III, B-I and D-II.', [['A', 'Simple interest on ₹1,000 at 10% a year for 3 years'], ['B', 'Profit on an article that costs ₹900, sold at a 20% profit'], ['C', 'Compound interest on ₹2,000 at 10% a year for 2 years'], ['D', '20% of ₹1,200']],
            [['I', '₹180'], ['II', '₹240'], ['III', '₹300'], ['IV', '₹420']], 'Which List-II item goes with C?'),
            opts: ['I (₹180)', 'II (₹240)', 'III (₹300)', 'IV (₹420)'], ans: 3, trap: 1,
            trapWhy: '₹240 is already paired with D: 20% of ₹1,200 = ₹240. Each List-II item is used only once, so C must take the one item left.',
            work: [
              [R`\text{Used: I (B), II (D), III (A)}`, 'Three List-II items are taken.'],
              [R`\text{Left: IV}`, 'Only one item is free.'],
              [R`\boxed{\text{C-IV}}`, 'The last pair needs no sum.'],
              [R`2000 \times 1.21 = 2420`, 'Check C if time allows. Two years at 10%: multiply by 1.1 × 1.1 = 1.21.'],
              [R`2420 - 2000 = 420 \;\checkmark`, 'C-IV.'],
            ], w: { type: 'mxMatch', L1: [['A', 'SI: ₹1,000, 10%, 3 years'], ['B', 'Profit: cost ₹900, 20%'], ['C', 'CI: ₹2,000, 10%, 2 years'], ['D', '20% of ₹1,200']],
              L2: [['I', '₹180'], ['II', '₹240'], ['III', '₹300'], ['IV', '₹420']], opts: ['A-III, B-I, C-IV, D-II', 'A-I, B-III, C-IV, D-II', 'A-III, B-II, C-IV, D-I', 'A-IV, B-I, C-III, D-II'], fix: { A: 'III', B: 'I', D: 'II' } } },
          { kind: 'recap', h: 'In one line', lines: [
            'Each option is a full set of four pairs.',
            'Fix the pair you are surest of. Cross out the options that disagree.',
            'Then fix a pair on which the options left differ.',
            'Each List-II item is used once. When three pairs are fixed, the fourth is free.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'four-chapters', title: 'Four chapters in one question',
        q: PQ('Which of the statements A to D are correct?', [['A', '35% of 240 is 84.'], ['B', 'An article bought for ₹750 is sold for ₹900. The profit is 16⅔%.'],
          ['C', 'Simple interest on ₹4,500 at 8% a year for 2 years is ₹720.'], ['D', 'The average of the first ten natural numbers is 5.']]),
        opts: ['A, B and C only', 'A and C only', 'B and D only', 'A, C and D only'], ans: 1, trap: 0,
        trapWhy: 'This option says B is correct. 16⅔% divides the profit ₹150 by the selling price ₹900. Profit % uses the cost price: 150 ÷ 750 = 20%.',
        steps: [
          { h: 'Read the options', work: [
            [R`\text{A: options } 1, 2, 4`, 'List the options that hold each statement.'],
            [R`\text{B: options } 1, 3`, ''],
            [R`\text{C: options } 1, 2, 4`, ''],
            [R`\text{D: options } 3, 4`, ''],
            'B and D are each in two options. They split the options best. Check them first.',
          ], w: { type: 'mxElim', st: [['A', '35% of 240 is 84'], ['B', 'Profit 16⅔% (bought 750, sold 900)'], ['C', 'SI on ₹4,500 at 8% for 2 years is ₹720'], ['D', 'Average of 1 to 10 is 5']],
            opts: ['A, B and C only', 'A and C only', 'B and D only', 'A, C and D only'] } },
          { h: 'Check B and D', work: [
            [R`\text{Profit} = 900 - 750 = 150`, 'Statement B. Profit = selling price − cost price.'],
            [R`\dfrac{150}{750} \times 100\% = 20\%`, 'Profit % uses the cost price as the base. Divide the top and the bottom by 150: 1/5.'],
            [R`20\% \ne 16\tfrac{2}{3}\%`, 'B is false. Cross out options 1 and 3.'],
            [R`1 + 2 + \dots + 10 = 55`, 'Statement D. Add the first ten numbers: five pairs (1 + 10, 2 + 9, …) of 11.'],
            [R`55 \div 10 = 5.5`, 'Average = sum ÷ count.'],
            [R`5.5 \ne 5`, 'D is false. Cross out option 4.'],
            [R`\boxed{\text{A and C only}}`, 'Only option 2 is left.'],
          ], w: { type: 'mxElim', st: [['A', '35% of 240 is 84'], ['B', 'Profit 16⅔% (bought 750, sold 900)'], ['C', 'SI on ₹4,500 at 8% for 2 years is ₹720'], ['D', 'Average of 1 to 10 is 5']],
            opts: ['A, B and C only', 'A and C only', 'B and D only', 'A, C and D only'], marks: { B: 'f', D: 'f' } } },
          { h: 'Confirm A and C', work: [
            [R`10\% \text{ of } 240 = 24`, 'Statement A. Divide by 10.'],
            [R`30\% \text{ of } 240 = 3 \times 24 = 72`, '30% is three times 10%.'],
            [R`5\% \text{ of } 240 = 24 \div 2 = 12`, '5% is half of 10%.'],
            [R`72 + 12 = 84 \;\checkmark`, 'A is true.'],
            [R`\text{SI} = \dfrac{4500 \times 8 \times 2}{100}`, 'Statement C. SI = P × R × T ÷ 100.'],
            [R`= 45 \times 16 = 720 \;\checkmark`, '4,500 ÷ 100 = 45, and 8 × 2 = 16. C is true.'],
            'Option 2 was already the only one left. A and C only confirm it.',
          ] },
        ],
        idea: 'Check first the statements that split the options. Then pick the option that fits every mark.', shortcut: R`\text{B false} \Rightarrow \text{drop options with B}`,
        trapNote: 'Profit % and loss % always use the cost price as the base, never the selling price.',
      },
      {
        id: 'two-checks', title: 'Two checks decide',
        q: PQ('Which of the statements A to D are correct?', [['A', 'If a : b = 3 : 4 and b : c = 6 : 7, then a : c = 3 : 7.'], ['B', 'A car covers 180 km in 2 hours 30 minutes. Its average speed is 72 km/h.'],
          ['C', 'Asha can do a job in 10 days and Bina in 15 days. Together they finish it in 6 days.'], ['D', '2/3 + 3/4 − 5/6 = 7/12']]),
        opts: ['A, B and C only', 'B and D only', 'A, C and D only', 'B, C and D only'], ans: 3, trap: 1,
        trapWhy: 'This option says C is false, perhaps because 6 days looks too short. But two people together are faster than either alone: 1/10 + 1/15 = 1/6 of the job a day, so 6 days.',
        steps: [
          { h: 'Read the options', work: [
            [R`\text{A: options } 1, 3`, 'List the options that hold each statement.'],
            [R`\text{B: options } 1, 2, 4`, ''],
            [R`\text{C: options } 1, 3, 4`, ''],
            [R`\text{D: options } 2, 3, 4`, ''],
            'A is in two of the four options, so it splits them best. A ratio check is also quick.',
          ] },
          { h: 'Check A, then C', work: [
            [R`\dfrac{a}{c} = \dfrac{a}{b} \times \dfrac{b}{c}`, 'Statement A. b cancels. You learnt this in Ratio and proportion.'],
            [R`= \dfrac{3}{4} \times \dfrac{6}{7} = \dfrac{18}{28}`, 'Multiply the tops and the bottoms.'],
            [R`= \dfrac{9}{14}`, 'Divide the top and the bottom by 2.'],
            [R`9 : 14 \ne 3 : 7`, 'A is false. Cross out options 1 and 3.'],
            'Options 2 and 4 are left. Both hold B and D. Only C splits them.',
            [R`\text{Asha: } \dfrac{1}{10} \text{ of the job a day}`, 'Statement C. Work as a rate: you learnt this in Time and work, idea 1.'],
            [R`\text{Bina: } \dfrac{1}{15} \text{ of the job a day}`, ''],
            [R`\dfrac{1}{10} + \dfrac{1}{15} = \dfrac{3}{30} + \dfrac{2}{30}`, 'Rates add when they work together (Time and work, idea 2). The LCM of 10 and 15 is 30.'],
            [R`= \dfrac{5}{30} = \dfrac{1}{6}`, 'Divide the top and the bottom by 5.'],
            [R`\text{Time} = 6 \text{ days} \;\checkmark`, 'One-sixth of the job a day takes 6 days. C is true.'],
            [R`\boxed{\text{B, C and D only}}`, 'Option 4 holds C. Option 2 does not.'],
          ], w: { type: 'mxElim', st: [['A', 'a : c = 3 : 7', 'quick'], ['B', '180 km in 2 h 30 min is 72 km/h', 'quick'], ['C', 'Together in 6 days', 'long'], ['D', '2/3 + 3/4 − 5/6 = 7/12', 'quick']],
            opts: ['A, B and C only', 'B and D only', 'A, C and D only', 'B, C and D only'], marks: { A: 'f', C: 't' } } },
          { h: 'Confirm B and D, if time allows', work: [
            [R`2 \text{ h } 30 \text{ min} = 2.5 \text{ h}`, 'Statement B. 30 minutes is half an hour.'],
            [R`180 \div 2.5 = 72 \;\checkmark`, 'Speed = distance ÷ time. B is true.'],
            [R`\dfrac{2}{3} + \dfrac{3}{4} - \dfrac{5}{6}`, 'Statement D. The LCM of 3, 4 and 6 is 12.'],
            [R`= \dfrac{8}{12} + \dfrac{9}{12} - \dfrac{10}{12}`, 'Write each fraction over 12.'],
            [R`= \dfrac{7}{12} \;\checkmark`, '8 + 9 − 10 = 7. D is true.'],
            'B and D did not change the answer. They only confirm it.',
          ] },
        ],
        idea: 'A statement that is in every option left cannot change the answer. Skip it when time is short.', shortcut: R`\dfrac{1}{T} = \dfrac{1}{a} + \dfrac{1}{b}`,
        trapNote: 'Two workers together are faster than either one. Their time is never the average of 10 and 15 days.',
      },
      {
        id: 'hard-four', title: 'Estimate first, then check',
        q: PQ('Which of the statements A to D are correct?', [['A', '30 boys have an average mark of 60 and 20 girls have an average mark of 70. The class average is 64.'],
          ['B', 'Raju drives to a town at 40 km/h and comes back by the same road at 60 km/h. His average speed is 50 km/h.'],
          ['C', 'On ₹5,000 at 10% a year for 2 years, compound interest is ₹50 more than simple interest.'], ['D', '20% of 30% of 500 is 30.']]),
        opts: ['A and C only', 'A, B, C and D', 'A, C and D only', 'B, C and D only'], ans: 2, trap: 1,
        trapWhy: 'This option says B is correct. 50 km/h is the simple average of the two speeds. Raju spends more time at 40 km/h, so his average speed is 2 × 40 × 60 ÷ 100 = 48 km/h.',
        steps: [
          { h: 'Read the options and estimate B', work: [
            [R`\text{A: options } 1, 2, 3`, 'List the options that hold each statement.'],
            [R`\text{B: options } 2, 4`, ''],
            [R`\text{C: in all four}`, 'C cannot change the answer. Skip it for now.'],
            [R`\text{D: options } 2, 3, 4`, ''],
            'Estimate B (idea 3). The distances are equal, so Raju spends more time at the slower speed. His average is below 50. B is false.',
            [R`\text{Drop options 2 and 4}`, 'They hold B. Options 1 and 3 are left. Only D splits them.'],
          ], w: { type: 'mxElim', st: [['A', 'Class average is 64'], ['B', 'Average speed is 50 km/h'], ['C', 'CI − SI is ₹50'], ['D', '20% of 30% of 500 is 30', 'quick']],
            opts: ['A and C only', 'A, B, C and D', 'A, C and D only', 'B, C and D only'], marks: { B: 'f' } } },
          { h: 'Check D', work: [
            [R`10\% \text{ of } 500 = 50`, 'Statement D. Start with the inner per cent. Divide by 10.'],
            [R`30\% \text{ of } 500 = 3 \times 50 = 150`, '30% is three times 10%.'],
            [R`20\% \text{ of } 150 = 150 \div 5 = 30 \;\checkmark`, '20% = 1/5. D is true.'],
            [R`\boxed{\text{A, C and D only}}`, 'Option 3 holds D. Option 1 does not.'],
          ] },
          { h: 'Confirm A, B and C, if time allows', work: [
            [R`30 \times 60 = 1800`, 'Statement A. Total = average × count, for the boys.'],
            [R`20 \times 70 = 1400`, 'The same for the girls.'],
            [R`1800 + 1400 = 3200`, 'Marks of the whole class.'],
            [R`3200 \div 50 = 64 \;\checkmark`, '30 + 20 = 50 students. A is true.'],
            [R`\dfrac{2 \times 40 \times 60}{40 + 60} = \dfrac{4800}{100}`, 'Statement B. Equal distances: use 2xy ÷ (x + y), from Time, speed and distance.'],
            [R`= 48 \ne 50`, 'B is false, as the estimate said.'],
            [R`\text{CI} - \text{SI} = P \left(\dfrac{r}{100}\right)^2`, 'Statement C. The 2-year gap, from Simple and compound interest.'],
            [R`= 5000 \times \dfrac{1}{100} = 50 \;\checkmark`, '(10/100)² = 1/100. C is true.'],
          ] },
        ],
        idea: 'Estimate first. A quick "bigger or smaller" test can cross out half the options before any full sum.', shortcut: R`\bar{v} = \dfrac{2xy}{x + y}`,
        trapNote: 'The simple average of two speeds is wrong when the distances are equal. The true average speed is always lower.',
      },
      {
        id: 'match-four', title: 'A match list of four mini-sums',
        q: ['Match List-I with List-II.', 'List-I', 'A. One discount equal to two discounts of 25% and 20% in a row', 'B. Profit % when the selling price of 5 pens equals the cost price of 6 pens',
          'C. Rise % in the area of a square when each side rises by 10%', 'D. Rate of simple interest at which a sum doubles in 6 years', 'List-II', 'I. 16⅔%  ·  II. 20%  ·  III. 21%  ·  IV. 40%'].join('\n'),
        opts: ['A-IV, B-II, C-III, D-I', 'A-III, B-II, C-IV, D-I', 'A-IV, B-I, C-III, D-II', 'A-II, B-III, C-I, D-IV'], ans: 0, trap: 2,
        trapWhy: 'Take one pen as ₹1. The 5 pens sold cost ₹5 and sell for ₹6, so the gain is ₹1. This option divides ₹1 by ₹6, the cost of 6 pens. Divide by ₹5: 20%.',
        steps: [
          { h: 'Fix the surest pair: A', work: [
            [R`25 + 20 - \dfrac{25 \times 20}{100}`, 'Pair A. Two discounts in a row: d₁ + d₂ − d₁d₂/100. You learnt this in Profit, loss and discount.'],
            [R`= 45 - 5 = 40\%`, '25 × 20 = 500, and 500 ÷ 100 = 5. So A-IV.'],
            [R`100 \times 0.75 = 75`, 'Check: take the price as 100. After 25% off, 75 is left.'],
            [R`75 \times 0.8 = 60`, 'After 20% off 75, 60 is left.'],
            [R`100 - 60 = 40 \;\checkmark`, '40 off out of 100 is 40%.'],
            [R`\text{A-IV} \Rightarrow \text{drop options 2, 4}`, 'They do not pair A with IV.'],
          ], w: { type: 'mxMatch', L1: [['A', 'Discounts 25% and 20%'], ['B', '5 pens sold at the cost of 6'], ['C', 'Square, side +10%: area'], ['D', 'SI rate: doubles in 6 years']],
            L2: [['I', '16⅔%'], ['II', '20%'], ['III', '21%'], ['IV', '40%']], opts: ['A-IV, B-II, C-III, D-I', 'A-III, B-II, C-IV, D-I', 'A-IV, B-I, C-III, D-II', 'A-II, B-III, C-I, D-IV'], fix: { A: 'IV' } } },
          { h: 'Fix a pair that splits the rest: D', work: [
            'Options 1 and 3 are left. They differ in B and D. D is the quicker one.',
            [R`\text{Take } P = 100`, 'Statement D. Take the sum as 100, because the rate is a per cent of it.'],
            [R`\text{SI} = 200 - 100 = 100`, 'The sum doubles to 200, so the interest equals the sum.'],
            [R`R = \dfrac{100 \times \text{SI}}{P \times T}`, 'From SI = P × R × T ÷ 100.'],
            [R`= \dfrac{100 \times 100}{100 \times 6}`, 'Put in SI = 100, P = 100 and T = 6.'],
            [R`= \dfrac{100}{6} = 16\tfrac{2}{3}\%`, 'Divide the top and the bottom by 100. 6 × 16 = 96, and 4 is left over: 4/6 = 2/3. So D-I.'],
            [R`\text{D-I} \Rightarrow \text{drop option 3}`, 'Option 3 pairs D with II.'],
            [R`\boxed{\text{A-IV, B-II, C-III, D-I}}`, 'Option 1 is left.'],
          ], w: { type: 'mxMatch', L1: [['A', 'Discounts 25% and 20%'], ['B', '5 pens sold at the cost of 6'], ['C', 'Square, side +10%: area'], ['D', 'SI rate: doubles in 6 years']],
            L2: [['I', '16⅔%'], ['II', '20%'], ['III', '21%'], ['IV', '40%']], opts: ['A-IV, B-II, C-III, D-I', 'A-III, B-II, C-IV, D-I', 'A-IV, B-I, C-III, D-II', 'A-II, B-III, C-I, D-IV'], fix: { A: 'IV', D: 'I' } } },
          { h: 'Confirm B and C', work: [
            [R`\text{CP of 6 pens} = 6`, 'Statement B. Take the cost of 1 pen as ₹1.'],
            [R`\text{SP of 5 pens} = 6`, 'The question says these two are equal.'],
            [R`\text{Profit on 5 pens} = 6 - 5 = 1`, 'The 5 pens sold cost ₹5.'],
            [R`\dfrac{1}{5} \times 100\% = 20\% \;\checkmark`, 'Profit % uses the cost price ₹5 as the base. B-II.'],
            [R`10 + 10 + \dfrac{10 \times 10}{100} = 21\% \;\checkmark`, 'Statement C. Area = side × side: two rises of 10% in a row: a + b + ab/100 (Percentage, idea 4). C-III.'],
            'Two pairs fixed the answer. B and C only confirm it.',
          ] },
        ],
        idea: 'Fix the pair you are surest of. Cross out. Then fix a pair on which the options left differ.', shortcut: R`d_1 + d_2 - \dfrac{d_1 d_2}{100}`,
        trapNote: 'Pens: the gain of ₹1 is on 5 pens that cost ₹5. Divide by 5, not by 6. That gives 20%, not 16⅔%.',
      },
      {
        id: 'five-statements', title: 'Five statements, A to E',
        q: PQ('Which of the statements A to E are correct?', [['A', 'Pipe P fills a tank in 6 hours and pipe Q empties it in 9 hours. With both open, the empty tank fills in 18 hours.'],
          ['B', 'Arun invests ₹20,000 and Bala ₹30,000 for the same time. Bala\'s share of a ₹15,000 profit is ₹9,000.'], ['C', 'The LCM of 12 and 18 is 72.'],
          ['D', 'A number rises by 20% and then falls by 20%. It ends 4% below where it started.'], ['E', 'A shopkeeper marks goods 25% above the cost price and gives a 20% discount. He makes no profit and no loss.']]),
        opts: ['A, B and D only', 'A, B, D and E only', 'A, C and E only', 'B, C and D only'], ans: 1, trap: 0,
        trapWhy: 'This option says E is false: 25 − 20 = 5% profit. But the 20% is of the marked price, which is bigger. 125 − 25 = 100, the cost price. No profit and no loss.',
        steps: [
          { h: 'Read the options', work: [
            [R`\text{A: options } 1, 2, 3`, 'List the options that hold each statement.'],
            [R`\text{B: options } 1, 2, 4`, ''],
            [R`\text{C: options } 3, 4`, ''],
            [R`\text{D: options } 1, 2, 4`, ''],
            [R`\text{E: options } 2, 3`, ''],
            'C is in two of the four options, and it is quick. Check it first.',
          ] },
          { h: 'Check C, then E', work: [
            [R`\text{Multiples of 18: } 18, 36, \dots`, 'Statement C. Try the multiples of the larger number.'],
            [R`36 \div 12 = 3`, '36 is also a multiple of 12.'],
            [R`\text{LCM} = 36 \ne 72`, 'C is false. Cross out options 3 and 4.'],
            'Options 1 and 2 are left. Only E splits them.',
            [R`\text{CP} = 100`, 'Statement E. Take the cost price as 100, because the 25% is of the cost price.'],
            [R`\text{MP} = 100 + 25 = 125`, ''],
            [R`\text{Discount} = 125 \div 5 = 25`, '20% = 1/5. The discount is a per cent of the marked price.'],
            [R`\text{SP} = 125 - 25 = 100`, ''],
            [R`\text{SP} = \text{CP} \;\checkmark`, 'No profit and no loss. E is true.'],
            [R`25 - 20 - \dfrac{25 \times 20}{100} = 0`, 'Shortcut: a rise then a fall, a + b + ab/100 with b = −20.'],
            [R`\boxed{\text{A, B, D and E only}}`, 'Option 2 holds E. Option 1 does not.'],
          ], w: { type: 'mxElim', st: [['A', 'Fill and empty: 18 hours'], ['B', 'Bala gets ₹9,000'], ['C', 'LCM of 12 and 18 is 72', 'quick'], ['D', '+20% then −20% is 4% below'], ['E', '25% up, 20% off: no profit']],
            opts: ['A, B and D only', 'A, B, D and E only', 'A, C and E only', 'B, C and D only'], marks: { C: 'f', E: 't' } } },
          { h: 'Confirm A, B and D, if time allows', work: [
            [R`\dfrac{1}{6} - \dfrac{1}{9} = \dfrac{3}{18} - \dfrac{2}{18}`, 'Statement A. Fill rate minus empty rate. The LCM of 6 and 9 is 18.'],
            [R`= \dfrac{1}{18} \;\Rightarrow\; 18 \text{ h} \;\checkmark`, 'One-eighteenth of the tank an hour. A is true.'],
            [R`20000 : 30000 = 2 : 3`, 'Statement B. Same time, so the profit is shared in the ratio of the money. Divide by 10,000.'],
            [R`\text{Bala} = \dfrac{3}{5} \times 15000`, 'Bala has 3 of the 5 parts.'],
            [R`= 3 \times 3000 = 9000 \;\checkmark`, '15,000 ÷ 5 = 3,000. B is true.'],
            [R`100 \times 1.2 = 120`, 'Statement D. Take the number as 100.'],
            [R`120 \times 0.8 = 96`, 'The 20% fall is on 120.'],
            [R`100 - 96 = 4 \;\checkmark`, '4 below 100 is 4% below. D is true.'],
          ] },
        ],
        idea: 'With five statements, read the options with even more care. One quick false statement can remove half of them.', shortcut: R`m - d - \dfrac{md}{100}`,
        trapNote: 'Marked 25% up and then 20% off is not a 5% profit. The discount is taken on the bigger, marked price.',
      },
    ],
    practice: [
      { q: MD('Which of the statements A to D are correct?', [['A', '45% of 160 is 72.'], ['B', 'If 8 pens cost ₹96, then 13 pens cost ₹156.'], ['C', 'A sum lent at 12% simple interest a year doubles in 8 years.'], ['D', 'The average of 7, 11, 15, 19 and 23 is 15.']]),
        opts: ['A, B and D only', 'A and C only', 'B, C and D only', 'A, B, C and D'], ans: 0, trap: 3,
        trapWhy: 'This option says C is correct. In 8 years the interest is 12 × 8 = 96% of the sum, not 100%. At 12% a sum doubles in 100 ÷ 12 = 8⅓ years.',
        work: [
          'Options: C is in options 2, 3 and 4. If C is false, only option 1 is left. Check C first.',
          [R`\text{Double} \Rightarrow \text{SI} = P`, 'Statement C. The interest must equal the sum.'],
          [R`\text{SI in 8 years} = 12 \times 8 = 96\%`, '12% a year for 8 years, as a per cent of the sum.'],
          [R`96\% \ne 100\%`, 'C is false. Cross out options 2, 3 and 4.'],
          [R`\boxed{\text{A, B and D only}}`, 'Only option 1 is left.'],
          [R`10\% \text{ of } 160 = 16`, 'Check A. Divide by 10.'],
          [R`45\% \text{ of } 160 = 4.5 \times 16 = 72 \;\checkmark`, '45% is 4.5 times 10%. A is true.'],
          [R`96 \div 8 = 12`, 'Check B. One pen costs ₹12.'],
          [R`13 \times 12 = 156 \;\checkmark`, 'B is true.'],
          [R`\text{Middle number} = 15 \;\checkmark`, 'Check D. The numbers go up by 4 each time, so the average is the middle one (Averages). D is true.'],
        ] },
      { q: MD('Which of the statements A to D are correct?', [['A', 'A trader buys a pen for ₹80 and sells it for ₹100. His profit is 20%.'], ['B', 'An article marked ₹2,000 is sold at a 15% discount for ₹1,700.'],
        ['C', '₹1,200 is shared between Meena and Ravi in the ratio 5 : 7. Ravi gets ₹700.'], ['D', 'A car at 90 km/h covers 25 m every second.']]),
        opts: ['C and D only', 'A and B only', 'A, B, C and D', 'B, C and D only'], ans: 3, trap: 2,
        trapWhy: 'This option says A is correct. Profit % uses the cost price as the base: 20 ÷ 80 = 25%, not 20%.',
        work: [
          'Options: A is in options 2 and 3, and it is quick. Check A first.',
          [R`\text{Profit} = 100 - 80 = 20`, 'Statement A.'],
          [R`\dfrac{20}{80} \times 100\% = 25\%`, 'Profit % uses the cost price ₹80 as the base. 20/80 = 1/4.'],
          [R`25\% \ne 20\%`, 'A is false. Cross out options 2 and 3.'],
          'Options 1 and 4 are left. Both hold C and D. Only B splits them.',
          [R`15\% \text{ of } 2000 = 300`, 'Statement B. 10% is 200 and 5% is 100.'],
          [R`2000 - 300 = 1700 \;\checkmark`, 'B is true.'],
          [R`\boxed{\text{B, C and D only}}`, 'Option 4 holds B. Option 1 does not.'],
          [R`\text{Ravi} = \dfrac{7}{12} \times 1200 = 700 \;\checkmark`, 'Check C. 5 + 7 = 12 parts. 1,200 ÷ 12 = 100 a part.'],
          [R`90 \times \dfrac{5}{18} = 25 \;\checkmark`, 'Check D. km/h to m/s: multiply by 5/18. 90 ÷ 18 = 5.'],
        ] },
      { q: MDT([['A', '15% of 140'], ['B', 'Compound interest (₹) on ₹1,000 at 10% a year for 2 years'], ['C', '3/8 written as a per cent'], ['D', 'Average speed (km/h) for equal distances at 30 km/h and 45 km/h']],
        [['I', '21'], ['II', '36'], ['III', '37.5'], ['IV', '210']]),
        opts: ['A-I, B-III, C-IV, D-II', 'A-IV, B-I, C-III, D-II', 'A-I, B-IV, C-III, D-II', 'A-I, B-IV, C-II, D-III'], ans: 2, trap: 3,
        trapWhy: 'This option pairs D with 37.5, the simple average of 30 and 45. For equal distances the car spends more time at 30 km/h, so the average speed is lower: 36 km/h.',
        work: [
          [R`10\% \text{ of } 140 = 14`, 'Pair A. Divide by 10.'],
          [R`15\% \text{ of } 140 = 14 + 7 = 21`, '5% is half of 10%: 7. So A-I. Cross out option 2.'],
          'Options 1, 3 and 4 all hold A-I. They differ in B, C and D. C is the quickest.',
          [R`\dfrac{3}{8} = 3 \times 12.5\% = 37.5\%`, 'Pair C. 1/8 = 12.5%: you learnt this in Percentage, idea 1. So C-III.'],
          'C-III crosses out options 1 and 4. Only option 3 is left.',
          [R`\boxed{\text{A-I, B-IV, C-III, D-II}}`, 'Option 3.'],
          [R`1000 \times 1.1 \times 1.1 = 1210`, 'Check B. The amount after 2 years.'],
          [R`1210 - 1000 = 210 \;\checkmark`, 'B-IV.'],
          [R`\dfrac{2 \times 30 \times 45}{30 + 45} = \dfrac{2700}{75}`, 'Check D. Equal distances: 2xy ÷ (x + y).'],
          [R`= 36 \;\checkmark`, '75 × 36 = 2,700. D-II.'],
        ] },
      { q: MD('Which of the statements A to D are **not** correct?', [['A', 'If the price of sugar rises by 25%, a family must use 20% less sugar to keep its bill the same.'], ['B', 'A number rises by 10% and then falls by 10%. It comes back to where it started.'],
        ['C', 'The ratio of 40 minutes to 2 hours is 1 : 3.'], ['D', '₹6,000 at 5% simple interest a year for 3 years earns ₹1,000.']]),
        opts: ['A, B and D only', 'B and D only', 'B only', 'A and C only'], ans: 1, trap: 3,
        trapWhy: 'A and C are the correct statements. The question asks for the ones that are not correct. Read the question before you mark.',
        work: [
          'The question asks for the statements that are NOT correct. So each option lists false statements.',
          [R`100 \times 1.1 = 110`, 'Statement B. Take the number as 100.'],
          [R`110 \times 0.9 = 99`, 'The fall is 10% of 110, not of 100.'],
          [R`99 \ne 100`, 'B is not correct. Cross out option 4, which leaves B out.'],
          [R`\text{SI} = \dfrac{6000 \times 5 \times 3}{100}`, 'Statement D. SI = P × R × T ÷ 100.'],
          [R`= 60 \times 15 = 900`, '6,000 ÷ 100 = 60, and 5 × 3 = 15.'],
          [R`900 \ne 1000`, 'D is not correct. Cross out option 3, which leaves D out.'],
          'Options 1 and 2 are left. Only A splits them.',
          [R`\text{Bill} = 100 \times 1 = 100`, 'Statement A. Take the price as 100 and the use as 1 unit.'],
          [R`\text{New use} = \dfrac{100}{125} = 0.8`, 'The price is now 125. The bill stays at 100.'],
          [R`1 - 0.8 = 0.2 = 20\% \;\checkmark`, 'A is correct, so it is not in the answer. Cross out option 1.'],
          [R`\boxed{\text{B and D only}}`, 'Option 2.'],
          [R`40 : 120 = 1 : 3 \;\checkmark`, 'Check C. 2 hours = 120 minutes. Divide both by 40. C is correct.'],
        ] },
      { q: MD('Which of the statements A to E are correct?', [['A', '1/8 of 1/5 of 2,000 is 50.'], ['B', 'A salary rises from ₹25,000 to ₹30,000. That is a 20% rise.'],
        ['C', 'The average of 4 numbers is 25. One number is removed, and the average of the other three is 20. The removed number is 40.'],
        ['D', 'A train 240 m long runs at 72 km/h. It crosses a platform 160 m long in 12 seconds.'], ['E', 'Two numbers are in the ratio 3 : 5 and add up to 96. The larger number is 60.']]),
        opts: ['A, B and C only', 'B, D and E only', 'A, B, C, D and E', 'A, B, C and E only'], ans: 3, trap: 2,
        trapWhy: 'This option says D is correct. 12 seconds is the time to pass a pole. To cross a platform, the train covers 240 + 160 = 400 m, and 400 ÷ 20 = 20 seconds.',
        work: [
          'Options: B is in all four, so it must be correct. D is in two. Check D first.',
          [R`72 \times \dfrac{5}{18} = 20 \text{ m/s}`, 'Statement D. km/h to m/s. 72 ÷ 18 = 4, and 4 × 5 = 20.'],
          [R`240 + 160 = 400 \text{ m}`, 'To cross a platform, the train covers its own length plus the platform.'],
          [R`400 \div 20 = 20 \text{ s}`, '20 s, not 12 s. D is false. Cross out options 2 and 3.'],
          'Options 1 and 4 are left. Only E splits them.',
          [R`3 + 5 = 8 \text{ parts}`, 'Statement E.'],
          [R`96 \div 8 = 12`, 'One part.'],
          [R`5 \times 12 = 60 \;\checkmark`, 'The larger number has 5 parts. E is true.'],
          [R`\boxed{\text{A, B, C and E only}}`, 'Option 4 holds E. Option 1 does not.'],
          [R`\dfrac{1}{5} \times 2000 = 400`, 'Check A.'],
          [R`\dfrac{1}{8} \times 400 = 50 \;\checkmark`, 'A is true.'],
          [R`\dfrac{5000}{25000} \times 100\% = 20\% \;\checkmark`, 'Check B. The rise is 5,000. The base is the old salary.'],
          [R`4 \times 25 = 100`, 'Check C. Total of the 4 numbers.'],
          [R`3 \times 20 = 60`, 'Total of the other 3.'],
          [R`100 - 60 = 40 \;\checkmark`, 'The removed number. C is true.'],
        ] },
      { q: MD('Which of the statements A to D are correct?', [['A', 'A man buys 10 apples for ₹50 and sells 8 apples for ₹50. His profit is 25%.'], ['B', 'The compound interest on ₹10,000 for 2 years at 10% a year is ₹2,000.'],
        ['C', 'A can finish a job in 12 days. A and B together finish it in 8 days. B alone needs 24 days.'], ['D', '0.2 × 0.3 = 0.6']]),
        opts: ['A and C only', 'A, B and C only', 'C and D only', 'B and D only'], ans: 0, trap: 1,
        trapWhy: 'This option says B is correct. ₹2,000 is the simple interest. Compound interest also earns interest on the first year\'s ₹1,000, so it is ₹2,100.',
        work: [
          'Options: D is in options 3 and 4, and it is the quickest. Check D first.',
          [R`0.2 \times 0.3 = \dfrac{2}{10} \times \dfrac{3}{10}`, 'Statement D. Write each decimal as a fraction.'],
          [R`= \dfrac{6}{100} = 0.06`, '0.06, not 0.6. D is false. Cross out options 3 and 4.'],
          'Options 1 and 2 are left. Only B splits them.',
          [R`10000 \times 1.1 = 11000`, 'Statement B. The amount after year 1.'],
          [R`11000 \times 1.1 = 12100`, 'Year 2 grows on 11,000.'],
          [R`12100 - 10000 = 2100`, '₹2,100, not ₹2,000. B is false.'],
          [R`\boxed{\text{A and C only}}`, 'Option 1.'],
          [R`\text{CP of 1 apple} = 50 \div 10 = 5`, 'Check A.'],
          [R`\text{SP of 1 apple} = 50 \div 8 = 6.25`, ''],
          [R`6.25 - 5 = 1.25`, 'Profit on 1 apple.'],
          [R`\dfrac{1.25}{5} \times 100\% = 25\% \;\checkmark`, 'Profit 1.25 on the cost price 5. A is true.'],
          [R`\dfrac{1}{8} - \dfrac{1}{12} = \dfrac{3}{24} - \dfrac{2}{24}`, 'Check C. B\'s rate = the joint rate − A\'s rate. The LCM of 8 and 12 is 24.'],
          [R`= \dfrac{1}{24} \;\Rightarrow\; 24 \text{ days} \;\checkmark`, 'C is true.'],
        ] },
      { q: MDT([['A', 'Cost price of an article sold for ₹1,210 at a 10% profit'], ['B', 'Selling price of an article marked ₹2,000 after discounts of 20% and 25% in a row'],
        ['C', 'Sum that earns ₹360 simple interest in 3 years at 6% a year'], ['D', 'Marked price of an article sold for ₹900 after a 10% discount']],
        [['I', '1,000'], ['II', '1,100'], ['III', '1,200'], ['IV', '2,000']], '(₹)'),
        opts: ['A-II, B-III, C-I, D-IV', 'A-II, B-III, C-IV, D-I', 'A-III, B-II, C-IV, D-I', 'A-I, B-III, C-IV, D-II'], ans: 1, trap: 2,
        trapWhy: 'This option pairs B with ₹1,100. That takes 20% + 25% = 45% off at once. The second discount is on the reduced price: 2,000 × 0.8 × 0.75 = ₹1,200.',
        work: [
          [R`\text{MP} \times 0.9 = 900`, 'Pair D. After a 10% discount you pay 0.9 of the marked price.'],
          [R`\text{MP} = 900 \div 0.9 = 1000`, 'To undo "× 0.9", divide by 0.9. So D-I.'],
          'D-I crosses out options 1 and 4. Options 2 and 3 are left. They differ in A and B.',
          [R`2000 \times 0.8 = 1600`, 'Pair B. After the 20% discount.'],
          [R`1600 \times 0.75 = 1200`, 'The 25% discount is on 1,600. So B-III.'],
          [R`\boxed{\text{A-II, B-III, C-IV, D-I}}`, 'Option 2.'],
          [R`\text{CP} = 1210 \div 1.1 = 1100 \;\checkmark`, 'Check A. 10% profit means SP = CP × 1.1. A-II.'],
          [R`P = \dfrac{100 \times 360}{6 \times 3}`, 'Check C. P = 100 × SI ÷ (R × T).'],
          [R`= \dfrac{36000}{18} = 2000 \;\checkmark`, 'C-IV.'],
        ] },
      { q: MD('Which of the statements A to D are correct?', [['A', '0.125 is equal to 1/8.'], ['B', 'A father is 40 years old and his son is 10. In 5 years, the father will be 3 times as old as the son.'],
        ['C', 'The sum of the first 20 natural numbers is 200.'], ['D', 'The average of 5 numbers is 12. If 3 is added to each number, the new average is 15.']]),
        opts: ['B, C and D only', 'A and D only', 'A, B and D only', 'A, B, C and D'], ans: 2, trap: 1,
        trapWhy: 'This option says B is false. The father is 4 times as old now, but the ratio changes as both grow older. In 5 years they are 45 and 15, and 45 = 3 × 15.',
        work: [
          'Options: D is in all four, so it must be correct. C is in two. Check C first.',
          [R`1 + 2 + \dots + 20 = \dfrac{20 \times 21}{2}`, 'Statement C. Pair 1 with 20, 2 with 19, and so on: 10 pairs of 21.'],
          [R`= 210 \ne 200`, 'C is false. Cross out options 1 and 4.'],
          'Options 2 and 3 are left. Only B splits them.',
          [R`40 + 5 = 45`, 'Statement B. The father in 5 years.'],
          [R`10 + 5 = 15`, 'The son in 5 years.'],
          [R`45 = 3 \times 15 \;\checkmark`, 'B is true.'],
          [R`\boxed{\text{A, B and D only}}`, 'Option 3.'],
          [R`1 \div 8 = 0.125 \;\checkmark`, 'Check A. 1/8 = 12.5% = 0.125 (Percentage, idea 1).'],
          [R`12 + 3 = 15 \;\checkmark`, 'Check D. Adding 3 to every number adds 3 to the average.'],
        ] },
      { q: MDT([['A', 'Hours to fill a tank with two taps open: one fills it in 6 hours, the other in 12 hours'], ['B', 'The third proportional to 4 and 10'],
        ['C', 'Hours a car at 48 km/h takes for 360 km'], ['D', 'Days 6 workers need for a job that 9 workers finish in 6 days']],
        [['I', '9'], ['II', '7.5'], ['III', '4'], ['IV', '25']]),
        opts: ['A-I, B-IV, C-II, D-III', 'A-III, B-II, C-IV, D-I', 'A-IV, B-III, C-II, D-I', 'A-III, B-IV, C-II, D-I'], ans: 3, trap: 0,
        trapWhy: 'This option pairs D with 4. That treats workers and days as a direct proportion. Fewer workers need more days: 9 × 6 = 54 worker-days, and 54 ÷ 6 = 9 days.',
        work: [
          [R`\dfrac{1}{6} + \dfrac{1}{12} = \dfrac{2}{12} + \dfrac{1}{12}`, 'Pair A. Add the two rates. The LCM of 6 and 12 is 12.'],
          [R`= \dfrac{3}{12} = \dfrac{1}{4}`, 'Divide the top and the bottom by 3.'],
          [R`\text{Time} = 4 \text{ h} \Rightarrow \text{A-III}`, 'A quarter of the tank an hour. Cross out options 1 and 3.'],
          'Options 2 and 4 are left. They differ in B and C.',
          [R`360 \div 48 = 7.5 \text{ h}`, 'Pair C. Time = distance ÷ speed. So C-II.'],
          [R`\boxed{\text{A-III, B-IV, C-II, D-I}}`, 'Option 4 pairs C with II. Option 2 does not.'],
          [R`4 : 10 = 10 : x`, 'Check B. The third proportional continues the ratio (Ratio and proportion).'],
          [R`x = \dfrac{10 \times 10}{4} = 25 \;\checkmark`, 'B-IV.'],
          [R`9 \times 6 = 54 \text{ worker-days}`, 'Check D. The job needs 54 worker-days.'],
          [R`54 \div 6 = 9 \text{ days} \;\checkmark`, 'D-I.'],
        ] },
      { q: MD('Which of the statements A to D are correct?', [['A', 'A town of 20,000 people grows by 5% a year. After 2 years it has 22,050 people.'], ['B', 'A\'s salary is 25% more than B\'s. So B\'s salary is 25% less than A\'s.'],
        ['C', '60% of the students in a class are girls, and 30% of the girls won a prize. So 18% of all the students are girls who won a prize.'], ['D', 'The average of 13, 17, 21, 25 and 29 is 21.']]),
        opts: ['C and D only', 'B and D only', 'A, C and D only', 'A, B, C and D'], ans: 2, trap: 3,
        trapWhy: 'This option says B is correct. The 25% is of B\'s salary. Compared with A\'s bigger salary, the same gap is 25 ÷ 125 = 20%.',
        work: [
          'Options: D is in all four, so it must be correct. Check B first: it is quick.',
          [R`B = 100,\; A = 125`, 'Statement B. Take B as 100, because the 25% is of B.'],
          [R`\dfrac{25}{125} \times 100\% = 20\%`, 'B is less than A by the gap ÷ A. Divide the top and the bottom by 25: 1/5.'],
          [R`20\% \ne 25\%`, 'B is false. Cross out options 2 and 4.'],
          'Options 1 and 3 are left. Only A splits them.',
          [R`20000 \times 1.05 = 21000`, 'Statement A. Year 1.'],
          [R`21000 \times 1.05 = 22050 \;\checkmark`, 'Year 2: 21,000 + 1,050. A is true.'],
          [R`\boxed{\text{A, C and D only}}`, 'Option 3.'],
          [R`0.3 \times 60\% = 18\% \;\checkmark`, 'Check C. 30% of the 60% who are girls.'],
          [R`\text{Middle number} = 21 \;\checkmark`, 'Check D. The numbers go up by 4, so the average is the middle one.'],
        ] },
      { q: MDT([['A', '18 minutes as a per cent of 1 hour 12 minutes'], ['B', 'Loss % on an article bought for ₹600 and sold for ₹480'], ['C', 'The number that is 40% more than 50'], ['D', 'The average of 28, 32, 35 and 45']],
        [['I', '20'], ['II', '25'], ['III', '35'], ['IV', '70']]),
        opts: ['A-II, B-I, C-IV, D-III', 'A-I, B-II, C-IV, D-III', 'A-II, B-I, C-III, D-IV', 'A-III, B-II, C-I, D-IV'], ans: 0, trap: 1,
        trapWhy: 'This option pairs B with 25. That divides the loss ₹120 by the selling price ₹480. Loss % uses the cost price: 120 ÷ 600 = 20%.',
        work: [
          [R`1 \text{ h } 12 \text{ min} = 72 \text{ min}`, 'Pair A. Use the same unit for both.'],
          [R`\dfrac{18}{72} = \dfrac{1}{4} = 25\%`, 'Divide the top and the bottom by 18. So A-II. Cross out options 2 and 4.'],
          'Options 1 and 3 are left. They differ in C and D.',
          [R`40\% \text{ of } 50 = 20`, 'Pair C. 10% of 50 is 5, so 40% is 20.'],
          [R`50 + 20 = 70 \Rightarrow \text{C-IV}`, 'Cross out option 3.'],
          [R`\boxed{\text{A-II, B-I, C-IV, D-III}}`, 'Option 1.'],
          [R`600 - 480 = 120`, 'Check B. The loss.'],
          [R`\dfrac{120}{600} \times 100\% = 20\% \;\checkmark`, 'Divide by the cost price. B-I.'],
          [R`28 + 32 + 35 + 45 = 140`, 'Check D.'],
          [R`140 \div 4 = 35 \;\checkmark`, 'D-III.'],
        ] },
      { q: MD('Which of the statements A to D are correct?', [['A', '20 litres of milk has 25% water. When 5 litres of water is added, water becomes 40% of the mixture.'], ['B', 'A boat goes at 12 km/h in still water and the stream flows at 3 km/h. The boat goes 45 km downstream in 3 hours.'],
        ['C', 'Amit puts in ₹40,000 for 12 months and Sunil ₹60,000 for 6 months. They share the profit in the ratio 2 : 3.'], ['D', 'The HCF of 24 and 36 is 6.']]),
        opts: ['A and B only', 'A, B and C only', 'B and D only', 'A, C and D only'], ans: 0, trap: 1,
        trapWhy: 'This option says C is correct. 2 : 3 uses the money only. In a partnership, share = money × time: 40,000 × 12 : 60,000 × 6 = 4 : 3.',
        work: [
          'Options: D is in options 3 and 4, and it is quick. Check D first.',
          [R`24 = 12 \times 2,\; 36 = 12 \times 3`, 'Statement D. 12 divides both numbers.'],
          [R`\text{HCF} = 12 \ne 6`, '2 and 3 have no common factor, so 12 is the highest. D is false. Cross out options 3 and 4.'],
          'Options 1 and 2 are left. Only C splits them.',
          [R`40000 \times 12 : 60000 \times 6`, 'Statement C. Share = money × time (Ratio and proportion).'],
          [R`= 4 \times 12 : 6 \times 6`, 'Divide both sides by 10,000.'],
          [R`= 48 : 36 = 4 : 3`, 'Divide both sides by 12.'],
          [R`4 : 3 \ne 2 : 3`, 'C is false.'],
          [R`\boxed{\text{A and B only}}`, 'Option 1.'],
          [R`\text{Water} = 25\% \text{ of } 20 = 5 \text{ L}`, 'Check A. 25% = 1/4.'],
          [R`10 \text{ L water in } 25 \text{ L}`, 'Both the water and the total rise by 5 L.'],
          [R`\dfrac{10}{25} \times 100\% = 40\% \;\checkmark`, 'A is true.'],
          [R`12 + 3 = 15 \text{ km/h}`, 'Check B. Downstream, the stream helps the boat.'],
          [R`15 \times 3 = 45 \text{ km} \;\checkmark`, 'B is true.'],
        ] },
    ],
    sheet: [
      ['Read the options', 'Before you calculate, list which options hold each statement. A statement in every option is correct; one in no option is false. Skip both.'],
      ['Split', 'Check first a statement that is in about half the options. True: drop the options without it. False: drop the options with it.'],
      ['Cheapest first', R`Quick checks first: a per cent, a fraction, a unit change ($\times \tfrac{5}{18}$). Stop when one option is left.`],
      ['Estimate', R`Round both numbers the same way and ask "bigger or smaller?". An average lies between the smallest and the largest value. Equal distances: $\bar v = \dfrac{2xy}{x + y}$, below the simple average.`],
      ['Match list', 'Fix the surest pair and cross out. Then fix a pair on which the options left differ. Each List-II item is used once: the last pair is free.'],
      ['Read the stem', 'Circle "not correct" or "wrong" before you start. Then the options list the false statements.'],
      ['Usual traps', R`The base of a per cent (profit on CP); discounts $d_1 + d_2 - \dfrac{d_1 d_2}{100}$; CI > SI after year 1; share = money × time.`],
    ],
  });
})();
