/* Learn chapter: Induction, analogy and Venn diagrams (Unit 6) */
(() => {
  const AR = [
    'Both A and R are true, and R is the correct explanation of A',
    'Both A and R are true, but R is NOT the correct explanation of A',
    'A is true, but R is false',
    'A is false, but R is true',
  ];

  /* Venn pictures. A region is a bit mask: circle i sets bit i (S = 1, P = 2, M = 4; 0 = outside all).
     lrProp: two circles S and P; tap A, E, I or O to see its Boolean diagram.
     lrVenn: three circles S, P, M; step through the Venn test of a syllogism. Tap any region to read it. */
  let uid = 0;
  const G2 = { W: 300, H: 170, C: [[120, 92, 62], [180, 92, 62]], T: [[52, 26, 'middle'], [248, 26, 'middle']] };
  const G3 = { W: 320, H: 284, C: [[122, 176, 72], [198, 176, 72], [160, 112, 72]], T: [[10, 272, 'start'], [310, 272, 'end'], [160, 28, 'middle']] };
  const memo = new Map();
  const ins = (g, x, y, i) => g.C[i][2] - Math.hypot(x - g.C[i][0], y - g.C[i][1]);
  const regionAt = (g, x, y) => g.C.reduce((k, _, i) => k | (ins(g, x, y, i) > 0 ? 1 << i : 0), 0);
  const spot = (g, k) => { // the point deepest inside region k
    const key = g.W + 's' + k; if (memo.has(key)) return memo.get(key);
    let best = -1e9, p = [0, 0];
    for (let x = 8; x <= g.W - 8; x += 2) for (let y = 8; y <= g.H - 8; y += 2) {
      let m = Math.min(x, g.W - x, y, g.H - y);
      g.C.forEach((_, i) => { const d = ins(g, x, y, i); m = Math.min(m, (k >> i) & 1 ? d : -d); });
      if (m > best) { best = m; p = [x, y]; }
    }
    memo.set(key, p); return p;
  };
  const onLine = (g, k, z) => { // a point on circle z, between region k and its twin across that circle
    const key = g.W + 'l' + k + '/' + z; if (memo.has(key)) return memo.get(key);
    const [cx, cy, r] = g.C[z]; let best = -1e9, p = [cx, cy];
    for (let a = 0; a < 360; a++) {
      const x = cx + r * Math.cos((a * Math.PI) / 180), y = cy + r * Math.sin((a * Math.PI) / 180);
      let m = 1e9;
      g.C.forEach((_, i) => { if (i !== z) { const d = ins(g, x, y, i); m = Math.min(m, (k >> i) & 1 ? d : -d); } });
      if (m > best) { best = m; p = [x, y]; }
    }
    memo.set(key, p); return p;
  };
  const pic = (g, names, st, pick) => {
    const id = 'lnlv' + ++uid, n = g.C.length, box = `x="2" y="2" width="${g.W - 4}" height="${g.H - 4}"`;
    const defs = g.C.map(([x, y, r], i) => `<clipPath id="${id}c${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>
      <mask id="${id}m${i}"><rect ${box} fill="#fff"/><circle cx="${x}" cy="${y}" r="${r}" fill="#000"/></mask>`).join('');
    const reg = (k, cls) => {
      let s = `<rect ${box} class="${cls}"${cls === 'sh' ? ` fill="url(#${id}h)"` : ''}/>`;
      for (let i = 0; i < n; i++) s = (k >> i) & 1 ? `<g clip-path="url(#${id}c${i})">${s}</g>` : `<g mask="url(#${id}m${i})">${s}</g>`;
      return s;
    };
    const xm = ([x, y]) => `<path class="xm" d="M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}"/>`;
    return `<svg class="ln-lv-svg" viewBox="0 0 ${g.W} ${g.H}" role="img" aria-label="Venn diagram of ${names.map(esc).join(', ')}"><defs>${defs}
      <pattern id="${id}h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" class="hb"/><line x1="1" y1="0" x2="1" y2="7" class="hl"/></pattern></defs>
      <rect ${box} rx="12" class="u"/>${(st.tg || []).map((k) => reg(k, 'tg')).join('')}${pick != null ? reg(pick, 'pk') : ''}
      ${[...st.sh].map((k) => reg(k, 'sh')).join('')}
      ${g.C.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" class="c c${i}"/>`).join('')}
      ${g.T.map(([x, y, a], i) => `<text x="${x}" y="${y}" text-anchor="${a}" class="t t${i}">${esc(names[i])}</text>`).join('')}
      ${st.xs.map((x) => xm(x.z < 0 ? spot(g, x.k) : onLine(g, x.k, x.z))).join('')}</svg>`;
  };
  const where = (names, k) => {
    const a = names.filter((_, i) => (k >> i) & 1), b = names.filter((_, i) => !((k >> i) & 1));
    if (!a.length) return `outside ${names.length === 2 ? 'both circles' : 'all three circles'}`;
    return `in ${a.join(' and ')}${b.length ? `, not in ${b.join(' or ')}` : ''}`;
  };
  const tapLine = (names, st, k) => {
    const on = st.xs.some((x) => x.z < 0 && x.k === k), edge = st.xs.some((x) => x.z >= 0 && (x.k === k || (x.k ^ (1 << x.z)) === k));
    return `<b>This region:</b> ${esc(where(names, k))}. ${st.sh.has(k) ? 'It is shaded, so it is empty.'
      : on ? 'It has an x, so at least one member is here.'
        : edge ? 'An x sits on its edge: the member may be here or next door.' : 'It is blank: the premises say nothing about it.'}`;
  };
  const onTap = (root, g, fn) => {
    const s = root.querySelector('.ln-lv-svg'); if (!s) return;
    s.onclick = (e) => { const r = s.getBoundingClientRect(); fn(regionAt(g, ((e.clientX - r.left) * g.W) / r.width, ((e.clientY - r.top) * g.H) / r.height)); };
  };
  const KEY = (tg) => `<div class="ln-lv-key"><span><i class="sh"></i>shaded = empty</span><span><b>x</b>= at least one</span>${tg ? '<span><i class="tg"></i>where the conclusion must show</span>' : ''}</div>`;

  const PROP = {
    A: { f: 'All S are P', b: 'S<span class="ln-lv-ov">P</span> = 0', d: 'Shade the part of S outside P. Shading means empty: no S is outside P. It does not say that any S exists.' },
    E: { f: 'No S are P', b: 'SP = 0', d: 'Shade the overlap. Nothing is both S and P.' },
    I: { f: 'Some S are P', b: 'SP ≠ 0', d: 'Put an x in the overlap. At least one S is P.' },
    O: { f: 'Some S are not P', b: 'S<span class="ln-lv-ov">P</span> ≠ 0', d: 'Put an x in S, outside P. At least one S is not P.' },
  };
  LW.lrProp = function (root, o) {
    let q = o.at || 'A', pick = null;
    const names = ['S', 'P'];
    const draw = () => {
      const k = q === 'A' || q === 'O' ? 1 : 3;
      const st = { sh: new Set(q === 'A' || q === 'E' ? [k] : []), xs: q === 'I' || q === 'O' ? [{ k, z: -1 }] : [] };
      root.innerHTML = `<div class="ln-lv"><div class="ln-seg">${'AEIO'.split('').map((x) => `<button type="button" data-q="${x}" class="${x === q ? 'on' : ''}">${x}</button>`).join('')}</div>
        <div class="ln-lv-pic sm">${pic(G2, names, st, pick)}</div>${KEY(false)}
        <div class="ln-formula"><b>${q}: ${PROP[q].f}</b> · Boolean: ${PROP[q].b}</div>
        <p class="ln-res">${PROP[q].d}</p>
        <p class="ln-lv-tap">${pick != null ? tapLine(names, st, pick) : 'Tap a region to read it. Two circles make 4 regions, counting the outside.'}</p></div>`;
      root.querySelectorAll('[data-q]').forEach((b) => (b.onclick = () => { q = b.dataset.q; draw(); }));
      onTap(root, G2, (r) => { pick = r; draw(); });
    };
    draw();
  };

  const BIT = { S: 1, P: 2, M: 4 };
  const SENT = { A: (s, p) => `All ${s} are ${p}`, E: (s, p) => `No ${s} are ${p}`, I: (s, p) => `Some ${s} are ${p}`, O: (s, p) => `Some ${s} are not ${p}` };
  const isU = (q) => q === 'A' || q === 'E';
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const target = (q, s, p) => [1, 2, 3, 4, 5, 6, 7].filter((k) => (k & BIT[s]) && (q === 'A' || q === 'O' ? !(k & BIT[p]) : k & BIT[p]));
  const area = (q, s, p) => (q === 'A' || q === 'O' ? `the part of ${s} outside ${p}` : `the overlap of ${s} and ${p}`);
  // the stages of a Venn test: blank circles, each premise (universal first), then the reading of the conclusion
  const stages = (f) => {
    const w = (t) => f.w[t], W = (t) => cap(f.w[t]);
    const sh = new Set(), xs = [];
    const L = (t) => (W(t) === t ? t : `${W(t)} (${t})`);
    const out = [{ sh: new Set(), xs: [], say: `Draw three overlapping circles. Lower left: ${L('S')}, the subject of the conclusion. Lower right: ${L('P')}, its predicate. On top: ${L('M')}, the middle term. They make 8 regions, counting the outside.` }];
    const order = f.prem.map((_, i) => i).sort((a, b) => isU(f.prem[b][0]) - isU(f.prem[a][0]));
    order.forEach((pi, n) => {
      const [q, s, p] = f.prem[pi], T = target(q, s, p);
      let say = `${n ? 'Next' : 'First'}, premise ${pi + 1}: "${SENT[q](w(s), w(p))}". `;
      if (!n && pi > 0) say += 'It is universal, so it goes first. ';
      if (isU(q)) {
        T.forEach((k) => sh.add(k));
        say += q === 'A' ? `So no member of ${W(s)} is outside ${W(p)}. Shade that part: shading means empty.` : `So nothing is in both ${W(s)} and ${W(p)}. Shade the overlap: shading means empty.`;
      } else {
        const open = T.filter((k) => !sh.has(k));
        say += q === 'I' ? `So at least one member of ${W(s)} is in ${W(p)}. ` : `So at least one member of ${W(s)} is outside ${W(p)}. `;
        if (open.length === 1) { xs.push({ k: open[0], z: -1 }); say += 'That area has two parts, and one is already shaded (empty). So the x goes in the other part.'; }
        else if (open.length === 2) {
          const z = Math.log2(open[0] ^ open[1]), Z = W('SPM'[z]);
          xs.push({ k: open[0], z });
          say += `That area has two parts, cut by the ${Z} circle. Neither part is shaded, so the x goes on the ${Z} line. We do not know which side it is on.`;
        } else say += 'Every part of that area is already shaded, so the premises clash.';
      }
      out.push({ sh: new Set(sh), xs: xs.slice(), say });
    });
    const [q, s, p] = f.con, T = target(q, s, p);
    let ok, say = `Conclusion: "${SENT[q](w(s), w(p))}". Do not draw it. Look at the picture. `;
    if (isU(q)) {
      ok = T.every((k) => sh.has(k));
      say += `It needs ${area(q, W(s), W(p))} to be all shaded. ${ok ? 'It is all shaded.' : 'One part of it is still open.'}`;
    } else {
      ok = xs.some((x) => T.includes(x.k) && (x.z < 0 || T.includes(x.k ^ (1 << x.z))));
      const near = xs.some((x) => T.includes(x.k) || (x.z >= 0 && T.includes(x.k ^ (1 << x.z))));
      say += `It needs an x wholly inside ${area(q, W(s), W(p))}. ${ok ? 'There is one.' : near ? 'The only x there sits on a line, so it may be on the other side.' : 'No x is there.'}`;
    }
    say += ok ? ' So the syllogism is <b>valid</b>.' : ' The premises do not force the conclusion, so the syllogism is <b>invalid</b>.';
    if (f.note) say += ' ' + f.note;
    out.push({ sh: new Set(sh), xs: xs.slice(), tg: T, say });
    return out;
  };
  LW.lrVenn = function (root, o) {
    let fi = o.at || 0, si = o.step || 0, pick = null;
    const draw = () => {
      const f = o.forms[fi], S = stages(f), st = S[Math.min(si, S.length - 1)], names = ['S', 'P', 'M'].map((t) => cap(f.w[t]));
      root.innerHTML = `<div class="ln-lv">
        ${o.forms.length > 1 ? `<div class="ln-seg">${o.forms.map((x, i) => `<button type="button" data-f="${i}" class="${i === fi ? 'on' : ''}">${x.k}</button>`).join('')}</div>` : ''}
        <div class="ln-lv-arg">${f.prem.map((p, i) => `<span>${i + 1}. ${esc(SENT[p[0]](f.w[p[1]], f.w[p[2]]))}.</span>`).join('')}<span class="c">So: ${esc(SENT[f.con[0]](f.w[f.con[1]], f.w[f.con[2]]))}.</span></div>
        <div class="ln-lv-pic">${pic(G3, names, st, pick)}</div>${KEY(st.tg)}
        <div class="ln-lv-nav"><button type="button" class="bk" ${si ? '' : 'disabled'}>Back</button><span>Step ${si + 1} of ${S.length}</span><button type="button" class="nx" ${si < S.length - 1 ? '' : 'disabled'}>Next step</button></div>
        <p class="ln-res">${st.say}</p>
        <p class="ln-lv-tap">${pick != null ? tapLine(names, st, pick) : 'Tap any region of the picture to read it.'}</p></div>`;
      root.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { fi = +b.dataset.f; si = 0; pick = null; draw(); }));
      root.querySelector('.bk').onclick = () => { if (si) { si--; draw(); } };
      root.querySelector('.nx').onclick = () => { if (si < S.length - 1) { si++; draw(); } };
      onTap(root, G3, (r) => { pick = r; draw(); });
    };
    draw();
  };

  const FORMS = [
    { k: 'AAA-1', w: { S: 'kittens', P: 'mammals', M: 'cats' }, prem: [['A', 'M', 'P'], ['A', 'S', 'M']], con: ['A', 'S', 'P'], note: 'This form is called Barbara.' },
    { k: 'AII-1', w: { S: 'teachers', P: 'dreamers', M: 'poets' }, prem: [['A', 'M', 'P'], ['I', 'S', 'M']], con: ['I', 'S', 'P'] },
    { k: 'IAI-3', w: { S: 'readers', P: 'artists', M: 'students' }, prem: [['I', 'M', 'P'], ['A', 'M', 'S']], con: ['I', 'S', 'P'], note: 'The universal premise came second, but we drew it first.' },
    { k: 'EIO-1', w: { S: 'pets', P: 'mammals', M: 'fish' }, prem: [['E', 'M', 'P'], ['I', 'S', 'M']], con: ['O', 'S', 'P'] },
    { k: 'AAA-2', w: { S: 'cats', P: 'dogs', M: 'animals' }, prem: [['A', 'P', 'M'], ['A', 'S', 'M']], con: ['A', 'S', 'P'], note: 'Here both premises are true and the conclusion is false, which proves the form invalid (the middle term is undistributed).' },
    { k: 'AII-2', w: { S: 'singers', P: 'poets', M: 'dreamers' }, prem: [['A', 'P', 'M'], ['I', 'S', 'M']], con: ['I', 'S', 'P'] },
  ];
  const BIRDS = { k: 'OAO-3', w: { S: 'feathered animals', P: 'things that fly', M: 'birds' }, prem: [['O', 'M', 'P'], ['A', 'M', 'S']], con: ['O', 'S', 'P'] };
  const LETTERS = { k: 'AAA-2', w: { S: 'S', P: 'P', M: 'M' }, prem: [['A', 'P', 'M'], ['A', 'S', 'M']], con: ['A', 'S', 'P'] };

  const MATCH_DI = { type: 'match', lt: 'Deductive', rt: 'Inductive',
    left: ['Premises entail the conclusion: it follows necessarily', 'Valid or invalid, with no degrees', 'Sound = valid + all premises true', 'Conclusion claims nothing beyond the premises', 'Based on seeing logical relations (form)', 'Traditional view: universal → particular'],
    right: ['Premises support it without entailing it: only probable', 'Strong or weak, by degrees', 'Cogent = strong + all premises true', 'Conclusion goes beyond the premises: new facts', 'Based on observation, experiment and causal relations', 'Traditional view: particular → universal'] };
  const SORT_VALID = { type: 'sort', buckets: ['Possible', 'Impossible'], ask: 'Can such an argument exist?', items: [
    { t: 'Valid; all premises true; conclusion true', b: 0, why: 'This is a sound argument.' },
    { t: 'Valid; all premises true; conclusion false', b: 1, why: 'Validity rules out exactly this mix. Any argument with this mix is invalid.' },
    { t: 'Valid; a premise false; conclusion true', b: 0, why: 'A valid form can lead from a false premise to a true conclusion.' },
    { t: 'Valid; premises false; conclusion false', b: 0, why: '"All cats are dogs; all dogs are birds; so all cats are birds." The form is valid. Every statement is false.' },
    { t: 'Invalid; all premises true; conclusion true', b: 0, why: 'A true conclusion does not make the form valid.' },
    { t: 'Sound; conclusion false', b: 1, why: 'Sound = valid + all premises true. Then the conclusion must be true.' },
    { t: 'Cogent (inductive); conclusion false', b: 0, why: 'Strong induction from true premises makes the conclusion probable, not certain.' },
  ] };
  const SORT_STRENGTH = { type: 'sort', buckets: ['Stronger', 'Weaker', 'No change'], ask: 'What does the change do to the argument?', items: [
    { t: 'He had bought ten pairs before, not three.', b: 0, why: 'More instances in the premises (Copi\'s criterion 1).' },
    { t: 'The old pairs were for running, for the office and for rain, and all lasted.', b: 0, why: 'More variety among the instances (criterion 2).' },
    { t: 'The new pair has the same sole, leather and factory as the old pairs.', b: 0, why: 'More respects of similarity, and they are relevant (criteria 3 and 4).' },
    { t: 'All the pairs have the same colour.', b: 2, why: 'Colour has nothing to do with how long a shoe lasts. Relevance is the most important criterion.' },
    { t: 'The new pair has a cheaper sole than the old ones.', b: 1, why: 'A relevant difference: a disanalogy (criterion 5).' },
    { t: 'The conclusion becomes "at least one year".', b: 0, why: 'A more modest claim on the same premises is stronger (criterion 6).' },
    { t: 'The conclusion becomes "at least four years".', b: 1, why: 'A bolder claim on the same premises is weaker.' },
  ] };
  const MATCH_MILL = { type: 'match', lt: 'Mill\'s method', rt: 'Case',
    left: ['Agreement', 'Difference', 'Joint method', 'Residues', 'Concomitant variation'],
    right: ['Five guests fell ill. The only dish all five ate was the fish.', 'Two pots get the same soil, water and light. Only one gets fertiliser, and only that one flowers.', 'All who fell ill ate the fish. Of those who stayed well, no one ate it.', 'A loaded truck weighs 12 tonnes. The empty truck weighs 8 tonnes. So the load accounts for the other 4.', 'The more hours a fan runs, the higher the electricity bill.'] };
  const COPI = { type: 'steps', items: [
    { k: 'Problem', t: '1. Identify the problem', d: 'Inquiry starts when something needs an explanation.' },
    { k: 'Guess', t: '2. Devise preliminary hypotheses', d: 'Rough first guesses. They tell you which facts to look for.' },
    { k: 'Facts', t: '3. Collect additional facts', d: 'Gather the facts that the first guesses point to.' },
    { k: 'Hypothesis', t: '4. Formulate the explanatory hypothesis', d: 'Now frame the hypothesis that explains all the facts.' },
    { k: 'Deduce', t: '5. Deduce further consequences', d: 'Ask: if the hypothesis is true, what else must happen?' },
    { k: 'Test', t: '6. Test the consequences', d: 'Check those predictions by observation or experiment.' },
    { k: 'Apply', t: '7. Apply the theory', d: 'Use the tested theory to solve problems.', tag: 'last', tagc: 'green' },
  ] };

  learnAdd({
    id: 'lr-induction', title: "Induction, analogy and Venn diagrams", minutes: 40, css: true,
    blurb: "Deductive and inductive reasoning, analogies, testing validity with Venn diagrams.",
    notes: { file: '06-logical-reasoning', sections: ["Deductive and inductive reasoning", "Analogies", "Venn diagrams: testing validity", "Induction: methods, kinds and steps", "Venn and Euler diagrams"] },
    ideas: [
      {
        id: 'two-kinds', title: 'Deduction and induction', line: 'Deduction claims the conclusion is <em>certain</em>. Induction claims it is only <em>probable</em>.',
        say: 'In a deductive argument, the premises entail the conclusion: if they are true, it must be true. In an inductive argument, the premises support the conclusion but do not entail it. Induction presupposes the uniformity of nature: new cases will be like the observed ones.',
        preview: MATCH_DI,
        screens: [
          { kind: 'explore', h: 'Match each deductive feature with its inductive partner.', say: 'Tap a feature on the left, then its partner on the right. Each pair is one exam fact.', w: MATCH_DI },
          { kind: 'check', h: 'A doctor has seen 200 patients with a skin rash get better with one cream. She expects the next patient to get better too. Which statement fits her reasoning?',
            opts: ['Its conclusion is only probable', 'Its conclusion follows with logical necessity', 'It is either valid or invalid', 'Its conclusion claims nothing beyond the premises'], ans: 0, trap: 2,
            trapWhy: '"Valid" sounds like "good reasoning". But valid and invalid apply only to deductive arguments. A good inductive argument is called strong.',
            work: [
              { t: 'She moves from 200 observed cases to a new case.', n: 'From observation to a new claim: this is induction.' },
              { t: 'Her conclusion follows with logical necessity.', ok: false, n: 'The next patient may not get better. The premises do not entail it.' },
              { t: 'Her argument is either valid or invalid.', ok: false, n: 'Inductive arguments are strong or weak, by degrees.' },
              { t: 'Her conclusion claims nothing beyond the premises.', ok: false, n: 'It claims something about a patient she has not seen.' },
              { t: 'Her conclusion is only probable.', ok: true, n: 'Many cases make it likely, not certain.' },
              { t: 'Answer: <b>its conclusion is only probable</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Hurley\'s kinds of argument.', say: 'Put each kind in its group. Memory aid: deduction works from rules and forms (maths, definitions, syllogisms). Induction works from experience (signs, causes, past cases, experts).',
            w: { type: 'sort', buckets: ['Deductive', 'Inductive'], ask: 'Which group does Hurley put it in?', items: [
              { t: 'Argument based on mathematics', b: 0, why: 'A result worked out by the rules of arithmetic or geometry follows necessarily.' },
              { t: 'Argument from definition', b: 0, why: 'The conclusion follows from what a word means.' },
              { t: 'Categorical syllogism', b: 0, why: 'Two premises with "all", "no" or "some". The conclusion follows by form.' },
              { t: 'Hypothetical syllogism', b: 0, why: '"If p then q; if q then r; so if p then r." It follows by form.' },
              { t: 'Disjunctive syllogism', b: 0, why: '"Either p or q; not p; so q." It follows by form.' },
              { t: 'Prediction', b: 1, why: 'The future may differ from the past.' },
              { t: 'Argument from analogy', b: 1, why: 'Two things alike in some ways may still differ in the next way.' },
              { t: 'Generalisation', b: 1, why: 'From a sample to the whole class: only probable.' },
              { t: 'Argument from authority', b: 1, why: 'An expert can be wrong. It sounds certain, but it is inductive.' },
              { t: 'Argument based on signs', b: 1, why: 'A sign or a symptom can mislead.' },
              { t: 'Causal inference', b: 1, why: 'From cause to effect, or effect to cause: only probable.' },
            ] } },
          { kind: 'check', h: 'In Hurley\'s list, which kind of argument is deductive?', opts: ['Argument from definition', 'Argument from authority', 'Argument based on signs', 'Causal inference'], ans: 0, trap: 1,
            trapWhy: 'An expert\'s word feels certain. But an expert can be wrong, so the conclusion is only probable. Hurley lists it as inductive.',
            work: [
              { t: 'Argument from authority is deductive.', ok: false, n: 'Experts can be wrong. It is inductive.' },
              { t: 'Argument based on signs is deductive.', ok: false, n: 'A sign can mislead. It is inductive.' },
              { t: 'Causal inference is deductive.', ok: false, n: 'Cause and effect give only probability. It is inductive.' },
              { t: 'Argument from definition is deductive.', ok: true, n: 'The conclusion follows from the meaning of a word.' },
              { t: 'Answer: <b>argument from definition</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Deductive: premises entail; necessary; nothing new; valid or invalid; sound = valid + all premises true.',
            'Inductive: support without entailing; probable; new facts; strong or weak; cogent = strong + all premises true.',
            'Induction presupposes the uniformity of nature (and the law of causation). For "new knowledge of facts", choose induction.',
            'Traditional direction: deduction universal → particular; induction particular → universal.',
            'Hurley: maths, definition and three syllogisms are deductive. Prediction, analogy, generalisation, authority, signs and causal inference are inductive.'] },
        ],
      },
      {
        id: 'validity', title: 'Validity, truth and soundness', line: '<em>Truth</em> belongs to statements. <em>Validity</em> belongs to arguments.',
        say: 'An argument is valid when true premises would force a true conclusion. So only one mix proves an argument invalid: all premises true and the conclusion false. A sound argument is valid and has all true premises.',
        preview: { type: 'sort', buckets: ['Possible', 'Impossible'], ask: 'Can such an argument exist?', items: SORT_VALID.items.filter((_, i) => [1, 3, 5, 6].includes(i)) },
        screens: [
          { kind: 'explore', h: 'Possible or impossible?', say: 'Each row describes an argument. Can such an argument exist? Tap your answer.', w: SORT_VALID },
          { kind: 'check', h: 'A deductive argument has only true premises, but its conclusion is false. What can you say for certain?',
            opts: ['The argument is invalid', 'The argument is valid but unsound', 'The argument is sound', 'Nothing, until you check its form'], ans: 0, trap: 1,
            trapWhy: '"Unsound" is right, but "valid" is not. A valid argument with true premises cannot have a false conclusion.',
            work: [
              { t: 'Valid means: true premises force a true conclusion.', n: 'So a valid argument never has true premises and a false conclusion.' },
              { t: 'This argument is valid but unsound.', ok: false, n: 'It cannot be valid: its premises are true and its conclusion is false.' },
              { t: 'This argument is sound.', ok: false, n: 'Sound needs validity first.' },
              { t: 'We must check the form before we can say anything.', ok: false, n: 'No need. This mix of truth values settles it.' },
              { t: 'This argument is invalid.', ok: true, n: 'It is the only mix that proves invalidity.' },
              { t: 'Answer: <b>the argument is invalid</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Four steps to judge a deductive argument.', say: 'Step through them. The form comes first, then the facts.', w: { type: 'steps', items: [
            { k: 'Identify', t: 'Identify the premises and the conclusion', d: 'Find the claim (conclusion) and the reasons for it (premises). Words such as "so" and "because" help.' },
            { k: 'Structure', t: 'Test the logical structure', d: 'Ask: if the premises were true, must the conclusion be true? Yes: valid. No: invalid.' },
            { k: 'Truth', t: 'Assess the truth of the premises', d: 'Now check each premise against the facts.' },
            { k: 'Soundness', t: 'Determine soundness', d: 'Valid + all premises true = sound. If either test fails, the argument is unsound.', tag: 'last', tagc: 'green' },
          ] } },
          { kind: 'check', h: 'Which of these can correctly be called true or false?', opts: ['A single statement', 'A valid argument', 'A categorical syllogism', 'A strong inductive argument'], ans: 0, trap: 1,
            trapWhy: 'In daily talk people say "a true argument". In logic, an argument is valid or invalid (or strong or weak). Only statements are true or false.',
            work: [
              { t: 'Truth and falsity belong to statements (propositions).', n: 'A statement says something about the world.' },
              { t: 'A valid argument can be true or false.', ok: false, n: 'Arguments are valid or invalid, not true or false.' },
              { t: 'A categorical syllogism can be true or false.', ok: false, n: 'It is an argument, so it is valid or invalid.' },
              { t: 'A strong inductive argument can be true or false.', ok: false, n: 'Inductive arguments are strong or weak.' },
              { t: 'A single statement can be true or false.', ok: true, n: 'And a single statement is never valid or invalid.' },
              { t: 'Answer: <b>a single statement</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Only true premises + a false conclusion proves an argument invalid.',
            'A valid argument may have false premises and a false conclusion. An invalid one may have true premises and a true conclusion.',
            'Sound = valid + all premises true, so its conclusion is always true. A true conclusion alone does not make an argument valid or sound.',
            'Truth is for statements; validity is for arguments. No argument is "almost valid".',
            'Judge it: identify premises and conclusion → test the structure → assess the premises → decide soundness.'] },
        ],
      },
      {
        id: 'analogy', title: 'Arguments by analogy', line: 'An analogy argues: <em>a and b are alike, so b probably has what a has</em>.',
        say: 'An argument by analogy says: a and b share features P and Q; a also has R; so b probably has R. Its conclusion is never more than probable. Not every analogy is an argument: a metaphor only describes.',
        preview: { type: 'sort', buckets: ['Stronger', 'Weaker'], ask: 'What does the change do to an analogy?', items: [
          { t: 'More instances compared', b: 0, why: 'Copi\'s first criterion.' },
          { t: 'A relevant difference (disanalogy) found', b: 1, why: 'Disanalogies weaken the argument.' },
          { t: 'A more modest conclusion', b: 0, why: 'Less is claimed on the same evidence.' },
          { t: 'A bolder conclusion', b: 1, why: 'More is claimed on the same evidence.' },
        ] },
        screens: [
          { kind: 'explore', h: 'Argument, description, or no analogy?', say: 'Look for "like", "just as" and "in the same way". Then ask: does the passage try to prove something?', w: { type: 'sort', buckets: ['Argument', 'Description', 'No analogy'], ask: 'Does the passage argue by analogy, only describe by analogy, or use no analogy?', items: [
            { t: '"My phone is the same model, from the same batch, as yours. Yours has lasted five years, so mine will probably last as long."', b: 0, why: 'It compares two things to prove a claim about the second one.' },
            { t: '"The classroom was a beehive before the bell."', b: 1, why: 'It compares, but it proves nothing. It is a metaphor.' },
            { t: '"A school needs daily care, just as a garden does. A garden left alone fills with weeds, so a school left alone will decline too."', b: 0, why: '"Just as" plus a conclusion ("so ...") makes it an argument.' },
            { t: '"Her laugh is like a bell: clear and bright."', b: 1, why: 'A comparison that only describes.' },
            { t: '"All metals conduct electricity. Copper is a metal. So copper conducts electricity."', b: 2, why: 'A deductive argument. It compares nothing.' },
            { t: '"Water boils at 100 °C at sea level."', b: 2, why: 'One statement of fact: no comparison and no argument.' },
          ] } },
          { kind: 'check', h: 'Which passage contains an argument by analogy?',
            opts: ['"A rented house, like a borrowed book, should come back in the same condition. A borrowed book must be returned undamaged, so a rented house must be too."', '"The old library is a sleeping giant."', '"Every crow I have seen is black, so all crows are black."', '"If the bell rings, the class ends. The bell rang. So the class ended."'], ans: 0, trap: 1,
            trapWhy: 'It compares the library with a giant. But it proves nothing, so it is a descriptive analogy, not an argument.',
            work: [
              { t: 'An argument by analogy compares two things and draws a conclusion about one of them.', n: 'It needs both parts.' },
              { t: '"The old library is a sleeping giant" is an argument.', ok: false, n: 'It is a metaphor: a comparison with no conclusion.' },
              { t: '"Every crow I have seen is black ..." compares two things.', ok: false, n: 'It is a generalisation from cases. It is inductive, but it is not an analogy.' },
              { t: '"If the bell rings, the class ends ..." compares two things.', ok: false, n: 'It is a deductive form (modus ponens).' },
              { t: 'The rented-house passage is an argument by analogy.', ok: true, n: 'A house is compared with a book, and a conclusion follows ("so ...").' },
              { t: 'Answer: <b>the rented house and the borrowed book</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'What makes an analogy stronger?', say: 'The argument: "Ravi bought three pairs of Brand K shoes. Each pair lasted two years. So his new pair of Brand K will probably last two years." Change one thing at a time.', w: SORT_STRENGTH },
          { kind: 'check', h: 'Two students wear the same uniform and sit on the same bench. "So they will get the same marks," says a friend. Which fallacy is this?', opts: ['Weak analogy', 'Hasty generalisation', 'False cause', 'Begging the question'], ans: 0, trap: 1,
            trapWhy: 'Hasty generalisation draws a rule about a whole class from too few cases. Here two individuals are compared, so it is an analogy, and the shared features are irrelevant.',
            work: [
              { t: 'The friend compares two students and concludes something about their marks.', n: 'That is the shape of an analogy.' },
              { t: 'A uniform and a bench are relevant to marks.', ok: false, n: 'They have nothing to do with how well a student learns.' },
              { t: 'An analogy with irrelevant shared features is a weak analogy.', ok: true, n: '' },
              { t: 'The friend draws a rule about a whole class from a few cases.', ok: false, n: 'So it is not hasty generalisation.' },
              { t: 'The friend says that one event caused another.', ok: false, n: 'So it is not false cause.' },
              { t: 'The friend hides the conclusion in a premise.', ok: false, n: 'So it is not begging the question.' },
              { t: 'Answer: <b>weak analogy</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Analogy: a and b share P and Q; a has R; so b probably has R. Never more than probable: a "predictive conjecture".',
            'A metaphor is a descriptive analogy: it contains an analogy but no argument.',
            'Copi\'s criteria: number of instances, variety, number of similarities, relevance (most important), disanalogies (weaken), modesty of the conclusion (a smaller claim is stronger).',
            'Evaluate an analogy: source and target → common features → relevance of similarities → conclusion → strength.',
            'Weak analogy: the shared features are irrelevant to the conclusion.'] },
        ],
      },
      {
        id: 'methods', title: 'Methods of induction', line: 'Mill gave <em>five methods</em> to find a cause. Bacon named <em>four idols</em> that mislead the mind.',
        say: 'John Stuart Mill set out five methods of experimental inquiry in A System of Logic (1843). Francis Bacon named four idols, or false habits of mind, in Novum Organum (1620). Copi set out seven stages of scientific inquiry.',
        preview: { type: 'match', lt: 'Mill\'s method', rt: 'Idea', left: ['Agreement', 'Difference', 'Residues', 'Concomitant variation'], right: ['One factor common to all cases of the effect', 'One factor present with the effect, absent without it', 'Remove the known causes; the rest explains the remainder', 'Things that vary together are causally linked'] },
        screens: [
          { kind: 'explore', h: 'Match each of Mill\'s methods with a case.', say: 'Tap a method, then the case that uses it. Memory aid: "Agree, Differ, Join, Remove, Change".', w: MATCH_MILL },
          { kind: 'check', h: 'An astronomer removes the pull of every known planet from a planet\'s path. A small wobble is left. She looks for an unknown planet to explain it. Which method is she using?',
            opts: ['Method of residues', 'Method of concomitant variation', 'Joint method of agreement and difference', 'Method of difference'], ans: 0, trap: 1,
            trapWhy: 'The wobble is a change, so "variation" sounds right. But she does not watch two things vary together. She removes the known causes and explains what is left.',
            work: [
              { t: 'Residues: remove the known causes of the known parts of an effect. The rest needs another cause.', n: '' },
              { t: 'She removes the pull of the known planets.', n: 'These are the known causes of the known part.' },
              { t: 'A wobble is left, and she looks for its cause.', ok: true, n: 'The leftover part: this is residues.' },
              { t: 'She watches two quantities rise and fall together.', ok: false, n: 'So it is not concomitant variation.' },
              { t: 'She finds one factor present in every case with the effect and absent in every case without it.', ok: false, n: 'So it is not the joint method.' },
              { t: 'She compares two cases that differ in one factor.', ok: false, n: 'So it is not difference.' },
              { t: 'Answer: <b>method of residues</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Bacon\'s idols and Copi\'s tools.', say: 'Say the answer in your head, then tap the card. Memory aid for the idols: the Tribe is all of us, and the Cave is me alone. The Market is where we trade words. The Theatre is the stage of big systems.',
            w: { type: 'flip', cards: [
              { f: 'Idols of the tribe', b: 'Errors from human nature, shared by all people.' },
              { f: 'Idols of the cave', b: 'Errors of the individual: one person\'s own make-up.' },
              { f: 'Idols of the market place', b: 'Errors from language: the words people use with each other.' },
              { f: 'Idols of the theatre', b: 'Errors from systems and dogmas of philosophy.' },
              { f: 'Copi: a good hypothesis', b: 'Relevance, testability, compatibility with well-established hypotheses, predictive or explanatory power, simplicity.' },
              { f: 'Refutation by logical analogy', b: 'Show an argument is invalid: give one of the same form with true premises and a false conclusion.' },
            ] } },
          { kind: 'check', h: 'Bacon\'s "idols of the market place" are errors that come from:', opts: ['Language: the words people use with each other', 'Trade, money and buying', 'Human nature, shared by all people', 'Systems and dogmas of philosophy'], ans: 0, trap: 1,
            trapWhy: 'The name suggests trade. But Bacon meant the market as a place where people meet and talk, so these errors come from words.',
            work: [
              { t: 'Errors from human nature are idols of the tribe.', ok: true, n: 'So "human nature" belongs to the tribe, not the market place.' },
              { t: 'Errors from systems and dogmas are idols of the theatre.', ok: true, n: 'So that option belongs to the theatre.' },
              { t: 'Idols of the market place are errors about trade and money.', ok: false, n: 'Bacon used the market as the place where people talk.' },
              { t: 'Idols of the market place are errors from language.', ok: true, n: 'Loose words mislead thought.' },
              { t: 'Answer: <b>language</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Mill (A System of Logic, 1843): agreement, difference, joint method, residues, concomitant variation.',
            'Bacon (Novum Organum, 1620): idols of the tribe (human nature), cave (the individual), market place (language), theatre (systems and dogmas).',
            'Copi\'s seven stages: problem → preliminary hypotheses → more facts → explanatory hypothesis → deduce consequences → test them → apply the theory.',
            'A good hypothesis: relevant, testable, compatible, with predictive or explanatory power, and simple.',
            'Refutation by logical analogy: a twin argument of the same form, with true premises and a false conclusion.'] },
        ],
      },
      {
        id: 'venn', title: 'Venn diagrams: testing validity', line: 'Shading means <em>empty</em>. An x means <em>at least one</em>.',
        say: 'A Venn diagram shows every possible region, even an empty one. It represents classes and propositions. It tests the validity of a syllogism, not its truth. Euler circles only show how classes relate.',
        preview: { type: 'lrProp', at: 'A' },
        screens: [
          { kind: 'explore', h: 'Two circles, four propositions.', say: 'John Venn (Symbolic Logic, 1881) always draws the circles overlapping. Tap A, E, I or O and watch what is shaded and where the x goes.', w: { type: 'lrProp', at: 'A' } },
          { kind: 'check', h: 'How do you draw "No S is P" in a Venn diagram?', opts: ['Shade the overlap of S and P', 'Draw S and P as two circles that do not touch', 'Shade the part of S outside P', 'Put an x in the overlap of S and P'], ans: 0, trap: 1,
            trapWhy: 'Separate circles are the Euler way. A Venn diagram always draws overlapping circles and shades the empty part.',
            work: [
              { t: 'In a Venn diagram, the circles always overlap.', n: 'Every possible region is shown.' },
              { t: 'Two circles that do not touch are a Venn diagram of E.', ok: false, n: 'That is an Euler diagram.' },
              { t: 'Shading the part of S outside P shows E.', ok: false, n: 'That shows A: All S is P.' },
              { t: 'An x in the overlap shows E.', ok: false, n: 'That shows I: Some S is P.' },
              { t: 'Shading the overlap shows E.', ok: true, n: 'Nothing is both S and P.' },
              { t: 'Answer: <b>shade the overlap of S and P</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Test a syllogism, step by step.', say: 'Pick a syllogism and press "Next step". Diagram only the premises, the universal one first. Then look: is the conclusion already in the picture?', w: { type: 'lrVenn', forms: FORMS } },
          { kind: 'check', h: 'While you test a syllogism, the x for a particular premise could go in either of two regions. Neither region is shaded. What should you do?',
            opts: ['Put the x on the line between the two regions', 'Put the x in the region that makes the conclusion true', 'Put an x in each of the two regions', 'Shade one of the two regions'], ans: 0, trap: 1,
            trapWhy: 'This assumes what you want to prove. The premise says only that a member is somewhere in that area, so the x must not choose a side.',
            work: [
              { t: '"Some S are M" says at least one thing is in the area of S and M.', n: 'It does not say on which side of the P circle.' },
              { t: 'Putting the x where the conclusion needs it is a fair test.', ok: false, n: 'It assumes the conclusion. Then every syllogism would pass.' },
              { t: 'An x in each region shows the premise exactly.', ok: false, n: 'Two x\'s claim a member on each side. The premise claims less.' },
              { t: 'Shading one region shows the premise.', ok: false, n: 'Shading means empty. A particular premise never shades.' },
              { t: 'The x goes on the line between the two regions.', ok: true, n: 'The member may be on either side.' },
              { t: 'Answer: <b>put the x on the line</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'A Venn diagram represents and assesses validity (not truth) with the Boolean algebra of classes. It shows classes and propositions.',
            'Test: draw three circles: S lower left, P lower right, M on top.',
            'Diagram only the premises, the universal one first. Put the x on the line if it could go either way. Then read the conclusion.',
            'The diagram itself is never valid or invalid. Two circles: 4 regions. Three circles: 8 regions, counting the outside.',
            'Euler (18th century) shows class relations. Venn (1881) shows every region. A universal premise shades, but does not say that anything exists.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'match-mill', title: 'Match list: Mill\'s methods',
        q: lnML('Match List I (Mill\'s method) with List II (case).', ['Method of agreement', 'Method of difference', 'Method of residues', 'Method of concomitant variation'],
          ['As a farmer adds more fertiliser, step by step, the crop yield rises with it.', 'Toppers from three very different schools share only one habit: daily revision.', 'A parcel in its box weighs 5 kg. The empty box weighs 1 kg. So the contents weigh 4 kg.', 'Two identical fish tanks get the same care. Only one gets a new food, and only its fish grow faster.'], 'Method', 'Case'),
        opts: ['A-II, B-IV, C-III, D-I', 'A-IV, B-II, C-III, D-I', 'A-II, B-IV, C-I, D-III', 'A-I, B-III, C-IV, D-II'], ans: 0, trap: 1,
        trapWhy: 'This option swaps agreement and difference. Agreement finds one shared factor in many unlike cases. Difference compares two like cases that differ in one factor.',
        steps: [
          { h: 'Fix the pair you are surest of', work: [
            { t: 'Concomitant variation: two things rise or fall together.', ok: true, n: 'The fertiliser case (I) shows this. So D-I.' },
            { t: 'Cross out every option without D-I.', n: 'The options with D-III and D-II go.' },
          ] },
          { h: 'Decide agreement and difference', work: [
            { t: 'Two options are left. They differ only in A and B.', n: 'So you need one more fact.' },
            { t: 'Agreement: two or more unlike cases share only one factor.', ok: true, n: 'The toppers from three schools (II). So A-II.' },
            { t: 'Difference: two like cases differ in one factor.', ok: true, n: 'The two fish tanks (IV). So B-IV.' },
          ] },
          { h: 'Confirm the rest', work: [
            { t: 'Residues: take away the known part; the rest has the remaining cause.', ok: true, n: 'The parcel and its box (III). So C-III.' },
            { t: 'Answer: <b>A-II, B-IV, C-III, D-I</b>.', n: '' },
          ], w: { type: 'match', lt: 'Method', rt: 'Case', left: ['Agreement', 'Difference', 'Residues', 'Concomitant variation'], right: ['Toppers from three schools share one habit', 'Two identical tanks; only one gets the new food', 'Parcel minus box = contents', 'More fertiliser, more yield'] } },
        ],
        idea: 'For each case, ask what it compares: unlike cases that share one factor, like cases that differ in one factor, a leftover, or two things that change together.',
        shortcut: 'Unlike cases, one shared factor → agreement · like cases, one different factor → difference · leftover → residues · change together → concomitant variation',
        trapNote: 'Agreement and difference are the usual swap. Ask how the cases relate: unlike cases that share one factor → agreement; like cases that differ in one factor → difference.',
      },
      {
        id: 'sequence-copi', title: 'Sequence: stages of scientific inquiry',
        q: lnST('Arrange these stages of scientific inquiry (Copi) in the correct order:', ['Test the consequences', 'Identify the problem', 'Formulate the explanatory hypothesis', 'Collect additional facts', 'Deduce further consequences']),
        opts: ['B, D, C, E, A', 'B, C, D, E, A', 'B, D, C, A, E', 'D, B, C, E, A'], ans: 0, trap: 1,
        trapWhy: 'This option puts the explanatory hypothesis before the extra facts. Copi first makes rough (preliminary) hypotheses, then collects more facts, and only then frames the explanatory hypothesis.',
        steps: [
          { h: 'Fix the ends', work: [
            { t: 'Identifying the problem (B) comes first.', ok: true, n: 'Inquiry starts with a problem. Cross out the option that starts with D.' },
            { t: 'Of these five, testing the consequences (A) comes last.', ok: true, n: 'Applying the theory comes after it, but it is not in the list. Cross out the option that ends with E.' },
          ] },
          { h: 'Order the middle', work: [
            { t: 'Collect additional facts (D) before you formulate the explanatory hypothesis (C).', ok: true, n: 'Preliminary guesses point to the facts. The facts then shape the explanatory hypothesis. Cross out "B, C, D, E, A".' },
            { t: 'Deduce further consequences (E) before you test them (A).', ok: true, n: 'You can only test what you have predicted.' },
            { t: 'Answer: <b>B, D, C, E, A</b>.', n: '' },
          ], w: COPI },
        ],
        idea: 'Copi\'s stages follow one story: a problem, guesses, facts, a better hypothesis, predictions, tests, use.',
        shortcut: 'Problem → guesses → facts → hypothesis → deduce → test → apply',
        trapNote: 'There are two hypothesis stages: preliminary (before the extra facts) and explanatory (after them). Do not merge them.',
      },
      {
        id: 'assertion', title: 'Assertion and reason',
        q: 'Assertion (A): Every inductive generalisation assumes that nature is uniform: what held in the observed cases will hold in new ones.<br>Reason (R): In an inductive argument, the conclusion claims nothing beyond what the premises contain.',
        opts: AR, ans: 2, trap: 0,
        trapWhy: 'R reads like a textbook line, so "both true" is tempting. But R describes deduction. An inductive conclusion always goes beyond its premises.',
        steps: [
          { h: 'Test A alone', work: [
            { t: 'A: Inductive generalisation presupposes the uniformity of nature.', ok: true, n: 'Without it, past cases would tell us nothing about new ones.' },
          ] },
          { h: 'Test R alone', work: [
            { t: 'R: An inductive conclusion claims nothing beyond the premises.', ok: false, n: 'That is the mark of deduction. Induction gives new knowledge of facts.' },
          ] },
          { h: 'Choose', work: [
            { t: 'A is true and R is false.', n: 'You do not need the "because" test.' },
            { t: 'Both options with "both true" go, and so does "A is false".', n: '' },
            { t: 'Answer: <b>A is true, but R is false</b>.', n: '' },
          ] },
        ],
        idea: 'Judge R on its own before you link it to A. A true-sounding R may describe the other kind of argument.',
        shortcut: 'A true? → R true? → only then: "A because R"?',
        trapNote: '"Nothing beyond the premises" and "necessity" belong to deduction. "Goes beyond" and "probable" belong to induction.',
      },
      {
        id: 'statements', title: 'Which statements are correct?',
        q: lnST('Which of the statements are correct?', ['We judge an inductive argument as strong or weak, by degrees.', 'A bolder conclusion on the same premises makes an analogical argument stronger.', '"The market was an anthill at noon" contains an analogy but no argument.', 'A deductive argument can be almost valid.', 'Mill\'s method of difference compares cases that differ in only one factor.']),
        opts: ['A, C and E only', 'A, B, C and E only', 'C, D and E only', 'A and D only'], ans: 0, trap: 1,
        trapWhy: 'B is the trap. A bolder claim sounds stronger, but on the same premises it is weaker. A modest claim is the stronger one.',
        steps: [
          { h: 'Find the false statements', work: [
            { t: 'B: A bolder conclusion on the same premises makes an analogy stronger.', ok: false, n: 'It asks more of the same evidence, so it is weaker. Cross out "A, B, C and E only".' },
            { t: 'D: A deductive argument can be almost valid.', ok: false, n: 'Validity has no degrees. Cross out "C, D and E only" and "A and D only".' },
          ] },
          { h: 'Confirm what is left', work: [
            { t: 'A: Inductive arguments are strong or weak, by degrees.', ok: true, n: '' },
            { t: 'C: The anthill line is a descriptive analogy, not an argument.', ok: true, n: 'It compares but proves nothing.' },
            { t: 'E: The method of difference compares cases that differ in one factor.', ok: true, n: 'The effect occurs in one case and not in the other.' },
            { t: 'Answer: <b>A, C and E only</b>.', n: '' },
          ] },
        ],
        idea: 'Find one false statement first. It removes every option that contains it.',
        shortcut: '1 false statement → cross out every option that has it',
        trapNote: 'Strength in analogy rises with modesty. "Bolder" always means weaker on the same premises.',
      },
      {
        id: 'venn-test', title: 'Venn test: which conclusion follows?',
        q: 'Premises: (1) Some birds are not things that fly. (2) All birds are feathered animals.<br>Test with a Venn diagram. Which conclusion follows validly?',
        opts: ['Some feathered animals are not things that fly', 'All feathered animals are birds', 'No feathered animals are things that fly', 'Some things that fly are not birds'], ans: 0, trap: 1,
        trapWhy: 'It is true of animals alive today. But no premise says anything about feathered animals that are not birds, so it does not follow. Validity asks what the premises force, not what is true.',
        steps: [
          { h: 'Set up and draw the universal premise first', work: [
            { t: 'Birds appear in both premises, so birds are the middle term (M).', n: 'Feathered animals = S and things that fly = P. Any labels give the same picture, so we can read every option off it.' },
            { t: 'Premise 2 is universal: shade the part of Birds outside Feathered animals.', n: 'Universal first, even though it is the second premise.' },
          ] },
          { h: 'Add the particular premise', work: [
            { t: 'Premise 1: at least one bird is outside Things that fly.', n: 'That area has two parts: feathered and not feathered.' },
            { t: 'The not-feathered part is already shaded (empty).', n: 'So the x goes in the other part.' },
            { t: 'The x stands for a feathered bird that does not fly.', n: '' },
          ], w: { type: 'lrVenn', forms: [BIRDS], step: 2 } },
          { h: 'Read each option off the picture', work: [
            { t: '"All feathered animals are birds" follows from the premises.', ok: false, n: 'No part of Feathered animals outside Birds is shaded.' },
            { t: '"No feathered animals are things that fly" follows.', ok: false, n: 'The overlap of Feathered animals and Things that fly is not shaded.' },
            { t: '"Some things that fly are not birds" follows.', ok: false, n: 'No x lies inside Things that fly at all.' },
            { t: '"Some feathered animals are not things that fly" follows.', ok: true, n: 'The x sits in Feathered animals, outside Things that fly.' },
            { t: 'Answer: <b>some feathered animals are not things that fly</b>.', n: '' },
          ] },
        ],
        idea: 'Diagram the premises once. Then read every option off the same picture.',
        shortcut: 'Universal first → then the x → read each option: shaded = empty, x = some',
        trapNote: 'A true conclusion is not the same as a valid one. Ask only: does the picture already show it?',
      },
    ],
    practice: [
      { ref: 'p1-2011-12-I-q017', trap: 0, trapWhy: '"Support and entail" describes deduction. Inductive premises support the conclusion but stop short of entailing it.',
        work: [
          { t: 'Inductive premises support and entail the conclusion.', ok: false, n: 'Entailment is the mark of deduction.' },
          { t: 'Inductive premises entail the conclusion without supporting it.', ok: false, n: 'Entailment is the strongest support, so this cannot happen.' },
          { t: 'Inductive premises neither support nor entail the conclusion.', ok: false, n: 'Then there would be no argument at all.' },
          { t: 'Inductive premises support the conclusion without entailing it.', ok: true, n: 'So the conclusion is only probable.' },
          { t: 'Answer: <b>support a conclusion without entailing it</b>.', n: '' },
        ] },
      { ref: 'p1-2014-06-I-q014', trap: 0, trapWhy: 'Every argument, inductive or deductive, claims that its conclusion follows from its premises. So this feature fits induction too.',
        work: [
          { t: 'The question asks for the feature that is NOT inductive.', n: 'Mark each option, then find the odd one.' },
          { t: 'Every argument claims that its conclusion follows from its premises.', ok: true, n: 'So this fits induction too.' },
          { t: 'Induction can rest on causal relations.', ok: true, n: 'Causal inference is inductive.' },
          { t: 'Induction rests on observation and experiment.', ok: true, n: '' },
          { t: 'In induction, the conclusion follows conclusively from the premises.', ok: false, n: 'Conclusive support is the mark of deduction.' },
          { t: 'Answer: <b>the conclusion conclusively follows from its premises</b>.', n: 'It is the one feature that is not inductive.' },
        ] },
      { ref: 'p1-2013-09-I-q016', trap: 0, trapWhy: 'A bolder claim sounds stronger. But it asks more of the same evidence, so the argument becomes weaker.',
        work: [
          { t: 'A bolder claim on the same premises makes an analogy stronger.', ok: false, n: 'More is claimed on the same evidence, so it is weaker.' },
          { t: 'A smaller claim on the same premises makes an analogy stronger.', ok: true, n: 'Copi\'s criterion: modesty of the conclusion.' },
          { t: 'Frailer evidence for the same claim makes an analogy stronger.', ok: false, n: 'Weaker evidence gives a weaker argument.' },
          { t: '"None of the above" is the right choice.', ok: false, n: 'Reducing the claim does strengthen it.' },
          { t: 'Answer: <b>reducing the claim made on the basis of the premises affirmed</b>.', n: '' },
        ] },
      { ref: 'p1-2013-06-I-q026', trap: 0, trapWhy: 'Statement (iii) is the trap. You diagram only the premises. Then you inspect the picture to see if the conclusion is already there.',
        work: [
          { t: '(i) A Venn diagram is a clear method of notation.', ok: true, n: '' },
          { t: '(ii) It is the most direct method of testing categorical syllogisms.', ok: true, n: '' },
          { t: '(iii) Both the premises and the conclusion are diagrammed.', ok: false, n: 'You draw only the premises. Cross out every option with (iii).' },
          { t: '(iv) Three overlapping circles are drawn for a categorical syllogism.', ok: true, n: 'One circle for each term.' },
          { t: 'Only one option has no (iii).', n: '' },
          { t: 'Answer: <b>(i), (ii) & (iv)</b>.', n: '' },
        ] },
      { q: 'A weather office has 40 years of true records. They show heavy rain in most Julys. So it says that next July will probably bring heavy rain. The reasoning is strong. What is the right name for this argument?',
        opts: ['Cogent', 'Sound', 'Valid', 'Demonstrative'], ans: 0, trap: 1,
        trapWhy: '"Sound" is the deductive name: valid + true premises. For a strong inductive argument with true premises, the name is "cogent".',
        work: [
          { t: 'The argument moves from past records to the future.', n: 'A prediction: inductive.' },
          { t: 'The argument is sound.', ok: false, n: '"Sound" is used only for valid deductive arguments.' },
          { t: 'The argument is valid.', ok: false, n: '"Valid" applies only to deduction.' },
          { t: 'The argument is demonstrative.', ok: false, n: 'Demonstrative reasoning, as in mathematics, is deductive.' },
          { t: 'The argument is cogent.', ok: true, n: 'It is strong, and all its premises are true.' },
          { t: 'Answer: <b>cogent</b>.', n: '' },
        ] },
      { html: true, q: lnML('Match List I (Bacon\'s idol) with List II (source of error).', ['Idols of the tribe', 'Idols of the cave', 'Idols of the market place', 'Idols of the theatre'], ['Words and language used between people', 'Systems and dogmas of philosophy', 'Human nature, shared by all people', 'The individual\'s own make-up'], 'Idol', 'Source of error'),
        opts: ['A-III, B-IV, C-I, D-II', 'A-III, B-IV, C-II, D-I', 'A-I, B-III, C-II, D-IV', 'A-IV, B-I, C-III, D-II'], ans: 0, trap: 1,
        trapWhy: 'This option swaps the market place and the theatre. The market place is where people talk, so its errors come from words.',
        work: [
          { t: 'Tribe – human nature (A-III).', ok: true, n: 'Cross out the options with A-IV and A-I.' },
          { t: 'Market place – language (C-I).', ok: true, n: 'Cross out the option with C-II.' },
          { t: 'Cave – the individual (B-IV).', ok: true, n: '' },
          { t: 'Theatre – systems and dogmas (D-II).', ok: true, n: '' },
          { t: 'Answer: <b>A-III, B-IV, C-I, D-II</b>.', n: '' },
        ] },
      { q: 'Which of these is NOT one of Copi\'s criteria for a good hypothesis?', opts: ['Certainty beyond all doubt', 'Testability', 'Compatibility with well-established hypotheses', 'Simplicity'], ans: 0, trap: 2,
        trapWhy: 'Compatibility sounds like a wish to agree with old views, so it looks out of place. But Copi lists it: a good hypothesis fits the well-established ones.',
        work: [
          { t: 'Testability is one of Copi\'s criteria.', ok: true, n: '' },
          { t: 'Compatibility with well-established hypotheses is one of them.', ok: true, n: '' },
          { t: 'Simplicity is one of them.', ok: true, n: 'The other two: relevance and predictive or explanatory power.' },
          { t: 'Certainty beyond all doubt is one of them.', ok: false, n: 'A hypothesis is a provisional guess. Induction never gives certainty.' },
          { t: 'Answer: <b>certainty beyond all doubt</b>.', n: 'It is the only one that is not a criterion.' },
        ] },
      { q: 'A Venn diagram for a syllogism uses three overlapping circles. How many regions does it make, counting the area outside all three circles?', opts: ['8', '7', '6', '4'], ans: 0, trap: 1,
        trapWhy: '7 counts only the regions inside the circles. The area outside all three is the eighth region.',
        work: [
          { t: 'Each region is either in or out of each circle.', n: 'Two choices for each of three circles.' },
          { t: '2 × 2 × 2 = 8 regions.', ok: true, n: '7 inside at least one circle, and 1 outside all.' },
          { t: 'Three circles make 7 regions.', ok: false, n: 'That leaves out the outside region.' },
          { t: 'Three circles make 6 regions.', ok: false, n: 'That misses the centre and the outside.' },
          { t: 'Three circles make 4 regions.', ok: false, n: 'Two circles make 4.' },
          { t: 'Answer: <b>8</b>.', n: '' },
        ] },
      { q: 'Which diagram best shows the classes Rivers, Indian rivers and Mountains?',
        opts: ['A circle for Indian rivers inside a circle for Rivers, and a separate circle for Mountains', 'Three circles, each one inside the next', 'Three circles that each overlap the other two', 'Rivers and Mountains overlap, with Indian rivers inside the overlap'], ans: 0, trap: 1,
        trapWhy: 'Nested circles fit a chain such as New Delhi, India, World. Here a mountain is never a river, so Mountains cannot hold Rivers.',
        work: [
          { t: 'Every Indian river is a river.', ok: true, n: 'So Indian rivers sit inside Rivers.' },
          { t: 'Some mountains are rivers.', ok: false, n: 'So Mountains shares no area with Rivers.' },
          { t: 'Three nested circles fit these classes.', ok: false, n: 'That puts Rivers inside Mountains, or the reverse.' },
          { t: 'Three mutually overlapping circles fit.', ok: false, n: 'That says some mountains are rivers.' },
          { t: 'Indian rivers inside an overlap of Rivers and Mountains fits.', ok: false, n: 'That says Indian rivers are mountains.' },
          { t: 'Answer: <b>Indian rivers inside Rivers, and Mountains separate</b>.', n: '' },
        ] },
      { q: 'Three overlapping circles stand for Teachers, Writers and Singers. One region lies inside Writers and Singers but outside Teachers. Who is in this region?',
        opts: ['Writers who sing but do not teach', 'Teachers who write and sing', 'Writers who neither sing nor teach', 'Singers who teach but do not write'], ans: 0, trap: 1,
        trapWhy: 'Teachers who write and sing are in the centre, inside all three circles. This region is outside Teachers.',
        work: [
          { t: 'Write the membership: in Writers, in Singers, not in Teachers.', n: 'Check each option against all three.' },
          { t: 'Teachers who write and sing are in this region.', ok: false, n: 'They are inside Teachers: the centre.' },
          { t: 'Writers who neither sing nor teach are in this region.', ok: false, n: 'They are outside Singers: "only Writers".' },
          { t: 'Singers who teach but do not write are in this region.', ok: false, n: 'They are inside Teachers and outside Writers.' },
          { t: 'Writers who sing but do not teach are in this region.', ok: true, n: 'In W, in S, not in T.' },
          { t: 'Answer: <b>writers who sing but do not teach</b>.', n: '' },
        ] },
      { q: 'To show that an argument is invalid, Asha builds a second argument of exactly the same form. Its premises are plainly true and its conclusion is plainly false. What is this method called?',
        opts: ['Refutation by logical analogy', 'Argument from analogy', 'Method of residues', 'Hasty generalisation'], ans: 0, trap: 1,
        trapWhy: 'An argument from analogy compares two things to reach a probable conclusion. Asha compares two argument forms to prove invalidity.',
        work: [
          { t: 'If a form can have true premises and a false conclusion, the form is invalid.', ok: true, n: 'So every argument of that form is invalid.' },
          { t: 'Asha uses an argument from analogy.', ok: false, n: 'That is an inductive argument about things, not about forms.' },
          { t: 'Asha uses the method of residues.', ok: false, n: 'That is one of Mill\'s methods for finding causes.' },
          { t: 'Asha commits a hasty generalisation.', ok: false, n: 'One counter-example of the same form is enough to prove invalidity.' },
          { t: 'Asha uses refutation by logical analogy.', ok: true, n: '' },
          { t: 'Answer: <b>refutation by logical analogy</b>.', n: '' },
        ] },
      { q: 'Premises: All P are M. All S are M. Conclusion: All S are P. What does a Venn test show?',
        opts: ['Part of S outside P stays unshaded, so the syllogism is invalid', 'All of S outside P is shaded, so the syllogism is valid', 'An x falls in the centre, so the syllogism is valid', 'It cannot be tested, because both premises are universal'], ans: 0, trap: 1,
        trapWhy: 'Both premises shade something, so the picture looks finished. But the region inside S and M, outside P, is never shaded.',
        work: [
          { t: 'All P are M: shade the part of P outside M.', n: 'Two regions: "only P" and "S and P, not M".' },
          { t: 'All S are M: shade the part of S outside M.', n: 'Two regions: "only S" and "S and P, not M".' },
          { t: 'The conclusion needs all of S outside P to be shaded.', n: 'That area has two parts: "only S" and "S and M, not P".' },
          { t: 'The region in S and M, outside P, is shaded.', ok: false, n: 'Neither premise touches it. So the option that says "all shaded" goes.' },
          { t: 'An x falls in the centre.', ok: false, n: 'Both premises are universal, so there is no x at all.' },
          { t: 'A syllogism with two universal premises cannot be tested.', ok: false, n: 'Any standard-form syllogism can be tested. We just did it.' },
          { t: 'Answer: <b>part of S outside P stays unshaded, so it is invalid</b>.', n: 'This is AAA-2: the middle term is undistributed.' },
        ], w: { type: 'lrVenn', forms: [LETTERS], step: 3 } },
    ],
    sheet: [
      ['Two kinds', 'Deductive: premises entail; necessary; nothing new; valid/invalid; sound = valid + true premises. Inductive: support without entailing; probable; new facts; strong/weak; cogent = strong + true premises.'],
      ['Presupposes', 'Induction presupposes the uniformity of nature (and the law of causation). Traditional direction: deduction universal → particular; induction particular → universal.'],
      ['Validity', 'Only true premises + false conclusion proves invalid. Valid can have false premises + false conclusion. Sound → true conclusion. Truth for statements, validity for arguments; no "almost valid".'],
      ['Judge it', 'Deductive: identify premises and conclusion → test structure → assess truth of premises → determine soundness.'],
      ['Hurley', 'Deductive: mathematics, definition, categorical / hypothetical / disjunctive syllogism. Inductive: prediction, analogy, generalisation, authority, signs, causal inference.'],
      ['Analogy', 'Only probable (predictive conjecture). Copi: instances, variety, similarities, relevance (most important), disanalogies weaken, modest claim stronger. Metaphor = descriptive analogy. Weak analogy = irrelevant likeness.'],
      ['Analogy steps', 'Source and target → common features → relevance of similarities → conclusion → strength.'],
      ['Mill, Bacon, Copi', 'Mill 1843: agreement, difference, joint, residues, concomitant variation. Bacon 1620 idols: tribe, cave, market place (language), theatre. Copi: 7 stages; hypothesis: relevant, testable, compatible, predictive, simple.'],
      ['Venn test', 'Assesses validity, not truth; shows classes and propositions. Three circles; premises only; universal first; x on the line if unsure; shading = empty, x = some. A diagram is never valid or invalid.'],
      ['Regions', '2 circles → 4 regions; 3 circles → 8 (with the outside). Euler shows class relations; Venn (1881) shows every region. Nested: New Delhi ⊂ India ⊂ World.'],
    ],
  });
})();
