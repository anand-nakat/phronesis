/* Learn chapter: Venn counting */
(() => {
  let uid = 0;
  // layout of the two-circle and three-circle pictures: circles, names, region number spots, the "neither" spot
  const G = {
    2: { W: 320, H: 214, C: [[118, 110, 74], [202, 110, 74]], T: [[96, 26], [224, 26]],
      P: { a: [80, 108], ab: [160, 108], b: [240, 108] }, N: [310, 186] },
    3: { W: 320, H: 286, C: [[124, 110, 70], [196, 110, 70], [160, 172, 70]], T: [[66, 30], [254, 30], [160, 270]],
      P: { a: [92, 94], b: [228, 94], c: [160, 212], ab: [160, 72], ac: [116, 156], bc: [204, 156], abc: [160, 128] }, N: [310, 260] },
  };
  const KEYS = { 2: ['a', 'b', 'ab'], 3: ['a', 'b', 'c', 'ab', 'ac', 'bc', 'abc'] };
  const shortOf = (o) => o.sh || o.names.map((x) => x[0]);
  const labOf = (o, k) => {
    const n = o.names.length, s = n === 2 ? o.names : shortOf(o), i = (ch) => 'abc'.indexOf(ch);
    if (k === 'n') return 'neither';
    if (k.length === 1) return 'only ' + s[i(k)];
    if (k.length === 2) return n === 2 ? 'both' : s[i(k[0])] + ' & ' + s[i(k[1])];
    return 'all 3';
  };
  // the Venn picture: every region carries its number and a small label; regions in `hi` are shaded
  const pic = (o, vals, show, hi) => {
    const n = o.names.length, g = G[n], id = 'lnvn' + ++uid, u = o.u || '';
    const box = `x="2" y="2" width="${g.W - 4}" height="${g.H - 4}"`;
    const defs = g.C.map(([x, y, r], i) => `<clipPath id="${id}c${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>
      <mask id="${id}m${i}"><rect ${box} fill="#fff"/><circle cx="${x}" cy="${y}" r="${r}" fill="#000"/></mask>`).join('');
    const region = (k) => {
      let s = `<rect ${box} class="hl${k === 'n' ? ' hn' : ''}"/>`;
      'abc'.slice(0, n).split('').forEach((ch, i) => {
        s = k !== 'n' && k.includes(ch) ? `<g clip-path="url(#${id}c${i})">${s}</g>` : `<g mask="url(#${id}m${i})">${s}</g>`;
      });
      return s;
    };
    // a long label ("only Football") goes on two lines so it stays inside its region
    const lab = (t, x, y) => (t.length > 10 && t.startsWith('only ')
      ? `<text x="${x}" y="${y}" text-anchor="middle" class="l">only</text><text x="${x}" y="${y + 12}" text-anchor="middle" class="l">${esc(t.slice(5))}</text>`
      : `<text x="${x}" y="${y}" text-anchor="middle" class="l">${esc(t)}</text>`);
    const num = (k) => (show.has(k) ? vals[k] + u : '?');
    const cls = (k) => (show.has(k) ? '' : ' q') + (hi.has(k) ? ' on' : '');
    const spots = KEYS[n].map((k) => { const [x, y] = g.P[k];
      return `<text x="${x}" y="${y + 3}" text-anchor="middle" class="v${cls(k)}">${num(k)}</text>${lab(labOf(o, k), x, y + 17)}`; }).join('');
    const [nx, ny] = g.N;
    return `<svg class="ln-vn-svg" viewBox="0 0 ${g.W} ${g.H}" role="img" aria-label="Venn diagram"><defs>${defs}</defs>
      <rect ${box} rx="12" class="u"/>${[...hi].map(region).join('')}
      ${g.C.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" class="c c${i}"/>`).join('')}
      ${g.T.map(([x, y], i) => `<text x="${x}" y="${y}" text-anchor="middle" class="t t${i}">${esc(o.names[i])}</text>`).join('')}
      ${spots}
      ${o.total != null ? `<text x="${nx}" y="${ny}" text-anchor="end" class="v${cls('n')}">${num('n')}</text><text x="${nx}" y="${ny + 15}" text-anchor="end" class="l">neither</text>
        <text x="12" y="${g.H - 12}" class="l">Total ${o.total}${u}</text>` : ''}</svg>`;
  };

  // two circles with sliders: the four region numbers follow; "both" stays between its least and most values
  LW.vnslide = function (root, o) {
    const T = o.total, u = o.u || '', [na, nb] = o.names;
    root.innerHTML = `<div class="ln-vn-pic"></div>
      <div class="ln-vn-sl"><label>${esc(na)}: <b class="ba"></b><input class="ln-slider a" type="range" min="0" max="${T}" step="${o.step || 1}" value="${o.a}" aria-label="${esc(na)}"></label>
      <label>${esc(nb)}: <b class="bb"></b><input class="ln-slider b" type="range" min="0" max="${T}" step="${o.step || 1}" value="${o.b}" aria-label="${esc(nb)}"></label>
      <label>Both: <b class="bo"></b><input class="ln-slider o" type="range" min="0" max="${T}" step="${o.step || 1}" value="${o.both}" aria-label="Both"></label></div>
      <p class="ln-res"></p>`;
    const sa = $('.a', root), sb = $('.b', root), so = $('.o', root);
    const set = () => {
      const a = +sa.value, b = +sb.value, lo = Math.max(0, a + b - T), hi = Math.min(a, b);
      const both = Math.min(hi, Math.max(lo, +so.value)); so.value = both;
      const oa = a - both, ob = b - both, inn = a + b - both, ne = T - inn;
      const hl = new Set(o.range && (both === lo || both === hi) ? ['ab'] : []);
      $('.ln-vn-pic', root).innerHTML = pic(o, { a: oa, b: ob, ab: both, n: ne }, new Set(['a', 'b', 'ab', 'n']), hl);
      $('.ba', root).textContent = a + u; $('.bb', root).textContent = b + u; $('.bo', root).textContent = both + u;
      let r = `Only ${esc(na)} = ${a} − ${both} = <b>${oa}${u}</b>. Only ${esc(nb)} = ${b} − ${both} = <b>${ob}${u}</b>. At least one = ${a} + ${b} − ${both} = <b>${inn}${u}</b>. Neither = ${T} − ${inn} = <b>${ne}${u}</b>.`;
      if (o.range) {
        r += ` "Both" can go from <b>${lo}${u}</b> to <b>${hi}${u}</b> here. `;
        r += both === hi ? 'This is the <b>most</b>: the smaller circle is all inside the bigger one.'
          : both === lo ? (lo > 0 ? 'This is the <b>least</b>: "neither" is 0, so the circles must overlap.' : 'This is the <b>least</b>: the circles share no one.') : '';
      }
      $('.ln-res', root).innerHTML = r;
    };
    root.querySelectorAll('input').forEach((i) => (i.oninput = set)); set();
  };

  // three circles: tap a button to shade "exactly one", "exactly two", "at least two", "all three" or "at least one"
  const M3 = { one: ['Exactly one', ['a', 'b', 'c']], two: ['Exactly two', ['ab', 'ac', 'bc']], two2: ['At least two', ['ab', 'ac', 'bc', 'abc']],
    three: ['All three', ['abc']], any: ['At least one', ['a', 'b', 'c', 'ab', 'ac', 'bc', 'abc']] };
  LW.vn3 = function (root, o) {
    const v = o.vals, modes = o.modes || Object.keys(M3);
    root.innerHTML = `<div class="ln-seg">${modes.map((m) => `<button type="button" data-m="${m}">${M3[m][0]}</button>`).join('')}</div>
      <div class="ln-vn-pic"></div><p class="ln-res"></p>`;
    const all = new Set([...KEYS[3], 'n']);
    const set = (m) => {
      root.querySelectorAll('.ln-seg button').forEach((b) => b.classList.toggle('on', b.dataset.m === m));
      const ks = M3[m][1], sum = ks.reduce((s, k) => s + v[k], 0);
      $('.ln-vn-pic', root).innerHTML = pic(o, v, all, new Set(ks));
      let r = `${M3[m][0]} = ${ks.map((k) => v[k]).join(' + ')} = <b>${sum}</b>.`;
      if (m === 'two') r += ' The middle is not in it: those people are in all three circles.';
      if (m === 'two2') r += ` This is exactly two (${v.ab + v.ac + v.bc}) plus all three (${v.abc}).`;
      if (m === 'any') {
        const A = v.a + v.ab + v.ac + v.abc, B = v.b + v.ab + v.bc + v.abc, C = v.c + v.ac + v.bc + v.abc;
        r += ` Formula: ${A} + ${B} + ${C} − (${v.ab + v.abc} + ${v.ac + v.abc} + ${v.bc + v.abc}) + ${v.abc} = <b>${sum}</b>.`;
      }
      $('.ln-res', root).innerHTML = r;
    };
    root.querySelectorAll('.ln-seg button').forEach((b) => (b.onclick = () => set(b.dataset.m)));
    set(o.start || modes[0]);
  };

  // fill from the middle out, one step at a time
  LW.vnfill = function (root, o) {
    const N = o.steps.length;
    let at = o.at == null ? 0 : o.at < 0 ? N - 1 : o.at;
    root.innerHTML = `<div class="ln-vn-pic"></div>
      <div class="ln-vn-nav"><button type="button" class="bk">Back</button><span></span><button type="button" class="nx">Next step</button></div>
      <p class="ln-res"></p>`;
    const set = () => {
      const show = new Set(o.steps.slice(0, at + 1).flatMap((s) => s.r));
      $('.ln-vn-pic', root).innerHTML = pic(o, o.vals, show, new Set(o.steps[at].r));
      $('.ln-vn-nav span', root).textContent = `Step ${at + 1} of ${N}`;
      $('.bk', root).disabled = at === 0; $('.nx', root).disabled = at === N - 1;
      $('.ln-res', root).innerHTML = o.steps[at].t;
    };
    $('.bk', root).onclick = () => { if (at > 0) { at--; set(); } };
    $('.nx', root).onclick = () => { if (at < N - 1) { at++; set(); } };
    set();
  };

  // ready-made "fill from the middle" pictures
  const fill2 = (names, total, A, B, both, x = {}) => {
    const u = x.u || '', oa = A - both, ob = B - both, inn = oa + both + ob;
    const steps = [
      { r: ['ab'], t: `"Both" = <b>${both}${u}</b>. Write it in the middle first.` },
      { r: ['a', 'b'], t: `Only ${names[0]} = ${A} − ${both} = <b>${oa}${u}</b>. Only ${names[1]} = ${B} − ${both} = <b>${ob}${u}</b>.` },
    ];
    if (total != null) steps.push({ r: ['n'], t: `Inside the circles = ${oa} + ${both} + ${ob} = ${inn}${u}. Neither = ${total} − ${inn} = <b>${total - inn}${u}</b>.` });
    if (x.end) steps.push(x.end);
    return { type: 'vnfill', names, total, u, vals: { a: oa, b: ob, ab: both, n: total - inn }, steps, at: x.at ?? -1 };
  };
  const fill3 = (names, sh, total, [A, B, C], [AB, AC, BC], abc, x = {}) => {
    const ab = AB - abc, ac = AC - abc, bc = BC - abc, a = A - ab - ac - abc, b = B - ab - bc - abc, c = C - ac - bc - abc;
    const inn = a + b + c + ab + ac + bc + abc;
    const steps = [
      { r: ['abc'], t: `All three = <b>${abc}</b>. Write it in the very middle.` },
      { r: ['ab', 'ac', 'bc'], t: `Each pair number includes the ${abc} in the middle. Take them out: ${sh[0]} & ${sh[1]} only = ${AB} − ${abc} = <b>${ab}</b>. ${sh[0]} & ${sh[2]} only = ${AC} − ${abc} = <b>${ac}</b>. ${sh[1]} & ${sh[2]} only = ${BC} − ${abc} = <b>${bc}</b>.` },
      { r: ['a', 'b', 'c'], t: `Take everything else in a circle away from its total. Only ${names[0]} = ${A} − ${ab} − ${ac} − ${abc} = <b>${a}</b>. Only ${names[1]} = ${B} − ${ab} − ${bc} − ${abc} = <b>${b}</b>. Only ${names[2]} = ${C} − ${ac} − ${bc} − ${abc} = <b>${c}</b>.` },
    ];
    if (total != null) steps.push({ r: ['n'], t: `Inside the circles = ${a} + ${b} + ${c} + ${ab} + ${ac} + ${bc} + ${abc} = ${inn}. Neither = ${total} − ${inn} = <b>${total - inn}</b>.` });
    if (x.end) steps.push(x.end);
    return { type: 'vnfill', names, sh, total, vals: { a, b, c, ab, ac, bc, abc, n: total - inn }, steps, at: x.at ?? -1 };
  };

  const SPORT = { names: ['Cricket', 'Football', 'Hockey'], sh: ['C', 'F', 'H'], total: 100 };

  learnAdd({
    id: 'sets', title: 'Venn counting', minutes: 35, css: true,
    blurb: 'Two and three overlapping groups: only, both, at least one, neither, and the most and least overlap.',
    ideas: [
      {
        id: 'two-circles', title: 'Two circles, four regions', line: 'Two overlapping groups make <em>four regions</em>.',
        say: 'Each person sits in exactly one region: only A, only B, both, or neither. The "both" people are inside A and also inside B. So A + B counts them twice. You saw this in Percentage, pattern 1.',
        preview: { type: 'vnslide', names: ['Hindi', 'English'], total: 100, a: 60, b: 45, both: 25 },
        screens: [
          { kind: 'explore', h: 'Every family sits in one region.', say: '100 families were asked about newspapers. The left circle reads a Hindi paper. The right circle reads an English paper. Move the sliders. Watch the four numbers change.',
            w: { type: 'vnslide', names: ['Hindi', 'English'], total: 100, a: 60, b: 45, both: 25 } },
          { kind: 'check', h: 'In a class of 50, 30 students play cricket, 25 play football and 12 play both. How many play at least one of the two games?', opts: ['55', '43', '38', '31'], ans: 1, trap: 0,
            trapWhy: '55 adds the two circles. The 12 who play both are in each circle, so 55 counts them twice.',
            work: [
              [R`30 + 25 = 55`, 'Add the two circles.'],
              [R`55 - 12 = 43`, 'The 12 who play both are counted twice. Take them away once.'],
              [R`\text{At least one} = \boxed{43}`, '"At least one" means cricket, or football, or both.'],
              [R`18 + 12 + 13 = 43 \;\checkmark`, 'Check by regions. Only cricket = 30 − 12 = 18. Only football = 25 − 12 = 13.'],
            ], w: fill2(['Cricket', 'Football'], 50, 30, 25, 12, { end: { r: ['a', 'ab', 'b'], t: 'At least one = everything inside the circles = 18 + 12 + 13 = <b>43</b>.' } }) },
          { kind: 'check', h: 'Of 80 teachers in a school, 45 speak Tamil, 38 speak Telugu and 15 speak both. How many speak neither language?', opts: ['68', '3', '12', '27'], ans: 2, trap: 0,
            trapWhy: '68 is the number who speak at least one language. The question asks for the teachers outside both circles.',
            work: [
              [R`45 + 38 = 83`, 'Add the two circles.'],
              [R`83 - 15 = 68`, 'Take away the 15 who speak both, because they are counted twice. So 68 speak at least one.'],
              [R`\text{Neither} = 80 - 68 = \boxed{12}`, 'The rest of the 80 teachers are outside both circles.'],
              [R`30 + 15 + 23 + 12 = 80 \;\checkmark`, 'Only Tamil = 45 − 15 = 30. Only Telugu = 38 − 15 = 23.'],
            ], w: fill2(['Tamil', 'Telugu'], 80, 45, 38, 15) },
          { kind: 'recap', h: 'In one line', lines: [
            'Four regions: only A, only B, both, neither. Each person is in one region only.',
            R`At least one $= A + B - \text{both}$.`,
            R`Neither $=$ total $-$ at least one. Only A $= A - \text{both}$.`] },
        ],
      },
      {
        id: 'middle-out', title: 'Fill from the middle out', line: 'Fill the diagram <em>from the middle out</em>.',
        say: 'Write "both" first, because it is inside each circle. Then take it away from each circle to get the "only" parts. Last, take everything inside away from the total to get "neither".',
        preview: fill2(['Tea', 'Coffee'], 120, 70, 60, 30, { at: 0 }),
        screens: [
          { kind: 'explore', h: 'Start with "both".', say: '120 office workers: 70 drink tea, 60 drink coffee, 30 drink both. Tap "Next step". The middle comes first, then each "only" part, then "neither".',
            w: fill2(['Tea', 'Coffee'], 120, 70, 60, 30, { at: 0 }) },
          { kind: 'check', h: 'A survey of 200 homes finds that 120 have a TV, 85 have a radio and 50 have both. How many homes have only a radio?', opts: ['35', '85', '70', '45'], ans: 0, trap: 1,
            trapWhy: '85 is the whole radio circle. It still holds the 50 homes that also have a TV.',
            work: [
              [R`\text{Both} = 50`, 'Start in the middle.'],
              [R`\text{Only radio} = 85 - 50 = \boxed{35}`, 'Take "both" away from the radio circle.'],
              R`The rest of the picture: only TV $= 120 - 50 = 70$. Neither $= 200 - (70 + 50 + 35) = 45$.`,
            ], w: fill2(['TV', 'Radio'], 200, 120, 85, 50) },
          { kind: 'check', h: 'Of 90 clerks, 52 can type in Hindi, 47 can type in English and 8 can type in neither. How many can type in both?', opts: ['9', '99', '25', '17'], ans: 3, trap: 0,
            trapWhy: '9 forgets the 8 clerks who type in neither. They are outside the circles. Take them out of the total first.',
            work: [
              [R`\text{Inside} = 90 - 8 = 82`, '"Both" is not given here. So start from the outside: take "neither" away from the total.'],
              [R`52 + 47 = 99`, 'Add the two circles.'],
              [R`\text{Both} = 99 - 82 = \boxed{17}`, 'The circles hold 82 clerks but add up to 99. The extra 17 are counted twice. They are in both.'],
              [R`35 + 17 + 30 + 8 = 90 \;\checkmark`, 'Only Hindi = 52 − 17 = 35. Only English = 47 − 17 = 30.'],
            ], w: fill2(['Hindi', 'English'], 90, 52, 47, 17) },
          { kind: 'recap', h: 'In one line', lines: [
            'Order: both → only A and only B → neither.',
            R`Only A $= A - \text{both}$. Neither $=$ total $-$ (only A $+$ both $+$ only B).`,
            R`No "both" given? Inside $=$ total $-$ neither, then both $= A + B -$ inside.`] },
        ],
      },
      {
        id: 'three-circles', title: 'Three circles', line: 'Three groups make <em>seven regions</em> inside, and "neither" outside.',
        say: 'The middle region is in all three circles. Around it are three "exactly two" regions. The outer parts are "only one". Fill them from the middle out, as with two circles.',
        preview: { type: 'vn3', ...SPORT, vals: { a: 24, b: 18, c: 12, ab: 8, ac: 4, bc: 5, abc: 4, n: 25 }, start: 'two' },
        screens: [
          { kind: 'explore', h: 'Fill three circles from the middle out.', say: '100 students were asked about three games. Cricket 40, football 35, hockey 25. Cricket and football 12, cricket and hockey 8, football and hockey 9. All three 4. Each pair number includes the 4 in the middle. Tap "Next step".',
            w: fill3(SPORT.names, SPORT.sh, 100, [40, 35, 25], [12, 8, 9], 4, { at: 0 }) },
          { kind: 'check', h: 'In a club, 50 members play chess, 40 play ludo and 30 play carrom. 15 play chess and ludo, 12 play chess and carrom, 10 play ludo and carrom, and 6 play all three. How many play at least one game?', opts: ['83', '120', '89', '77'], ans: 2, trap: 0,
            trapWhy: '83 stops after taking away the pairs. The 6 who play all three were added 3 times and taken away 3 times. Add them back once.',
            work: [
              [R`50 + 40 + 30 = 120`, 'Add the three circles.'],
              [R`15 + 12 + 10 = 37`, 'Add the three pairs.'],
              [R`120 - 37 = 83`, 'Take away the pairs: a person in two circles was counted twice.'],
              [R`83 + 6 = \boxed{89}`, 'The 6 in all three were added 3 times and taken away 3 times. So they are not counted yet. Add them once.'],
              [R`\text{Ch \& Lu only} = 15 - 6 = 9`, 'Check by regions. Take the 6 in all three out of each pair.'],
              [R`\text{Ch \& Ca only} = 12 - 6 = 6`, ''],
              [R`\text{Lu \& Ca only} = 10 - 6 = 4`, ''],
              [R`\text{Only chess} = 50 - 9 - 6 - 6 = 29`, 'Take every other part inside the chess circle away from 50.'],
              [R`\text{Only ludo} = 40 - 9 - 4 - 6 = 21`, 'Do the same for ludo.'],
              [R`\text{Only carrom} = 30 - 6 - 4 - 6 = 14`, 'And for carrom.'],
              [R`29 + 21 + 14 = 64`, 'These are the "only one" parts.'],
              [R`64 + 9 + 6 + 4 + 6 = 89 \;\checkmark`, 'Add the three "exactly two" parts and the middle.'],
            ], w: fill3(['Chess', 'Ludo', 'Carrom'], ['Ch', 'Lu', 'Ca'], null, [50, 40, 30], [15, 12, 10], 6, { end: { r: ['a', 'b', 'c', 'ab', 'ac', 'bc', 'abc'], t: 'At least one = all seven regions = 29 + 21 + 14 + 9 + 6 + 4 + 6 = <b>89</b>.' } }) },
          { kind: 'explore', h: '"Exactly two" or "at least two"?', say: 'These are the 100 students from the first screen. Tap each button. "Exactly two" is the three parts around the middle. "At least two" also takes the middle, because three is more than two.',
            w: { type: 'vn3', ...SPORT, vals: { a: 24, b: 18, c: 12, ab: 8, ac: 4, bc: 5, abc: 4, n: 25 }, start: 'two' } },
          { kind: 'check', h: 'In a hostel, 8 students read all three papers P, Q and R. 14 read P and Q, 11 read Q and R, and 9 read P and R. Each pair number includes the 8. How many read exactly two papers?', opts: ['10', '34', '18', '26'], ans: 0, trap: 2,
            trapWhy: '18 is "at least two". It still holds the 8 who read all three papers.',
            work: [
              [R`\text{P and Q only} = 14 - 8 = 6`, 'Each pair holds the 8 who read all three. Take them out.'],
              [R`\text{Q and R only} = 11 - 8 = 3`, 'Do the same for each pair.'],
              [R`\text{P and R only} = 9 - 8 = 1`, ''],
              [R`\text{Exactly two} = 6 + 3 + 1 = \boxed{10}`, 'Add the three parts around the middle.'],
              R`Shortcut: exactly two $= (14 + 11 + 9) - 3 \times 8 = 34 - 24 = 10$.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`At least one $= A + B + C - (AB + BC + CA) + ABC$.`,
            R`Exactly two $= (AB + BC + CA) - 3 \times ABC$.`,
            R`At least two $=$ exactly two $+ ABC$.`] },
        ],
      },
      {
        id: 'max-min', title: 'Most and least overlap', line: '"Both" has a <em>ceiling</em> and a <em>floor</em>.',
        say: '"Both" can never be bigger than the smaller group. And A + B − both can never be more than the total. So "both" is at least A + B − total.',
        preview: { type: 'vnslide', names: ['Maths', 'Science'], total: 100, a: 70, b: 50, both: 40, range: true },
        screens: [
          { kind: 'explore', h: 'Move "both" to its limits.', say: '100 students: 70 like maths and 50 like science. Move the "Both" slider. It stops at 50: all of science is inside maths. It also stops at 20: then "neither" is 0.',
            w: { type: 'vnslide', names: ['Maths', 'Science'], total: 100, a: 70, b: 50, both: 40, range: true } },
          { kind: 'check', h: 'In a class of 40, 28 students like maths and 22 like science. At least how many students must like both?', opts: ['0', '22', '6', '10'], ans: 3, trap: 0,
            trapWhy: '0 would need 28 + 22 = 50 different students. The class has only 40. So at least 10 must be in both.',
            work: [
              [R`28 + 22 = 50`, 'Add the two groups.'],
              [R`50 - 40 = 10`, 'Only 40 students exist. So at least 10 of them are counted twice.'],
              [R`\text{Least "both"} = \boxed{10}`, 'This happens when "neither" is 0.'],
              R`The most "both" is the smaller group, 22.`,
            ], w: { type: 'vnslide', names: ['Maths', 'Science'], total: 40, a: 28, b: 22, both: 10, range: true } },
          { kind: 'check', h: 'Of 60 workers, 45 know Excel and 32 know Tally. At most how many workers know neither?', opts: ['0', '15', '28', '17'], ans: 1, trap: 0,
            trapWhy: '0 is the <b>least</b> number who know neither. The question asks for the most.',
            work: [
              [R`\text{Neither} = 60 - \text{inside}`, '"Neither" is largest when the circles cover the fewest workers.'],
              [R`\text{Fewest inside} = 45`, 'This happens when all 32 Tally users are inside the Excel circle. Then "both" = 32.'],
              [R`\text{Most neither} = 60 - 45 = \boxed{15}`, 'Take the bigger group away from the total.'],
            ], w: { type: 'vnslide', names: ['Excel', 'Tally'], total: 60, a: 45, b: 32, both: 32, range: true } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Most "both" $=$ the smaller group.`,
            R`Least "both" $= A + B -$ total (or 0, if this is below 0).`,
            R`Most "neither" $=$ total $-$ the bigger group.`] },
        ],
      },
    ],
    patterns: [
      {
        id: 'newspapers', title: 'Readers of two newspapers',
        q: 'In a town, 62% of families read The Hindu, 48% read a Tamil daily, and 18% read neither. What per cent of families read exactly one of the two papers?',
        opts: ['28%', '54%', '82%', '64%'], ans: 1, trap: 2,
        trapWhy: '82% is "at least one". It still holds the families who read both papers.',
        steps: [
          { h: 'Find "both" from the outside in', work: [
            [R`\text{Total} = 100\%`, 'All the families make 100%. This is the base.'],
            [R`\text{Inside} = 100 - 18 = 82\%`, 'Take "neither" away. 82% read at least one paper.'],
            [R`62 + 48 = 110\%`, 'Add the two circles.'],
            [R`\text{Both} = 110 - 82 = 28\%`, 'The circles add up to 110 but hold only 82. The extra 28 are counted twice.'],
          ] },
          { h: 'Fill the "only" parts', work: [
            [R`\text{Only The Hindu} = 62 - 28 = 34\%`, 'Take "both" away from each circle.'],
            [R`\text{Only Tamil} = 48 - 28 = 20\%`, ''],
            [R`\text{Exactly one} = 34 + 20 = \boxed{54\%}`, '"Exactly one" means one paper and not the other.'],
            [R`34 + 28 + 20 + 18 = 100 \;\checkmark`, 'The four regions fill the whole town.'],
            R`Shortcut: exactly one $=$ at least one $-$ both $= 82 - 28 = 54$.`,
          ], w: fill2(['Hindu', 'Tamil'], 100, 62, 48, 28, { u: '%', end: { r: ['a', 'b'], t: 'Exactly one = only Hindu + only Tamil = 34 + 20 = <b>54%</b>.' } }) },
        ],
        idea: 'Exactly one = at least one − both.', shortcut: R`\text{Exactly one} = A + B - 2 \times \text{both}`, trapNote: '"At least one" includes "both". "Exactly one" does not.',
      },
      {
        id: 'languages', title: 'Two languages, some take neither',
        q: 'A school has 300 students. 140 take Sanskrit, 95 take French and 115 take neither language. How many take only French?',
        opts: ['95', '90', '50', '45'], ans: 3, trap: 0,
        trapWhy: '95 is the whole French circle. It still holds the students who take both languages.',
        steps: [
          { h: 'Find "both"', work: [
            [R`\text{Inside} = 300 - 115 = 185`, 'Take "neither" away from the total.'],
            [R`140 + 95 = 235`, 'Add the two circles.'],
            [R`\text{Both} = 235 - 185 = 50`, 'The extra 50 are counted twice. They take both languages.'],
          ] },
          { h: 'Take "both" out of French', work: [
            [R`\text{Only French} = 95 - 50 = \boxed{45}`, 'Take "both" away from the French circle.'],
            [R`90 + 50 + 45 + 115 = 300 \;\checkmark`, 'Only Sanskrit = 140 − 50 = 90.'],
          ], w: fill2(['Sanskrit', 'French'], 300, 140, 95, 50) },
        ],
        idea: 'When "both" is not given, start from the outside: inside = total − neither.', shortcut: R`\text{Both} = A + B - (\text{total} - \text{neither})`, trapNote: 'Never use a whole circle as "only". Take "both" out first.',
      },
      {
        id: 'three-sports', title: 'Three games, none of them',
        q: 'A club has 120 members. 60 play tennis, 50 play badminton and 40 play squash. 20 play tennis and badminton, 15 play tennis and squash, 12 play badminton and squash, and 7 play all three. How many play none of the three games?',
        opts: ['17', '3', '10', '30'], ans: 2, trap: 0,
        trapWhy: '17 forgets to add back the 7 who play all three. They were added 3 times and taken away 3 times.',
        steps: [
          { h: 'Count "at least one"', work: [
            [R`60 + 50 + 40 = 150`, 'Add the three circles.'],
            [R`20 + 15 + 12 = 47`, 'Add the three pairs.'],
            [R`150 - 47 = 103`, 'Take away the pairs. People in two games were counted twice.'],
            [R`103 + 7 = 110`, 'Add back the 7 in all three. They were added 3 times and taken away 3 times.'],
          ] },
          { h: 'Take it from the total', work: [
            [R`\text{None} = 120 - 110 = \boxed{10}`, 'The rest are outside all three circles.'],
            R`The picture checks it: fill from the middle out, and the seven regions add up to 110.`,
          ], w: fill3(['Tennis', 'Badminton', 'Squash'], ['T', 'B', 'S'], 120, [60, 50, 40], [20, 15, 12], 7) },
        ],
        idea: 'Add the circles, take away the pairs, add back all three.', shortcut: R`A + B + C - (AB + BC + CA) + ABC`, trapNote: 'Do not stop after taking away the pairs. Add "all three" back once.',
      },
      {
        id: 'exactly-one', title: 'Exactly one of three',
        q: 'In a survey, 80 people read magazine X, 70 read Y and 60 read Z. 30 read X and Y, 25 read Y and Z, 20 read X and Z, and 10 read all three. How many read exactly one magazine?',
        opts: ['90', '145', '100', '55'], ans: 0, trap: 1,
        trapWhy: '145 is "at least one". It also counts the people who read two or three magazines.',
        steps: [
          { h: 'Fill the middle and the pairs', work: [
            [R`\text{All three} = 10`, 'Start in the middle.'],
            [R`\text{X and Y only} = 30 - 10 = 20`, 'Each pair includes the 10. Take them out.'],
            [R`\text{Y and Z only} = 25 - 10 = 15`, ''],
            [R`\text{X and Z only} = 20 - 10 = 10`, ''],
          ] },
          { h: 'Fill the "only" parts', work: [
            [R`\text{Only X} = 80 - 20 - 10 - 10 = 40`, 'Take away every other part inside X.'],
            [R`\text{Only Y} = 70 - 20 - 15 - 10 = 25`, ''],
            [R`\text{Only Z} = 60 - 10 - 15 - 10 = 25`, ''],
            [R`\text{Exactly one} = 40 + 25 + 25 = \boxed{90}`, ''],
            R`Shortcut: $210 - 2 \times 75 + 3 \times 10 = 90$. Here 210 is the three circles and 75 is the three pairs.`,
            R`Why it works: $\Sigma A$ counts an exactly-two person 2 times. It counts an all-three person 3 times.`,
            R`$\Sigma AB$ counts an exactly-two person 1 time. It counts an all-three person 3 times.`,
            R`So $\Sigma A - 2\,\Sigma AB$ counts exactly-two people 0 times and all-three people $-3$ times. Add $3 \times ABC$ to make that 0.`,
          ], w: fill3(['X', 'Y', 'Z'], ['X', 'Y', 'Z'], null, [80, 70, 60], [30, 20, 25], 10, { end: { r: ['a', 'b', 'c'], t: 'Exactly one = the three outer parts = 40 + 25 + 25 = <b>90</b>.' } }) },
        ],
        idea: 'Fill from the middle out. Then add only the outer parts.', shortcut: R`\text{Exactly one} = \Sigma A - 2\,\Sigma AB + 3\,ABC`, trapNote: '"Exactly one" leaves out the pairs and the middle. "At least one" keeps them.',
      },
      {
        id: 'max-min', title: 'Most and least in both',
        q: 'In a group of 50 students, 35 passed in Hindi and 30 passed in English. What are the most and the least numbers of students who could have passed in both?',
        opts: ['30 and 0', '35 and 15', '30 and 5', '30 and 15'], ans: 3, trap: 0,
        trapWhy: '0 is not possible. 35 + 30 = 65 is more than the 50 students. So at least 15 are in both.',
        steps: [
          { h: 'The most', work: [
            [R`\text{Most both} = 30`, '"Both" cannot be bigger than the smaller group. All 30 English passes sit inside Hindi.'],
          ] },
          { h: 'The least', work: [
            [R`35 + 30 = 65`, 'Add the two groups.'],
            [R`65 - 50 = 15`, 'Only 50 students exist. So at least 15 are counted twice.'],
            [R`\text{Answer} = \boxed{30 \text{ and } 15}`, 'Move the "Both" slider: it stops at 30 and at 15.'],
          ], w: { type: 'vnslide', names: ['Hindi', 'English'], total: 50, a: 35, b: 30, both: 15, range: true } },
        ],
        idea: '"Both" lies between A + B − total and the smaller group.', shortcut: R`A + B - n \le \text{both} \le \min(A, B)`, trapNote: 'The least is 0 only when A + B is not more than the total.',
      },
    ],
    practice: [
      { q: 'In a group of 75 people, 48 drink tea, 35 drink coffee and 15 drink both. How many drink neither?', opts: ['22', '7', '68', '8'], ans: 1, trap: 2,
        trapWhy: '68 is the number who drink at least one. The question asks for the rest.',
        work: [
          [R`48 + 35 = 83`, 'Add the two circles.'],
          [R`83 - 15 = 68`, 'Take away "both" once. 68 drink at least one.'],
          [R`\text{Neither} = 75 - 68 = \boxed{7}`, ''],
        ], w: fill2(['Tea', 'Coffee'], 75, 48, 35, 15) },
      { q: 'In a class, 25 students take only music, 18 take only dance and 12 take both. Every student takes at least one. How many students are in the class?', opts: ['43', '31', '55', '67'], ans: 2, trap: 1,
        trapWhy: '31 takes "both" away from the "only" numbers. But "only" numbers do not hold "both", so nothing is counted twice.',
        work: [
          [R`25 + 18 + 12 = 55`, 'The three regions do not overlap. So just add them.'],
          [R`\text{Class} = \boxed{55}`, 'No one is outside the circles.'],
        ], w: fill2(['Music', 'Dance'], 55, 37, 30, 12) },
      { q: 'Of 400 voters, 55% watch news on TV, 40% read news online and 20% do both. How many voters do neither?', opts: ['100', '20', '140', '80'], ans: 0, trap: 1,
        trapWhy: '20 comes from 100 − 55 − 40 = 5%, and 5% of 400 = 20. That forgets to take away "both" once.',
        work: [
          [R`55 + 40 = 95\%`, 'Add the two circles.'],
          [R`95 - 20 = 75\%`, 'Take away "both" once. 75% do at least one.'],
          [R`\text{Neither} = 100 - 75 = 25\%`, 'All the voters make 100%. This is the base.'],
          [R`25\% \text{ of } 400 = \dfrac{1}{4} \times 400`, '25% = 1/4.'],
          [R`= \boxed{100}`, '400 ÷ 4 = 100.'],
        ], w: fill2(['TV', 'Online'], 100, 55, 40, 20, { u: '%' }) },
      { q: 'In a college, 70% of the students like cricket and 50% like football. Every student likes at least one of the two. What per cent like only football?', opts: ['50%', '20%', '30%', '70%'], ans: 2, trap: 0,
        trapWhy: '50% is the whole football circle. It still holds the students who like both games.',
        work: [
          [R`70 + 50 = 120\%`, 'Add the two circles. All the students make 100%.'],
          [R`\text{Both} = 120 - 100 = 20\%`, 'No one is outside. So the extra 20 is counted twice.'],
          [R`\text{Only football} = 50 - 20 = \boxed{30\%}`, ''],
        ], w: fill2(['Cricket', 'Football'], 100, 70, 50, 20, { u: '%' }) },
      { q: 'In a library survey, 45 members read fiction, 38 read poetry and 30 read biography. 15 read fiction and poetry, 12 read fiction and biography, 10 read poetry and biography, and 5 read all three. How many read at least one of the three?', opts: ['76', '113', '86', '81'], ans: 3, trap: 0,
        trapWhy: '76 stops after taking away the pairs. Add back the 5 who read all three.',
        work: [
          [R`45 + 38 + 30 = 113`, 'Add the three circles.'],
          [R`15 + 12 + 10 = 37`, 'Add the three pairs.'],
          [R`113 - 37 = 76`, 'Take away the pairs.'],
          [R`76 + 5 = \boxed{81}`, 'Add back "all three" once.'],
        ], w: fill3(['Fiction', 'Poetry', 'Biography'], ['F', 'P', 'B'], null, [45, 38, 30], [15, 12, 10], 5, { end: { r: ['a', 'b', 'c', 'ab', 'ac', 'bc', 'abc'], t: 'At least one = all seven regions = 23 + 18 + 13 + 10 + 7 + 5 + 5 = <b>81</b>.' } }) },
      { q: 'In a colony, 22 families own a car and a bike, 15 own a bike and a scooter, and 12 own a car and a scooter. 6 families own all three. Each pair number includes the 6. How many families own exactly two of the three?', opts: ['49', '37', '31', '43'], ans: 2, trap: 1,
        trapWhy: '37 is "at least two". It still holds the 6 families who own all three.',
        work: [
          [R`22 + 15 + 12 = 49`, 'Add the three pairs.'],
          [R`3 \times 6 = 18`, 'The 6 in the middle sit in each of the 3 pairs.'],
          [R`\text{Exactly two} = 49 - 18 = \boxed{31}`, 'Take the middle out of each pair.'],
          R`Check: $16 + 9 + 6 = 31$. These are $22 - 6$, $15 - 6$ and $12 - 6$.`,
        ] },
      { q: 'Of 30 students, 24 passed in Science and 21 passed in Maths. At least how many students passed in both?', opts: ['15', '21', '3', '9'], ans: 0, trap: 1,
        trapWhy: '21 is the <b>most</b> who could pass both. The question asks for the least.',
        work: [
          [R`24 + 21 = 45`, 'Add the two groups.'],
          [R`45 - 30 = \boxed{15}`, 'Only 30 students exist. So at least 15 are counted twice.'],
        ], w: { type: 'vnslide', names: ['Science', 'Maths'], total: 30, a: 24, b: 21, both: 15, range: true } },
      { q: 'A housing society has 150 flats. 90 flats have a car and 70 have a two-wheeler. At most how many flats have neither?', opts: ['10', '60', '0', '80'], ans: 1, trap: 2,
        trapWhy: '0 is the <b>least</b> number with neither. The question asks for the most.',
        work: [
          [R`\text{Neither} = 150 - \text{inside}`, 'Neither is largest when the circles cover the fewest flats.'],
          [R`\text{Fewest inside} = 90`, 'All 70 two-wheeler flats sit inside the car circle.'],
          [R`\text{Most neither} = 150 - 90 = \boxed{60}`, ''],
        ], w: { type: 'vnslide', names: ['Car', 'Two-wheeler'], total: 150, a: 90, b: 70, both: 70, range: true } },
      { ref: 'p1-2015-06-I-q029', work: [
        'At least four subjects = passed all five, or passed exactly four.',
        [R`\text{Passed all five} = 5{,}583`, 'Given in the list.'],
        [R`\text{Pass 4 of 5} = \text{fail exactly 1}`, 'With five subjects, passing four means failing just one.'],
        [R`75 + 145 + 140 = 360`, 'Add "failed in English only", "Physics only" and "Chemistry only".'],
        [R`360 + 200 + 157 = 717`, 'Add "Mathematics only" and "Bio-science only". So 717 passed exactly four.'],
        [R`5{,}583 + 717 = \boxed{6{,}300}`, 'All five, plus exactly four.'],
        R`The trap: "passed in three subjects only" (1,400) is not "at least four". Leave it out.`,
      ] },
      { q: 'In an examination, 30% of the students failed in Paper A, 25% failed in Paper B and 10% failed in both. What per cent failed in exactly one paper?', opts: ['45%', '55%', '25%', '35%'], ans: 3, trap: 0,
        trapWhy: '45% is "failed at least one". It still holds the 10% who failed both.',
        work: [
          [R`\text{Only A} = 30 - 10 = 20\%`, 'Take "both" away from each circle.'],
          [R`\text{Only B} = 25 - 10 = 15\%`, ''],
          [R`\text{Exactly one} = 20 + 15 = \boxed{35\%}`, ''],
        ], w: fill2(['Paper A', 'Paper B'], 100, 30, 25, 10, { u: '%', end: { r: ['a', 'b'], t: 'Exactly one = only A + only B = 20 + 15 = <b>35%</b>.' } }) },
      { q: 'A hostel has 120 students. 70 read a Hindi paper, 60 an English paper and 50 a Marathi paper. 30 read Hindi and English, 25 Hindi and Marathi, 20 English and Marathi, and 10 read all three. How many read only one paper?', opts: ['115', '60', '45', '70'], ans: 1, trap: 0,
        trapWhy: '115 is "at least one". It also counts the students who read two or three papers.',
        work: [
          [R`\text{H \& E only} = 30 - 10 = 20`, 'Take the 10 in the middle out of each pair.'],
          [R`\text{H \& M only} = 25 - 10 = 15`, ''],
          [R`\text{E \& M only} = 20 - 10 = 10`, ''],
          [R`\text{Only Hindi} = 70 - 20 - 15 - 10 = 25`, 'Take away every other part inside the Hindi circle.'],
          [R`\text{Only English} = 60 - 20 - 10 - 10`, ''],
          [R`= 20`, ''],
          [R`\text{Only Marathi} = 50 - 15 - 10 - 10`, ''],
          [R`= 15`, ''],
          [R`\text{Only one} = 25 + 20 + 15 = \boxed{60}`, ''],
        ], w: fill3(['Hindi', 'English', 'Marathi'], ['H', 'E', 'M'], 120, [70, 60, 50], [30, 25, 20], 10, { end: { r: ['a', 'b', 'c'], t: 'Only one = the three outer parts = 25 + 20 + 15 = <b>60</b>.' } }) },
    ],
    sheet: [
      ['Two groups', R`At least one $= A + B - \text{both}$. Neither $=$ total $-$ at least one.`],
      ['Only', R`Only A $= A - \text{both}$. Exactly one $=$ at least one $-$ both.`],
      ['Order', R`Fill from the middle out: both → only → neither. No "both"? Inside $=$ total $-$ neither.`],
      ['Three groups', R`At least one $= A + B + C - (AB + BC + CA) + ABC$.`],
      ['Exactly', R`Exactly two $= (AB + BC + CA) - 3\,ABC$. At least two $=$ exactly two $+ ABC$.`],
      ['Exactly one', R`$\Sigma A - 2\,\Sigma AB + 3\,ABC$, where $\Sigma$ means "add all three".`],
      ['Limits', R`Most both $=$ smaller group. Least both $= A + B -$ total (or 0).`],
    ],
  });
})();
