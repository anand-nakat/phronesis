/* Learn chapter: Arguments and argument forms (Unit 6) */
(() => {
  const AR = [
    'Both A and R are true, and R is the correct explanation of A',
    'Both A and R are true, but R is NOT the correct explanation of A',
    'A is true, but R is false',
    'A is false, but R is true',
  ];

  /* lrConn: set p and q to true or false and read the value of each of the five connectives. */
  const im = (a, b) => !a || b;
  const CONN = [
    ['~p', 'Negation (not)', (p) => !p, 'It does not rain.', 'It has the opposite value of p.'],
    ['p • q', 'Conjunction (and)', (p, q) => p && q, 'It rains and the match stops.', 'True only when both parts are true.'],
    ['p ∨ q', 'Disjunction (or)', (p, q) => p || q, 'It rains or the match stops (or both).', 'False only when both parts are false.'],
    ['p ⊃ q', 'Material implication', (p, q) => im(p, q), 'If it rains, the match stops.', 'False only when p is true and q is false.'],
    ['p ≡ q', 'Material equivalence', (p, q) => p === q, 'It rains if and only if the match stops.', 'True when p and q have the same value.'],
  ];
  LW.lrConn = function (root, o) {
    let p = o.p ?? true, q = o.q ?? false;
    const btn = (k, v, s) => `<button type="button" data-v="${k}" class="${v ? 't' : 'f'}" aria-label="Change ${k}"><b>${k}</b><em>${v ? 'True' : 'False'}</em><span>${s}</span></button>`;
    const draw = () => {
      const msg = p && !q ? 'p is true and q is false. This is the <b>only</b> case in which p ⊃ q is false: the promise "if p then q" is broken.'
        : !p ? 'p is false, so p ⊃ q is <b>true</b> whatever q is. A conditional with a false "if" part is never broken.'
          : 'Both are true, so every connective is true except ~p.';
      root.innerHTML = `<div class="lr-cn"><div class="lr-cn-in">${btn('p', p, 'p = It rains.')}${btn('q', q, 'q = The match stops.')}</div>
        <div class="lr-cn-rows">${CONN.map(([s, nm, f, eg, rule]) => { const v = f(p, q); return `<div class="lr-cn-r ${v ? 't' : 'f'}"><code>${s}</code><div><b>${nm}</b><span>${eg}</span><small>${rule}</small></div><i>${v ? 'T' : 'F'}</i></div>`; }).join('')}</div>
        <p class="ln-res">Tap p or q to change it. ${msg}</p></div>`;
      root.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { if (b.dataset.v === 'p') p = !p; else q = !q; draw(); }));
    };
    draw();
  };

  /* lrForm: the truth table of an argument form. Blue rows: all premises true. Red row: true premises, false conclusion. */
  const FORMS = {
    MP: { n: 'Modus ponens', ok: 1, v: 2, pat: 'If p then q; p; so q', pr: [['p ⊃ q', im], ['p', (p) => p]], c: ['q', (p, q) => q],
      eg: 'If Asha is in Delhi, she is in India. She is in Delhi. So she is in India.' },
    MT: { n: 'Modus tollens', ok: 1, v: 2, pat: 'If p then q; not q; so not p', pr: [['p ⊃ q', im], ['~q', (p, q) => !q]], c: ['~p', (p) => !p],
      eg: 'If Asha is in Delhi, she is in India. She is not in India. So she is not in Delhi.' },
    HS: { n: 'Hypothetical syllogism', ok: 1, v: 3, pat: 'If p then q; if q then r; so if p then r', pr: [['p ⊃ q', im], ['q ⊃ r', (p, q, r) => im(q, r)]], c: ['p ⊃ r', (p, q, r) => im(p, r)],
      eg: 'If Asha is in Delhi, she is in India. If she is in India, she is in Asia. So if she is in Delhi, she is in Asia.' },
    DS: { n: 'Disjunctive syllogism', ok: 1, v: 2, pat: 'p or q; not p; so q', pr: [['p ∨ q', (p, q) => p || q], ['~p', (p) => !p]], c: ['q', (p, q) => q],
      eg: 'The file is on the desk or in the drawer. It is not on the desk. So it is in the drawer.' },
    AC: { n: 'Affirming the consequent', ok: 0, v: 2, pat: 'If p then q; q; so p', pr: [['p ⊃ q', im], ['q', (p, q) => q]], c: ['p', (p) => p],
      eg: 'If Asha is in Delhi, she is in India. She is in India. So she is in Delhi.', cx: 'Asha is in Mumbai. She is in India (q true), but she is not in Delhi (p false).' },
    DA: { n: 'Denying the antecedent', ok: 0, v: 2, pat: 'If p then q; not p; so not q', pr: [['p ⊃ q', im], ['~p', (p) => !p]], c: ['~q', (p, q) => !q],
      eg: 'If Asha is in Delhi, she is in India. She is not in Delhi. So she is not in India.', cx: 'Asha is in Mumbai. She is not in Delhi (p false), but she is in India (q true).' },
    AD: { n: 'Affirming a disjunct', ok: 0, v: 2, pat: 'p or q; p; so not q', pr: [['p ∨ q', (p, q) => p || q], ['p', (p) => p]], c: ['~q', (p, q) => !q],
      eg: 'Ravi knows Hindi or Tamil (or both). He knows Hindi. So he does not know Tamil.', cx: 'Ravi knows both languages. The "or" is inclusive, so p and q can both be true.' },
  };
  const ROWS = { 2: [[1, 1], [1, 0], [0, 1], [0, 0]], 3: [[1, 1, 1], [1, 1, 0], [1, 0, 1], [1, 0, 0], [0, 1, 1], [0, 1, 0], [0, 0, 1], [0, 0, 0]] };
  LW.lrForm = function (root, o) {
    const keys = o.forms || Object.keys(FORMS);
    let cur = o.start || keys[0];
    const draw = () => {
      const F = FORMS[cur], vars = ['p', 'q', 'r'].slice(0, F.v), TF = (b) => `<td class="${b ? 'T' : 'F'}`;
      let bad = 0;
      const rows = ROWS[F.v].map((r) => {
        const a = r.map(Boolean), ps = F.pr.map(([, f]) => f(...a)), c = F.c[1](...a), live = ps.every(Boolean), cx = live && !c;
        if (cx) bad++;
        return `<tr class="${cx ? 'cx' : live ? 'live' : ''}">${a.map((b) => `${TF(b)}">${b ? 'T' : 'F'}</td>`).join('')}${ps.map((b, i) => `${TF(b)}${i ? '' : ' pr1'}">${b ? 'T' : 'F'}</td>`).join('')}${TF(c)} c">${c ? 'T' : 'F'}</td></tr>`;
      }).join('');
      root.innerHTML = `<div class="lr-fm">${keys.length > 1 ? `<div class="ln-seg">${keys.map((k) => `<button type="button" data-k="${k}" title="${FORMS[k].n}" class="${k === cur ? 'on' : ''}">${k}</button>`).join('')}</div>` : ''}
        <div class="lr-fm-h"><b>${F.n}</b><span class="ln-chip ${F.ok ? 'green' : 'warn'}">${F.ok ? 'Valid' : 'Invalid'}</span><code>${F.pat}</code></div>
        <p class="lr-fm-eg">${F.eg}</p>
        <table class="lr-tt"><thead><tr>${vars.map((x) => `<th>${x}</th>`).join('')}${F.pr.map(([s], i) => `<th class="${i ? '' : 'pr'}">${s}</th>`).join('')}<th class="c">∴ ${F.c[0]}</th></tr></thead><tbody>${rows}</tbody></table>
        <p class="ln-res">${bad ? `<b>Invalid.</b> The red row has true premises and a false conclusion. One such row is enough. In words: ${F.cx}`
          : '<b>Valid.</b> In every blue row (all premises true) the conclusion is true. No row has true premises and a false conclusion.'}</p></div>`;
      root.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => { cur = b.dataset.k; draw(); }));
    };
    draw();
  };

  learnAdd({
    id: 'lr-arguments', title: "Arguments and argument forms", minutes: 35, css: true,
    blurb: "Premises and conclusions, deductive validity, propositional argument forms and laws of thought.",
    notes: { file: '06-logical-reasoning', sections: ["1. Argument basics", "2. Argument forms (propositional)", "Propositions, connectives and laws of thought", "Argument forms: the rest of the list"] },
    ideas: [
      {
        id: 'argument', title: 'What makes an argument', line: 'An argument has <em>premises</em> and a <em>conclusion</em> that is claimed to follow from them.',
        say: 'An argument is a group of propositions. One of them, the conclusion, is claimed to follow from the others, the premises. Words such as "since" and "therefore" show which part is which.',
        preview: { type: 'sort', buckets: ['Premise word', 'Conclusion word'], ask: 'What comes after the word: a reason or a claim?', items: [
          { t: 'since', b: 0, why: 'A reason follows: "Since the road is wet, ..."' },
          { t: 'therefore', b: 1, why: 'The claim follows: "Therefore, it rained."' },
          { t: 'because', b: 0, why: 'A reason follows "because".' },
          { t: 'hence', b: 1, why: 'The claim follows "hence".' },
        ] },
        screens: [
          { kind: 'explore', h: 'Premise words and conclusion words.', say: 'A premise word comes before a reason. A conclusion word comes before the claim that the reasons support. Tap a group for each word.',
            w: { type: 'sort', buckets: ['Premise word', 'Conclusion word'], ask: 'What comes after the word: a reason or a claim?', items: [
              { t: 'since', b: 0, why: 'A reason follows: "Since the road is wet, ..."' },
              { t: 'therefore', b: 1, why: 'The claim follows: "Therefore, it rained."' },
              { t: 'because', b: 0, why: 'A reason follows "because".' },
              { t: 'thus', b: 1, why: 'The claim follows "thus".' },
              { t: 'given that', b: 0, why: 'A reason follows: "Given that the fee is paid, ..."' },
              { t: 'consequently', b: 1, why: 'The claim follows "consequently".' },
              { t: 'for', b: 0, why: 'In "He is tired, for he ran all day", the reason comes after "for".' },
              { t: 'it follows that', b: 1, why: 'The claim comes after these words.' },
            ] } },
          { kind: 'check', h: 'Find the conclusion: "The shop must be closed today, for its shutters are down and its lights are off."', opts: ['The shop is closed today', 'Its shutters are down', 'Its lights are off', 'There is no conclusion; it is only a description'], ans: 0, trap: 2,
            trapWhy: 'The last clause is not always the conclusion. "For" puts reasons after it, so "its lights are off" is a premise.',
            work: [
              { t: '"For" is a premise word.', n: 'What comes after it is a reason.' },
              { t: '"Its shutters are down" is a premise.', ok: true, n: 'It comes after "for". So it is not the conclusion.' },
              { t: '"Its lights are off" is a premise.', ok: true, n: '"And" joins it to the first reason. So it is not the conclusion either.' },
              { t: 'The passage has no conclusion.', ok: false, n: '"Must be" marks a claim drawn from the reasons. So it is an argument.' },
              { t: '"The shop is closed today" is the claim that the reasons support.', ok: true, n: 'It is the conclusion, though it comes first.' },
              { t: 'Answer: <b>the shop is closed today</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Argument or not?', say: 'An argument tries to PROVE a claim. A bare "if" sentence, an explanation and a metaphor do not.',
            w: { type: 'sort', buckets: ['Argument', 'Not an argument'], ask: 'Does it try to prove a claim from a reason?', items: [
              { t: 'Since the bridge is closed, we must take the long road.', b: 0, why: '"Since" gives a reason. A claim is drawn from it.' },
              { t: 'If the bridge is closed, we take the long road.', b: 1, why: 'A conditional alone. It does not claim that either part is true.' },
              { t: 'Meena missed the bus, so she will be late.', b: 0, why: '"So" marks a conclusion drawn from a reason.' },
              { t: 'The milk turned sour because bacteria grew in it.', b: 1, why: 'An explanation. Everyone accepts that the milk is sour; the sentence tells WHY.' },
              { t: 'Her voice is a river of honey.', b: 1, why: 'A metaphor (a descriptive analogy). It describes; it proves nothing.' },
              { t: 'The gate is locked; hence the guard has gone home.', b: 0, why: '"Hence" marks a claim drawn from a reason.' },
            ] } },
          { kind: 'check', h: 'Which one is an argument?', opts: ['The train was late, so the meeting must have started late.', 'The meeting started late because the train was late.', 'If the train is late, the meeting will start late.', 'The train is a long iron snake.'], ans: 0, trap: 1,
            trapWhy: '"Because" can mark a premise. But here everyone already accepts that the meeting started late. The sentence tells why: it is an explanation, not an argument.',
            work: [
              { t: '"If the train is late, the meeting will start late" claims that the train is late.', ok: false, n: 'A conditional alone claims neither part. So it is not an argument.' },
              { t: '"The meeting started late because the train was late" tries to prove that the meeting started late.', ok: false, n: 'The late start is an accepted fact. The sentence gives its cause: an explanation.' },
              { t: '"The train is a long iron snake" is a metaphor.', ok: true, n: 'It describes the train. It proves nothing.' },
              { t: '"The train was late, so the meeting must have started late" draws a claim from a reason.', ok: true, n: '"So" marks the conclusion. This is an argument.' },
              { t: 'Answer: <b>the train was late, so the meeting must have started late</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Argument = premises + a conclusion that is claimed to follow from them.',
            'Premise words: since, because, for, as, given that. Conclusion words: therefore, so, thus, hence, consequently, it follows that.',
            'Not arguments: a conditional alone, an explanation (why an accepted fact is so), a metaphor.',
            'True or false: propositions. Valid or invalid: deductive arguments. Strong or weak: inductive arguments.'] },
        ],
      },
      {
        id: 'strong', title: 'Strong and weak arguments', line: 'A strong argument is <em>direct, factual and serious</em>. A weak one is trivial, emotional or copied.',
        say: 'NTA gives a statement, often a policy question, and two arguments: "Yes, ..." and "No, ...". Test each argument on its own. Both, one or neither can be strong.',
        preview: { type: 'sort', buckets: ['Strong', 'Weak'], ask: 'Should every town have a public library?', items: [
          { t: 'Yes, it gives poor students free access to books.', b: 0, why: 'Directly related, and a real benefit.' },
          { t: 'Yes, big cities abroad have public libraries.', b: 1, why: 'Imitation: "others do it" is not a reason.' },
          { t: 'No, some people do not like to read.', b: 1, why: 'Trivial: others still gain from the library.' },
        ] },
        screens: [
          { kind: 'explore', h: 'Three tests for every argument.', say: 'Move the slider. Run each argument through the three tests, then judge it.',
            w: { type: 'steps', items: [
              { k: 'Relevant', t: '1. Is it relevant and direct?', tag: 'Test', d: 'A strong argument speaks to the main point of the statement. A vague or side remark is weak.' },
              { k: 'Factual', t: '2. Is it based on facts or sound reasoning?', tag: 'Test', d: 'Emotion, imitation ("other countries do it") or a mere guess makes it weak.' },
              { k: 'Serious', t: '3. Does it show a real benefit or a real harm?', tag: 'Test', d: 'A real and likely result is strong. A trivial point or an exaggerated harm is weak.' },
              { k: 'Verdict', t: '4. Judge each argument on its own', tag: 'Verdict', tagc: 'green', d: 'Both arguments can be strong, even when one says "Yes" and the other says "No".' },
            ] } },
          { kind: 'explore', h: 'Strong or weak?', say: 'Statement: "Should every town have a public library?" Sort the arguments.',
            w: { type: 'sort', buckets: ['Strong', 'Weak'], ask: 'Should every town have a public library?', items: [
              { t: 'Yes, it gives poor students free access to books.', b: 0, why: 'Directly related, and a real benefit.' },
              { t: 'Yes, big cities abroad have public libraries.', b: 1, why: 'Imitation: "others do it" is not a reason.' },
              { t: 'Yes, it gives adults a quiet place to study for jobs.', b: 0, why: 'A real benefit that is directly related.' },
              { t: 'No, some people do not like to read.', b: 1, why: 'Trivial: others still gain from the library.' },
              { t: 'No, the town will soon run out of money because of it.', b: 1, why: 'An exaggerated harm. One library does not empty a town budget.' },
            ] } },
          { kind: 'check', h: 'Statement: Should helmets be compulsory for all two-wheeler riders?<br>I. Yes, helmets cut deaths from head injuries.<br>II. No, helmets spoil the rider\'s hairstyle.', opts: ['Only I is strong', 'Only II is strong', 'Both I and II are strong', 'Neither I nor II is strong'], ans: 0, trap: 2,
            trapWhy: 'II does name a cost to the rider, but it is trivial. A hairstyle does not weigh against lives.',
            work: [
              { t: 'Argument I is strong.', ok: true, n: 'It is directly about safety, and it rests on fact: a real benefit.' },
              { t: 'Argument II is strong.', ok: false, n: 'A hairstyle is a trivial matter next to safety.' },
              { t: 'So "Only II", "Both" and "Neither" all fail.', n: 'Only I passes the three tests.' },
              { t: 'Answer: <b>only I is strong</b>.', n: '' },
            ] },
          { kind: 'check', h: 'Statement: Should the city ban private cars from the old market area?<br>I. Yes, it will cut traffic jams and air pollution in the narrow lanes.<br>II. No, old and disabled shoppers will find it hard to reach the shops.', opts: ['Only I is strong', 'Only II is strong', 'Both I and II are strong', 'Neither I nor II is strong'], ans: 2, trap: 0,
            trapWhy: 'II is on the "No" side, but it names a real and likely harm to real people. A strong argument need not win the debate; it must be serious and relevant.',
            work: [
              { t: 'Argument I is strong.', ok: true, n: 'Fewer jams and cleaner air are real, direct effects of the ban.' },
              { t: 'Argument II is strong.', ok: true, n: 'Old and disabled shoppers really lose easy access. The harm is direct and likely.' },
              { t: 'So "Only I", "Only II" and "Neither" all fail.', n: 'Both pass the three tests.' },
              { t: 'Answer: <b>both I and II are strong</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Strong: relevant and direct, based on facts, a real benefit or harm.',
            'Weak: trivial, vague, emotional, imitation ("others do it"), an assumed waste or an exaggerated harm.',
            'Judge each argument on its own. A "Yes" and a "No" can both be strong.'] },
        ],
      },
      {
        id: 'connectives', title: 'Connectives and conditionals', line: 'Each connective has <em>one rule</em> that fixes its truth value.',
        say: 'Five connectives build compound statements from simple ones. Copi writes them ~ (not), • (and), ∨ (or), ⊃ (if… then) and ≡ (if and only if). The value of the whole depends only on the values of its parts.',
        preview: { type: 'lrConn', p: true, q: false },
        screens: [
          { kind: 'explore', h: 'Change p and q. Watch each connective.', say: 'Tap p or q. Try all four cases. Find the one case in which p ⊃ q is false.', w: { type: 'lrConn', p: true, q: true } },
          { kind: 'check', h: 'When is "p ⊃ q" (if p then q) false?', opts: ['When p is true and q is false', 'When p is false and q is true', 'When both p and q are false', 'When both p and q are true'], ans: 0, trap: 1,
            trapWhy: 'This reverses the rule. A false p makes "if p then q" true, whatever q is.',
            work: [
              '"If p then q" promises q whenever p holds. It makes no promise when p is false.',
              { t: 'p ⊃ q is true when both parts are true.', ok: true, n: 'The promise is kept.' },
              { t: 'p ⊃ q is false when p is false and q is true.', ok: false, n: 'p did not hold, so the promise is not broken.' },
              { t: 'p ⊃ q is false when both parts are false.', ok: false, n: 'Again, p did not hold.' },
              { t: 'p ⊃ q is false when p is true and q is false.', ok: true, n: 'The promise is broken. This is the only false case.' },
              { t: 'Answer: <b>when p is true and q is false</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'From English to symbols.', say: 'Tap a phrase, then its symbols. Memory aid: "only if" points forward, so "p only if q" is p ⊃ q. A plain "if" points back, so "p if q" is q ⊃ p. In "if p then q", p is SUFFICIENT for q, and q is NECESSARY for p.',
            w: { type: 'match', lt: 'English', rt: 'Symbols', left: ['p only if q', 'p if q', 'p unless q', 'p if and only if q', 'not both p and q', 'neither p nor q'], right: ['p ⊃ q', 'q ⊃ p', '~q ⊃ p (the same as p ∨ q)', 'p ≡ q', '~(p • q)', '~(p ∨ q)'] } },
          { kind: 'check', h: '"A student gets a degree only if she passes the final exam." Let p = she gets a degree, and q = she passes the final exam. The sentence is:', opts: ['p ⊃ q', 'q ⊃ p', 'p • q', 'p ≡ q'], ans: 0, trap: 1,
            trapWhy: '"Only if" does not mean "if". The sentence does not say that passing guarantees a degree. It says that passing is needed for one.',
            work: [
              { t: '"p only if q" is written p ⊃ q.', ok: true, n: 'q is a necessary condition for p.' },
              { t: 'The sentence says that passing the exam guarantees the degree.', ok: false, n: 'There may be other rules. So q ⊃ p is not what it says.' },
              { t: 'The sentence says that she gets a degree and passes.', ok: false, n: 'It does not say that either one happens. So p • q goes.' },
              { t: 'The sentence makes passing both needed and enough.', ok: false, n: 'That would be "if and only if", p ≡ q.' },
              { t: 'Answer: <b>p ⊃ q</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            '~ not; • and (true only when both are true); ∨ or (false only when both are false); ⊃ if… then (false only when T then F); ≡ if and only if (true when the values match).',
            '"p only if q" = p ⊃ q. "p if q" = q ⊃ p. "p unless q" = ~q ⊃ p. In p ⊃ q, p is sufficient and q is necessary.',
            'True in every row: tautology. False in every row: self-contradiction. True in some rows: contingent.'] },
        ],
      },
      {
        id: 'forms', title: 'Valid forms and their invalid twins', line: 'Three valid forms each have a <em>look-alike twin</em> that is a fallacy.',
        say: 'A form is valid when no row of its truth table has all premises true and the conclusion false. Modus ponens, modus tollens and disjunctive syllogism are valid. Their twins, affirming the consequent, denying the antecedent and affirming a disjunct, are not.',
        preview: { type: 'lrForm', start: 'AC' },
        screens: [
          { kind: 'explore', h: 'Test each form with a truth table.', say: 'Pick a form. Blue rows have all premises true. A red row has true premises and a false conclusion: one red row makes the form invalid. Compare MP with AC, and MT with DA.',
            w: { type: 'lrForm', start: 'MP' } },
          { kind: 'check', h: '"If the parcel came by air, it arrived in two days. It did not come by air. So it did not arrive in two days." This argument is:', opts: ['Denying the antecedent: invalid', 'Modus tollens: valid', 'Affirming the consequent: invalid', 'Disjunctive syllogism: valid'], ans: 0, trap: 1,
            trapWhy: 'Modus tollens denies the CONSEQUENT ("it arrived in two days"). Here the second premise denies the ANTECEDENT ("it came by air").',
            work: [
              'Name the parts: p = the parcel came by air; q = it arrived in two days.',
              { t: 'The argument has an "either… or" premise.', ok: false, n: 'So disjunctive syllogism goes.' },
              { t: 'The second premise affirms q.', ok: false, n: 'It is about p, not q. So affirming the consequent goes.' },
              { t: '"It did not come by air" denies the consequent.', ok: false, n: 'It denies the antecedent, p. So modus tollens goes.' },
              { t: 'The parcel can come by a fast road service and still arrive in two days.', ok: true, n: 'True premises, false conclusion: the form is invalid.' },
              { t: 'Answer: <b>denying the antecedent: invalid</b>.', n: '' },
            ], w: { type: 'lrForm', forms: ['DA', 'MT'], start: 'DA' } },
          { kind: 'explore', h: 'Valid, fallacy, or not deductive?', say: 'Sort each form. Say the pattern in your head as you tap.',
            w: { type: 'sort', buckets: ['Valid', 'Formal fallacy', 'Not deductive'], ask: 'What is the form?', items: [
              { t: 'Modus ponens: if p then q; p; so q', b: 0, why: 'It affirms the antecedent. Valid.' },
              { t: 'Modus tollens: if p then q; not q; so not p', b: 0, why: 'It denies the consequent. Valid.' },
              { t: 'Hypothetical syllogism: if p then q; if q then r; so if p then r', b: 0, why: 'A chain of conditionals. Valid.' },
              { t: 'Disjunctive syllogism: p or q; not p; so q', b: 0, why: 'Deny one part of an "or", and the other part follows. Valid.' },
              { t: 'Constructive dilemma: if p then q, and if r then s; p or r; so q or s', b: 0, why: 'Valid.' },
              { t: 'Affirming the consequent: if p then q; q; so p', b: 1, why: 'q can be true when p is false.' },
              { t: 'Denying the antecedent: if p then q; not p; so not q', b: 1, why: 'q can be true when p is false.' },
              { t: 'Affirming a disjunct: p or q; p; so not q', b: 1, why: 'Invalid when "or" is inclusive: p and q can both be true.' },
              { t: 'Argument from analogy: a and b are alike; a has F; so b has F', b: 2, why: 'Inductive: the conclusion is only probable. It is not a deductive form.' },
            ] } },
          { kind: 'check', h: 'Which argument is valid?', opts: ['If the bell rings, the class ends. The class has not ended. So the bell has not rung.', 'If the bell rings, the class ends. The class has ended. So the bell has rung.', 'If the bell rings, the class ends. The bell has not rung. So the class has not ended.', 'Mina plays chess or cricket, or both. She plays chess. So she does not play cricket.'], ans: 0, trap: 3,
            trapWhy: 'It looks like disjunctive syllogism, but it affirms a disjunct. With an inclusive "or", Mina can play both, so "not cricket" does not follow.',
            work: [
              { t: '"The class has ended. So the bell has rung" is valid.', ok: false, n: 'Affirming the consequent. The class can end with no bell.' },
              { t: '"The bell has not rung. So the class has not ended" is valid.', ok: false, n: 'Denying the antecedent. The same case breaks it.' },
              { t: '"She plays chess. So she does not play cricket" is valid.', ok: false, n: 'Affirming a disjunct. She can play both.' },
              { t: '"The class has not ended. So the bell has not rung" is valid.', ok: true, n: 'Modus tollens: if the bell had rung, the class would have ended.' },
              { t: 'Answer: <b>if the bell rings, the class ends; the class has not ended; so the bell has not rung</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Valid: modus ponens, modus tollens, hypothetical syllogism, disjunctive syllogism, constructive dilemma.',
            'Twins: MP ↔ affirming the consequent; MT ↔ denying the antecedent; disjunctive syllogism ↔ affirming a disjunct (inclusive "or").',
            'Ponens AFFIRMS the antecedent. Tollens DENIES the consequent. The fallacies use the other part.',
            'Argument from analogy is inductive. It is not a deductive form.'] },
        ],
      },
      {
        id: 'rules', title: 'Rules, laws of thought and dilemmas', line: 'Copi lists <em>nine rules of inference</em> and <em>ten rules of replacement</em>.',
        say: 'A rule of inference takes you from premises to a new line. A rule of replacement swaps a form for an equivalent one, as De Morgan and transposition do. Under all of them sit the three laws of thought.',
        preview: { type: 'match', lt: 'Rule', rt: 'Pattern', left: ['Addition', 'Destructive dilemma', 'De Morgan', 'Transposition'], right: ['p; so p ∨ q', '(p ⊃ q) • (r ⊃ s); ~q ∨ ~s; so ~p ∨ ~r', '~(p • q) ≡ ~p ∨ ~q', '(p ⊃ q) ≡ (~q ⊃ ~p)'] },
        screens: [
          { kind: 'explore', h: 'Match each rule with its pattern.', say: 'Tap a rule, then its pattern. Simplification, conjunction, addition and absorption are among Copi\'s nine rules of inference. Destructive dilemma is a valid form too, but it is not on Copi\'s list of nine. De Morgan and transposition are rules of replacement: the two sides mean the same.',
            w: { type: 'match', lt: 'Rule', rt: 'Pattern', left: ['Simplification', 'Conjunction', 'Addition', 'Absorption', 'Destructive dilemma', 'De Morgan', 'Transposition'], right: ['p • q; so p', 'p; q; so p • q', 'p; so p ∨ q', 'p ⊃ q; so p ⊃ (p • q)', '(p ⊃ q) • (r ⊃ s); ~q ∨ ~s; so ~p ∨ ~r', '~(p • q) ≡ ~p ∨ ~q', '(p ⊃ q) ≡ (~q ⊃ ~p)'] } },
          { kind: 'check', h: 'From "The fan is on", Ravi writes "The fan is on or the light is on". Which rule did he use?', opts: ['Addition', 'Conjunction', 'Simplification', 'Absorption'], ans: 0, trap: 1,
            trapWhy: 'Conjunction joins two premises with "and". Ravi had one premise and added a new part with "or".',
            work: [
              'Ravi starts from one line, p. He writes p ∨ q, with a new part q.',
              { t: 'p ∨ q follows from p alone.', ok: true, n: 'An "or" is true when one part is true. This is addition.' },
              { t: 'Conjunction needs two premises and gives p • q.', n: 'Ravi had one premise and wrote "or". So conjunction goes.' },
              { t: 'Simplification takes p • q down to p.', n: 'It removes a part; Ravi added one. So it goes.' },
              { t: 'Absorption starts from p ⊃ q.', n: 'Ravi had no conditional. So it goes.' },
              { t: 'Answer: <b>addition</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Names to know.', say: 'Memory aid: picture a dilemma as a bull with two horns. You can slip between the horns, grab one horn, or charge back with a bull of your own.', w: { type: 'flip', cards: [
            { f: 'Law of identity', b: 'A is A. Each thing is itself.' },
            { f: 'Law of non-contradiction', b: 'Nothing is both A and not-A.' },
            { f: 'Law of excluded middle', b: 'Everything is either A or not-A. There is no third choice.' },
            { f: 'Sufficient reason', b: 'A fourth law, added by Leibniz.' },
            { f: 'Going between the horns', b: 'Answer a dilemma by showing a third option.' },
            { f: 'Taking it by the horns', b: 'Answer a dilemma by denying one of its conditional premises.' },
            { f: 'Rebutting a dilemma', b: 'Answer it with a counter-dilemma.' },
            { f: 'Enthymeme', b: 'A syllogism with one part unstated. 1st order: major premise missing. 2nd: minor premise. 3rd: conclusion.' },
            { f: 'Sorites', b: 'A chain of premises with one conclusion. The in-between conclusions are not stated.' },
            { f: 'Analytic proposition', b: 'The predicate is inside the subject: "All bachelors are unmarried". A synthetic one adds new information.' },
            { f: 'Problematic, assertoric, apodeictic', b: 'Kant, by modality: "S may be P", "S is P", "S must be P".' },
          ] } },
          { kind: 'check', h: '"A switch is either on or not on; there is no third state." Which law of thought does this express?', opts: ['Excluded middle', 'Non-contradiction', 'Identity', 'Double negation'], ans: 0, trap: 1,
            trapWhy: 'Non-contradiction says a switch cannot be BOTH on and not on. This sentence says it must be ONE of the two. That is excluded middle.',
            work: [
              { t: 'Identity: A is A.', n: 'The sentence does not say that a thing equals itself. So identity goes.' },
              { t: 'Non-contradiction: nothing is both A and not-A.', n: 'It rules out "both". The sentence rules out "neither". So it goes.' },
              { t: 'Double negation: ~~p ≡ p.', n: 'It is a rule of replacement, not a law of thought. So it goes.' },
              { t: 'Excluded middle: either A or not-A; no third choice.', n: '"No third state" says exactly this.' },
              { t: 'Answer: <b>excluded middle</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Nine rules of inference: MP, MT, hypothetical syllogism, disjunctive syllogism, constructive dilemma, absorption, simplification, conjunction, addition.',
            'Ten rules of replacement: De Morgan, commutation, association, distribution, double negation, transposition, material implication, material equivalence, exportation, tautology.',
            'Laws of thought: identity, non-contradiction, excluded middle. Leibniz added sufficient reason.',
            'A dilemma: go between the horns (a third option), take it by the horns (deny a conditional), or rebut it (a counter-dilemma).',
            'Enthymeme: 1st order = major premise missing, 2nd = minor premise, 3rd = conclusion. Sorites: a chain whose in-between conclusions are not stated.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'match-forms', title: 'Match list: name the form',
        q: lnML('Match List I (argument) with List II (form).', ['If the dam gates open, the village floods. The village did not flood. So the gates did not open.', 'The key is in the bag or in the car. It is not in the bag. So it is in the car.', 'If the dam gates open, the village floods. The village flooded. So the gates opened.', 'If the dam gates open, the village floods. The gates did not open. So the village did not flood.'], ['Denying the antecedent', 'Modus tollens', 'Affirming the consequent', 'Disjunctive syllogism'], 'Argument', 'Form'),
        opts: ['A-II, B-IV, C-III, D-I', 'A-I, B-IV, C-III, D-II', 'A-II, B-IV, C-I, D-III', 'A-III, B-II, C-IV, D-I'], ans: 0, trap: 1,
        trapWhy: 'This option swaps A and D. Both say "not", but A denies the consequent (the village flooding), and D denies the antecedent (the gates opening).',
        steps: [
          { h: 'Fix the easiest pair', work: [
            { t: 'B has an "or" premise and denies one part.', n: 'That is disjunctive syllogism: B-IV.' },
            { t: 'Cross out every option without B-IV.', n: 'The option with B-II goes.' },
          ] },
          { h: 'Read only the second premise of A, C and D', work: [
            '"If the gates open (p), the village floods (q)." Now ask: which part does the second premise touch?',
            { t: 'A: "The village did not flood" denies q.', ok: true, n: 'Denying the consequent is modus tollens: A-II. The option with A-I goes.' },
            { t: 'C: "The village flooded" affirms q.', ok: true, n: 'Affirming the consequent: C-III. The option with C-I goes.' },
            { t: 'D: "The gates did not open" denies p.', ok: true, n: 'Denying the antecedent: D-I.' },
            { t: 'Answer: <b>A-II, B-IV, C-III, D-I</b>.', n: '' },
          ], w: { type: 'lrForm', forms: ['MT', 'AC', 'DA', 'DS'], start: 'MT' } },
        ],
        idea: 'Read the second premise. Does it affirm or deny? Does it touch the "if" part or the "then" part? That one test names the form.',
        shortcut: 'affirm antecedent → MP (valid) · deny consequent → MT (valid) · affirm consequent → fallacy · deny antecedent → fallacy',
        trapNote: 'Modus tollens and denying the antecedent both say "not". Check WHICH part is denied.',
      },
      {
        id: 'sequence', title: 'Sequence: the truth-table test',
        q: lnST('Arrange the steps of the truth-table test of validity in the right order:', ['Mark the rows in which every premise is true.', 'List every combination of T and F for the simple statements.', 'If even one marked row has a false conclusion, call the form invalid; if none has, call it valid.', 'Work out the value of each premise and of the conclusion in each row.', 'Look at the conclusion in each marked row.']),
        opts: ['B, D, A, E, C', 'D, B, A, E, C', 'B, D, E, A, C', 'B, A, D, E, C'], ans: 0, trap: 3,
        trapWhy: 'This option marks the rows before it works out the premises. You cannot know that every premise is true in a row until you have its values.',
        steps: [
          { h: 'Fix the ends', work: [
            { t: 'B comes first: you need the rows before you can fill them.', ok: true, n: 'The option that starts with D goes.' },
            { t: 'C comes last: it gives the verdict.', ok: true, n: 'Every option left ends with C.' },
          ] },
          { h: 'Ask what each middle step needs', work: [
            { t: 'A (mark the rows) needs the premise values from D.', ok: true, n: 'So D comes before A. The option "B, A, D, E, C" goes.' },
            { t: 'E (look at the conclusion in marked rows) needs the marks from A.', ok: true, n: 'So A comes before E. The option "B, D, E, A, C" goes.' },
            { t: 'Answer: <b>B, D, A, E, C</b>.', n: '' },
          ], w: { type: 'lrForm', forms: ['DA'] } },
        ],
        idea: 'In a process sequence, each step uses what the step before it made. Ask: "What does this step need?"',
        shortcut: 'rows → values → mark the all-true-premise rows → check the conclusion → verdict',
        trapNote: 'One red row is enough for "invalid". A row with a false premise never matters.',
      },
      {
        id: 'assertion', title: 'Assertion and reason',
        q: 'Assertion (A): Modus tollens is a valid argument form.<br>Reason (R): Modus tollens denies the antecedent of a conditional.',
        opts: AR, ans: 2, trap: 0,
        trapWhy: 'R sounds technical and is about the same form, but it is false. Modus tollens denies the consequent. Denying the antecedent is a fallacy.',
        steps: [
          { h: 'Test A alone', work: [
            { t: 'A: Modus tollens is valid.', ok: true, n: 'If p then q; not q; so not p. No row has true premises and a false conclusion.' },
          ] },
          { h: 'Test R alone', work: [
            { t: 'R: Modus tollens denies the antecedent.', ok: false, n: 'Its second premise is "not q": it denies the consequent.' },
            { t: 'A is true and R is false.', n: 'You do not need the "because" test. All options that call R true go.' },
            { t: 'Answer: <b>A is true, but R is false</b>.', n: '' },
          ], w: { type: 'lrForm', forms: ['MT', 'DA'], start: 'MT' } },
        ],
        idea: 'Test A, then R, each on its own. Do the "because" test only when both are true.',
        shortcut: 'Is A true? → Is R true? → only then: does "A because R" make sense?',
        trapNote: 'A reason can name the right form and still describe it wrongly. Check every word of R.',
      },
      {
        id: 'statements', title: 'Which statements are correct?',
        q: lnST('Which of the following statements are correct?', ['A conditional statement is false only when its antecedent is true and its consequent is false.', '"p only if q" is written q ⊃ p.', 'In "if p then q", q is a necessary condition for p.', 'A statement form that is true in every row of its truth table is contingent.', 'A material equivalence is true when its two parts have the same truth value.']),
        opts: ['A, C and E only', 'A, B and E only', 'C, D and E only', 'A, C, D and E only'], ans: 0, trap: 3,
        trapWhy: 'D uses the wrong name. True in every row is a tautology. Contingent means true in some rows and false in others.',
        steps: [
          { h: 'Find the false statements first', work: [
            { t: 'B: "p only if q" is written q ⊃ p.', ok: false, n: '"Only if" points forward: p ⊃ q. The option "A, B and E only" goes.' },
            { t: 'D: true in every row = contingent.', ok: false, n: 'That is a tautology. The options "C, D and E only" and "A, C, D and E only" go.' },
          ] },
          { h: 'Confirm what is left', work: [
            { t: 'A: a conditional is false only when T then F.', ok: true, n: 'The one broken promise.' },
            { t: 'C: in "if p then q", q is necessary for p.', ok: true, n: 'p cannot hold without q. And p is sufficient for q.' },
            { t: 'E: material equivalence is true when the values match.', ok: true, n: 'Both true or both false.' },
            { t: 'Answer: <b>A, C and E only</b>.', n: '' },
          ], w: { type: 'lrConn', p: false, q: false } },
        ],
        idea: 'Find one false statement first. It crosses out every option that contains it.',
        shortcut: '1 false statement → cross out every option that has it',
        trapNote: 'Tautology (always true), self-contradiction (always false), contingent (sometimes true): do not swap the names.',
      },
      {
        id: 'not-rule', title: 'Which is NOT a rule of inference?',
        q: 'Which of the following is NOT one of Copi\'s nine rules of inference?',
        opts: ['De Morgan\'s theorems', 'Absorption', 'Constructive dilemma', 'Addition'], ans: 0, trap: 1,
        trapWhy: 'Absorption is the least known name, so it looks like the odd one. But it is a rule of inference: p ⊃ q, so p ⊃ (p • q).',
        steps: [
          { h: 'Recall the nine', work: [
            'Nine rules of inference: MP, MT, hypothetical syllogism, disjunctive syllogism, constructive dilemma, absorption, simplification, conjunction, addition.',
          ] },
          { h: 'Test each option', work: [
            { t: 'Absorption is a rule of inference.', ok: true, n: 'p ⊃ q, so p ⊃ (p • q).' },
            { t: 'Constructive dilemma is a rule of inference.', ok: true, n: 'Two conditionals and an "or" give an "or".' },
            { t: 'Addition is a rule of inference.', ok: true, n: 'p, so p ∨ q.' },
            { t: 'De Morgan\'s theorems are a rule of inference.', ok: false, n: 'They are a rule of replacement: ~(p • q) ≡ ~p ∨ ~q.' },
            { t: 'Answer: <b>De Morgan\'s theorems</b>.', n: 'The one that is not a rule of inference.' },
          ] },
        ],
        idea: 'A rule of replacement states an equivalence (≡), so it works both ways. A rule of inference goes one way, from premises to a conclusion.',
        shortcut: 'Inference: "so" (one way). Replacement: "≡" (both ways).',
        trapNote: 'Read "NOT" twice. Three options are real rules of inference; the answer is the one from the other list.',
      },
    ],
    practice: [
      { ref: 'p1-2011-12-I-q015', trap: 2,
        trapWhy: 'A blunt reason ("he insulted me") still counts. "So" joins a reason to a claim, so it is an argument.',
        work: [
          { t: '"Since today is Tuesday, tomorrow will be Wednesday" asserts that today is Tuesday.', ok: true, n: '"Since" gives a reason. A claim follows: an argument.' },
          { t: '"Ram insulted me so I punched him in the nose" gives a reason and a claim.', ok: true, n: '"So" joins them. The key counts it as an argument.' },
          { t: '"Ram is not at home, so he must have gone to town" draws a conclusion.', ok: true, n: 'An argument.' },
          { t: '"If today is Tuesday, tomorrow will be Wednesday" asserts that today is Tuesday.', ok: false, n: 'A conditional alone asserts neither part. It is not an argument.' },
          { t: 'Answer: <b>If today is Tuesday, tomorrow will be Wednesday</b>.', n: '' },
        ] },
      { ref: 'p1-2012-12-I-q013', trap: 0,
        trapWhy: 'Assertion II has a "because", so it looks like an argument. But it explains an accepted fact; it does not try to prove it.',
        work: [
          { t: 'Assertion I ends with "So you should keep your wealth in heaven".', n: '"So" marks a conclusion drawn from reasons.' },
          { t: 'Assertion I is an argument.', ok: true, n: 'Premises: lockers are not safe; thieves cannot reach heaven.' },
          { t: 'Assertion II tries to prove that skin colour differs.', ok: false, n: 'Everyone accepts that. It tells WHY: the body\'s reaction to the sun.' },
          { t: 'Assertion II is an explanation, not an argument.', ok: true, n: 'So "both are arguments", "only II is an argument" and "both are explanations" all fail.' },
          { t: 'Answer: <b>The assertion-I is an argument but the assertion-II is not</b>.', n: '' },
        ] },
      { ref: 'p1-2013-06-I-q048', trap: 0,
        trapWhy: 'A "No" argument can be strong too. Fewer parties really do give voters fewer choices.',
        work: [
          { t: 'Argument I is strong.', ok: true, n: 'A stable government is a real and direct benefit.' },
          { t: 'Argument II is strong.', ok: true, n: 'Fewer parties means fewer choices for voters: a real and direct harm.' },
          { t: 'So "only I", "only II" and "neither" all fail.', n: 'Judge each argument on its own.' },
          { t: 'Answer: <b>Both the arguments are strong</b>.', n: '' },
        ] },
      { ref: 'p1-2009-06-I-q029', trap: 1,
        trapWhy: 'Truth belongs to single propositions, that is, to content. The structure of an argument is judged by its form.',
        work: [
          'Logic studies the FORM of an argument: does the conclusion follow, whatever the content?',
          { t: 'Material truth is a property of propositions.', ok: true, n: 'It is about content, not structure. So it goes.' },
          { t: 'The same form can be written in any words, with any examples.', ok: true, n: 'So "linguistic expression" and "aptness of examples" go.' },
          { t: 'Validity depends only on form.', ok: true, n: '' },
          { t: 'Answer: <b>Formal validity</b>.', n: '' },
        ] },
      { q: '"If the river rises, the road floods. If the road floods, the school closes. So if the river rises, the school closes." This is an example of:', opts: ['Hypothetical syllogism', 'Constructive dilemma', 'Modus ponens', 'Disjunctive syllogism'], ans: 0, trap: 1,
        trapWhy: 'A constructive dilemma also has two conditionals, but it needs an "either… or" premise. This argument has none.',
        work: [
          'Let p = the river rises, q = the road floods, r = the school closes.',
          { t: 'The argument has an "either… or" premise.', ok: false, n: 'So constructive dilemma and disjunctive syllogism go.' },
          { t: 'A premise asserts p as a fact.', ok: false, n: 'Every line is an "if… then". So modus ponens goes.' },
          { t: 'The form is: p ⊃ q; q ⊃ r; so p ⊃ r.', ok: true, n: 'A chain of conditionals.' },
          { t: 'Answer: <b>hypothetical syllogism</b>.', n: 'It is valid.' },
        ] },
      { q: '"The visitor speaks Hindi or Tamil, or both. The visitor speaks Hindi. So the visitor does not speak Tamil." Which statement about this argument is correct?', opts: ['It affirms a disjunct, so it is invalid', 'It is a disjunctive syllogism, so it is valid', 'It denies the antecedent, so it is invalid', 'It is an argument from analogy'], ans: 0, trap: 1,
        trapWhy: 'A disjunctive syllogism DENIES one part ("not p, so q"). This argument AFFIRMS one part and then denies the other.',
        work: [
          { t: 'The second premise denies one part of the "or".', ok: false, n: 'It affirms "speaks Hindi". So it is not a disjunctive syllogism.' },
          { t: 'The argument has an "if… then" premise.', ok: false, n: 'So "denies the antecedent" cannot apply.' },
          { t: 'The argument compares two similar things.', ok: false, n: 'So it is not an argument from analogy.' },
          { t: 'The visitor can speak both languages.', ok: true, n: '"Or both" makes the "or" inclusive. Premises true, conclusion false.' },
          { t: 'Answer: <b>it affirms a disjunct, so it is invalid</b>.', n: '' },
        ], w: { type: 'lrForm', forms: ['AD', 'DS'], start: 'AD' } },
      { q: 'Assertion (A): Affirming the consequent is a formal fallacy.  \nReason (R): A conditional "if p then q" can be true when q is true and p is false.', opts: AR, ans: 0, trap: 1,
        trapWhy: 'Both are true, and here R does explain A. The case "q true, p false" is exactly the case that breaks the form.',
        work: [
          { t: 'A: affirming the consequent is a formal fallacy.', ok: true, n: 'If p then q; q; so p is an invalid form.' },
          { t: 'R: "if p then q" is true when q is true and p is false.', ok: true, n: 'A conditional is false only when p is true and q is false.' },
          { t: 'In that case both premises (p ⊃ q, and q) are true, but the conclusion p is false.', ok: true, n: 'So R shows why the form is invalid.' },
          { t: 'A is true because R is true.', ok: true, n: 'R explains A. So "R is NOT the correct explanation", "A true, R false" and "A false" all go.' },
          { t: 'Answer: <b>Both A and R are true, and R is the correct explanation of A</b>.', n: '' },
        ] },
      { q: '"It is not the case that both the lift and the stairs are open." By De Morgan\'s theorem, this is equivalent to:', opts: ['The lift is not open or the stairs are not open', 'The lift is not open and the stairs are not open', 'The lift is open or the stairs are open', 'The lift is open and the stairs are not open'], ans: 0, trap: 1,
        trapWhy: 'When you move "not" inside, "and" changes to "or". "Not both" leaves room for one of them to be open.',
        work: [
          'Let p = the lift is open, q = the stairs are open. The sentence is ~(p • q).',
          { t: 'De Morgan: ~(p • q) ≡ ~p ∨ ~q.', ok: true, n: '"Not both" = "at least one is not".' },
          { t: '~(p • q) ≡ ~p • ~q.', ok: false, n: 'That is "neither", which says more than "not both".' },
          { t: '~(p • q) ≡ p ∨ q.', ok: false, n: 'It drops both "not"s. If both are open, p ∨ q is true, but the sentence is false.' },
          { t: '~(p • q) ≡ p • ~q.', ok: false, n: 'It fixes which one is open; the sentence does not say.' },
          { t: 'Answer: <b>the lift is not open or the stairs are not open</b>.', n: '' },
        ] },
      { q: 'Which statement is equivalent to "If a number is divisible by 4, it is even"?', opts: ['If a number is not even, it is not divisible by 4', 'If a number is even, it is divisible by 4', 'If a number is not divisible by 4, it is not even', 'A number is divisible by 4 and is even'], ans: 0, trap: 1,
        trapWhy: 'This reverses the conditional (q ⊃ p). It is not equivalent, and it is false: 6 is even but not divisible by 4.',
        work: [
          'Let p = divisible by 4, q = even. The statement is p ⊃ q.',
          { t: 'Transposition: (p ⊃ q) ≡ (~q ⊃ ~p).', ok: true, n: '"If not even, then not divisible by 4."' },
          { t: '"If even, then divisible by 4" is equivalent to p ⊃ q.', ok: false, n: 'It is q ⊃ p. The number 6 breaks it.' },
          { t: '"If not divisible by 4, then not even" is equivalent to p ⊃ q.', ok: false, n: 'It is ~p ⊃ ~q. The number 6 breaks it too.' },
          { t: '"Divisible by 4 and even" is equivalent to p ⊃ q.', ok: false, n: 'It asserts both parts; p ⊃ q asserts neither.' },
          { t: 'Answer: <b>if a number is not even, it is not divisible by 4</b>.', n: '' },
        ] },
      { q: '"Ravi is a member of the club, so he may use the pool." The unstated premise is "All members of the club may use the pool." This enthymeme is of the:', opts: ['First order', 'Second order', 'Third order', 'A sorites, not an enthymeme'], ans: 0, trap: 1,
        trapWhy: 'The second order has the MINOR premise missing. Here the stated premise is the minor one (it has Ravi, the minor term).',
        work: [
          { t: 'The conclusion is "Ravi may use the pool".', n: 'Minor term: Ravi. Major term: "may use the pool".' },
          { t: 'The stated premise holds the minor term, Ravi.', ok: true, n: 'So it is the minor premise.' },
          { t: 'The missing premise holds the major term.', ok: true, n: 'So the major premise is missing.' },
          { t: 'Major premise missing = first order.', ok: true, n: 'Second order: minor missing. Third order: conclusion missing. Here both of those are stated.' },
          { t: 'The argument is a sorites.', ok: false, n: 'A sorites is a chain of many premises. Here one premise is stated and one is missing.' },
          { t: 'Answer: <b>first order</b>.', n: '' },
        ] },
      { q: 'A dilemma says: "If we raise the fees, students suffer. If we cut the fees, the college suffers. We must raise or cut the fees." A critic replies: "We can keep the fees the same and seek a grant." This reply is called:', opts: ['Going between the horns', 'Taking the dilemma by the horns', 'Rebutting the dilemma', 'Affirming a disjunct'], ans: 0, trap: 1,
        trapWhy: 'Taking it by the horns means denying a conditional premise, for example "raising the fees will not hurt students". The critic does not do that; he shows a third option.',
        work: [
          { t: 'The critic denies one of the "if… then" premises.', ok: false, n: 'He accepts both. So "taking it by the horns" goes.' },
          { t: 'The critic builds a counter-dilemma.', ok: false, n: 'He gives no new dilemma. So "rebutting" goes.' },
          { t: 'Affirming a disjunct is a way to answer a dilemma.', ok: false, n: 'It is an invalid argument form. So it goes.' },
          { t: 'The critic shows a third option besides "raise" and "cut".', ok: true, n: 'That is going between the horns.' },
          { t: 'Answer: <b>going between the horns</b>.', n: '' },
        ] },
      { q: 'Consider: "If a figure is a square, then it has four sides." Which statement is correct?', opts: ['Being a square is sufficient for having four sides', 'Being a square is necessary for having four sides', 'Having four sides is sufficient for being a square', 'Neither part is a condition for the other'], ans: 0, trap: 1,
        trapWhy: 'The "if" part is the sufficient condition, not the necessary one. A rectangle has four sides without being a square.',
        work: [
          'In "if p then q", p is sufficient for q, and q is necessary for p.',
          { t: 'Being a square is sufficient for having four sides.', ok: true, n: 'Every square has four sides.' },
          { t: 'Being a square is necessary for having four sides.', ok: false, n: 'A rectangle has four sides but is not a square.' },
          { t: 'Having four sides is sufficient for being a square.', ok: false, n: 'The same rectangle breaks it.' },
          { t: 'Neither part is a condition for the other.', ok: false, n: 'Each part is a condition for the other: one sufficient, one necessary.' },
          { t: 'Answer: <b>being a square is sufficient for having four sides</b>.', n: '' },
        ] },
    ],
    sheet: [
      ['Argument', 'Premises + a conclusion claimed to follow. Premise words: since, because, for, as, given that. Conclusion words: therefore, so, thus, hence, consequently, it follows that.'],
      ['Not an argument', 'A conditional alone ("If today is Tuesday…"); an explanation (why an accepted fact is so); a metaphor. "Since today is Tuesday…" IS an argument.'],
      ['Properties', 'True or false: propositions. Valid or invalid: deductive arguments only. Strong or weak: inductive arguments. Structure rests on formal validity.'],
      ['Strong vs weak', 'Strong: direct, factual, a real benefit or harm. Weak: trivial, emotional, imitation ("others do it"), exaggerated. A "Yes" and a "No" can both be strong.'],
      ['Connectives', '~ not; • and (T only if both T); ∨ or (F only if both F); ⊃ if… then (F only when T then F); ≡ iff (T when the values match). Tautology / self-contradiction / contingent.'],
      ['Conditionals', '"p only if q" = p ⊃ q; "p if q" = q ⊃ p; "p unless q" = ~q ⊃ p. In p ⊃ q: p is sufficient, q is necessary.'],
      ['Forms', 'Valid: MP, MT, hypothetical syllogism, disjunctive syllogism, constructive and destructive dilemma. Fallacies: affirming the consequent, denying the antecedent; affirming a disjunct (inclusive "or"). Analogy: inductive.'],
      ['Copi\'s rules', '9 of inference: MP, MT, HS, DS, constructive dilemma, absorption, simplification, conjunction, addition. 10 of replacement: De Morgan, commutation, association, distribution, double negation, transposition, material implication, material equivalence, exportation, tautology.'],
      ['Laws and kinds', 'Identity, non-contradiction, excluded middle (+ Leibniz: sufficient reason). Kinds: categorical / hypothetical / disjunctive; problematic / assertoric / apodeictic; analytic / synthetic.'],
      ['Dilemmas, chains', 'Answer a dilemma: between the horns, by the horns, rebut. Enthymeme 1st / 2nd / 3rd order = major / minor / conclusion missing. Sorites: in-between conclusions not stated. Polysyllogism: prosyllogism then episyllogism.'],
    ],
  });
})();
