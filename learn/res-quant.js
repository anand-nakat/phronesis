/* Learn chapter: Variables, sampling, hypothesis and statistics (Unit 2) */
(() => {
  const AR = [
    'Both A and R are true, and R is the correct explanation of A',
    'Both A and R are true, but R is NOT the correct explanation of A',
    'A is true, but R is false',
    'A is false, but R is true',
  ];

  // normal curve: mode 'area' shades a z-interval and adds the half-curve areas; mode 'shape' shows skew and kurtosis
  LW.rqcurve = function (root, o) {
    const X0 = 14, X1 = 306, Y0 = 150, HT = 112, ZM = 3.6;
    const top = o.mode === 'shape' ? 0.5 : 0.42;
    const xs = (z) => X0 + ((z + ZM) / (2 * ZM)) * (X1 - X0), ys = (f) => Y0 - (f / top) * HT;
    const phi = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
    const path = (f, a = -ZM, b = ZM) => { const p = []; for (let z = a; z <= b + 1e-9; z += 0.04) p.push(`${xs(z).toFixed(1)},${ys(f(z)).toFixed(1)}`); return p; };
    const HALF = { 0: 0, 1: 0.3413, 2: 0.4772, 3: 0.4987, 1.96: 0.475, 2.58: 0.4951 };
    const half = (z) => (Math.abs(z) === Infinity ? 0.5 : HALF[Math.abs(z)]);
    const fz = (z) => (z === Infinity ? '+∞' : z === -Infinity ? '−∞' : (z > 0 ? '+' : z < 0 ? '−' : '') + Math.abs(z));
    const f4 = (x) => x.toFixed(4);
    const axis = (ticks) => `<line class="ax" x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}"/>${ticks}`;
    const svg = (inner) => `<svg class="rq-curve" viewBox="0 0 320 172" role="img" aria-label="Normal curve">${inner}</svg>`;
    if (o.mode === 'shape') {
      const sk = (t) => (t > 0 ? t * Math.exp(-t) * (0.4 / Math.exp(-1)) : 0);
      const S = {
        left: { b: 'Tail left', f: (z) => sk(3 - z), lines: [[1, 'mn', 'Mean', 'end'], [1.32, 'md', 'Median', 'middle'], [2, 'mo', 'Mode', 'start']],
          say: '<b>Negative skew</b>: the long tail is on the left. Mean < median < mode. Most scores are high, so the test was <b>very easy</b>.' },
        normal: { b: 'Normal', f: phi, lines: [[0, 'md', 'Mean = median = mode', 'middle']],
          say: '<b>Zero skew</b> and <b>mesokurtic</b>. Mean = median = mode = Q₂ = P₅₀.' },
        right: { b: 'Tail right', f: (z) => sk(z + 3), lines: [[-2, 'mo', 'Mode', 'end'], [-1.32, 'md', 'Median', 'middle'], [-1, 'mn', 'Mean', 'start']],
          say: '<b>Positive skew</b>: the long tail is on the right. Mean > median > mode. Most scores are low, so the test was <b>difficult</b>.' },
        flat: { b: 'Flat peak', f: (z) => 0.325 * Math.exp(-Math.pow(z / 1.7, 4)), ref: true, lines: [],
          say: '<b>Platykurtic</b>: the peak is flatter than the normal curve (dashed). Kurtosis measures the peak; skewness measures asymmetry.' },
        sharp: { b: 'Sharp peak', f: (z) => Math.exp(-Math.abs(z) / 0.8) / 1.6, ref: true, lines: [],
          say: '<b>Leptokurtic</b>: the peak is taller and sharper than the normal curve (dashed).' },
      };
      const keys = Object.keys(S);
      root.innerHTML = `<div class="rq-wrap"><div class="ln-seg">${keys.map((k) => `<button type="button" data-k="${k}">${S[k].b}</button>`).join('')}</div><div class="pic"></div><p class="ln-res"></p></div>`;
      const set = (k) => {
        const s = S[k];
        root.querySelectorAll('[data-k]').forEach((b) => b.classList.toggle('on', b.dataset.k === k));
        $('.pic', root).innerHTML = svg(axis(`<text x="${X0}" y="166">low scores</text><text x="${X1}" y="166" text-anchor="end">high scores</text>`)
          + (s.ref ? `<polyline class="ref" points="${path(phi).join(' ')}"/>` : '')
          + `<polyline class="cv" points="${path(s.f).join(' ')}"/>`
          + s.lines.map(([z, c, t, a]) => { const y = a === 'middle' ? 14 : 34, dx = a === 'end' ? -4 : a === 'start' ? 4 : 0;
            return `<line class="${c}" x1="${xs(z)}" y1="${Y0}" x2="${xs(z)}" y2="${a === 'middle' ? 18 : 24}"/><text class="lb ${c}" x="${xs(z) + dx}" y="${y}" text-anchor="${a}">${t}</text>`; }).join(''));
        $('.ln-res', root).innerHTML = s.say;
      };
      root.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => set(b.dataset.k)));
      set(o.start || 'right');
      return;
    }
    const sets = o.sets || [[-1, 1], [-2, 2], [-3, 3], [-1.96, 1.96], [0, 1], [-1, 2], [1, Infinity], [-Infinity, 1]];
    const lab = ([a, b]) => (a === -Infinity ? `z ≤ ${fz(b)}` : b === Infinity ? `z ≥ ${fz(a)}` : `${fz(a)} to ${fz(b)}`);
    root.innerHTML = `<div class="rq-wrap"><div class="ln-seg">${sets.map((s, i) => `<button type="button" data-i="${i}">${lab(s)}</button>`).join('')}</div><div class="pic"></div><p class="ln-res"></p></div>`;
    const set = (i) => {
      const [a, b] = sets[i], ca = Math.max(a, -ZM), cb = Math.min(b, ZM), area = (b > 0 ? half(b) : -half(b)) - (a > 0 ? half(a) : -half(a));
      root.querySelectorAll('[data-i]').forEach((x) => x.classList.toggle('on', +x.dataset.i === i));
      const sh = `M${xs(ca)},${Y0} L${path(phi, ca, cb).join(' L')} L${xs(cb)},${Y0} Z`;
      const ticks = [-3, -2, -1, 0, 1, 2, 3].map((z) => `<line class="tk" x1="${xs(z)}" y1="${Y0}" x2="${xs(z)}" y2="${Y0 + 5}"/><text x="${xs(z)}" y="${Y0 + 17}" text-anchor="middle">${fz(z)}</text>`).join('');
      $('.pic', root).innerHTML = svg(`<path class="sh" d="${sh}"/>` + axis(ticks) + `<polyline class="cv" points="${path(phi).join(' ')}"/>`);
      const h = (z) => `${f4(half(z))}${Math.abs(z) === Infinity ? ' (half the curve)' : ` (0 to ${Math.abs(z)})`}`;
      const how = a < 0 && b > 0 ? `${h(a)} + ${h(b)}`
        : a >= 0 ? (a === 0 ? h(b) : `${h(b)} − ${h(a)}`)
        : (b === 0 ? h(a) : `${h(a)} − ${h(b)}`);
      $('.ln-res', root).innerHTML = `Area for <b>${lab(sets[i])}</b> = ${how} = <b>${f4(area)}</b> (${(area * 100).toFixed(2)}%).`;
    };
    root.querySelectorAll('[data-i]').forEach((x) => (x.onclick = () => set(+x.dataset.i)));
    set(o.start || 0);
  };

  learnAdd({
    id: 'res-quant', title: "Variables, sampling, hypothesis and statistics", minutes: 40, css: true,
    blurb: "Variables and scales, sampling methods, hypotheses and errors, and the statistics NTA asks.",
    notes: { file: '05-research-aptitude', sections: ["2.6 Quantitative methods: variables and scales of measurement", "2.7 Sampling", "2.8 Hypothesis", "2.9 Statistics in research", "D. Sampling", "E. Statistics: tests and formulas"] },
    ideas: [
      {
        id: 'scales', title: 'Variables and scales', line: 'Four scales. Each one adds a property: <em>N, O, I, R</em>.',
        say: 'Nominal only names. Ordinal also puts in order. Interval also has equal gaps. Ratio also has a true zero. A higher scale allows more statistics.',
        preview: { type: 'steps', items: [
          { k: 'Nominal', t: 'Nominal: names only', tag: 'Mode, chi-square', d: 'Categories. The numbers are arbitrary labels, so you cannot rank them. Gender, caste, religion, blood group, hair colour.' },
          { k: 'Ordinal', t: 'Ordinal: order', tag: 'Median, rank correlation', d: 'Least to most, but the gaps are not equal. Rank, satisfaction level, degree of annoyance, socio-economic status.' },
          { k: 'Interval', t: 'Interval: equal gaps, no true zero', tag: 'Mean, SD, r, t, F', d: 'Temperature in °C or °F, date or year of birth, time of day, IQ, marks on a test.' },
          { k: 'Ratio', t: 'Ratio: equal gaps and a true zero', tag: 'All, plus CV and GM', tagc: 'green', d: '"Twice as much" makes sense. Weight, height, age, salary, temperature in kelvin, kWh of electricity.' },
        ] },
        screens: [
          { kind: 'explore', h: 'Put each variable on its scale.', say: 'Memory aid: NOIR, the French word for "black", gives the order from lowest to highest. A wrong tap shows you why.', w: { type: 'sort', buckets: ['Nominal', 'Ordinal', 'Interval', 'Ratio'], ask: 'Which scale measures it?', items: [
            { t: 'Religion of a respondent', b: 0, why: 'Only categories. No order between them.' },
            { t: 'Gender, coded 1 = male, 2 = female', b: 0, why: 'The numbers are only labels. "2" is not more than "1".' },
            { t: 'Rank in a competition', b: 1, why: 'Rank gives order, but the gap between 1st and 2nd is not fixed.' },
            { t: 'Degree of annoyance: low, medium, high', b: 1, why: 'An order with unequal gaps.' },
            { t: 'Temperature in °C', b: 2, why: '0 °C is not "no heat". So there is no true zero.' },
            { t: 'Year of death', b: 2, why: 'Year 0 is not "no time". Equal gaps, but no true zero.' },
            { t: 'Marks on a test (50 out of 60)', b: 2, why: 'NTA keys test marks as interval.' },
            { t: 'Monthly salary', b: 3, why: 'Zero salary means no salary. "Double the salary" makes sense.' },
            { t: 'Temperature in kelvin', b: 3, why: '0 K is absolute zero. So kelvin is ratio, but °C is interval.' },
          ] } },
          { kind: 'check', h: 'A survey records the year of birth of each respondent. Which scale is this?', opts: ['Nominal', 'Ordinal', 'Interval', 'Ratio'], ans: 2, trap: 3,
            trapWhy: 'Years have equal gaps, so ratio looks right. But year 0 is not the absence of time, and 2000 is not "twice" 1000.',
            work: [
              { t: 'The years have an order.', ok: true, n: 'So it is at least ordinal.' },
              { t: 'The gaps between years are equal.', ok: true, n: 'One year is always the same length. So it is at least interval.' },
              { t: 'The scale has a true zero.', ok: false, n: 'Year 0 does not mean "no time". So it is not ratio.' },
              { t: 'Answer: <b>interval</b>.', n: 'Exam trap: date of birth, year of death and °C are interval. Weight, salary and kelvin are ratio.' },
            ] },
          { kind: 'explore', h: 'Other kinds of variable.', say: 'Tap a type, then its example.', w: { type: 'match', lt: 'Type', rt: 'Example', left: ['Discrete', 'Continuous', 'Dichotomous', 'Qualitative (attribute)'], right: ['Number of books on a shelf', 'Length of a leaf', 'Answer to a yes/no question', 'Literate or illiterate (presence of a quality)'] } },
          { kind: 'check', h: 'Which of these is a discrete variable?', opts: ['Number of children in a family', 'Height of a plant', 'Weight of a newborn baby', 'Time taken to finish a test'], ans: 0, trap: 3,
            trapWhy: 'We often report time in whole minutes, so it looks countable. But time can take any value in a range, so it is continuous.',
            work: [
              { t: 'Discrete = separate, countable values.', n: 'There is no value between 2 and 3 children.' },
              { t: 'Height of a plant is a discrete variable.', ok: false, n: 'It takes any value in a range: continuous.' },
              { t: 'Weight of a newborn baby is a discrete variable.', ok: false, n: 'It is continuous.' },
              { t: 'Time taken to finish a test is a discrete variable.', ok: false, n: 'It is continuous, even when we round it.' },
              { t: 'Number of children in a family is a discrete variable.', ok: true, n: 'You count it: 0, 1, 2 ...' },
              { t: 'Answer: <b>number of children in a family</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Nominal (labels; mode, χ²) → ordinal (order; median, rank correlation) → interval (equal gaps, no true zero; mean, SD, r, t, F) → ratio (true zero; all, plus CV).',
            'Interval: °C, date or year of birth, time of day, IQ, test marks. Ratio: weight, height, age, salary, kelvin, kWh.',
            'Discrete = counts. Marks with negative marking (steps of 0.25) are discrete as a variable but interval as a scale. Continuous = height, weight, time. Dichotomous = two categories.',
            'Operationalisation: define an abstract concept in measurable terms, in enough detail that others CAN replicate it.'] },
        ],
      },
      {
        id: 'sampling', title: 'Sampling', line: 'Probability sampling gives every unit a <em>known chance</em>.',
        say: 'In probability sampling, chance picks the units, so selection bias goes down. In non-probability sampling, the researcher or the respondents pick the units.',
        preview: { type: 'sort', buckets: ['Probability', 'Non-probability'], ask: 'Which family does it belong to?', items: [
          { t: 'Stratified random sampling', b: 0, why: 'A random sample from each stratum.' },
          { t: 'Quota sampling', b: 1, why: 'The interviewer fills quotas by choice, not by chance.' },
          { t: 'Systematic sampling (every k-th unit)', b: 0, why: 'A random start, then every k-th unit.' },
          { t: 'Snowball sampling', b: 1, why: 'Respondents recruit other respondents.' },
        ] },
        screens: [
          { kind: 'explore', h: 'Sort the methods.', say: 'Ask one question: does chance choose the units, with a known probability?', w: { type: 'sort', buckets: ['Probability', 'Non-probability'], ask: 'Which family does it belong to?', items: [
            { t: 'Simple random (lottery method, random-number tables)', b: 0, why: 'Researchers use the lottery method to randomise.' },
            { t: 'Systematic (every k-th unit)', b: 0, why: 'A random start fixes every pick.' },
            { t: 'Stratified random', b: 0, why: 'Probability: random within each stratum.' },
            { t: 'Cluster, multi-stage and area sampling', b: 0, why: 'Probability: whole groups are chosen at random.' },
            { t: 'Convenience (accidental)', b: 1, why: 'Whoever is easy to reach.' },
            { t: 'Purposive (judgement)', b: 1, why: 'The researcher chooses the cases.' },
            { t: 'Quota', b: 1, why: 'The interviewer fills quotas by choice, not by chance.' },
            { t: 'Snowball (chain referral)', b: 1, why: 'For hidden populations. It has the maximum bias.' },
            { t: 'Volunteers in an online survey', b: 1, why: 'Self-selected.' },
          ] } },
          { kind: 'explore', h: 'Key terms.', say: 'Say the meaning in your head, then tap the card.', w: { type: 'flip', cards: [
            { f: 'Parameter', b: 'A value that describes the population.' },
            { f: 'Statistic', b: 'A value that describes the sample.' },
            { f: 'Sampling frame', b: 'The list of all units from which you draw the sample.' },
            { f: 'Sampling interval', b: 'k = N ÷ n in systematic sampling.' },
            { f: 'Sampling error', b: 'Falls as n rises. Rises with the heterogeneity of the population.' },
            { f: 'Non-sampling error', b: 'Bryman: sampling-related error (frame, non-response), data collection error, data processing error.' },
            { f: 'Saturation', b: 'New data give no new information. It fixes sample size in qualitative work.' },
            { f: 'Neyman allocation', b: 'Stratified sampling that also uses the variability of each stratum.' },
          ] } },
          { kind: 'check', h: 'When is the sampling error likely to be largest?', opts: ['A small sample from a very mixed population', 'A large sample from a very mixed population', 'A small sample from a uniform population', 'A large sample from a uniform population'], ans: 0, trap: 1,
            trapWhy: 'A mixed population raises the error, but a large sample pulls it down again. You need both factors to point up.',
            work: [
              { t: 'Sampling error falls as the sample size rises.', n: 'So a SMALL sample gives more error.' },
              { t: 'Sampling error rises with the heterogeneity of the population.', n: 'A direct relation. So a MIXED population gives more error.' },
              { t: 'Small sample + mixed population: both push the error up.', ok: true, n: '' },
              { t: 'Large sample + mixed population gives the largest error.', ok: false, n: 'The large sample pulls the error down again.' },
              { t: 'A uniform population, with a small or a large sample, gives the largest error.', ok: false, n: 'A uniform population keeps the error low.' },
              { t: 'Answer: <b>a small sample from a very mixed population</b>.', n: '' },
            ] },
          { kind: 'check', h: 'A list has 2,400 students. You need a systematic sample of 60. You pick every:', opts: ['40th student', '60th student', '24th student', '400th student'], ans: 0, trap: 1,
            trapWhy: '60 is the sample size, not the interval. Every 60th student gives only 40 students.',
            work: [
              { t: 'Sampling interval k = N ÷ n.', n: 'N = population size, n = sample size.' },
              { t: 'k = 2,400 ÷ 60 = 40.', ok: true, n: '' },
              { t: 'Check: 2,400 ÷ 40 = 60 students.', n: 'The sample size is right.' },
              { t: 'Every 60th, 24th or 400th student gives 60 students.', ok: false, n: '2,400 ÷ 60 = 40 students; 2,400 ÷ 24 = 100; 2,400 ÷ 400 = 6.' },
              { t: 'Answer: <b>every 40th student</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Probability: simple random (lottery), systematic, stratified, cluster, multi-stage, area. Non-probability: convenience, purposive, quota, snowball, volunteer.',
            'Snowball = hidden populations, maximum bias. Probability sampling suits quantitative research because it reduces selection bias.',
            'Parameter = population; statistic = sample. Sampling error falls as n rises and rises with heterogeneity.',
            'k = N ÷ n. Sample size for a proportion: n = z²pq ÷ e² ≈ 384 (p = 0.5, 95%, ±5%).'] },
        ],
      },
      {
        id: 'hypothesis', title: 'Hypothesis, errors and p-values', line: 'You test <em>only H₀</em>. Then you reject it or keep it.',
        say: 'A hypothesis is a testable, tentative supposition about a relation between variables. The null hypothesis says "no difference". A small p-value is evidence against it.',
        preview: { type: 'match', lt: 'Type', rt: 'Meaning', left: ['Null hypothesis (H₀)', 'Research hypothesis (H₁)', 'Directional hypothesis', 'Working hypothesis'], right: ['No difference or no relation', 'The relation the researcher expects', 'States which way the difference goes', 'Provisionally accepted for further research'] },
        screens: [
          { kind: 'explore', h: 'Match each hypothesis with its meaning.', say: 'Tap a type, then its meaning. Remember: H₀ and H₁ are statements about population parameters, not about sample statistics.', w: { type: 'match', lt: 'Type', rt: 'Meaning', left: ['Null hypothesis (H₀)', 'Research hypothesis (H₁)', 'Directional hypothesis', 'Statistical hypothesis', 'Working hypothesis'], right: ['No difference or no relation; a chance hypothesis', 'The relation or difference the researcher expects', 'States which way the difference goes', 'Stated in terms of population parameters', 'Provisionally accepted for further research'] } },
          { kind: 'check', h: 'A drug has no real effect, but the trial rejects H₀. This is:', opts: ['A Type I error', 'A Type II error', 'A correct decision', 'The power of the test'], ans: 0, trap: 1,
            trapWhy: 'A Type II error is the opposite case: you keep H₀ when it is false. Here H₀ is true and you reject it.',
            work: [
              'Draw the 2 × 2 table: your decision against the truth about H₀.',
              { t: 'The truth: the drug has no effect, so H₀ is true.', n: '' },
              { t: 'The decision: the trial rejects H₀.', n: '' },
              { t: 'Reject a true H₀ → Type I error (α).', ok: true, n: 'You see a difference that is not there.' },
              { t: 'Accept a false H₀ → Type II error (β).', n: 'You miss a real difference. Not this case.' },
              { t: 'Reject a false H₀ → a correct decision.', n: 'Its probability is the power, 1 − β. Not this case: here H₀ is true.' },
              { t: 'Answer: <b>a Type I error</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Reject or keep H₀ at the 5% level?', say: 'First turn each p-value into a decimal. Then compare it with 0.05.', w: { type: 'sort', buckets: ['Reject H₀', 'Keep H₀'], ask: 'Level of significance: 0.05.', items: [
            { t: 'p = 0.03', b: 0, why: '0.03 < 0.05. The result is significant.' },
            { t: 'p = 36%', b: 1, why: '36% = 0.36, which is more than 0.05.' },
            { t: 'p = 0.25 of 4%', b: 0, why: '0.25 × 0.04 = 0.01, which is less than 0.05.' },
            { t: 'p = 0.6 of 10%', b: 1, why: '0.6 × 0.10 = 0.06, which is more than 0.05.' },
            { t: 'p = 0.0001', b: 0, why: 'Very small: highly significant.' },
            { t: 'p = 0.2', b: 1, why: '0.2 > 0.05. H₀ looks plausible.' },
          ] } },
          { kind: 'check', h: 'A researcher tested four correlations. Which one is the MOST significant?', opts: ['r = 0.35, p = 0.002', 'r = 0.80, p = 0.06', 'r = 0.62, p = 0.04', 'r = 0.45, p = 0.01'], ans: 0, trap: 1,
            trapWhy: 'r = 0.80 is the strongest correlation, but its p-value is the largest. Significance comes from p, not from r.',
            work: [
              { t: 'A smaller p-value = a higher level of significance.', n: 'Ignore the size of r here.' },
              { t: 'Order the p-values: 0.002 < 0.01 < 0.04 < 0.06.', n: '' },
              { t: 'r = 0.80 is the most significant because r is largest.', ok: false, n: 'Its p = 0.06 is not even significant at 5%.' },
              { t: 'p = 0.002 is the smallest.', ok: true, n: '' },
              { t: 'Answer: <b>r = 0.35, p = 0.002</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Hypothesis: tentative, testable, simple, clear, specific. "Adults should ..." is a normative statement, not a hypothesis. A hypothesis is not a theory.',
            'Sources: earlier research, theory, experience, analogy, intuition. Not the sampling method.',
            'You test only H₀. Reject H₀ → accept H₁. Type I = reject a true H₀ (α). Type II = accept a false H₀ (β). Power = 1 − β.',
            'p-value = P(results this extreme | H₀ true). p < 0.05 → reject. Smaller p = more significant.',
            'Directional H₁ → one-tailed test (1.645 at 5%). Non-directional → two-tailed (1.96 at 5%, 2.58 at 1%).'] },
        ],
      },
      {
        id: 'curve', title: 'The normal curve and its shape', line: 'Learn <em>three half-areas</em>. Then build any area of the curve.',
        say: 'From the centre: 0 to 1 is 0.3413, 0 to 2 is 0.4772, and 0 to 3 is 0.4987. Each half of the curve is 0.5. Add across the mean; subtract on one side.',
        preview: { type: 'rqcurve', start: 0 },
        screens: [
          { kind: 'explore', h: 'Shade an interval of z.', say: 'Tap an interval. The note shows how to build its area from the half-curve values. z = (x − x̄) ÷ σ, and the standard normal curve has mean 0 and SD 1.', w: { type: 'rqcurve' } },
          { kind: 'check', h: 'What is the area under the normal curve between z = −1 and z = +2?', opts: ['0.8185', '0.6826', '0.9544', '0.1359'], ans: 0, trap: 3,
            trapWhy: '0.1359 = 0.4772 − 0.3413. You subtract only when both ends are on the same side of the mean.',
            w: { type: 'rqcurve', sets: [[-1, 2], [0, 1], [0, 2]] },
            work: [
              { t: 'The interval crosses the mean (z = 0).', n: 'So add the two parts.' },
              { t: 'Left part: 0 to 1 = 0.3413.', n: 'The curve is symmetric, so −1 to 0 is the same.' },
              { t: 'Right part: 0 to 2 = 0.4772.', n: '' },
              { t: '0.3413 + 0.4772 = 0.8185.', ok: true, n: '' },
              { t: 'The area is 0.6826, 0.9544 or 0.1359.', ok: false, n: '0.6826 is −1 to +1 and 0.9544 is −2 to +2. 0.1359 subtracts, but the ends are on two sides of the mean.' },
              { t: 'Answer: <b>0.8185</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Skew and peak.', say: 'Tap each shape. Watch where the mean, median and mode go. The mean moves toward the long tail.', w: { type: 'rqcurve', mode: 'shape', start: 'right' } },
          { kind: 'check', h: 'Scores on a test form a positively skewed distribution. What does this tell you?', opts: ['The test was difficult; mean > median > mode', 'The test was easy; mean > median > mode', 'The test was difficult; mean < median < mode', 'The test was easy; mean < median < mode'], ans: 0, trap: 1,
            trapWhy: '"Positive" sounds good, so "easy" is tempting. But positive skew means most scores are low, with a few high scores in the tail.',
            work: [
              { t: 'Positive skew = the long tail is on the right.', n: 'Only a few students have high scores.' },
              { t: 'Most scores bunch at the low end.', n: 'So the test was difficult.' },
              { t: 'The few high scores pull the mean up.', n: 'The mode stays at the peak.' },
              { t: 'So mean > median > mode.', ok: true, n: '' },
              { t: 'Answer: <b>the test was difficult; mean > median > mode</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Half-areas: 0.3413 (1), 0.4772 (2), 0.4987 (3). ±1σ = 0.6826, ±2σ = 0.9544, ±3σ = 0.9973. ±1.96 = 95%, ±2.58 = 99%.',
            'z ≥ +1 = 0.5 − 0.3413 = 0.1587. z ≤ +1 = 0.5 + 0.3413 = 0.8413.',
            'Positive skew: tail right, mean > median > mode, difficult test. Negative skew: tail left, easy test. Mode ≈ 3 Median − 2 Mean.',
            'Kurtosis = peak: lepto (sharp), meso (normal, β₂ = 3), platy (flat). Skewness = asymmetry.',
            'Median = Q₂ = D₅ = P₅₀ always. To order positions, convert to percentiles: Q₁ = P₂₅, D₃ = P₃₀, Q₃ = P₇₅.'] },
        ],
      },
      {
        id: 'tests', title: 'Spread, correlation and choosing a test', line: 'Compare spread with <em>CV</em>. Choose a test by the <em>data</em> and the <em>number of groups</em>.',
        say: 'SD shows spread in the units of the data. CV shows spread as a per cent of the mean, so it compares groups with different means. Parametric tests need normally distributed interval or ratio data.',
        preview: { type: 'scale', unit: '%', lo: 'Less relative spread', hi: 'More relative spread', min: 0, max: 35, items: [
          { t: 'Y', v: 12.5, d: 'x̄ = 80, σ = 10 → CV = 10 ÷ 80 × 100 = 12.5%' },
          { t: 'W', v: 16, d: 'x̄ = 50, σ = 8 → CV = 16%' },
          { t: 'Z', v: 20, d: 'x̄ = 30, σ = 6 → CV = 20%' },
          { t: 'X', v: 30, d: 'x̄ = 10, σ = 3 → CV = 30%' },
        ] },
        screens: [
          { kind: 'explore', h: 'σ order and CV order can differ.', say: 'Tap each group. X has the smallest σ but the largest CV. CV = (σ ÷ x̄) × 100.', w: { type: 'scale', unit: '%', lo: 'Less relative spread', hi: 'More relative spread', min: 0, max: 35,
            say: 'By σ alone: X (3), Z (6), W (8), Y (10). By CV: Y, W, Z, X. The order is reversed. NTA picks numbers like these on purpose.', items: [
              { t: 'Y', v: 12.5, d: 'x̄ = 80, σ = 10 → CV = 10 ÷ 80 × 100 = 12.5%' },
              { t: 'W', v: 16, d: 'x̄ = 50, σ = 8 → CV = 8 ÷ 50 × 100 = 16%' },
              { t: 'Z', v: 20, d: 'x̄ = 30, σ = 6 → CV = 6 ÷ 30 × 100 = 20%' },
              { t: 'X', v: 30, d: 'x̄ = 10, σ = 3 → CV = 3 ÷ 10 × 100 = 30%' },
            ] } },
          { kind: 'check', h: 'A set of scores has σ = 7 and CV = 14. What is the mean?', opts: ['50', '98', '2', '0.98'], ans: 0, trap: 1,
            trapWhy: '98 = 7 × 14. You must divide by CV, not multiply.',
            work: [
              { t: 'CV = (σ ÷ x̄) × 100.', n: 'The definition.' },
              { t: 'So x̄ = σ × 100 ÷ CV.', n: 'Rearrange for the mean.' },
              { t: 'x̄ = 7 × 100 ÷ 14 = 700 ÷ 14 = 50.', ok: true, n: '' },
              { t: 'Check: 7 ÷ 50 × 100 = 14.', n: 'It gives the CV back.' },
              { t: 'The mean is 98, 2 or 0.98.', ok: false, n: '98 = 7 × 14 and 0.98 = 7 × 14 ÷ 100 multiply. 2 = 14 ÷ 7 forgets the 100.' },
              { t: 'Answer: <b>50</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Parametric or non-parametric?', say: 'Parametric tests use means and need normally distributed interval or ratio data. Non-parametric tests use ranks or counts.', w: { type: 'sort', buckets: ['Parametric', 'Non-parametric'], ask: 'Which family does the test belong to?', items: [
            { t: 't-test (Student, W. S. Gosset)', b: 0, why: 'Compares two means.' },
            { t: 'F-test / ANOVA (R. A. Fisher)', b: 0, why: 'Three or more means. F = between-group ÷ within-group variance.' },
            { t: 'z-test', b: 0, why: 'Large samples; significance of the mean.' },
            { t: "Pearson's r", b: 0, why: 'Needs interval or ratio data on both variables.' },
            { t: 'Chi-square (χ²)', b: 1, why: 'Frequencies of nominal data. It does not handle continuous data.' },
            { t: 'Mann–Whitney U', b: 1, why: 'Two independent groups.' },
            { t: 'Kruskal–Wallis H', b: 1, why: 'Three or more groups.' },
            { t: 'Wilcoxon signed-rank, sign test, run test', b: 1, why: 'They use ranks or signs, not means.' },
            { t: "Spearman's ρ, Kendall's tau and W", b: 1, why: 'Rank correlation and concordance.' },
          ] } },
          { kind: 'check', h: 'A researcher compares the RANKS of students from three independent colleges. Which test fits?', opts: ['Kruskal–Wallis H test', 'Mann–Whitney U test', 't-test', 'Chi-square test'], ans: 0, trap: 1,
            trapWhy: 'Mann–Whitney U also works on ranks, but only for TWO independent groups.',
            work: [
              { t: 'The data are ranks.', n: 'So use a non-parametric test. The t-test goes.' },
              { t: 'The chi-square test fits.', ok: false, n: 'It works on frequencies, not ranks.' },
              { t: 'The Mann–Whitney U test fits.', ok: false, n: 'It compares only two independent groups. Here there are three.' },
              { t: 'The Kruskal–Wallis H test fits: three or more groups.', ok: true, n: 'It is the non-parametric partner of one-way ANOVA.' },
              { t: 'Answer: <b>Kruskal–Wallis H test</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Variance = Σx² ÷ N − x̄². CV = σ ÷ x̄ × 100. SE = σ ÷ √n. Binomial: mean np, variance npq (largest at p = 0.5).',
            'r = cov ÷ (σₓσᵧ), from −1 to +1; needs a linear relation and interval or ratio data. R² = 1 − RSS ÷ TSS.',
            't = two means; paired df = n − 1; independent df = n₁ + n₂ − 2. F = three or more means; two df. χ² df = (r − 1)(c − 1).',
            'Partners: independent t ↔ Mann–Whitney; paired t ↔ Wilcoxon; ANOVA ↔ Kruskal–Wallis; repeated ANOVA ↔ Friedman.',
            'Bartlett and Levene = homogeneity of variances. Shapiro–Wilk = normality. Communality belongs to factor analysis.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'cv-order', title: 'Sequence: order data sets by CV',
        q: lnST('Four classes each have quiz scores for 5 students (n = 5). Arrange the classes in INCREASING order of the coefficient of variation.', ['Σx = 80, Σx² = 1,360', 'Σx = 400, Σx² = 32,320', 'Σx = 60, Σx² = 740', 'Σx = 150, Σx² = 4,680']),
        opts: ['B, C, D, A', 'C, A, D, B', 'A, D, C, B', 'B, D, C, A'], ans: 0, trap: 1,
        trapWhy: 'C, A, D, B is the order of σ alone (2, 4, 6, 8). CV divides σ by the mean, so the order changes.',
        steps: [
          { h: 'Find each mean and σ', work: [
            { t: 'Mean = Σx ÷ n. Variance = Σx² ÷ n − mean².', n: 'σ = √variance.' },
            { t: 'A: mean 16; 1,360 ÷ 5 = 272; 272 − 256 = 16; σ = 4.', n: '' },
            { t: 'B: mean 80; 32,320 ÷ 5 = 6,464; 6,464 − 6,400 = 64; σ = 8.', n: '' },
            { t: 'C: mean 12; 740 ÷ 5 = 148; 148 − 144 = 4; σ = 2.', n: '' },
            { t: 'D: mean 30; 4,680 ÷ 5 = 936; 936 − 900 = 36; σ = 6.', n: '' },
          ] },
          { h: 'Turn each σ into a CV', work: [
            { t: 'A: 4 ÷ 16 × 100 = 25%.', n: '' },
            { t: 'B: 8 ÷ 80 × 100 = 10%.', n: '' },
            { t: 'C: 2 ÷ 12 × 100 ≈ 16.7%.', n: '' },
            { t: 'D: 6 ÷ 30 × 100 = 20%.', n: '' },
          ] },
          { h: 'Order the CVs', work: [
            { t: '10% (B) < 16.7% (C) < 20% (D) < 25% (A).', ok: true, n: '' },
            { t: 'A, D, C, B is the answer.', ok: false, n: 'That is the decreasing order. The question asks for increasing.' },
            { t: 'C, A, D, B is the answer.', ok: false, n: 'That is the order of σ alone (2, 4, 6, 8), not of CV.' },
            { t: 'B, D, C, A is the answer.', ok: false, n: 'C (16.7%) comes before D (20%).' },
            { t: 'Answer: <b>B, C, D, A</b>.', n: '' },
          ], w: { type: 'scale', unit: '%', lo: 'Low CV', hi: 'High CV', min: 0, max: 30, items: [
            { t: 'B', v: 10, d: 'σ = 8, mean 80' }, { t: 'C', v: 16.7, d: 'σ = 2, mean 12' }, { t: 'D', v: 20, d: 'σ = 6, mean 30' }, { t: 'A', v: 25, d: 'σ = 4, mean 16' },
          ] } },
        ],
        idea: 'CV is relative spread. Always divide σ by the mean before you compare.',
        shortcut: 'Σx ÷ n → Σx² ÷ n − x̄² → √ → σ ÷ x̄ × 100 → order',
        trapNote: 'The setter chooses numbers so that the σ order and the CV order differ. Also check "increasing" or "decreasing".',
      },
      {
        id: 'match-scales', title: 'Match list: variables and scales',
        q: lnML('Match List I (variable) with List II (scale of measurement).', ['Time of day on a 24-hour clock', 'Mother tongue', 'Grade A–B–C on an essay', 'Temperature in kelvin'], ['Nominal', 'Ordinal', 'Interval', 'Ratio'], 'Variable', 'Scale'),
        opts: ['A-III, B-I, C-II, D-IV', 'A-IV, B-I, C-II, D-III', 'A-III, B-II, C-I, D-IV', 'A-II, B-I, C-III, D-IV'], ans: 0, trap: 1,
        trapWhy: 'This option swaps interval and ratio. Time of day has no true zero (interval). Kelvin has an absolute zero (ratio).',
        steps: [
          { h: 'Fix the easy pairs', work: [
            { t: 'Mother tongue: categories with no order → nominal (B-I).', ok: true, n: 'This removes the option with B-II.' },
            { t: 'Essay grade A–B–C: ordered, unequal gaps → ordinal (C-II).', ok: true, n: 'This removes the option with C-III.' },
          ] },
          { h: 'Decide the interval–ratio pair', work: [
            { t: 'Two options are left. They differ only in A and D.', n: 'This is the usual NTA trap.' },
            { t: 'Time of day: equal gaps, but 00:00 is not "no time" → interval (A-III).', ok: true, n: 'This removes the option with A-IV.' },
            { t: 'Kelvin: 0 K is absolute zero → ratio (D-IV).', ok: true, n: 'But °C is interval.' },
            { t: 'Answer: <b>A-III, B-I, C-II, D-IV</b>.', n: '' },
          ], w: { type: 'match', lt: 'Variable', rt: 'Scale', left: ['Time of day', 'Mother tongue', 'Essay grade A–B–C', 'Temperature in kelvin'], right: ['Interval', 'Nominal', 'Ordinal', 'Ratio'] } },
        ],
        idea: 'Ask three questions in order: is there an order? are the gaps equal? is there a true zero?',
        shortcut: 'Order? → equal gaps? → true zero? = N → O → I → R',
        trapNote: 'Time of day, dates, years and °C are interval. Weight, salary, age and kelvin are ratio.',
      },
      {
        id: 'assertion', title: 'Assertion and reason',
        q: 'Assertion (A): Snowball sampling is useful for a study of a hidden population.<br>Reason (R): Snowball sampling gives every unit of the population a known chance of selection.',
        opts: AR, ans: 2, trap: 0,
        trapWhy: 'R describes probability sampling. Snowball sampling is non-probability: respondents choose the next respondents.',
        steps: [
          { h: 'Test A alone', work: [
            { t: 'A: snowball sampling suits a hidden population.', ok: true, n: 'The first respondents recruit others from their social network.' },
          ] },
          { h: 'Test R alone', work: [
            { t: 'R: every unit has a known chance.', ok: false, n: 'That is the mark of probability sampling.' },
            { t: 'Snowball sampling is non-probability.', n: 'It has the maximum bias of all methods.' },
            { t: 'A is true and R is false.', n: 'You do not need the "because" test.' },
            { t: 'Answer: <b>A is true, but R is false</b>.', n: '' },
          ] },
        ],
        idea: 'Test A, then R, each on its own. Only when both are true do you ask whether R explains A.',
        shortcut: 'Is A true? → Is R true? → only then: "A because R"?',
        trapNote: 'A true reason in your memory ("snowball has maximum bias") is not the reason printed in R. Judge the R that is written.',
      },
      {
        id: 'statements', title: 'Which statements are correct?',
        q: lnST('Which of the statements about hypothesis testing are correct?', ['A p-value is the probability that the null hypothesis is true.', 'A p-value of 0.004 is significant at the 1% level.', 'A Type I error means that you reject a true null hypothesis.', 'A smaller p-value means a higher level of significance.', 'A non-directional hypothesis uses a one-tailed test.']),
        opts: ['B, C and D only', 'A, B, C and D only', 'C, D and E only', 'A and E only'], ans: 0, trap: 1,
        trapWhy: 'A is the classic wrong definition. The p-value assumes H₀ is true; it is not the probability that H₀ is true.',
        steps: [
          { h: 'Find the false statements', work: [
            { t: 'A: p = the probability that H₀ is true.', ok: false, n: 'p = P(results this extreme or more | H₀ true).' },
            { t: 'Cross out the options with A.', n: '"A, B, C and D only" and "A and E only" go.' },
            { t: 'E: a non-directional hypothesis uses a one-tailed test.', ok: false, n: 'Non-directional → two-tailed. Directional → one-tailed.' },
            { t: 'Cross out the option with E.', n: '"C, D and E only" goes.' },
          ] },
          { h: 'Confirm what is left', work: [
            { t: 'B: 0.004 < 0.01, so it is significant at 1%.', ok: true, n: '' },
            { t: 'C: Type I = reject a true H₀.', ok: true, n: '' },
            { t: 'D: smaller p = higher significance.', ok: true, n: '' },
            { t: 'Answer: <b>B, C and D only</b>.', n: '' },
          ] },
        ],
        idea: 'Find one false statement first. It removes every option that contains it.',
        shortcut: '1 false statement → cross out every option that has it',
        trapNote: '"Given that H₀ is true" and "the probability that H₀ is true" are different. Read the p-value definition slowly.',
      },
      {
        id: 'not-matched', title: 'Which pair is NOT correct?',
        q: 'Which pair of test and use is NOT correctly matched?',
        opts: ['Chi-square test – compares the means of continuous data', 't-test – compares two means', 'F-test (ANOVA) – compares three or more means', "Bartlett's test – checks the homogeneity of variances"], ans: 0, trap: 3,
        trapWhy: "Bartlett's test is less familiar, so it looks wrong. But it does check the homogeneity of variances.",
        steps: [
          { h: 'Test each pair', work: [
            { t: 't-test – two means.', ok: true, n: 'Student (W. S. Gosset).' },
            { t: 'F-test (ANOVA) – three or more means.', ok: true, n: 'R. A. Fisher.' },
            { t: "Bartlett's test – homogeneity of variances.", ok: true, n: 'Levene\'s test checks the same thing.' },
            { t: 'Chi-square – means of continuous data.', ok: false, n: 'Chi-square works on frequencies of nominal data. It does not handle continuous data.' },
            { t: 'Answer: <b>chi-square test – compares the means of continuous data</b>.', n: 'This pair is wrong, so it is the answer.' },
          ] },
        ],
        idea: 'In a NOT question, mark each pair true or false. The one false pair is the answer.',
        shortcut: 'NOT question: find the one false pair',
        trapNote: 'An unfamiliar name is not a wrong name. Check what the test really does.',
      },
    ],
    practice: [
      { ref: 'p1-2013-12-I-q045', work: [
        { t: 'Population information = parameter.', n: 'Given in the question.' },
        { t: 'Sample information = statistic.', ok: true, n: 'A statistic estimates a parameter.' },
        { t: 'Sample information is called the universe.', ok: false, n: 'Universe is another name for the population, not for sample information.' },
        { t: 'Sample information is called inference or sampling design.', ok: false, n: 'These are processes, not information about a sample.' },
        { t: 'Answer: <b>Statistics</b>.', n: '' },
      ] },
      { ref: 'p1-2015-12-I-q008', work: [
        { t: 'We test the null hypothesis directly.', ok: true, n: 'H₀ states "no difference", so we can compute the chance of the data under it.' },
        { t: 'We do not test the alternative hypothesis directly.', n: 'When we reject H₀, we accept H₁.' },
        { t: 'Answer: <b>it is only the null hypothesis that can be tested</b>.', n: '' },
      ] },
      { ref: 'p1-2014-12-I-q060', work: [
        { t: 'The distribution is skewed.', ok: false, n: 'The shape is symmetrical, so it is not skewed.' },
        'The question is about the height of the peak. That is kurtosis.',
        { t: 'The distribution is mesokurtic.', ok: false, n: 'Mesokurtic is the normal peak, not a much higher one.' },
        { t: 'The distribution is platykurtic.', ok: false, n: 'Platykurtic is a flat peak.' },
        { t: 'The distribution is leptokurtic.', ok: true, n: 'A much higher, sharper peak than the normal curve.' },
        { t: 'Answer: <b>Leptokurtic</b>.', n: '' },
      ], w: { type: 'rqcurve', mode: 'shape', start: 'sharp' } },
      { ref: 'p1-2013-09-I-q048', work: [
        { t: 'Sign test: non-parametric.', n: 'It uses signs, not means.' },
        { t: 'Chi-square test: non-parametric.', n: 'It uses frequencies.' },
        { t: 'Run test: non-parametric.', n: 'It uses runs of signs, not means.' },
        { t: 't-test: parametric.', ok: true, n: 'It compares means and needs normal data.' },
        { t: 'Answer: <b>t-test</b>.', n: '' },
      ] },
      { q: 'A population has σ = 18. You draw a random sample of 36. What is the standard error of the mean?', opts: ['3', '0.5', '6', '18'], ans: 0, trap: 1,
        trapWhy: '0.5 = 18 ÷ 36. You must divide by the square root of n, not by n.',
        work: [
          { t: 'SE = σ ÷ √n.', n: '' },
          { t: '√36 = 6.', n: '' },
          { t: 'SE = 18 ÷ 6 = 3.', ok: true, n: '' },
          { t: 'The SE is 0.5, 6 or 18.', ok: false, n: '0.5 = 18 ÷ 36 divides by n, not √n. 6 is √n only. 18 is σ itself.' },
          { t: 'Answer: <b>3</b>.', n: '' },
        ] },
      { q: 'A binomial distribution has n = 20 and p = 0.3. What is its variance?', opts: ['4.2', '6', '14', '2.05'], ans: 0, trap: 1,
        trapWhy: '6 = np is the mean, not the variance.',
        work: [
          { t: 'q = 1 − p = 0.7.', n: '' },
          { t: 'Mean = np = 20 × 0.3 = 6.', n: 'This is the trap value.' },
          { t: 'Variance = npq = 6 × 0.7 = 4.2.', ok: true, n: '' },
          { t: 'SD = √4.2 ≈ 2.05.', n: 'The SD is another trap.' },
          { t: 'The variance is 14.', ok: false, n: '14 = nq = 20 × 0.7. The variance needs p as well.' },
          { t: 'Answer: <b>4.2</b>.', n: '' },
        ] },
      { q: 'In a normal distribution, what proportion of cases lies at z = +2 or above?', opts: ['0.0228', '0.4772', '0.9772', '0.0456'], ans: 0, trap: 1,
        trapWhy: '0.4772 is the area from 0 to +2, the part BELOW +2 on the right half.',
        work: [
          { t: 'The right half of the curve is 0.5.', n: '' },
          { t: 'From 0 to +2 is 0.4772.', n: '' },
          { t: 'Above +2 = 0.5 − 0.4772 = 0.0228.', ok: true, n: '' },
          { t: '0.0456 is the answer.', ok: false, n: 'That is both tails together. The question asks for one tail.' },
          { t: '0.4772 or 0.9772 is the answer.', ok: false, n: '0.4772 is 0 to +2. 0.9772 is all the area below +2.' },
          { t: 'Answer: <b>0.0228</b>.', n: '' },
        ], w: { type: 'rqcurve', sets: [[2, Infinity], [0, 2], [-2, 2]] } },
      { q: 'Arrange these from the lowest to the highest value:\n\nA. Third decile (D₃)  \nB. First quartile (Q₁)  \nC. 60th percentile (P₆₀)  \nD. Median  \nE. Third quartile (Q₃)',
        opts: ['B, A, D, C, E', 'A, B, D, C, E', 'B, A, C, D, E', 'A, B, C, D, E'], ans: 0, trap: 1,
        trapWhy: 'This option puts D₃ before Q₁. But D₃ = P₃₀, which is above Q₁ = P₂₅.',
        work: [
          { t: 'Convert each one to a percentile.', n: '' },
          { t: 'Q₁ = P₂₅. D₃ = P₃₀. Median = P₅₀. P₆₀. Q₃ = P₇₅.', n: '' },
          { t: '25 < 30 < 50 < 60 < 75.', ok: true, n: 'So Q₁ comes before D₃, and the median before P₆₀. This removes the other three options.' },
          { t: 'Answer: <b>B, A, D, C, E</b>.', n: '' },
        ] },
      { q: 'Twenty students take a test before and after a course. The researcher uses a paired t-test. How many degrees of freedom does the test have?', opts: ['19', '38', '20', '18'], ans: 0, trap: 1,
        trapWhy: '38 = 20 + 20 − 2 is the formula for two INDEPENDENT groups. Here the same students give pairs of scores.',
        work: [
          { t: 'Before and after on the same students → paired data.', n: '' },
          { t: 'Paired t: df = n − 1, where n = number of pairs.', n: '' },
          { t: 'df = 20 − 1 = 19.', ok: true, n: '' },
          { t: 'The df is 38, 20 or 18.', ok: false, n: '38 = 20 + 20 − 2 is for two independent groups. 20 is n itself. 18 = n − 2.' },
          { t: 'Answer: <b>19</b>.', n: '' },
        ] },
      { q: 'A new teaching method really does improve scores. But the researcher\'s test fails to reject the null hypothesis of "no effect". This is:', opts: ['A Type II error', 'A Type I error', 'A correct decision', 'The power of the test'], ans: 0, trap: 1,
        trapWhy: 'A Type I error is the opposite case: rejecting H₀ when it is true.',
        work: [
          { t: 'The truth: the method works, so H₀ is false.', n: '' },
          { t: 'The decision: H₀ is kept (accepted).', n: '' },
          { t: 'Accepting a false H₀ = Type II error (β).', ok: true, n: '' },
          { t: 'This is a Type I error.', ok: false, n: 'A Type I error rejects a true H₀. Here H₀ is false and kept.' },
          { t: 'This is a correct decision, shown by the power.', ok: false, n: 'The correct decision is to reject a false H₀. Its probability is the power, 1 − β.' },
          { t: 'Answer: <b>a Type II error</b>.', n: '' },
        ] },
      { q: 'The covariance of x and y is 21. σₓ = 5 and σᵧ = 7. What is Pearson\'s r?', opts: ['0.6', '1.67', '0.35', '4.2'], ans: 0, trap: 1,
        trapWhy: '1.67 = 35 ÷ 21 turns the formula upside down. Also, r can never be more than +1.',
        work: [
          { t: 'r = cov(x, y) ÷ (σₓσᵧ).', n: '' },
          { t: 'σₓσᵧ = 5 × 7 = 35.', n: '' },
          { t: 'r = 21 ÷ 35 = 0.6.', ok: true, n: '' },
          { t: '1.67 or 4.2 can be a value of r.', ok: false, n: 'r lies between −1 and +1, so both are impossible.' },
          { t: 'r = 0.35.', ok: false, n: '35 is the divisor, not the answer. 21 ÷ 35 = 0.6.' },
          { t: 'Answer: <b>0.6</b>.', n: '' },
        ] },
      { q: 'For a set of data, n = 4, Σx = 40 and Σx² = 436. What is the coefficient of variation?', opts: ['30%', '90%', '3%', '10%'], ans: 0, trap: 1,
        trapWhy: '90% uses the variance (9) in place of σ (3). Take the square root first.',
        work: [
          { t: 'Mean = 40 ÷ 4 = 10.', n: '' },
          { t: 'Σx² ÷ n = 436 ÷ 4 = 109.', n: '' },
          { t: 'Variance = 109 − 10² = 9.', n: '' },
          { t: 'σ = √9 = 3.', n: '' },
          { t: 'CV = 3 ÷ 10 × 100 = 30%.', ok: true, n: '' },
          { t: 'CV = 90%, 3% or 10%.', ok: false, n: '90% puts the variance (9) in place of σ. 3 is σ and 10 is the mean; neither is the CV.' },
          { t: 'Answer: <b>30%</b>.', n: '' },
        ] },
    ],
    sheet: [
      ['Scales', 'Nominal (labels; mode, χ²) < ordinal (order; median) < interval (equal gaps, no true zero) < ratio (true zero; CV). Memory aid: NOIR.'],
      ['Interval vs ratio', 'Interval: °C, date or year of birth, time of day, IQ, test marks. Ratio: weight, height, age, salary, kelvin, kWh.'],
      ['Variables', 'Discrete = counts; marks with negative marking (steps of 0.25) are discrete as a variable but interval as a scale. Continuous = height, weight, time. Operationalise so that others CAN replicate.'],
      ['Sampling', 'Probability: simple random (lottery), systematic (k = N ÷ n), stratified, cluster, multi-stage. Non-probability: convenience, purposive, quota, snowball (maximum bias).'],
      ['Sampling error', 'Falls as n rises; rises with heterogeneity. Parameter = population; statistic = sample. n = z²pq ÷ e² ≈ 384 (p = 0.5, 95%, ±5%).'],
      ['Hypothesis', 'You test only H₀; reject H₀ → accept H₁. Type I = reject a true H₀ (α); Type II = accept a false H₀ (β). Directional → one-tailed.'],
      ['p-value', 'P(results this extreme | H₀ true). p < 0.05 → reject. Convert "0.25 of 4%" = 0.01. Smaller p = more significant, whatever r is.'],
      ['Normal curve', '0.3413 / 0.4772 / 0.4987; ±1σ 68.26%, ±2σ 95.44%, ±3σ 99.73%; ±1.96 = 95%, ±2.58 = 99%. Positive skew = tail right = difficult test.'],
      ['Formulas', 'Variance = Σx² ÷ N − x̄². CV = σ ÷ x̄ × 100. SE = σ ÷ √n. Binomial np, npq. r = cov ÷ σₓσᵧ. R² = 1 − RSS ÷ TSS.'],
      ['Tests', 't (2 means; paired df n − 1), F/ANOVA (3+ means; two df). Non-parametric: χ², U, H, Wilcoxon, sign, run, Spearman, Kendall. Bartlett = equal variances.'],
    ],
  });
})();
