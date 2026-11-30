/* Learn chapter: Teaching support and evaluation (Unit 1) (widgets tseCone, tseGpa) */
(() => {
  const AR = [
    'Both A and R are true, and R is the correct explanation of A',
    'Both A and R are true, but R is NOT the correct explanation of A',
    'A is true, but R is false',
    'A is false, but R is true',
  ];
  const rd = (x) => Math.round(x * 100) / 100;

  // Dale's Cone of Experience: tap a band. o = { levels: [{ t, d }] from the base (concrete) to the top (abstract) }
  LW.tseCone = function (root, o) {
    const L = o.levels, n = L.length;
    let cur = o.start ?? 0;
    const draw = () => {
      const c = L[cur];
      root.innerHTML = `<div class="tse-cone-wrap"><div class="tse-cone">
          <div class="axis"><span>Abstract</span><i></i><span>Concrete</span></div>
          <div class="bands">${L.map((x, i) => i).reverse().map((i) => `<button type="button" data-i="${i}" class="${i === cur ? 'on' : ''} ${i < 3 ? 'c' : i >= n - 2 ? 'a' : ''}" style="width:${rd(100 - (62 * i) / (n - 1))}%">${L[i].t}</button>`).join('')}</div></div>
        <div class="ln-formula"><b>Level ${cur + 1} of ${n} from the base · ${c.t}</b><br>${c.d}</div>
        <p class="ln-res">${o.say || 'The base is the most concrete experience. The top is the most abstract one.'}</p></div>`;
      root.querySelectorAll('[data-i]').forEach((b) => (b.onclick = () => { cur = +b.dataset.i; draw(); }));
    };
    draw();
  };

  // SGPA and CGPA: change credits and grades. o = { mode: 'sgpa' | 'cgpa', only, courses: [{ n, c, g }], sems: [{ n, c, s }] }
  const GR = [['O', 10], ['A+', 9], ['A', 8], ['B+', 7], ['B', 6], ['C', 5], ['P', 4], ['F', 0]];
  LW.tseGpa = function (root, o) {
    let mode = o.mode || 'sgpa';
    const cs = (o.courses || []).map((x) => ({ ...x })), ss = (o.sems || []).map((x) => ({ ...x }));
    const draw = () => {
      const S = mode === 'sgpa', list = S ? cs : ss;
      const val = (x) => (S ? x.g : x.s), sumC = list.reduce((m, x) => m + x.c, 0), sumP = list.reduce((m, x) => m + x.c * val(x), 0);
      const w = sumC ? sumP / sumC : 0, simple = list.reduce((m, x) => m + val(x), 0) / (list.length || 1);
      const same = list.every((x) => x.c === list[0].c);
      const row = (x, i) => `<span class="nm">${x.n}</span>
        <span class="stp"><button type="button" data-k="c" data-i="${i}" data-d="-1" aria-label="Fewer credits">−</button><b>${x.c}</b><button type="button" data-k="c" data-i="${i}" data-d="1" aria-label="More credits">+</button></span>
        ${S ? `<select data-i="${i}" aria-label="Grade">${GR.map(([l, p]) => `<option value="${p}"${p === x.g ? ' selected' : ''}>${l} (${p})</option>`).join('')}</select>`
          : `<span class="stp"><button type="button" data-k="s" data-i="${i}" data-d="-0.5" aria-label="Lower SGPA">−</button><b>${x.s.toFixed(1)}</b><button type="button" data-k="s" data-i="${i}" data-d="0.5" aria-label="Higher SGPA">+</button></span>`}
        <span class="pr"><small>${x.c} × ${S ? x.g : x.s}</small>${rd(x.c * val(x))}</span>`;
      root.innerHTML = `<div class="tse-gpa">
        ${o.only ? '' : `<div class="ln-seg"><button type="button" data-m="sgpa" class="${S ? 'on' : ''}">SGPA</button><button type="button" data-m="cgpa" class="${S ? '' : 'on'}">CGPA</button></div>`}
        <div class="rows"><span class="hd">${S ? 'Course' : 'Sem'}</span><span class="hd">Credits</span><span class="hd">${S ? 'Grade' : 'SGPA'}</span><span class="hd" style="text-align:right">${S ? 'C × G' : 'C × S'}</span>
          ${list.map(row).join('')}</div>
        <div class="ln-formula">${S ? 'SGPA' : 'CGPA'} = Σ(C × ${S ? 'G' : 'S'}) ÷ ΣC = ${rd(sumP)} ÷ ${sumC} = <b>${rd(w)}</b>${S ? '' : `<br>Percentage (factor 10) = ${rd(w)} × 10 = <b>${rd(rd(w) * 10)}%</b>`}</div>
        <p class="ln-res">Simple average of the ${S ? 'grade points' : 'SGPAs'} = ${rd(simple)}. ${same ? 'Here every credit count is the same, so both averages agree. Change one credit count and watch them split.' : `It ignores credits, so it is <b>wrong</b>. The ${S ? 'course' : 'semester'} with more credits pulls the true value towards its own ${S ? 'grade' : 'SGPA'}.`}</p></div>`;
      root.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { mode = b.dataset.m; draw(); }));
      root.querySelectorAll('[data-k]').forEach((b) => (b.onclick = () => {
        const x = list[+b.dataset.i], d = +b.dataset.d;
        if (b.dataset.k === 'c') x.c = Math.max(1, Math.min(S ? 6 : 30, x.c + (S ? d : 2 * d)));
        else x.s = Math.max(0, Math.min(10, x.s + d));
        draw();
      }));
      root.querySelectorAll('select').forEach((s) => (s.onchange = () => { cs[+s.dataset.i].g = +s.value; draw(); }));
    };
    draw();
  };

  const CONE = [
    { t: 'Direct purposeful experiences', d: 'Learning by doing the real thing: growing a plant, using a real tool. The base: the most concrete.' },
    { t: 'Contrived experiences', d: 'Models and mock-ups that stand for the real thing, for example a working model of a heart.' },
    { t: 'Dramatised experiences', d: 'Taking part in a play or a role-play.' },
    { t: 'Demonstrations', d: 'Watching someone show how a thing is done.' },
    { t: 'Field trips', d: 'A planned, structured visit outside the classroom.' },
    { t: 'Exhibits', d: 'Displays and exhibitions that learners look at.' },
    { t: 'TV and motion pictures', d: 'Moving pictures with sound. (TV was added in the 1954 edition.)' },
    { t: 'Recordings, radio, still pictures', d: 'Only sound, or only a still picture.' },
    { t: 'Visual symbols', d: 'Charts, maps, diagrams, signs.' },
    { t: 'Verbal symbols', d: 'Words alone, spoken or written. The top: the most abstract.' },
  ];
  const PROJ = [
    { t: 'Overhead projector (OHP)', b: 0, why: 'It throws the image of a transparency onto a screen.' },
    { t: 'Blackboard', b: 1, why: 'Nothing is projected. The teacher writes on it directly.' },
    { t: 'Epidiascope', b: 0, why: 'It projects both opaque material (a book page) and transparent material.' },
    { t: 'Diorama', b: 1, why: 'A 3D scene in a box. You look at it directly.' },
    { t: 'Globe', b: 1, why: 'A 3D model of the earth. Not projected.' },
    { t: 'Film-strip projector', b: 0, why: 'It projects a strip of still pictures.' },
    { t: 'Flannel board', b: 1, why: 'A display board. Not projected.' },
    { t: 'LCD projector', b: 0, why: 'It projects the screen of a computer.' },
  ];
  const TOOLS = { lt: 'Tool', rt: 'Main use', left: ['Padlet', 'Edpuzzle', 'MindMeister', 'Mentimeter', 'PhET', 'Audacity'], right: ['Digital bulletin board (group wall)', 'Questions added inside a video', 'Mind maps', 'Live polling and feedback', 'Virtual labs and simulations', 'Recording audio, podcasts'] };
  const EVT = [
    { k: 'Placement', t: 'Placement evaluation', tag: 'Before teaching', d: 'The first stage. It finds the entry behaviour: what the learners already know.' },
    { k: 'Formative', t: 'Formative evaluation', tag: 'During teaching', d: 'Continuous feedback: quizzes, discussion, clearing doubts in class, question–answer sessions. It monitors and motivates. It can be informal.' },
    { k: 'Diagnostic', t: 'Diagnostic evaluation', tag: 'During teaching', tagc: 'warn', d: 'It finds the causes of persistent learning difficulties and plans remedies.' },
    { k: 'Summative', t: 'Summative evaluation', tag: 'End of the course', tagc: 'green', d: 'It grades the final outcomes: unit and final tests, certificates, reports to parents.' },
  ];
  const QUAL = [
    { t: 'A student takes the same test twice in one week and scores 72, then 41', b: 0, why: 'The scores are not consistent. That is a reliability problem (variable error).' },
    { t: 'A maths test uses long English passages, so it measures reading more than maths', b: 1, why: 'The test does not measure what it should. That is a validity problem.' },
    { t: 'A short-answer test has no answer key, so each examiner decides what counts as right', b: 2, why: 'The score depends on the scorer\'s judgement: personal error. That is an objectivity problem. An answer key fixes it.' },
    { t: 'A bathroom scale shows a different weight each time you step on it', b: 0, why: 'Inconsistent readings: a reliability problem.' },
    { t: 'The aim is to test why events happened, but every question asks only for a date', b: 1, why: 'It measures recall of dates, not the aim. That is a validity problem.' },
    { t: 'Examiners mark essays by "overall impression", with no criteria', b: 2, why: 'The mark depends on the scorer\'s opinion: an objectivity problem. A rubric helps here.' },
  ];

  learnAdd({
    id: 'teach-support-eval', title: 'Teaching support and evaluation', minutes: 35, css: true,
    blurb: 'Traditional, modern and ICT-based support; types of evaluation, CBCS, computer-based testing.',
    notes: { file: '07-teaching-aptitude', sections: ['5. Teaching support system', '6. Evaluation systems', 'D. Teaching support system', 'E. Evaluation systems'] },
    ideas: [
      {
        id: 'aids', title: 'Traditional and modern aids', line: 'Aids make ideas <em>concrete</em>. Some need a projector; some do not.',
        say: 'Traditional support is teacher-centred: the blackboard, charts, maps and textbooks. Modern support adds projected aids. Edgar Dale\'s Cone of Experience (1946; TV added 1954) puts all experiences in order, from concrete to abstract.',
        preview: { type: 'sort', buckets: ['Projected', 'Not projected'], ask: 'Does the aid project an image?', items: PROJ.slice(0, 4) },
        screens: [
          { kind: 'explore', h: 'Projected or not projected?', say: 'A projected aid throws an image onto a screen. A non-projected aid is seen directly. Tap a group for each aid.', w: { type: 'sort', buckets: ['Projected', 'Not projected'], ask: 'Does the aid project an image?', items: PROJ } },
          { kind: 'check', h: 'A teacher pins notices and pictures on a cork board with drawing pins. This board is a:', opts: ['Bulletin board', 'Magnetic board', 'Diorama', 'Blackboard'], ans: 0, trap: 1,
            trapWhy: 'A magnetic board is also a display board. But it is a tin or iron sheet, and things stay on it with magnets, not pins.',
            work: [
              { t: 'The clues: a soft cork board, and drawing pins.', n: 'These two clues decide the answer.' },
              { t: 'It is a magnetic board.', ok: false, n: 'A magnetic board is a tin or iron sheet. It holds things with magnets.' },
              { t: 'It is a diorama.', ok: false, n: 'A diorama is a 3D scene, a model. It is not a board for notices.' },
              { t: 'It is a blackboard.', ok: false, n: 'A blackboard is for writing with chalk. Nothing is pinned on it.' },
              { t: 'It is a bulletin board.', ok: true, n: 'A soft board (cork or felt) that holds papers with pins.' },
              { t: 'Answer: <b>bulletin board</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Climb Dale\'s Cone of Experience.', say: 'Tap each band. The base is doing the real thing. The top is words alone. Memory aid: <b>DO → WATCH → SYMBOLS</b>. You first do, then you watch, then you read symbols.', w: { type: 'tseCone', levels: CONE } },
          { kind: 'check', h: 'As you move UP Dale\'s Cone of Experience, the experiences become:', opts: ['More abstract', 'More concrete', 'More direct', 'More purposeful'], ans: 0, trap: 1,
            trapWhy: 'Concrete experiences are at the base, not at the top. Going up, you move away from the real thing towards symbols.',
            work: [
              { t: 'The base of the cone is direct purposeful experience.', ok: true, n: 'This is the most concrete level.' },
              { t: 'The top of the cone is verbal symbols.', ok: true, n: 'Words alone: the most abstract level.' },
              { t: 'Moving up makes experiences more concrete.', ok: false, n: 'It is the opposite: you leave the real thing behind.' },
              { t: 'Moving up makes experiences more direct or more purposeful.', ok: false, n: 'Direct, purposeful experience is the base. Going up makes them less direct.' },
              { t: 'Answer: <b>more abstract</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Traditional ("Back to Basics"): teacher-centred; blackboard (clear, step by step); charts, maps, textbooks, handouts. Maps are 2D; the globe is 3D.',
            'Projected: OHP, slide, film-strip, LCD projector, epidiascope. Not projected: blackboard, charts, models, globe, diorama, flannel and bulletin boards.',
            'Dale (1946; TV added 1954): direct purposeful experience at the base → verbal symbols at the top.',
            'Aids clarify concepts and optimise learning outcomes. They do not enhance rote learning.',
            'Educational technology: hardware (machines), software (programmed learning, models), systems (input → process → output, with feedback).'] },
        ],
      },
      {
        id: 'ict', title: 'ICT-based support', line: 'Pick an ICT tool by its <em>purpose</em>.',
        say: 'A smart classroom is an ICT-supported classroom. A Learning Management System (LMS) keeps readings, quizzes, forums and grades in one place. NTA names a purpose and asks for the tool, so learn the tools in purpose groups.',
        preview: { type: 'match', lt: 'Tool', rt: 'Main use', left: TOOLS.left.slice(0, 4), right: TOOLS.right.slice(0, 4) },
        screens: [
          { kind: 'explore', h: 'Match each tool with its main use.', say: 'Tap a tool, then its use. NTA often swaps Edpuzzle (video) and MindMeister (mind maps) in statements.', w: { type: 'match', ...TOOLS } },
          { kind: 'check', h: 'Students must record short video replies to a teacher\'s question and watch each other\'s replies. The best tool is:', opts: ['Flip (Flipgrid)', 'Edpuzzle', 'Coggle', 'Kahoot'], ans: 0, trap: 1,
            trapWhy: 'Edpuzzle also works with video. But in Edpuzzle the teacher adds questions to a video. Students answer; they do not record replies.',
            work: [
              { t: 'The need: students record short videos and share them.', n: 'This is video discussion.' },
              { t: 'Edpuzzle meets this need.', ok: false, n: 'Edpuzzle adds questions inside a video that the teacher picks.' },
              { t: 'Coggle meets this need.', ok: false, n: 'Coggle makes mind maps.' },
              { t: 'Kahoot meets this need.', ok: false, n: 'Kahoot runs quizzes.' },
              { t: 'Flip (Flipgrid) meets this need.', ok: true, n: 'Its purpose is to record and share short video responses.' },
              { t: 'Answer: <b>Flip (Flipgrid)</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'LMS or not?', say: 'An LMS is one home for a whole course. A video call or a whiteboard app is only one part of a course.', w: { type: 'sort', buckets: ['LMS', 'Not an LMS'], ask: 'Is it a Learning Management System?', items: [
            { t: 'Moodle', b: 0, why: 'A classic open-source LMS.' },
            { t: 'Zoom', b: 1, why: 'Video conferencing only.' },
            { t: 'Google Classroom', b: 0, why: 'It holds materials, assignments and grades: an LMS.' },
            { t: 'Jamboard', b: 1, why: 'An interactive whiteboard, not an LMS.' },
            { t: 'Canvas', b: 0, why: 'An LMS.' },
            { t: 'Google Meet', b: 1, why: 'Video conferencing only.' },
            { t: 'Schoology', b: 0, why: 'An LMS.' },
            { t: 'Turnitin', b: 1, why: 'A plagiarism checker.' },
          ] } },
          { kind: 'check', h: 'How many kinds of teacher knowledge does the TPACK model name in all?', opts: ['Seven', 'Six', 'Three', 'Four'], ans: 0, trap: 1,
            trapWhy: 'Six is the classic trap. People count the three base kinds and the three pairs, and forget the centre, TPACK itself.',
            work: [
              { t: 'Three base kinds: TK, PK, CK.', n: 'Technology, Pedagogy and Content Knowledge. So "three" counts only these.' },
              { t: 'Three pairs: PCK, TCK, TPK.', n: 'Now there are six. So "four" fits no step.' },
              { t: 'The centre, where all three meet: TPACK.', n: 'This is the seventh.' },
              { t: 'TPACK has six components.', ok: false, n: 'It has seven (Mishra and Koehler, 2006).' },
              { t: 'Answer: <b>seven</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Smart classroom = ICT-supported: touch-panel control, PC or laptop link, document camera, projector and screen.',
            'LMS: Moodle, Google Classroom, Canvas, Schoology, Blackboard Learn. Not LMS: Zoom, Google Meet, Jamboard.',
            'TPACK (Mishra and Koehler, 2006): seven parts. SAMR (Puentedura): Substitution, Augmentation, Modification, Redefinition.',
            'Padlet = group wall · Edpuzzle = video questions · Mentimeter, Poll Everywhere = polling · Kahoot, Socrative = quizzes · PhET, Labster = labs · Virbela, Second Life = virtual worlds.'] },
        ],
      },
      {
        id: 'eval-types', title: 'Types of evaluation', line: 'Ask two questions: <em>when</em> is it done, and <em>compared with what</em>?',
        say: 'Placement comes before teaching. Formative and diagnostic come during it. Summative comes at the end. Then the reference point: other learners (norm), a fixed standard (criterion), or the learner\'s own earlier work (ipsative).',
        preview: { type: 'steps', items: EVT },
        screens: [
          { kind: 'explore', h: 'Four types, in the order of teaching.', say: 'Move the slider. Michael Scriven (1967) named formative and summative evaluation.', w: { type: 'steps', items: EVT } },
          { kind: 'check', h: 'In the middle of a unit, a teacher gives a 5-minute quiz. Most students miss one idea, so she explains it again the same day. This is:', opts: ['Formative evaluation', 'Diagnostic evaluation', 'Summative evaluation', 'Placement evaluation'], ans: 0, trap: 1,
            trapWhy: 'Diagnostic evaluation is for persistent difficulties that stay after normal teaching. A quick quiz with same-day re-teaching is ongoing feedback.',
            work: [
              { t: 'When? In the middle of the unit, so during teaching.', n: 'Placement (before) and summative (end) go out.' },
              { t: 'The quiz looks for the deep causes of a persistent difficulty.', ok: false, n: 'It is a quick check. That rules out diagnostic.' },
              { t: 'The quiz gives feedback, and the teacher corrects at once.', ok: true, n: 'Continuous, corrective feedback is formative.' },
              { t: 'Answer: <b>formative evaluation</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Compared with what?', say: 'Norm: other learners. Criterion: a fixed standard. Ipsative: your own earlier work.', w: { type: 'sort', buckets: ['Norm', 'Criterion', 'Ipsative'], ask: 'What is the score compared with?', items: [
            { t: 'You pass if you score 40 or more, whatever others score', b: 1, why: 'A fixed cut-off mark: criterion-referenced.' },
            { t: 'Your rank is the 85th percentile', b: 0, why: 'A percentile shows your position in the group: norm-referenced.' },
            { t: 'You typed 35 words a minute; last month you typed 25', b: 2, why: 'You are compared with your own past: ipsative.' },
            { t: 'Driving test: park the car inside the lines', b: 1, why: 'A fixed task standard: criterion-referenced.' },
            { t: 'The top 50 scorers get the scholarship', b: 0, why: 'Only the position in the group counts: norm-referenced.' },
            { t: 'Compare this essay with your own first draft', b: 2, why: 'Self-referenced: ipsative.' },
          ] } },
          { kind: 'check', h: 'A music school gives a certificate to every learner who plays a set piece without error. Two learners may pass, or all twenty. This is:', opts: ['Criterion-referenced', 'Norm-referenced', 'Ipsative', 'Placement'], ans: 0, trap: 1,
            trapWhy: 'Norm-referenced testing ranks learners against each other, so only some can be on top. Here every learner can reach the standard.',
            work: [
              { t: 'The yardstick is a fixed standard: the piece without error.', n: 'Not other learners, not the learner\'s past.' },
              { t: 'Here, the result depends on the other learners (norm-referenced).', ok: false, n: 'Others do not change your result. So it is not norm-referenced.' },
              { t: 'Here, the school compares the learner with her own past (ipsative).', ok: false, n: 'No earlier score is used. So it is not ipsative.' },
              { t: 'Here, the test comes before teaching, to find entry behaviour (placement).', ok: false, n: 'This is a certificate at the end. So it is not placement.' },
              { t: 'Every learner can reach mastery in a criterion-referenced test.', ok: true, n: 'This is how mastery tests work.' },
              { t: 'Answer: <b>criterion-referenced</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Placement (before) → formative (during; feedback) and diagnostic (during; persistent difficulties) → summative (end; grades).',
            'NRT = position in the group (percentiles). CRT = fixed standard, cut-off, mastery; also domain- or objective-referenced (Glaser, 1963). Ipsative = own earlier work.',
            'Lorna Earl (2003): assessment OF learning = summative; FOR learning = the teacher adjusts; AS learning = the student adjusts.',
            'CCE: continuous and comprehensive; grades replace marks; less exam phobia; not more workload.'] },
        ],
      },
      {
        id: 'test-quality', title: 'A good test and new ways to assess', line: 'A good test is <em>consistent</em>, measures the <em>right thing</em> and does not depend on the scorer.',
        say: 'Reliability is consistency. Validity means the test measures what it should. Objectivity means the score is free of the scorer\'s opinion. Norms are the reference scores of a group. Reliability is necessary but not sufficient for validity.',
        preview: { type: 'match', lt: 'Quality', rt: 'Meaning', left: ['Reliability', 'Validity', 'Objectivity', 'Norms'], right: ['Consistent scores', 'Measures what it should', 'Free of the scorer\'s opinion', 'Reference scores of a group'] },
        screens: [
          { kind: 'explore', h: 'Which quality is missing?', say: 'Each row describes a weak test. Tap the quality it lacks.', w: { type: 'sort', buckets: ['Reliability', 'Validity', 'Objectivity'], ask: 'Which quality is missing?', items: QUAL } },
          { kind: 'check', h: 'A wall clock is always exactly 10 minutes fast. As a measuring tool, it is:', opts: ['Reliable but not valid', 'Valid but not reliable', 'Both reliable and valid', 'Neither reliable nor valid'], ans: 0, trap: 3,
            trapWhy: 'A wrong clock feels "bad" in every way. But it is wrong by the same amount every time, so it is consistent, and that is reliability.',
            work: [
              { t: 'Reliable means consistent.', n: 'The same error every time is still consistent.' },
              { t: 'The clock is reliable.', ok: true, n: 'It is 10 minutes fast every hour, every day. This rules out "neither" and "valid but not reliable".' },
              { t: 'The clock is valid.', ok: false, n: 'It does not show the true time: a constant (systematic) error. This rules out "both".' },
              'Lesson: reliability is necessary for validity, but it is not enough.',
              { t: 'Answer: <b>reliable but not valid</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'New ways to assess, and two evaluation models.', say: 'Say the meaning in your head, then tap the card.', w: { type: 'flip', cards: [
            { f: 'Assessment rubric', b: 'A grid of criteria and levels. It makes marking transparent and fair, and reduces subjectivity.' },
            { f: 'Analytic vs holistic rubric', b: 'Analytic: each criterion scored apart, detailed feedback, suits formative use. Holistic: one overall score, suits summative use.' },
            { f: 'Portfolio', b: 'A collection of a student\'s work that shows growth, self-reflection and achievement.' },
            { f: 'e-Portfolio', b: 'An online space where students store and organise their assignments.' },
            { f: 'Concept map', b: 'A visual picture of the links between ideas, with directional links.' },
            { f: 'Authentic assessment', b: 'Real-world tasks and contexts: projects, exhibitions, portfolios, self-assessment.' },
            { f: 'Anecdotal record', b: 'A teacher\'s short note on one event. Not a collection of work.' },
            { f: 'CIPP (Stufflebeam)', b: 'Context → Input → Process → Product.' },
            { f: 'Kirkpatrick (1959)', b: 'Reaction → Learning → Behaviour → Results.' },
          ] } },
          { kind: 'check', h: 'During a group task, a shy student leads the group for the first time. The teacher writes a short note about this one event. The note is:', opts: ['An anecdotal record', 'A portfolio', 'An assessment rubric', 'A concept map'], ans: 0, trap: 1,
            trapWhy: 'A portfolio also records a student\'s growth. But it is a collection of many pieces of work over time, not a note on one event.',
            work: [
              { t: 'The clues: a short note, written by the teacher, about one event.', n: '' },
              { t: 'It is a portfolio.', ok: false, n: 'A portfolio collects many pieces of the student\'s own work.' },
              { t: 'It is an assessment rubric.', ok: false, n: 'A rubric is a grid of criteria and levels for marking.' },
              { t: 'It is a concept map.', ok: false, n: 'A concept map links ideas with arrows.' },
              { t: 'It is an anecdotal record.', ok: true, n: 'A short note on one event.' },
              { t: 'Answer: <b>an anecdotal record</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Reliability → variable error · validity → constant error · objectivity → personal error · norms → interpretive error.',
            'Reliability is necessary but not sufficient for validity. Validity is a matter of degree. Ambiguity is not a quality of a good test.',
            'Rubric = criteria grid (fair, transparent). Portfolio = growth over time. e-Portfolio = online store. Authentic = real-world tasks.',
            'Models: Tyler (objectives), CIPP (Stufflebeam), Kirkpatrick (reaction → results), Scriven (goal-free), Stake (countenance).'] },
        ],
      },
      {
        id: 'cbcs-cbt', title: 'CBCS grades and computer-based tests', line: 'Grade points are <em>weighted by credits</em>. An adaptive test <em>moves with you</em>.',
        say: 'Under the UGC CBCS guidelines (2015), one hour of theory a week in a semester is one credit. SGPA and CGPA are credit-weighted averages. In computer adaptive testing, each item depends on the last answer.',
        preview: { type: 'tseGpa', mode: 'sgpa', only: true, courses: [{ n: 'Course 1', c: 4, g: 8 }, { n: 'Course 2', c: 3, g: 7 }, { n: 'Course 3', c: 3, g: 10 }] },
        screens: [
          { kind: 'explore', h: 'Build an SGPA, then a CGPA.', say: 'Change a grade or the credits and watch the result. Then switch to CGPA. On the UGC 10-point scale: O = 10, A+ = 9, A = 8, B+ = 7, B = 6, C = 5, P = 4, F = 0.',
            w: { type: 'tseGpa', mode: 'sgpa', courses: [{ n: 'Course 1', c: 4, g: 8 }, { n: 'Course 2', c: 3, g: 7 }, { n: 'Course 3', c: 3, g: 10 }], sems: [{ n: 'Sem 1', c: 20, s: 8 }, { n: 'Sem 2', c: 25, s: 7 }] } },
          { kind: 'check', h: 'Semester 1: 16 credits, SGPA 9.0. Semester 2: 24 credits, SGPA 6.5. The CGPA is:', opts: ['7.5', '7.75', '7.0', '8.0'], ans: 0, trap: 1,
            trapWhy: '7.75 is the simple average of 9.0 and 6.5. But Semester 2 has more credits, so it pulls the CGPA down towards 6.5.',
            work: [
              { t: 'Semester 1: 16 × 9.0 = 144.', n: 'Credits × SGPA.' },
              { t: 'Semester 2: 24 × 6.5 = 156.', n: '' },
              { t: 'Add: 144 + 156 = 300. Total credits: 16 + 24 = 40.', n: '' },
              { t: 'CGPA = 300 ÷ 40 = 7.5.', ok: true, n: 'A credit-weighted average.' },
              { t: 'The CGPA is (9.0 + 6.5) ÷ 2 = 7.75.', ok: false, n: 'A simple average ignores the credits.' },
              { t: 'The CGPA is 7.0 or 8.0.', ok: false, n: 'No correct step gives either value.' },
              { t: 'Answer: <b>7.5</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'How a computer adaptive test (CAT) runs.', say: 'Step through it. Then compare with the last card: a linear fixed-form test.', w: { type: 'steps', items: [
            { k: 'Item bank', t: 'A calibrated item bank', d: 'A large pool of questions with known difficulty. Candidates can get different but equivalent sets.' },
            { k: 'Right', t: 'A right answer', tag: 'CAT', d: 'The next item is harder.' },
            { k: 'Wrong', t: 'A wrong answer', tag: 'CAT', d: 'The next item is easier.' },
            { k: 'Stop', t: 'The test stops', tag: 'CAT', tagc: 'green', d: 'It stops when the ability is estimated precisely enough. So it is often shorter, and candidates see different items.' },
            { k: 'Fixed form', t: 'Linear fixed-form test', tag: 'Compare', tagc: 'warn', d: 'The same items, in the same order, for everyone.' },
          ] } },
          { kind: 'check', h: 'In a computer adaptive test, a candidate answers an item wrongly. The next item will be:', opts: ['Easier', 'Harder', 'Of the same difficulty', 'The next item of a fixed order'], ans: 0, trap: 3,
            trapWhy: 'A fixed order belongs to a linear fixed-form test. In an adaptive test, each item depends on the last answer.',
            work: [
              { t: 'In CAT, the next item depends on the last answer.', ok: true, n: 'This rules out a fixed order.' },
              { t: 'After a wrong answer, CAT gives a harder item.', ok: false, n: 'A harder item follows a right answer.' },
              { t: 'After a wrong answer, CAT keeps the same difficulty.', ok: false, n: 'The difficulty moves with each answer.' },
              { t: 'After a wrong answer, CAT gives an easier item.', ok: true, n: '' },
              { t: 'Answer: <b>easier</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'CBCS (UGC, 2015): Core, Elective, Ability Enhancement (AECC, SEC). 1 hour theory a week = 1 credit; 2 hours practical = 1 credit.',
            'SGPA = Σ(C × G) ÷ ΣC. CGPA = Σ(C × SGPA) ÷ ΣC: weighted, not a simple average. Percentage = CGPA × the factor given.',
            'NTA (approved November 2017) runs UGC NET as a computer-based test since December 2018.',
            'CAT: right → harder, wrong → easier; stops when the estimate is precise. Fixed form: same items, same order.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'match-of-for-as', title: 'Match list: of, for and as learning',
        q: lnML('Match List I (type of assessment) with List II (what happens in class).', ['Assessment of learning', 'Assessment for learning', 'Assessment as learning', 'Ipsative assessment'], ['A learner compares this month\'s score with her own score of last month', 'Marks of the final test go on the report card', 'A student checks her draft against the goals and changes her study plan', 'The teacher studies quiz results and changes the next lesson'], 'Assessment', 'Classroom event'),
        opts: ['A-II, B-IV, C-III, D-I', 'A-II, B-III, C-IV, D-I', 'A-I, B-IV, C-III, D-II', 'A-IV, B-II, C-III, D-I'], ans: 0, trap: 1,
        trapWhy: 'This option swaps "for" and "as". In assessment FOR learning the teacher acts; in assessment AS learning the student acts.',
        steps: [
          { h: 'Fix the pair you are surest of', work: [
            { t: 'Assessment of learning is summative: final marks on the report card.', ok: true, n: 'So A-II.' },
            { t: 'Cross out every option without A-II.', n: 'The options with A-I and A-IV go. Two are left.' },
          ] },
          { h: 'Decide where the two options differ', work: [
            { t: 'They differ only in B and C.', n: 'One option has B-IV, C-III; the other has B-III, C-IV.' },
            { t: 'In assessment for learning, the teacher uses the evidence to adjust teaching.', ok: true, n: 'So B-IV.' },
            { t: 'In assessment as learning, the student monitors and adjusts her own learning.', ok: true, n: 'So C-III. This removes the option with B-III, C-IV.' },
            { t: 'Ipsative assessment compares the learner with her own earlier work.', ok: true, n: 'So D-I.' },
            { t: 'Answer: <b>A-II, B-IV, C-III, D-I</b>.', n: '' },
          ], w: { type: 'match', lt: 'Assessment', rt: 'Who acts, and how', left: ['Of learning', 'For learning', 'As learning', 'Ipsative'], right: ['Summative: grades at the end', 'The teacher adjusts teaching', 'The student adjusts own learning', 'Self compared with earlier self'] } },
        ],
        idea: 'Lorna Earl (2003): "of" = summative grades; "for" = the teacher adjusts; "as" = the student adjusts (metacognition).',
        shortcut: 'of → grades · for → teacher acts · as → student acts · ipsative → self vs earlier self',
        trapNote: 'Do not judge by the word "learning". Ask who uses the evidence: the teacher (for) or the student (as).',
      },
      {
        id: 'seq-dale', title: 'Sequence: Dale\'s Cone of Experience',
        q: lnST('Arrange these levels of Edgar Dale\'s Cone of Experience from the most concrete to the most abstract:', ['Verbal symbols', 'Dramatised experiences', 'Field trips', 'Direct purposeful experiences', 'Recordings, radio and still pictures']),
        opts: ['D, B, C, E, A', 'D, C, B, E, A', 'A, E, C, B, D', 'D, B, E, C, A'], ans: 0, trap: 1,
        trapWhy: 'This option swaps dramatised experiences and field trips. Taking part in a drama is closer to doing; on a field trip you mostly watch.',
        steps: [
          { h: 'Fix the two ends', work: [
            { t: 'Direct purposeful experience (D) is the base: the most concrete.', ok: true, n: '' },
            { t: 'Verbal symbols (A) are the top: the most abstract.', ok: true, n: '' },
            { t: 'Cross out the option that starts with A.', n: 'It runs from abstract to concrete: the reverse order.' },
          ] },
          { h: 'Order the middle', work: [
            { t: 'Dramatised experiences (B) are the third level.', n: 'You take part, so it is near the base.' },
            { t: 'Field trips (C) are the fifth level.', n: 'After demonstrations. This removes the option with D, C, B.' },
            { t: 'Recordings, radio and still pictures (E) are the eighth level.', n: 'Only sound or a still picture. This removes the option with E before C.' },
            { t: 'So: D, B, C, E, A.', ok: true, n: '' },
            { t: 'Answer: <b>D, B, C, E, A</b>.', n: '' },
          ], w: { type: 'tseCone', levels: CONE, start: 4 } },
        ],
        idea: 'Fix the ends first. In Dale\'s cone, the more you take part, the lower the level.',
        shortcut: 'Do → take part → watch → hear or see a picture → read symbols',
        trapNote: 'A reversed option (abstract to concrete) is always there. Read the direction the question asks for.',
      },
      {
        id: 'ar-reliable', title: 'Assertion and reason: reliable but not valid',
        q: 'Assertion (A): A bathroom scale that always shows 2 kg more than the true weight gives reliable readings.<br>Reason (R): Reliability means that a measure gives consistent results.',
        opts: AR, ans: 0, trap: 3,
        trapWhy: 'A is true. A wrong scale feels unreliable, but it is wrong by the same amount every time. That consistency is reliability.',
        steps: [
          { h: 'Test A alone', work: [
            { t: 'The scale shows the true weight + 2 kg, every time.', n: 'The error is the same each time.' },
            { t: 'A: the readings are reliable.', ok: true, n: 'They are consistent.' },
          ] },
          { h: 'Test R alone', work: [
            { t: 'R: reliability means consistency of results.', ok: true, n: 'This is the definition.' },
          ] },
          { h: 'Ask: is A true BECAUSE of R?', work: [
            { t: '"The readings are reliable because they are consistent."', ok: true, n: 'R is the definition that makes A true.' },
            'Note: the scale is not valid. It has a constant error, which validity guards against.',
            { t: 'Answer: <b>Both A and R are true, and R is the correct explanation of A</b>.', n: '' },
          ] },
        ],
        idea: 'Reliable = consistent. Valid = correct for its purpose. A test can be reliable and still not valid.',
        shortcut: 'Is A true? → Is R true? → Does "A because R" make sense?',
        trapNote: 'Do not mark A false because the scale is wrong. "Wrong in the same way" is still reliable.',
      },
      {
        id: 'stmt-cbt', title: 'Which statements are correct? Computer-based testing',
        q: lnST('Which of the statements about computer-based testing are correct?', ['In a linear fixed-form test, every candidate gets the same items in the same order.', 'In computer adaptive testing, a right answer is followed by an easier item.', 'An item bank lets two candidates get different but equivalent sets of questions.', 'A computer adaptive test usually needs more items than a fixed-form test to reach the same precision.', 'NTA has conducted UGC NET in computer-based mode since December 2018.']),
        opts: ['A, C and E only', 'A, B, C and E only', 'C, D and E only', 'A and D only'], ans: 0, trap: 1,
        trapWhy: 'B is the trap. In CAT a right answer brings a harder item, not an easier one.',
        steps: [
          { h: 'Find the false statements', work: [
            { t: 'B: a right answer is followed by an easier item.', ok: false, n: 'A right answer brings a harder item.' },
            { t: 'Cross out the option with B.', n: '"A, B, C and E only" goes.' },
            { t: 'D: CAT usually needs more items for the same precision.', ok: false, n: 'CAT stops once the estimate is precise, so it is often shorter.' },
            { t: 'Cross out the options with D.', n: '"C, D and E only" and "A and D only" go.' },
          ] },
          { h: 'Confirm what is left', work: [
            { t: 'A: fixed form = same items, same order.', ok: true, n: '' },
            { t: 'C: an item bank gives different but equivalent sets.', ok: true, n: '' },
            { t: 'E: UGC NET in CBT mode since December 2018.', ok: true, n: 'NTA was approved in November 2017.' },
            { t: 'Answer: <b>A, C and E only</b>.', n: '' },
          ] },
        ],
        idea: 'Find one false statement first. It crosses out every option that contains it.',
        shortcut: 'CAT: right → harder, wrong → easier, stop when precise (often shorter)',
        trapNote: 'Reversed directions ("right → easier") are a common trick. Picture the test moving up after a right answer.',
      },
      {
        id: 'not-tool', title: 'Which pair is NOT correct? ICT tools',
        q: 'Which pair of ICT tool and its main use is NOT correctly matched?',
        opts: ['Padlet – digital bulletin board for a group', 'Labster – live polling of a class', 'Coggle – mind maps', 'Edpuzzle – questions added inside a video'], ans: 1, trap: 3,
        trapWhy: 'NTA often swaps Edpuzzle with MindMeister in statements, so Edpuzzle looks suspicious. But Edpuzzle really is the interactive-video tool.',
        steps: [
          { h: 'Test each pair', work: [
            { t: 'Padlet – digital bulletin board.', ok: true, n: 'A shared wall for a group.' },
            { t: 'Coggle – mind maps.', ok: true, n: 'Like XMind, Mindomo and MindMeister.' },
            { t: 'Edpuzzle – questions inside a video.', ok: true, n: 'Interactive video.' },
            { t: 'Labster – live polling.', ok: false, n: 'Labster gives virtual labs. Polling tools are Mentimeter and Poll Everywhere.' },
            { t: 'Answer: <b>Labster – live polling of a class</b>.', n: 'This pair is wrong, so it is the answer.' },
          ], w: { type: 'match', ...TOOLS } },
        ],
        idea: 'In a NOT question, mark each pair true or false. The one false pair is the answer.',
        shortcut: 'Group tools by purpose: wall, video, mind map, poll, quiz, lab, virtual world',
        trapNote: 'Read "NOT" twice. A pair that looks odd (Edpuzzle) may still be true.',
      },
    ],
    practice: [
      { q: 'A student takes three courses in a semester: 4 credits with grade A+ (9), 2 credits with grade B (6) and 3 credits with grade O (10). Her SGPA is:', opts: ['8.67', '8.33', '78', '7.8'], ans: 0, trap: 1,
        trapWhy: '8.33 is the simple average of 9, 6 and 10. It ignores the credits.',
        work: [
          { t: 'Multiply: 4 × 9 = 36; 2 × 6 = 12; 3 × 10 = 30.', n: 'Credits × grade point for each course.' },
          { t: 'Add: 36 + 12 + 30 = 78. Total credits: 4 + 2 + 3 = 9.', n: '' },
          { t: 'SGPA = 78 ÷ 9 = 8.67.', ok: true, n: '' },
          { t: 'The SGPA is (9 + 6 + 10) ÷ 3 = 8.33.', ok: false, n: 'This simple average ignores the credits.' },
          { t: 'The SGPA is 78.', ok: false, n: 'That is the sum before you divide.' },
          { t: 'The SGPA is 78 ÷ 10 = 7.8.', ok: false, n: 'Divide by the total credits (9), not by 10.' },
          { t: 'Answer: <b>8.67</b>.', n: '' },
        ], w: { type: 'tseGpa', mode: 'sgpa', only: true, courses: [{ n: 'Course 1', c: 4, g: 9 }, { n: 'Course 2', c: 2, g: 6 }, { n: 'Course 3', c: 3, g: 10 }] } },
      { q: 'A student has these results. Semester 1: 20 credits, SGPA 8.0. Semester 2: 20 credits, SGPA 7.0. Semester 3: 10 credits, SGPA 10.0. With a multiplication factor of 10, her percentage is:', opts: ['80%', '83.3%', '76%', '75%'], ans: 0, trap: 1,
        trapWhy: '83.3% comes from the simple average of the three SGPAs (8.33). Semester 3 has only 10 credits, so it counts less.',
        work: [
          { t: 'Weighted sum: 20 × 8.0 + 20 × 7.0 + 10 × 10.0 = 160 + 140 + 100 = 400.', n: '' },
          { t: 'Total credits = 50. CGPA = 400 ÷ 50 = 8.0.', ok: true, n: 'A credit-weighted average.' },
          { t: 'Percentage = 8.0 × 10 = 80%.', ok: true, n: 'Use the factor that the question gives.' },
          { t: 'The CGPA is the simple average 8.33, so 83.3%.', ok: false, n: 'It ignores the credits.' },
          { t: 'The percentage is 8.0 × 9.5 = 76%.', ok: false, n: 'The question gives the factor 10, not 9.5.' },
          { t: 'The percentage is 75%.', ok: false, n: 'This uses only Semesters 1 and 2: (8.0 + 7.0) ÷ 2 × 10.' },
          { t: 'Answer: <b>80%</b>.', n: '' },
        ], w: { type: 'tseGpa', mode: 'cgpa', only: true, sems: [{ n: 'Sem 1', c: 20, s: 8 }, { n: 'Sem 2', c: 20, s: 7 }, { n: 'Sem 3', c: 10, s: 10 }] } },
      { q: 'Under the UGC CBCS guidelines, a course has 3 hours of lectures, 1 hour of tutorial and 2 hours of practical every week in a semester. How many credits does it carry?', opts: ['5', '6', '4', '3'], ans: 0, trap: 1,
        trapWhy: '6 counts every hour as one credit. But 2 hours of practical make only 1 credit.',
        work: [
          { t: 'Lectures: 3 hours a week = 3 credits.', n: '1 hour of theory = 1 credit.' },
          { t: 'Tutorial: 1 hour a week = 1 credit.', n: 'A tutorial counts as theory.' },
          { t: 'Practical: 2 hours a week = 1 credit.', n: '2 hours of practical = 1 credit.' },
          { t: 'Total = 3 + 1 + 1 = 5.', ok: true, n: '' },
          { t: 'The course carries 6 credits.', ok: false, n: 'That counts 2 practical hours as 2 credits.' },
          { t: 'The course carries 4 or 3 credits.', ok: false, n: 'These leave out the practical, or the tutorial and the practical.' },
          { t: 'Answer: <b>5</b>.', n: '' },
        ] },
      { q: 'A university admits the 200 highest scorers in its entrance test, whatever their actual marks. The results are used in a:', opts: ['Norm-referenced way', 'Criterion-referenced way', 'Ipsative way', 'Diagnostic way'], ans: 0, trap: 1,
        trapWhy: 'A test for admission sounds like a "standard". But there is no fixed cut-off here. Only the rank in the group decides.',
        work: [
          { t: 'The decision depends on the rank among all candidates.', n: '"The 200 highest", "whatever their marks".' },
          { t: 'Here, a fixed standard decides (criterion-referenced).', ok: false, n: 'No fixed mark is set. So it is not criterion-referenced.' },
          { t: 'Here, the university compares each candidate with own earlier work (ipsative).', ok: false, n: 'No earlier score is used. So it is not ipsative.' },
          { t: 'Here, the test finds the causes of learning difficulties (diagnostic).', ok: false, n: 'This is selection, not remedy. So it is not diagnostic.' },
          { t: 'Here, position in the group decides (norm-referenced).', ok: true, n: '' },
          { t: 'Answer: <b>norm-referenced</b>.', n: '' },
        ] },
      { q: 'A teacher marks the first draft of an essay. She wants to give separate feedback on content, organisation and language, so that students can improve the final version. The best tool is:', opts: ['An analytic rubric', 'A holistic rubric', 'A norm-referenced test', 'An anecdotal record'], ans: 0, trap: 1,
        trapWhy: 'A holistic rubric is also a rubric. But it gives one overall score, so it cannot give separate feedback on each criterion.',
        work: [
          { t: 'The need: a separate score for each criterion, to guide improvement.', n: 'This is formative use.' },
          { t: 'A holistic rubric scores each criterion apart.', ok: false, n: 'It gives one overall score. It suits summative use.' },
          { t: 'A norm-referenced test gives feedback on each criterion.', ok: false, n: 'It only ranks learners in a group.' },
          { t: 'An anecdotal record marks an essay.', ok: false, n: 'It is a note on one event.' },
          { t: 'An analytic rubric scores each criterion separately.', ok: true, n: 'Detailed feedback: it suits formative use.' },
          { t: 'Answer: <b>an analytic rubric</b>.', n: '' },
        ] },
      { q: 'Which task is the best example of authentic assessment?', opts: ['Students plan and cost a real class trip and present the plan', 'A timed 30-item multiple-choice test on budget terms', 'Ranking students by their final marks', 'A fill-in-the-blank quiz on definitions'], ans: 0, trap: 1,
        trapWhy: 'The MCQ test is on the right topic. But it is a standard test of recall, not a real-world task.',
        work: [
          'Authentic assessment uses real-world contexts and tasks.',
          { t: 'A timed MCQ test is a real-world task.', ok: false, n: 'It is a standardised test of recall.' },
          { t: 'Ranking by final marks is authentic assessment.', ok: false, n: 'It is grading by position: norm-referenced.' },
          { t: 'A fill-in-the-blank quiz is a real-world task.', ok: false, n: 'It tests recall of definitions.' },
          { t: 'Planning and costing a real trip is a real-world task.', ok: true, n: 'Students use what they know in a real context.' },
          { t: 'Answer: <b>plan and cost a real class trip</b>.', n: '' },
        ] },
      { q: 'A teacher reports: "Asha scored 42 out of 50. This shows very good progress in algebra." The second sentence turns measurement into evaluation because it adds:', opts: ['A value judgement', 'A numerical score', 'A larger sample of questions', 'A computer-based format'], ans: 0, trap: 1,
        trapWhy: 'The number 42 out of 50 is in the first sentence. A number alone is measurement.',
        work: [
          { t: 'Measurement is quantitative: a score.', n: '"42 out of 50" is measurement.' },
          { t: 'Evaluation = measurement + value judgement.', ok: true, n: '"Very good progress" is a judgement of worth.' },
          { t: 'The second sentence adds a numerical score.', ok: false, n: 'The score was already in the first sentence.' },
          { t: 'The second sentence adds more questions or a computer format.', ok: false, n: 'Nothing about the test itself changes.' },
          { t: 'Answer: <b>a value judgement</b>.', n: '' },
        ] },
      { q: 'In an item analysis, 30 students form the upper group and 30 form the lower group. In the upper group, 21 students answer an item correctly; in the lower group, 9 do. Its discrimination index is:', opts: ['0.40', '0.20', '0.70', '12'], ans: 0, trap: 1,
        trapWhy: '0.20 divides by 60, both groups together. The formula divides by the size of one group.',
        work: [
          { t: 'Discrimination index = (upper correct − lower correct) ÷ group size.', n: '' },
          { t: '21 − 9 = 12.', n: 'So "12" is only the first step.' },
          { t: '12 ÷ 30 = 0.40.', ok: true, n: '' },
          { t: 'The index is 12 ÷ 60 = 0.20.', ok: false, n: 'It divides by both groups.' },
          { t: 'The index is 21 ÷ 30 = 0.70.', ok: false, n: 'That uses the upper group only.' },
          'By Ebel\'s ranges, 0.40 and above is very good, so you keep the item.',
          { t: 'Answer: <b>0.40</b>.', n: '' },
        ] },
      { q: 'Programmed learning, models of teaching and the writing of objectives belong to which approach of educational technology?', opts: ['Software approach', 'Hardware approach', 'Systems approach', 'Audio-visual approach'], ans: 0, trap: 1,
        trapWhy: 'Programmed learning can run on a machine, so "hardware" is tempting. But the approach is about the method, from the behavioural sciences.',
        work: [
          { t: 'Hardware approach (ET I): machines from physical science and engineering.', n: 'Projectors, TV, computers. Not methods.' },
          { t: 'Software approach (ET II): methods from the behavioural sciences.', ok: true, n: 'Programmed learning, teaching models, objectives.' },
          { t: 'Systems approach (ET III): plans a whole course as input → process → output.', n: 'Not single methods.' },
          { t: '"Audio-visual" is one of the three approaches.', ok: false, n: 'Audio, visual and audio-visual are kinds of aids, by the sense used.' },
          { t: 'Answer: <b>software approach</b>.', n: '' },
        ] },
      { ref: 'p1-2014-12-I-q052', trap: 1, trapWhy: '"Learning progress and failures during instructions" is formative evaluation. Diagnostic goes deeper: the causes of PERSISTENT problems.',
        work: [
          { t: 'Performance at the beginning of instruction.', n: 'That is placement evaluation.' },
          { t: 'Learning progress and failures during instruction.', n: 'That is formative evaluation.' },
          { t: 'Degree of achievement at the end.', n: 'That is summative evaluation.' },
          { t: 'Diagnostic evaluation finds the causes and remedies of persistent learning problems.', ok: true, n: '' },
          { t: 'Answer: <b>causes and remedies of persistent learning problems during instruction</b>.', n: '' },
        ] },
      { ref: 'p1-2012-06-I-q045', trap: 2, trapWhy: 'The epidiascope is an unusual name, so it looks like the odd one. But it is a projector for opaque and transparent material.',
        work: [
          { t: 'The overhead projector is a projected aid.', ok: true, n: 'It projects transparencies.' },
          { t: 'The epidiascope is a projected aid.', ok: true, n: 'It projects opaque and transparent material.' },
          { t: 'The slide projector is a projected aid.', ok: true, n: '' },
          { t: 'The blackboard is a projected aid.', ok: false, n: 'The teacher writes on it directly. It is non-projected.' },
          { t: 'Answer: <b>blackboard</b>.', n: 'It is the one that does not belong.' },
        ] },
      { ref: 'p1-2015-12-I-q002', trap: 0, trapWhy: 'Statement (a) is false. CCE spreads assessment over the year; it does not aim to add workload.',
        work: [
          { t: '(a) CCE increases the workload on students.', ok: false, n: 'Adding workload is not its aim.' },
          { t: 'Cross out every option with (a).', n: 'The options "(a), (b), (c) and (d)" and "(a), (b) and (c)" go.' },
          { t: '(b) It replaces marks with grades.', ok: true, n: '' },
          { t: '(c) It evaluates every aspect of the student.', ok: true, n: 'Scholastic and co-scholastic: that is "comprehensive". This removes "(b) and (d)", which leaves out (c).' },
          { t: '(d) It helps to reduce exam phobia.', ok: true, n: '' },
          { t: 'Answer: <b>(b), (c) and (d)</b>.', n: '' },
        ] },
    ],
    sheet: [
      ['Traditional', 'Teacher-centred, "Back to Basics": blackboard (clear, step by step), charts, maps, textbooks, handouts. Maps 2D, globe 3D. Bulletin board = cork + pins; magnetic board = tin/iron + magnets.'],
      ['Projected', 'OHP, slide, film-strip, LCD projector, epidiascope (opaque + transparent). Non-projected: blackboard, charts, models, globe, diorama, flannel and bulletin boards.'],
      ['Dale (1946; TV added 1954)', 'Concrete → abstract: direct purposeful, contrived, dramatised, demonstrations, field trips, exhibits, TV/film, recordings/radio/stills, visual symbols, verbal symbols (top).'],
      ['ET approaches', 'Hardware (machines) · software (programmed learning, models, objectives) · systems (input → process → output + feedback). Educational technology = national goals; instructional = classroom-level feedback.'],
      ['ICT', 'Smart classroom = ICT-supported. LMS: Moodle, Google Classroom, Canvas, Schoology, Blackboard Learn; not Zoom, Meet, Jamboard. TPACK (Mishra and Koehler 2006) = 7 parts. SAMR: S, A, M, R.'],
      ['Tools', 'Padlet = group wall; Edpuzzle = video questions; XMind, Coggle, MindMeister = mind maps; Mentimeter, Poll Everywhere = polling; Kahoot, Socrative = quizzes; PhET, Labster = labs; Virbela, Second Life = virtual worlds; Flip = video replies; Audacity = audio.'],
      ['Types', 'Placement (before) · formative (during; feedback; Scriven 1967) · diagnostic (persistent difficulties) · summative (end; grades). Of = summative; for = teacher adjusts; as = student adjusts (Earl 2003).'],
      ['Reference', 'NRT = position in group (percentiles). CRT = fixed standard, cut-off, mastery; domain-referenced (Glaser 1963). Ipsative = own earlier work. CCE: continuous, comprehensive, grades not marks.'],
      ['Test quality', 'Reliability → variable error; validity → constant error; objectivity → personal error; norms → interpretive error. Reliability necessary, not sufficient. Ambiguity is not a quality. Analytic rubric → formative.'],
      ['CBCS / CBT', '1 h theory a week = 1 credit; 2 h practical = 1. O = 10 … P = 4, F = 0. SGPA and CGPA are credit-weighted; % = CGPA × given factor. CAT: right → harder, wrong → easier. UGC NET in CBT since Dec 2018.'],
    ],
  });
})();
