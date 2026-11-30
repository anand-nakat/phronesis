/* Learn chapter: Categorical propositions and the syllogism (Unit 6) */
(() => {
  const AR = [
    'Both A and R are true, and R is the correct explanation of A',
    'Both A and R are true, but R is NOT the correct explanation of A',
    'A is true, but R is false',
    'A is false, but R is true',
  ];

  /* ---------- widgets ---------- */
  let uid = 0;
  const SENT = {
    A: (s, p) => `All ${s} are ${p}`,
    E: (s, p) => `No ${s} are ${p}`,
    I: (s, p) => `Some ${s} are ${p}`,
    O: (s, p) => `Some ${s} are not ${p}`,
  };
  const segH = (key, items, cur) => `<div class="ln-seg">${items.map(([v, t]) => `<button type="button" data-${key}="${v}" class="${String(v) === String(cur) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const bindSeg = (root, key, fn) => root.querySelectorAll(`[data-${key}]`).forEach((b) => (b.onclick = () => fn(b.dataset[key])));

  // A/E/I/O: two-circle Venn diagram, quantity, quality, distribution, Boolean form
  LW.lrprop = function (root, o) {
    const s = o.s || 'students', p = o.p || 'hostellers', id = 'lrv' + ++uid;
    const F = {
      A: { n: 'Universal affirmative', q: 'Universal', l: 'Affirmative', ds: true, dp: false, b: 'SP̄ = 0', v: `The part of S outside P is shaded: it is empty. Every ${s.replace(/s$/, '')} is inside P.` },
      E: { n: 'Universal negative', q: 'Universal', l: 'Negative', ds: true, dp: true, b: 'SP = 0', v: 'The overlap is shaded: nothing is both S and P.' },
      I: { n: 'Particular affirmative', q: 'Particular', l: 'Affirmative', ds: false, dp: false, b: 'SP ≠ 0', v: 'An x in the overlap: at least one thing is both S and P.' },
      O: { n: 'Particular negative', q: 'Particular', l: 'Negative', ds: false, dp: true, b: 'SP̄ ≠ 0', v: 'An x in S outside P: at least one S is not P.' },
    };
    let k = o.start || 'A';
    const draw = () => {
      const f = F[k];
      const sTerm = f.ds ? `<b class="d">${s}</b>` : s, pTerm = f.dp ? `<b class="d">${p}</b>` : p;
      const sent = { A: `All ${sTerm} are ${pTerm}.`, E: `No ${sTerm} are ${pTerm}.`, I: `Some ${sTerm} are ${pTerm}.`, O: `Some ${sTerm} are not ${pTerm}.` }[k];
      const sh = k === 'A' ? `<circle cx="100" cy="78" r="56" class="sh" mask="url(#${id}m)"/>` : k === 'E' ? `<circle cx="160" cy="78" r="56" class="sh" clip-path="url(#${id}c)"/>` : '';
      const x = k === 'I' ? '<text x="130" y="86" class="x" text-anchor="middle">x</text>' : k === 'O' ? '<text x="72" y="86" class="x" text-anchor="middle">x</text>' : '';
      root.innerHTML = `<div class="lr-w">${segH('k', [['A', 'A'], ['E', 'E'], ['I', 'I'], ['O', 'O']], k)}
        <div class="lr-prop"><svg class="venn" viewBox="0 0 260 160" role="img" aria-label="Venn diagram of the ${k} proposition">
          <defs><clipPath id="${id}c"><circle cx="100" cy="78" r="56"/></clipPath>
          <mask id="${id}m"><rect x="0" y="0" width="260" height="160" fill="white"/><circle cx="160" cy="78" r="56" fill="black"/></mask></defs>
          ${sh}<circle cx="100" cy="78" r="56" class="cs"/><circle cx="160" cy="78" r="56" class="cp"/>${x}
          <text x="52" y="22" class="sl">S</text><text x="200" y="22" class="pl">P</text>
          <text x="88" y="152" class="t" text-anchor="middle">${s}</text><text x="172" y="152" class="t" text-anchor="middle">${p}</text></svg>
          <div class="info"><div class="lr-sent">${k}: ${sent}</div>
            <div class="lr-chips"><span class="ln-chip blue">${f.n}</span><span class="ln-chip">Quantity: ${f.q}</span><span class="ln-chip">Quality: ${f.l}</span></div>
            <div class="lr-chips"><span class="ln-chip ${f.ds ? 'green' : ''}">S ${f.ds ? 'distributed' : 'undistributed'}</span><span class="ln-chip ${f.dp ? 'green' : ''}">P ${f.dp ? 'distributed' : 'undistributed'}</span><span class="ln-chip warn">Boolean: ${f.b}</span></div>
            <p class="lr-small">${f.v} Underlined terms are distributed: the sentence says something about every member of that class.</p></div></div></div>`;
      bindSeg(root, 'k', (v) => { k = v; draw(); });
    };
    draw();
  };

  // the square of opposition. mode 'rel': pick a pair and read its rule. mode 'infer': give one corner a value, see the rest
  LW.lrsquare = function (root, o) {
    const s = o.s || 'judges', p = o.p || 'vegetarians';
    const P = { A: [60, 48], E: [260, 48], I: [60, 192], O: [260, 192] };
    const REL = { AE: 'contrary', IO: 'subcontrary', AO: 'contradictory', EI: 'contradictory', AI: 'subaltern', EO: 'subaltern' };
    const RULE = {
      contradictory: ['Contradictories', 'They cannot both be true and cannot both be false. Exactly one is true. They differ in quantity and in quality.'],
      contrary: ['Contraries', 'They cannot both be true, but they can both be false. They differ in quality only.'],
      subcontrary: ['Subcontraries', 'They cannot both be false, but they can both be true. They differ in quality only.'],
      subaltern: ['Subalternation', 'Truth flows down from the universal to the particular. Falsity flows up from the particular to the universal. They differ in quantity only.'],
    };
    const key = (a, b) => [a, b].sort().join('');
    const derive = (k, v, y) => {
      if (y === k) return [v, 'Given.'];
      const r = REL[key(k, y)];
      if (r === 'contradictory') return [!v, `${k} and ${y} are contradictories: exactly one is true.`];
      if (r === 'contrary') return v ? [false, `${k} and ${y} are contraries: they cannot both be true.`] : [null, `${k} and ${y} are contraries: they can both be false, so no value follows.`];
      if (r === 'subcontrary') return v ? [null, `${k} and ${y} are subcontraries: they can both be true, so no value follows.`] : [true, `${k} and ${y} are subcontraries: they cannot both be false.`];
      if ('AE'.includes(k)) return v ? [true, `Truth flows down from ${k} to ${y}.`] : [null, `A false universal says nothing about its particular ${y}.`];
      return v ? [null, `A true particular says nothing about its universal ${y}.`] : [false, `Falsity flows up from ${k} to ${y}.`];
    };
    const cls = (v) => (v === true ? 'T' : v === false ? 'F' : 'U');
    const word = (v) => (v === true ? 'TRUE' : v === false ? 'FALSE' : 'UNDETERMINED');
    const mode = o.mode || 'infer';
    let g = (o.start && o.start.k) || 'A', gv = o.start ? o.start.v !== false : true, pair = o.pair || 'AO';
    const line = (a, b, on) => {
      const [x1, y1] = P[a], [x2, y2] = P[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
      return `<line x1="${x1 + ux * 24}" y1="${y1 + uy * 24}" x2="${x2 - ux * 24}" y2="${y2 - uy * 24}" class="${on ? 'on' : ''}"/>`;
    };
    const draw = () => {
      const val = {}; 'AEIO'.split('').forEach((y) => (val[y] = mode === 'infer' ? derive(g, gv, y) : null));
      const onL = (a, b) => (mode === 'infer' ? a === g || b === g : key(a, b) === pair);
      const onR = (r) => (mode === 'infer' ? Object.keys(REL).some((kk) => REL[kk] === r && kk.includes(g)) : REL[pair] === r);
      const lines = [['A', 'E'], ['I', 'O'], ['A', 'I'], ['E', 'O'], ['A', 'O'], ['E', 'I']].map(([a, b]) => line(a, b, onL(a, b))).join('');
      const corners = 'AEIO'.split('').map((y) => {
        const [x, yy] = P[y], c = mode === 'infer' ? cls(val[y][0]) + (y === g ? ' g' : '') : pair.includes(y) ? 'pick' : '';
        const vy = yy < 120 ? yy - 30 : yy + 40;
        return `<circle cx="${x}" cy="${yy}" r="21" class="${c}" data-c="${y}"/><text x="${x}" y="${yy + 6}" class="k" text-anchor="middle">${y}</text>
          ${mode === 'infer' ? `<text x="${x}" y="${vy}" class="v ${cls(val[y][0])}" text-anchor="middle">${word(val[y][0])}</text>` : ''}`;
      }).join('');
      const lab = (x, y, t, r, rot) => `<text x="${x}" y="${y}" class="rl${onR(r) ? ' on' : ''}" text-anchor="middle"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${t}</text>`;
      const svg = `<svg class="pic" viewBox="0 0 320 250" role="img" aria-label="Square of opposition">${lines}
        <rect x="112" y="112" width="96" height="16" rx="4" class="bgl"/>
        ${lab(160, 42, 'contraries', 'contrary')}${lab(160, 209, 'subcontraries', 'subcontrary')}
        ${lab(46, 120, 'subaltern', 'subaltern', -90)}${lab(274, 120, 'subaltern', 'subaltern', 90)}${lab(160, 124, 'contradictories', 'contradictory')}${corners}</svg>`;
      let body;
      if (mode === 'infer') {
        body = `<div class="lr-w lr-sq"><div class="lr-ctl"><span class="lab">Given:</span>${segH('g', [['A', 'A'], ['E', 'E'], ['I', 'I'], ['O', 'O']], g)}${segH('v', [['1', 'is true'], ['0', 'is false']], gv ? '1' : '0')}</div>${svg}
          <div class="lr-rows">${'AEIO'.split('').map((y) => `<div class="lr-row${y === g ? ' given' : ''}"><span class="k">${y}</span><span class="s">${SENT[y](s, p)}.</span><span class="vv ${cls(val[y][0])}">${word(val[y][0])}</span><span class="r">${val[y][1]}</span></div>`).join('')}</div>
          <p class="ln-res">${('AE'.includes(g) && gv) || ('IO'.includes(g) && !gv) ? '<b>A universal is true or a particular is false:</b> all four values follow.' : '<b>A universal is false or a particular is true:</b> only the contradictory follows. The other two are undetermined.'}</p></div>`;
      } else {
        const r = RULE[REL[pair]], [a, b] = pair.split('');
        body = `<div class="lr-w lr-sq"><div class="lr-ctl"><span class="lab">Pair:</span>${segH('pr', [['AO', 'A–O'], ['EI', 'E–I'], ['AE', 'A–E'], ['IO', 'I–O'], ['AI', 'A–I'], ['EO', 'E–O']], pair)}</div>${svg}
          <div class="ln-formula"><b>${r[0]}</b><br>${r[1]}</div>
          <div class="lr-rows"><div class="lr-row"><span class="k">${a}</span><span class="s">${SENT[a](s, p)}.</span><span></span></div><div class="lr-row"><span class="k">${b}</span><span class="s">${SENT[b](s, p)}.</span><span></span></div></div></div>`;
      }
      root.innerHTML = body;
      bindSeg(root, 'g', (v) => { g = v; draw(); });
      bindSeg(root, 'v', (v) => { gv = v === '1'; draw(); });
      bindSeg(root, 'pr', (v) => { pair = v; draw(); });
      root.querySelectorAll('[data-c]').forEach((c) => (c.onclick = () => {
        const y = c.dataset.c;
        if (mode === 'infer') g = y;
        else if (!pair.includes(y)) pair = key(pair[1], y);
        draw();
      }));
    };
    draw();
  };

  // conversion, obversion, contraposition for each form
  LW.lrinfer = function (root, o) {
    const s = o.s || 'voters', p = o.p || 'citizens', n = (x) => 'non-' + x;
    const D = {
      conv: {
        name: 'Conversion', how: 'Swap S and P. Keep the quality.',
        A: ['lim', `Some ${p} are ${s}`, `All ${p} are ${s}`, `"${p}" is undistributed in the premise (the predicate of an A). As the subject of "All ${p} ..." it would be distributed. So only "Some ${p} are ${s}" follows: conversion by limitation.`],
        E: ['ok', `No ${p} are ${s}`, '', 'E distributes both terms. Swapping them distributes nothing new, so the converse is equivalent.'],
        I: ['ok', `Some ${p} are ${s}`, '', 'I distributes neither term. Swapping them distributes nothing new, so the converse is equivalent.'],
        O: ['no', '', `Some ${p} are not ${s}`, `"${s}" is undistributed in the premise (the subject of an O). As the predicate of a negative it would become distributed. So an O has no converse.`],
      },
      obv: {
        name: 'Obversion', how: 'Change the quality (affirmative ↔ negative). Put non-P in place of P.',
        A: ['ok', `No ${s} are ${n(p)}`, '', 'Two negatives cancel: "no ... non-" says the same as "all".'],
        E: ['ok', `All ${s} are ${n(p)}`, '', 'Every S is outside P, so every S is in non-P.'],
        I: ['ok', `Some ${s} are not ${n(p)}`, '', '"Not non-P" is P again, so nothing changes in meaning.'],
        O: ['ok', `Some ${s} are ${n(p)}`, '', 'An S that is not P is an S that is non-P.'],
      },
      contra: {
        name: 'Contraposition', how: 'Swap S and P, and put the complement for both. In steps: obvert, convert, obvert.',
        A: ['ok', `All ${n(p)} are ${n(s)}`, '', 'Every step is valid, so the contrapositive is equivalent.', [`No ${s} are ${n(p)}`, `No ${n(p)} are ${s}`, `All ${n(p)} are ${n(s)}`]],
        E: ['lim', `Some ${n(p)} are not ${n(s)}`, `No ${n(p)} are ${n(s)}`, 'The obverse is an A. An A converts only by limitation, so the contrapositive of E is only by limitation.', [`All ${s} are ${n(p)}`, `Some ${n(p)} are ${s}`, `Some ${n(p)} are not ${n(s)}`]],
        I: ['no', '', `Some ${n(p)} are not ${n(s)}`, 'The obverse of an I is an O, and an O cannot be converted. So an I has no contrapositive.', [`Some ${s} are not ${n(p)}`, null]],
        O: ['ok', `Some ${n(p)} are not ${n(s)}`, '', 'The obverse of an O is an I, and an I converts simply. So the contrapositive of O is valid.', [`Some ${s} are ${n(p)}`, `Some ${n(p)} are ${s}`, `Some ${n(p)} are not ${n(s)}`]],
      },
    };
    let k = o.start || 'A', op = o.op || 'conv';
    const VD = { ok: 'Valid: equivalent', lim: 'Only by limitation', no: 'No valid result' };
    const down = '<svg viewBox="0 0 16 22"><path d="M8 1v19M2 14l6 6 6-6"/></svg>';
    const draw = () => {
      const d = D[op][k], [v, res, bad, why, chain] = d;
      const ch = chain ? `<div class="lr-chain"><span>${SENT[k](s, p)}</span><i>obvert →</i><span>${chain[0]}</span><i>${k === 'E' ? 'convert by limitation →' : 'convert →'}</i>${chain[1] ? `<span>${chain[1]}</span><i>obvert →</i><span>${chain[2]}</span>` : '<span class="stop">an O cannot be converted</span>'}</div>` : '';
      root.innerHTML = `<div class="lr-w lr-inf"><div class="lr-ctl">${segH('k', [['A', 'A'], ['E', 'E'], ['I', 'I'], ['O', 'O']], k)}${segH('op', [['conv', 'Convert'], ['obv', 'Obvert'], ['contra', 'Contrapose']], op)}</div>
        <div class="box"><div class="lr-sent">${k}: ${SENT[k](s, p)}.</div></div>
        <div class="arrow">${down}<span>${D[op].name}: ${D[op].how}</span></div>
        <div class="box res ${v}"><span class="vd">${VD[v]}</span>${res ? `<div class="lr-sent">${res}.</div>` : ''}${bad ? `<div class="bad">${bad}.</div>` : ''}</div>
        ${ch}<p class="ln-res">${why}</p></div>`;
      bindSeg(root, 'k', (x) => { k = x; draw(); });
      bindSeg(root, 'op', (x) => { op = x; draw(); });
    };
    draw();
  };

  // the four figures: where the middle term sits
  LW.lrfig = function (root, o) {
    const F = {
      1: { maj: ['M', 'P'], min: ['S', 'M'], w: 'M is the subject of the major premise and the predicate of the minor.', r: 'Major premise universal; minor premise affirmative.', c: 'All four: A, E, I, O. Aristotle\'s "perfect" figure.', m: [['AAA', 'Barbara'], ['EAE', 'Celarent'], ['AII', 'Darii'], ['EIO', 'Ferio']] },
      2: { maj: ['P', 'M'], min: ['S', 'M'], w: 'M is the predicate of both premises.', r: 'Major premise universal; one premise negative.', c: 'Only negatives: E, O.', m: [['EAE', 'Cesare'], ['AEE', 'Camestres'], ['EIO', 'Festino'], ['AOO', 'Baroco']] },
      3: { maj: ['M', 'P'], min: ['M', 'S'], w: 'M is the subject of both premises.', r: 'Minor premise affirmative; conclusion particular.', c: 'Only particulars: I, O.', m: [['IAI', 'Disamis'], ['AII', 'Datisi'], ['OAO', 'Bocardo'], ['EIO', 'Ferison']] },
      4: { maj: ['P', 'M'], min: ['M', 'S'], w: 'M is the predicate of the major premise and the subject of the minor.', r: 'If the major is affirmative, the minor is universal. If the minor is affirmative, the conclusion is particular. If a premise is negative, the major is universal.', c: 'E, I, O, never A. Called the Galenian figure.', m: [['AEE', 'Camenes'], ['IAI', 'Dimaris'], ['EIO', 'Fresison']] },
    };
    let f = String(o.start || 1);
    const tm = (t) => `<span class="tm ${t}">${t}</span>`;
    const draw = () => {
      const x = F[f], a = x.maj.indexOf('M'), b = x.min.indexOf('M');
      const cx = (i) => (i ? 50 : 14);
      root.innerHTML = `<div class="lr-w lr-fig">${segH('f', [['1', 'Fig 1'], ['2', 'Fig 2'], ['3', 'Fig 3'], ['4', 'Fig 4']], f)}
        <div class="body"><div class="prem">
          <span class="lab">Major premise</span>${tm(x.maj[0])}<span class="dash">–</span>${tm(x.maj[1])}
          <span class="lab">Minor premise</span>${tm(x.min[0])}<span class="dash">–</span>${tm(x.min[1])}
          <span class="rule"></span>
          <span class="lab">Conclusion</span>${tm('S')}<span class="dash">–</span>${tm('P')}</div>
          <svg class="shape" viewBox="0 0 64 64" aria-label="Where the two middle terms sit"><line x1="${cx(a)}" y1="14" x2="${cx(b)}" y2="50"/>
            ${[0, 1].map((i) => `<circle cx="${cx(i)}" cy="14" r="6" class="${i === a ? 'm' : ''}"/><circle cx="${cx(i)}" cy="50" r="6" class="${i === b ? 'm' : ''}"/>`).join('')}</svg></div>
        <div class="ln-formula"><b>${x.w}</b><br>Special rules: ${x.r}<br>Conclusions it can prove: ${x.c}</div>
        <div class="moods">${x.m.map(([l, nm]) => `<span><b>${l}</b>${nm}</span>`).join('')}</div>
        <p class="ln-res">The ${x.m.length} unconditionally valid moods of figure ${f}. Each name's vowels give the mood.</p></div>`;
      bindSeg(root, 'f', (v) => { f = v; draw(); });
    };
    draw();
  };

  /* ---------- chapter ---------- */
  learnAdd({
    id: 'lr-categorical', title: 'Categorical propositions and the syllogism', minutes: 40, css: true,
    blurb: 'A, E, I, O propositions, the square of opposition, immediate inference, mood and figure, syllogism rules.',
    notes: { file: '06-logical-reasoning', sections: ['3. Categorical propositions', '4. Classical square of opposition (High)', '5. Immediate inference and logical equivalence (High)', '6. Mood and figure; rules of the syllogism', 'Square of opposition and immediate inference: missing members', 'Syllogism: rules by figure, names and counts'] },
    ideas: [
      {
        id: 'forms', title: 'A, E, I, O: the four forms', line: 'Every standard proposition says <em>All, No, Some, or Some ... not</em>.',
        say: 'A categorical proposition has four parts: a quantifier, a subject term, a copula and a predicate term. The copula ("are", "are not") joins subject and predicate. Quantity (universal or particular) and quality (affirmative or negative) give four forms.',
        preview: { type: 'lrprop', start: 'A' },
        screens: [
          { kind: 'explore', h: 'Tap each form.', say: 'Watch the Venn diagram and the chips. A shaded part is empty. An x means "at least one thing is here". Memory aid: <b>AffIrmo</b> (I affirm) gives A and I; <b>nEgO</b> (I deny) gives E and O.', w: { type: 'lrprop', start: 'A' } },
          { kind: 'check', h: 'In "Some sitar players are not singers", which term is distributed?', opts: ['Only the predicate, "singers"', 'Only the subject, "sitar players"', 'Both terms', 'Neither term'], ans: 0, trap: 1,
            trapWhy: 'The subject comes first, so it looks important. But "some" covers only part of the class. Only universals distribute the subject.',
            work: [
              { t: 'The form is "Some S are not P", so it is an O.', n: 'Particular ("some") and negative ("not").' },
              { t: 'The subject "sitar players" is distributed.', ok: false, n: 'Universals distribute the subject. An O is particular. This removes "only the subject" and "both terms".' },
              { t: 'The predicate "singers" is distributed.', ok: true, n: 'Negatives distribute the predicate. These sitar players are shut out of the whole class of singers. This removes "neither term".' },
              { t: 'Answer: <b>only the predicate, "singers"</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Translate first.', say: 'NTA often uses everyday words. Put each sentence in its standard form before you do anything else.', w: { type: 'sort', buckets: ['A', 'E', 'I', 'O'], ask: 'Which standard form is it?', items: [
            { t: 'Every member of the club is a graduate.', b: 0, why: 'Every, each and any mean "all".' },
            { t: 'Bats are never cold-blooded.', b: 1, why: '"Never" gives "No bats are cold-blooded".' },
            { t: 'Most teachers are readers.', b: 2, why: '"Most" and "almost all" are treated as "some".' },
            { t: 'Painters are seldom rich.', b: 3, why: 'Seldom, hardly and rarely give "Some painters are not rich".' },
            { t: 'Not all birds are fliers.', b: 3, why: '"Not all S are P" means "Some S are not P".' },
            { t: 'Only members may vote.', b: 0, why: '"Only S are P" means "All P are S": all voters are members.' },
            { t: 'Ram is a musician.', b: 0, why: 'A singular sentence is treated as universal (A).' },
          ] } },
          { kind: 'check', h: 'A notice says: "None but ticket holders are admitted." In standard form, this is:', opts: ['All admitted persons are ticket holders.', 'All ticket holders are admitted persons.', 'No ticket holders are admitted persons.', 'Some ticket holders are not admitted persons.'], ans: 0, trap: 1,
            trapWhy: 'This keeps the words in their order. But "none but" turns the sentence around: the term after "none but" becomes the predicate.',
            work: [
              { t: '"None but S are P" means "All P are S".', n: '"Only" and "alone" work the same way.' },
              { t: 'The notice is a negative or a particular proposition.', ok: false, n: 'It says something about every admitted person, so it is a universal affirmative. This removes the "No" and the "Some ... not" options.' },
              { t: 'The notice promises entry to every ticket holder.', ok: false, n: 'It only limits who gets in. So "All ticket holders are admitted persons" is wrong.' },
              { t: 'Every admitted person holds a ticket.', ok: true, n: 'Swap the terms: All admitted persons are ticket holders.' },
              { t: 'Answer: <b>All admitted persons are ticket holders</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'A = All S is P; E = No S is P; I = Some S is P; O = Some S is not P. The copula joins S and P.',
            'Distribution: A subject only; E both; I neither; O predicate only. Memory aid: "Un-Sub, Neg-Pred" (universals distribute the subject, negatives the predicate).',
            'Boolean: A SP̄ = 0; E SP = 0; I SP ≠ 0; O SP̄ ≠ 0.',
            'Most, almost all = I. Seldom, hardly, not all = O. Never = E. Only, none but S are P = All P are S.'] },
        ],
      },
      {
        id: 'square', title: 'The square of opposition', line: 'Four corners, four relations: <em>contradictory, contrary, subcontrary, subaltern</em>.',
        say: 'Put A and E on top, I and O below. The diagonals join contradictories. The top line joins contraries, the bottom line subcontraries, and each side is subalternation. Only propositions with the same S and the same P stand on one square.',
        preview: { type: 'lrsquare', mode: 'rel', pair: 'AO' },
        screens: [
          { kind: 'explore', h: 'Tap a pair.', say: 'Each pair has one rule about truth. Read the rule, then read the two sentences. You can also tap two corners.', w: { type: 'lrsquare', mode: 'rel', pair: 'AO' } },
          { kind: 'check', h: 'Ravi says, "Some judges are vegetarians." Meena says, "Some judges are not vegetarians." Which statement about their two claims is correct?', opts: ['They can both be true, but they cannot both be false.', 'They cannot both be true, but they can both be false.', 'Exactly one of them must be true.', 'If Ravi is right, Meena must be wrong.'], ans: 0, trap: 2,
            trapWhy: 'The two claims look like opposites. But I and O are subcontraries, not contradictories. Both are true if some judges eat meat and some do not.',
            work: [
              { t: 'Ravi gives an I. Meena gives an O. S and P are the same.', n: 'I–O is the bottom line of the square: subcontraries.' },
              { t: 'I and O can both be true.', ok: true, n: 'Some judges may be vegetarians and others not. This removes "exactly one must be true" and "if Ravi is right, Meena must be wrong".' },
              { t: 'I and O can both be false.', ok: false, n: 'If "Some are" is false, then no judge is a vegetarian, so "Some are not" is true. This removes "cannot both be true, but can both be false": that rule fits contraries.' },
              { t: 'Answer: <b>they can both be true, but they cannot both be false</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Decode the NTA wording.', say: 'NTA rarely names the relation. It describes it. Say the relation in your head, then tap the card.', w: { type: 'flip', cards: [
            { f: '"One is the denial of the other"', b: 'Contradictories: A–O and E–I.' },
            { f: '"If one is undetermined, the other is undetermined"', b: 'Contradictories. Their values are always opposite.' },
            { f: '"Truth of one entails falsity of the other, but not vice versa"', b: 'Contraries: A–E.' },
            { f: '"If one is false, the other must be true, though both can be true"', b: 'Subcontraries: I–O.' },
            { f: '"They differ only in quantity"', b: 'Subalternation: A–I and E–O.' },
            { f: '"They differ in both quantity and quality"', b: 'Contradictories.' },
          ] } },
          { kind: 'check', h: 'A botanist wants to deny "No orchids are fragrant" exactly: no more and no less. She should assert:', opts: ['Some orchids are fragrant.', 'All orchids are fragrant.', 'Some orchids are not fragrant.', 'No fragrant flowers are orchids.'], ans: 0, trap: 1,
            trapWhy: '"All orchids are fragrant" is the contrary. It says more than she needs. It and the E can both be false, for example if only a few orchids are fragrant.',
            work: [
              { t: 'An exact denial is the contradictory.', n: 'Contradictories: exactly one is true.' },
              { t: 'The given sentence is an E. Its contradictory is the I.', n: 'E–I is a diagonal of the square.' },
              { t: '"All orchids are fragrant" is the exact denial.', ok: false, n: 'It is the contrary (A–E). Both can be false.' },
              { t: '"Some orchids are not fragrant" denies the E.', ok: false, n: 'It is the subaltern of the E. It is true whenever the E is true.' },
              { t: '"No fragrant flowers are orchids" denies the E.', ok: false, n: 'It is the converse of the E. It says the same thing.' },
              { t: '"Some orchids are fragrant" is the exact denial.', ok: true, n: 'E–I are contradictories.' },
              { t: 'Answer: <b>Some orchids are fragrant</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Contradictories A–O, E–I: never both true, never both false. They differ in quantity and quality.',
            'Contraries A–E: never both true; may both be false. Subcontraries I–O: never both false; may both be true.',
            'Subalternation A→I, E→O: truth flows down, falsity flows up. They differ in quantity only.',
            'Same S and same P only. A different subject or swapped terms is off the square.'] },
        ],
      },
      {
        id: 'infer-square', title: 'Given true or false: fill the square', line: 'A universal true or a particular false: <em>everything is decided</em>.',
        say: 'If a universal is true or a particular is false, all four values follow. If a universal is false or a particular is true, only the contradictory follows. The other two stay undetermined (doubtful).',
        preview: { type: 'lrsquare', mode: 'infer', start: { k: 'A', v: true } },
        screens: [
          { kind: 'explore', h: 'Pick a corner and a value.', say: 'The square fills the other three corners and names the relation it used. Try all eight cases: four corners, each true and false.', w: { type: 'lrsquare', mode: 'infer', start: { k: 'A', v: true } } },
          { kind: 'explore', h: 'The method, step by step.', say: 'Use the same five steps for every "given true / given false" question.', w: { type: 'steps', items: [
            { k: 'Translate', t: '1. Translate and name the form', d: 'Write the given sentence in standard form. Name it A, E, I or O. "Hardly" gives O; "most" gives I.' },
            { k: 'Contradictory', t: '2. Take the contradictory first', d: 'It always gets the opposite value. This step never fails.' },
            { k: 'Fill', t: '3. Fill the other two', d: 'Universal true or particular false: both follow. Otherwise both are undetermined.' },
            { k: 'Equivalents', t: '4. Add the equivalents', d: 'An equivalent of a true statement is also true; of a false one, also false. Equivalents: the obverse; the converse of an E or an I; the contrapositive of an A or an O.', tag: 'Often forgotten', tagc: 'warn' },
            { k: 'Check terms', t: '5. Check S and P', d: 'Reject options with a different subject, and swapped terms that are not equivalents.', tag: 'Distractor', tagc: 'warn' },
          ] } },
          { kind: 'check', h: 'It turns out to be false that "Some rivers in the district are not polluted." Which of these must be TRUE?', opts: ['All rivers in the district are polluted.', 'No rivers in the district are polluted.', 'Some rivers in the district are unpolluted.', 'Nothing follows about "All rivers in the district are polluted".'], ans: 0, trap: 3,
            trapWhy: 'A false particular decides everything. A false O makes its contradictory, the A, true.',
            work: [
              { t: 'Given: the O is false.', n: 'A particular is false, so all four values follow.' },
              { t: '"All rivers in the district are polluted" is true.', ok: true, n: 'A–O are contradictories. This also removes "nothing follows about the A".' },
              { t: '"No rivers in the district are polluted" is true.', ok: false, n: 'Falsity flows up from O to E, so E is false.' },
              { t: '"Some rivers in the district are unpolluted" is true.', ok: false, n: 'It is the obverse of the false O, so it is false too.' },
              { t: 'Answer: <b>All rivers in the district are polluted</b>.', n: '' },
            ] },
          { kind: 'check', h: '"All the pilots of this airline are women" is given as FALSE. What is the value of "No pilots of this airline are women"?', opts: ['Undetermined', 'True', 'False', 'True, because it is the contradictory of the A'], ans: 0, trap: 1,
            trapWhy: 'A and E look like opposites. But they are contraries: both can be false. So a false A does not make the E true.',
            work: [
              { t: 'Given: the A is false.', n: 'A universal is false, so only the contradictory is decided.' },
              { t: 'The O, "Some pilots of this airline are not women", is true.', n: 'A–O are contradictories.' },
              { t: 'The E is the contradictory of the A.', ok: false, n: 'The contradictory of A is O. A–E are contraries.' },
              { t: 'The E must be true.', ok: false, n: 'If the airline has men and women pilots, both A and E are false.' },
              { t: 'The E must be false.', ok: false, n: 'If no pilot is a woman, the A is false and the E is true.' },
              { t: 'Answer: <b>undetermined</b>.', n: 'Both values are possible.' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'A true → E F, I T, O F. E true → A F, I F, O T. I false → A F, E T, O T. O false → A T, E F, I T.',
            'A false → only O T. E false → only I T. I true → only E F. O true → only A F.',
            'Then add the equivalents of every true statement: its obverse, and its converse if it is an E or an I.',
            'Modern (Boolean) square: only the contradictories survive. On that view, inferring a particular from a universal commits the existential fallacy.'] },
        ],
      },
      {
        id: 'immediate', title: 'Conversion, obversion, contraposition', line: 'One premise, one conclusion: <em>immediate inference</em>.',
        say: 'An immediate inference has one premise. A syllogism is a mediate inference: it has two. Conversion swaps S and P. Obversion changes the quality and puts non-P for P. Contraposition swaps S and P and puts the complement for both.',
        preview: { type: 'lrinfer', start: 'A', op: 'conv' },
        screens: [
          { kind: 'explore', h: 'Pick a form and an operation.', say: 'The rule: a term that is undistributed in the premise must not become distributed in the result. Memory aid: conversion works for <b>E and I</b>; contraposition works for <b>A and O</b>; obversion works for all four.', w: { type: 'lrinfer', start: 'A', op: 'conv' } },
          { kind: 'check', h: 'Which of these immediate inferences is NOT valid?', opts: ['"All voters are citizens", so "All citizens are voters"', '"No poets are soldiers", so "No soldiers are poets"', '"Some doctors are runners", so "Some runners are doctors"', '"All voters are citizens", so "No voters are non-citizens"'], ans: 0, trap: 3,
            trapWhy: 'The double negative looks strange. But it is the obverse of the A, and obversion is valid for every form.',
            work: [
              { t: '"No poets are soldiers" gives "No soldiers are poets".', ok: true, n: 'An E converts simply. Both terms are distributed before and after.' },
              { t: '"Some doctors are runners" gives "Some runners are doctors".', ok: true, n: 'An I converts simply. Neither term is distributed.' },
              { t: '"All voters are citizens" gives "No voters are non-citizens".', ok: true, n: 'This is the obverse. Obversion is always valid.' },
              { t: '"All voters are citizens" gives "All citizens are voters".', ok: false, n: '"Citizens" is undistributed in the premise but distributed in the result. Only "Some citizens are voters" follows.' },
              { t: 'Answer: <b>"All voters are citizens", so "All citizens are voters"</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'The four equivalence families.', say: 'Each card shows the statements that say exactly the same as the front. Learn them as families.', w: { type: 'flip', cards: [
            { f: 'A: All S are P', b: 'No S are non-P (obverse). All non-P are non-S (contrapositive). No non-P are S.' },
            { f: 'E: No S are P', b: 'No P are S (converse). All S are non-P (obverse). All P are non-S.' },
            { f: 'I: Some S are P', b: 'Some P are S (converse). Some S are not non-P (obverse). Some P are not non-S.' },
            { f: 'O: Some S are not P', b: 'Some S are non-P (obverse). Some non-P are not non-S (contrapositive). Some non-P are S.' },
            { f: 'Inversion', b: 'The subject becomes its complement. A: All S are P → Some non-S are not P. E: No S are P → Some non-S are P. Only A and E have inverses.' },
            { f: 'Never in a family', b: 'The converse of A ("All P are S"), the converse of O, and "All non-S are P".' },
          ] } },
          { kind: 'check', h: 'Which proposition says exactly the same as "All non-graduates are non-members"?', opts: ['All members are graduates.', 'All graduates are members.', 'No members are graduates.', 'Some graduates are not members.'], ans: 0, trap: 1,
            trapWhy: 'This drops the two "non-"s but keeps the order. That gives the converse of the right answer, and an A does not convert simply.',
            work: [
              { t: 'Contrapose the given A: swap the terms and take both complements.', n: 'The complement of "non-graduates" is "graduates"; of "non-members", "members".' },
              { t: 'Result: "All members are graduates".', ok: true, n: 'An A contraposes validly, so the two say the same.' },
              { t: '"All graduates are members" says the same.', ok: false, n: 'It is the converse of "All members are graduates". An A converts only by limitation.' },
              { t: '"No members are graduates" says the same.', ok: false, n: 'It is the contrary of "All members are graduates".' },
              { t: '"Some graduates are not members" says the same.', ok: false, n: 'A particular cannot be equivalent to a universal.' },
              { t: 'Answer: <b>All members are graduates</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Conversion: E and I simple; A only by limitation; O none.',
            'Obversion: valid for all four. Change the quality and put non-P for P.',
            'Contraposition: A and O valid; E only by limitation; I none.',
            'Immediate inference = one premise. A syllogism is mediate (two premises).'] },
        ],
      },
      {
        id: 'syllogism', title: 'Mood, figure and the rules', line: 'Mood = <em>the three letters</em>. Figure = <em>where the middle term sits</em>.',
        say: 'The major term (P) is the predicate of the conclusion. The minor term (S) is its subject. The middle term (M) is in both premises but not in the conclusion. Write the major premise first. Then read the letters (mood) and the place of M (figure).',
        preview: { type: 'lrfig', start: 1 },
        screens: [
          { kind: 'explore', h: 'Tap a figure.', say: 'M is orange. Memory aid: join the two Ms in the small picture. Figure 1 is a falling line (\\) and figure 4 a rising line (/). In figure 2 both Ms are on the right; in figure 3 both are on the left.', w: { type: 'lrfig', start: 1 } },
          { kind: 'check', h: 'Name the mood and figure: "No athletes are smokers, and all cricketers are athletes. So no smokers are cricketers."', opts: ['AEE-4', 'EAE-1', 'EAE-4', 'AEE-1'], ans: 0, trap: 1,
            trapWhy: 'This reads the premises in the order given. But the major premise is the one with P, the predicate of the conclusion. Here that is the second premise.',
            work: [
              { t: 'Conclusion: No smokers are cricketers.', n: 'S = smokers, P = cricketers, M = athletes.' },
              { t: 'The major premise holds P: "All cricketers are athletes" (A).', n: 'Write it first, though the argument gives it second.' },
              { t: 'Minor premise: "No athletes are smokers" (E). Conclusion: E.', n: 'Mood: AEE. This removes both EAE options.' },
              { t: 'M is the subject of the major premise.', ok: false, n: 'M is its predicate (P–M), and the subject of the minor (M–S). That is figure 4, not figure 1.' },
              { t: 'AEE-4 is a valid form.', ok: true, n: 'It is Camenes.' },
              { t: 'Answer: <b>AEE-4</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Valid, or which rule does it break?', say: 'Check the rules in order: two negatives? M distributed? Any term distributed only in the conclusion? A wrong tap shows the rule.', w: { type: 'sort', buckets: ['Valid', 'Breaks a rule'], ask: 'Is the syllogism valid?', items: [
            { t: 'All M are P; all S are M; so all S are P. (AAA-1)', b: 0, why: 'Barbara. The only valid form that proves an A.' },
            { t: 'All poets are writers; all editors are writers; so all editors are poets. (AAA-2)', b: 1, why: 'Undistributed middle: "writers" (M) is the predicate of two affirmatives.' },
            { t: 'All M are P; no S are M; so no S are P. (AEE-1)', b: 1, why: 'Illicit major: P is distributed in the conclusion but not in its premise.' },
            { t: 'No M are P; some M are S; so some S are not P. (EIO-3)', b: 0, why: 'Ferison. EIO is valid in all four figures.' },
            { t: 'No cats are dogs; some pets are not cats; so some pets are not dogs. (EOO-1)', b: 1, why: 'Exclusive premises: both premises are negative.' },
            { t: 'Some M are P; some S are M; so some S are P. (III-1)', b: 1, why: 'Two particular premises: nothing follows. M is not distributed either.' },
            { t: 'No M are P; all S are M; so all S are P. (EAA-1)', b: 1, why: 'A negative premise needs a negative conclusion.' },
          ] } },
          { kind: 'check', h: '"All dolphins are mammals. All dolphins are swimmers. So all swimmers are mammals." Which fallacy does it commit?', opts: ['Illicit minor', 'Illicit major', 'Undistributed middle', 'Exclusive premises'], ans: 0, trap: 2,
            trapWhy: 'M (dolphins) is the subject of an A, so it is distributed. The middle term is fine. The fault is in S.',
            work: [
              { t: 'Conclusion: All swimmers (S) are mammals (P). M = dolphins.', n: 'M is the subject of both premises: figure 3.' },
              { t: 'Both premises are negative.', ok: false, n: 'Both are affirmative. This removes exclusive premises.' },
              { t: 'M is distributed at least once.', ok: true, n: 'It is the subject of an A. This removes undistributed middle.' },
              { t: 'P (mammals) is distributed in the conclusion.', ok: false, n: 'It is the predicate of an A. This removes illicit major.' },
              { t: 'S (swimmers) is distributed in the conclusion but not in its premise.', ok: true, n: 'In "All dolphins are swimmers", "swimmers" is an undistributed predicate.' },
              { t: 'Answer: <b>illicit minor</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Figures: 1 M–P / S–M; 2 P–M / S–M; 3 M–P / M–S; 4 P–M / M–S.',
            'Rules: three terms; M distributed at least once; no term distributed only in the conclusion; not two negatives.',
            'A negative premise needs a negative conclusion, and a negative conclusion needs a negative premise. Two particulars give nothing; one particular premise gives a particular conclusion.',
            'AAA-2, AII-2: undistributed middle. AEE-1: illicit major. EAE-3: illicit minor. Two negatives: exclusive premises.',
            '256 forms; 15 valid unconditionally; 24 with existential import. EIO is valid in every figure. Only Barbara proves an A.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'given-false', title: 'Given false: which must be true?',
        q: lnST('A reporter claims, "Not every judge of this court is a vegetarian." The claim turns out to be false. Which of the following must then be true?', ['All judges of this court are vegetarians.', 'No judges of this court are vegetarians.', 'Some vegetarians are judges of this court.', 'Some judges of this court are non-vegetarians.', 'Some judges of this court are vegetarians.']),
        opts: ['A, C and E only', 'A and E only', 'B and D only', 'A, C, D and E only'], ans: 0, trap: 1,
        trapWhy: 'This stops at the square. C is the converse of statement E, which is an I proposition. An I converts simply, so C is true as well.',
        steps: [
          { h: 'Translate and take the contradictory', work: [
            { t: '"Not every judge is a vegetarian" = "Some judges are not vegetarians" (O).', n: '"Not all" gives an O.' },
            { t: 'The O is false.', n: 'A particular is false, so every corner is decided.' },
            { t: 'A: All judges of this court are vegetarians.', ok: true, n: 'A–O are contradictories. This removes "B and D only".' },
          ] },
          { h: 'Fill the square', work: [
            { t: 'B: No judges of this court are vegetarians.', ok: false, n: 'Falsity flows up from the O to the E proposition, which is statement B.' },
            { t: 'E: Some judges of this court are vegetarians.', ok: true, n: 'I–O are subcontraries: they cannot both be false.' },
            { t: 'D: Some judges of this court are non-vegetarians.', ok: false, n: 'It is the obverse of the false O, so it is false. This removes "A, C, D and E only".' },
          ], w: { type: 'lrsquare', mode: 'infer', s: 'judges', p: 'vegetarians', start: { k: 'O', v: false } } },
          { h: 'Add the equivalents', work: [
            { t: 'C: Some vegetarians are judges of this court.', ok: true, n: 'It is the converse of the true I. An I converts simply. This removes "A and E only".' },
            { t: 'Answer: <b>A, C and E only</b>.', n: '' },
          ] },
        ],
        idea: 'Translate, take the contradictory, fill the square, then add the equivalents of each true statement: its obverse, and its converse if it is an E or an I.',
        shortcut: 'Translate → contradictory → fill the square → add equivalents',
        trapNote: 'Do not stop at the four corners. An equivalent of a true statement is also true.',
      },
      {
        id: 'match-fallacy', title: 'Match list: syllogism and its fallacy',
        q: lnML('Match List I (syllogism) with List II (fallacy committed).', ['All roses are plants. All tulips are plants. So all tulips are roses.', 'All cobras are snakes. No lizards are cobras. So no lizards are snakes.', 'No fish are mammals. Some pets are not fish. So some pets are not mammals.', 'All kings are rulers. All kings are men. So all men are rulers.'], ['Undistributed middle', 'Illicit minor', 'Exclusive premises', 'Illicit major'], 'Syllogism', 'Fallacy'),
        opts: ['A-I, B-IV, C-III, D-II', 'A-I, B-II, C-III, D-IV', 'A-III, B-IV, C-I, D-II', 'A-IV, B-I, C-III, D-II'], ans: 0, trap: 1,
        trapWhy: 'This swaps illicit major and illicit minor. In B the fault is in "snakes", the predicate of the conclusion: that is the major term.',
        steps: [
          { h: 'Start with the easiest pair', work: [
            { t: 'C has two negative premises.', ok: true, n: '"No fish ..." and "Some pets are not ...". So C-III, exclusive premises.' },
            { t: 'Cross out the option with C-I.', n: '"A-III, B-IV, C-I, D-II" goes.' },
          ] },
          { h: 'Check the middle term in A', work: [
            { t: 'In A, M = plants. It is the predicate of two affirmatives.', n: 'Figure 2: AAA-2.' },
            { t: 'In A, the middle term is distributed.', ok: false, n: 'So A-I, undistributed middle. "A-IV, B-I, C-III, D-II" goes.' },
          ] },
          { h: 'Tell illicit major from illicit minor', work: [
            { t: 'In B, "snakes" (P) is distributed in "No lizards are snakes".', ok: true, n: 'An E distributes both terms.' },
            { t: 'In B, "snakes" is distributed in "All cobras are snakes".', ok: false, n: 'It is the predicate of an A. So B-IV, illicit major.' },
            { t: 'In D, "men" (S) is distributed in "All kings are men".', ok: false, n: 'It is the predicate of an A. But "All men are rulers" distributes it. So D-II, illicit minor.' },
            { t: 'Answer: <b>A-I, B-IV, C-III, D-II</b>.', n: '' },
          ], w: { type: 'match', lt: 'Syllogism', rt: 'Fallacy', left: ['Roses, tulips, plants', 'Cobras, lizards, snakes', 'Fish, pets, mammals', 'Kings, men, rulers'], right: ['Undistributed middle', 'Illicit major', 'Exclusive premises', 'Illicit minor'] } },
        ],
        idea: 'Check the rules in a fixed order: two negatives, then the middle term, then P and S in the conclusion.',
        shortcut: 'Two negatives? → M distributed? → P only in conclusion (major)? → S only in conclusion (minor)?',
        trapNote: 'Illicit major is about P, the predicate of the conclusion. Illicit minor is about S, its subject. Do not swap them.',
      },
      {
        id: 'assertion', title: 'Assertion and reason: conversion',
        q: 'Assertion (A): From "Some lawyers are judges" we can validly infer "Some judges are lawyers".<br>Reason (R): An I proposition distributes neither term, so swapping its terms distributes nothing new.',
        opts: AR, ans: 0, trap: 1,
        trapWhy: 'R is a general rule, so it may look like a side fact. But it is exactly why the conversion of an I is valid.',
        steps: [
          { h: 'Test A alone', work: [
            { t: 'A: "Some lawyers are judges" gives "Some judges are lawyers".', ok: true, n: 'The conversion of an I is valid (simple conversion).' },
          ] },
          { h: 'Test R alone', work: [
            { t: 'R: an I distributes neither term.', ok: true, n: 'I: Some S is P. Particular, so S is undistributed. Affirmative, so P is undistributed.' },
          ] },
          { h: 'Ask: is A true BECAUSE of R?', work: [
            { t: 'Conversion is valid when no term becomes distributed in the result.', n: 'This is the conversion rule.' },
            { t: 'R shows that the I meets this rule.', ok: true, n: 'So R explains A. This removes "R is NOT the correct explanation".' },
            { t: 'Both are true, so the two options with a false statement go.', n: '' },
            { t: 'Answer: <b>Both A and R are true, and R is the correct explanation of A</b>.', n: '' },
          ], w: { type: 'lrinfer', s: 'lawyers', p: 'judges', start: 'I', op: 'conv' } },
        ],
        idea: 'Test A, then R, each alone. If both are true, join them with "because" and check that the reason gives the rule behind A.',
        shortcut: 'Is A true? → Is R true? → Does "A because R" give the rule?',
        trapNote: 'A general rule can be the correct explanation. Ask whether the rule is what makes A valid.',
      },
      {
        id: 'mood-figure', title: 'Name the mood and figure',
        q: 'Name the mood and figure of the syllogism: "Some students are not gamblers, since no gamblers are savers and some students are savers."',
        opts: ['EIO-2', 'EIO-1', 'IEO-2', 'OEI-2'], ans: 0, trap: 3,
        trapWhy: 'This reads the sentences in the order written. But the words after "since" are premises. The conclusion comes first in this argument.',
        steps: [
          { h: 'Find the conclusion', work: [
            { t: '"Since" introduces the premises.', n: 'So the first clause is the conclusion.' },
            { t: 'Conclusion: Some students are not gamblers (O).', n: 'S = students, P = gamblers, M = savers.' },
            { t: 'The mood ends in O.', n: 'This removes "OEI-2".' },
          ] },
          { h: 'Put the major premise first', work: [
            { t: 'Major premise (holds P): No gamblers are savers (E).', n: '' },
            { t: 'Minor premise (holds S): Some students are savers (I).', n: 'Mood: EIO. "IEO-2" puts the minor first, so it goes.' },
          ] },
          { h: 'Find the place of M', work: [
            { t: '"Savers" is the predicate of both premises: P–M, S–M.', n: 'That is figure 2. "EIO-1" goes.' },
            { t: 'EIO-2 is a valid form.', ok: true, n: 'It is Festino.' },
            { t: 'Answer: <b>EIO-2</b>.', n: '' },
          ], w: { type: 'lrfig', start: 2 } },
        ],
        idea: 'Find the conclusion first, then write the premise with P first, then read where M sits.',
        shortcut: 'Conclusion (S, P) → premise with P first → letters → place of M',
        trapNote: '"Since" and "because" introduce premises. The conclusion can come first in the sentence.',
      },
      {
        id: 'not-equivalent', title: 'Which is NOT equivalent?',
        q: 'Which proposition is NOT logically equivalent to "Some violinists are not teachers"?',
        opts: ['Some teachers are not violinists.', 'Some violinists are non-teachers.', 'Some non-teachers are not non-violinists.', 'Some non-teachers are violinists.'], ans: 0, trap: 2,
        trapWhy: 'The double "not non-" looks wrong. But it is the contrapositive of the O, and an O contraposes validly.',
        steps: [
          { h: 'Name the form and its family', work: [
            { t: 'Given: Some S are not P, an O.', n: 'S = violinists, P = teachers.' },
            { t: 'O family: the obverse, the contrapositive, and "Some non-P are S".', n: 'The converse of an O is never in it.' },
          ] },
          { h: 'Test each option', work: [
            { t: '"Some violinists are non-teachers" is equivalent.', ok: true, n: 'The obverse: change the quality, put non-P for P.' },
            { t: '"Some non-teachers are violinists" is equivalent.', ok: true, n: 'The obverse is an I, and an I converts simply.' },
            { t: '"Some non-teachers are not non-violinists" is equivalent.', ok: true, n: 'The contrapositive of an O is valid.' },
            { t: '"Some teachers are not violinists" is equivalent.', ok: false, n: 'It is the converse of the O. An O has no valid converse.' },
            { t: 'Answer: <b>Some teachers are not violinists</b>.', n: 'It is the only one outside the family.' },
          ], w: { type: 'lrinfer', s: 'violinists', p: 'teachers', start: 'O', op: 'conv' } },
        ],
        idea: 'In a NOT question, test every option against the family. The one outside the family is the answer.',
        shortcut: 'O family: obverse · contrapositive · Some non-P are S. Never the converse.',
        trapNote: 'Double negatives often hide a valid form. The plain-looking converse of an O is the trap.',
      },
    ],
    practice: [
      { ref: 'p1-2010-12-I-q024', trap: 2, trapWhy: '"Some students are intelligent" is the subaltern of the A. Truth flows down, so it is true, not false.', work: [
        { t: 'Given: the A is true.', n: 'A universal is true, so all four values follow.' },
        { t: '(i) "No students are intelligent" is false.', ok: true, n: 'A–E are contraries: not both true.' },
        { t: '(ii) "Some students are intelligent" is false.', ok: false, n: 'It is the subaltern of the A, so it is true. This removes "(i) and (ii)" and "(ii) and (iii)".' },
        { t: '(iii) "Some students are not intelligent" is false.', ok: true, n: 'A–O are contradictories. This removes "(i) only".' },
        { t: 'Answer: <b>(i) and (iii)</b>.', n: '' },
      ] },
      { q: 'A logic textbook writes a proposition as SP̄ ≠ 0. In plain words, this says:', opts: ['At least one S is outside P', 'No S is outside P', 'At least one S is inside P', 'Nothing is both S and P'], ans: 0, trap: 1,
        trapWhy: '"No S is outside P" is SP̄ = 0, the A. The same symbols with "=" instead of "≠" give the contradictory.',
        work: [
          { t: 'SP̄ is the class of things that are S and non-P.', n: 'The bar over P means "non-P": the part of S outside P.' },
          { t: '"≠ 0" says this class is not empty.', n: 'So at least one S is outside P. That is the O: Some S is not P.' },
          { t: 'SP̄ ≠ 0 says that no S is outside P.', ok: false, n: 'That needs "= 0": SP̄ = 0 is the A.' },
          { t: 'SP̄ ≠ 0 is about things inside P.', ok: false, n: 'Inside P would be SP, with no bar. SP ≠ 0 is the I; SP = 0 ("nothing is both") is the E.' },
          { t: 'Answer: <b>at least one S is outside P</b>.', n: '' },
        ] },
      { ref: 'p1-2014-12-I-q023', trap: 3, trapWhy: '"Some wise men are not afraid of death" is the same O in standard form. It agrees with the given sentence; it does not contradict it.', work: [
        { t: '"Hardly" gives an O: Some wise men are not afraid of death.', n: 'Seldom, hardly, rarely = O.' },
        { t: 'The contradictory of an O is the A.', n: 'A–O is a diagonal.' },
        { t: '"Some wise men are not afraid of death" contradicts it.', ok: false, n: 'It is the same proposition.' },
        { t: '"No wise men is afraid of death" contradicts it.', ok: false, n: 'It is the E, the superaltern of the O. They can both be true.' },
        { t: '"Some wise men are afraid of death" contradicts it.', ok: false, n: 'It is the I, the subcontrary. They can both be true.' },
        { t: 'Answer: <b>All wise men are afraid of death</b>.', n: '' },
      ] },
      { q: 'Which figure can prove only negative conclusions (E or O)?', opts: ['Figure 2', 'Figure 3', 'Figure 1', 'Figure 4'], ans: 0, trap: 1,
        trapWhy: 'Figure 3 also has a limit, but its limit is to particular conclusions (I, O), not negative ones.',
        work: [
          { t: 'Figure 1 proves all four: A, E, I, O.', ok: true, n: 'So it is not limited to negatives.' },
          { t: 'Figure 3 proves only particulars: I, O.', ok: true, n: 'It can prove an I, which is affirmative.' },
          { t: 'Figure 4 proves E, I, O.', ok: true, n: 'It can prove an I as well.' },
          { t: 'In figure 2, M is the predicate of both premises.', n: 'Only a negative premise distributes a predicate, so one premise must be negative. Then the conclusion is negative.' },
          { t: 'Answer: <b>Figure 2</b>.', n: '' },
        ] },
      { ref: 'p1-2013-09-I-q019', trap: 2, trapWhy: '"All pessimists are atheists" is the converse of the A. An A converts only by limitation, so this is not equivalent.', work: [
        { t: 'Given: All atheists (S) are pessimists (P).', n: 'An A proposition.' },
        { t: '"All non-pessimists are non-atheists" is equivalent.', ok: true, n: 'It is the contrapositive: swap the terms and take both complements. A contraposes validly.' },
        { t: '"All non-atheists are non-pessimists" is equivalent.', ok: false, n: 'It takes the complements but does not swap the terms.' },
        { t: '"All pessimists are atheists" is equivalent.', ok: false, n: 'Illicit conversion of an A.' },
        { t: 'So "None of the above" is wrong too.', n: 'One option is equivalent.' },
        { t: 'Answer: <b>All non-pessimists are non-atheists</b>.', n: '' },
      ] },
      { q: 'Assertion (A): If "No S are P" is false, then "All S are P" must be true.  \nReason (R): A and E are contraries: they cannot both be true, but they can both be false.',
        opts: AR, ans: 3, trap: 0,
        trapWhy: 'R is true, and it is about the same pair. But R shows that A is wrong: contraries can both be false.',
        work: [
          { t: 'R: contraries cannot both be true but can both be false.', ok: true, n: 'This is the rule for A–E.' },
          { t: 'A: a false E makes the A true.', ok: false, n: 'A and E can both be false. A false E only makes its contradictory, the I, true.' },
          { t: 'A is false and R is true.', n: 'This removes the two "both true" options and "A is true, but R is false".' },
          { t: 'Answer: <b>A is false, but R is true</b>.', n: '' },
        ] },
      { q: 'Premises: "Some artists are vegetarians" and "Some vegetarians are athletes". Which conclusion follows?', opts: ['No conclusion follows', 'Some artists are athletes', 'Some athletes are artists', 'Some artists are not athletes'], ans: 0, trap: 1,
        trapWhy: 'The chain looks natural. But the vegetarians who are artists may not be the vegetarians who are athletes.',
        work: [
          { t: 'Both premises are particular.', n: 'Two particular premises never give a valid syllogism.' },
          { t: 'M (vegetarians) is distributed in either premise.', ok: false, n: 'It is a term of two I propositions. Undistributed middle.' },
          { t: '"Some artists are athletes" follows.', ok: false, n: 'The two groups of vegetarians may not overlap.' },
          { t: '"Some athletes are artists" follows.', ok: false, n: 'It is the converse of the same unproven I.' },
          { t: '"Some artists are not athletes" follows.', ok: false, n: 'It needs a negative premise, and both premises are affirmative.' },
          { t: 'Answer: <b>no conclusion follows</b>.', n: '' },
        ] },
      { ref: 'p1-2012-12-I-q017', trap: 1, trapWhy: '"Most" is treated as "some", not as "all". So "All students are obedient" does not follow.', work: [
        { t: '"Most of the students are obedient" is read as "Some students are obedient" (I).', n: '"Most" = "some" in standard form.' },
        { t: 'I. "All obedient persons are students" follows.', ok: false, n: 'It is a universal and it swaps the terms. Nothing supports it.' },
        { t: 'II. "All students are obedient" follows.', ok: false, n: 'A true I leaves the A undetermined. This removes "I & II", "II & III" and "II & IV".' },
        { t: 'III. "Some students are obedient" follows.', ok: true, n: 'It is the I itself.' },
        { t: 'IV. "Some students are not disobedient" follows.', ok: true, n: 'It is the obverse of the I.' },
        { t: 'Answer: <b>III & IV</b>.', n: '' },
      ] },
      { q: 'Premises: "No liars are trustworthy" and "Some salesmen are liars". Which conclusion follows?', opts: ['Some salesmen are not trustworthy', 'No salesmen are trustworthy', 'Some trustworthy people are not salesmen', 'Some salesmen are trustworthy'], ans: 0, trap: 1,
        trapWhy: 'One premise is particular, so the conclusion must be particular. "No salesmen ..." is a universal.',
        work: [
          { t: 'Major: No M are P (E). Minor: Some S are M (I).', n: 'M = liars, S = salesmen, P = trustworthy.' },
          { t: '"No salesmen are trustworthy" follows.', ok: false, n: 'A particular premise allows only a particular conclusion.' },
          { t: '"Some salesmen are trustworthy" follows.', ok: false, n: 'A negative premise needs a negative conclusion.' },
          { t: '"Some trustworthy people are not salesmen" follows.', ok: false, n: '"Salesmen" would be distributed in the conclusion but is undistributed in "Some salesmen are liars".' },
          { t: '"Some salesmen are not trustworthy" follows.', ok: true, n: 'EIO-1, Ferio: a valid form.' },
          { t: 'Answer: <b>Some salesmen are not trustworthy</b>.', n: '' },
        ] },
      { q: 'What is the obverse of "No spiders are insects"?', opts: ['All spiders are non-insects', 'All insects are non-spiders', 'No insects are spiders', 'Some spiders are not insects'], ans: 0, trap: 1,
        trapWhy: 'It is equivalent (it is the obverse of the converse), but it swaps the terms. The obverse keeps S and P in their places.',
        work: [
          { t: 'Obversion: change the quality and put non-P for P.', n: 'S stays the subject.' },
          { t: 'E (negative) becomes A (affirmative): All spiders are non-insects.', ok: true, n: '' },
          { t: '"All insects are non-spiders" is the obverse.', ok: false, n: 'It swaps S and P first.' },
          { t: '"No insects are spiders" is the obverse.', ok: false, n: 'It is the converse.' },
          { t: '"Some spiders are not insects" is the obverse.', ok: false, n: 'It is the subaltern of the E.' },
          { t: 'Answer: <b>All spiders are non-insects</b>.', n: '' },
        ] },
      { q: 'In a standard categorical syllogism, the major term is:', opts: ['The predicate of the conclusion', 'The subject of the conclusion', 'The term in both premises', 'The term with the widest extension'], ans: 0, trap: 3,
        trapWhy: '"Major" sounds like "biggest". But the major term is fixed by its place in the conclusion, not by its size.',
        work: [
          { t: 'The subject of the conclusion is the major term.', ok: false, n: 'It is the minor term (S).' },
          { t: 'The term in both premises is the major term.', ok: false, n: 'It is the middle term (M). It never appears in the conclusion.' },
          { t: 'The major term is the one with the widest extension.', ok: false, n: 'Size does not decide it.' },
          { t: 'The major term is the predicate of the conclusion.', ok: true, n: 'The premise that holds it is the major premise.' },
          { t: 'Answer: <b>the predicate of the conclusion</b>.', n: '' },
        ] },
      { q: 'On the traditional view, with existential import, how many valid forms of the categorical syllogism are there?', opts: ['24', '15', '256', '64'], ans: 0, trap: 1,
        trapWhy: '15 is the count on the Boolean view, without existential import. The traditional view adds 9 more.',
        work: [
          { t: 'Moods: 4 × 4 × 4 = 64. Forms: 64 × 4 figures = 256.', n: 'These count every mood and form, valid or not. So 64 and 256 are not the answer.' },
          { t: 'Valid without existential import: 15.', n: 'The Boolean count, not the traditional one.' },
          { t: 'Valid only with existential import: 9 more, such as AAI-1 (Barbari) and AAI-3 (Darapti).', n: '' },
          { t: '15 + 9 = 24.', ok: true, n: '' },
          { t: 'Answer: <b>24</b>.', n: '' },
        ] },
    ],
    sheet: [
      ['Forms', 'A All S is P; E No S is P; I Some S is P; O Some S is not P. Quantifier + subject + copula + predicate.'],
      ['Distribution', 'A subject; E both; I neither; O predicate. Universals distribute S; negatives distribute P.'],
      ['Boolean', 'A SP̄ = 0; E SP = 0; I SP ≠ 0; O SP̄ ≠ 0. Contradictories differ only by = and ≠.'],
      ['Translate', 'Every, each = A. Never = E. Most, almost all = I. Seldom, hardly, not all = O. Only, none but S are P = All P are S. Singular = A.'],
      ['Square', 'Contradictories A–O, E–I (exactly one true). Contraries A–E (not both true). Subcontraries I–O (not both false). Subaltern A→I, E→O (truth down, falsity up).'],
      ['Given T/F', 'Universal true or particular false: all four decided. Universal false or particular true: only the contradictory. Boolean square: contradictories only.'],
      ['Inference', 'Conversion: E, I simple; A by limitation; O none. Obversion: all four. Contraposition: A, O; E by limitation; I none. Inversion: A, E only.'],
      ['Figures', '1 M–P/S–M; 2 P–M/S–M; 3 M–P/M–S; 4 P–M/M–S. Fig 2 only negatives; fig 3 only particulars; fig 4 never A; only Barbara proves A.'],
      ['Valid moods', 'Fig 1 AAA, EAE, AII, EIO. Fig 2 EAE, AEE, EIO, AOO. Fig 3 IAI, AII, OAO, EIO. Fig 4 AEE, IAI, EIO. 256 forms; 15 valid; 24 traditional.'],
      ['Fallacies', 'Undistributed middle (AAA-2, AII-2). Illicit major (AEE-1). Illicit minor (EAE-3). Exclusive premises (two negatives). Two particulars: nothing follows. Negative conclusion needs a negative premise. One particular premise gives a particular conclusion.'],
    ],
  });
})();
