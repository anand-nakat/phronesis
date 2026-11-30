/* Learn chapter: Calendar and clock */
(() => {
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const mod7 = (x) => ((x % 7) + 7) % 7;
  const sg = (x) => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
  const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const mins = (m11) => { const w = Math.floor(m11 / 11), r = m11 % 11; return r ? `${w}&#8239;${F(r, 11)}` : String(w); };

  // weekday wheel: add days (mode 'days') or years from a real date (mode 'years'); only the odd days move the day
  LW.calWheel = function (root, o) {
    const yrs = o.mode === 'years', lo = yrs ? (o.min ?? -4) : 0, hi = yrs ? (o.max ?? 6) : (o.max ?? 100);
    root.innerHTML = `<div class="ln-cal-box"><div class="ln-cal"><svg class="ln-cal-wheel" viewBox="0 0 240 240" role="img" aria-label="Weekday wheel"></svg>
      <div class="ln-cal-side"><div class="ln-cal-from"></div>
        <label class="ln-cal-lab">${yrs ? 'Years to move' : 'Days to add'} <b class="nv"></b>
          <input class="ln-slider" type="range" min="${lo}" max="${hi}" step="1" value="${o.n ?? 0}" aria-label="${yrs ? 'Years' : 'Days'}"></label>
        <div class="ln-sl"><span>${lo}</span><span>${yrs && lo < 0 ? '← back · forward →' : ''}</span><span>${hi}</span></div>
        ${yrs ? '<div class="ln-cal-chips"></div>' : ''}</div></div></div>
      <p class="ln-res"></p>`;
    const sl = $('.ln-slider', root), C = 120, RN = 88, RA = 54;
    const pt = (i, r) => { const a = ((-90 + (i * 360) / 7) * Math.PI) / 180; return [C + r * Math.cos(a), C + r * Math.sin(a)]; };
    const dstr = (y) => `${o.d} ${MON[o.mo - 1]} ${y}`;
    const draw = (s, e, step) => {
      let g = `<circle cx="${C}" cy="${C}" r="${RA}" class="trk"/>`;
      if (step) {
        const a0 = -90 + (s * 360) / 7, a1 = a0 + (step * 360) / 7, rad = (a) => (a * Math.PI) / 180;
        const P = (a) => [C + RA * Math.cos(rad(a)), C + RA * Math.sin(rad(a))], [x0, y0] = P(a0), [x1, y1] = P(a1);
        const fw = step > 0, big = Math.abs(step) * 360 / 7 > 180 ? 1 : 0, f = rad(a1);
        const t = fw ? [-Math.sin(f), Math.cos(f)] : [Math.sin(f), -Math.cos(f)], n = [Math.cos(f), Math.sin(f)];
        const tip = [x1 + t[0] * 8, y1 + t[1] * 8], b1 = [x1 - t[0] * 4 + n[0] * 7, y1 - t[1] * 4 + n[1] * 7], b2 = [x1 - t[0] * 4 - n[0] * 7, y1 - t[1] * 4 - n[1] * 7];
        g += `<path d="M${x0} ${y0}A${RA} ${RA} 0 ${big} ${fw ? 1 : 0} ${x1} ${y1}" class="arc"/><path d="M${tip}L${b1}L${b2}Z" class="hd"/>`;
      }
      g += DAYS.map((d, i) => { const [x, y] = pt(i, RN); return `<g class="nd${i === s ? ' st' : ''}${i === e ? ' en' : ''}"><circle cx="${x}" cy="${y}" r="21"/><text x="${x}" y="${y + 5}" text-anchor="middle">${d.slice(0, 3)}</text></g>`; }).join('');
      g += `<text x="${C}" y="${C + 4}" text-anchor="middle" class="big">${sg(step)}</text><text x="${C}" y="${C + 24}" text-anchor="middle" class="sm">odd day${Math.abs(step) === 1 ? '' : 's'}</text>`;
      $('svg', root).innerHTML = g;
    };
    const setDays = () => {
      const n = +sl.value, s = o.start ?? 1, q = Math.floor(n / 7), r = n % 7, e = mod7(s + r);
      $('.nv', root).textContent = n;
      $('.ln-cal-from', root).innerHTML = `Start: <b>${DAYS[s]}</b>`;
      draw(s, e, r);
      $('.ln-res', root).innerHTML = n === 0 ? 'Move the slider to add days.'
        : `${n} days = ${q} week${q === 1 ? '' : 's'} + <b>${r}</b> odd day${r === 1 ? '' : 's'}. ${q ? `The full weeks bring you back to ${DAYS[s]}. ` : ''}`
          + (r ? `The odd days move it on: ${DAYS[s]} + ${r} = <b>${DAYS[e]}</b>.` : `No odd days: it is <b>${DAYS[e]}</b> again.`);
    };
    const setYears = () => {
      const n = +sl.value, t0 = Date.UTC(o.y, o.mo - 1, o.d), s = new Date(t0).getUTCDay(), parts = [];
      for (let k = 0; k < Math.abs(n); k++) {
        const ya = o.y + (n > 0 ? k : -k), yb = ya + (n > 0 ? 1 : -1), lo2 = Math.min(ya, yb);
        const days = Math.round(Math.abs(Date.UTC(yb, o.mo - 1, o.d) - Date.UTC(ya, o.mo - 1, o.d)) / 864e5);
        const feb = [lo2, lo2 + 1].find((y) => isLeap(y) && Date.UTC(y, 1, 29) >= Date.UTC(lo2, o.mo - 1, o.d) && Date.UTC(y, 1, 29) < Date.UTC(lo2 + 1, o.mo - 1, o.d));
        parts.push({ ya, yb, odd: days - 364, feb });
      }
      const tot = parts.reduce((m, p) => m + p.odd, 0), step = n >= 0 ? tot % 7 : -(tot % 7), e = mod7(s + step), y1 = o.y + n;
      $('.nv', root).textContent = sg(n);
      $('.ln-cal-from', root).innerHTML = `${dstr(o.y)}: <b>${DAYS[s]}</b>`;
      $('.ln-cal-chips', root).innerHTML = parts.map((p) => `<span class="${p.odd === 2 ? 'lp' : ''}"><small>${p.ya} → ${p.yb}</small><b>${n > 0 ? '+' : '−'}${p.odd}</b><small>${p.feb ? '29 Feb ' + p.feb : '365 days'}</small></span>`).join('');
      draw(s, e, step);
      const sum = parts.map((p) => p.odd).join(' + ');
      $('.ln-res', root).innerHTML = n === 0 ? 'Move the slider right to go forward in years, or left to go back.'
        : `From ${dstr(o.y)} to ${dstr(y1)}: odd days = ${sum}${parts.length > 1 ? ` = ${tot}` : ''}${tot >= 7 ? ` → ${tot % 7} after full weeks` : ''}. `
          + `${n > 0 ? 'Count forward' : 'Going back, count backward'}: ${DAYS[s]} ${n > 0 ? '+' : '−'} ${tot % 7} = <b>${DAYS[e]}</b>.`;
    };
    const set = yrs ? setYears : setDays;
    sl.oninput = set; set();
  };

  // clock face: hour and minute sliders, both hand angles and the angle between them; 'marks' adds exact meet, right-angle and opposite times
  LW.clkFace = function (root, o) {
    let H = o.h ?? 3, m11 = o.m11 ?? (o.m ?? 0) * 11;
    root.innerHTML = `<div class="ln-clk-box"><div class="ln-clk"><svg class="ln-clk-face" viewBox="0 0 240 240" role="img" aria-label="Clock face"></svg>
      <div class="ln-clk-side"><div class="ln-clk-time"></div>
        <label class="ln-clk-lab">Hour <b class="hv"></b><input class="ln-slider hs" type="range" min="1" max="12" step="1" value="${H}" aria-label="Hour"></label>
        <label class="ln-clk-lab">Minute <b class="mv"></b><input class="ln-slider ms" type="range" min="0" max="59" step="1" value="${Math.floor(m11 / 11)}" aria-label="Minute"></label>
        ${o.marks ? '<div class="ln-clk-marks"></div>' : ''}
        <div class="ln-clk-read"></div></div></div></div>
      <p class="ln-res"></p>`;
    const C = 120, hs = $('.hs', root), ms = $('.ms', root);
    const P = (deg, r) => { const a = (deg * Math.PI) / 180; return [r2(C + r * Math.sin(a)), r2(C - r * Math.cos(a))]; };
    const marks = () => {
      const h0 = H % 12, ev = [];
      [[0, 'Together'], [90, 'Right angle'], [180, 'Opposite'], [270, 'Right angle']].forEach(([c, k]) => [-1, 0, 1].forEach((j) => {
        const v = 60 * h0 + 2 * c + 720 * j; if (v >= 0 && v < 660) ev.push({ v, k });
      }));
      ev.sort((a, b) => a.v - b.v);
      const box = $('.ln-clk-marks', root);
      box.innerHTML = ev.map((e) => `<button type="button" data-v="${e.v}"><b>${e.k}</b><span>${mins(e.v)} min past ${H}</span></button>`).join('')
        + (ev.some((e) => e.k === 'Together') ? '' : `<p>The hands do not meet between ${H} and ${H % 12 + 1}. They next meet at 12:00.</p>`);
      box.querySelectorAll('button').forEach((b) => (b.onclick = () => { m11 = +b.dataset.v; ms.value = Math.floor(m11 / 11); draw(); }));
    };
    const draw = () => {
      const h0 = H % 12, m = m11 / 11, am = r2(6 * m), ah = r2(30 * h0 + 0.5 * m);
      const d = r2(Math.abs(30 * h0 - 5.5 * m)), small = d > 180 ? r2(360 - d) : d;
      const cw = (((am - ah) % 360) + 360) % 360, from = cw <= 180 ? ah : am, span = cw <= 180 ? cw : 360 - cw;
      let g = `<circle cx="${C}" cy="${C}" r="108" class="rim"/>`;
      for (let i = 0; i < 60; i++) { const big = i % 5 === 0, [x1, y1] = P(i * 6, 104), [x2, y2] = P(i * 6, big ? 94 : 99); g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${big ? 'tk b' : 'tk'}"/>`; }
      for (let i = 1; i <= 12; i++) { const [x, y] = P(i * 30, 80); g += `<text x="${x}" y="${y + 5}" text-anchor="middle" class="num">${i}</text>`; }
      if (span > 0.01) {
        const [x0, y0] = P(from, 58), [x1, y1] = P(from + span, 58);
        g += `<path d="M${C} ${C}L${x0} ${y0}A58 58 0 ${span > 180 ? 1 : 0} 1 ${x1} ${y1}Z" class="sec"/>`;
        const [lx, ly] = P(from + span / 2, 40);
        g += `<text x="${lx}" y="${ly + 5}" text-anchor="middle" class="ang">${small}°</text>`;
      }
      const [hx, hy] = P(ah, 56), [mx, my] = P(am, 90);
      g += `<line x1="${C}" y1="${C}" x2="${hx}" y2="${hy}" class="hh"/><line x1="${C}" y1="${C}" x2="${mx}" y2="${my}" class="mh"/><circle cx="${C}" cy="${C}" r="5" class="pin"/>`;
      $('svg', root).innerHTML = g;
      const mt = mins(m11), pad = m11 < 110 ? '0' : '';
      $('.ln-clk-time', root).innerHTML = `${H}:${pad}${mt}`;
      $('.hv', root).textContent = H; $('.mv', root).innerHTML = mt;
      $('.ln-clk-read', root).innerHTML = `<div><i class="k mh"></i>Minute hand: 6 × ${mt} = <b>${am}°</b></div>
        <div><i class="k hh"></i>Hour hand: 30 × ${h0} + 0.5 × ${mt} = <b>${ah}°</b></div>`;
      root.querySelectorAll('.ln-clk-marks button').forEach((b) => b.classList.toggle('on', +b.dataset.v === m11));
      $('.ln-res', root).innerHTML = `Angle = |30H − 5.5M| = |${30 * h0} − ${r2(5.5 * m)}| = ${d > 180 ? d + '°' : `<b>${d}°</b>.`}`
        + (d > 180 ? `. This is more than 180°, so take 360° − ${d}° = <b>${small}°</b>.` : '')
        + (o.marks ? ' The minute hand gains 5.5° a minute on the hour hand.' : '');
    };
    hs.oninput = () => { H = +hs.value; if (o.marks) marks(); draw(); };
    ms.oninput = () => { m11 = +ms.value * 11; draw(); };
    if (o.marks) marks();
    draw();
  };

  learnAdd({
    id: 'calendar', title: 'Calendar and clock', minutes: 30, css: true,
    blurb: 'Odd days and the day of the week; the angle between clock hands; when hands meet.',
    ideas: [
      {
        id: 'odd-days', title: 'Only the odd days count', line: 'Full weeks change nothing. Only the <em>odd days</em> move the weekday.',
        say: 'Every 7 days the weekday comes back. So divide a number of days by 7 and keep the remainder. The remainder is the number of odd days. An ordinary year has 365 days = 52 weeks + 1 odd day.',
        preview: { type: 'calWheel', mode: 'days', start: 3, n: 45 },
        screens: [
          { kind: 'explore', h: 'Add days to a Wednesday.', say: 'Move the slider. The arrow on the wheel moves only by the remainder after full weeks. Try 7, 14 and 21 days.', w: { type: 'calWheel', mode: 'days', start: 3, n: 10 } },
          { kind: 'check', h: 'Today is Wednesday. What day is it 45 days from today?', opts: ['Friday', 'Saturday', 'Sunday', 'Thursday'], ans: 1, trap: 0,
            trapWhy: 'Friday counts today as the first of the 45 days. "45 days from today" starts the count tomorrow, so add the 3 odd days to Wednesday.',
            work: [
              [R`45 = 6 \times 7 + 3`, 'Divide by 7. 6 × 7 = 42, and 45 − 42 = 3.'],
              [R`\text{Odd days} = 3`, 'The 6 full weeks bring you back to Wednesday.'],
              [R`\text{Wednesday} + 3`, 'Thursday, Friday, Saturday.'],
              [R`= \boxed{\text{Saturday}}`, ''],
            ], w: { type: 'calWheel', mode: 'days', start: 3, n: 45 } },
          { kind: 'explore', h: 'One year on: 52 weeks and 1 day.', say: '365 = 52 × 7 + 1. So the same date next year moves on by 1 day. Move the slider and watch each year add its odd day.', w: { type: 'calWheel', mode: 'years', y: 2025, mo: 8, d: 15, n: 1, min: 0, max: 2 } },
          { kind: 'check', h: '15 August 2026 is a Saturday. What day is 15 August 2027?', opts: ['Monday', 'Friday', 'Sunday', 'Saturday'], ans: 2, trap: 0,
            trapWhy: 'Monday adds 2 odd days. That is only right when the year passes 29 February. February 2027 has 28 days.',
            work: [
              'The year runs from 15 August 2026 to 15 August 2027. Its only February is February 2027.',
              [R`2027 \div 4 = 506.75`, '2027 does not divide by 4. So February 2027 has 28 days.'],
              [R`\text{Days} = 365 = 52 \times 7 + 1`, '52 × 7 = 364.'],
              [R`\text{Saturday} + 1 = \boxed{\text{Sunday}}`, 'One odd day moves the day on by one.'],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Odd days = days left after full weeks: $45 = 6 \times 7 + 3 \to 3$.`,
            R`Ordinary year: $365 = 52 \times 7 + 1 \to 1$ odd day. Leap year: $366 \to 2$.`,
            R`Month: 31 days $\to 3$, 30 days $\to 2$, February $\to 0$ (or 1 in a leap year).`] },
        ],
      },
      {
        id: 'leap', title: 'Leap years and centuries', line: 'A year that passes <em>29 February</em> adds 2 odd days, not 1.',
        say: 'A leap year divides by 4. A century year (1900, 2000) is a leap year only if it divides by 400. Ask which February your span of time passes through.',
        preview: { type: 'calWheel', mode: 'years', y: 2023, mo: 1, d: 1, n: 3, min: -3, max: 6 },
        screens: [
          { kind: 'explore', h: 'Move the date forward and back by years.', say: 'Start at 1 January 2023. Each step adds 1, or 2 if it passes 29 February. Move left to go back in time.', w: { type: 'calWheel', mode: 'years', y: 2023, mo: 1, d: 1, n: 2, min: -4, max: 6 } },
          { kind: 'check', h: '26 January 2024 was a Friday. What day was 26 January 2025?', opts: ['Saturday', 'Monday', 'Friday', 'Sunday'], ans: 3, trap: 0,
            trapWhy: 'Saturday adds 1 odd day, because 2025 is an ordinary year. But the span starts in January 2024. It passes 29 February 2024.',
            work: [
              'The span runs from 26 January 2024 to 26 January 2025. Its February is February 2024.',
              [R`2024 \div 4 = 506`, '2024 divides by 4. So 29 February 2024 is in the span.'],
              [R`\text{Days} = 366 = 52 \times 7 + 2`, '52 × 7 = 364.'],
              [R`\text{Friday} + 2 = \boxed{\text{Sunday}}`, 'Saturday, Sunday.'],
            ], w: { type: 'calWheel', mode: 'years', y: 2024, mo: 1, d: 26, n: 1, min: -2, max: 3 } },
          { kind: 'explore', h: 'A century year is not always a leap year.', say: 'Start at 1 March 1899. Step past 1900. 1900 divides by 4 but not by 400, so it has no 29 February.', w: { type: 'calWheel', mode: 'years', y: 1899, mo: 3, d: 1, n: 2, min: 0, max: 6 } },
          { kind: 'check', h: 'How many odd days are there in 100 years?', opts: ['6', '5', '3', '4'], ans: 1, trap: 0,
            trapWhy: '6 takes 25 leap years. But the 100th year is a century year. It is a leap year only if it divides by 400.',
            work: [
              'Take the years 1801 to 1900. Every 4th year is a leap year, but not 1900.',
              [R`\text{Leap years} = 25 - 1 = 24`, '100 ÷ 4 = 25. Take away the century year.'],
              [R`\text{Ordinary years} = 100 - 24 = 76`, ''],
              [R`24 \times 2 + 76 \times 1 = 124`, 'A leap year has 2 odd days. An ordinary year has 1.'],
              [R`124 = 17 \times 7 + 5`, '17 × 7 = 119, and 124 − 119 = 5.'],
              [R`\text{Odd days} = \boxed{5}`, ''],
              R`So 200 years: $2 \times 5 = 10 \to 3$. 300 years: $3 \times 5 = 15 \to 1$. 400 years: $20 + 1 = 21 \to 0$, because the 400th year is a leap year.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Leap year: divides by 4. A century year must divide by 400: 2000 yes, 1900 no.`,
            R`Same date, one year on: $+1$ day, or $+2$ if the span passes 29 February. Going back: subtract.`,
            R`100 years $\to 5$, 200 $\to 3$, 300 $\to 1$, 400 $\to 0$ odd days.`] },
        ],
      },
      {
        id: 'angle', title: 'The angle between the hands', line: 'Both hands move. The hour hand moves <em>0.5° a minute</em>.',
        say: 'The minute hand turns 6° a minute, so at H:M it is at 6M. The hour hand is at 30H + 0.5M. The difference is 30H − 5.5M.',
        preview: { type: 'clkFace', h: 3, m: 30 },
        screens: [
          { kind: 'explore', h: 'Set a time and read both hands.', say: 'Move the sliders. Read both angles clockwise from 12. The shaded part is the angle between the hands.', w: { type: 'clkFace', h: 3, m: 30 } },
          { kind: 'check', h: 'What is the angle between the hands at 3:30?', opts: ['75°', '90°', '60°', '105°'], ans: 0, trap: 1,
            trapWhy: '90° keeps the hour hand on 3. But in 30 minutes the hour hand moves 15° towards 4.',
            work: [
              [R`\text{Minute hand} = 30 \times 6^\circ = 180^\circ`, '6° a minute (360 ÷ 60). Angles are from 12.'],
              [R`\text{Hour hand} = 3 \times 30^\circ + 30 \times 0.5^\circ`, '30° an hour (360 ÷ 12). 0.5° a minute (30 ÷ 60).'],
              [R`= 90^\circ + 15^\circ = 105^\circ`, ''],
              [R`\text{Angle} = 180^\circ - 105^\circ = \boxed{75^\circ}`, 'Take the smaller hand angle from the bigger.'],
              R`Formula: $|30H - 5.5M| = |90 - 165| = 75^\circ$.`,
            ] },
          { kind: 'explore', h: 'More than 180°? Take the other side.', say: 'Set 10:10. The formula gives 245°. The angle between the hands is the smaller one: 360° − 245° = 115°.', w: { type: 'clkFace', h: 10, m: 10 } },
          { kind: 'check', h: 'What is the angle between the hands at 10:10?', opts: ['120°', '245°', '115°', '105°'], ans: 2, trap: 1,
            trapWhy: '245° is the angle the long way round. The angle between the hands is the smaller one, so take 360° − 245°.',
            work: [
              [R`30H - 5.5M = 30 \times 10 - 5.5 \times 10`, 'H = 10, M = 10.'],
              [R`= 300 - 55 = 245^\circ`, ''],
              [R`245^\circ > 180^\circ`, 'This is the reflex angle, the long way round.'],
              [R`360^\circ - 245^\circ = \boxed{115^\circ}`, ''],
              R`120° keeps the hour hand on 10. In 10 minutes it moves 5° towards 11.`,
            ], w: { type: 'clkFace', h: 10, m: 10 } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Minute hand: $6^\circ$ a minute. Hour hand: $30^\circ$ an hour and $0.5^\circ$ a minute.`,
            R`Angle at H:M $= |30H - 5.5M|$. If it is more than $180^\circ$, take $360^\circ$ minus it.`] },
        ],
      },
      {
        id: 'meet', title: 'When the hands meet', line: 'The minute hand <em>gains 5.5° a minute</em> on the hour hand.',
        say: 'Treat the hands as two runners on a track. The minute hand gains 6° − 0.5° = 5.5° each minute. Divide the gap it must gain by 5.5.',
        preview: { type: 'clkFace', h: 3, m11: 180, marks: true },
        screens: [
          { kind: 'explore', h: 'Jump to the exact times.', say: 'Tap a button. The hands meet, stand at right angles or stand opposite at these exact times. Change the hour and see the times change.', w: { type: 'clkFace', h: 3, m: 10, marks: true } },
          { kind: 'check', h: 'At what time between 4 and 5 o\'clock do the hands meet?', opts: ['21 min past 4', '22 2/11 min past 4', '21 9/11 min past 4', '20 min past 4'], ans: 2, trap: 3,
            trapWhy: 'At 20 min past 4 the minute hand is on 4. But by then the hour hand has moved on by 10°.',
            work: [
              [R`\text{At 4:00, gap} = 4 \times 30^\circ = 120^\circ`, 'The hour hand is on 4. The minute hand is on 12.'],
              [R`\text{Gain} = 6^\circ - 0.5^\circ = 5.5^\circ \text{ a minute}`, ''],
              [R`\text{Time} = \dfrac{120}{5.5} = \dfrac{240}{11}`, 'Multiply the top and the bottom by 2. Now there is no decimal.'],
              [R`= \boxed{21\tfrac{9}{11} \text{ min past 4}}`, '11 × 21 = 231, and 240 − 231 = 9.'],
              [R`\text{Check: } 5.5 \times \dfrac{240}{11} = 120 \;\checkmark`, 'The minute hand gains exactly the gap.'],
              R`The gap is $30H$, so the time is $30H \div 5.5 = \dfrac{60H}{11}$ min past H.`,
            ], w: { type: 'clkFace', h: 4, m11: 240, marks: true } },
          { kind: 'explore', h: 'Between 11 and 12 the hands do not meet.', say: 'Set the hour to 11. The next meeting is at 12:00, which starts the next hour. So in 12 hours the hands meet 11 times, not 12.', w: { type: 'clkFace', h: 11, m: 30, marks: true } },
          { kind: 'check', h: 'How many times do the hands of a clock meet in a day (24 hours)?', opts: ['22', '24', '11', '44'], ans: 0, trap: 1,
            trapWhy: '24 gives one meeting every hour. But the hands meet every 65 5/11 minutes, a little more than an hour.',
            work: [
              [R`\text{Meet every } \dfrac{360}{5.5} = \dfrac{720}{11} \text{ min}`, 'After a meeting, the minute hand must gain a full 360°.'],
              [R`= 65\tfrac{5}{11} \text{ min}`, '11 × 65 = 715, and 720 − 715 = 5.'],
              [R`\text{In 12 h: } 720 \div \dfrac{720}{11} = 11`, '12 hours = 720 minutes.'],
              [R`\text{In 24 h: } 2 \times 11 = \boxed{22}`, ''],
              R`In 24 hours the hands are opposite 22 times and at right angles 44 times (twice for each meeting gap).`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Gain $= 5.5^\circ$ a minute. Time $= \dfrac{\text{angle to gain}}{5.5}$. Meet at $\dfrac{60H}{11}$ min past H.`,
            R`In 24 h: meet 22 times, opposite 22 times, right angles 44 times.`,
            R`Mirror image: the real time and the mirror time add to 12:00. So 3:20 shows as 8:40, and 3:00 as 9:00.`] },
        ],
      },
    ],
    patterns: [
      {
        id: 'day-of-date', title: 'The day of any date',
        q: 'On what day of the week did 15 August 1947 fall?',
        opts: ['Thursday', 'Friday', 'Saturday', 'Monday'], ans: 1, trap: 2,
        trapWhy: 'Saturday counts 1947 as a full year. Only 1946 years are complete. For 1947, count the days up to 15 August.',
        steps: [
          { h: 'Odd days in the complete years', work: [
            [R`1946 = 1600 + 300 + 46`, 'Years before 1947 are complete. Split them into centuries.'],
            [R`1600 \text{ years} \to 0`, '400 years have 0 odd days (idea 2). 1600 = 4 × 400.'],
            [R`300 \text{ years} \to 1`, 'From idea 2: 300 years give 1 odd day.'],
            [R`46 \text{ years: } 11 \text{ leap} + 35`, 'Leap years 1904, 1908, …, 1944: there are 11.'],
            [R`11 \times 2 + 35 \times 1 = 57`, ''],
            [R`57 = 8 \times 7 + 1 \to 1`, 'Remove the full weeks.'],
          ] },
          { h: 'Odd days in 1947 up to 15 August', work: [
            [R`\text{Jan to Jul: } 3{+}0{+}3{+}2{+}3{+}2{+}3`, '31 days give 3, 30 days give 2. 1947 is not a leap year, so February gives 0.'],
            [R`= 16`, ''],
            [R`\text{August: } 15 = 2 \times 7 + 1 \to 1`, 'Count the days of August up to the 15th.'],
            [R`16 + 1 = 17`, ''],
            [R`17 = 2 \times 7 + 3 \to 3`, 'Remove the full weeks.'],
          ] },
          { h: 'Add and read the day', work: [
            [R`0 + 1 + 1 + 3 = 5`, ''],
            [R`5 \to \boxed{\text{Friday}}`, 'Codes: 0 Sunday, 1 Monday, 2 Tuesday, 3 Wednesday, 4 Thursday, 5 Friday, 6 Saturday.'],
            R`Why 0 is Sunday: the count starts on 1 January of year 1, a Monday. So 1 odd day is Monday.`,
          ] },
        ],
        idea: 'Add the odd days of the complete centuries, the complete years and the days of the last year.', shortcut: R`\text{Day code} = \text{total odd days} \bmod 7`, trapNote: 'Count only the complete years before the given year. Then count the days of the given year up to the date.',
      },
      {
        id: 'year-back', title: 'One year back across 29 February',
        q: '1 March 2024 was a Friday. What day of the week was 1 March 2023?',
        opts: ['Thursday', 'Saturday', 'Wednesday', 'Tuesday'], ans: 2, trap: 0,
        trapWhy: 'Thursday steps back only 1 day, because 2023 is an ordinary year. But the span from March 2023 to March 2024 passes 29 February 2024.',
        steps: [
          { h: 'Find the February in the span', work: [
            'The span runs from 1 March 2023 to 1 March 2024. Its February is February 2024.',
            [R`2024 \div 4 = 506`, '2024 divides by 4. So 29 February 2024 is in the span.'],
            [R`\text{Days} = 366 = 52 \times 7 + 2`, 'So there are 2 odd days.'],
          ], w: { type: 'calWheel', mode: 'years', y: 2024, mo: 3, d: 1, n: -1, min: -4, max: 2 } },
          { h: 'Count back', work: [
            [R`\text{Friday} - 2 = \boxed{\text{Wednesday}}`, 'Going back in time, move the day backward: Thursday, Wednesday.'],
            [R`\text{Check: Wednesday} + 2 = \text{Friday} \;\checkmark`, ''],
          ] },
        ],
        idea: 'The year that matters is the one whose February lies inside the span.', shortcut: R`\pm 1 \text{ (365 days)},\; \pm 2 \text{ (366 days)}`, trapNote: 'For dates in March to December, the leap year is the later year. For dates from 1 January to 28 February, it is the earlier year.',
      },
      {
        id: 'angle-945', title: 'Angle when the hands look together',
        q: 'What is the angle between the hands of a clock at 9:45?',
        opts: ['0°', '30°', '17.5°', '22.5°'], ans: 3, trap: 0,
        trapWhy: '0° puts both hands on 9. But in 45 minutes the hour hand moves 22.5° towards 10.',
        steps: [
          { h: 'Place each hand', work: [
            [R`\text{Minute hand} = 45 \times 6^\circ = 270^\circ`, 'The minute hand is on 9.'],
            [R`\text{Hour hand} = 9 \times 30^\circ + 45 \times 0.5^\circ`, ''],
            [R`= 270^\circ + 22.5^\circ = 292.5^\circ`, 'The hour hand is three-quarters of the way to 10.'],
          ], w: { type: 'clkFace', h: 9, m: 45 } },
          { h: 'Take the difference', work: [
            [R`292.5^\circ - 270^\circ = \boxed{22.5^\circ}`, ''],
            R`Formula: $|30 \times 9 - 5.5 \times 45| = |270 - 247.5| = 22.5^\circ$.`,
          ] },
        ],
        idea: 'The hour hand never waits on the number. It moves 0.5° each minute.', shortcut: R`\theta = |30H - 5.5M|`, trapNote: 'At M minutes past, the hour hand is M/2 degrees past the hour mark.',
      },
      {
        id: 'opposite', title: 'When the hands are opposite',
        q: 'At what time between 2 and 3 o\'clock are the hands of a clock opposite each other?',
        opts: ['43 7/11 min past 2', '40 min past 2', '45 min past 2', '42 6/11 min past 2'], ans: 0, trap: 1,
        trapWhy: 'At 40 min past 2 the minute hand is on 8, opposite the 2. But the hour hand has moved on by 20°.',
        steps: [
          { h: 'Find the angle to gain', work: [
            [R`\text{At 2:00, gap} = 2 \times 30^\circ = 60^\circ`, 'The minute hand is on 12. The hour hand is 60° ahead.'],
            'Opposite means 180° apart. The minute hand must catch up 60°, then go 180° ahead.',
            [R`\text{Gain needed} = 60^\circ + 180^\circ = 240^\circ`, ''],
          ] },
          { h: 'Divide by the gain per minute', work: [
            [R`\text{Time} = \dfrac{240}{5.5} = \dfrac{480}{11}`, 'The gain is 5.5° a minute. Multiply the top and the bottom by 2.'],
            [R`= \boxed{43\tfrac{7}{11} \text{ min past 2}}`, '11 × 43 = 473, and 480 − 473 = 7.'],
            [R`\text{Check: } 5.5 \times \dfrac{480}{11} = 240^\circ`, ''],
            [R`|60 - 240| = 180^\circ \;\checkmark`, 'The formula |30H − 5.5M| gives 180°.'],
          ], w: { type: 'clkFace', h: 2, m11: 480, marks: true } },
        ],
        idea: 'Find the angle the minute hand must gain. Divide it by 5.5.', shortcut: R`M = \dfrac{30H + 180}{5.5}`, trapNote: R`When $30H \ge 180$ (from 6 o'clock on), use $\dfrac{30H - 180}{5.5}$ instead.`,
      },
    ],
    practice: [
      { ref: 'p1-2009-12-I-q025', work: [
        'The span runs from 1 January 1995 to 1 January 1996. Its February is February 1995.',
        [R`1995 \div 4 = 498.75`, '1995 does not divide by 4. So February 1995 has 28 days.'],
        [R`\text{Days} = 365 = 52 \times 7 + 1`, 'One odd day.'],
        [R`\text{Sunday} + 1 = \boxed{\text{Monday}}`, ''],
      ], w: { type: 'calWheel', mode: 'years', y: 1995, mo: 1, d: 1, n: 1, min: 0, max: 5 } },
      { ref: 'p1-2010-06-I-q026', work: [
        'The span runs from 12 January 1979 to 12 January 1980. Its February is February 1979.',
        [R`1979 \div 4 = 494.75`, '1979 is not a leap year. 29 February 1980 comes after 12 January 1980, so it is outside the span.'],
        [R`\text{Days} = 365 \to 1 \text{ odd day}`, ''],
        [R`\text{Saturday} - 1 = \boxed{\text{Friday}}`, 'Going back in time, move the day backward.'],
        [R`\text{Check: Friday} + 1 = \text{Saturday} \;\checkmark`, ''],
        'The trap: 1980 is a leap year, but its 29 February is after 12 January.',
      ], w: { type: 'calWheel', mode: 'years', y: 1980, mo: 1, d: 12, n: -1, min: -3, max: 2 } },
      { q: 'Today is Monday. What day of the week will it be 100 days from today?', opts: ['Tuesday', 'Thursday', 'Wednesday', 'Friday'], ans: 2, trap: 0,
        trapWhy: 'Tuesday counts today as the first day. The 100 days start tomorrow.',
        work: [
          [R`100 = 14 \times 7 + 2`, '14 × 7 = 98, and 100 − 98 = 2.'],
          [R`\text{Odd days} = 2`, 'The 14 full weeks bring you back to Monday.'],
          [R`\text{Monday} + 2 = \boxed{\text{Wednesday}}`, ''],
        ], w: { type: 'calWheel', mode: 'days', start: 1, n: 100 } },
      { q: 'Which of these days can never be the last day of a century?', opts: ['Friday', 'Sunday', 'Wednesday', 'Tuesday'], ans: 3, trap: 1,
        trapWhy: 'Sunday is possible. 400 years have 0 odd days, so a century such as 2000 ends on Sunday.',
        work: [
          'Count the odd days from the start of the calendar to the end of each century in a 400-year cycle.',
          [R`100 \text{ years} \to 5 \to \text{Friday}`, 'From idea 2. Code 5 is Friday.'],
          [R`200 \text{ years} \to 3 \to \text{Wednesday}`, ''],
          [R`300 \text{ years} \to 1 \to \text{Monday}`, ''],
          [R`400 \text{ years} \to 0 \to \text{Sunday}`, 'Then the cycle repeats.'],
          [R`\text{Never: Tue, Thu, Sat} \;\Rightarrow\; \boxed{\text{Tuesday}}`, ''],
        ] },
      { q: 'On what day of the week did 26 January 1950 fall?', opts: ['Thursday', 'Friday', 'Wednesday', 'Sunday'], ans: 0, trap: 1,
        trapWhy: 'Friday counts 1950 as a full year. Only the 1949 years before 1950 are complete.',
        work: [
          [R`1949 = 1600 + 300 + 49`, 'The complete years before 1950.'],
          [R`1600 \to 0,\; 300 \to 1`, 'From idea 2.'],
          [R`49 \text{ years: } 12 \text{ leap} + 37`, 'Leap years 1904, 1908, …, 1948: there are 12.'],
          [R`12 \times 2 + 37 = 24 + 37 = 61`, 'A leap year has 2 odd days. An ordinary year has 1.'],
          [R`61 = 8 \times 7 + 5 \to 5`, 'Remove the full weeks.'],
          [R`\text{January: } 26 = 3 \times 7 + 5 \to 5`, 'The days of 1950 up to 26 January.'],
          [R`0 + 1 + 5 + 5 = 11`, ''],
          [R`11 = 7 + 4 \to 4`, 'Remove the full week.'],
          [R`4 \to \boxed{\text{Thursday}}`, 'Code 4 is Thursday.'],
        ] },
      { q: 'Which is the next year after 2026 with exactly the same calendar as 2026?', opts: ['2032', '2031', '2037', '2036'], ans: 2, trap: 0,
        trapWhy: '1 January 2032 falls on the same day as 1 January 2026. But 2032 is a leap year, so its dates shift after February.',
        work: [
          'Two years share a calendar if they start on the same day and have the same length. 2026 is an ordinary year.',
          [R`2026 \text{ to } 2031: 1{+}1{+}2{+}1{+}1{+}1 = 7`, '2028 is a leap year. 7 odd days = 0. So 2032 starts on the same day.'],
          'But 2032 is a leap year. Keep going.',
          [R`2032 \text{ to } 2036: 2{+}1{+}1{+}1{+}2 = 7`, '2032 and 2036 are leap years. 7 odd days = 0 again.'],
          [R`2037 \div 4 = 509.25`, '2037 is an ordinary year, like 2026.'],
          [R`\text{Answer} = \boxed{2037}`, ''],
        ] },
      { q: 'What is the angle between the hands of a clock at 5:15?', opts: ['75°', '67.5°', '60°', '72.5°'], ans: 1, trap: 2,
        trapWhy: '60° keeps the hour hand on 5. In 15 minutes it moves 7.5° towards 6.',
        work: [
          [R`\text{Minute hand} = 15 \times 6^\circ = 90^\circ`, 'The minute hand is on 3.'],
          [R`\text{Hour hand} = 5 \times 30^\circ + 15 \times 0.5^\circ`, ''],
          [R`= 150^\circ + 7.5^\circ = 157.5^\circ`, ''],
          [R`157.5^\circ - 90^\circ = \boxed{67.5^\circ}`, ''],
          R`Formula: $|30 \times 5 - 5.5 \times 15| = |150 - 82.5| = 67.5^\circ$.`,
        ], w: { type: 'clkFace', h: 5, m: 15 } },
      { q: 'Through what angle does the hour hand of a clock turn in 2 hours 20 minutes?', opts: ['70°', '60°', '140°', '840°'], ans: 0, trap: 2,
        trapWhy: '140° takes 1° a minute. The hour hand moves only 0.5° a minute.',
        work: [
          [R`2 \text{ h } 20 \text{ min} = 120 + 20 = 140 \text{ min}`, '1 hour = 60 minutes.'],
          [R`\text{Hour hand: } 0.5^\circ \text{ a minute}`, '30° in 60 minutes.'],
          [R`140 \times 0.5^\circ = \boxed{70^\circ}`, ''],
          [R`\text{Check: } 2 \times 30^\circ + 20 \times 0.5^\circ = 70^\circ \;\checkmark`, '30° for each full hour, then 0.5° a minute.'],
        ] },
      { q: 'At what time between 6 and 7 o\'clock are the hands of a clock together?', opts: ['30 min past 6', '33 min past 6', '32 4/11 min past 6', '32 8/11 min past 6'], ans: 3, trap: 0,
        trapWhy: 'At 30 min past 6 the minute hand is on 6. But the hour hand has moved 15° past 6.',
        work: [
          [R`\text{At 6:00, gap} = 6 \times 30^\circ = 180^\circ`, 'The minute hand must gain 180°.'],
          [R`\text{Time} = \dfrac{180}{5.5} = \dfrac{360}{11}`, 'The gain is 5.5° a minute. Multiply the top and the bottom by 2.'],
          [R`= \boxed{32\tfrac{8}{11} \text{ min past 6}}`, '11 × 32 = 352, and 360 − 352 = 8.'],
          [R`\text{Check: } \dfrac{60 \times 6}{11} = \dfrac{360}{11} \;\checkmark`, 'The shortcut 60H/11 gives the same time.'],
        ], w: { type: 'clkFace', h: 6, m11: 360, marks: true } },
      { q: 'How many times in a day (24 hours) are the hands of a clock at right angles?', opts: ['48', '24', '22', '44'], ans: 3, trap: 0,
        trapWhy: '48 takes two right angles in every hour. But the hands meet only 22 times a day, and each gap between meetings holds 2 right angles.',
        work: [
          [R`\text{Meetings in 24 h} = 22`, 'From idea 4: the hands meet every 65 5/11 minutes.'],
          'Between two meetings the minute hand gains 360°. On the way it is 90° ahead once and 270° ahead once.',
          [R`\text{Right angles} = 22 \times 2 = \boxed{44}`, ''],
          R`From 2 to 3 and from 8 to 9 there is only one right angle. The second falls exactly at 3:00 or 9:00 and counts in the next hour. So 12 h gives $24 - 2 = 22$, and 24 h gives $2 \times 22 = 44$.`,
        ] },
      { q: 'A clock shows 4:25. What time does its image in a plane mirror show?', opts: ['7:35', '8:35', '7:25', '8:25'], ans: 0, trap: 2,
        trapWhy: '7:25 flips only the hour hand. The mirror flips the minute hand too.',
        work: [
          'A mirror flips the clock from left to right. The real time and the mirror time add up to 12:00. If the minutes are 00, use 12:00 − time: 3:00 → 9:00.',
          [R`12{:}00 = 11{:}60`, 'Borrow 1 hour as 60 minutes, so you can subtract the minutes.'],
          [R`11{:}60 - 4{:}25 = 7{:}35`, '11 − 4 = 7 hours. 60 − 25 = 35 minutes.'],
          [R`\text{Mirror time} = \boxed{7{:}35}`, ''],
          [R`\text{Check: } 7{:}35 + 4{:}25 = 12{:}00 \;\checkmark`, ''],
        ] },
    ],
    sheet: [
      ['Odd days', R`Days left after full weeks. Ordinary year $\to 1$, leap year $\to 2$. Month: 31 days $\to 3$, 30 $\to 2$, February $\to 0$ or $1$.`],
      ['Leap year', R`Divides by 4. A century year must divide by 400: 2000 yes, 1900 no.`],
      ['Centuries', R`100 years $\to 5$, 200 $\to 3$, 300 $\to 1$, 400 $\to 0$ odd days. A century never ends on Tuesday, Thursday or Saturday.`],
      ['Day codes', R`0 Sunday, 1 Monday, 2 Tuesday, 3 Wednesday, 4 Thursday, 5 Friday, 6 Saturday.`],
      ['One year on', R`Same date: $+1$ day, or $+2$ if the span passes 29 February. Going back: subtract.`],
      ['Clock angle', R`Minute hand $6^\circ$ a minute, hour hand $0.5^\circ$. Angle $= |30H - 5.5M|$; above $180^\circ$, take $360^\circ$ minus it.`],
      ['Hands', R`Gain $5.5^\circ$ a minute. Meet at $\dfrac{60H}{11}$ min past H, every $65\tfrac{5}{11}$ min. In 24 h: meet 22, opposite 22, right angles 44.`],
      ['Mirror', R`Real time + mirror time = 12:00. Subtract from 11:60 when there are minutes (4:25 → 7:35); from 12:00 when the minutes are 00 (3:00 → 9:00).`],
    ],
  });
})();
