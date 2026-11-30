/* Learn chapter: Ratio and proportion */
(() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  // a total shared in a ratio: every block is the same size
  LW.rshare = function (root, o) {
    const names = o.names, unit = o.unit ?? '₹', parts = o.parts.slice();
    let total = o.total;
    const fmt = (x) => (unit === '₹' ? inr(r2(x)) : r2(x).toLocaleString('en-IN') + (unit ? ' ' + unit : ''));
    root.innerHTML = `<div class="ln-ra-share"><div class="ln-ra-strip"></div>
      <div class="ln-ra-rows">${names.map((nm, i) => `<div class="ln-ra-row"><span class="sw ln-ra-c${i}"></span>
        <div class="nm"><b>${nm}</b>${o.notes ? `<span>${o.notes[i]}</span>` : ''}</div><div class="v"><span class="bk"></span><b class="sh"></b></div>
        ${o.sliders ? `<input class="ln-slider p" data-i="${i}" type="range" min="1" max="9" step="1" value="${parts[i]}" aria-label="Blocks for ${nm}">` : ''}</div>`).join('')}</div>
      ${o.tmax ? `<label class="ln-ra-tot">Total <b class="tv"></b><input class="ln-slider t" type="range" min="${o.tmin}" max="${o.tmax}" step="${o.tstep}" value="${total}" aria-label="Total"></label>` : ''}
      <p class="ln-res"></p></div>`;
    const set = () => {
      const S = parts.reduce((a, b) => a + b, 0), g = parts.reduce((a, b) => gcd(a, b));
      const blk = o.gap != null ? o.gap / Math.abs(parts[1] - parts[0]) : total != null ? total / S : null;
      const strip = $('.ln-ra-strip', root);
      strip.classList.toggle('many', S > 20);
      strip.innerHTML = parts.map((p, i) => `<div class="g" style="flex:${p}"><div class="bl">${`<i class="ln-ra-c${i}"></i>`.repeat(p)}</div><span>${names[i]}</span></div>`).join('');
      root.querySelectorAll('.ln-ra-row').forEach((r, i) => {
        $('.bk', r).textContent = plural(parts[i], 'block');
        $('.sh', r).textContent = blk == null ? '' : fmt(parts[i] * blk);
        r.classList.toggle('ask', o.ask === i);
      });
      if (o.tmax) $('.tv', root).textContent = fmt(total);
      const low = g > 1 ? ` In lowest terms that is <b>${parts.map((p) => p / g).join(' : ')}</b>.` : '';
      let res;
      if (o.note) res = o.note;
      else if (o.gap != null) {
        const d = Math.abs(parts[1] - parts[0]);
        res = `The gap is ${Math.max(...parts)} − ${Math.min(...parts)} = <b>${plural(d, 'block')}</b> = ${fmt(o.gap)}. One block = ${fmt(o.gap)} ÷ ${d} = <b>${fmt(blk)}</b>.`;
      } else if (blk != null) {
        res = `One block = ${fmt(total)} ÷ ${S} blocks = <b>${fmt(blk)}</b>.` + (o.ask != null
          ? ` ${names[o.ask]} gets ${parts[o.ask]} × ${fmt(blk)} = <b>${fmt(parts[o.ask] * blk)}</b>.`
          : ` The ratio is ${parts.join(' : ')}.${low}`);
      } else res = `The ratio is <b>${parts.join(' : ')}</b>: ${S} blocks in all.${low}`;
      $('.ln-res', root).innerHTML = res;
    };
    root.querySelectorAll('.ln-slider.p').forEach((s) => (s.oninput = () => { parts[+s.dataset.i] = +s.value; set(); }));
    if (o.tmax) $('.ln-slider.t', root).oninput = (e) => { total = +e.target.value; set(); };
    set();
  };

  // two ages on a timeline: both bars grow by the same years, so the gap stays and the ratio changes
  LW.rages = function (root, o) {
    const nm = o.names, A = o.ages, back = o.back ?? Math.min(...A) - 1, fwd = o.fwd ?? 20, max = Math.max(...A) + fwd, gap = Math.abs(A[0] - A[1]);
    root.innerHTML = `<div class="ln-ra-ages">${nm.map((n, i) => `<div class="ln-ra-ag"><span class="nm">${n}</span>
        <div class="t"><div class="f ln-ra-c${i}"></div><i class="now" style="left:${(100 * A[i]) / max}%"></i></div><b class="v"></b></div>`).join('')}
      <input class="ln-slider" type="range" min="${-back}" max="${fwd}" step="1" value="${o.v ?? 0}" aria-label="Years from now">
      <div class="ln-sl"><span>${plural(back, 'year')} ago</span><span>in ${plural(fwd, 'year')}</span></div>
      <div class="ln-ra-facts"><div><span>When</span><b class="wh"></b></div><div><span>Gap</span><b class="gp"></b></div><div><span>Ratio</span><b class="rt"></b></div></div>
      <p class="ln-res"></p></div>`;
    const sl = $('.ln-slider', root);
    const set = (t) => {
      const x = A.map((a) => a + t), g = gcd(x[0], x[1]), rat = `${x[0] / g} : ${x[1] / g}`;
      root.querySelectorAll('.ln-ra-ag').forEach((r, i) => { $('.f', r).style.width = (100 * x[i]) / max + '%'; $('.v', r).textContent = x[i]; });
      const when = t === 0 ? 'Now' : t > 0 ? `In ${plural(t, 'year')}` : `${plural(-t, 'year')} ago`;
      $('.wh', root).textContent = when; $('.gp', root).textContent = plural(gap, 'year'); $('.rt', root).textContent = rat;
      $('.ln-res', root).innerHTML = `${when}: ${nm[0]} is <b>${x[0]}</b> and ${nm[1]} is <b>${x[1]}</b>. The gap is ${t ? 'still ' : ''}<b>${plural(gap, 'year')}</b>. The ratio is <b>${rat}</b>.`;
    };
    sl.oninput = () => set(+sl.value); set(+sl.value);
  };

  // alligation as a balance: amount × distance is the same on both sides of the mixture price
  LW.ralli = function (root, o) {
    const c = o.c, d = o.d, st = o.step || 1, u = (x) => '₹' + r2(x);
    root.innerHTML = `<div class="ln-ra-al">
      <div class="ln-ra-beam"><span class="mlab"></span>
        <div class="w l"><div class="box ln-ra-c0"><b class="ql"></b></div></div>
        <div class="w r"><div class="box ln-ra-c1"><b class="qr"></b></div></div>
        <div class="bar"></div><div class="piv"></div></div>
      <div class="ln-ra-dist"><span class="dl"></span><span class="dr"></span></div>
      <div class="ln-ra-axis"><span><i class="ln-ra-c0"></i>Cheap ${u(c)}</span><span>Dear ${u(d)}<i class="ln-ra-c1"></i></span></div>
      <input class="ln-slider" type="range" min="${c + st}" max="${d - st}" step="${st}" value="${o.m}" aria-label="Mixture price">
      <p class="ln-res"></p></div>`;
    const sl = $('.ln-slider', root);
    const set = (m) => {
      const L = r2(m - c), Rt = r2(d - m), k = gcd(Math.round(Rt * 100), Math.round(L * 100)) / 100, qc = r2(Rt / k), qd = r2(L / k);
      const p = (100 * L) / (d - c), big = Math.max(qc, qd), h = (q) => 26 + (44 * q) / big + 'px';
      $('.piv', root).style.left = p + '%';
      const ml = $('.mlab', root); ml.style.left = Math.min(78, Math.max(22, p)) + '%'; ml.textContent = 'Mixture ' + u(m);
      $('.l .box', root).style.height = h(qc); $('.r .box', root).style.height = h(qd);
      $('.ql', root).textContent = qc; $('.qr', root).textContent = qd;
      $('.dl', root).style.flex = L; $('.dr', root).style.flex = Rt;
      $('.dl', root).textContent = L; $('.dr', root).textContent = Rt;
      $('.ln-res', root).innerHTML = `Under the beam are the distances from ${u(m)}: <b>${L}</b> to the cheap side and <b>${Rt}</b> to the dear side. Cheap : dear = (${d} − ${r2(m)}) : (${r2(m)} − ${c}) = ${Rt} : ${L} = <b>${qc} : ${qd}</b>. It balances: ${qc} × ${L} = ${qd} × ${Rt}.`;
    };
    sl.oninput = () => set(+sl.value); set(+sl.value);
  };

  learnAdd({
    id: 'ratio', title: 'Ratio and proportion', minutes: 45, css: true,
    blurb: 'Ratios as blocks, joining ratios, proportion, ages, partnership, mixtures and alligation.',
    ideas: [
      {
        id: 'blocks', title: 'A ratio is a count of blocks', line: 'A ratio like 3 : 5 means <em>3 equal blocks to 5 equal blocks</em>.',
        say: 'All the blocks are the same size. Find one block first: total ÷ all the blocks. Then each share is its blocks × one block.',
        preview: { type: 'rshare', names: ['Asha', 'Bina'], parts: [3, 5], total: 800, sliders: true },
        screens: [
          { kind: 'explore', h: 'Share ₹800 in the ratio 3 : 5.', say: 'Asha gets 3 blocks and Bina gets 5 blocks. That is 8 blocks in all. Move the sliders and the total. Watch the size of one block.',
            w: { type: 'rshare', names: ['Asha', 'Bina'], parts: [3, 5], total: 800, sliders: true, tmin: 400, tmax: 2000, tstep: 40 } },
          { kind: 'check', h: 'Ravi and Sita share ₹1,200 in the ratio 5 : 7. What does Sita get?', opts: ['₹500', '₹840', '₹700', '₹600'], ans: 2, trap: 0,
            trapWhy: '₹500 is Ravi\'s share. Read the order: Ravi : Sita = 5 : 7, so Sita has the 7 blocks.',
            work: [
              [R`\text{Ravi} : \text{Sita} = 5 : 7`, 'Ravi has 5 blocks. Sita has 7 blocks. All the blocks are the same size.'],
              [R`\text{All blocks} = 5 + 7 = 12`, 'The whole ₹1,200 is 12 blocks.'],
              [R`\text{One block} = 1200 \div 12 = 100`, 'Divide the total by the number of blocks.'],
              [R`\text{Sita} = 7 \times 100 = \boxed{700}`, 'Sita has 7 blocks. So she gets ₹700.'],
              [R`\text{Check: } 500 + 700 = 1200 \;\checkmark`, 'Ravi gets 5 × 100 = ₹500. The two shares add up to the total.'],
            ], w: { type: 'rshare', names: ['Ravi', 'Sita'], parts: [5, 7], total: 1200, ask: 1 } },
          { kind: 'explore', h: 'A ratio can have three terms.', say: 'Meena, Neha and Priya share ₹2,700 in the ratio 2 : 3 : 4. Add all the blocks: 2 + 3 + 4 = 9. So one block is ₹300.',
            w: { type: 'rshare', names: ['Meena', 'Neha', 'Priya'], parts: [2, 3, 4], total: 2700, sliders: true } },
          { kind: 'check', h: 'In a club, boys : girls = 3 : 5. What per cent of the club are girls?', opts: ['60%', '37.5%', '166⅔%', '62.5%'], ans: 3, trap: 0,
            trapWhy: '60% is 3 ÷ 5: boys divided by girls. The question asks for a per cent of the whole club, which is 3 + 5 = 8 blocks.',
            work: [
              [R`\text{Whole club} = 3 + 5 = 8 \text{ blocks}`, '"Per cent of the club": so the whole club is the base.'],
              [R`\text{Girls} = 5 \text{ blocks}`, ''],
              [R`\text{Girls} = \dfrac{5}{8} \text{ of the club}`, 'Part ÷ base.'],
              [R`\dfrac{5}{8} = 5 \times \dfrac{1}{8}`, 'Five pieces of one-eighth.'],
              [R`= 5 \times 12.5\% = \boxed{62.5\%}`, '1/8 = 12.5%. You learnt this in Percentage, idea 1.'],
              R`Check: boys are $\dfrac{3}{8} = 37.5\%$, and $37.5\% + 62.5\% = 100\%$.`,
            ], w: { type: 'rshare', names: ['Boys', 'Girls'], parts: [3, 5], unit: '', note: 'The whole club is <b>8 blocks</b>. Girls are <b>5 of the 8</b> blocks = 62.5% of the club.' } },
          { kind: 'recap', h: 'In one line', lines: [
            R`A ratio $a : b$ means $a$ equal blocks to $b$ equal blocks.`,
            R`One block $= \text{total} \div (a + b)$.`,
            R`Share of A $= \dfrac{a}{a + b} \times \text{total}$.`,
            'Read the order. "A to B" puts A first.'] },
        ],
      },
      {
        id: 'join', title: 'Joining ratios', line: 'To join A : B and B : C, <em>make the two B terms equal</em>.',
        say: 'A : B = 1 : 2 and B : C = 3 : 4. B is 2 blocks in one ratio and 3 blocks in the other. Make B equal to 6 in both. Then A : B : C = 3 : 6 : 8.',
        preview: { type: 'rshare', names: ['A', 'B', 'C'], parts: [3, 6, 8], unit: '', notes: ['1 : 2 became 3 : 6 (× 3)', '2 × 3 = 3 × 2 = 6', '3 : 4 became 6 : 8 (× 2)'],
          note: 'A : B = 3 : 6 = 1 : 2 and B : C = 6 : 8 = 3 : 4. Both ratios stay true, and B is <b>6 blocks</b> in both.' },
        screens: [
          { kind: 'explore', h: 'B must be the same number of blocks in both.', say: 'In A : B = 1 : 2, B is 2. In B : C = 3 : 4, B is 3. The LCM of 2 and 3 is 6. Multiply the first ratio by 3 and the second by 2.',
            w: { type: 'rshare', names: ['A', 'B', 'C'], parts: [3, 6, 8], unit: '', notes: ['1 × 3 = 3', '2 × 3 = 6 and 3 × 2 = 6', '4 × 2 = 8'],
              note: 'A : B = 3 : 6 = 1 : 2 and B : C = 6 : 8 = 3 : 4. Both ratios stay true, and B is <b>6 blocks</b> in both.' } },
          { kind: 'check', h: 'A : B = 3 : 4 and B : C = 6 : 5. What is A : B : C?', opts: ['3 : 6 : 5', '9 : 12 : 15', '9 : 12 : 10', '18 : 24 : 25'], ans: 2, trap: 0,
            trapWhy: '3 : 6 : 5 takes B from the second ratio but leaves A as it was. A must change with its own B.',
            work: [
              [R`A : B = 3 : 4,\;\; B : C = 6 : 5`, 'B is 4 in one ratio and 6 in the other.'],
              [R`\text{LCM of 4 and 6} = 12`, 'The smallest number that both 4 and 6 go into.'],
              [R`A : B = 9 : 12`, '12 ÷ 4 = 3. Multiply both terms of 3 : 4 by 3. The ratio stays the same.'],
              [R`B : C = 12 : 10`, '12 ÷ 6 = 2. Multiply both terms of 6 : 5 by 2.'],
              [R`A : B : C = \boxed{9 : 12 : 10}`, 'Now B is 12 in both. Write the three terms in one line.'],
            ], w: { type: 'rshare', names: ['A', 'B', 'C'], parts: [9, 12, 10], unit: '', note: 'A : B = 9 : 12 = 3 : 4 and B : C = 12 : 10 = 6 : 5. Both stay true.' } },
          { kind: 'explore', h: 'A ratio of fractions: clear the fractions.', say: 'Share ₹2,600 in the ratio ½ : ⅓ : ¼. Multiply every term by 12, the LCM of 2, 3 and 4. You get 6 : 4 : 3. The same multiplier on every term keeps the ratio.',
            w: { type: 'rshare', names: ['Arjun', 'Bela', 'Chitra'], parts: [6, 4, 3], total: 2600, notes: ['½ × 12 = 6', '⅓ × 12 = 4', '¼ × 12 = 3'] } },
          { kind: 'check', h: 'A, B and C share ₹4,500 in the ratio ⅓ : ¼ : ⅙. What does C get?', opts: ['₹1,000', '₹2,077', '₹1,500', '₹750'], ans: 0, trap: 1,
            trapWhy: '₹2,077 shares in 3 : 4 : 6, the bottoms of the fractions. But ⅙ is the smallest fraction, so C must get the smallest share.',
            work: [
              [R`\tfrac13 : \tfrac14 : \tfrac16`, 'The ratio has fractions. Clear them first.'],
              [R`\text{LCM of 3, 4, 6} = 12`, 'The smallest number that 3, 4 and 6 all go into.'],
              [R`12 \times \tfrac13 : 12 \times \tfrac14 : 12 \times \tfrac16`, 'Multiply every term by 12. The ratio stays the same.'],
              [R`= 4 : 3 : 2`, ''],
              [R`\text{All blocks} = 4 + 3 + 2 = 9`, ''],
              [R`\text{One block} = 4500 \div 9 = 500`, ''],
              [R`C = 2 \times 500 = \boxed{1000}`, 'C had the ⅙ term, which became 2 blocks. So C gets ₹1,000.'],
              [R`2000 + 1500 + 1000 = 4500 \;\checkmark`, 'Check: A gets 4 × 500 and B gets 3 × 500.'],
            ], w: { type: 'rshare', names: ['A', 'B', 'C'], parts: [4, 3, 2], total: 4500, ask: 2 } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Join $A : B$ and $B : C$: make B the same with the LCM. $1 : 2$ and $3 : 4$ give $3 : 6 : 8$.`,
            R`Fractions in a ratio: multiply every term by the LCM of the bottoms. $\tfrac12 : \tfrac13 : \tfrac14 = 6 : 4 : 3$.`,
            R`Compound ratio of $a : b$ and $c : d$ is $ac : bd$. So $2 : 3$ and $9 : 4$ give $18 : 12 = 3 : 2$.`] },
        ],
      },
      {
        id: 'proportion', title: 'Proportion', line: 'a : b = c : d is a <em>proportion</em>. Then a × d = b × c.',
        say: '4 : 6 and 10 : 15 are the same ratio, 2 : 3, with blocks of different sizes. Cross-multiply to check: 4 × 15 = 60 and 6 × 10 = 60.',
        preview: { type: 'chain', steps: [['4 : 6', 'a : b'], ['÷ 2', 'block of 2'], ['2 : 3', 'blocks'], ['× 5', 'block of 5'], ['10 : 15', 'c : d']],
          note: 'Both pairs are 2 blocks to 3 blocks. So 4 : 6 = 10 : 15. The cross products are equal: <b>4 × 15 = 6 × 10 = 60</b>.' },
        screens: [
          { kind: 'explore', h: 'Two ratios, the same blocks.', say: 'Divide 4 : 6 by 2 and you get 2 : 3. Multiply 2 : 3 by 5 and you get 10 : 15. So the four numbers 4, 6, 10, 15 are in proportion.',
            w: { type: 'chain', steps: [['4 : 6', 'a : b'], ['÷ 2', 'block of 2'], ['2 : 3', 'blocks'], ['× 5', 'block of 5'], ['10 : 15', 'c : d']],
              note: 'Both pairs are 2 blocks to 3 blocks. So 4 : 6 = 10 : 15. The cross products are equal: <b>4 × 15 = 6 × 10 = 60</b>.' } },
          { kind: 'check', h: 'What is the fourth proportional to 5, 8 and 15?', opts: ['24', '9.375', '40', '30'], ans: 0, trap: 1,
            trapWhy: '9.375 is 5 × 15 ÷ 8. That puts 8 in the wrong place. The fourth term goes with 15 the way 8 goes with 5.',
            work: [
              [R`5 : 8 = 15 : d`, 'The fourth proportional d completes the proportion.'],
              [R`5 \times d = 8 \times 15`, 'Cross-multiply: outer × outer = inner × inner.'],
              [R`5d = 120`, ''],
              [R`d = 120 \div 5 = \boxed{24}`, 'Divide both sides by 5.'],
              [R`15 \div 5 = 3,\;\; 8 \times 3 = 24 \;\checkmark`, 'Check: 15 is 3 times 5, so d is 3 times 8.'],
            ], w: { type: 'chain', steps: [['5 : 8', 'a : b'], ['× 3', 'each term'], ['15 : 24', 'c : d']], note: '5 × 24 = 8 × 15 = <b>120</b>.' } },
          { kind: 'explore', h: 'Direct or inverse?', say: 'Direct: both go up together, so the ratio stays the same. Inverse: one goes up and the other goes down, so the product stays the same.',
            w: { type: 'chain', steps: [['12 workers', '10 days'], ['× 2', 'workers'], ['24 workers', '5 days']],
              note: 'Inverse proportion: the workers double and the days halve. The product stays the same: 12 × 10 = 24 × 5 = <b>120 worker-days</b>. In direct proportion (kg of rice and its cost) both double together.' } },
          { kind: 'check', h: '15 workers build a wall in 12 days. How many days will 20 workers take?', opts: ['16 days', '10 days', '8 days', '9 days'], ans: 3, trap: 0,
            trapWhy: '16 days treats it as direct proportion. More workers finish sooner, so the days must go down.',
            work: [
              'More workers means fewer days. So this is inverse proportion: workers × days stays the same.',
              [R`\text{Work} = 15 \times 12 = 180`, 'The wall needs 180 worker-days.'],
              [R`20 \times \text{days} = 180`, 'The same wall needs the same 180 worker-days.'],
              [R`\text{Days} = 180 \div 20 = \boxed{9}`, 'Divide both sides by 20.'],
              [R`\text{Check: } 20 \times 9 = 180 \;\checkmark`, ''],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`$a : b = c : d$ means $a \times d = b \times c$.`,
            R`Fourth proportional to $a, b, c$: $\dfrac{bc}{a}$. Third proportional to $a, b$: $\dfrac{b^2}{a}$. Mean proportional: $\surd(ab)$, the number whose square is $ab$.`,
            'Direct: the ratio stays the same. Inverse: the product stays the same.'] },
        ],
      },
      {
        id: 'change', title: 'Ratios that change', line: 'Add the same number to both: <em>the ratio changes, but the gap does not</em>.',
        say: 'A father is 40 and his son is 10. The ratio is 4 : 1. In 10 years they are 50 and 20, so the ratio is 5 : 2. The gap stays 30 years.',
        preview: { type: 'rages', names: ['Father', 'Son'], ages: [40, 10], v: 10, back: 9, fwd: 30 },
        screens: [
          { kind: 'explore', h: 'Both ages grow by the same number of years.', say: 'Move the slider into the past or the future. The dashed line marks the age now. Both bars change by the same amount. The gap stays the same, but the ratio changes.',
            w: { type: 'rages', names: ['Father', 'Son'], ages: [40, 10], back: 9, fwd: 30 } },
          { kind: 'check', h: 'A mother is 36 and her daughter is 12. After how many years will the ratio of their ages be 2 : 1?', opts: ['24', '6', '12', '18'], ans: 2, trap: 0,
            trapWhy: '24 is the daughter\'s age at that time. The question asks how many years from now.',
            work: [
              [R`\text{Gap} = 36 - 12 = 24`, 'The gap never changes.'],
              [R`\text{In } 2 : 1, \text{ gap} = 2 - 1 = 1 \text{ block}`, 'The mother will have 2 blocks and the daughter 1 block.'],
              [R`1 \text{ block} = 24`, 'The gap is 1 block, and the gap is 24 years.'],
              [R`\text{Daughter then} = 24`, 'The daughter is 1 block.'],
              [R`\text{Years} = 24 - 12 = \boxed{12}`, 'She is 12 now. She will be 24 after 12 years.'],
              [R`\text{Check: } 48 : 24 = 2 : 1 \;\checkmark`, 'The mother will be 36 + 12 = 48.'],
            ], w: { type: 'rages', names: ['Mother', 'Daughter'], ages: [36, 12], v: 12, back: 11, fwd: 20 } },
          { kind: 'check', h: 'Two numbers are in the ratio 3 : 4. Add 5 to each, and the ratio becomes 4 : 5. What are the numbers?', opts: ['20, 25', '15, 20', '12, 16', '9, 12'], ans: 1, trap: 0,
            trapWhy: '20 and 25 are the numbers after you add 5. The question asks for the numbers before.',
            work: [
              [R`\text{Numbers} = 3x \text{ and } 4x`, 'x is the size of one block.'],
              [R`\dfrac{3x + 5}{4x + 5} = \dfrac{4}{5}`, 'Add 5 to each. The new ratio is 4 : 5.'],
              [R`5(3x + 5) = 4(4x + 5)`, 'Cross-multiply.'],
              [R`15x + 25 = 16x + 20`, 'Open the brackets.'],
              [R`25 - 20 = 16x - 15x`, 'Move the x terms to one side and the numbers to the other.'],
              [R`x = 5`, ''],
              [R`\text{Numbers} = \boxed{15 \text{ and } 20}`, '3 × 5 = 15 and 4 × 5 = 20.'],
              [R`\text{Check: } 20 : 25 = 4 : 5 \;\checkmark`, '15 + 5 = 20 and 20 + 5 = 25. Divide both by 5.'],
              'Fast way: test the options. Take each pair in the ratio 3 : 4, add 5, and look for 4 : 5.',
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Add or take away the same number from both: the ratio changes. The gap stays the same.',
            R`Write the numbers as $ax$ and $bx$. Then solve $\dfrac{ax + k}{bx + k} = \dfrac{p}{q}$.`,
            R`Ages: "$n$ years hence" adds $n$ to every person. The age gap never changes.`] },
        ],
      },
      {
        id: 'partners-mix', title: 'Partnership and mixtures', line: 'Profit follows <em>capital × time</em>. A mixture price is a <em>balance point</em>.',
        say: 'Partners share the profit in the ratio of capital × months. When you mix two kinds, the mixture price sits between the two prices, nearer the kind you use more of.',
        preview: { type: 'ralli', c: 200, d: 280, m: 230, step: 10 },
        screens: [
          { kind: 'explore', h: 'Money that stays longer earns more.', say: 'Neha puts in ₹30,000 for 12 months. Arun puts in ₹45,000 for 6 months. Compare capital × months: 3,60,000 : 2,70,000 = 4 : 3. Share the profit of ₹14,000 in 4 : 3.',
            w: { type: 'rshare', names: ['Neha', 'Arun'], parts: [4, 3], total: 14000, notes: ['₹30,000 × 12 months', '₹45,000 × 6 months'] } },
          { kind: 'check', h: 'Asha puts ₹20,000 into a shop for 12 months. Babu puts in ₹30,000 for 4 months. The profit is ₹12,000. What is Asha\'s share?', opts: ['₹4,800', '₹6,000', '₹7,200', '₹8,000'], ans: 3, trap: 0,
            trapWhy: '₹4,800 shares the profit by capital only (2 : 3). Babu\'s money stayed for only 4 months, so time counts too.',
            work: [
              [R`\text{Asha} = 20{,}000 \times 12 = 2{,}40{,}000`, 'Capital × months.'],
              [R`\text{Babu} = 30{,}000 \times 4 = 1{,}20{,}000`, ''],
              [R`2{,}40{,}000 : 1{,}20{,}000 = 2 : 1`, 'Divide both by 1,20,000.'],
              [R`\text{One block} = 12{,}000 \div 3 = 4{,}000`, '2 + 1 = 3 blocks.'],
              [R`\text{Asha} = 2 \times 4{,}000 = \boxed{8{,}000}`, 'Asha gets ₹8,000.'],
              [R`8{,}000 + 4{,}000 = 12{,}000 \;\checkmark`, 'Check: Babu gets 1 block = ₹4,000.'],
            ], w: { type: 'rshare', names: ['Asha', 'Babu'], parts: [2, 1], total: 12000, ask: 0, notes: ['₹20,000 × 12 months', '₹30,000 × 4 months'] } },
          { kind: 'explore', h: 'A mixture price is a balance point.', say: 'A grocer mixes tea at ₹200 a kg and tea at ₹280 a kg. Move the mixture price. The side nearer the balance point needs more tea. Amount × distance is the same on both sides.',
            w: { type: 'ralli', c: 200, d: 280, m: 230, step: 10 } },
          { kind: 'check', h: 'A shop mixes rice at ₹30 a kg and rice at ₹45 a kg in the ratio 2 : 1. What is the price of the mixture per kg?', opts: ['₹37.50', '₹35', '₹40', '₹33'], ans: 1, trap: 0,
            trapWhy: '₹37.50 is the plain average of 30 and 45. But there is twice as much cheap rice, so the price is nearer ₹30.',
            work: [
              [R`\text{Take } 2 \text{ kg} + 1 \text{ kg} = 3 \text{ kg}`, 'The ratio is 2 : 1. Take 2 kg of the cheap rice and 1 kg of the dear rice.'],
              [R`\text{Cost} = 2 \times 30 + 1 \times 45`, ''],
              [R`= 60 + 45 = 105`, 'The 3 kg cost ₹105.'],
              [R`\text{Price per kg} = 105 \div 3 = \boxed{35}`, 'Total cost ÷ total kg. This is a weighted average.'],
              [R`45 - 35 = 10,\;\; 35 - 30 = 5`, 'Check with the balance: find the two distances.'],
              [R`\text{Cheap} : \text{dear} = 10 : 5`, 'Cheap : dear = (45 − 35) : (35 − 30). Each kind takes the other kind\'s distance.'],
              [R`10 : 5 = 2 : 1 \;\checkmark`, 'Divide both by 5. This is the 2 : 1 the question gives.'],
            ], w: { type: 'ralli', c: 30, d: 45, m: 35, step: 1 } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Partnership: profit share $\propto$ capital × months.`,
            'Mixture price = total cost ÷ total quantity. It is a weighted average.',
            R`Alligation: cheap : dear $= (\text{dear} - \text{mean}) : (\text{mean} - \text{cheap})$.`] },
        ],
      },
    ],
    patterns: [
      {
        id: 'difference', title: 'Numbers with a given difference',
        q: 'Two numbers are in the ratio 5 : 8. Their difference is 27. What is the larger number?',
        opts: ['45', '117', '40', '72'], ans: 3, trap: 0,
        trapWhy: '45 is the smaller number. The question asks for the larger one.',
        steps: [
          { h: 'Turn the difference into blocks', work: [
            [R`\text{Numbers} = 5 \text{ and } 8 \text{ blocks}`, 'All the blocks are the same size.'],
            [R`\text{Difference} = 8 - 5 = 3 \text{ blocks}`, ''],
            [R`3 \text{ blocks} = 27`, 'The question gives the difference.'],
          ], w: { type: 'rshare', names: ['Smaller', 'Larger'], parts: [5, 8], gap: 27, unit: '' } },
          { h: 'Find one block, then the larger number', work: [
            [R`1 \text{ block} = 27 \div 3 = 9`, ''],
            [R`\text{Larger} = 8 \times 9 = \boxed{72}`, ''],
            [R`\text{Check: } 72 - 45 = 27 \;\checkmark`, 'The smaller number is 5 × 9 = 45.'],
          ] },
        ],
        idea: 'A difference is a number of blocks too. Divide it by the gap in blocks.', shortcut: R`\text{One block} = \dfrac{\text{difference}}{b - a}`,
        trapNote: 'Read which number the question asks for: the smaller, the larger or the sum.',
      },
      {
        id: 'ages', title: 'Ages now and later',
        q: 'The ratio of Kiran\'s age to her father\'s age is 1 : 4. After 8 years, the ratio will be 1 : 3. How old is the father now?',
        opts: ['72', '64', '48', '56'], ans: 1, trap: 0,
        trapWhy: '72 is the father\'s age after 8 years. The question asks for his age now.',
        steps: [
          { h: 'Write the ages as blocks', work: [
            [R`\text{Kiran} = x,\;\; \text{father} = 4x`, 'x is one block.'],
            [R`\text{After 8 years: } x + 8,\; 4x + 8`, 'Add 8 to both people, not to one only.'],
          ] },
          { h: 'Solve the new ratio', work: [
            [R`\dfrac{x + 8}{4x + 8} = \dfrac{1}{3}`, 'The new ratio is 1 : 3.'],
            [R`3(x + 8) = 4x + 8`, 'Cross-multiply.'],
            [R`3x + 24 = 4x + 8`, 'Open the bracket.'],
            [R`24 - 8 = 4x - 3x`, 'Move the x terms to one side and the numbers to the other.'],
            [R`x = 16`, 'Kiran is 16 now.'],
            [R`\text{Father} = 4 \times 16 = \boxed{64}`, ''],
            [R`\text{Check: } 24 : 72 = 1 : 3 \;\checkmark`, 'After 8 years: 16 + 8 = 24 and 64 + 8 = 72.'],
          ], w: { type: 'rages', names: ['Kiran', 'Father'], ages: [16, 64], v: 8, back: 15, fwd: 20 } },
        ],
        idea: 'Add the years to every person. Then write the new ratio and cross-multiply.', shortcut: R`\dfrac{ax + n}{bx + n} = \dfrac{p}{q}`,
        trapNote: 'Answer for the right time: "now", "after n years" or "n years ago".',
      },
      {
        id: 'partners', title: 'A partner who joins late',
        q: 'Anil starts a business with ₹40,000. After 4 months, Bhavna joins with ₹50,000. At the end of the year, the profit is ₹33,000. What is Bhavna\'s share?',
        opts: ['₹18,333', '₹16,500', '₹15,000', '₹18,000'], ans: 2, trap: 0,
        trapWhy: '₹18,333 shares the profit by capital only (4 : 5). But Bhavna\'s money worked for only 8 months.',
        steps: [
          { h: 'Find capital × months for each partner', work: [
            [R`\text{Anil} = 40{,}000 \times 12 = 4{,}80{,}000`, 'Anil\'s money worked for all 12 months.'],
            [R`\text{Bhavna} = 50{,}000 \times 8 = 4{,}00{,}000`, 'She joined after 4 months: 12 − 4 = 8 months.'],
            [R`4{,}80{,}000 : 4{,}00{,}000 = 6 : 5`, 'Divide both by 80,000.'],
          ] },
          { h: 'Share the profit in 6 : 5', work: [
            [R`\text{All blocks} = 6 + 5 = 11`, ''],
            [R`\text{One block} = 33{,}000 \div 11 = 3{,}000`, ''],
            [R`\text{Bhavna} = 5 \times 3{,}000 = \boxed{15{,}000}`, 'Bhavna gets ₹15,000.'],
            [R`18{,}000 + 15{,}000 = 33{,}000 \;\checkmark`, 'Check: Anil gets 6 × 3,000 = ₹18,000. The shares add up.'],
          ], w: { type: 'rshare', names: ['Anil', 'Bhavna'], parts: [6, 5], total: 33000, ask: 1, notes: ['₹40,000 × 12 months', '₹50,000 × 8 months'] } },
        ],
        idea: 'Money earns for the time it stays in the business. Multiply capital by months.', shortcut: R`\text{Share} \propto \text{capital} \times \text{months}`,
        trapNote: 'Count only the months the money stayed in the business.',
      },
      {
        id: 'alligation', title: 'Mixing two grades',
        q: 'A grocer mixes tea at ₹240 a kg with tea at ₹300 a kg. In what ratio (cheap tea : dear tea) must he mix them to get tea worth ₹260 a kg?',
        opts: ['2 : 1', '1 : 2', '3 : 2', '2 : 3'], ans: 0, trap: 1,
        trapWhy: '1 : 2 puts each distance next to its own price. The balance works the other way: the cheap tea takes the dear tea\'s distance (300 − 260 = 40).',
        steps: [
          { h: 'Find the two distances from the mixture price', work: [
            [R`260 - 240 = 20`, 'The cheap tea is ₹20 below the mixture price.'],
            [R`300 - 260 = 40`, 'The dear tea is ₹40 above the mixture price.'],
          ], w: { type: 'ralli', c: 240, d: 300, m: 260, step: 10 } },
          { h: 'Cross the distances', work: [
            [R`\text{cheap} : \text{dear} = 40 : 20`, 'Each kind takes the distance of the other kind. The mixture is nearer the cheap tea, so there is more cheap tea.'],
            [R`= \boxed{2 : 1}`, 'Divide both by 20.'],
            [R`\text{Check: } \dfrac{2 \times 240 + 1 \times 300}{3}`, 'Mix 2 kg of cheap tea with 1 kg of dear tea.'],
            [R`= \dfrac{780}{3} = 260 \;\checkmark`, '480 + 300 = 780.'],
          ] },
        ],
        idea: 'The mixture price is a balance point. The kind nearer to it is used more.', shortcut: R`\dfrac{\text{cheap}}{\text{dear}} = \dfrac{d - m}{m - c}`,
        trapNote: 'Do not reverse the ratio. The cheap kind gets (dear − mean).',
      },
      {
        id: 'coins', title: 'Coins in a ratio',
        q: 'A bag has ₹1, 50 paise and 25 paise coins in the ratio 3 : 4 : 8. The total value is ₹280. How many 50 paise coins are there?',
        opts: ['80', '120', '160', '320'], ans: 2, trap: 0,
        trapWhy: '80 is the value of the 50 paise coins in rupees. Each coin is half a rupee, so there are twice as many coins.',
        steps: [
          { h: 'Find the value of one set of coins', work: [
            'Take one "set": 3 coins of ₹1, 4 coins of 50 paise and 8 coins of 25 paise.',
            [R`3 \times 1 = 3`, 'Three ₹1 coins = ₹3.'],
            [R`4 \times 0.50 = 2`, 'Four 50 paise coins = ₹2.'],
            [R`8 \times 0.25 = 2`, 'Eight 25 paise coins = ₹2.'],
            [R`\text{One set} = 3 + 2 + 2 = 7`, 'One set is worth ₹7.'],
          ], w: { type: 'rshare', names: ['₹1 coins', '50 p coins', '25 p coins'], parts: [3, 2, 2], total: 280, notes: ['3 × ₹1 = ₹3', '4 × 50 p = ₹2', '8 × 25 p = ₹2'],
            note: 'The <b>values</b> are in the ratio 3 : 2 : 2, not 3 : 4 : 8. One set is worth ₹7, and ₹280 ÷ ₹7 = <b>40 sets</b>.' } },
          { h: 'Count the sets, then the coins', work: [
            [R`\text{Sets} = 280 \div 7 = 40`, 'Total value ÷ value of one set.'],
            [R`\text{50 p coins} = 4 \times 40 = \boxed{160}`, 'Each set has four 50 paise coins.'],
            [R`120 + 80 + 80 = 280 \;\checkmark`, 'Check the values: 120 coins of ₹1 = ₹120; 160 × 50 p = ₹80; 320 × 25 p = ₹80.'],
          ] },
        ],
        idea: 'A coin ratio counts coins, not rupees. Find the value of one set first.', shortcut: R`\text{Sets} = \dfrac{\text{total value}}{\text{value of one set}}`,
        trapNote: 'Do not share the total value in the coin ratio. Change coins to rupees first.',
      },
    ],
    practice: [
      { ref: 'p1-2009-12-I-q030', work: [
        [R`X : Y : Z = 7 : 8 : 11`, 'They share the hire in the ratio of the hours each one used the car.'],
        [R`\text{All blocks} = 7 + 8 + 11 = 26`, ''],
        [R`\text{One block} = 1040 \div 26 = 40`, '26 × 40 = 1,040.'],
        [R`Y = 8 \times 40 = \boxed{320}`, 'Y used the car for 8 hours. So Y pays Rs. 320.'],
        [R`280 + 320 + 440 = 1040 \;\checkmark`, 'Check: X pays 7 × 40 = 280 and Z pays 11 × 40 = 440.'],
      ], w: { type: 'rshare', names: ['X', 'Y', 'Z'], parts: [7, 8, 11], total: 1040, ask: 1 } },
      { q: 'A, B and C share ₹5,400. A gets half of what B gets, and B gets one-third of what C gets. What does C get?', opts: ['₹600', '₹3,600', '₹1,200', '₹2,700'], ans: 1, trap: 2,
        trapWhy: '₹1,200 is B\'s share.', work: [
          [R`B = 2 \text{ blocks},\;\; A = 1 \text{ block}`, 'A gets half of B. Take B as 2 blocks, so that A is a whole block.'],
          [R`C = 3 \times B = 6 \text{ blocks}`, 'B is one-third of C, so C is 3 times B.'],
          [R`A : B : C = 1 : 2 : 6`, ''],
          [R`\text{All blocks} = 1 + 2 + 6 = 9`, ''],
          [R`\text{One block} = 5400 \div 9 = 600`, ''],
          [R`C = 6 \times 600 = \boxed{3600}`, 'C gets ₹3,600.'],
          [R`600 + 1200 + 3600 = 5400 \;\checkmark`, 'Check: A gets ₹600 and B gets 2 × 600 = ₹1,200.'],
        ], w: { type: 'rshare', names: ['A', 'B', 'C'], parts: [1, 2, 6], total: 5400, ask: 2 } },
      { q: 'What is the mean proportional between 4 and 25?', opts: ['14.5', '100', '50', '10'], ans: 3, trap: 0,
        trapWhy: '14.5 is the plain average of 4 and 25.', work: [
          [R`4 : m = m : 25`, 'The mean proportional m sits in the middle of the proportion.'],
          [R`m \times m = 4 \times 25`, 'Cross-multiply.'],
          [R`m^2 = 100`, ''],
          [R`m = \boxed{10}`, '10 × 10 = 100. So m is the square root of 100.'],
          [R`4 : 10 = 2 : 5 = 10 : 25 \;\checkmark`, 'Check: both ratios are 2 : 5.'],
          R`The trap: $14.5$ is the plain average $\dfrac{4 + 25}{2}$. The mean proportional is the square root of $4 \times 25$.`,
        ] },
      { q: 'What is the third proportional to 6 and 15?', opts: ['2.4', '√90', '90', '37.5'], ans: 3, trap: 1,
        trapWhy: '√90 is the mean proportional of 6 and 15.', work: [
          [R`6 : 15 = 15 : c`, 'The third proportional c continues the ratio 6 : 15.'],
          [R`6 \times c = 15 \times 15`, 'Cross-multiply.'],
          [R`6c = 225`, ''],
          [R`c = 225 \div 6 = \boxed{37.5}`, 'Divide both sides by 6.'],
          [R`15 \div 6 = 2.5`, 'Check: each term must be 2.5 times the one before.'],
          [R`15 \times 2.5 = 37.5 \;\checkmark`, ''],
          R`The trap: √90 is the mean proportional. The third proportional is $\dfrac{b^2}{a}$.`,
        ] },
      { q: 'A hostel has food for 120 students for 30 days. At the start, 30 more students join. How long will the food last now?', opts: ['37.5 days', '24 days', '25 days', '20 days'], ans: 1, trap: 0,
        trapWhy: '37.5 days uses direct proportion. More students cannot make the food last longer.', work: [
          'More students eat the food faster. So this is inverse proportion: students × days stays the same.',
          [R`\text{Food} = 120 \times 30 = 3600`, 'Student-days of food.'],
          [R`\text{Students now} = 120 + 30 = 150`, ''],
          [R`\text{Days} = 3600 \div 150 = \boxed{24}`, ''],
          [R`\text{Check: } 150 \times 24 = 3600 \;\checkmark`, ''],
          R`The trap: $37.5$ days is $30 \times \dfrac{150}{120}$, which is direct proportion. More students cannot make the food last longer.`,
        ] },
      { ref: 'p1-2014-12-I-q011', work: [
        [R`\text{Numbers} = 3x \text{ and } 5x`, 'x is the size of one block.'],
        [R`\dfrac{3x - 9}{5x - 9} = \dfrac{12}{23}`, 'Take 9 from each.'],
        [R`23(3x - 9) = 12(5x - 9)`, 'Cross-multiply.'],
        [R`69x - 207 = 60x - 108`, 'Open the brackets.'],
        [R`69x - 60x = 207 - 108`, 'Move the x terms to one side and the numbers to the other.'],
        [R`9x = 99`, ''],
        [R`x = 11`, 'Divide both sides by 9.'],
        [R`\text{Numbers} = \boxed{33,\ 55}`, '3 × 11 = 33 and 5 × 11 = 55.'],
        [R`24 : 46 = 12 : 23 \;\checkmark`, 'Check: 33 − 9 = 24 and 55 − 9 = 46. Divide both by 2.'],
        'Fast way: test the options. Every option is in the ratio 3 : 5, so take 9 from each and look for 12 : 23.',
      ] },
      { ref: 'p1-2012-12-I-q011', work: [
        [R`\text{5 years ago: sum} = 50 - 10 = 40`, 'Each person was 5 years younger. So take away 5 twice: 5 + 5 = 10.'],
        [R`5 + 3 = 8 \text{ blocks} = 40`, 'Then the ratio was 5 : 3.'],
        [R`1 \text{ block} = 40 \div 8 = 5`, ''],
        [R`\text{Then: } A = 25,\;\; B = 15`, '5 × 5 = 25 and 3 × 5 = 15.'],
        [R`\text{Now: } A = 30,\;\; B = 20`, 'Add 5 years to each.'],
        [R`\boxed{30,\ 20}`, ''],
        [R`30 + 20 = 50 \;\checkmark`, 'Check: the sum now is 50.'],
        'The trap: do not share 50 in 5 : 3. The ratio 5 : 3 belongs to the ages 5 years ago, when the sum was 40.',
      ], w: { type: 'rages', names: ['A', 'B'], ages: [30, 20], v: -5, back: 19, fwd: 10 } },
      { ref: 'p1-2013-12-I-q043', work: [
        [R`\text{Sunita} = x,\;\; \text{Anil} = 2x`, 'Anil is twice as old as Sunita now.'],
        [R`\text{3 years ago: } x - 3,\; 2x - 3`, 'Take 3 from each.'],
        [R`2x - 3 = 3(x - 3)`, 'Then Anil was three times as old as Sunita.'],
        [R`2x - 3 = 3x - 9`, 'Open the bracket.'],
        [R`9 - 3 = 3x - 2x`, 'Move the x terms to one side and the numbers to the other.'],
        [R`x = 6`, 'Sunita is 6.'],
        [R`\text{Anil} = 2 \times 6 = \boxed{12}`, ''],
        [R`9 = 3 \times 3 \;\checkmark`, 'Check: 3 years ago Anil was 9 and Sunita was 3.'],
        'The trap: 6 years is Sunita\'s age. The question asks for Anil.',
      ], w: { type: 'rages', names: ['Anil', 'Sunita'], ages: [12, 6], v: -3, back: 5, fwd: 10 } },
      { ref: 'p1-2014-12-I-q012', work: [
        [R`F + S = 2 \times 27 = 54`, 'The mean of two ages is 27. So their sum is 2 × 27.'],
        [R`F + 18 = 2(S + 18)`, 'After 18 years, both are 18 years older.'],
        [R`F + 18 = 2S + 36`, 'Open the bracket.'],
        [R`F = 2S + 18`, 'Take 18 from both sides.'],
        [R`2S + 18 + S = 54`, 'Put this F into F + S = 54.'],
        [R`3S + 18 = 54`, '2S + S = 3S.'],
        [R`3S = 36`, 'Take 18 from both sides.'],
        [R`S = 12`, 'Divide both sides by 3.'],
        [R`F = 54 - 12 = 42`, ''],
        [R`\boxed{42,\ 12}`, 'Father 42, son 12.'],
        [R`60 = 2 \times 30 \;\checkmark`, 'Check: after 18 years they are 60 and 30.'],
      ], w: { type: 'rages', names: ['Father', 'Son'], ages: [42, 12], v: 18, back: 11, fwd: 20 } },
      { q: 'Ravi puts ₹30,000 into a business. After 6 months he takes out ₹10,000. Sunil puts in ₹20,000 for the whole year. The profit for the year is ₹18,000. What is Sunil\'s share?', opts: ['₹9,000', '₹10,000', '₹7,200', '₹8,000'], ans: 3, trap: 2,
        trapWhy: '₹7,200 uses the starting capitals only (3 : 2).', work: [
          [R`\text{Ravi} = 30{,}000 \times 6 + 20{,}000 \times 6`, 'First 6 months with ₹30,000. Then 6 months with 30,000 − 10,000 = ₹20,000.'],
          [R`= 1{,}80{,}000 + 1{,}20{,}000`, ''],
          [R`= 3{,}00{,}000`, ''],
          [R`\text{Sunil} = 20{,}000 \times 12 = 2{,}40{,}000`, ''],
          [R`3{,}00{,}000 : 2{,}40{,}000 = 5 : 4`, 'Divide both by 60,000.'],
          [R`\text{One block} = 18{,}000 \div 9 = 2{,}000`, '5 + 4 = 9 blocks.'],
          [R`\text{Sunil} = 4 \times 2{,}000 = \boxed{8{,}000}`, 'Sunil gets ₹8,000.'],
          [R`10{,}000 + 8{,}000 = 18{,}000 \;\checkmark`, 'Check: Ravi gets 5 × 2,000 = ₹10,000.'],
          'The trap: ₹7,200 uses the starting capitals only (3 : 2). But Ravi\'s capital fell after 6 months.',
        ], w: { type: 'rshare', names: ['Ravi', 'Sunil'], parts: [5, 4], total: 18000, ask: 1, notes: ['₹30,000 × 6 + ₹20,000 × 6', '₹20,000 × 12 months'] } },
      { q: 'How many kg of rice at ₹42 a kg must be mixed with 25 kg of rice at ₹54 a kg, so that the mixture is worth ₹46 a kg?', opts: ['12.5 kg', '25 kg', '50 kg', '40 kg'], ans: 2, trap: 0,
        trapWhy: '12.5 kg reverses the alligation ratio.', work: [
          [R`46 - 42 = 4`, 'The cheap rice is ₹4 below the mixture price.'],
          [R`54 - 46 = 8`, 'The dear rice is ₹8 above it.'],
          [R`\text{cheap} : \text{dear} = 8 : 4 = 2 : 1`, 'Cross the distances. Divide both by 4.'],
          [R`\text{dear} = 1 \text{ block} = 25 \text{ kg}`, 'The question gives 25 kg of the dear rice.'],
          [R`\text{cheap} = 2 \times 25 = \boxed{50 \text{ kg}}`, ''],
          [R`\dfrac{50 \times 42 + 25 \times 54}{75}`, 'Check: total cost ÷ total kg. 50 + 25 = 75 kg.'],
          [R`= \dfrac{3450}{75} = 46 \;\checkmark`, '2,100 + 1,350 = 3,450. And 75 × 46 = 3,450.'],
          'The trap: 12.5 kg reverses the ratio. The cheap rice takes the dear rice\'s distance (54 − 46 = 8), so there is more of it.',
        ], w: { type: 'ralli', c: 42, d: 54, m: 46, step: 1 } },
      { q: 'A 60-litre mixture has milk and water in the ratio 3 : 1. How much water must you add to make the ratio 3 : 2?', opts: ['15 litres', '20 litres', '10 litres', '30 litres'], ans: 0, trap: 3,
        trapWhy: '30 litres is all the water in the new mixture.', work: [
          [R`\text{One block} = 60 \div 4 = 15`, '3 + 1 = 4 blocks in 60 litres.'],
          [R`\text{Milk} = 3 \times 15 = 45`, ''],
          [R`\text{Water} = 1 \times 15 = 15`, ''],
          'You add only water. So the milk stays 45 litres.',
          [R`\text{New ratio: } 3 \text{ blocks} = 45`, 'Milk is still 3 blocks in 3 : 2.'],
          [R`1 \text{ block} = 45 \div 3 = 15`, ''],
          [R`\text{New water} = 2 \times 15 = 30`, ''],
          [R`\text{Add} = 30 - 15 = \boxed{15 \text{ litres}}`, ''],
          [R`45 : 30 = 3 : 2 \;\checkmark`, 'Check: divide both by 15.'],
          'The trap: 30 litres is all the water in the new mixture. The question asks how much to add.',
        ], w: { type: 'rshare', names: ['Milk', 'Water'], parts: [3, 2], total: 75, unit: 'L', note: 'Milk stays at 45 L = 3 blocks, so one block is still 15 L. Water must be 2 blocks = <b>30 L</b>. It was 15 L, so add <b>15 L</b>.' } },
    ],
    sheet: [
      ['Blocks', R`$a : b$ is $a$ blocks to $b$ blocks. One block $= \text{total} \div (a + b)$. Share of A $= \dfrac{a}{a + b} \times \text{total}$.`],
      ['Join', R`$A : B$ and $B : C$: make B equal with the LCM. $1 : 2$ and $3 : 4$ give $3 : 6 : 8$. Fractions: multiply by the LCM of the bottoms.`],
      ['Proportion', R`$a : b = c : d$ means $ad = bc$. Fourth: $\dfrac{bc}{a}$. Third: $\dfrac{b^2}{a}$. Mean: $\surd(ab)$.`],
      ['Direct, inverse', 'Direct: the ratio stays the same (kg and cost). Inverse: the product stays the same (workers × days).'],
      ['Changes, ages', R`Numbers $ax$, $bx$: solve $\dfrac{ax + k}{bx + k} = \dfrac{p}{q}$. Ages: add $n$ to every person. The gap never changes.`],
      ['Partnership', R`Profit share $\propto$ capital × months. Use only the months the money stayed.`],
      ['Mixtures', R`Mixture price = total cost ÷ total quantity. Cheap : dear $= (d - m) : (m - c)$.`],
      ['Coins', 'Find the value of one set of coins. Total value ÷ value of one set = number of sets.'],
    ],
  });
})();
