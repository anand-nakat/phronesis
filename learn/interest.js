/* Learn chapter: Simple and compound interest */
(() => {
  const rs = (x) => '₹' + Math.round(x).toLocaleString('en-IN');
  const rs2 = (x) => '₹' + r2(x).toLocaleString('en-IN');

  // year-by-year bars: SI grows by equal steps, CI by growing steps; the gap is interest on interest
  LW.intBars = function (root, o) {
    const mode = o.mode || 'both', fixed = o.fixed;
    const sl = (cls, lab, min, max, step, v) => `<label><span>${lab}</span><b class="v${cls}"></b>
      <input class="ln-slider s${cls}" type="range" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${lab}"></label>`;
    const key = [['p', 'Principal (drawn short)'], ...(mode !== 'ci' ? [['si', 'Simple interest']] : []), ...(mode !== 'si' ? [['ci', 'Compound interest']] : []), ...(mode === 'both' ? [['gap', 'Gap']] : [])];
    root.innerHTML = `<div class="ln-int">
      ${fixed ? '' : `<div class="ln-int-ctl">${sl('p', 'Principal', 1000, 20000, 1000, o.p ?? 10000)}${sl('r', 'Rate a year', 1, 20, 1, o.r ?? 10)}${sl('n', 'Years', 1, 6, 1, o.n ?? 4)}</div>`}
      <div class="ln-int-key">${key.map(([c, t]) => `<span><i class="${c}"></i>${t}</span>`).join('')}</div>
      <div class="ln-int-chart"></div><div class="ln-int-x">Years from the start</div>
      <div class="ln-int-steps"></div><p class="ln-res"></p></div>`;
    const set = () => {
      const P = fixed ? o.p : +$('.sp', root).value, R = fixed ? o.r : +$('.sr', root).value, n = fixed ? o.n : +$('.sn', root).value;
      if (!fixed) { $('.vp', root).textContent = rs(P); $('.vr', root).textContent = R + '%'; $('.vn', root).textContent = n; }
      const si = (k) => P + (P * R * k) / 100, ci = (k) => P * Math.pow(1 + R / 100, k);
      // the principal is drawn short (same for every bar) so the interest steps are easy to see
      const max = (mode === 'si' ? si(n) : ci(n)) - P, HP = 34, h = (c, v) => (c === 'p' ? HP : r2((116 * v) / max));
      const bar = (cls, segs) => `<div class="b ${cls}">${segs.filter((s) => s[1] > 0).map(([c, v]) => `<i class="${c}" style="height:${h(c, v)}px"></i>`).join('')}</div>`;
      $('.ln-int-chart', root).innerHTML = Array.from({ length: n + 1 }, (_, k) => {
        const bars = k === 0 ? bar('start', [['p', P]])
          : (mode !== 'ci' ? bar('si', [['p', P], ['si', si(k) - P]]) : '')
            + (mode !== 'si' ? bar('ci', mode === 'both' ? [['p', P], ['ci', si(k) - P], ['gap', ci(k) - si(k)]] : [['p', P], ['ci', ci(k) - P]]) : '');
        return `<div class="g"><div class="bs">${bars}</div><span>${k === 0 ? 'Start' : k}</span></div>`;
      }).join('');
      const yrs = Array.from({ length: n }, (_, k) => k + 1);
      const row = (t, cls, vals) => `<div class="r"><span class="t">${t}</span><div class="c">${vals.map((v) => `<b class="${cls}">${v}</b>`).join('')}</div></div>`;
      $('.ln-int-steps', root).innerHTML = (mode !== 'ci' ? row('SI adds', 'si', yrs.map(() => '+' + rs((P * R) / 100))) : '')
        + (mode !== 'si' ? row('CI adds', 'ci', yrs.map((k) => '+' + rs(ci(k) - ci(k - 1)))) : '')
        + (mode === 'both' ? row('Gap so far', 'gap', yrs.map((k) => rs(ci(k) - si(k)))) : '');
      const SI = si(n) - P, CI = ci(n) - P, yw = n === 1 ? 'year' : 'years';
      $('.ln-res', root).innerHTML = mode === 'si'
        ? `Each year adds the same <b>${rs2((P * R) / 100)}</b> (${R}% of ${rs(P)}). After ${n} ${yw}: SI = <b>${rs2(SI)}</b>, amount = <b>${rs2(si(n))}</b>.`
        : mode === 'ci'
          ? `Each year adds ${R}% of the <b>last amount</b>, so the steps grow. After ${n} ${yw}: amount = <b>${rs2(ci(n))}</b>, CI = <b>${rs2(CI)}</b>.`
          : `After ${n} ${yw}: SI = ${rs2(SI)}, CI = ${rs2(CI)}. Gap = <b>${rs2(CI - SI)}</b>: the interest on interest. In year 1 the gap is 0.`;
    };
    root.querySelectorAll('input').forEach((i) => (i.oninput = set)); set();
  };

  // the same yearly rate, added once, twice or four times a year
  LW.intFreq = function (root, o) {
    const P = o.p ?? 10000, FQ = { y: [1, 'Yearly', 12], h: [2, 'Half-yearly', 6], q: [4, 'Quarterly', 3] };
    root.innerHTML = `<div class="ln-int">
      <div class="ln-seg">${Object.entries(FQ).map(([k, f]) => `<button type="button" data-k="${k}">${f[1]}</button>`).join('')}</div>
      <label class="ln-int-one"><span>Rate a year</span><b class="vr"></b><input class="ln-slider sr" type="range" min="4" max="20" step="2" value="${o.r ?? 10}" aria-label="Rate a year"></label>
      <div class="ln-int-per"></div><div class="ln-int-strip"></div><div class="ln-int-cmp"></div><p class="ln-res"></p></div>`;
    let cur = o.start || 'h';
    const set = () => {
      const R = +$('.sr', root).value, [k, name, mo] = FQ[cur], rp = R / k, ci1 = (kk) => P * Math.pow(1 + R / kk / 100, kk) - P;
      root.querySelectorAll('.ln-seg button').forEach((b) => b.classList.toggle('on', b.dataset.k === cur));
      $('.vr', root).textContent = R + '%';
      $('.ln-int-per', root).innerHTML = `Start <b>${rs(P)}</b> · Rate per period: ${k === 1 ? R : `${R} ÷ ${k}`} = <b>${r2(rp)}%</b> · Periods in 1 year: <b>${k}</b>`;
      $('.ln-int-strip', root).style.setProperty('--k', k);
      $('.ln-int-strip', root).innerHTML = Array.from({ length: k }, (_, i) => `<div><span>Month ${(i + 1) * mo}</span><em>+${r2(rp)}%</em><b>${rs(P * Math.pow(1 + rp / 100, i + 1))}</b></div>`).join('');
      $('.ln-int-cmp', root).innerHTML = Object.entries(FQ).map(([kk, f]) => `<div class="${kk === cur ? 'on' : ''}"><span>${f[1]}</span><b>${rs2(ci1(f[0]))}</b></div>`).join('');
      const extra = ci1(k) - ci1(1);
      $('.ln-res', root).innerHTML = `${name}: rate ÷ ${k}, periods × ${k}. CI for 1 year = <b>${rs2(ci1(k))}</b>.${k > 1 ? ` That is <b>${rs2(extra)}</b> more than yearly, because interest added early also earns.` : ' The interest is added once, at the end of the year.'}`;
    };
    root.querySelectorAll('.ln-seg button').forEach((b) => (b.onclick = () => { cur = b.dataset.k; set(); }));
    $('.sr', root).oninput = set; set();
  };

  // doubling: SI adds one principal per doubling time; CI multiplies by 2 each time
  LW.intDouble = function (root, o) {
    const K = o.k ?? 3;
    root.innerHTML = `<div class="ln-int">
      <label class="ln-int-one"><span>The sum doubles in</span><b class="vd"></b><input class="ln-slider sd" type="range" min="2" max="${o.max ?? 12}" step="1" value="${o.d ?? 5}" aria-label="Years to double"></label>
      <div class="ln-int-key"><span><i class="si"></i>Simple interest</span><span><i class="ci"></i>Compound interest</span></div>
      <div class="ln-int-chart dbl"></div><div class="ln-int-x">Years from the start</div><p class="ln-res"></p><div class="ln-formula"></div></div>`;
    const set = () => {
      const d = +$('.sd', root).value, H = 150, top = Math.pow(2, K), h = (m) => r2((H * m) / top);
      $('.vd', root).textContent = d + ' years';
      const b = (cls, m) => `<div class="b ${cls}"><i class="${cls}" style="height:${h(m)}px"></i><em>${m}×</em></div>`;
      $('.ln-int-chart', root).innerHTML = Array.from({ length: K + 1 }, (_, k) => `<div class="g"><div class="bs">${b('si', 1 + k)}${b('ci', Math.pow(2, k))}</div><span>${k * d}</span></div>`).join('');
      $('.ln-res', root).innerHTML = `Both double in <b>${d} years</b>. After ${K * d} years, SI gives <b>${K + 1}×</b> and CI gives <b>${Math.pow(2, K)}×</b>. SI adds one P every ${d} years. CI doubles every ${d} years.`;
      $('.ln-formula', root).innerHTML = `SI rate = 100 ÷ ${d} = <b>${r2(100 / d)}%</b> · CI rate = <b>${r2((Math.pow(2, 1 / d) - 1) * 100)}%</b> (rule of 72: about ${r2(72 / d)}%)`;
    };
    $('.sd', root).oninput = set; set();
  };

  learnAdd({
    id: 'interest', title: 'Simple and compound interest', minutes: 45, css: true,
    blurb: 'Simple interest as a straight line, compound interest as a multiplier, the gap between them.',
    ideas: [
      {
        id: 'si-line', title: 'Simple interest is a straight line', line: 'Simple interest adds <em>the same amount every year</em>.',
        say: 'The bank pays interest only on the money you first put in (the principal). So every year adds the same interest. SI = P × R × T ÷ 100.',
        preview: { type: 'intBars', mode: 'si', p: 10000, r: 10, n: 5 },
        screens: [
          { kind: 'explore', h: 'Every year adds the same ₹1,000.', say: '₹10,000 at 10% a year simple interest. Each bar is the amount at the end of a year. Move the sliders. The steps always stay equal.',
            w: { type: 'intBars', mode: 'si', p: 10000, r: 10, n: 5 } },
          { kind: 'check', h: 'What is the simple interest on ₹6,000 at 7% a year for 4 years?', opts: ['₹7,680', '₹420', '₹1,860', '₹1,680'], ans: 3, trap: 0,
            trapWhy: '₹7,680 is the <b>amount</b>: principal plus interest. The question asks for the interest only.',
            work: [
              [R`\text{SI} = \dfrac{P \times R \times T}{100}`, 'P = principal, R = rate % a year, T = time in years.'],
              [R`= \dfrac{6000 \times 7 \times 4}{100}`, 'Put in P = 6,000, R = 7 and T = 4.'],
              [R`= 60 \times 7 \times 4`, 'Divide 6,000 by 100 first. The numbers stay small.'],
              [R`= 420 \times 4 = \boxed{1680}`, '60 × 7 = 420. That is the interest for one year.'],
              R`The amount is ₹7,680 ($6000 + 1680$). Read the question: does it ask for the "interest" or the "amount"?`,
            ], w: { type: 'intBars', mode: 'si', p: 6000, r: 7, n: 4, fixed: true } },
          { kind: 'check', h: '₹4,800 earns ₹1,152 simple interest in 3 years. What is the rate of interest?', opts: ['24%', '6%', '8%', '12%'], ans: 2, trap: 0,
            trapWhy: '24% is the interest for all 3 years together (1,152 out of 4,800). The rate is for <b>one</b> year.',
            work: [
              [R`R = \dfrac{100 \times \text{SI}}{P \times T}`, 'Turn SI = PRT/100 around: multiply both sides by 100, then divide by P × T.'],
              [R`= \dfrac{100 \times 1152}{4800 \times 3}`, 'Put in SI = 1,152, P = 4,800 and T = 3.'],
              [R`= \dfrac{1152}{48 \times 3}`, 'Divide 100 and 4,800 by 100.'],
              [R`= \dfrac{1152}{144} = \boxed{8\%}`, '48 × 3 = 144. And 144 × 8 = 1,152.'],
              [R`\text{Check: } \dfrac{4800 \times 8 \times 3}{100} = 1152 \;\checkmark`, '48 × 8 = 384, and 384 × 3 = 1,152.'],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`$\text{SI} = \dfrac{P \times R \times T}{100}$. Amount $A = P + \text{SI}$.`,
            'Every year adds the same interest, so the amount grows in a straight line.',
            R`Turn it around: $P = \dfrac{100 \times \text{SI}}{R \times T}$, $R = \dfrac{100 \times \text{SI}}{P \times T}$, $T = \dfrac{100 \times \text{SI}}{P \times R}$.`] },
        ],
      },
      {
        id: 'ci-multiplier', title: 'Compound interest multiplies', line: 'Compound interest is a <em>multiplier</em> every year.',
        say: 'Each year the interest joins the principal. Next year, that interest also earns interest. So each year multiplies the amount by (1 + R/100).',
        preview: { type: 'intBars', mode: 'ci', p: 10000, r: 10, n: 5 },
        screens: [
          { kind: 'explore', h: 'Each step is bigger than the last.', say: 'The same ₹10,000 at 10%, but now compound. Each year adds 10% of the <b>last amount</b>, not of ₹10,000. Move the sliders and read the steps.',
            w: { type: 'intBars', mode: 'ci', p: 10000, r: 10, n: 5 } },
          { kind: 'check', h: 'What is the compound interest on ₹8,000 at 5% a year for 2 years?', opts: ['₹800', '₹8,820', '₹820', '₹840'], ans: 2, trap: 0,
            trapWhy: '₹800 is the simple interest (₹400 × 2). In year 2, the bank also pays 5% on the first ₹400 of interest.',
            work: [
              [R`\text{Year 1: } 5\% \text{ of } 8000 = 400`, '5% = 5/100. 8,000 ÷ 100 × 5 = 400.'],
              [R`8000 + 400 = 8400`, 'The amount after year 1. The interest joins the principal.'],
              [R`\text{Year 2: } 5\% \text{ of } 8400 = 420`, 'Year 2 works on 8,400, not on 8,000.'],
              [R`8400 + 420 = 8820`, 'The amount after year 2.'],
              [R`\text{CI} = 8820 - 8000 = \boxed{820}`, 'CI = amount − principal.'],
              R`Multiplier way: $8000 \times 1.05^2 = 8000 \times 1.1025 = 8820$.`,
            ], w: { type: 'chain', steps: [['₹8,000', 'start'], ['× 1.05', '+5%'], ['₹8,400', 'year 1'], ['× 1.05', '+5%'], ['₹8,820', 'year 2']] } },
          { kind: 'explore', h: 'The formula is the chain, written short.', say: 'Three years at 10% means "× 1.1" three times. So the amount is P × 1.1³. Learn 1.1² = 1.21 and 1.1³ = 1.331.',
            w: { type: 'chain', steps: [['₹1,000', 'start'], ['× 1.1', '+10%'], ['₹1,100', 'year 1'], ['× 1.1', '+10%'], ['₹1,210', 'year 2'], ['× 1.1', '+10%'], ['₹1,331', 'year 3']],
              note: 'A = P × (1 + R/100)<sup>n</sup>. Here A = 1,000 × 1.1<sup>3</sup> = 1,000 × 1.331 = <b>₹1,331</b>.' } },
          { kind: 'check', h: '₹2,000 is lent at 10% a year compound interest. What is the amount after 3 years?', opts: ['₹2,600', '₹2,620', '₹2,331', '₹2,662'], ans: 3, trap: 0,
            trapWhy: '₹2,600 adds ₹200 every year. That is simple interest. Compound interest adds 10% of a bigger amount each year.',
            work: [
              [R`A = P\left(1 + \dfrac{R}{100}\right)^n`, 'P = principal, R = rate % a year, n = number of years.'],
              [R`= 2000 \times (1.1)^3`, '1 + 10/100 = 1.1. Three years: three multipliers.'],
              [R`1.1 \times 1.1 = 1.21`, 'Work out the power one step at a time.'],
              [R`1.21 \times 1.1 = 1.331`, '1.21 × 1.1 = 1.21 + (1.21 × 0.1) = 1.21 + 0.121 = 1.331.'],
              [R`A = 2000 \times 1.331 = \boxed{2662}`, '2 × 1,331 = 2,662.'],
              R`Year by year: $2000 \to 2200 \to 2420 \to 2662$.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`$A = P\left(1 + \dfrac{R}{100}\right)^n$ and $\text{CI} = A - P$.`,
            'Each year earns interest on the last amount, so the steps grow.',
            R`Learn: $1.1^2 = 1.21$, $1.1^3 = 1.331$, $1.05^2 = 1.1025$, $1.2^2 = 1.44$.`] },
        ],
      },
      {
        id: 'gap', title: 'The gap between CI and SI', line: 'CI − SI is the <em>interest on the interest</em>.',
        say: 'In year 1, SI and CI are the same. From year 2, CI also earns on the old interest. For 2 years the gap is P × (R/100)².',
        preview: { type: 'intBars', mode: 'both', p: 10000, r: 10, n: 3 },
        screens: [
          { kind: 'explore', h: 'Year 1 is the same. Then CI pulls ahead.', say: 'Each pair of bars shows SI and CI for one year. The top part of the CI bar is the gap. Move the years slider and watch the gap grow.',
            w: { type: 'intBars', mode: 'both', p: 10000, r: 10, n: 3 } },
          { kind: 'check', h: 'Find the difference between the CI and the SI on ₹6,000 at 5% a year for 2 years.', opts: ['₹15', '₹30', '₹300', '₹7.50'], ans: 0, trap: 1,
            trapWhy: '₹30 counts the gap twice. In 2 years, only year 2 has interest on interest. Year 1 has no gap.',
            work: [
              [R`5\% \text{ of } 6000 = 300`, 'The interest for year 1. This is the same for SI and CI.'],
              [R`\text{Extra in year 2} = 5\% \text{ of } 300`, 'Under CI, the first ₹300 also earns interest. Under SI, it does not.'],
              [R`= \dfrac{5}{100} \times 300 = \boxed{15}`, ''],
              [R`\text{Formula: } 6000 \times \left(\dfrac{5}{100}\right)^2`, '₹300 = P × R/100, and the extra is R/100 of that. So the 2-year gap is P × (R/100)².'],
              [R`= 6000 \times \dfrac{25}{10000} = 15 \;\checkmark`, '(5/100)² = 25/10,000. And 6,000 × 25 ÷ 10,000 = 15.'],
            ], w: { type: 'intBars', mode: 'both', p: 6000, r: 5, n: 2, fixed: true } },
          { kind: 'explore', h: 'Over 3 years, the gap grows faster.', say: 'Set ₹10,000, 10% and 3 years. The gap is ₹100 after 2 years and ₹310 after 3 years, not ₹200 (twice the 2-year gap). In year 3, the old interest and the interest on it both earn.',
            w: { type: 'intBars', mode: 'both', p: 10000, r: 10, n: 3 } },
          { kind: 'check', h: 'Find CI − SI on ₹8,000 at 5% a year for 3 years.', opts: ['₹60', '₹61', '₹40', '₹20'], ans: 1, trap: 0,
            trapWhy: '₹60 is 3 × the 2-year gap of ₹20. But in year 3 the interest on interest also earns interest. That adds ₹1.',
            work: [
              [R`r = \dfrac{R}{100}`, 'Write the rate as a decimal.'],
              [R`(1 + r)^3 = 1 + 3r + 3r^2 + r^3`, 'The CI multiplier for 3 years, opened out.'],
              [R`\text{SI multiplier} = 1 + 3r`, 'SI adds r of P three times.'],
              [R`\text{Gap} = P(3r^2 + r^3)`, 'Take away 1 + 3r.'],
              [R`= P r^2 (3 + r)`, 'Take r² out as a common factor.'],
              [R`\text{Gap} = P\left(\dfrac{R}{100}\right)^2\left(3 + \dfrac{R}{100}\right)`, 'Put r = R/100 back. This is the 3-year gap formula.'],
              [R`P\left(\dfrac{R}{100}\right)^2 = 8000 \times \dfrac{25}{10000}`, '(5/100)² = 25/10,000.'],
              [R`= 20`, 'This is the 2-year gap.'],
              [R`3 + \dfrac{5}{100} = 3.05`, ''],
              [R`\text{Gap} = 20 \times 3.05 = \boxed{61}`, '20 × 3 = 60 and 20 × 0.05 = 1.'],
              [R`\text{Check: } 8000 \times 1.05^3 = 9261`, '1.05³ = 1.157625. So the CI is ₹1,261.'],
              [R`\text{SI} = 400 \times 3 = 1200`, 'Simple interest: 5% of 8,000 = ₹400 a year.'],
              [R`1261 - 1200 = 61 \;\checkmark`, ''],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`2 years: $\text{CI} - \text{SI} = P\left(\dfrac{R}{100}\right)^2$.`,
            R`3 years: $\text{CI} - \text{SI} = P\left(\dfrac{R}{100}\right)^2\left(3 + \dfrac{R}{100}\right)$.`,
            'Year 1 has no gap. The gap is the interest on the interest.'] },
        ],
      },
      {
        id: 'more-often', title: 'Compounding more often', line: 'Half-yearly means <em>half the rate, twice the periods</em>.',
        say: 'At 10% a year compounded half-yearly, the bank adds 5% every 6 months. One year has 2 such periods. So you multiply by 1.05 twice.',
        preview: { type: 'intFreq', p: 10000, r: 10, start: 'h' },
        screens: [
          { kind: 'explore', h: 'The same 10% a year, three ways.', say: 'Tap Yearly, Half-yearly and Quarterly. The rate for each period gets smaller, but there are more periods. More often gives a little more interest.',
            w: { type: 'intFreq', p: 10000, r: 10, start: 'y' } },
          { kind: 'check', h: 'Find the compound interest on ₹20,000 for 1 year at 8% a year, compounded half-yearly.', opts: ['₹1,632', '₹1,600', '₹3,264', '₹1,664'], ans: 0, trap: 1,
            trapWhy: '₹1,600 is 8% of ₹20,000, added once. That is yearly compounding. Half-yearly adds interest after 6 months, and that interest also earns.',
            work: [
              [R`\text{Rate} = 8 \div 2 = 4\%`, 'The rate per half-year is half the yearly rate.'],
              [R`\text{Periods} = 1 \times 2 = 2`, 'One year has two half-years.'],
              [R`A = 20000 \times 1.04^2`, '1 + 4/100 = 1.04, used two times.'],
              [R`1.04 \times 1.04 = 1.0816`, ''],
              [R`A = 20000 \times 1.0816 = 21632`, ''],
              [R`\text{CI} = 21632 - 20000 = \boxed{1632}`, 'CI = amount − principal.'],
            ], w: { type: 'intFreq', p: 20000, r: 8, start: 'h' } },
          { kind: 'check', h: 'A bank pays 12% a year, compounded quarterly. For 1 year, you multiply the principal by:', opts: ['1.12', '(1.12)⁴', '(1.03)⁴', '(1.04)³'], ans: 2, trap: 1,
            trapWhy: '(1.12)⁴ uses four periods but keeps the full yearly rate. That would be 12% every 3 months. Cut the rate to 12 ÷ 4 = 3%.',
            work: [
              [R`\text{Rate} = 12 \div 4 = 3\%`, 'The rate per quarter. A quarter is 3 months. A year has 4 quarters.'],
              [R`\text{Periods} = 1 \times 4 = 4`, ''],
              [R`\text{Multiplier} = \boxed{(1.03)^4}`, '1 + 3/100 = 1.03, used four times.'],
              R`$(1.03)^4 \approx 1.1255$. So the year gives about 12.55%, a little more than 12%.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Half-yearly: rate $\dfrac{R}{2}$, periods $2n$. Quarterly: rate $\dfrac{R}{4}$, periods $4n$.`,
            'More periods in a year give a little more interest than yearly compounding.',
            R`Example: 10% a year, half-yearly: $1.05^2 = 1.1025$. That is 10.25% in one year.`] },
        ],
      },
      {
        id: 'back-in-time', title: 'Going back, and doubling', line: 'To go back in time, <em>divide</em> by the multiplier.',
        say: 'The present value is the sum you need today to get an amount later. Divide by (1 + R/100) once for each year. A sum at SI doubles when the interest equals the principal.',
        preview: { type: 'intDouble', d: 5 },
        screens: [
          { kind: 'explore', h: '₹12,100 is due in 2 years. What is it worth today?', say: 'Money grows at 10% a year compound interest. Read the chain from right to left: divide by 1.1 for each year you go back.',
            w: { type: 'chain', steps: [['₹10,000', 'today'], ['× 1.1', '+10%'], ['₹11,000', '1 year'], ['× 1.1', '+10%'], ['₹12,100', '2 years']],
              note: 'Going forward: × 1.1 each year. Going back: ÷ 1.1 each year. So ₹12,100 due in 2 years is worth <b>₹10,000 today</b> at 10%.' } },
          { kind: 'check', h: 'How much must you invest today at 10% a year compound interest to get ₹26,620 after 3 years?', opts: ['₹18,634', '₹20,000', '₹20,477', '₹19,406'], ans: 1, trap: 2,
            trapWhy: '₹20,477 is ₹26,620 ÷ 1.3. That undoes 3 years of <b>simple</b> interest. Compound interest needs ÷ 1.331.',
            work: [
              [R`P \times 1.1^3 = 26620`, 'Going forward: × 1.1 for each of the 3 years.'],
              [R`P = \dfrac{26620}{1.1^3} = \dfrac{26620}{1.331}`, 'To go back, divide. 1.1³ = 1.331.'],
              [R`= \dfrac{26620000}{1331}`, 'Multiply the top and the bottom by 1,000. Now there is no decimal.'],
              [R`= \boxed{20000}`, '1,331 × 20,000 = 2,66,20,000.'],
              [R`\text{Check: } 20000 \times 1.331 = 26620 \;\checkmark`, 'Go forward again.'],
            ], w: { type: 'chain', steps: [['₹20,000', 'today'], ['× 1.331', '3 years'], ['₹26,620', 'due']] } },
          { kind: 'explore', h: 'Doubling: SI adds, CI multiplies.', say: 'Both sums double in the same time. Move the slider. After three doubling times, SI gives 4 times the sum, but CI gives 8 times.',
            w: { type: 'intDouble', d: 5 } },
          { kind: 'check', h: 'A sum doubles in 6 years at simple interest. In how many years will it become 3 times?', opts: ['9 years', '18 years', '24 years', '12 years'], ans: 3, trap: 1,
            trapWhy: '18 years is 3 × 6. But at 2 times the sum has already gained one P. To reach 3 times it needs only one more P of interest.',
            work: [
              [R`\text{2 times} \Rightarrow \text{SI} = 2P - P = P`, 'The sum doubles when the interest equals the principal.'],
              [R`P \text{ of interest takes 6 years}`, 'SI adds the same amount every year.'],
              [R`\text{3 times} \Rightarrow \text{SI} = 3P - P = 2P`, 'Count the interest, not the amount.'],
              [R`2P \text{ takes } 2 \times 6 = \boxed{12 \text{ years}}`, 'Twice the interest takes twice the time.'],
              R`Rate check: $R = \dfrac{100}{6} = 16\tfrac{2}{3}\%$. Then $T = \dfrac{100 \times \text{SI}}{P \times R} = \dfrac{100 \times 2P}{P \times 16\frac{2}{3}} = \dfrac{200}{16\frac{2}{3}} = 12$ years.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Present value: $P = A \div \left(1 + \dfrac{R}{100}\right)^n$.`,
            R`SI: a sum becomes k times when $\text{SI} = (k - 1)P$. It doubles when $R \times T = 100$.`,
            R`CI: if it doubles in d years, it becomes 4 times in 2d and 8 times in 3d years.`,
            R`Tip (CI only): doubling time $\approx \dfrac{72}{R}$ years. This is the rule of 72.`] },
        ],
      },
    ],
    patterns: [
      {
        id: 'find-principal', title: 'Find the principal from SI',
        q: 'A sum lent at 6% a year simple interest earns ₹2,430 in 4 years and 6 months. What is the sum?',
        opts: ['₹10,125', '₹8,100', '₹9,000', '₹14,580'], ans: 2, trap: 0,
        trapWhy: '₹10,125 uses 4 years and drops the 6 months. The time is 4½ years.',
        steps: [
          { h: 'Write what you know', work: [
            [R`\text{SI} = 2430,\; R = 6`, 'The interest and the rate a year.'],
            [R`T = 4 + \dfrac{6}{12} = 4.5 \text{ years}`, 'Change months to years: divide by 12.'],
            [R`\text{SI} = \dfrac{P \times R \times T}{100}`, 'P is the only unknown.'],
          ] },
          { h: 'Turn the formula around', work: [
            [R`P = \dfrac{100 \times \text{SI}}{R \times T}`, 'Multiply both sides by 100. Then divide by R × T.'],
            [R`= \dfrac{100 \times 2430}{6 \times 4.5}`, ''],
            [R`= \dfrac{243000}{27}`, '6 × 4.5 = 27.'],
            [R`= \boxed{9000}`, '27 × 9,000 = 2,43,000. So the sum is ₹9,000.'],
            [R`\dfrac{9000 \times 6 \times 4.5}{100} = 2430 \;\checkmark`, 'Check: 90 × 6 = 540, and 540 × 4.5 = 2,430.'],
          ] },
        ],
        idea: 'Turn SI = PRT/100 around to find any one of the four values.', shortcut: R`P = \dfrac{100 \times \text{SI}}{R \times T}`,
        trapNote: 'Change months to years first: 4 years 6 months = 4.5 years. Do not drop the months.',
      },
      {
        id: 'ci-two-years', title: 'Compound interest for 2 years',
        q: 'Find the compound interest on ₹12,500 at 8% a year for 2 years.',
        opts: ['₹2,000', '₹2,080', '₹14,580', '₹2,160'], ans: 1, trap: 0,
        trapWhy: '₹2,000 is the simple interest (₹1,000 a year). In year 2, the first ₹1,000 of interest also earns 8%.',
        steps: [
          { h: 'Go year by year', work: [
            [R`8\% \text{ of } 12500 = 1000`, 'The interest in year 1. 12,500 ÷ 100 × 8 = 1,000.'],
            [R`12500 + 1000 = 13500`, 'The amount after year 1. The interest joins the principal.'],
            [R`8\% \text{ of } 13500 = 1080`, 'The interest in year 2. It works on 13,500. 135 × 8 = 1,080.'],
            [R`13500 + 1080 = 14580`, 'The amount after year 2.'],
          ], w: { type: 'chain', steps: [['₹12,500', 'start'], ['× 1.08', '+8%'], ['₹13,500', 'year 1'], ['× 1.08', '+8%'], ['₹14,580', 'year 2']] } },
          { h: 'Take away the principal', work: [
            [R`\text{CI} = 14580 - 12500 = \boxed{2080}`, 'CI = amount − principal.'],
            R`Two years in a row: $8 + 8 + 0.64 = 16.64\%$ ($a + b + ab/100$, Percentage idea 4). And 16.64% of 12,500 = 2,080.`,
          ] },
        ],
        idea: '2-year CI = 2-year SI + interest on the first year\'s interest.', shortcut: R`\text{CI}_2 = \text{SI}_2 + P\left(\dfrac{R}{100}\right)^2`,
        trapNote: R`$14{,}580$ is the amount. The question asks for the interest.`,
      },
      {
        id: 'gap-to-principal', title: 'CI − SI is given: find the sum',
        q: 'For 2 years at 8% a year, the compound interest on a sum is ₹96 more than the simple interest. What is the sum?',
        opts: ['₹7,500', '₹1,200', '₹12,000', '₹15,000'], ans: 3, trap: 1,
        trapWhy: '₹1,200 divides ₹96 by 8% only once. The 2-year gap is P × (8/100) × (8/100): the rate comes in twice.',
        steps: [
          { h: 'Write the gap formula', work: [
            [R`\text{CI} - \text{SI} = P\left(\dfrac{R}{100}\right)^2`, 'For 2 years. The gap is the interest on the first year\'s interest.'],
            [R`\left(\dfrac{8}{100}\right)^2 = \dfrac{64}{10000}`, '8 × 8 = 64 and 100 × 100 = 10,000.'],
            [R`P \times \dfrac{64}{10000} = 96`, ''],
          ] },
          { h: 'Solve for P', work: [
            [R`P = \dfrac{96 \times 10000}{64}`, 'Multiply both sides by 10,000. Divide both sides by 64.'],
            [R`= 1.5 \times 10000 = \boxed{15000}`, '96 ÷ 64 = 1.5.'],
            [R`\text{SI} = 1200 \times 2 = 2400`, 'Check. 8% of 15,000 = 1,200 a year.'],
            [R`15000 \times 1.1664 = 17496`, 'The CI amount. 1.08² = 1.1664.'],
            [R`\text{CI} = 17496 - 15000 = 2496`, ''],
            [R`2496 - 2400 = 96 \;\checkmark`, ''],
          ], w: { type: 'intBars', mode: 'both', p: 15000, r: 8, n: 2, fixed: true } },
        ],
        idea: 'The 2-year gap uses the rate twice: P × (R/100) × (R/100).', shortcut: R`P = \dfrac{\text{gap}}{\left(\frac{R}{100}\right)^2}`,
        trapNote: R`For 3 years, divide by $\left(\dfrac{R}{100}\right)^2\left(3 + \dfrac{R}{100}\right)$ instead.`,
      },
      {
        id: 'k-times-si', title: 'k times at simple interest',
        q: 'A sum becomes 4 times itself in 15 years at simple interest. In how many years will it become 6 times itself?',
        opts: ['25 years', '22½ years', '30 years', '20 years'], ans: 0, trap: 1,
        trapWhy: '22½ years scales the <b>amount</b>: 15 × 6/4. But SI grows the <b>interest</b> in a straight line, not the amount.',
        steps: [
          { h: 'Count the interest, not the amount', work: [
            [R`\text{4 times} \Rightarrow \text{SI} = 4P - P = 3P`, 'Interest = amount − principal.'],
            [R`3P \text{ in 15 years}`, ''],
            [R`P \text{ in } 15 \div 3 = 5 \text{ years}`, 'SI adds the same interest every year.'],
          ], w: { type: 'chain', steps: [['1×', 'start'], ['+ 3P', '15 years'], ['4×', 'now'], ['+ 2P', '10 years'], ['6×', 'later']] } },
          { h: 'Scale up to 6 times', work: [
            [R`\text{6 times} \Rightarrow \text{SI} = 6P - P = 5P`, ''],
            [R`5P \text{ takes } 5 \times 5 = \boxed{25 \text{ years}}`, 'Each P of interest takes 5 years.'],
            R`The rate: P in 5 years means $R = \dfrac{100}{5} = 20\%$.`,
          ] },
        ],
        idea: 'At SI, the interest grows in a straight line. Count the interest (k − 1)P.', shortcut: R`\dfrac{T_2}{T_1} = \dfrac{k_2 - 1}{k_1 - 1}`,
        trapNote: 'Do not compare the amounts (4 and 6). Compare the interests (3P and 5P).',
      },
      {
        id: 'ci-powers', title: 'k times at compound interest',
        q: 'A sum at compound interest becomes 3 times itself in 4 years. In how many years will it become 27 times itself?',
        opts: ['36 years', '52 years', '12 years', '9 years'], ans: 2, trap: 0,
        trapWhy: '36 years is 4 × 27/3. That treats the growth as a straight line. At CI, each 4 years <b>multiplies</b> the sum by 3.',
        steps: [
          { h: 'Write each 4 years as a multiplier', work: [
            [R`\left(1 + \dfrac{R}{100}\right)^4 = 3`, 'Every 4 years, the sum is multiplied by 3.'],
            [R`27 = 3 \times 3 \times 3 = 3^3`, '27 times means three lots of "× 3".'],
          ], w: { type: 'chain', steps: [['1×', 'start'], ['× 3', '4 years'], ['3×', ''], ['× 3', '4 years'], ['9×', ''], ['× 3', '4 years'], ['27×', 'end']] } },
          { h: 'Add up the time', work: [
            [R`\text{Time} = 3 \times 4 = \boxed{12 \text{ years}}`, 'Three multipliers of 3, each takes 4 years.'],
            [R`\left(1 + \dfrac{R}{100}\right)^{12} = 3^3 = 27 \;\checkmark`, ''],
            'You do not need the rate. You only count how many "× 3" steps make 27.',
          ] },
        ],
        idea: 'At CI, equal times give equal multipliers. Write the target as a power.', shortcut: R`k \text{ times in } T \text{ years} \Rightarrow k^m \text{ times in } m \times T`,
        trapNote: 'Do not use straight-line (SI) thinking for CI. 9 times takes 8 years, 27 times takes 12 years.',
      },
    ],
    practice: [
      { q: 'What amount will ₹7,500 grow to in 3 years at 9% a year simple interest?', opts: ['₹2,025', '₹9,675', '₹8,175', '₹9,525'], ans: 3, trap: 0,
        trapWhy: '₹2,025 is the interest. The question asks for the amount.', work: [
        [R`\text{SI} = \dfrac{7500 \times 9 \times 3}{100}`, 'SI = P × R × T ÷ 100.'],
        [R`= 75 \times 27 = 2025`, 'Divide 7,500 by 100. And 9 × 3 = 27.'],
        [R`A = 7500 + 2025 = \boxed{9525}`, 'Amount = principal + interest.'],
        'The trap: ₹2,025 is only the interest.',
      ] },
      { q: 'In how many years will ₹3,200 grow to ₹4,160 at 7½% a year simple interest?', opts: ['17⅓ years', '4 years', '5 years', '3 years'], ans: 1, trap: 0,
        trapWhy: '17⅓ years uses the amount ₹4,160 as the interest.', work: [
        [R`\text{SI} = 4160 - 3200 = 960`, 'Interest = amount − principal.'],
        [R`T = \dfrac{100 \times \text{SI}}{P \times R}`, 'Turn SI = PRT/100 around.'],
        [R`= \dfrac{100 \times 960}{3200 \times 7.5}`, ''],
        [R`= \dfrac{96000}{24000} = \boxed{4}`, '3,200 × 7.5 = 24,000. So 4 years.'],
        [R`\text{Check: } 240 \times 4 = 960 \;\checkmark`, '7.5% of 3,200 = 240 a year.'],
      ] },
      { q: 'What is the amount on ₹5,000 after 2 years at 20% a year compound interest?', opts: ['₹7,000', '₹2,200', '₹7,200', '₹7,320'], ans: 2, trap: 0,
        trapWhy: '₹7,000 adds ₹1,000 each year. That is simple interest.', work: [
        [R`A = 5000 \times 1.2^2`, '1 + 20/100 = 1.2, used two times.'],
        [R`1.2 \times 1.2 = 1.44`, ''],
        [R`A = 5000 \times 1.44 = \boxed{7200}`, ''],
        R`Year by year: $5000 \to 6000 \to 7200$. The trap ₹7,000 is simple interest.`,
      ], w: { type: 'intBars', mode: 'both', p: 5000, r: 20, n: 2, fixed: true } },
      { q: 'Find the difference between the compound interest and the simple interest on ₹25,000 for 2 years at 6% a year.', opts: ['₹180', '₹90', '₹36', '₹900'], ans: 1, trap: 0,
        trapWhy: '₹180 counts the gap in both years. Year 1 has no gap.', work: [
        [R`\text{Gap} = P\left(\dfrac{R}{100}\right)^2`, 'The 2-year gap.'],
        [R`= 25000 \times \dfrac{36}{10000}`, '(6/100)² = 36/10,000.'],
        [R`= 2.5 \times 36 = \boxed{90}`, '25,000 ÷ 10,000 = 2.5.'],
        [R`\text{Check: } 6\% \text{ of } 1500 = 90 \;\checkmark`, 'Year 1 interest is 6% of 25,000 = 1,500. In year 2, CI also earns 6% on it.'],
      ] },
      { q: 'Find the amount on ₹16,000 for 1½ years at 10% a year, compounded half-yearly.', opts: ['₹18,400', '₹18,480', '₹17,640', '₹18,522'], ans: 3, trap: 0,
        trapWhy: '₹18,400 is simple interest for 1½ years.', work: [
        [R`\text{Rate} = 10 \div 2 = 5\%`, 'The rate per half-year is half the yearly rate.'],
        [R`\text{Periods} = 1.5 \times 2 = 3`, 'There are 3 half-years in 1½ years.'],
        [R`A = 16000 \times 1.05^3`, ''],
        [R`1.05^2 = 1.1025`, '1.05 × 1.05.'],
        [R`1.1025 \times 1.05 = 1.157625`, 'This is 1.05³.'],
        [R`A = 16000 \times 1.157625 = \boxed{18522}`, '16 × 1,157.625 = 18,522.'],
        'The trap: ₹18,400 adds 15% of ₹16,000 once. That is simple interest.',
      ], w: { type: 'chain', steps: [['₹16,000', 'start'], ['× 1.05', '6 months'], ['₹16,800', ''], ['× 1.05', '12 months'], ['₹17,640', ''], ['× 1.05', '18 months'], ['₹18,522', 'end']] } },
      { q: 'A sum at compound interest amounts to ₹4,320 after 2 years and to ₹5,184 after 3 years. What is the sum?', opts: ['₹3,000', '₹2,592', '₹3,456', '₹2,500'], ans: 0, trap: 1,
        trapWhy: '₹2,592 takes away ₹864 for each of 2 years. That treats the interest as simple interest.', work: [
        [R`5184 - 4320 = 864`, 'This is the interest in year 3.'],
        [R`R = \dfrac{864}{4320} \times 100\%`, 'Year 3 interest is on the year-2 amount. So the base is 4,320.'],
        [R`= \dfrac{1}{5} \times 100\% = 20\%`, 'Divide the top and the bottom by 864. (864 × 5 = 4,320.)'],
        [R`P \times 1.2^2 = 4320`, '2 years at 20%.'],
        [R`P = \dfrac{4320}{1.44} = \dfrac{432000}{144}`, 'Multiply the top and the bottom by 100.'],
        [R`= \boxed{3000}`, '144 × 3,000 = 4,32,000.'],
        [R`\text{Check: } 3000 \to 3600 \to 4320 \;\checkmark`, ''],
      ] },
      { q: 'A sum of ₹2,240 is due after 2 years. At 6% a year simple interest, what is its present worth?', opts: ['₹1,971.20', '₹2,105.60', '₹2,000', '₹1,991'], ans: 2, trap: 0,
        trapWhy: '₹1,971.20 takes away 12% of ₹2,240. But the 12% is of the present worth, not of ₹2,240.', work: [
        [R`\text{SI for 2 years} = 6 \times 2 = 12\%`, 'SI adds 6% of the present worth each year.'],
        [R`\text{PW} \times 1.12 = 2240`, 'Present worth + 12% of it = the sum due.'],
        [R`\text{PW} = \dfrac{2240}{1.12} = \dfrac{224000}{112}`, 'To go back, divide. Multiply the top and the bottom by 100.'],
        [R`= \boxed{2000}`, '112 × 2,000 = 2,24,000.'],
        [R`\text{Check: } 2000 + 240 = 2240 \;\checkmark`, '12% of 2,000 = 240.'],
      ] },
      { q: 'At what rate of simple interest will a sum become 2½ times itself in 12 years?', opts: ['20⅚%', '12.5%', '10%', '15%'], ans: 1, trap: 0,
        trapWhy: '20⅚% uses 2½P as the interest. The interest is 2½P − P = 1½P.', work: [
        [R`\text{SI} = 2.5P - P = 1.5P`, 'Interest = amount − principal.'],
        [R`R = \dfrac{100 \times \text{SI}}{P \times T}`, 'Turn SI = PRT/100 around.'],
        [R`= \dfrac{100 \times 1.5P}{P \times 12}`, 'Put in SI = 1.5P and T = 12.'],
        [R`= \dfrac{150}{12}`, 'P cancels from the top and the bottom. 100 × 1.5 = 150.'],
        [R`= \boxed{12.5\%}`, '150 ÷ 12 = 12.5.'],
      ] },
      { ref: 'p1-2013-09-I-q001', work: [
        'Exponential growth is compound growth: each year multiplies the population by 1.035.',
        [R`16 = 2 \times 2 \times 2 \times 2 = 2^4`, 'A factor of 16 is 4 doublings.'],
        [R`\text{Doubling time} \approx \dfrac{72}{\text{rate}}`, 'The rule of 72 from idea 5.'],
        [R`= \dfrac{72}{3.5} \approx 20.6 \text{ years}`, '3.5 × 20 = 70, so 72 ÷ 3.5 is a little more than 20.'],
        [R`4 \times 20.6 \approx 82`, 'Four doublings, about 20.6 years each.'],
        [R`\approx \boxed{80 \text{ years}}`, 'The nearest option is ~ 80 years.'],
        R`The rule of 70 is a variant of the rule of 72: $70 \div 3.5 = 20$, and $4 \times 20 = 80$. Check: $1.035^{20} \approx 1.99$, close to 2.`,
      ], w: { type: 'intDouble', d: 20, max: 30, k: 4 } },
      { q: 'Reena puts ₹10,000 at 10% a year compound interest for 2 years. Karan puts ₹10,000 at 10.5% a year simple interest for 2 years. Who earns more interest?', opts: ['Reena, by ₹100', 'Karan, by ₹100', 'Karan, by ₹50', 'Both earn the same'], ans: 3, trap: 0,
        trapWhy: 'CI beats SI only at the <b>same</b> rate. Here Karan gets a higher rate.', work: [
        [R`\text{Reena: } 10000 \times 1.21 = 12100`, '1.1² = 1.21.'],
        [R`12100 - 10000 = 2100`, 'Reena\'s CI.'],
        [R`\text{Karan: } \dfrac{10000 \times 10.5 \times 2}{100}`, 'SI = P × R × T ÷ 100.'],
        [R`= 100 \times 21 = 2100`, '10,000 ÷ 100 = 100, and 10.5 × 2 = 21.'],
        [R`2100 = 2100 \Rightarrow \boxed{\text{the same}}`, ''],
        R`At 10% for 2 years, CI is 21% of P. So SI at 10.5% a year (21% in 2 years) matches it.`,
      ] },
      { q: 'The difference between the compound interest and the simple interest on a sum for 3 years at 10% a year is ₹93. What is the sum?', opts: ['₹3,000', '₹9,300', '₹3,100', '₹4,650'], ans: 0, trap: 1,
        trapWhy: '₹9,300 uses the 2-year gap formula. For 3 years, multiply by (3 + R/100) too.', work: [
        [R`\text{Gap} = P\left(\dfrac{R}{100}\right)^2\left(3 + \dfrac{R}{100}\right)`, 'The 3-year gap.'],
        [R`\left(\dfrac{10}{100}\right)^2 = 0.01`, ''],
        [R`3 + \dfrac{10}{100} = 3.1`, ''],
        [R`P \times 0.01 \times 3.1 = 93`, ''],
        [R`P \times 0.031 = 93`, '0.01 × 3.1 = 0.031.'],
        [R`P = \dfrac{93}{0.031} = \dfrac{93000}{31} = \boxed{3000}`, 'Multiply the top and the bottom by 1,000. 31 × 3,000 = 93,000.'],
        [R`\text{Check: } 3000 \times 1.331 = 3993`, 'CI = 993. SI = 300 × 3 = 900.'],
        [R`993 - 900 = 93 \;\checkmark`, ''],
      ] },
      { q: 'Find the amount on ₹12,000 for 6 months at 16% a year, compounded quarterly.', opts: ['₹12,960', '₹13,920', '₹12,979.20', '₹12,480'], ans: 2, trap: 0,
        trapWhy: '₹12,960 adds 8% once. That is simple interest for 6 months.', work: [
        [R`\text{Rate} = 16 \div 4 = 4\%`, 'The rate per quarter. A quarter is 3 months.'],
        [R`\text{Periods} = 6 \div 3 = 2`, '6 months has two quarters.'],
        [R`A = 12000 \times 1.04^2`, ''],
        [R`1.04 \times 1.04 = 1.0816`, ''],
        [R`A = 12000 \times 1.0816 = \boxed{12979.20}`, '12 × 1,081.6 = 12,979.2.'],
        'The trap: ₹12,960 is 8% added once, with no interest on interest.',
      ] },
    ],
    sheet: [
      ['Simple interest', R`$\text{SI} = \dfrac{P \times R \times T}{100}$, $A = P + \text{SI}$. The same interest every year.`],
      ['Turn it around', R`$P = \dfrac{100\,\text{SI}}{RT}$, $R = \dfrac{100\,\text{SI}}{PT}$, $T = \dfrac{100\,\text{SI}}{PR}$. Months ÷ 12 = years.`],
      ['Compound interest', R`$A = P\left(1 + \dfrac{R}{100}\right)^n$, $\text{CI} = A - P$. Learn $1.1^2 = 1.21$, $1.1^3 = 1.331$, $1.05^2 = 1.1025$, $1.08^2 = 1.1664$, $1.2^2 = 1.44$.`],
      ['CI − SI', R`2 years: $P\left(\dfrac{R}{100}\right)^2$. 3 years: $P\left(\dfrac{R}{100}\right)^2\left(3 + \dfrac{R}{100}\right)$.`],
      ['More often', R`Half-yearly: rate $\dfrac{R}{2}$, periods $2n$. Quarterly: rate $\dfrac{R}{4}$, periods $4n$.`],
      ['Two amounts', R`Amounts $A_2$, $A_3$ after years 2 and 3: $R = \dfrac{A_3 - A_2}{A_2} \times 100$. Then $P = A_2 \div \left(1 + \dfrac{R}{100}\right)^2$.`],
      ['Going back', R`Present value: $A \div \left(1 + \dfrac{R}{100}\right)^n$ at CI, or $A \div \left(1 + \dfrac{RT}{100}\right)$ at SI.`],
      ['Doubling', R`SI: k times when $\text{SI} = (k - 1)P$; doubles when $RT = 100$. CI: 2× in d years, 4× in 2d, 8× in 3d. Rule of 72: $d \approx 72 \div R$.`],
    ],
  });
})();
