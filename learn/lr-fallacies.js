/* Learn chapter: Fallacies, language and terms (Unit 6) (widget lrNest) */
(() => {
  const AR = [
    'Both A and R are true, and R is the correct explanation of A',
    'Both A and R are true, but R is NOT the correct explanation of A',
    'A is true, but R is false',
    'A is false, but R is true',
  ];

  // Nested terms: boxes inside boxes, wide (outside) to narrow (inside).
  // o = { chains: [{ name, terms: [{ t, d }] }] }, terms written wide → narrow.
  LW.lrNest = function (root, o) {
    let ci = 0, sel = 0, dir = 'int';
    const draw = () => {
      const T = o.chains[ci].terms, n = T.length;
      const boxes = T.reduceRight((inner, x, i) => `<div class="bx${sel === i ? ' on' : ''}${i === n - 1 ? ' last' : ''}"><button type="button" class="nm" data-i="${i}">${x.t}${i === 0 ? ' <small>widest: most things</small>' : i === n - 1 ? ' <small>narrowest: most qualities</small>' : ''}</button>${inner}</div>`, '');
      const ord = dir === 'int' ? T : [...T].reverse();
      const c = T[sel], up = sel > 0 ? T[sel - 1] : null, lc = (x) => x.n || x.t.charAt(0).toLowerCase() + x.t.slice(1);
      root.innerHTML = `<div class="ln-nest">
        ${o.chains.length > 1 ? `<div class="sets">${o.chains.map((ch, i) => `<button type="button" data-c="${i}" class="${i === ci ? 'on' : ''}">${ch.name}</button>`).join('')}</div>` : ''}
        <div class="boxes">${boxes}</div>
        <div class="card"><b>${c.t}</b>: ${c.d}
          <div class="meter"><span>Connotation (qualities)</span><span class="bar"><i style="width:${(100 * (sel + 1)) / n}%"></i></span></div>
          <div class="meter"><span>Denotation (things)</span><span class="bar ext"><i style="width:${(100 * (n - sel)) / n}%"></i></span></div>
          <p>${up ? `Test: "Every ${lc(c)} is ${/^[aeiou]/i.test(lc(up)) ? 'an' : 'a'} ${lc(up)}." This is true, so "${lc(c)}" sits inside "${lc(up)}".` : 'This is the genus: every other term in the chain sits inside it.'}</p></div>
        <div class="dirs"><button type="button" data-d="int" class="${dir === 'int' ? 'on' : ''}">Increasing intension</button><button type="button" data-d="ext" class="${dir === 'ext' ? 'on' : ''}">Increasing extension</button></div>
        <div class="ord">${ord.map((x) => `<span>${x.t}</span>`).join('<span class="ar">→</span>')}</div>
        <p class="ln-res">${dir === 'int' ? '<b>Increasing intension = decreasing extension</b>: wide → narrow, from the outside box inwards.' : '<b>Increasing extension = decreasing intension</b>: narrow → wide, from the inside box outwards.'} The bars show the direction only, not exact amounts.</p></div>`;
      root.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { sel = +b.dataset.i; draw(); }));
      root.querySelectorAll('[data-c]').forEach((b) => (b.onclick = () => { ci = +b.dataset.c; sel = 0; draw(); }));
      root.querySelectorAll('[data-d]').forEach((b) => (b.onclick = () => { dir = b.dataset.d; draw(); }));
    };
    draw();
  };

  const NEST = { type: 'lrNest', chains: [
    { name: 'Tree of Porphyry', terms: [
      { t: 'Substance', d: 'Anything that exists on its own.' },
      { t: 'Body', d: 'A substance that is material: it takes up space.' },
      { t: 'Living body', d: 'A body that is alive.' },
      { t: 'Animal', d: 'A living body that can sense and move.' },
      { t: 'Man', d: 'An animal that can reason: the "rational animal".' },
    ] },
    { name: 'Vehicles', terms: [
      { t: 'Vehicle', d: 'Anything that carries people or goods.' },
      { t: 'Motor vehicle', d: 'A vehicle that has an engine.' },
      { t: 'Car', d: 'A motor vehicle with four wheels for a few passengers.' },
      { t: 'Electric car', d: 'A car that runs on a battery.' },
    ] },
    { name: 'Books', terms: [
      { t: 'Book', d: 'A set of printed pages bound together.' },
      { t: 'Reference book', d: 'A book you consult for facts, not read from cover to cover.' },
      { t: 'Dictionary', d: 'A reference book that lists words and their meanings.' },
      { t: 'Hindi dictionary', n: 'Hindi dictionary', d: 'A dictionary of Hindi words.' },
    ] },
  ] };

  const FORMAL = [
    { t: 'If it rains, the road is wet. The road is wet. So it rained.', b: 0, why: 'Affirming the consequent. The form is invalid, whatever the content.' },
    { t: 'If it rains, the road is wet. It did not rain. So the road is not wet.', b: 0, why: 'Denying the antecedent: another invalid form.' },
    { t: 'All cats are mammals. All dogs are mammals. So all dogs are cats.', b: 0, why: 'Undistributed middle: a syllogism with a bad form (AAA-2).' },
    { t: 'Millions of people use this soap, so it must be the best soap.', b: 1, why: 'Appeal to the populace. The error is in the content, not the form. It is NOT a formal fallacy.' },
    { t: 'You call me careless, but you were late yesterday.', b: 1, why: 'Ad hominem (tu quoque): it attacks the person.' },
    { t: 'A bank is by a river. I keep my money in a bank. So I keep my money by a river.', b: 1, why: 'Equivocation: "bank" has two meanings. The error is in the language.' },
  ];

  learnAdd({
    id: 'lr-fallacies', title: "Fallacies, language and terms", minutes: 35, css: true,
    blurb: "Formal and informal fallacies, uses of language, definitions, connotation and denotation.",
    notes: { file: '06-logical-reasoning', sections: ["7. Formal and informal fallacies (High for informal)", "8. Uses of language; definitions; terms; relations (Low)", "9. Connotation and denotation of terms (High)", "Fallacies: the full lists", "Uses of language, terms and definition"] },
    ideas: [
      {
        id: 'what-fallacy', title: 'What a fallacy is', line: 'A fallacy is <em>an error in the reasoning</em>, not just a false premise.',
        say: 'A formal fallacy is an error in the form: you can see it from the form alone. An informal fallacy is an error in the content or the language. Copi sorts the informal fallacies into four groups.',
        preview: { type: 'sort', buckets: ['Formal', 'Informal'], ask: 'Is the error in the form, or in the content and language?', items: FORMAL.slice(0, 4) },
        screens: [
          { kind: 'explore', h: 'Formal or informal?', say: 'Tap a group for each argument. Ask: can I see the error from the bare form (P, Q, S, M)? If yes, it is formal.', w: { type: 'sort', buckets: ['Formal', 'Informal'], ask: 'Is the error in the form, or in the content and language?', items: FORMAL } },
          { kind: 'check', h: 'An argument has a valid form, but one of its premises is false. Which statement is correct?', opts: ['It commits a formal fallacy', 'It commits an informal fallacy', 'It is unsound, but a false premise alone is not a fallacy', 'It commits the fallacy of non sequitur'], ans: 2, trap: 0,
            trapWhy: 'A formal fallacy needs a bad form. Here the form is valid, so there is no formal fallacy.',
            work: [
              { t: 'A fallacy is a defect in an argument other than merely false premises.', ok: true, n: 'Hurley\'s definition.' },
              { t: 'The form is valid, so the argument commits a formal fallacy.', ok: false, n: 'A formal fallacy needs an invalid form.' },
              { t: 'A false premise is an informal fallacy.', ok: false, n: 'A false premise is a fact problem, not an error in reasoning.' },
              { t: 'The conclusion does not follow from the premises (non sequitur).', ok: false, n: 'The form is valid, so the conclusion does follow.' },
              { t: 'A valid argument with a false premise is unsound.', ok: true, n: 'Sound = valid + all premises true.' },
              { t: 'Answer: <b>it is unsound, but a false premise alone is not a fallacy</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Copi\'s four groups of informal fallacies.', say: 'Step through the groups. Memory aid: <b>R-D-P-A</b>, "Rude Dogs Pull Arms": Relevance, Defective induction, Presumption, Ambiguity.', w: { type: 'steps', items: [
            { k: 'R', t: 'R: fallacies of relevance', tag: 'Copi', d: 'The premises are not relevant to the conclusion. Appeal to the populace, appeal to emotion, appeal to pity (ad misericordiam), red herring, straw man, ad hominem (abusive, circumstantial, tu quoque), appeal to force (ad baculum), missing the point (ignoratio elenchi).' },
            { k: 'D', t: 'D: fallacies of defective induction', tag: 'Copi', d: 'The premises are relevant but too weak. Argument from ignorance (ad ignorantiam), appeal to inappropriate authority (ad verecundiam), false cause (incl. post hoc), hasty generalisation (converse accident).' },
            { k: 'P', t: 'P: fallacies of presumption', tag: 'Copi', d: 'A premise takes for granted what is not proved. Accident, complex question, begging the question (petitio principii, circular argument).' },
            { k: 'A', t: 'A: fallacies of ambiguity', tag: 'Copi', d: 'A word or a sentence shifts its meaning. Equivocation, amphiboly, accent, composition, division.' },
            { k: 'Hurley', t: 'Where Hurley differs', tag: 'Trap', tagc: 'warn', d: 'Hurley says "weak induction" for Copi\'s "defective induction". He puts accident under relevance (Copi: presumption). He puts composition and division in their own group, grammatical analogy (Copi: ambiguity).' },
          ] } },
          { kind: 'check', h: 'In Copi\'s scheme, the appeal to the populace (bandwagon) is:', opts: ['A fallacy of relevance', 'A formal fallacy', 'A fallacy of ambiguity', 'A fallacy of presumption'], ans: 0, trap: 1,
            trapWhy: 'It is a common NTA trap to call ad populum a formal fallacy. Its error is in the content: popularity is not evidence.',
            work: [
              { t: 'The appeal to the populace says: many people accept it, so it is true.', n: 'Popularity is not a reason for truth.' },
              { t: 'Its error can be seen from the form alone.', ok: false, n: 'You need the content, so it is informal, not formal.' },
              { t: 'Its error comes from a word with two meanings.', ok: false, n: 'No shift of meaning, so not ambiguity.' },
              { t: 'Its premise already assumes the conclusion, as in begging the question.', ok: false, n: 'Popularity is a different claim from truth, so it is not presumption. The premise is simply not relevant.' },
              { t: 'Its premise (popularity) is not relevant to the truth of the conclusion.', ok: true, n: 'So it is a fallacy of relevance.' },
              { t: 'Answer: <b>a fallacy of relevance</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Fallacy = a defect other than merely false premises. Unsound or uncogent = false premise, fallacy, or both.',
            'Formal: in the form (affirming the consequent, denying the antecedent, syllogism rule breaks). Informal: in content or language.',
            'Copi: Relevance, Defective induction, Presumption, Ambiguity (R-D-P-A). Hurley: weak induction; accident under relevance; composition and division = grammatical analogy.',
            'Non sequitur = "it does not follow".'] },
        ],
      },
      {
        id: 'name-it', title: 'Name the fallacy: relevance and induction', line: 'Ask: what does the arguer <em>use in place of evidence</em>?',
        say: 'A fallacy of relevance puts something else in place of evidence: an attack, a threat, a feeling or a crowd. A fallacy of defective induction has some evidence, but too little or the wrong kind.',
        preview: { type: 'match', lt: 'Fallacy', rt: 'Example', left: ['Ad hominem', 'Straw man', 'Appeal to force', 'Red herring'], right: ['"Ignore her view on taxes. She failed her own business."', '"You want fewer sweets in the canteen? So you want students to starve!"', '"Vote for my bill, or your district gets no funds."', 'Asked about late trains, the minister talks about the new airport.'] },
        screens: [
          { kind: 'explore', h: 'Match each fallacy with an example.', say: 'Tap a fallacy, then its example. Look at what the arguer does: attack, distort, threaten, divert, follow the crowd, or ask for pity.', w: { type: 'match', lt: 'Fallacy', rt: 'Example', left: ['Ad hominem', 'Straw man', 'Appeal to force', 'Red herring', 'Appeal to the populace', 'Appeal to pity'], right: ['"Ignore her view on taxes. She failed her own business."', '"You want fewer sweets in the canteen? So you want students to starve!"', '"Vote for my bill, or your district gets no funds."', 'Asked about late trains, the minister talks about the new airport.', '"Everyone in the hostel uses this app, so it must be the best."', '"Please pass me. My parents will be heartbroken if I fail."'] } },
          { kind: 'check', h: 'A father tells his son that smoking harms health. The son replies: "You smoke every day, so your advice is worthless." Which fallacy is this?', opts: ['Ad hominem', 'Straw man', 'Appeal to pity', 'False cause'], ans: 0, trap: 1,
            trapWhy: 'A straw man distorts the other person\'s view. The son does not change the father\'s claim. He attacks the father himself.',
            work: [
              { t: 'The son does not test the claim "smoking harms health".', n: 'He looks at the father instead.' },
              { t: 'The son distorts the father\'s claim.', ok: false, n: 'He repeats it correctly, so it is not a straw man.' },
              { t: 'The son asks for sympathy.', ok: false, n: 'No pity, so not ad misericordiam.' },
              { t: 'The son says one event caused another.', ok: false, n: 'No cause is claimed, so not false cause.' },
              { t: 'The son says "you do it too", so the advice is worthless.', ok: true, n: 'This is tu quoque, a kind of ad hominem.' },
              { t: 'Answer: <b>ad hominem</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Weak evidence: which kind?', say: 'These four fallacies are Copi\'s defective induction. Each one has some evidence, but the evidence is not good enough.', w: { type: 'sort', buckets: ['Ignorance', 'Authority', 'False cause', 'Hasty'], ask: 'Which fallacy of defective induction is it?', items: [
            { t: 'No one has shown that the old well is not haunted. So it is haunted.', b: 0, why: 'Not disproved, so true: appeal to ignorance (ad ignorantiam).' },
            { t: 'A famous cricketer says this cement is the strongest.', b: 1, why: 'A cricketer is no expert on cement: appeal to inappropriate authority (ad verecundiam).' },
            { t: 'I wore my blue shirt and our team won. The shirt brings luck.', b: 2, why: 'After this, so because of this: post hoc, a kind of false cause.' },
            { t: 'Two shopkeepers in this town cheated me. All shopkeepers here are cheats.', b: 3, why: 'Two cases are too few for a rule: hasty generalisation.' },
            { t: 'Ice-cream sales and drownings both rise in summer. So ice cream causes drowning.', b: 2, why: 'Correlation taken as cause. Hot weather causes both.' },
            { t: 'No one has proved that this medicine works. So it does not work.', b: 0, why: 'Not proved, so false: also an appeal to ignorance.' },
          ] } },
          { kind: 'check', h: 'A shop says: "Nobody has ever proved that our herbal oil fails to stop hair loss. So it stops hair loss." Which fallacy is this?', opts: ['Appeal to ignorance', 'Appeal to inappropriate authority', 'Begging the question', 'Weak analogy'], ans: 0, trap: 2,
            trapWhy: 'The conclusion is not hidden inside the premise. The premise is about missing proof, so it is an appeal to ignorance.',
            work: [
              { t: 'The premise: nobody proved the claim false.', n: 'This is a lack of evidence, not evidence.' },
              { t: 'The shop quotes an expert or a famous person.', ok: false, n: 'No authority is named, so not ad verecundiam.' },
              { t: 'The premise already assumes that the oil works.', ok: false, n: 'It only says nobody disproved it, so it is not circular.' },
              { t: 'The shop compares the oil with something else.', ok: false, n: 'No comparison, so not weak analogy.' },
              { t: '"Not proved false, so it is true" is the appeal to ignorance.', ok: true, n: 'Ad ignorantiam: defective induction.' },
              { t: 'Answer: <b>appeal to ignorance</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Relevance: ad hominem (attack the person; tu quoque = "you too"), straw man (distort), red herring (divert), ad baculum (force), ad misericordiam (pity), ad populum (crowd).',
            'Defective induction: ad ignorantiam (not disproved, so true), ad verecundiam (wrong authority), false cause (post hoc; correlation as cause), hasty generalisation (too few cases).',
            'False cause is NOT a fallacy of relevance. Poisoning the well attacks a speaker before the speaker talks.'] },
        ],
      },
      {
        id: 'presume-ambig', title: 'Presumption and ambiguity', line: 'Check the direction: <em>parts → whole</em> is composition; <em>whole → parts</em> is division.',
        say: 'Fallacies of presumption assume what they should prove. Fallacies of ambiguity let a word or a sentence change its meaning. Composition and division move a property between a whole and its parts.',
        preview: { type: 'sort', buckets: ['Composition', 'Division', 'No fallacy'], ask: 'Which way does the property move?', items: [
          { t: 'Each tile is light, so the whole floor is light.', b: 0, why: 'Parts → whole: composition.' },
          { t: 'The orchestra is loud, so each violinist is loud.', b: 1, why: 'Whole → parts: division.' },
          { t: 'A building has mass, so each brick in it has mass.', b: 2, why: 'Mass is truly shared by every part. No fallacy.' },
        ] },
        screens: [
          { kind: 'explore', h: 'Composition, division, or no fallacy?', say: 'Find the direction. Then ask: does the property really pass between the parts and the whole?', w: { type: 'sort', buckets: ['Composition', 'Division', 'No fallacy'], ask: 'Which way does the property move?', items: [
            { t: 'Each tile is light, so the whole floor is light.', b: 0, why: 'Parts → whole: composition.' },
            { t: 'The orchestra is loud, so each violinist is loud.', b: 1, why: 'Whole → parts: division.' },
            { t: 'A building has mass, so each brick in it has mass.', b: 2, why: 'Mass is truly shared by every part. No fallacy.' },
            { t: 'Each member of the committee is wise, so the committee is wise.', b: 0, why: 'Parts → whole: composition. A group of wise people can still decide badly.' },
            { t: 'The university is old, so every student there is old.', b: 1, why: 'Whole → parts: division.' },
            { t: 'I like rice and I like jam, so I will like rice with jam.', b: 0, why: 'Two good parts → a good whole: composition.' },
          ] } },
          { kind: 'check', h: 'Exercise is good for health. So Ravi, who has a broken leg, should go for a run today. Which fallacy is this?', opts: ['Accident', 'Hasty generalisation', 'Composition', 'Begging the question'], ans: 0, trap: 1,
            trapWhy: 'Hasty generalisation goes the other way: from a few cases up to a rule. Here a rule comes down onto an exception.',
            work: [
              { t: 'The argument starts from a general rule.', n: '"Exercise is good for health."' },
              { t: 'It applies the rule to a special case: a broken leg.', n: 'It ignores what makes the case special.' },
              { t: 'The argument goes from a few cases to a rule.', ok: false, n: 'That is hasty generalisation (converse accident). Here the direction is rule → case.' },
              { t: 'The argument moves a property from parts to a whole.', ok: false, n: 'There are no parts and whole, so not composition.' },
              { t: 'The premise assumes the conclusion.', ok: false, n: 'The rule does not mention Ravi, so not circular.' },
              { t: 'A general rule applied to an exceptional case is the fallacy of accident.', ok: true, n: '' },
              { t: 'Answer: <b>accident</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Presumption and ambiguity cards.', say: 'Say what each fallacy does, then tap the card.', w: { type: 'flip', cards: [
            { f: 'Begging the question', b: 'The premise assumes the conclusion. Also called petitio principii or circular argument. Presumption.' },
            { f: 'Complex question', b: 'A question hides an assumption: "Have you stopped wasting time?" Presumption.' },
            { f: 'False dichotomy', b: 'Only two choices are offered when more exist. Presumption (Hurley).' },
            { f: 'Suppressed evidence', b: 'Key evidence that would change the conclusion is left out. Presumption (Hurley).' },
            { f: 'Equivocation', b: 'One word, two meanings: "The end of a thing is its perfection. Death is the end of life. So death is the perfection of life." ("End" = goal, then = last point.)' },
            { f: 'Amphiboly', b: 'Loose grammar gives two readings: "I saw the man with the telescope." Who has the telescope?' },
            { f: 'Accent', b: 'A shift of stress changes the meaning: "We must not speak ill of our FRIENDS" (so of others we may?).' },
            { f: 'Slippery slope', b: 'One small step must lead to a chain of disasters. Hurley: weak induction. Copi: a kind of false cause.' },
          ] } },
          { kind: 'check', h: '"Our principal is honest because he never tells a lie." Which fallacy is this?', opts: ['Begging the question', 'False cause', 'Amphiboly', 'Appeal to inappropriate authority'], ans: 0, trap: 1,
            trapWhy: 'The word "because" makes it look like a cause. But "never tells a lie" is only "honest" in other words, so the premise repeats the conclusion.',
            work: [
              { t: '"Honest" and "never tells a lie" mean almost the same thing.', n: 'The premise restates the conclusion.' },
              { t: 'The argument takes one event as the cause of a later event.', ok: false, n: 'No cause and effect, so not false cause.' },
              { t: 'The sentence has loose grammar with two readings.', ok: false, n: 'Its grammar is clear, so not amphiboly.' },
              { t: 'The argument rests on the word of an expert.', ok: false, n: 'No authority is quoted.' },
              { t: 'A premise that assumes the conclusion is begging the question.', ok: true, n: 'Petitio principii: a circular argument.' },
              { t: 'Answer: <b>begging the question</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Composition: parts → whole. Division: whole → parts. A property truly shared (mass) is no fallacy.',
            'Accident: rule → exception. Hasty generalisation (converse accident): few cases → rule.',
            'Presumption: begging the question (petitio principii), complex question, accident (Copi); false dichotomy, suppressed evidence (Hurley).',
            'Ambiguity: equivocation (word), amphiboly (grammar), accent (stress), composition, division (Copi).'] },
        ],
      },
      {
        id: 'language', title: 'Uses of language and kinds of definition', line: 'Only <em>informative</em> language is true or false.',
        say: 'Copi names three main uses of language: informative, expressive and directive. Definitions also differ by purpose. A stipulative definition is a proposal, so it is neither true nor false.',
        preview: { type: 'sort', buckets: ['Informative', 'Expressive', 'Directive'], ask: 'What does the sentence mainly do?', items: [
          { t: 'Water boils at 100 °C at sea level.', b: 0, why: 'It gives information. It can be true or false.' },
          { t: 'Alas, we lost the match!', b: 1, why: 'It expresses a feeling. Neither true nor false.' },
          { t: 'Water the plants every evening.', b: 2, why: 'It tries to cause an action. Neither true nor false.' },
        ] },
        screens: [
          { kind: 'explore', h: 'What does each sentence do?', say: 'Informative sentences give or deny information. Expressive sentences show or stir a feeling. Directive sentences try to cause or stop an action.', w: { type: 'sort', buckets: ['Informative', 'Expressive', 'Directive'], ask: 'What does the sentence mainly do?', items: [
            { t: 'Water boils at 100 °C at sea level.', b: 0, why: 'It gives information. It can be true or false.' },
            { t: 'Alas, we lost the match!', b: 1, why: 'It expresses a feeling. Neither true nor false.' },
            { t: 'Water the plants every evening.', b: 2, why: 'It tries to cause an action. Neither true nor false.' },
            { t: 'The Earth is flat.', b: 0, why: 'It is false, but it is still informative. Only informative sentences can be false.' },
            { t: 'What a beautiful sunset!', b: 1, why: 'An exclamation: expressive.' },
            { t: 'Kindly wait in the queue.', b: 2, why: 'A polite request is still directive.' },
          ] } },
          { kind: 'check', h: 'The sentence "The Sun goes round the Earth" serves which function of language?', opts: ['Informative', 'Expressive', 'Directive', 'No function, because the sentence is false'], ans: 0, trap: 3,
            trapWhy: 'A false sentence still tries to give information. Only informative sentences can be true or false, so a false one must be informative.',
            work: [
              { t: 'The sentence states a fact about the world.', n: 'It is a false fact, but it claims to inform.' },
              { t: 'A false sentence has no function.', ok: false, n: 'Being true or false is the mark of informative language.' },
              { t: 'The sentence shows or stirs a feeling.', ok: false, n: 'So it is not expressive.' },
              { t: 'The sentence asks someone to act.', ok: false, n: 'So it is not directive.' },
              { t: 'Answer: <b>informative</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Match each definition with its kind (or technique).', say: 'Ask what the definition is FOR: a new meaning, a report of usage, a sharper line, a theory or a feeling. The last one, a test, is a technique: operational.', w: { type: 'match', lt: 'Kind / technique', rt: 'Example', left: ['Stipulative', 'Lexical', 'Precising', 'Theoretical', 'Persuasive', 'Operational'], right: ['"Let a \'zeta day\' mean a day with no phone use."', 'A dictionary reports how people already use a word.', '"In this scheme, a senior citizen is a person aged 60 or more."', '"Heat is the motion of molecules."', '"Taxation is legal theft."', '"A liquid is an acid if it turns blue litmus red."'] } },
          { kind: 'check', h: 'A speaker says: "A tax is nothing but a fine on hard work." This is which kind of definition?', opts: ['Persuasive', 'Theoretical', 'Lexical', 'Precising'], ans: 0, trap: 1,
            trapWhy: 'A theoretical definition gives a scientific account, like "heat is molecular motion". This one only aims to stir a feeling against taxes.',
            work: [
              { t: '"A fine on hard work" carries a strong negative feeling.', n: 'Its aim is to change attitudes.' },
              { t: 'The definition gives a scientific theory of taxes.', ok: false, n: 'So it is not theoretical.' },
              { t: 'The definition reports the dictionary meaning.', ok: false, n: 'No dictionary defines a tax this way, so it is not lexical.' },
              { t: 'The definition fixes a sharp line for a vague word.', ok: false, n: 'It draws no line, so it is not precising.' },
              { t: 'A definition that influences attitudes or stirs emotion is persuasive.', ok: true, n: '' },
              { t: 'Answer: <b>persuasive</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Informative = true or false. Expressive and directive = neither. Performative: the saying does the act ("I hereby declare…").',
            'Stipulative: new meaning, neither true nor false. Lexical: reports usage, removes ambiguity. Precising: removes vagueness. Theoretical: a theory. Persuasive: stirs feeling.',
            'Extensional (denotative) techniques: examples, ostensive, quasi-ostensive, enumeration, subclass. Intensional: synonymous, operational, genus and difference.',
            'Definiendum = the term defined. Definiens = the words that define it.'] },
        ],
      },
      {
        id: 'terms', title: 'Connotation and denotation', line: 'More qualities, <em>fewer things</em>: the law of inverse variation.',
        say: 'Connotation (intension) is the set of qualities a term implies. Denotation (extension) is the set of things it applies to. In a genus–species chain, as one goes up, the other goes down, though not in exact proportion.',
        preview: NEST,
        screens: [
          { kind: 'explore', h: 'Boxes inside boxes.', say: 'Each box sits inside the wider one: every man is an animal, every animal is a living body. Tap a term. Then switch the direction and read the order.', w: NEST },
          { kind: 'check', h: 'In which list does the extension grow at each step?', opts: ['Orange, citrus fruit, fruit, food', 'Food, fruit, citrus fruit, orange', 'Orange, fruit, citrus fruit, food', 'Citrus fruit, orange, fruit, food'], ans: 0, trap: 1,
            trapWhy: 'This is the exact reverse. Wide → narrow is increasing INTENSION. Increasing extension starts from the narrowest term.',
            work: [
              { t: 'Build the chain wide → narrow: food, fruit, citrus fruit, orange.', n: 'Every orange is a citrus fruit; every citrus fruit is a fruit; every fruit is a food.' },
              { t: 'Extension grows at each step: increasing extension, narrow → wide.', n: 'Start with the term that applies to the fewest things.' },
              { t: 'Food, fruit, citrus fruit, orange is in order of increasing extension.', ok: false, n: 'It runs wide → narrow, so it is increasing intension.' },
              { t: 'Orange, fruit, citrus fruit, food is in order.', ok: false, n: 'Fruit is wider than citrus fruit, so they are swapped.' },
              { t: 'Citrus fruit, orange, fruit, food is in order.', ok: false, n: 'Orange is narrower than citrus fruit, so it must come first.' },
              { t: 'Answer: <b>orange, citrus fruit, fruit, food</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Kinds of terms and relations.', say: 'Say the meaning in your head, then tap the card.', w: { type: 'flip', cards: [
            { f: 'Proper name (Mill)', b: 'Has denotation but NO connotation: "Ganga" names a river but implies no qualities.' },
            { f: 'Collective term', b: 'A group taken as one: "army", "library".' },
            { f: 'Concrete / abstract', b: 'Concrete names a thing ("wise man"). Abstract names a quality ("wisdom").' },
            { f: 'Privative term', b: 'Lacks what it could have: "blind". Negative: "illiterate".' },
            { f: 'Relative term', b: 'Needs a partner to make sense: "father", "teacher". Absolute: "tree".' },
            { f: 'Contradictory / contrary', b: 'Contradictory terms exhaust the field (white / non-white). Contrary terms have a middle (white / black).' },
            { f: 'Symmetrical relation', b: 'aRb → bRa: "is married to".' },
            { f: 'Asymmetrical relation', b: 'aRb → not bRa: "is father of", "is taller than".' },
            { f: 'Irreflexive relation', b: 'Nothing has R to itself: "is larger than".' },
            { f: 'Transitive relation', b: 'aRb and bRc → aRc: "is taller than".' },
          ] } },
          { kind: 'check', h: 'In a genus–species chain, as connotation increases, denotation:', opts: ['Decreases, but not in exact proportion', 'Increases', 'Decreases in exact proportion', 'Stays the same'], ans: 0, trap: 2,
            trapWhy: 'The law of inverse variation gives only the direction. Adding one quality does not cut the number of things by a fixed amount.',
            work: [
              { t: 'More qualities make a term narrower.', n: 'Mammal has more qualities than vertebrate, and fewer members.' },
              { t: 'Denotation increases with connotation.', ok: false, n: 'They move in opposite directions.' },
              { t: 'Denotation stays the same.', ok: false, n: 'A narrower term applies to fewer things.' },
              { t: 'Denotation falls in exact proportion.', ok: false, n: 'The law fixes only the direction, not the rate.' },
              { t: 'Answer: <b>decreases, but not in exact proportion</b>.', n: 'The law of inverse variation.' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Connotation = intension = comprehension = depth. Denotation = extension = breadth (also "area", "limit" in an unofficial 2026 key, not in Copi or Hurley).',
            'Increasing intension = decreasing extension = wide → narrow. Increasing extension = decreasing intension = narrow → wide.',
            'Test each step: "Every X is a Y." The exact reverse is always an option: check the direction last.',
            'Mill: proper names have denotation, no connotation. Port-Royal Logic (1662): comprehension and extension.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'name-fallacy', title: 'Name the fallacy',
        q: '"This university ranks first in the country. So every department of this university must rank first in its own field." Which fallacy is committed?',
        opts: ['Division', 'Composition', 'Accident', 'Begging the question'], ans: 0, trap: 1,
        trapWhy: 'Composition and division are a pair, so they are easy to swap. Composition goes from parts to the whole. This argument goes from the whole to its parts.',
        steps: [
          { h: 'Find what the premise and the conclusion are about', work: [
            { t: 'Premise: the university (a whole) ranks first.', n: '' },
            { t: 'Conclusion: each department (a part) ranks first.', n: 'So the property moves whole → parts.' },
          ] },
          { h: 'Name the direction, and remove the other options', work: [
            { t: 'The argument moves a property from the parts to the whole.', ok: false, n: 'It goes the other way, so it is not composition.' },
            { t: 'The argument applies a general rule to an exceptional case.', ok: false, n: 'There is no rule and no exception, so not accident.' },
            { t: 'The premise assumes the conclusion.', ok: false, n: 'The premise is about the whole only, so not circular.' },
            { t: 'Whole → parts is the fallacy of division.', ok: true, n: 'A top university can have weak departments.' },
            { t: 'Answer: <b>division</b>.', n: '' },
          ] },
        ],
        idea: 'For "name the fallacy", find what the premise is about and what the conclusion is about. The direction often names the fallacy.',
        shortcut: 'Whole → part = division · part → whole = composition · rule → exception = accident · few cases → rule = hasty',
        trapNote: 'NTA puts composition and division side by side. Decide the direction before you look at the options.',
      },
      {
        id: 'match-groups', title: 'Match list: fallacy and Copi\'s group',
        q: lnML('Match List I (fallacy) with List II (Copi\'s group).', ['Complex question', 'Amphiboly', 'Appeal to inappropriate authority', 'Red herring'], ['Relevance', 'Presumption', 'Defective induction', 'Ambiguity'], 'Fallacy', 'Group'),
        opts: ['A-II, B-IV, C-III, D-I', 'A-I, B-IV, C-III, D-II', 'A-II, B-III, C-IV, D-I', 'A-III, B-IV, C-II, D-I'], ans: 0, trap: 1,
        trapWhy: 'This option swaps A and D. A complex question hides an assumption (presumption). A red herring diverts attention (relevance).',
        steps: [
          { h: 'Fix the pair you are surest of', work: [
            { t: 'Amphiboly is a fallacy of ambiguity.', ok: true, n: 'Loose grammar gives two readings. So B-IV.' },
            { t: 'Cross out the option with B-III.', n: 'Three options are left.' },
          ] },
          { h: 'Use one more pair to split the rest', work: [
            { t: 'A red herring diverts attention to another issue.', n: 'Its premise is not relevant: D-I.' },
            { t: 'Cross out the option with D-II.', n: 'This removes the trap.' },
            { t: 'Appeal to inappropriate authority is defective induction.', ok: true, n: 'Weak evidence: C-III. Cross out the option with C-II.' },
          ] },
          { h: 'Confirm the last pair', work: [
            { t: 'A complex question is a fallacy of presumption.', ok: true, n: 'It hides an assumption: A-II.' },
            { t: 'Answer: <b>A-II, B-IV, C-III, D-I</b>.', n: '' },
          ], w: { type: 'match', lt: 'Fallacy', rt: 'Group', left: ['Complex question', 'Amphiboly', 'Appeal to inappropriate authority', 'Red herring'], right: ['Presumption', 'Ambiguity', 'Defective induction', 'Relevance'] } },
        ],
        idea: 'One sure pair removes some options. A second pair usually leaves one option.',
        shortcut: '1 sure pair → cross out → 1 more pair → cross out',
        trapNote: 'If the question says "Copi", use Copi\'s groups. Hurley moves accident to relevance and puts composition and division in grammatical analogy.',
      },
      {
        id: 'assertion', title: 'Assertion and reason',
        q: 'Assertion (A): A stipulative definition is neither true nor false.<br>Reason (R): A stipulative definition gives a new meaning to a symbol; it proposes a use and does not report an existing one.',
        opts: AR, ans: 0, trap: 1,
        trapWhy: 'Here R does explain A. A report of usage can be checked, so it can be true or false. A proposal cannot be checked against usage.',
        steps: [
          { h: 'Test A alone', work: [
            { t: 'A: A stipulative definition is neither true nor false.', ok: true, n: 'This is the standard key.' },
          ] },
          { h: 'Test R alone', work: [
            { t: 'R: A stipulative definition gives a new meaning to a symbol.', ok: true, n: 'It proposes a use; it does not report one.' },
          ] },
          { h: 'Ask: is A true BECAUSE of R?', work: [
            { t: 'A lexical definition reports usage, so you can check it: it is true or false.', n: 'Compare the two kinds.' },
            { t: 'A stipulative definition reports nothing, so nothing can make it true or false.', ok: true, n: 'So R gives the reason for A.' },
            { t: 'Answer: <b>Both A and R are true, and R is the correct explanation of A</b>.', n: '' },
          ] },
        ],
        idea: 'Test A, then R. If both are true, join them with "because" and see if the sentence makes sense.',
        shortcut: 'Is A true? → Is R true? → Does "A because R" make sense?',
        trapNote: 'Do not always pick "R is NOT the explanation". When R gives the mechanism behind A, R explains A.',
      },
      {
        id: 'sequence', title: 'Sequence: order the terms',
        q: lnST('Arrange the terms in order of increasing intension:', ['Fruit tree', 'Living being', 'Mango tree', 'Plant', 'Tree']),
        opts: ['B, D, E, A, C', 'C, A, E, D, B', 'B, D, A, E, C', 'D, B, E, A, C'], ans: 0, trap: 1,
        trapWhy: 'This is the exact reverse: narrow → wide. That order is increasing EXTENSION, not increasing intension.',
        steps: [
          { h: 'Find the widest and the narrowest term', work: [
            { t: 'Widest: living being (B).', n: 'Every other term is a kind of living being.' },
            { t: 'Narrowest: mango tree (C).', n: 'It has the most qualities.' },
            { t: 'Build the chain: living being → plant → tree → fruit tree → mango tree.', n: 'Check: every mango tree is a fruit tree; every fruit tree is a tree; every tree is a plant.' },
          ] },
          { h: 'Read the instruction, then remove options', work: [
            { t: 'Increasing intension = wide → narrow.', n: 'More qualities at each step.' },
            { t: 'So the order is B, D, E, A, C.', ok: true, n: '' },
            { t: 'C, A, E, D, B is increasing intension.', ok: false, n: 'It is narrow → wide: increasing extension.' },
            { t: 'B, D, A, E, C is in order.', ok: false, n: 'It puts fruit tree before tree. Every fruit tree is a tree, so tree is wider.' },
            { t: 'D, B, E, A, C is in order.', ok: false, n: 'It puts plant before living being. Living being is wider.' },
            { t: 'Answer: <b>B, D, E, A, C</b>.', n: '' },
          ], w: { type: 'steps', items: [
            { k: 'Living being', t: 'Living being (B)', d: 'The genus: widest denotation, least connotation.' },
            { k: 'Plant', t: 'Plant (D)', d: 'A living being that makes its own food.' },
            { k: 'Tree', t: 'Tree (E)', d: 'A plant with a woody trunk.' },
            { k: 'Fruit tree', t: 'Fruit tree (A)', d: 'A tree grown for its fruit.' },
            { k: 'Mango tree', t: 'Mango tree (C)', d: 'The narrowest term: most connotation, least denotation.' },
          ] } },
        ],
        idea: 'Build the chain wide → narrow first. Then read the instruction and turn the chain round if you need to.',
        shortcut: 'Increasing intension = decreasing extension = wide → narrow',
        trapNote: 'The exact reverse is always among the options. Decide the direction last and carefully.',
      },
      {
        id: 'statements', title: 'Which statements are correct?',
        q: lnST('Which of the statements are correct?', ['Hasty generalisation draws a general rule from too few or untypical cases.', 'The fallacy of accident applies a general rule to an exceptional case.', 'A straw man replies with insults about the speaker\'s private life.', 'Petitio principii is another name for false cause.', 'A complex question hides an assumption inside a question.']),
        opts: ['A, B and E only', 'A, B, C and E only', 'B, D and E only', 'A and C only'], ans: 0, trap: 1,
        trapWhy: 'C is the trap. Insulting the person is ad hominem. A straw man distorts the opponent\'s view and then attacks that weak version.',
        steps: [
          { h: 'Find the false statements first', work: [
            { t: 'C: A straw man replies with insults about the speaker\'s private life.', ok: false, n: 'Insulting the person is ad hominem. A straw man distorts the view.' },
            { t: 'Cross out every option with C.', n: '"A, B, C and E only" and "A and C only" go.' },
            { t: 'D: Petitio principii is another name for false cause.', ok: false, n: 'Petitio principii = begging the question.' },
            { t: 'Cross out the option with D.', n: '"B, D and E only" goes.' },
          ] },
          { h: 'Confirm what is left', work: [
            { t: 'A: Hasty generalisation draws a rule from too few cases.', ok: true, n: 'It is also called converse accident.' },
            { t: 'B: Accident applies a rule to an exception.', ok: true, n: 'Rule → special case.' },
            { t: 'E: A complex question hides an assumption.', ok: true, n: '"Have you stopped…?" A fallacy of presumption.' },
            { t: 'Answer: <b>A, B and E only</b>.', n: '' },
          ] },
        ],
        idea: 'Find one false statement first. It crosses out every option that contains it.',
        shortcut: '1 false statement → cross out every option that has it',
        trapNote: 'Accident and hasty generalisation are opposites. Ad hominem attacks the person; straw man attacks a distorted view.',
      },
    ],
    practice: [
      { q: '"A feather is light. What is light cannot be dark. So a feather cannot be dark." Which fallacy is committed?', opts: ['Equivocation', 'Amphiboly', 'Division', 'Weak analogy'], ans: 0, trap: 1,
        trapWhy: 'Amphiboly comes from loose grammar in a sentence. Here the grammar is clear; one word, "light", changes its meaning.',
        work: [
          { t: '"Light" in the first premise means "not heavy".', n: '' },
          { t: '"Light" in the second premise means "bright".', n: 'One word, two meanings.' },
          { t: 'The sentences have loose grammar with two readings.', ok: false, n: 'So it is not amphiboly.' },
          { t: 'A property moves from a whole to its parts.', ok: false, n: 'So it is not division.' },
          { t: 'The argument compares two things.', ok: false, n: 'So it is not weak analogy.' },
          { t: 'Answer: <b>equivocation</b>.', n: 'A fallacy of ambiguity.' },
        ] },
      { q: '"Either we ban all phones in college, or every student will fail the exams." Which fallacy is committed?', opts: ['False dichotomy', 'Slippery slope', 'Complex question', 'Appeal to force'], ans: 0, trap: 1,
        trapWhy: 'A slippery slope needs a chain of steps, one leading to the next. Here there is no chain, only two choices.',
        work: [
          { t: 'The arguer offers only two choices: a full ban or mass failure.', n: 'Many other choices exist, such as rules for phone use.' },
          { t: 'The argument shows a chain of steps that ends in disaster.', ok: false, n: 'No chain, so not slippery slope.' },
          { t: 'The argument hides an assumption inside a question.', ok: false, n: 'There is no question, so not complex question.' },
          { t: 'The arguer threatens the listener.', ok: false, n: 'No threat, so not appeal to force.' },
          { t: 'Answer: <b>false dichotomy</b>.', n: 'Hurley puts it under presumption.' },
        ] },
      { q: '"If we let one student submit an assignment late, soon nobody will submit on time. Then the exams will lose all meaning, and our degrees will become worthless." Which fallacy is committed?', opts: ['Slippery slope', 'False dichotomy', 'Weak analogy', 'Accident'], ans: 0, trap: 1,
        trapWhy: 'False dichotomy offers only two choices. This argument instead builds a chain of steps from one small act to disaster.',
        work: [
          { t: 'One small step (one late assignment) leads to a chain of disasters.', n: 'No step in the chain is supported.' },
          { t: 'The argument offers only two choices.', ok: false, n: 'It builds a chain, so not false dichotomy.' },
          { t: 'The argument compares two things.', ok: false, n: 'So it is not weak analogy.' },
          { t: 'The argument applies a rule to an exception.', ok: false, n: 'So it is not accident.' },
          { t: 'Answer: <b>slippery slope</b>.', n: '' },
        ] },
      { q: 'Which sentence can be true or false?', opts: ['Iron expands when it is heated.', 'Shut the gate behind you.', 'How sad that the old banyan tree fell!', 'I promise to return your book on Sunday.'], ans: 0, trap: 3,
        trapWhy: 'The performative sentence looks like a statement. But saying it does the act of promising. It does not report a fact, so it is not true or false.',
        work: [
          { t: 'Only informative sentences are true or false.', n: '' },
          { t: '"Shut the gate behind you" is informative.', ok: false, n: 'It is directive: a command.' },
          { t: '"How sad that the old banyan tree fell!" is informative.', ok: false, n: 'It is mainly expressive: a feeling.' },
          { t: '"I promise to return your book on Sunday" is informative.', ok: false, n: 'It is performative: the words do the act of promising.' },
          { t: '"Iron expands when it is heated" is informative.', ok: true, n: 'It reports a fact.' },
          { t: 'Answer: <b>iron expands when it is heated</b>.', n: '' },
        ] },
      { q: 'A survey report says: "In this study, a large family means a household with six or more members." This is which kind of definition?', opts: ['Precising', 'Stipulative', 'Persuasive', 'Lexical'], ans: 0, trap: 1,
        trapWhy: 'A stipulative definition gives a word a freely chosen new meaning. "Large family" keeps its usual sense here. The report only draws a sharp line for this vague phrase, so it is precising.',
        work: [
          { t: '"Large" is a vague word with borderline cases.', n: 'Is a family of five large?' },
          { t: 'The report draws a sharp line: six or more.', n: 'This reduces vagueness.' },
          { t: 'The report gives the phrase a brand-new meaning.', ok: false, n: 'It keeps the usual sense of "large family" and only fixes the borderline, so not stipulative.' },
          { t: 'The definition stirs a feeling.', ok: false, n: 'It is neutral, so not persuasive.' },
          { t: 'The definition only reports everyday usage.', ok: false, n: 'Everyday usage has no exact line, so not lexical.' },
          { t: 'Answer: <b>precising</b>.', n: 'Like "poor" = an annual income of ₹10,000.' },
        ] },
      { q: 'According to J. S. Mill, a proper name such as "Himalaya" has:', opts: ['Denotation but no connotation', 'Connotation but no denotation', 'Both connotation and denotation', 'Neither connotation nor denotation'], ans: 0, trap: 2,
        trapWhy: 'Common names such as "mountain" have both. Mill held that a proper name only points to its bearer; it implies no qualities.',
        work: [
          { t: '"Himalaya" applies to one range of mountains.', n: 'So it has denotation.' },
          { t: 'The name "Himalaya" implies a set of qualities.', ok: false, n: 'Mill: a proper name is only a label for its bearer.' },
          { t: 'So it has denotation and no connotation.', ok: true, n: '' },
          { t: 'This removes "connotation but no denotation", "both" and "neither".', n: 'Each of them gives the name some connotation or takes away its denotation.' },
          { t: 'Answer: <b>denotation but no connotation</b>.', n: '' },
        ] },
      { q: 'Which pair of words does NOT have the same meaning?', opts: ['Connotation and breadth', 'Connotation and intension', 'Denotation and extension', 'Intension and comprehension'], ans: 0, trap: 3,
        trapWhy: '"Comprehension" is a less common word, so this pair looks wrong. But the Port-Royal Logic used comprehension for intension.',
        work: [
          { t: 'Connotation and intension mean the same.', ok: true, n: 'Both = the qualities a term implies.' },
          { t: 'Denotation and extension mean the same.', ok: true, n: 'Both = the things a term applies to.' },
          { t: 'Intension and comprehension mean the same.', ok: true, n: 'Comprehension = intension = depth.' },
          { t: 'Connotation and breadth mean the same.', ok: false, n: 'Breadth = extension = denotation. Connotation = depth.' },
          { t: 'Answer: <b>connotation and breadth</b>.', n: '' },
        ] },
      { q: 'A roulette wheel shows red six times in a row. A player says: "Black is now due, so I will bet on black." In Hurley\'s scheme, this gambler\'s fallacy is a kind of:', opts: ['False cause', 'Hasty generalisation', 'Begging the question', 'Equivocation'], ans: 0, trap: 1,
        trapWhy: 'Six results look like a small sample, so hasty generalisation is tempting. But the player assumes past spins CAUSE the next result. Hurley lists the gambler\'s fallacy under false cause.',
        work: [
          { t: 'Each spin is independent of the spins before it.', n: 'Past results do not change the next one.' },
          { t: 'The player treats past results as a cause of the next result.', n: 'That is a false link of cause.' },
          { t: 'The player draws a general rule from a few cases.', ok: false, n: 'He predicts one spin, not a rule, so not hasty generalisation.' },
          { t: 'The premise assumes the conclusion.', ok: false, n: 'So it is not begging the question.' },
          { t: 'A word shifts its meaning.', ok: false, n: 'So it is not equivocation.' },
          { t: 'Answer: <b>false cause</b>.', n: 'Hurley\'s types: post hoc, non causa pro causa, oversimplified cause, gambler\'s fallacy.' },
        ] },
      { q: 'In Hurley\'s classification, the fallacy of accident is a fallacy of:', opts: ['Relevance', 'Presumption', 'Ambiguity', 'Weak induction'], ans: 0, trap: 1,
        trapWhy: 'Presumption is where COPI puts accident. The question asks about Hurley.',
        work: [
          { t: 'Hurley puts accident under presumption.', ok: false, n: 'Copi does; that is the trap. Hurley\'s presumption group: begging the question, complex question, false dichotomy, suppressed evidence.' },
          { t: 'Hurley puts accident under relevance.', ok: true, n: 'With force, pity, the people, against the person, straw man, missing the point and red herring.' },
          { t: 'Hurley puts accident under ambiguity.', ok: false, n: 'His ambiguity group has only equivocation and amphiboly.' },
          { t: 'Hurley puts accident under weak induction.', ok: false, n: 'That group has authority, ignorance, hasty generalisation, false cause, slippery slope, weak analogy.' },
          { t: 'Answer: <b>relevance</b>.', n: '' },
        ] },
      { ref: 'p1-2015-12-I-q035', trap: 1,
        trapWhy: 'A precising definition also chooses a meaning, but for an existing vague word. "Deliberately assigned to some symbol" is the mark of a stipulative definition.',
        work: [
          { t: 'A lexical definition reports a meaning already in use.', ok: true, n: 'It is not deliberately assigned, so lexical goes.' },
          { t: 'A precising definition works on an existing, vague word.', ok: true, n: 'It sharpens a meaning; it does not create one.' },
          { t: 'A persuasive definition aims to stir a feeling.', ok: true, n: 'The question mentions no feeling.' },
          { t: 'A stipulative definition deliberately gives a meaning to a symbol.', ok: true, n: 'Usually a new symbol, or a new meaning for an old one.' },
          { t: 'Answer: <b>stipulative</b>.', n: 'It is neither true nor false.' },
        ] },
      { ref: 'p1-2013-09-I-q018', trap: 1,
        trapWhy: 'This option lists cloth first: it runs from wider to narrower. "In order of wider scope" means each next item is wider.',
        work: [
          { t: 'Build the chain: every shirt is a garment; every garment is made of cloth.', n: 'Cloth has the widest scope; shirts the narrowest.' },
          { t: '"In order of wider scope" means the scope grows at each step.', n: 'So start with the narrowest: narrow → wide.' },
          { t: 'Cloth, garments and shirts is in order of wider scope.', ok: false, n: 'It runs wide → narrow: the exact reverse.' },
          { t: 'Garments, cloth and shirts is in order of wider scope.', ok: false, n: 'It ends with shirts, the narrowest term, so the scope shrinks at the last step.' },
          { t: 'Garments, shirts and cloth is in order of wider scope.', ok: false, n: 'Shirts are narrower than garments, so they cannot follow them.' },
          { t: 'Answer: <b>shirts, garments and cloth</b>.', n: 'Increasing extension, decreasing intension.' },
        ] },
      { ref: 'p1-2012-06-I-q011', trap: 1,
        trapWhy: '"Is larger than" is asymmetrical too. But the sentence "Nothing is larger than itself" talks about a thing and itself, so it shows the relation is irreflexive.',
        work: [
          { t: 'The sentence says: no a is larger than a.', n: 'It is about a thing and ITSELF.' },
          { t: 'A relation that nothing has to itself is irreflexive.', ok: true, n: '' },
          { t: 'Asymmetrical is about two things: if a > b, then not b > a.', n: 'True of "larger than", but the sentence does not state it.' },
          { t: '"Is larger than" is intransitive.', ok: false, n: 'If a > b and b > c, then a > c: it is transitive.' },
          { t: 'Antisymmetric is about two things a and b, and says they are equal if both aRb and bRa.', n: 'The sentence does not talk about two things.' },
          { t: 'Answer: <b>irreflexive</b>.', n: '' },
        ] },
    ],
    sheet: [
      ['Fallacy', 'A defect other than merely false premises. Formal = in the form (affirming the consequent, denying the antecedent, syllogism rules). Informal = content or language. Non sequitur = "it does not follow".'],
      ['Copi', 'Relevance; Defective induction (ignorance, authority, false cause, hasty); Presumption (accident, complex question, begging); Ambiguity (equivocation, amphiboly, accent, composition, division). Ad populum is NOT formal.'],
      ['Hurley', 'Weak induction adds slippery slope, weak analogy. Accident → relevance. Presumption adds false dichotomy, suppressed evidence. Composition and division = grammatical analogy.'],
      ['Relevance', 'Ad hominem (abusive, circumstantial, tu quoque) attacks the person; straw man distorts; red herring diverts; ad baculum threatens; ad misericordiam pities; ad populum follows the crowd. False cause is NOT relevance.'],
      ['Direction', 'Composition: parts → whole. Division: whole → parts. Ship has mass → parts have mass: no fallacy. Accident: rule → exception. Hasty (converse accident): few cases → rule.'],
      ['Other names', 'Begging the question = petitio principii = circular. False cause: post hoc, non causa pro causa, oversimplified cause, gambler\'s fallacy. Ad verecundiam = authority; ad ignorantiam = ignorance; ignoratio elenchi = missing the point.'],
      ['Language', 'Informative = true or false. Expressive, directive = neither. Performative: saying does the act. Ambiguity = two meanings; vagueness = borderline cases.'],
      ['Definitions', 'Stipulative: new meaning, neither true nor false. Lexical: usage, removes ambiguity. Precising: removes vagueness ("poor" = ₹10,000). Persuasive: stirs feeling. Theoretical: a theory. Operational (a technique, not a kind): a test (litmus).'],
      ['Terms', 'Mill: proper names have denotation, no connotation. Collective: army. Privative: blind. Relative: father. Relations: married to = symmetrical; father of = asymmetrical; larger than = irreflexive, transitive.'],
      ['Connotation', 'Connotation = intension = depth. Denotation = extension = breadth (also "area", "limit" in an unofficial 2026 key, not in Copi or Hurley). Increasing intension = decreasing extension = wide → narrow. Inverse variation, not exact proportion.'],
    ],
  });
})();
