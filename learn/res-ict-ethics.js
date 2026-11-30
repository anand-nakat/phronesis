/* Learn chapter: ICT in research and research ethics (Unit 2) (widgets hIndex, simLevel) */
(() => {
  const AR = [
    'Both A and R are true, and R is the correct explanation of A',
    'Both A and R are true, but R is NOT the correct explanation of A',
    'A is true, but R is false',
    'A is false, but R is true',
  ];

  // h-index: sort the papers, then test h = k with a slider. o = { sets: [{ name, c: [citations] }] }
  LW.hIndex = function (root, o) {
    let si = 0, sorted = false, k = 1;
    const draw = () => {
      const raw = o.sets[si].c, list = sorted ? [...raw].sort((a, b) => b - a) : raw, n = list.length;
      const max = Math.max(...list, n, 1), hgt = (v) => (100 * v) / max;
      const h = [...raw].sort((a, b) => b - a).filter((v, i) => v >= i + 1).length, i10 = raw.filter((v) => v >= 10).length;
      if (k > n) k = n;
      const pass = list[k - 1] >= k;
      root.innerHTML = `<div class="ln-hx">
        ${o.sets.length > 1 ? `<div class="sets">${o.sets.map((s, i) => `<button type="button" data-s="${i}" class="${i === si ? 'on' : ''}">${s.name}</button>`).join('')}</div>` : ''}
        <div class="plot"><div class="bars">${list.map((v, i) => `<div class="b${sorted && i < k ? (v >= k ? ' in' : ' out') : ''}"><span class="v">${v}</span><i style="height:${hgt(v)}%"></i></div>`).join('')}
          ${sorted ? `<div class="hl" style="bottom:${hgt(k)}%"></div>` : ''}</div>
          <div class="rk">${list.map((v, i) => `<span>${sorted ? '#' + (i + 1) : 'P' + (i + 1)}</span>`).join('')}</div></div>
        ${sorted ? `<label class="lab">Test h = <b>${k}</b> <small>(dashed line: ${k} citation${k === 1 ? '' : 's'}; green = at least ${k})</small><input class="ln-slider" type="range" min="1" max="${n}" value="${k}" aria-label="Test a value of h"></label>
          <p class="ln-res">Rank ${k} has <b>${list[k - 1]}</b> citation${list[k - 1] === 1 ? '' : 's'}. ${pass ? `${list[k - 1]} ≥ ${k}, so the top ${k} paper${k === 1 ? ' has' : 's each have'} at least ${k}. <b>h is at least ${k}.</b>` : `${list[k - 1]} &lt; ${k}, so this test fails. <b>h is less than ${k}.</b>`}
          ${k === h ? ` This is the last rank that passes: <b>h-index = ${h}</b>.` : ''} i10-index (papers with 10 or more) = <b>${i10}</b>.</p>`
          : `<p class="ln-res">The papers are in the order they were written. <button type="button" class="linkbtn" data-sort="1">Sort high to low</button> first: the h-index needs the sorted list.</p>`}
      </div>`;
      root.querySelectorAll('[data-s]').forEach((b) => (b.onclick = () => { si = +b.dataset.s; sorted = false; k = 1; draw(); }));
      const sb = root.querySelector('[data-sort]'); if (sb) sb.onclick = () => { sorted = true; draw(); };
      const sl = root.querySelector('input'); if (sl) sl.oninput = (e) => { k = +e.target.value; draw(); root.querySelector('input').focus(); };
    };
    draw();
  };

  // UGC 2018 similarity levels: move the slider to see the level and the penalty. o = { v }
  LW.simLevel = function (root, o) {
    const L = [
      { hi: 10, n: 'Level 0', r: 'Up to 10%', s: 'Minor. No penalty.', t: 'No penalty.' },
      { hi: 40, n: 'Level 1', r: 'Above 10% to 40%', s: 'Submit a revised thesis within six months.', t: 'Withdraw the manuscript.' },
      { hi: 60, n: 'Level 2', r: 'Above 40% to 60%', s: 'Debarred for one year from submitting a revised thesis.', t: 'Withdraw; denied one annual increment; no new research student for 2 years.' },
      { hi: 100, n: 'Level 3', r: 'Above 60%', s: 'Registration for the programme is cancelled.', t: 'Withdraw; denied two successive annual increments; no new research student for 3 years.' },
    ];
    let v = o.v ?? 35;
    const draw = () => {
      const li = L.findIndex((x) => v <= x.hi), c = L[li];
      root.innerHTML = `<div class="ln-sim">
        <div class="band">${L.map((x, i) => `<span class="z z${i}${i === li ? ' on' : ''}" style="flex:${x.hi - (i ? L[i - 1].hi : 0)}">${x.n.replace('Level ', 'L')}</span>`).join('')}
          <i class="mk" style="left:${v}%"></i></div>
        <div class="ticks"><span style="left:10%">10</span><span style="left:40%">40</span><span style="left:60%">60</span></div>
        <label class="lab">Similarity <b>${v}%</b><input class="ln-slider" type="range" min="0" max="100" value="${v}" aria-label="Similarity per cent"></label>
        <div class="chips">${[10, 11, 40, 41, 60, 61].map((x) => `<button type="button" data-v="${x}" class="${x === v ? 'on' : ''}">${x}%</button>`).join('')}</div>
        <div class="card z${li}"><b>${c.n}</b> · ${c.r}<div class="row"><span>Student (thesis)</span><p>${c.s}</p></div><div class="row"><span>Teacher (paper)</span><p>${c.t}</p></div></div>
        <p class="ln-res">"Above 40%" does not include 40%. So 40% is still Level 1, and 60% is still Level 2.</p></div>`;
      root.querySelector('input').oninput = (e) => { v = +e.target.value; draw(); root.querySelector('input').focus(); };
      root.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { v = +b.dataset.v; draw(); }));
    };
    draw();
  };

  const H_SETS = [
    { name: 'Notes example', c: [15, 3, 10, 1, 8, 5, 4] },
    { name: 'Steady author', c: [12, 30, 4, 18, 6, 9] },
    { name: 'One big hit', c: [50, 2, 1, 0, 1] },
  ];
  const ETH = [
    { t: 'Give one research problem to one PhD student only', b: 0, why: 'This avoids two people claiming the same work.' },
    { t: 'Hide your shares in a company that pays for your research', b: 1, why: 'An undisclosed conflict of interest is bad ethics.' },
    { t: 'Keep the identity of respondents private', b: 0, why: 'Privacy and anonymity of respondents are good practice.' },
    { t: 'Send one manuscript to two journals at the same time', b: 1, why: 'Duplicate submission and duplicate publication are bad ethics.' },
    { t: 'Remove outliers and give no reason in the paper', b: 1, why: 'Trimming data without stated reasons hides a change to the data.' },
    { t: 'Repeat a study to check its findings', b: 0, why: 'Replication and critical examination of findings are good practice.' },
    { t: 'Add a friend as an author who did no work', b: 1, why: 'Gift authorship is bad ethics.' },
    { t: 'Change interval data to ordinal data to run a non-parametric test', b: 0, why: 'This is a technical choice, not an ethics problem.' },
    { t: 'Skip ethics at the analysis stage because analysis is technical', b: 1, why: 'Ethics applies at every stage. Analysis is one of the most vulnerable stages.' },
  ];

  learnAdd({
    id: 'res-ict-ethics', title: 'ICT in research and research ethics', minutes: 35, css: true,
    blurb: 'ICT at each stage, research metrics and identifiers, ethics, misconduct, plagiarism rules, UGC-CARE.',
    notes: { file: '05-research-aptitude', sections: ['5. Application of ICT in research', '6. Research ethics', 'I. ICT: databases, metrics and tools', 'J. Ethics: bodies, codes and practices'] },
    ideas: [
      {
        id: 'tools', title: 'ICT at each stage of research', line: 'Each stage of research has <em>its own software</em>.',
        say: 'ICT helps at almost all stages. Its scope is greatest in data collection and data analysis. NTA asks you to put a tool in its group: analysis, references or plagiarism.',
        preview: { type: 'sort', buckets: ['Analysis', 'References', 'Plagiarism'], ask: 'What does the tool do?', items: [
          { t: 'SPSS', b: 0, why: 'IBM software for quantitative analysis.' },
          { t: 'Zotero', b: 1, why: 'A free, open-source reference manager.' },
          { t: 'Turnitin', b: 2, why: 'A plagiarism-detection service.' },
          { t: 'NVivo', b: 0, why: 'Qualitative analysis: coding of text, audio and video.' },
        ] },
        screens: [
          { kind: 'explore', h: 'Put each tool in its group.', say: 'Tap a group for each tool. A wrong tap shows you why.', w: { type: 'sort', buckets: ['Analysis', 'References', 'Plagiarism'], ask: 'What does the tool do?', items: [
            { t: 'SPSS', b: 0, why: 'IBM software for quantitative analysis.' },
            { t: 'R', b: 0, why: 'The open-source choice for statistics (SPSS, MATLAB and MINITAB are not open source).' },
            { t: 'MS Excel', b: 0, why: 'Excel and MS Access can analyse data. MS Word and PowerPoint cannot.' },
            { t: 'NVivo', b: 0, why: 'Qualitative analysis, like ATLAS.ti and MAXQDA.' },
            { t: 'EndNote', b: 1, why: 'Clarivate reference manager for Windows and Mac.' },
            { t: 'Mendeley', b: 1, why: 'Elsevier reference manager.' },
            { t: 'Zotero', b: 1, why: 'Free and open-source reference manager.' },
            { t: 'iThenticate', b: 2, why: 'It checks similarity. It is not an analysis tool (a common trap).' },
            { t: 'DrillBit', b: 2, why: 'Used by ShodhShuddhi in Indian universities since 1 October 2023.' },
            { t: 'Urkund', b: 2, why: 'Later called Ouriginal; now part of Turnitin.' },
          ] } },
          { kind: 'check', h: 'Which tool is a free, open-source reference manager?', opts: ['Zotero', 'EndNote', 'NVivo', 'Turnitin'], ans: 0, trap: 1,
            trapWhy: 'EndNote is a reference manager, but it comes from Clarivate and is not open source.',
            work: [
              { t: 'NVivo is a reference manager.', ok: false, n: 'It analyses qualitative data.' },
              { t: 'Turnitin is a reference manager.', ok: false, n: 'It checks plagiarism.' },
              { t: 'EndNote is free and open source.', ok: false, n: 'It manages references, but Clarivate owns it.' },
              { t: 'Zotero manages references and is free and open source.', ok: true, n: 'Both conditions are true.' },
              { t: 'Answer: <b>Zotero</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Match each stage with a tool.', say: 'Tap a stage, then its tool. ICT helps most in data collection and data analysis.',
            w: { type: 'match', lt: 'Stage', rt: 'Tool', left: ['Literature search', 'Data collection', 'Quantitative analysis', 'Qualitative analysis', 'Reference management', 'Writing'], right: ['Google Scholar, Scopus, Shodhganga', 'Google Forms, SurveyMonkey', 'SPSS, SAS, Stata, R', 'NVivo, ATLAS.ti, MAXQDA', 'Mendeley, EndNote, Zotero', 'MS Word, LaTeX, Overleaf'] } },
          { kind: 'check', h: 'A researcher posts a survey link on social media and claims the results hold for all adults in India. What is the main flaw?', opts: ['Internet users are a biased sample', 'Answers are recorded automatically', 'Online studies take more time per person than lab studies', 'People answer at a time that suits them'], ans: 0, trap: 2,
            trapWhy: 'Web-based studies take less time per person than laboratory studies. This is an advantage, not a flaw.',
            work: [
              { t: 'Internet users are a biased sample of the population.', ok: true, n: 'People who are not online, or not on that site, cannot answer. So the claim for "all adults" fails.' },
              { t: 'Answers are recorded automatically.', ok: true, n: 'True, but it is an advantage, not a flaw.' },
              { t: 'Online studies take more time per person than lab studies.', ok: false, n: 'They take less time per person.' },
              { t: 'People answer at a time that suits them.', ok: true, n: 'True, but it is an advantage, not a flaw.' },
              { t: 'Answer: <b>internet users are a biased sample</b>.', n: 'It is the only option that is a flaw.' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'ICT helps at almost all stages; it helps most in data collection and analysis. Ethics still applies to analysis.',
            'Analysis: SPSS, SAS, Stata, MINITAB, MATLAB, Excel, Access; open source R, PSPP, JASP. Qualitative: NVivo, ATLAS.ti, MAXQDA.',
            'References: EndNote, Mendeley, Zotero (free), RefWorks, JabRef. Plagiarism: Turnitin, iThenticate, Urkund, DrillBit, Quetext.',
            'Not tools for that job: Scopus is a database; Audacity is audio; Java is a language; MS Word does not analyse data.'] },
        ],
      },
      {
        id: 'metrics', title: 'Research metrics', line: 'Impact factor rates a <em>journal</em>. The h-index rates a <em>researcher</em>.',
        say: 'The Journal Impact Factor shows the quality of a journal. The h-index and the i10-index describe one researcher. Altmetrics count online attention. To find the h-index, always sort the citations first.',
        preview: { type: 'hIndex', sets: [H_SETS[0]] },
        screens: [
          { kind: 'explore', h: 'Find the h-index.', say: 'Sort the papers from high to low. Then move the slider. h is the last rank where the citations are at least the rank.', w: { type: 'hIndex', sets: H_SETS } },
          { kind: 'check', h: 'A researcher\'s eight papers have 6, 21, 2, 9, 14, 5, 7 and 3 citations. What is the h-index?', opts: ['5', '6', '8', '4'], ans: 0, trap: 1,
            trapWhy: '6 is the citation count at rank 5. The h-index is the rank, not the citation count.',
            work: [
              { t: 'Sort from high to low: 21, 14, 9, 7, 6, 5, 3, 2.', n: 'Never test the list before you sort it.' },
              { t: 'Ranks 1–3 have 21, 14 and 9 citations, each ≥ its rank.', ok: true, n: 'The tests pass.' },
              { t: 'Rank 4 has 7 citations. 7 ≥ 4.', ok: true, n: 'The test passes.' },
              { t: 'Rank 5 has 6 citations. 6 ≥ 5.', ok: true, n: 'The test passes.' },
              { t: 'Rank 6 has 5 citations, so it passes: 5 ≥ 6.', ok: false, n: '5 < 6. The test fails, so stop.' },
              { t: 'The last rank that passes is 5.', n: '' },
              { t: 'The h-index is 4.', ok: false, n: 'Rank 5 also passes, so h is more than 4.' },
              { t: 'The h-index is 6.', ok: false, n: '6 is the citation count at rank 5. Rank 6 fails.' },
              { t: 'The h-index is 8.', ok: false, n: '8 is only the number of papers.' },
              { t: 'Answer: <b>h = 5</b>.', n: 'The i10-index is 2 (21 and 14).' },
            ] },
          { kind: 'explore', h: 'Match each metric with its meaning.', say: 'Tap a metric, then its meaning.',
            w: { type: 'match', lt: 'Metric', rt: 'Meaning', left: ['SJR', 'SNIP', 'FWCI', 'Immediacy index', 'g-index', 'CiteScore'], right: ['SCImago Journal Rank: Scopus data; weights citations by the prestige of the citing journal', 'Source Normalised Impact per Paper: corrects for field citation habits (CWTS Leiden)', 'Field-Weighted Citation Impact (Scopus): 1.00 = world average', 'Citations in the same year ÷ items published that year', 'Gives more weight to highly cited papers (Egghe, 2006)', 'Scopus journal metric with a four-year window'] } },
          { kind: 'check', h: 'The Journal Impact Factor of a year counts citations in that year to items published in:', opts: ['The two preceding years', 'The four preceding years', 'The same year only', 'The five preceding years'], ans: 0, trap: 1,
            trapWhy: 'A four-year window belongs to CiteScore, the Scopus journal metric.',
            work: [
              { t: 'The JIF uses the same year only.', ok: false, n: 'That is the immediacy index: citations in the same year ÷ items of that year.' },
              { t: 'The JIF uses the four preceding years.', ok: false, n: 'A four-year window is CiteScore (Scopus).' },
              { t: 'The JIF uses the five preceding years.', ok: false, n: "Eigenfactor and the h5-index use five years. Clarivate's '5-year JIF' is a separate variant. The standard JIF uses two years." },
              { t: 'Impact factor: citations in the year to items of the two preceding years ÷ citable items of those years.', ok: true, n: 'Eugene Garfield; Journal Citation Reports.' },
              { t: 'Answer: <b>the two preceding years</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Impact factor = journal quality, 2-year window. CiteScore = 4 years. Immediacy index = same year.',
            'h-index: sort high to low; last rank where citations ≥ rank. i10 = papers with 10 or more citations.',
            'Scopus metrics: SJR (prestige-weighted), SNIP (field-corrected), FWCI (1.00 = world average).',
            'Against misuse of impact factors: DORA (2012) and the Leiden Manifesto (2015).'] },
        ],
      },
      {
        id: 'ids', title: 'Identifiers, databases and Indian platforms', line: 'A DOI names a <em>document</em>. An ORCID iD names a <em>person</em>.',
        say: 'Identifiers give a permanent name to a paper, a person, a journal or a book. In India, INFLIBNET (Gandhinagar) runs most research platforms, such as Shodhganga and ShodhShuddhi.',
        preview: { type: 'flip', cards: [
          { f: 'DOI', b: 'Digital Object Identifier: one document. The link stays even if the URL changes.' },
          { f: 'ORCID iD', b: 'One person: a 16-digit researcher ID.' },
          { f: 'ISSN', b: 'A serial (journal): 8 digits.' },
          { f: 'ISBN', b: 'A book: 13 digits.' },
        ] },
        screens: [
          { kind: 'explore', h: 'Names, numbers and platforms.', say: 'Say what each one does, then tap the card.', w: { type: 'flip', cards: [
            { f: 'DOI', b: 'Digital Object Identifier: one document. Crossref registers DOIs.' },
            { f: 'ORCID iD', b: 'One person: a 16-digit researcher ID.' },
            { f: 'ISSN / ISBN', b: 'A serial (8 digits) / a book (13 digits).' },
            { f: 'SSCI', b: 'Social Sciences Citation Index (Web of Science, Clarivate).' },
            { f: 'Shodhganga', b: 'Open repository of Indian PhD theses (INFLIBNET).' },
            { f: 'Shodhgangotri', b: 'Repository of synopses of ongoing research.' },
            { f: 'ShodhShuddhi', b: 'Plagiarism software for universities (MoE, from 2019). DrillBit-Extreme from 1 October 2023.' },
            { f: 'Shodh Sindhu', b: 'Consortium for e-journals and databases.' },
            { f: 'ONOS', b: 'One Nation One Subscription: about 13,000 journals from 30 publishers; from 1 January 2025.' },
            { f: 'Vidwan / IRINS', b: 'Expert database / institutional research profiles.' },
            { f: 'arXiv / SSRN', b: 'Preprint servers: physics, maths, computer science / social sciences.' },
            { f: 'ERIC / PsycINFO', b: 'Education (US Department of Education) / psychology (APA).' },
          ] } },
          { kind: 'check', h: 'An ORCID iD identifies:', opts: ['A researcher', 'A journal article', 'A journal (serial)', 'A book'], ans: 0, trap: 1,
            trapWhy: 'A journal article gets a DOI. ORCID is for the person who writes it.',
            work: [
              { t: 'An ORCID iD identifies a journal article.', ok: false, n: 'An article gets a DOI (Digital Object Identifier).' },
              { t: 'An ORCID iD identifies a serial or a book.', ok: false, n: 'A serial gets an ISSN; a book gets an ISBN.' },
              { t: 'An ORCID iD identifies a researcher with a 16-digit ID.', ok: true, n: 'It stays with the person when they change jobs.' },
              { t: 'Answer: <b>a researcher</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Indian research councils on a time line.', say: 'Tap a council to see its year. Social science (ICSSR) came before history (ICHR) and philosophy (ICPR).', w: { type: 'scale', unit: '', lo: '1900', hi: '2030', min: 1900, max: 2030, say: 'Order: ICMR → ICAR → CSIR → ICSSR → ICPR → DBT → SERB → ANRF.', items: [
            { t: 'ICMR', v: 1911, d: 'Started as IRFA in 1911; renamed ICMR in 1949.' },
            { t: 'ICAR', v: 1929, d: 'Agricultural research.' },
            { t: 'CSIR', v: 1942, d: 'Scientific and industrial research.' },
            { t: 'ICSSR', v: 1969, d: 'Social science research. DST came in 1971; ICHR (history) in 1972.' },
            { t: 'ICPR', v: 1977, d: 'Philosophical research.' },
            { t: 'DBT', v: 1986, d: 'Department of Biotechnology.' },
            { t: 'SERB', v: 2008, d: 'Science and Engineering Research Board. ANRF subsumed it.' },
            { t: 'ANRF', v: 2024, d: 'Anusandhan National Research Foundation: ANRF Act 2023; in force from 5 February 2024.' },
          ] } },
          { kind: 'check', h: 'Since 1 October 2023, ShodhShuddhi gives universities which software?', opts: ['DrillBit-Extreme', 'URKUND', 'Turnitin', 'Shodh Sindhu'], ans: 0, trap: 1,
            trapWhy: 'URKUND (later Ouriginal) was the earlier ShodhShuddhi software. DrillBit-Extreme replaced it.',
            work: [
              { t: 'ShodhShuddhi is the MoE plagiarism-detection initiative (from 2019).', n: 'INFLIBNET runs it.' },
              { t: 'ShodhShuddhi still supplies URKUND/Ouriginal.', ok: false, n: 'It was the first software. DrillBit-Extreme replaced it.' },
              { t: 'Shodh Sindhu is plagiarism software.', ok: false, n: 'It is a consortium for e-journals and databases.' },
              { t: 'ShodhShuddhi supplies Turnitin.', ok: false, n: 'Turnitin is a separate commercial service. ShodhShuddhi has never supplied it.' },
              { t: 'From 1 October 2023 the software is DrillBit-Extreme.', ok: true, n: '' },
              { t: 'Answer: <b>DrillBit-Extreme</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'DOI = document (Crossref registers it). ORCID = person (16 digits). ISSN = serial (8). ISBN = book (13).',
            'Indexing: Scopus (Elsevier); Web of Science (Clarivate: SCIE, SSCI, AHCI, ESCI); PubMed; DOAJ; Google Scholar.',
            'INFLIBNET: Shodhganga (theses), Shodhgangotri (synopses), ShodhShuddhi (DrillBit), Shodh Sindhu (e-journals). ONOS from 1 January 2025.',
            'Councils: ICMR 1911, ICAR 1929, CSIR 1942, ICSSR 1969, ICHR 1972, ICPR 1977; ANRF (2024) subsumed SERB.'] },
        ],
      },
      {
        id: 'ethics', title: 'Ethics, participants and misconduct', line: 'Ethics applies at <em>every stage</em>. Misconduct is <em>FFP</em>.',
        say: 'Core values include honesty, objectivity and integrity. The stages most open to ethical problems are data collection, analysis, interpretation and reporting. Research misconduct means fabrication, falsification and plagiarism.',
        preview: { type: 'sort', buckets: ['Good ethics', 'Bad ethics'], ask: 'Is it good or bad ethics?', items: ETH.slice(0, 4) },
        screens: [
          { kind: 'explore', h: 'Good ethics or bad ethics?', say: 'Tap a group for each act. Most rows come from old NTA keys.', w: { type: 'sort', buckets: ['Good ethics', 'Bad ethics'], ask: 'Is it good or bad ethics?', items: ETH } },
          { kind: 'check', h: 'Which of these is NOT research misconduct?', opts: ['Reporting interviews that never took place', 'Changing readings so they fit the hypothesis', 'Copying a published paragraph without credit', 'Finding and correcting an honest error in a calculation'], ans: 3, trap: 1,
            trapWhy: 'A small change can look harmless. But changing readings to fit a hypothesis is falsification.',
            work: [
              { t: 'Research misconduct = FFP: fabrication, falsification, plagiarism.', n: 'Test each act against the three.' },
              { t: 'Reporting interviews that never took place is fabrication.', ok: true, n: 'Made-up data: misconduct.' },
              { t: 'Changing readings so they fit the hypothesis is falsification.', ok: true, n: 'Changed data: misconduct.' },
              { t: 'Copying a published paragraph without credit is plagiarism.', ok: true, n: 'Misconduct.' },
              { t: 'Finding and correcting an honest error is misconduct.', ok: false, n: 'Honest error is not misconduct. Correcting it is good practice.' },
              { t: 'Answer: <b>finding and correcting an honest error in a calculation</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'A participant\'s path through a study.', say: 'Move the slider. Bryman\'s four issues are harm, lack of informed consent, invasion of privacy and deception.', w: { type: 'steps', items: [
            { k: 'Consent', t: 'Informed consent', tag: 'Start', d: 'The person knows the purpose, procedures and risks. They agree freely, with no pressure or undue inducement.' },
            { k: 'Withdraw', t: 'Right to withdraw', tag: 'Any time', d: 'They can leave at any stage without penalty. Consent does not bind them to finish.' },
            { k: 'Privacy', t: 'Anonymity or confidentiality', tag: 'During', d: 'Anonymity: even the researcher cannot link data to a person. Confidentiality: the researcher knows but does not disclose.' },
            { k: 'Deception', t: 'Deception (only if needed)', tag: 'Risk', tagc: 'warn', d: 'Active deception: telling something false on purpose. Passive deception: holding back information. Covert research raises the same issues.' },
            { k: 'Debrief', t: 'Debriefing', tag: 'End', tagc: 'green', d: 'At the END of the study. Dehoaxing tells the truth about the deception. Desensitising removes any distress.' },
          ] } },
          { kind: 'check', h: 'A researcher knows who gave each answer but never reveals it. This is:', opts: ['Confidentiality', 'Anonymity', 'Debriefing', 'Dehoaxing'], ans: 0, trap: 1,
            trapWhy: 'Anonymity means even the researcher cannot link the data to a person. Here the researcher can.',
            work: [
              { t: 'This is anonymity.', ok: false, n: 'In anonymity, even the researcher cannot link data to a person. Here the researcher knows.' },
              { t: 'This is debriefing or dehoaxing.', ok: false, n: 'They happen at the end, to explain the study. They are not about hiding identity.' },
              { t: 'This is confidentiality: the researcher knows the identity but does not disclose it.', ok: true, n: 'This fits.' },
              { t: 'Answer: <b>confidentiality</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Values: honesty, objectivity, integrity, openness, confidentiality. Subjectivity is NOT a value. Thesis format is NOT an ethics issue.',
            'Most vulnerable stages: data collection, analysis, interpretation, reporting. Misconduct = FFP.',
            'Consent: informed, free, can withdraw any time. Debriefing at the end. Covert research = no consent, deception, invasion of privacy.',
            'Codes: BSA and SRA (Bryman), APA, Nuremberg 1947, Helsinki 1964 (revised October 2024), Belmont 1979, ICMR 2017 (earlier: 1980 policy statement, 2000 guidelines). Animals: 3Rs; CCSEA.'] },
        ],
      },
      {
        id: 'ugc', title: 'UGC 2018 rules, RPE and UGC-CARE', line: 'Four levels of similarity, <em>four sets of penalties</em>.',
        say: 'The UGC (Promotion of Academic Integrity and Prevention of Plagiarism in Higher Educational Institutions) Regulations, 2018 set four levels by similarity. They are still in force in November 2026 (check before the exam).',
        preview: { type: 'simLevel', v: 35 },
        screens: [
          { kind: 'explore', h: 'Move the similarity.', say: 'Drag the slider or tap a chip. Watch the level change just after 10, 40 and 60. The check leaves out common knowledge, cited quotations, references and the bibliography.', w: { type: 'simLevel', v: 35 } },
          { kind: 'check', h: 'A PhD thesis shows exactly 40% similarity. Under the UGC 2018 rules, the student must:', opts: ['Submit a revised thesis within six months', 'Wait one year before a revised thesis is accepted', 'Do nothing; there is no penalty', 'Accept cancellation of registration'], ans: 0, trap: 1,
            trapWhy: 'The one-year bar is Level 2, which starts ABOVE 40%. Exactly 40% is still Level 1.',
            work: [
              { t: 'Level 1 is "above 10% to 40%".', n: 'The top edge, 40%, is inside Level 1.' },
              { t: 'Level 2 is "above 40% to 60%".', n: 'It starts just above 40%.' },
              { t: '40% → Level 1.', ok: true, n: '' },
              { t: 'Level 1 penalty for a student: a revised thesis within six months.', ok: true, n: '' },
              { t: 'At 40% there is no penalty.', ok: false, n: 'No penalty is Level 0: up to 10% only.' },
              { t: 'At 40% the student waits one year.', ok: false, n: 'That is Level 2, above 40%.' },
              { t: 'At 40% the registration is cancelled.', ok: false, n: 'That is Level 3, above 60%.' },
              { t: 'Answer: <b>submit a revised thesis within six months</b>.', n: '' },
            ] },
          { kind: 'explore', h: 'Panels, credits and lists.', say: 'Say the fact in your head, then tap the card.', w: { type: 'flip', cards: [
            { f: 'DAIP', b: 'Departmental Academic Integrity Panel: 3 members. Head of department chairs it.' },
            { f: 'IAIP', b: 'Institutional Academic Integrity Panel: 4 members. Pro-VC, Dean or senior academic chairs it.' },
            { f: 'Report time', b: '45 days for each panel: DAIP → IAIP → head of the institution.' },
            { f: 'Zero tolerance', b: 'Core work: abstract, summary, hypothesis, observations, results, conclusions, recommendations.' },
            { f: 'Undertaking / certificate', b: 'The student gives an undertaking. The supervisor must certify the work is plagiarism-free.' },
            { f: 'Suo motu', b: 'Authorities CAN act on plagiarism on their own, without a complaint.' },
            { f: 'RPE', b: 'Research and Publication Ethics: 2 credits, compulsory for PhD scholars since 2019.' },
            { f: 'PhD Regulations 2022', b: 'Coursework of at least 12 credits, with RPE and research methodology.' },
            { f: 'UGC-CARE', b: 'Consortium for Academic and Research Ethics. Its journal list was discontinued on 11 February 2025.' },
            { f: 'Suggestive Parameters', b: 'July 2025: UGC guidance for choosing peer-reviewed journals.' },
          ] } },
          { kind: 'check', h: 'Which statement about UGC-CARE is correct today (late 2026)?', opts: ['UGC discontinued the UGC-CARE list in February 2025', 'Faculty must still publish only in UGC-CARE-listed journals', 'INFLIBNET renews the UGC-CARE list every year', 'UGC-CARE replaced the UGC 2018 plagiarism regulations'], ans: 0, trap: 1,
            trapWhy: 'Many still think the list binds faculty. UGC discontinued it on 11 February 2025.',
            work: [
              { t: 'UGC discontinued the list on 11 February 2025.', ok: true, n: 'A frozen list of 1,474 journals is online for reference only.' },
              { t: 'Faculty must still publish only in UGC-CARE-listed journals.', ok: false, n: 'There is no live list. UGC now gives Suggestive Parameters (July 2025).' },
              { t: 'INFLIBNET renews it each year.', ok: false, n: 'There is nothing to renew.' },
              { t: 'It replaced the 2018 plagiarism rules.', ok: false, n: 'The 2018 regulations are still in force.' },
              { t: 'Answer: <b>UGC discontinued the UGC-CARE list in February 2025</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Level 0 ≤ 10%: none. Level 1 (>10–40%): revise in 6 months. Level 2 (>40–60%): debarred 1 year. Level 3 (>60%): registration cancelled.',
            'Teachers: L1 withdraw; L2 one increment lost, no new student for 2 years; L3 two increments, 3 years. Repeat = next level.',
            'DAIP 3, IAIP 4, 45 days. Student undertaking + supervisor certificate. Suo motu action allowed.',
            'RPE 2 credits (2019). UGC-CARE list discontinued 11 February 2025; Suggestive Parameters July 2025.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'match-tools', title: 'Match list: tools and their use',
        q: lnML('Match List I (software) with List II (use).', ['Zotero', 'NVivo', 'DrillBit', 'SPSS'], ['Quantitative data analysis', 'Plagiarism detection', 'Reference management', 'Qualitative data analysis'], 'Software', 'Use'),
        opts: ['A-III, B-IV, C-II, D-I', 'A-III, B-I, C-II, D-IV', 'A-II, B-I, C-III, D-IV', 'A-IV, B-III, C-II, D-I'], ans: 0, trap: 1,
        trapWhy: 'This option swaps NVivo and SPSS. NVivo codes text (qualitative); SPSS runs statistics (quantitative).',
        steps: [
          { h: 'Fix the pair you are surest of', work: [
            { t: 'SPSS analyses quantitative data.', ok: true, n: 'So D-I.' },
            { t: 'Cross out every option with D-IV.', n: 'Two options go.' },
          ] },
          { h: 'Check where the two options left differ', work: [
            { t: 'Both options left have C-II and D-I.', n: 'They differ only in A and B.' },
            { t: 'Zotero manages references.', ok: true, n: 'So A-III. The option with A-IV goes.' },
            { t: 'NVivo analyses qualitative data (B-IV).', ok: true, n: 'This confirms the option.' },
            { t: 'DrillBit detects plagiarism (C-II).', ok: true, n: 'ShodhShuddhi uses it.' },
            { t: 'Answer: <b>A-III, B-IV, C-II, D-I</b>.', n: '' },
          ], w: { type: 'match', lt: 'Software', rt: 'Use', left: ['Zotero', 'NVivo', 'DrillBit', 'SPSS'], right: ['Reference management', 'Qualitative data analysis', 'Plagiarism detection', 'Quantitative data analysis'] } },
        ],
        idea: 'Fix one sure pair, cross out, then decide only the pairs where the options differ.',
        shortcut: 'SPSS → numbers; NVivo → words; Zotero → references; DrillBit → copying',
        trapNote: 'Two analysis tools in one list are easy to swap. Ask: numbers or words?',
      },
      {
        id: 'sequence-codes', title: 'Sequence: codes of ethics in time',
        q: lnST('Arrange these codes of research ethics in the order they first appeared, earliest first:', ['Belmont Report', 'Nuremberg Code', 'UGC Good Academic Research Practices', 'Declaration of Helsinki', 'Singapore Statement on Research Integrity']),
        opts: ['B, D, A, E, C', 'B, A, E, C, D', 'B, D, A, C, E', 'D, B, A, E, C'], ans: 0, trap: 1,
        trapWhy: 'Helsinki was revised in October 2024, but it first came in 1964. The order uses the first date.',
        steps: [
          { h: 'Fix the two ends', work: [
            { t: 'Nuremberg Code (B): 1947.', ok: true, n: 'It came after the Second World War. It is the earliest.' },
            { t: 'Cross out the option that starts with D.', n: '' },
            { t: 'UGC Good Academic Research Practices (C): September 2020.', ok: true, n: 'The latest. Cross out options that do not end with C.' },
            { t: 'Two options go: the one ending in D and the one ending in E.', n: 'Only one option is left.' },
          ] },
          { h: 'Confirm the middle', work: [
            { t: 'Declaration of Helsinki (D): 1964.', n: 'World Medical Association.' },
            { t: 'Belmont Report (A): 1979.', n: 'USA: respect for persons, beneficence, justice.' },
            { t: 'Singapore Statement (E): 2010.', n: '' },
            { t: 'Order: B, D, A, E, C.', ok: true, n: '1947 → 1964 → 1979 → 2010 → 2020.' },
            { t: 'Answer: <b>B, D, A, E, C</b>.', n: '' },
          ], w: { type: 'scale', unit: '', lo: '1940', hi: '2025', min: 1940, max: 2025, items: [
            { t: 'Nuremberg', v: 1947, d: 'Voluntary consent is "absolutely essential".' },
            { t: 'Helsinki', v: 1964, d: 'World Medical Association. Latest revision October 2024.' },
            { t: 'Belmont', v: 1979, d: 'Respect for persons, beneficence, justice.' },
            { t: 'Singapore', v: 2010, d: 'Honesty, accountability, professional courtesy and fairness, good stewardship.' },
            { t: 'UGC GARP', v: 2020, d: 'UGC Good Academic Research Practices: an Office of Research Integrity in each institution.' },
          ] } },
        ],
        idea: 'Fix the earliest and the latest. In most sequence questions that leaves one option.',
        shortcut: 'Nuremberg 1947 → Helsinki 1964 → Belmont 1979 → Singapore 2010 → UGC GARP 2020',
        trapNote: 'Helsinki was revised in 2024, but it first came in 1964. Use the year each code first came out.',
      },
      {
        id: 'assertion', title: 'Assertion and reason: metrics',
        q: 'Assertion (A): A researcher with 40 published papers can have an h-index of only 3.<br>Reason (R): The h-index counts only papers with 10 or more citations.',
        opts: AR, ans: 2, trap: 0,
        trapWhy: 'R describes the i10-index, not the h-index. R is false, so it cannot explain A.',
        steps: [
          { h: 'Test A alone', work: [
            { t: 'h = 3 means: the top 3 papers have at least 3 citations each, and the 4th has fewer than 4.', n: 'The number of papers does not set h.' },
            { t: 'If 3 papers have at least 3 citations each and the other 37 have 3 or fewer, h = 3.', ok: true, n: 'So A is true.' },
          ] },
          { h: 'Test R alone', work: [
            { t: 'R: the h-index counts only papers with 10 or more citations.', ok: false, n: 'That is the i10-index (Google Scholar).' },
            { t: 'The h-index uses all papers: h papers with at least h citations each.', n: 'Hirsch, 2005.' },
          ] },
          { h: 'Choose', work: [
            { t: 'R is false, so both "Both A and R are true" options go.', n: 'You do not need the "because" test.' },
            { t: 'A is true, so "A is false, but R is true" goes.', n: '' },
            { t: 'Answer: <b>A is true, but R is false</b>.', n: '' },
          ] },
        ],
        idea: 'Test A, then R, each on its own. If R is false, stop: it cannot explain anything.',
        shortcut: 'A true? → R true? → only then: A because R?',
        trapNote: 'R often borrows the definition of a neighbour (here the i10-index). Check that the name and the definition match.',
      },
      {
        id: 'statements', title: 'Which statements are correct? UGC 2018',
        q: lnST('Under the UGC 2018 plagiarism regulations, which statements are correct?', ['Each panel reports within 45 days.', 'References and the bibliography are left out of the similarity count.', 'A repeat offence draws the same level\'s penalty again.', 'The head of the department chairs the IAIP.', 'Zero tolerance applies to core work such as results and conclusions.']),
        opts: ['A, B and E only', 'A, B, C and E only', 'B, D and E only', 'A, C and D only'], ans: 0, trap: 1,
        trapWhy: 'C is false. A repeat offence draws the penalty of the next higher level, not the same level.',
        steps: [
          { h: 'Find the false statements', work: [
            { t: 'C: a repeat offence draws the same level\'s penalty again.', ok: false, n: 'Repeat plagiarism draws the penalty of the next higher level.' },
            { t: 'Cross out every option with C.', n: '"A, B, C and E only" and "A, C and D only" go.' },
            { t: 'D: the head of the department chairs the IAIP.', ok: false, n: 'The head of the department chairs the DAIP. A Pro-VC, Dean or senior academic chairs the IAIP.' },
            { t: 'Cross out the option with D.', n: '"B, D and E only" goes.' },
          ] },
          { h: 'Confirm what is left', work: [
            { t: 'A: each panel reports within 45 days.', ok: true, n: 'DAIP to IAIP, then IAIP to the head of the institution.' },
            { t: 'B: references and the bibliography are left out of the count.', ok: true, n: 'So are common knowledge and cited quotations.' },
            { t: 'E: zero tolerance applies to core work.', ok: true, n: 'Abstract, hypothesis, results, conclusions, recommendations.' },
            { t: 'Answer: <b>A, B and E only</b>.', n: '' },
          ] },
        ],
        idea: 'Find one false statement first. It crosses out every option that contains it.',
        shortcut: '1 false statement → cross out every option that has it',
        trapNote: 'Repeat → next level up. Head of department → DAIP. Pro-VC, Dean or senior academic → IAIP.',
      },
      {
        id: 'withdraw', title: 'Apply the rule: the right to withdraw',
        q: 'A participant signed the consent form and finished 2 of 5 sessions. She now wants to leave. The researcher must:',
        opts: ['Let her leave without penalty', 'Ask her to finish, because she signed', 'Let her leave but name her as a drop-out in the report', 'Keep her data and stop her payment for the sessions she did'], ans: 0, trap: 1,
        trapWhy: 'A signature is not a contract to finish. Consent does not bind a person to complete the study.',
        steps: [
          { h: 'State the rule', work: [
            { t: 'Informed consent includes the right to withdraw at any stage without penalty.', ok: true, n: 'This is the test for every option.' },
          ] },
          { h: 'Test each option against the rule', work: [
            { t: 'She must finish, because she signed.', ok: false, n: 'Consent does not bind a person to finish.' },
            { t: 'Naming her in the report as a drop-out is acceptable.', ok: false, n: 'It breaks confidentiality. Consent does not waive confidentiality.' },
            { t: 'Stopping her payment for the sessions she did is acceptable.', ok: false, n: 'A loss for leaving is a penalty.' },
            { t: 'She can leave without penalty.', ok: true, n: 'This follows the rule.' },
            { t: 'Answer: <b>let her leave without penalty</b>.', n: '' },
          ] },
        ],
        idea: 'State the rule first. Then test each action against it: "withdraw at any stage, without penalty".',
        shortcut: 'Informed + free + can leave without penalty = consent',
        trapNote: 'Any loss for leaving is a penalty. Naming a participant also breaks confidentiality.',
      },
    ],
    practice: [
      { ref: 'p1-2012-12-I-q049', trap: 1, trapWhy: 'The h-index describes one researcher, not a journal.', work: [
        { t: 'The h-index, g-index and i10-index measure the quality of a journal.', ok: false, n: 'They count one researcher\'s papers.' },
        { t: 'Impact factor: citations to a journal\'s items of the two preceding years.', ok: true, n: 'It indicates journal quality.' },
        { t: 'Answer: <b>Impact factor</b>.', n: '' },
      ] },
      { ref: 'p1-2013-06-I-q059', trap: 2, trapWhy: 'Trimming outliers can look technical, but doing it without stated reasons hides a change to the data.', work: [
        { t: 'Publishing one paper twice without telling the editors is good ethics.', ok: false, n: 'Duplicate publication is bad ethics.' },
        { t: 'Trimming outliers with no reasons given is good ethics.', ok: false, n: 'It hides a change to the data.' },
        { t: 'Adding a colleague who did not contribute is good ethics.', ok: false, n: 'Gift authorship is bad ethics.' },
        { t: 'A literature review that credits others\' work is good ethics.', ok: true, n: '' },
        { t: 'Answer: <b>the literature review that acknowledges others</b>.', n: '' },
      ] },
      { ref: 'p1-2015-12-I-q012', trap: 3, trapWhy: 'Data sharing sounds technical, but data-sharing policy is part of research ethics.', work: [
        { t: 'Copyright is an area of research ethics.', ok: true, n: 'Respect for intellectual property.' },
        { t: 'Patenting policy is an area of research ethics.', ok: true, n: '' },
        { t: 'Data-sharing policy is an area of research ethics.', ok: true, n: 'Openness.' },
        { t: 'Thesis format is an area of research ethics.', ok: false, n: 'It is a matter of presentation.' },
        { t: 'Answer: <b>thesis format</b>.', n: '' },
      ] },
      { ref: 'p1-2012-06-I-q054', trap: 3, trapWhy: 'Objectivity is a core research value. Its opposite, subjectivity, is the odd one.', work: [
        { t: 'Honesty, integrity, objectivity are core values.', ok: true, n: 'Research ethics includes them, so none of them is the answer.' },
        { t: 'Subjectivity is an ethical value.', ok: false, n: 'It lets personal feeling shape results.' },
        { t: 'Answer: <b>Subjectivity</b>.', n: '' },
      ] },
      { q: 'A researcher has six papers with 25, 10, 9, 14, 3 and 11 citations. What is the i10-index?', opts: ['4', '3', '5', '6'], ans: 0, trap: 1,
        trapWhy: '3 leaves out the paper with exactly 10 citations. The i10-index counts papers with AT LEAST 10.',
        work: [
          { t: 'i10-index = number of papers with 10 or more citations.', n: 'Google Scholar.' },
          { t: '25 ✓, 10 ✓, 9 ✗, 14 ✓, 3 ✗, 11 ✓.', n: '10 counts, because 10 ≥ 10.' },
          { t: 'Count: 4 papers.', ok: true, n: '' },
          { t: 'The i10-index is 3.', ok: false, n: 'That leaves out the paper with exactly 10 citations.' },
          { t: 'The i10-index is 5.', ok: false, n: '5 is the h-index of this list (sorted: 25, 14, 11, 10, 9, 3).' },
          { t: 'The i10-index is 6.', ok: false, n: 'That counts every paper, even 9 and 3.' },
          { t: 'Answer: <b>4</b>.', n: '' },
        ] },
      { q: 'Which INFLIBNET platform is an open repository of Indian PhD theses?', opts: ['Shodhganga', 'Shodhgangotri', 'ShodhShuddhi', 'Shodh Sindhu'], ans: 0, trap: 1,
        trapWhy: 'Shodhgangotri holds synopses of ongoing research, not finished theses.',
        work: [
          { t: 'Shodhgangotri holds finished PhD theses.', ok: false, n: 'It holds synopses of ongoing research.' },
          { t: 'ShodhShuddhi holds PhD theses.', ok: false, n: 'It detects plagiarism.' },
          { t: 'Shodh Sindhu holds PhD theses.', ok: false, n: 'It is an e-journals consortium.' },
          { t: 'Shodhganga holds Indian PhD theses.', ok: true, n: 'Universities must send it an electronic copy (a UGC 2018 rule).' },
          { t: 'Answer: <b>Shodhganga</b>.', n: '' },
        ] },
      { q: 'A researcher sees the results first, then writes a hypothesis to fit them and reports it as if it came before the study. This is:', opts: ['HARKing', 'p-hacking', 'Salami slicing', 'Ghost authorship'], ans: 0, trap: 1,
        trapWhy: 'p-hacking changes the analysis until p < 0.05. Here the hypothesis changes, not the analysis.',
        work: [
          { t: 'This is p-hacking.', ok: false, n: 'p-hacking means analysing data many ways until p < 0.05.' },
          { t: 'This is salami slicing.', ok: false, n: 'Salami slicing cuts one study into many thin papers.' },
          { t: 'This is ghost authorship.', ok: false, n: 'In ghost authorship a real contributor is not named.' },
          { t: 'This is HARKing: Hypothesising After the Results are Known.', ok: true, n: 'Norbert Kerr, 1998.' },
          { t: 'Answer: <b>HARKing</b>.', n: '' },
        ] },
      { html: true, q: lnML('Match List I (code or body) with List II (key point).', ['Nuremberg Code', 'Belmont Report', 'COPE', 'British Sociological Association'], ['Guidance and flowcharts for journal editors', 'Statement of Ethical Practice', 'Voluntary consent is "absolutely essential"', 'Respect for persons, beneficence, justice'], 'Code or body', 'Key point'),
        opts: ['A-III, B-IV, C-I, D-II', 'A-IV, B-III, C-I, D-II', 'A-III, B-IV, C-II, D-I', 'A-I, B-IV, C-III, D-II'], ans: 0, trap: 1,
        trapWhy: 'This option swaps Nuremberg and Belmont. Nuremberg (1947) stressed voluntary consent; Belmont (1979) gave the three principles.',
        work: [
          { t: 'COPE (UK, 1997) guides editors with flowcharts (C-I).', ok: true, n: 'Cross out the options with C-II and C-III.' },
          { t: 'Nuremberg Code: voluntary consent is "absolutely essential" (A-III).', ok: true, n: 'Cross out the option with A-IV.' },
          { t: 'Belmont Report: respect for persons, beneficence, justice (B-IV).', ok: true, n: '' },
          { t: 'BSA: Statement of Ethical Practice (D-II).', ok: true, n: 'Bryman names the BSA and SRA codes.' },
          { t: 'Answer: <b>A-III, B-IV, C-I, D-II</b>.', n: '' },
        ] },
      { q: 'A university teacher\'s research paper shows 64% similarity. Under the UGC 2018 rules, the penalty is:', opts: ['Withdraw the paper; two successive annual increments denied; no new research student for 3 years', 'Withdraw the paper; one annual increment denied; no new research student for 2 years', 'Registration for the programme is cancelled', 'Only withdraw the paper'], ans: 0, trap: 1,
        trapWhy: 'One increment and 2 years is Level 2 (above 40% to 60%). 64% is above 60%, so it is Level 3.',
        work: [
          { t: '64% is above 60% → Level 3.', ok: true, n: '' },
          { t: 'The penalty is only to withdraw the paper.', ok: false, n: 'That is Level 1 for teachers.' },
          { t: 'The penalty is one increment and no new student for 2 years.', ok: false, n: 'That is Level 2.' },
          { t: 'The penalty is cancelled registration.', ok: false, n: 'That is Level 3 for a student. A teacher has no registration to cancel.' },
          { t: 'Answer: <b>two successive increments denied; no new research student for 3 years</b>.', n: '' },
        ] },
      { q: 'Under the ICMJE criteria, who qualifies as an author of a paper?', opts: ['A person who meets all four criteria', 'A person who made a substantial contribution, even without final approval', 'A senior colleague who only gave laboratory space', 'An AI tool that drafted much of the text'], ans: 0, trap: 1,
        trapWhy: 'A substantial contribution is only one of the four criteria. ICMJE needs all four.',
        work: [
          { t: 'ICMJE criteria: substantial contribution; drafting or critical review; final approval; accountability.', n: 'All four are needed.' },
          { t: 'A contributor without final approval qualifies.', ok: false, n: 'One criterion is missing.' },
          { t: 'A colleague who only gave laboratory space qualifies.', ok: false, n: 'That earns an acknowledgement, not authorship. Naming them is gift authorship.' },
          { t: 'An AI tool qualifies.', ok: false, n: 'AI tools cannot be authors: they cannot be accountable.' },
          { t: 'Answer: <b>a person who meets all four criteria</b>.', n: '' },
        ] },
      { q: 'In animal research, the "3Rs" stand for:', opts: ['Replacement, reduction, refinement', 'Respect, reduction, refinement', 'Replacement, review, reporting', 'Reduction, regulation, reporting'], ans: 0, trap: 1,
        trapWhy: '"Respect" is a general ethics value (respect for persons). The first R is replacement: use other methods instead of animals.',
        work: [
          { t: 'Replacement: use non-animal methods where you can.', ok: true, n: '' },
          { t: 'Reduction: use fewer animals.', ok: true, n: '' },
          { t: 'Refinement: reduce pain and distress.', ok: true, n: '' },
          { t: 'Respect, review, regulation and reporting are among the 3Rs.', ok: false, n: 'None of them is one of the 3Rs. So every option with one of them goes.' },
          'In India, CCSEA (formerly CPCSEA, renamed 6 January 2023) controls animal experiments.',
          { t: 'Answer: <b>replacement, reduction, refinement</b>.', n: '' },
        ] },
      { q: 'Which statement about predatory journals is correct?', opts: ['They put self-interest above scholarship and solicit authors aggressively', '"Think. Check. Submit." is a list of predatory journals', 'Jeffrey Beall still updates his list of them every year', 'They follow best editorial practice but charge high fees'], ans: 0, trap: 1,
        trapWhy: '"Think. Check. Submit." is a checklist campaign that helps authors judge a journal. It does not list journals.',
        work: [
          { t: 'Definition (Nature, 2019): self-interest over scholarship; misleading information; poor editorial practice; no transparency; aggressive solicitation.', ok: true, n: '' },
          { t: '"Think. Check. Submit." is a list of predatory journals.', ok: false, n: 'It is a checklist campaign, not a list.' },
          { t: 'Beall still updates his list.', ok: false, n: 'Beall coined the term in 2010; his list closed in January 2017.' },
          { t: 'They follow best editorial practice.', ok: false, n: 'Deviation from best practice is part of the definition.' },
          { t: 'Answer: <b>they put self-interest above scholarship and solicit authors aggressively</b>.', n: '' },
        ] },
    ],
    sheet: [
      ['Tools', 'Analysis: SPSS, SAS, Stata, MINITAB, Excel, Access; open source R. Qualitative: NVivo, ATLAS.ti. References: EndNote, Mendeley, Zotero (free). Plagiarism: Turnitin, iThenticate, Urkund, DrillBit, Quetext.'],
      ['Not tools', 'Scopus = database, not a plagiarism checker. MS Word, PowerPoint, iThenticate do not analyse data. Audacity = audio. Java = language.'],
      ['Online', 'ICT helps most in data collection and analysis. Web studies: automatic recording, convenience, reach, less time. Problem: internet users are a biased sample.'],
      ['Metrics', 'Impact factor = journal quality, 2 preceding years (Garfield). h-index: sort, last rank with citations ≥ rank (Hirsch 2005). i10 = papers ≥ 10. CiteScore 4 years. Altmetrics = online attention.'],
      ['IDs', 'DOI = document (Crossref). ORCID = person (16 digits). ISSN = serial (8). ISBN = book (13). SSCI = Social Sciences Citation Index.'],
      ['India', 'INFLIBNET: Shodhganga (theses), Shodhgangotri (synopses), ShodhShuddhi (DrillBit from 1 Oct 2023), Shodh Sindhu. ONOS from 1 Jan 2025. ANRF (2024) subsumed SERB.'],
      ['Ethics', 'Honesty, objectivity, integrity (not subjectivity). Every stage; most vulnerable: collection, analysis, interpretation, reporting. Thesis format is not an ethics issue.'],
      ['Participants', 'Consent: informed, free, withdraw any time. Anonymity (no one can link) vs confidentiality (known, not disclosed). Debriefing at the end. Active deception = false on purpose.'],
      ['Misconduct', 'FFP: fabrication, falsification, plagiarism (not honest error). HARKing, p-hacking, salami slicing, gift and ghost authorship. Predatory ≠ open access.'],
      ['UGC 2018', '≤10% none; >10–40% revise in 6 months; >40–60% debarred 1 year (teacher: 1 increment, 2 years); >60% cancelled (2 increments, 3 years). DAIP 3, IAIP 4, 45 days. RPE 2 credits (2019). UGC-CARE list ended 11 Feb 2025.'],
    ],
  });
})();
