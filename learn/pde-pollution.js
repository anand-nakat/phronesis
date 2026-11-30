/* Learn chapter: Air, water, soil and noise pollution (Unit 9) */
(() => {
  const AR = [
    'Both A and R are true, and R is the correct explanation of A',
    'Both A and R are true, but R is NOT the correct explanation of A',
    'A is true, but R is false',
    'A is false, but R is true',
  ];

  /* pdeDb: a rise in decibels and the matching rise in sound intensity (ratio = 10^(rise/10)). */
  LW.pdeDb = function (root, o) {
    const base = o.base ?? 50, max = o.max ?? 40;
    let d = o.d ?? 10;
    const f = (x) => (x >= 100 ? Math.round(x).toLocaleString('en-US') : x >= 10 ? String(Math.round(x)) : String(Math.round(x * 10) / 10));
    root.innerHTML = `<div class="ln-db"><div class="ln-seg">${[3, 10, 20, 30].map((v) => `<button type="button" data-v="${v}">+${v} dB</button>`).join('')}</div>
      <input class="ln-slider" type="range" min="0" max="${max}" value="${d}" aria-label="Rise in decibels"><div class="ln-db-out"></div></div>`;
    const out = root.querySelector('.ln-db-out'), sl = root.querySelector('input');
    const draw = () => {
      const r = 10 ** (d / 10), tens = Math.floor(d / 10), rest = d % 10;
      const parts = [...Array(tens)].map(() => '× 10');
      if (rest && tens) parts.push(`× ${f(10 ** (rest / 10))}`);
      root.querySelectorAll('[data-v]').forEach((b) => b.classList.toggle('on', +b.dataset.v === d));
      out.innerHTML = `<div class="ln-formula big">${base} dB → ${base + d} dB: intensity × <b>${f(r)}</b></div>
        <div class="ln-formula">Rise = ${d} dB. Ratio = 10<sup>${d}/10</sup> ${rest ? '≈' : '='} ${f(r)}${parts.length > 1 ? `<br>Step by step: ${parts.join(' ')}` : ''}</div>
        <p class="ln-res">${d === 0 ? 'Move the slider or tap a button.' : d === 10 ? 'A rise of 10 dB multiplies the intensity by 10. This is the basic step of the scale.' : !rest ? `Not ${d} times. Each 10 dB adds one zero, so +${d} dB gives <b>${f(r)} times</b> the intensity.` : d === 3 ? '+3 dB about doubles the intensity.' : 'The scale is logarithmic. Each full 10 dB is one more × 10.'}</p>`;
    };
    root.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { d = +b.dataset.v; sl.value = d; draw(); }));
    sl.oninput = (e) => { d = +e.target.value; draw(); };
    draw();
  };

  const airSort = [
    { t: 'Carbon monoxide from an exhaust pipe', b: 0, why: 'It leaves the exhaust as CO. Nothing has to react first.' },
    { t: 'Sulphur dioxide from a coal power plant', b: 0, why: 'The chimney emits SO₂ directly.' },
    { t: 'Hydrocarbons from unburnt petrol', b: 0, why: 'They leave the exhaust as they are.' },
    { t: 'Ozone near the ground', b: 1, why: 'NOx and hydrocarbons react in sunlight to form it. No source emits it directly.' },
    { t: 'PAN (peroxyacetyl nitrate)', b: 1, why: 'It forms in photochemical smog.' },
    { t: 'Nitric acid', b: 1, why: 'NO₂ reacts in the air and makes HNO₃.' },
    { t: 'Soot', b: 0, why: 'Burning releases it directly.' },
    { t: 'Aldehydes in smog', b: 1, why: 'They form in smog by chemical reactions.' },
    { t: 'Lead from old leaded petrol', b: 0, why: 'The exhaust released it directly.' },
  ];
  const smogSort = [
    { t: 'SO₂ and soot from coal', b: 0, why: 'Classical (London) smog comes from coal smoke.' },
    { t: 'NOx, hydrocarbons and sunlight', b: 1, why: 'Traffic gases react in sunlight.' },
    { t: 'Cool, damp, foggy winter', b: 0, why: 'London smog needs fog and an inversion.' },
    { t: 'Warm, sunny, dry weather', b: 1, why: 'Sunlight drives the photochemical reactions.' },
    { t: 'Reducing chemistry', b: 0, why: 'London smog is reducing.' },
    { t: 'Oxidising; makes O₃, PAN and aldehydes', b: 1, why: 'Photochemical smog is oxidising.' },
    { t: 'Sulphuric acid droplets', b: 0, why: 'They come from the SO₂ in coal smoke.' },
    { t: 'Los Angeles, from the 1940s', b: 1, why: 'The classic city of photochemical smog.' },
    { t: 'London, December 1952', b: 0, why: 'The Great Smog: classical smog.' },
  ];
  const waterSort = [
    { t: 'Dissolved oxygen of 5–8 mg/L', b: 0, why: 'This is healthy water.' },
    { t: 'Dissolved oxygen below 4 mg/L', b: 1, why: 'Fish suffer below about 4 mg/L.' },
    { t: 'Fast, splashing mountain stream', b: 0, why: 'Turbulent water mixes in air, so it is rich in DO.' },
    { t: 'Many coliform bacteria', b: 1, why: 'Coliforms live in intestines. They show faecal contamination.' },
    { t: 'Smell of H₂S and ammonia', b: 1, why: 'Anaerobic bacteria make these gases when BOD is very high.' },
    { t: 'High turbidity (many NTU)', b: 1, why: 'Cloudy water carries suspended matter.' },
    { t: 'Oligotrophic lake: few nutrients, clear water', b: 0, why: 'Low nutrients, low productivity, rich in oxygen.' },
    { t: 'Eutrophic lake with an algal bloom', b: 1, why: 'Too many nutrients. The oxygen will fall.' },
  ];
  const sewSteps = [
    { k: 'Screen', t: 'Screen chamber (preliminary)', d: 'Removes large floating objects: plastic, polythene, rags, sticks.', tag: 'Physical' },
    { k: 'Grit', t: 'Grit chamber (preliminary)', d: 'Removes small, heavy solids such as sand and grit.', tag: 'Physical' },
    { k: 'Primary', t: 'Primary treatment', d: 'Sedimentation. Settleable and large suspended solids sink.', tag: 'Physical' },
    { k: 'Secondary', t: 'Secondary treatment', d: 'Microbes remove colloidal and dissolved organic matter (BOD). Activated sludge, trickling filter, oxidation ponds.', tag: 'Biological', tagc: 'green' },
    { k: 'Tertiary', t: 'Tertiary (advanced) treatment', d: 'Removes nitrogen and phosphorus compounds, remaining solids and pathogens. Chemical precipitation, activated carbon, filtration, disinfection.', tag: 'Chemical', tagc: 'warn' },
  ];
  const noiseMatch = { lt: 'Zone or index', rt: 'Limit or meaning', left: ['Industrial zone', 'Commercial zone', 'Residential zone', 'Silence zone', 'L₁₀', 'L₉₀'], right: ['75 dB(A) by day, 70 at night', '65 dB(A) by day, 55 at night', '55 dB(A) by day, 45 at night', '50 dB(A) by day, 40 at night', 'Peak, intrusive noise (exceeded 10% of the time)', 'Background noise (exceeded 90% of the time)'] };

  learnAdd({
    id: 'pde-pollution', title: "Air, water, soil and noise pollution", minutes: 35,
    blurb: "Pollutants, standards and treatment for air, water, soil and noise.",
    notes: { file: '08-people-development-environment', sections: ["3.1 Air pollution", "3.2 Water pollution and treatment", "3.3 Soil and soil pollution", "3.4 Noise pollution"] },
    ideas: [
      {
        id: 'air-kinds', title: 'Kinds of air pollutants', line: 'Some pollutants <em>leave the source</em>. Others <em>form in the air</em>.',
        say: 'A primary pollutant comes directly from a source. A secondary pollutant forms in the air by chemical reactions. Each key gas also has one fact that NTA tests again and again.',
        preview: { type: 'sort', buckets: ['Primary', 'Secondary'], ask: 'Emitted directly, or formed in the air?', items: airSort.slice(0, 4) },
        screens: [
          { kind: 'explore', h: 'Primary or secondary?', say: 'Tap a group for each pollutant. Ask: does a chimney or exhaust pipe release it as it is?', w: { type: 'sort', buckets: ['Primary', 'Secondary'], ask: 'Emitted directly, or formed in the air?', items: airSort } },
          { kind: 'explore', h: 'One fact for each gas.', say: 'Tap a gas, then its fact. "Criteria pollutants" are the six common pollutants with health-based standards (US EPA): O₃, PM, CO, Pb, SO₂ and NO₂.',
            w: { type: 'match', lt: 'Gas', rt: 'Key fact', left: ['NOx', 'N₂O', 'O₃', 'CO', 'SO₂', 'CFCs'], right: ['Only NO and NO₂', 'Laughing gas; a greenhouse gas, but not a criteria pollutant', 'Both a criteria pollutant and a greenhouse gas', 'Incomplete combustion, mainly in vehicles', 'Man-made emissions exceed natural ones', 'Made only by industry: cooling, foam, aerosol sprays'] } },
          { kind: 'check', h: 'Which of these is NOT one of the six criteria air pollutants?', opts: ['Methane (CH₄)', 'Lead (Pb)', 'Carbon monoxide (CO)', 'Particulate matter (PM)'], ans: 0, trap: 1,
            trapWhy: 'Lead is a metal, so it may not look like an air pollutant. But it is one of the six criteria pollutants.',
            work: [
              { t: 'The six criteria pollutants: O₃, PM, CO, Pb, SO₂, NO₂.', n: 'Check each option against this list.' },
              { t: 'Lead (Pb) is on the criteria list.', ok: true, n: 'So it goes.' },
              { t: 'Carbon monoxide is on the criteria list.', ok: true, n: 'So it goes.' },
              { t: 'Particulate matter is on the criteria list.', ok: true, n: 'So it goes.' },
              { t: 'Methane is on the criteria list.', ok: false, n: 'It is not. Methane is a greenhouse gas.' },
              { t: 'Answer: <b>methane</b>.', n: '' },
            ] },
          { kind: 'check', h: 'Which statement about sulphur dioxide (SO₂) is correct?', opts: ['It is a primary pollutant, and it forms sulphuric acid droplets in the air', 'It is a secondary pollutant that forms from sulphuric acid droplets', 'It is the main ingredient of photochemical smog', 'It is not one of the six criteria pollutants'], ans: 0, trap: 1,
            trapWhy: 'SO₂ and the acid droplets are linked, but the arrow goes the other way. SO₂ leaves the chimney first. The droplets form from it later.',
            work: [
              { t: 'Coal plants and smelters emit SO₂ directly.', ok: true, n: 'So SO₂ is a primary pollutant.' },
              { t: 'SO₂ forms from sulphuric acid droplets.', ok: false, n: 'SO₂ reacts in the air and makes the droplets. The droplets are secondary.' },
              { t: 'SO₂ is the main ingredient of photochemical smog.', ok: false, n: 'Photochemical smog needs NOx, hydrocarbons and sunlight. SO₂ marks London smog.' },
              { t: 'SO₂ is not a criteria pollutant.', ok: false, n: 'It is one of the six.' },
              { t: 'Answer: <b>it is a primary pollutant, and it forms sulphuric acid droplets in the air</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Primary: CO, SO₂, NO, soot, fly ash, lead. Secondary: tropospheric O₃, PAN, H₂SO₄ droplets, nitric acid, aldehydes.',
            'NOx = NO + NO₂ only. N₂O = laughing gas, GHG, not criteria, no acid rain. O₃ = criteria and GHG.',
            'Sources: CO, NOx and ozone precursors from transport. CFCs only from industry. Methane: wetlands (largest natural source). Dioxins: burning PVC.',
            'Indian standards (2009): 12 pollutants. 24 h: lead 1 < PM₁₀ 100 < ammonia 400 µg/m³. SPM 200 is the older (1994) limit.'] },
        ],
      },
      {
        id: 'smog', title: 'Smog, particles and acid rain', line: 'Coal and fog make <em>London smog</em>. Cars and sun make <em>photochemical smog</em>.',
        say: 'Two kinds of smog have opposite recipes. Particles are graded by size: the smaller they are, the deeper they go into the lungs. Rain is acidic even when the air is clean.',
        preview: { type: 'sort', buckets: ['London smog', 'Photochemical'], ask: 'Which smog does it describe?', items: smogSort.slice(0, 4) },
        screens: [
          { kind: 'explore', h: 'Two kinds of smog.', say: 'Sort each feature. Memory aid: London = coal and fog. Los Angeles = cars and sun.', w: { type: 'sort', buckets: ['London smog', 'Photochemical'], ask: 'Which smog does it describe?', items: smogSort } },
          { kind: 'explore', h: 'Particles, rain and control.', say: 'Each card holds one fact that NTA tests. Cards with a number (pH, size, count) are the usual traps.', w: { type: 'flip', cards: [
            { f: 'PAN', b: 'Peroxyacetyl nitrate. A secondary pollutant in photochemical smog. It irritates the eyes.' },
            { f: 'Temperature inversion', b: 'Temperature rises with height in a layer. Cold air stays under warm air, so pollutants are trapped.' },
            { f: 'Pure rain', b: 'pH about 5.6, not 7. CO₂ dissolves and forms carbonic acid.' },
            { f: 'Acid rain', b: 'pH below 5.6. SO₂ and NO₂ form H₂SO₄ and HNO₃. It falls downwind, even far away.' },
            { f: 'Acid rain and soil', b: 'It washes away nutrients (Ca, Mg). It also dissolves toxic aluminium and mercury.' },
            { f: 'PM₂.₅', b: 'Fine particles up to 2.5 µm. They reach deep into the lungs: the biggest health risk.' },
            { f: 'PM₁₀ vs TSP', b: 'PM₁₀ is preferred, because smaller particles predict health effects better.' },
            { f: 'Finest aerosol mode', b: 'Nucleation (< 0.01 µm) < Aitken < accumulation < coarse (> 2.5 µm).' },
            { f: 'National AQI (2015)', b: '8 pollutants: PM₁₀, PM₂.₅, NO₂, SO₂, CO, O₃, NH₃, Pb. No CFCs. Six bands, Good to Severe.' },
            { f: 'Catalytic converter', b: 'In vehicles. Pt, Pd, Rh change CO → CO₂, HC → CO₂ + H₂O, NOx → N₂.' },
            { f: 'Electrostatic precipitator', b: 'In power plants. It removes over 99% of fly ash.' },
          ] } },
          { kind: 'check', h: 'On a hot, sunny afternoon, heavy traffic fills a city with a brown haze. People complain of burning eyes. The haze is most likely:', opts: ['Photochemical smog, with PAN and aldehydes', 'Classical smog, with sulphuric acid droplets', 'A reducing smog from coal smoke', 'A haze made mainly of dioxins'], ans: 0, trap: 1,
            trapWhy: 'Classical smog also harms people, but it needs cool, damp, foggy weather and coal smoke. A hot, sunny day with traffic gives photochemical smog.',
            work: [
              { t: 'Clues: hot, sunny, heavy traffic.', n: 'Traffic gives NOx and hydrocarbons. Sunlight makes them react.' },
              { t: 'Classical smog forms on hot, sunny days.', ok: false, n: 'It forms in cool, damp, foggy winters.' },
              { t: 'A reducing smog forms from traffic gases in sunlight.', ok: false, n: 'Reducing smog needs coal smoke. Photochemical smog is oxidising.' },
              { t: 'Dioxins are a main part of smog.', ok: false, n: 'Dioxins come from burning plastics. They are not a smog constituent.' },
              { t: 'PAN and aldehydes (formaldehyde, acrolein) irritate the eyes.', ok: true, n: 'They are products of photochemical smog.' },
              { t: 'Answer: <b>photochemical smog, with PAN and aldehydes</b>.', n: '' },
            ] },
          { kind: 'check', h: 'Which of these is NOT particulate matter?', opts: ['Nitrogen dioxide', 'Sea-salt spray', 'Smoke from incomplete combustion', 'Road dust'], ans: 0, trap: 1,
            trapWhy: 'Sea-salt spray is made of tiny liquid and solid bits. An aerosol can be solid or liquid, so it is particulate matter.',
            work: [
              { t: 'Particulate matter = solid or liquid particles in the air.', n: 'A gas is never a particle.' },
              { t: 'Sea-salt spray is an aerosol.', ok: true, n: 'Sea-salt particles even act as cloud condensation nuclei.' },
              { t: 'Smoke is made of particles.', ok: true, n: 'They come from incomplete combustion.' },
              { t: 'Road dust is made of solid particles.', ok: true, n: 'Dust is mechanical solid matter.' },
              { t: 'Nitrogen dioxide is a particle.', ok: false, n: 'NO₂ is a gas.' },
              { t: 'Answer: <b>nitrogen dioxide</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'London smog: SO₂ + soot, cool and damp, reducing. Photochemical: NOx + HC + sunlight, oxidising; O₃, PAN, aldehydes.',
            'Smog in Indian cities: NOx and unburnt hydrocarbons. Eye irritants: PAN, formaldehyde, acrolein. Dioxins are not in smog.',
            'Inversion: temperature rises with height and traps pollutants. Finest particles: nucleation mode.',
            'Pure rain pH 5.6; acid rain below 5.6, from SO₂ and NO₂. Catalytic converter: vehicles. ESP: fly ash.'] },
        ],
      },
      {
        id: 'water-quality', title: 'Measuring dirty water', line: 'Organic waste <em>raises BOD</em> and <em>uses up oxygen</em>.',
        say: 'Microbes use oxygen to break down organic matter. So sewage raises the BOD and lowers the dissolved oxygen (DO). Too many nutrients cause eutrophication.',
        preview: { type: 'sort', buckets: ['Clean water', 'Polluted water'], ask: 'Is it a sign of clean or polluted water?', items: waterSort.slice(0, 4) },
        screens: [
          { kind: 'explore', h: 'Clean or polluted?', say: 'Tap a group for each sign. BOD is the oxygen that microbes use in 5 days at 20 °C. COD is the oxygen needed to oxidise all matter chemically, so COD ≥ BOD.', w: { type: 'sort', buckets: ['Clean water', 'Polluted water'], ask: 'Is it a sign of clean or polluted water?', items: waterSort } },
          { kind: 'explore', h: 'How a lake chokes.', say: 'Move through cultural eutrophication, one step at a time.', w: { type: 'steps', items: [
            { k: 'Run-off', t: 'Nutrients arrive', d: 'Fertiliser and sewage wash into the lake with nitrates and phosphates. Phosphorus usually limits plant growth in fresh water.' },
            { k: 'Bloom', t: 'An algal bloom spreads', d: 'The extra nutrients feed the algae. A green layer grows over the surface.', tag: 'Eutrophic', tagc: 'warn' },
            { k: 'Die-off', t: 'Algae die and sink', d: 'The short-lived algae die. They sink as a large load of organic matter.' },
            { k: 'Decay', t: 'Bacteria use up the oxygen', d: 'Decomposers feed on the dead algae and consume the DO. The COD of the water is high.', tag: 'DO falls', tagc: 'warn' },
            { k: 'Fish die', t: 'Fish and other animals die', d: 'With little oxygen left, fish and other animals suffocate and die.' },
          ] } },
          { kind: 'check', h: 'You sample a river just below a town\'s untreated sewage outlet. Compared with a clean stretch upstream, the sample will most likely show:', opts: ['Higher BOD and lower DO', 'Lower BOD and higher DO', 'Higher BOD and higher DO', 'Lower BOD and lower DO'], ans: 0, trap: 2,
            trapWhy: 'BOD and DO do not rise together. The oxygen that microbes "demand" comes out of the dissolved oxygen.',
            work: [
              { t: 'Sewage adds a lot of organic matter.', n: 'It is the main source of organic pollution in fresh water.' },
              { t: 'Microbes use oxygen to oxidise that matter, so BOD rises.', ok: true, n: 'This removes both "lower BOD" options.' },
              { t: 'The oxygen they use comes from the water, so DO falls.', ok: true, n: 'This removes "higher BOD and higher DO".' },
              { t: 'Answer: <b>higher BOD and lower DO</b>.', n: '' },
            ] },
          { kind: 'check', h: 'A cold mountain lake is clear and rich in oxygen. It has few nutrients and very little algae. Its trophic status is:', opts: ['Oligotrophic', 'Eutrophic', 'Hypertrophic', 'Phototrophic'], ans: 0, trap: 1,
            trapWhy: '"Eu" sounds like "good", so "eutrophic" may sound healthy. But eutrophic means rich in nutrients, with algal blooms.',
            work: [
              { t: 'Trophic status = level of nutrients and productivity.', n: 'Oligotrophic < mesotrophic < eutrophic < hypertrophic.' },
              { t: 'A eutrophic lake has few nutrients.', ok: false, n: 'It has many nutrients and algal blooms.' },
              { t: 'A hypertrophic lake has few nutrients.', ok: false, n: 'It has the most nutrients of all.' },
              { t: '"Phototrophic" describes a nutrient level.', ok: false, n: 'It describes how an organism gets energy (from light).' },
              { t: 'An oligotrophic lake: low nutrients, low productivity, clear and oxygen-rich.', ok: true, n: '"Oligo" means few.' },
              { t: 'Answer: <b>oligotrophic</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'BOD: oxygen used by microbes; highest in municipal sewage. COD ≥ BOD; COD is high in eutrophic water.',
            'DO: healthy 5–8 mg/L; fish suffer below 4. Turbidity in NTU. Coliforms show faecal contamination. Density is not an indicator.',
            'Indian rivers: untreated sewage is the largest source. Worldwide: agriculture (FAO/IWMI 2017: in most high-income and many emerging economies). Sea: farm run-off and sewage.',
            'Eutrophication: N and P → bloom → algae die → bacteria use DO → fish die.'] },
        ],
      },
      {
        id: 'water-treat', title: 'Cleaning water', line: 'Treatment goes from <em>big pieces</em> to <em>dissolved matter</em> to <em>germs</em>.',
        say: 'Sewage treatment removes large objects first, then settling solids, then dissolved organic matter, then nitrogen and phosphorus. Drinking-water treatment ends with disinfection.',
        preview: { type: 'steps', items: sewSteps },
        screens: [
          { kind: 'explore', h: 'Through a sewage treatment plant.', say: 'Move the slider. Each unit removes smaller or more dissolved matter than the one before.', w: { type: 'steps', items: sewSteps } },
          { kind: 'explore', h: 'Making river water safe to drink.', say: 'The order is: screening → (aeration) → coagulation and flocculation → sedimentation → filtration → disinfection. Tap a step, then what it does.',
            w: { type: 'match', lt: 'Step', rt: 'What it does', left: ['Screening', 'Coagulation', 'Sedimentation', 'Filtration', 'Disinfection'], right: ['Removes floating leaves, sticks and plastic', 'Alum makes fine particles clump into flocs (the chemical step)', 'The flocs settle to the bottom', 'A sand bed traps the remaining particles', 'Chlorine, ozone or UV rays kill germs'] } },
          { kind: 'check', h: 'Activated sludge tanks and trickling filters belong to which stage of sewage treatment?', opts: ['Secondary treatment', 'Tertiary treatment', 'Primary treatment', 'Preliminary treatment'], ans: 0, trap: 1,
            trapWhy: 'Tertiary treatment comes after the biological stage. It removes nitrogen and phosphorus by chemical precipitation, activated carbon and filtration.',
            work: [
              { t: 'Activated sludge and trickling filters use microbes.', n: 'So the stage is biological.' },
              { t: 'Preliminary treatment uses microbes.', ok: false, n: 'Screens and grit chambers are physical. They remove large objects and grit.' },
              { t: 'Primary treatment uses microbes.', ok: false, n: 'It is sedimentation: solids settle. That is physical.' },
              { t: 'Tertiary treatment uses activated sludge and trickling filters.', ok: false, n: 'It comes after them. It uses chemical precipitation, activated carbon and filtration to remove N and P.' },
              { t: 'Secondary treatment is biological: microbes remove dissolved and colloidal organic matter.', ok: true, n: '' },
              { t: 'Answer: <b>secondary treatment</b>.', n: '' },
            ] },
          { kind: 'check', h: 'At a water works, alum is added to raw water mainly to:', opts: ['Make fine particles clump into flocs that can settle', 'Kill germs before the water is supplied', 'Remove permanent hardness', 'Add oxygen and remove gases'], ans: 0, trap: 1,
            trapWhy: 'Killing germs is disinfection, the last step. It uses chlorine, ozone or UV rays, not alum.',
            work: [
              { t: 'Alum (aluminium sulphate) is the standard coagulant.', n: 'Coagulation is the chemical step.' },
              { t: 'Alum is the disinfectant.', ok: false, n: 'Chlorine, ozone and UV rays disinfect.' },
              { t: 'Alum removes permanent hardness.', ok: false, n: 'The lime–soda process and ion exchange do that.' },
              { t: 'Alum adds oxygen.', ok: false, n: 'Aeration does that.' },
              { t: 'Alum makes fine particles join into flocs, which then settle.', ok: true, n: '' },
              { t: 'Answer: <b>make fine particles clump into flocs that can settle</b>.', n: '' },
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Sewage: screen (large floating) → grit (small, heavy) → primary (settling) → secondary (biological; dissolved organics) → tertiary (N, P).',
            'By particle size removed, largest first: screening → sedimentation → flocculation.',
            'Drinking water: screening → coagulation (alum) → sedimentation → filtration → disinfection (chlorine, ozone, UV).',
            'Temporary hardness (bicarbonates): boiling. Permanent (sulphates, chlorides): lime–soda, ion exchange. Aeration does not soften.'] },
        ],
      },
      {
        id: 'noise-soil', title: 'Noise and soil', line: 'Every <em>+10 dB</em> multiplies sound intensity by <em>10</em>.',
        say: 'The decibel scale is logarithmic, and the ear hears loudness roughly that way too. The Noise Rules, 2000 set day and night limits for four zones. Soil particles are graded by size.',
        preview: { type: 'pdeDb', base: 50, d: 20 },
        screens: [
          { kind: 'explore', h: 'Turn up the decibels.', say: 'Move the slider. Watch how fast the intensity grows. Memory aid: each 10 dB adds one zero.', w: { type: 'pdeDb', base: 50, d: 10 } },
          { kind: 'explore', h: 'Zones and noise indices.', say: 'Tap a zone or an index, then its partner. Memory aid: by day 75–65–55–50. At night take off 5 for industrial and 10 for the rest. Day is 6 am to 10 pm.', w: { type: 'match', ...noiseMatch } },
          { kind: 'check', h: 'A sound level rises from 40 dB to 50 dB. The sound intensity becomes:', opts: ['10 times as great', '1.25 times as great', '50 times as great', '2 times as great'], ans: 0, trap: 1,
            trapWhy: '50 ÷ 40 = 1.25 treats decibels like an ordinary scale. Decibels are logarithmic, so you must use the rise, not the ratio.',
            work: [
              { t: 'Rise = 50 − 40 = 10 dB.', n: 'Use the rise, not 50 ÷ 40.' },
              { t: 'Ratio = 10^(10/10) = 10¹ = 10.', ok: true, n: '' },
              { t: 'The level ratio 50 ÷ 40 = 1.25 gives the intensity.', ok: false, n: 'The scale is not linear.' },
              { t: 'A 2-fold rise needs only about +3 dB.', ok: true, n: 'So "2 times" is too small for +10 dB.' },
              { t: '+10 dB makes the intensity 50 times as great.', ok: false, n: '+10 dB gives 10, not 50. 50 is only the new level.' },
              { t: 'Answer: <b>10 times as great</b>.', n: '' },
            ] },
          { kind: 'check', h: 'A soil particle is 0.01 mm across. It is a particle of:', opts: ['Silt', 'Clay', 'Sand', 'Gravel'], ans: 0, trap: 1,
            trapWhy: '0.01 mm is tiny, so it is easy to call it clay. But clay is below 0.002 mm. 0.01 mm lies in the silt range, 0.002 to 0.05 mm.',
            work: [
              { t: '0.01 mm is a clay particle.', ok: false, n: 'Clay is below 0.002 mm. 0.01 mm is 5 times larger.' },
              { t: '0.01 mm is a sand particle.', ok: false, n: 'Sand starts at 0.05 mm.' },
              { t: '0.01 mm is a gravel particle.', ok: false, n: 'Gravel is more than 2 mm.' },
              { t: '0.01 mm is a silt particle.', ok: true, n: 'Silt is 0.002 to 0.05 mm.' },
              { t: 'Answer: <b>silt</b>. Order: clay < silt < sand < gravel.', n: '' },
            ], w: { type: 'steps', items: [
              { k: 'Clay', t: 'Clay', d: 'Below 0.002 mm. The smallest.' },
              { k: 'Silt', t: 'Silt', d: '0.002 to 0.05 mm.' },
              { k: 'Sand', t: 'Sand', d: '0.05 to 2 mm.' },
              { k: 'Gravel', t: 'Gravel', d: 'More than 2 mm. The largest.' },
            ] } },
          { kind: 'recap', h: 'In one line', lines: [
            '+10 dB = 10×; +20 dB = 100×; +30 dB = 1,000×; +3 dB ≈ 2×. Audible: 20 Hz–20 kHz. Infrasound < 20 Hz; ultrasound > 20 kHz.',
            'Day/night dB(A): industrial 75/70, commercial 65/55, residential 55/45, silence 50/40 (at least 100 m around hospitals, schools, courts).',
            'L₁₀ = peak; L₉₀ = background. NIPTS = years of industrial noise. Green muffler = trees against noise.',
            'Soil: clay < silt < sand < gravel. Polluted by farming, fly ash, transport (lead), industry, mining; not by hydropower.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'match-control', title: 'Match list: control measures',
        q: lnML('Match List I (control measure) with List II (what it mainly controls).', ['Catalytic converter', 'Electrostatic precipitator', 'Flue-gas desulphurisation (wet scrubber)', 'Green muffler'], ['Traffic noise along roads', 'SO₂ in chimney gases', 'CO, hydrocarbons and NOx in vehicle exhaust', 'Fly ash from power plants'], 'Control measure', 'Controls'),
        opts: ['A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-II, D-I', 'A-III, B-IV, C-I, D-II', 'A-II, B-I, C-IV, D-III'], ans: 0, trap: 1,
        trapWhy: 'This option swaps A and B. Both devices clean gases, but the catalytic converter sits in vehicles and the precipitator in power plants.',
        steps: [
          { h: 'Fix the pair you are surest of', work: [
            { t: 'A green muffler is a row of trees and shrubs that cuts noise.', ok: true, n: 'It is the only noise measure, so D-I.' },
            { t: 'Cross out every option without D-I.', n: '"A-III, B-IV, C-I, D-II" and "A-II, B-I, C-IV, D-III" go.' },
          ] },
          { h: 'Decide where the two options differ', work: [
            { t: 'Both options left have C-II and D-I. They differ only in A and B.', n: 'One more fact is enough.' },
            { t: 'A catalytic converter treats vehicle exhaust: CO, HC and NOx.', ok: true, n: 'So A-III. This removes the option with A-IV.' },
            { t: 'An electrostatic precipitator removes fly ash in power plants.', ok: true, n: 'So B-IV. It confirms the choice.' },
            { t: 'Answer: <b>A-III, B-IV, C-II, D-I</b>.', n: '' },
          ], w: { type: 'match', lt: 'Control measure', rt: 'Controls', left: ['Catalytic converter', 'Electrostatic precipitator', 'Flue-gas desulphurisation', 'Green muffler'], right: ['CO, HC and NOx in vehicle exhaust', 'Fly ash from power plants', 'SO₂ in chimney gases', 'Traffic noise along roads'] } },
        ],
        idea: 'In a match list, the "odd one out" pair (here the only noise measure) is usually the surest. Fix it first.',
        shortcut: 'Odd pair first → cross out → decide where the rest differ',
        trapNote: 'Two gas-cleaning devices are easy to swap. Tie each device to its place: vehicle or power plant.',
      },
      {
        id: 'seq-sewage', title: 'Sequence: a sewage treatment plant',
        q: lnST('Arrange the units of a sewage treatment plant in the order in which sewage passes through them:', ['Secondary treatment by activated sludge', 'Grit chamber', 'Tertiary treatment to remove nitrogen and phosphorus', 'Screen chamber', 'Primary sedimentation tank']),
        opts: ['D, B, E, A, C', 'B, D, E, A, C', 'D, B, A, E, C', 'D, E, B, A, C'], ans: 0, trap: 1,
        trapWhy: 'This option puts the grit chamber first. The screen must come first: it catches large floating objects that would block the units after it.',
        steps: [
          { h: 'Fix the two ends', work: [
            { t: 'The screen chamber (D) comes first.', ok: true, n: 'It removes the largest objects: rags, sticks, plastic.' },
            { t: 'Tertiary treatment (C) comes last.', ok: true, n: 'It polishes the water: nitrogen and phosphorus.' },
            { t: 'All options end with C. One option starts with B.', n: 'So "B, D, E, A, C" goes.' },
          ] },
          { h: 'Order the middle', work: [
            { t: 'The grit chamber (B) comes right after the screen.', ok: true, n: 'Both are preliminary units. This removes "D, E, B, A, C".' },
            { t: 'Primary settling (E) comes before secondary treatment (A).', ok: true, n: 'Solids settle first. Then microbes eat the dissolved matter. This removes "D, B, A, E, C".' },
            { t: 'Answer: <b>D, B, E, A, C</b>.', n: '' },
          ], w: { type: 'steps', items: sewSteps } },
        ],
        idea: 'Treatment goes from large to small: floating objects, heavy grit, settling solids, dissolved organics, then nutrients.',
        shortcut: 'Big → heavy → settling → dissolved → N and P',
        trapNote: 'The screen and the grit chamber are often swapped. Screen = large floating; grit = small, heavy.',
      },
      {
        id: 'ar-decibel', title: 'Assertion and reason: decibels',
        q: 'Assertion (A): When a sound level rises from 60 dB to 80 dB, the sound intensity becomes 100 times as great.<br>Reason (R): The decibel scale is logarithmic: each rise of 10 dB multiplies the intensity by 10.',
        opts: AR, ans: 0, trap: 3,
        trapWhy: 'If you read the scale as linear, 80 is only a third more than 60, so A looks false. But on a log scale a 20 dB rise is 10 × 10 = 100 times.',
        steps: [
          { h: 'Test A alone', work: [
            { t: 'Rise = 80 − 60 = 20 dB.', n: '' },
            { t: '20 ÷ 10 = 2, and 10² = 100.', n: 'Intensity ratio = 10^(rise/10).' },
            { t: 'A: the intensity becomes 100 times as great.', ok: true, n: 'This removes "A is false, but R is true".' },
          ] },
          { h: 'Test R alone', work: [
            { t: 'R: the decibel scale is logarithmic; +10 dB = × 10.', ok: true, n: 'This removes "A is true, but R is false".' },
          ] },
          { h: 'Ask: is A true BECAUSE of R?', work: [
            { t: 'Read it as: "The intensity is 100 times as great because each 10 dB multiplies it by 10."', ok: true, n: 'R is the exact rule that gives 100. So the "not the explanation" option goes.' },
            { t: 'Answer: <b>Both A and R are true, and R is the correct explanation of A</b>.', n: '' },
          ], w: { type: 'pdeDb', base: 60, d: 20 } },
        ],
        idea: 'Test A, then R, each on its own. If both are true, join them with "because". Here R is the rule that A uses.',
        shortcut: 'Rise ÷ 10 = power of 10 → 20 dB → 10² = 100',
        trapNote: 'Never divide two decibel levels. Subtract them, then use powers of 10.',
      },
      {
        id: 'statements-water', title: 'Which statements are correct?',
        q: lnST('Which of the statements about water-quality tests are correct?', ['The COD of a water sample is usually equal to or higher than its BOD.', 'Turbidity is reported in NTU, read with a nephelometer.', 'The standard BOD test runs for 10 days at 30 °C.', 'Coliform bacteria in water point to faecal contamination.', 'A high BOD shows that the water is very clean.']),
        opts: ['A, B and D only', 'A, C and D only', 'B, D and E only', 'A, B, C and D only'], ans: 0, trap: 3,
        trapWhy: 'C is the trap. The numbers look exact, but the standard BOD test runs for 5 days at 20 °C.',
        steps: [
          { h: 'Find the false statements first', work: [
            { t: 'C: the BOD test runs 10 days at 30 °C.', ok: false, n: 'The standard test runs 5 days at 20 °C.' },
            { t: 'Cross out every option with C.', n: '"A, C and D only" and "A, B, C and D only" go.' },
            { t: 'E: a high BOD shows very clean water.', ok: false, n: 'High BOD means much organic pollution.' },
            { t: 'Cross out the option with E.', n: '"B, D and E only" goes.' },
          ] },
          { h: 'Confirm what is left', work: [
            { t: 'A: COD ≥ BOD.', ok: true, n: 'COD counts all oxidisable matter; BOD only what microbes can use.' },
            { t: 'B: turbidity in NTU, by nephelometer.', ok: true, n: 'NTU = Nephelometric Turbidity Units.' },
            { t: 'D: coliforms show faecal contamination.', ok: true, n: 'They live in human and animal intestines.' },
            { t: 'Answer: <b>A, B and D only</b>.', n: '' },
          ] },
        ],
        idea: 'Find one false statement. It crosses out every option that contains it.',
        shortcut: '1 false statement → cross out every option that has it',
        trapNote: 'Learn the numbers of each test: BOD runs 5 days at 20 °C. One wrong number makes a statement false.',
      },
      {
        id: 'not-source', title: 'Which pair is NOT correct?',
        q: 'Which pair of pollutant and its main source is NOT correctly matched?',
        opts: ['CFCs – cement plants', 'Methane – wetlands (largest natural source)', 'Dioxins – burning of PVC plastics', 'Carbon monoxide – transport in Indian cities'], ans: 0, trap: 1,
        trapWhy: 'Many people think of cattle first, so "methane – wetlands" looks wrong. But wetlands are the largest natural source of methane.',
        steps: [
          { h: 'Test each pair', work: [
            { t: 'Methane – wetlands.', ok: true, n: 'The largest natural source. Rice paddies, cattle and landfills are other sources.' },
            { t: 'Dioxins – burning PVC.', ok: true, n: 'Also waste incineration.' },
            { t: 'Carbon monoxide – transport.', ok: true, n: 'Incomplete combustion in vehicles.' },
            { t: 'CFCs – cement plants.', ok: false, n: 'CFCs come from refrigeration, air conditioning, foam and aerosol sprays.' },
            { t: 'Answer: <b>CFCs – cement plants</b>.', n: 'This pair is wrong, so it is the answer.' },
          ] },
        ],
        idea: 'In a NOT question, mark each pair true or false. The one false pair is the answer.',
        shortcut: 'NOT question: find the one false pair',
        trapNote: 'CFCs do not come from transport, cement or fertiliser plants. They are made only by industry for cooling, foam and sprays.',
      },
    ],
    practice: [
      { ref: 'p1-2013-06-I-q043', trap: 0, trapWhy: 'Oxides of sulphur belong to London-type smog from coal. Indian city smog comes mostly from traffic.', work: [
        { t: 'Smog in Indian cities comes mainly from vehicles.', n: 'Transport is the main source of air pollution in mega cities.' },
        { t: 'Oxides of sulphur are the main part.', ok: false, n: 'SO₂ marks coal (London) smog.' },
        { t: 'Oxides of sulphur and ozone are the main part.', ok: false, n: 'The sulphur half is wrong.' },
        { t: 'CO and SPM are the main part.', ok: false, n: 'They are pollutants, but not what forms the smog.' },
        { t: 'Oxides of nitrogen and unburnt hydrocarbons are the main part.', ok: true, n: 'The official key.' },
        { t: 'Answer: <b>oxides of nitrogen and unburnt hydrocarbons</b>.', n: '' },
      ] },
      { q: 'Which of these forms in the air from other pollutants, and is NOT emitted directly by a chimney or an exhaust pipe?', opts: ['Nitric acid', 'Fly ash', 'Carbon monoxide', 'Lead'], ans: 0, trap: 1,
        trapWhy: 'Fly ash forms inside the furnace, so it can seem "made". But it leaves the chimney as it is, so it is primary.',
        work: [
          { t: 'Fly ash leaves the chimney directly.', ok: true, n: 'Primary, so it goes.' },
          { t: 'Carbon monoxide leaves the exhaust directly.', ok: true, n: 'Primary, so it goes.' },
          { t: 'Lead left the exhaust directly when petrol had lead.', ok: true, n: 'Primary, so it goes.' },
          { t: 'Nitric acid forms in the air from NO₂.', ok: true, n: 'Secondary.' },
          { t: 'Answer: <b>nitric acid</b>.', n: '' },
        ] },
      { q: 'India\'s National Air Quality Index (2015) uses eight pollutants. Which of these is one of them?', opts: ['Ammonia (NH₃)', 'Chlorofluorocarbons (CFCs)', 'Carbon dioxide (CO₂)', 'Hydrogen sulphide (H₂S)'], ans: 0, trap: 1,
        trapWhy: 'CFCs are famous pollutants, but they harm the ozone layer high up. They are not in the AQI.',
        work: [
          { t: 'The 8 AQI pollutants: PM₁₀, PM₂.₅, NO₂, SO₂, CO, O₃, NH₃, Pb.', n: '' },
          { t: 'CFCs are in the AQI.', ok: false, n: 'They are not.' },
          { t: 'CO₂ is in the AQI.', ok: false, n: 'It is a greenhouse gas, not an AQI pollutant.' },
          { t: 'H₂S is in the AQI.', ok: false, n: 'It is not one of the eight.' },
          { t: 'Ammonia is in the AQI.', ok: true, n: 'Its 24-hour standard is 400 µg/m³.' },
          { t: 'Answer: <b>ammonia</b>.', n: '' },
        ] },
      { q: 'A scientist collects rain over a remote forest, far from any industry or traffic. Its pH is most likely about:', opts: ['5.6', '7.0', '8.5', '3.0'], ans: 0, trap: 1,
        trapWhy: 'Pure water has pH 7, but rain is not pure water. CO₂ from the air dissolves in it and makes it mildly acidic.',
        work: [
          { t: 'CO₂ dissolves in rain and forms carbonic acid.', n: 'This happens even in clean air.' },
          { t: 'Clean rain has pH 7.0.', ok: false, n: 'It is mildly acidic, so its pH is below 7.' },
          { t: 'Clean rain has pH 8.5.', ok: false, n: 'That is basic. Rain is not basic.' },
          { t: 'Clean rain has pH 3.0.', ok: false, n: 'That is strong acid rain. It needs SO₂ and NO₂, and there is no industry here.' },
          { t: 'Clean rain has pH about 5.6.', ok: true, n: 'Acid rain starts below 5.6.' },
          { t: 'Answer: <b>5.6</b>.', n: '' },
        ] },
      { q: 'Early on a still December morning, chimney smoke spreads out sideways and hangs low over a town. Which air condition explains this best?', opts: ['A layer of warm air lies above cooler air near the ground', 'The air near the ground is warmer than the air above it', 'Strong winds mix the lower air', 'Ozone in the stratosphere pushes the smoke down'], ans: 0, trap: 1,
        trapWhy: 'Warmer air near the ground is the normal state. Smoke then rises and mixes. Trapped smoke needs the opposite: warmer air above.',
        work: [
          { t: 'In an inversion, temperature rises with height.', n: 'Cold, dense air stays below the warm layer.' },
          { t: 'Warmer air near the ground traps smoke.', ok: false, n: 'That is the normal state. Warm air rises, so smoke rises and mixes.' },
          { t: 'Strong winds trap smoke.', ok: false, n: 'Winds spread it. The morning is also still.' },
          { t: 'Stratospheric ozone pushes smoke down.', ok: false, n: 'Ozone absorbs UV high up. It does not move smoke.' },
          { t: 'Warm air above cool air acts as a lid.', ok: true, n: 'A temperature inversion.' },
          { t: 'Answer: <b>a layer of warm air lies above cooler air near the ground</b>.', n: '' },
        ] },
      { ref: 'p1-2015-12-I-q049', trap: 0, trapWhy: 'Kerosene heaters seem harmless next to stoves. But all three burn fuel at high temperature and give off NOx.', work: [
        { t: 'NOx forms when fuel burns at high temperature.', n: 'Air\'s own N₂ and O₂ combine.' },
        { t: 'Unvented gas stoves give off NOx indoors.', ok: true, n: '' },
        { t: 'Wood stoves give off NOx indoors.', ok: true, n: '' },
        { t: 'Kerosene heaters give off NOx indoors.', ok: true, n: 'So every option with only one or two of them goes.' },
        { t: 'Answer: <b>(a), (b) and (c)</b>.', n: '' },
      ] },
      { ref: 'p1-2012-06-I-q034', trap: 0, trapWhy: 'TDS sounds harmless, like salt in water. But it is a real indicator: BIS 10500 accepts 500 mg/L for drinking water.', work: [
        { t: 'Total dissolved solids is a water-quality indicator.', ok: true, n: 'Drinking water: 500 mg/L acceptable.' },
        { t: 'Coliform count is an indicator.', ok: true, n: 'It shows faecal contamination.' },
        { t: 'Dissolved oxygen is an indicator.', ok: true, n: 'Low DO means organic pollution.' },
        { t: 'Density is a pollution indicator.', ok: false, n: 'It barely changes with pollution.' },
        { t: 'Answer: <b>density</b>.', n: '' },
      ] },
      { q: 'A lake receives fertiliser-rich run-off from farms for many years. Which change is most likely?', opts: ['Algal blooms, then a fall in dissolved oxygen', 'Clearer water and more dissolved oxygen', 'A shift towards the oligotrophic state', 'A fall in the COD of the water'], ans: 0, trap: 1,
        trapWhy: 'Algae do make oxygen in daylight. But when they die, bacteria decompose them and use up the oxygen.',
        work: [
          { t: 'Fertiliser adds nitrogen and phosphorus.', n: 'These drive eutrophication.' },
          { t: 'The water becomes clearer and richer in oxygen.', ok: false, n: 'Blooms cloud the water. Their decay uses up DO.' },
          { t: 'The lake moves towards the oligotrophic state.', ok: false, n: 'More nutrients move it towards eutrophic.' },
          { t: 'The COD falls.', ok: false, n: 'COD is high in eutrophic water.' },
          { t: 'Blooms spread, algae die, bacteria use up the DO.', ok: true, n: '' },
          { t: 'Answer: <b>algal blooms, then a fall in dissolved oxygen</b>.', n: '' },
        ] },
      { q: 'Water from a well becomes soft when you boil it. What caused the hardness?', opts: ['Calcium and magnesium bicarbonates', 'Calcium and magnesium sulphates', 'Calcium and magnesium chlorides', 'Dissolved ozone'], ans: 0, trap: 1,
        trapWhy: 'Sulphates do cause hardness, but permanent hardness. Boiling cannot remove it.',
        work: [
          { t: 'Hardness that boiling removes is temporary hardness.', n: '' },
          { t: 'Temporary hardness comes from Ca and Mg bicarbonates.', ok: true, n: 'Boiling or Clark\'s lime method removes it.' },
          { t: 'Sulphates and chlorides cause temporary hardness.', ok: false, n: 'They cause permanent hardness: lime–soda or ion exchange.' },
          { t: 'Ozone causes hardness.', ok: false, n: 'Ozone disinfects. It does not cause or remove hardness.' },
          { t: 'Answer: <b>calcium and magnesium bicarbonates</b>.', n: '' },
        ] },
      { q: 'A banquet hall in a commercial area plays music at 60 dB(A) at 11 pm. Under the Noise Pollution (Regulation and Control) Rules, 2000:', opts: ['It is above the night limit of 55 dB(A)', 'It is within the limit, as the commercial limit is 65 dB(A)', 'It is above the night limit of 45 dB(A)', 'It is within the limit, as commercial areas have no night limit'], ans: 0, trap: 1,
        trapWhy: '65 dB(A) is the commercial limit by day. Night runs from 10 pm to 6 am, so 11 pm needs the night limit.',
        work: [
          { t: '11 pm is night time (10 pm–6 am).', n: 'Use the night column.' },
          { t: 'The commercial limit at night is 65 dB(A).', ok: false, n: '65 is the day limit.' },
          { t: 'The commercial limit at night is 45 dB(A).', ok: false, n: '45 is the residential night limit.' },
          { t: 'Commercial areas have no night limit.', ok: false, n: 'Every zone has one.' },
          { t: 'The commercial night limit is 55 dB(A), and 60 > 55.', ok: true, n: 'The music is 5 dB(A) too loud.' },
          { t: 'Answer: <b>it is above the night limit of 55 dB(A)</b>.', n: '' },
        ] },
      { html: true, q: lnML('Match List I (USDA soil order) with List II (key feature).', ['Vertisols', 'Spodosols', 'Oxisols', 'Mollisols'], ['Grassland soils with a rich, dark topsoil', 'Swelling clays, such as black cotton soil', 'Acidic, leached soils (podzols)', 'Highly weathered tropical soils'], 'Soil order', 'Key feature'),
        opts: ['A-II, B-III, C-IV, D-I', 'A-III, B-II, C-IV, D-I', 'A-II, B-III, C-I, D-IV', 'A-IV, B-I, C-II, D-III'], ans: 0, trap: 1,
        trapWhy: 'This option swaps Vertisols and Spodosols. Vertisols are the swelling clays; Spodosols are the acidic, leached podzols.',
        work: [
          { t: 'Mollisols – grassland soils with a rich, dark topsoil (D-I).', ok: true, n: '"Mollis" = soft. This removes the options with D-IV and D-III.' },
          { t: 'Oxisols – highly weathered tropical soils (C-IV).', ok: true, n: 'Weathering leaves iron and aluminium oxides.' },
          { t: 'Vertisols – swelling clays (A-II).', ok: true, n: 'The clays swell and crack. This removes the option with A-III.' },
          { t: 'Spodosols – acidic, leached podzols (B-III).', ok: true, n: '' },
          { t: 'Answer: <b>A-II, B-III, C-IV, D-I</b>.', n: '' },
        ] },
      { ref: 'p1-2011-12-I-q034', trap: 0, trapWhy: 'Transport seems to pollute only the air. But lead from exhaust settles on roadside soil.', work: [
        { t: 'Transport pollutes soil.', ok: true, n: 'Lead settles near roads.' },
        { t: 'Agriculture pollutes soil.', ok: true, n: 'Fertilisers and pesticides.' },
        { t: 'Thermal power plants pollute soil.', ok: true, n: 'Fly ash.' },
        { t: 'Hydropower plants pollute soil.', ok: false, n: 'Water turns the turbines. No ash or chemicals reach the soil.' },
        { t: 'Answer: <b>hydropower plants</b>.', n: '' },
      ] },
    ],
    sheet: [
      ['Classes', 'Primary: CO, SO₂, NO, soot, fly ash, lead. Secondary (formed in air): tropospheric O₃, PAN, H₂SO₄ droplets, nitric acid, aldehydes. Aerosols are particles, not gases.'],
      ['Key gases', 'NOx = NO + NO₂ only. N₂O = laughing gas, GHG, not criteria, no acid rain. O₃ = criteria and GHG. Criteria (6): O₃, PM, CO, Pb, SO₂, NO₂. PAN = peroxyacetyl nitrate.'],
      ['Sources', 'CO, NOx, ozone precursors: transport. SO₂: man-made > natural. CFCs: only industry (cooling, foam, sprays). Methane: wetlands (largest natural source). Dioxins: burning PVC. Indoor NOx: gas stoves, wood stoves, kerosene heaters.'],
      ['Smog', 'London: SO₂ + soot, cool and damp, reducing. Photochemical: NOx + HC + sunlight, oxidising; O₃, PAN, aldehydes. Eye irritants: PAN, HCHO, acrolein. Indian cities: NOx + unburnt HC. Inversion: temperature rises with height.'],
      ['Particles, rain', 'PM₂.₅ goes deepest; PM₁₀ preferred over TSP. Finest: nucleation mode (< 0.01 µm). Pure rain pH 5.6; acid rain < 5.6, from SO₂ + NO₂; it washes out Ca, Mg and frees Al, Hg.'],
      ['Standards', 'NAAQS 2009: 12 pollutants. 24 h: Pb 1 < PM₁₀ (RSPM) 100 < NH₃ 400 µg/m³; old SPM limit 200 (1994). AQI 2015: 8 pollutants, no CFCs. Catalytic converter: vehicles. ESP: fly ash. Scrubber/FGD: SO₂.'],
      ['Water quality', 'BOD: O₂ used by microbes (5 days, 20 °C); highest in sewage. COD ≥ BOD; high in eutrophic water. DO 5–8 mg/L healthy; fish suffer < 4 mg/L. Turbidity: NTU. Coliforms: faecal. Rivers: sewage; world: agriculture (FAO/IWMI 2017: most high-income and many emerging economies).'],
      ['Eutrophication', 'Oligotrophic (low nutrients) < mesotrophic < eutrophic (high). N and P drive it. Run-off → bloom → algae die → bacteria use DO → fish die.'],
      ['Treatment', 'Sewage: screen → grit → primary → secondary (biological) → tertiary (N, P). Drinking: screening → coagulation (alum) → sedimentation → filtration → disinfection (Cl₂, O₃, UV). Boiling: temporary hardness.'],
      ['Noise, soil', '+10 dB = 10×, +20 = 100×, +30 = 1,000×. L₁₀ peak, L₉₀ background. Day/night: industrial 75/70, commercial 65/55, residential 55/45, silence 50/40. Soil: clay < silt < sand < gravel.'],
    ],
  });
})();
