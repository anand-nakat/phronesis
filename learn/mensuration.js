/* Learn chapter: Area and perimeter */
(() => {
  const n2 = (x) => { const v = r2(x); return Math.abs(v) >= 1000 ? v.toLocaleString('en-IN') : String(v); };
  const sld = (cls, lab, min, max, step, val) => `<label>${lab} <b class="v${cls}"></b><input class="ln-slider ${cls}" type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${lab}"></label>`;
  const segH = (opts) => `<div class="ln-seg">${opts.map(([k, t]) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`;
  const wireSeg = (root, start, draw) => {
    const bs = root.querySelectorAll('.ln-seg button');
    let k = start;
    const set = (x) => { k = x; bs.forEach((b) => b.classList.toggle('on', b.dataset.k === k)); draw(); };
    bs.forEach((b) => (b.onclick = () => set(b.dataset.k)));
    return { get: () => k, set };
  };
  const vtext = (x, y, t, cls) => `<text x="${x}" y="${y}" text-anchor="middle" transform="rotate(-90 ${x} ${y})"${cls ? ` class="${cls}"` : ''}>${t}</text>`;

  // plane figures: mode 'fence' (rectangle: fence vs carpet), 'same' (fixed fence), 'unit' (1 m² in cm²), 'tri' (half a box), 'right' (Pythagoras)
  LW.msFig = function (root, o) {
    const m = o.mode || 'fence', u = o.u || (m === 'tri' || m === 'right' ? 'cm' : 'm'), st = o.step || 1;
    const ctl = {
      fence: () => sld('l', 'Length', st, o.lmax || 12, st, o.l ?? 8) + sld('b', 'Breadth', st, o.bmax || 8, st, o.b ?? 5),
      same: () => sld('l', 'Length', 1, o.P / 2 - 1, 1, o.l ?? 9),
      tri: () => sld('l', 'Base', 2, 12, 1, o.l ?? 10) + sld('b', 'Height', 1, 8, 1, o.b ?? 6) + sld('x', 'Top corner', 0, 100, 10, o.x ?? 30),
      right: () => sld('l', 'Base', 1, 15, 1, o.l ?? 4) + sld('b', 'Height', 1, 15, 1, o.b ?? 3),
      unit: () => '',
    }[m]();
    const H = m === 'unit' ? 200 : 206;
    root.innerHTML = `<div class="ln-ms">${m === 'unit' ? segH([['m', 'In metres'], ['cm', 'In centimetres']]) : ''}
      <svg class="ln-ms-svg" viewBox="0 0 300 ${H}" role="img" aria-label="Shape"></svg>
      ${ctl ? `<div class="ln-ms-ctl">${ctl}</div>` : ''}<p class="ln-res"></p></div>`;
    const svg = $('svg', root), res = $('.ln-res', root);
    const g = (c) => { const e = $('.ln-slider.' + c, root); return e ? +e.value : 0; };
    const show = (c, t) => { const e = $('.v' + c, root); if (e) e.textContent = t; };
    const draw = () => {
      let s = '';
      if (m === 'fence' || m === 'same') {
        const l = g('l'), b = m === 'same' ? o.P / 2 - l : g('b'), mx = m === 'same' ? o.P / 2 - 1 : 0;
        const k = m === 'same' ? 160 / mx : Math.min(240 / (o.lmax || 12), 160 / (o.bmax || 8)), x0 = 30 + (240 - l * k) / 2, y0 = 12 + (160 - b * k);
        if (k >= 9) for (let i = 0; i < l; i++) for (let j = 0; j < b; j++) s += `<rect class="cell" x="${x0 + i * k + 1}" y="${y0 + j * k + 1}" width="${k - 2}" height="${k - 2}" rx="2"/>`;
        else s += `<rect class="cell" x="${x0}" y="${y0}" width="${l * k}" height="${b * k}"/>`;
        s += `<rect class="fence" x="${x0}" y="${y0}" width="${l * k}" height="${b * k}" rx="2"/>
          <text x="${x0 + (l * k) / 2}" y="${y0 + b * k + 22}" text-anchor="middle" class="ink">${l} ${u}</text>${vtext(x0 - 10, y0 + (b * k) / 2, `${b} ${u}`, 'ink')}`;
        show('l', `${l} ${u}`); show('b', `${b} ${u}`);
        const A = l * b, P = 2 * (l + b);
        if (m === 'fence') res.innerHTML = `Fence (perimeter) = 2 × (${l} + ${b}) = <b>${P} ${u}</b>. Carpet (area) = ${l} × ${b} = <b>${A} ${u}²</b>: ${A} squares of 1 ${u} × 1 ${u}.`;
        else {
          const q = o.P / 4;
          res.innerHTML = `Breadth = ${o.P / 2} − ${l} = ${b} ${u}. Fence = 2 × (${l} + ${b}) = ${o.P} ${u}, always. Area = ${l} × ${b} = <b>${A} ${u}²</b>. `
            + (l === b ? 'This is a square. It gives the <b>largest</b> area for this fence.' : `The square ${q} × ${q} gives ${q * q} ${u}², more than this.`);
        }
      } else if (m === 'unit') {
        const cm = seg.get() === 'cm', x0 = 24, y0 = 12, S = 160, c = S / 10;
        for (let i = 1; i < 10; i++) s += `<line class="grid" x1="${x0 + i * c}" y1="${y0}" x2="${x0 + i * c}" y2="${y0 + S}"/><line class="grid" x1="${x0}" y1="${y0 + i * c}" x2="${x0 + S}" y2="${y0 + i * c}"/>`;
        s = `<rect class="cell" x="${x0}" y="${y0}" width="${S}" height="${S}"/>` + s + `<rect class="fence thin" x="${x0}" y="${y0}" width="${S}" height="${S}"/>`;
        if (cm) s += `<rect class="one" x="${x0 + S - c}" y="${y0}" width="${c}" height="${c}"/><line class="ptr" x1="${x0 + S}" y1="${y0 + c / 2}" x2="${x0 + S + 10}" y2="${y0 + 16}"/>
          <text x="${x0 + S + 14}" y="${y0 + 20}" class="wa">10 cm × 10 cm</text><text x="${x0 + S + 14}" y="${y0 + 37}" class="wa">= 100 cm²</text>
          <text x="${x0 + S + 14}" y="${y0 + 90}">100 small</text><text x="${x0 + S + 14}" y="${y0 + 106}">squares</text>`;
        else s += `<text x="${x0 + S + 14}" y="${y0 + 84}" class="ink">1 square</text><text x="${x0 + S + 14}" y="${y0 + 101}" class="ink">metre</text>`;
        s += `<text x="${x0 + S / 2}" y="${y0 + S + 22}" text-anchor="middle" class="ink">${cm ? '100 cm' : '1 m'}</text>`;
        res.innerHTML = cm
          ? '100 cm × 100 cm = <b>10,000 cm²</b>. It is 100 small squares of 100 cm² each. So 1 m² = 10,000 cm², not 100 cm².'
          : '1 m × 1 m = <b>1 m²</b>. Now tap "In centimetres" and look at the same square.';
      } else if (m === 'tri') {
        const l = g('l'), h = g('b'), x = g('x'), k = 20, x0 = 30 + (240 - l * k) / 2, yb = 172, top = yb - h * k, ax = x0 + (l * k * x) / 100;
        s += `<rect class="box" x="${x0}" y="${top}" width="${l * k}" height="${h * k}"/>
          <polygon class="tri" points="${x0},${yb} ${x0 + l * k},${yb} ${ax},${top}"/>
          <line class="hl" x1="${ax}" y1="${top}" x2="${ax}" y2="${yb}"/>
          <text x="${x0 + (l * k) / 2}" y="${yb + 22}" text-anchor="middle" class="ink">base ${l} ${u}</text>
          ${vtext(x0 - 10, top + (h * k) / 2, `height ${h} ${u}`, 'ink')}`;
        show('l', `${l} ${u}`); show('b', `${h} ${u}`); show('x', x === 0 || x === 100 ? 'at the end' : `${x}% along`);
        res.innerHTML = `Area = ½ × base × height = ½ × ${l} × ${h} = <b>${n2((l * h) / 2)} ${u}²</b>. That is half of the ${l} × ${h} box (${l * h} ${u}²). Move the top corner: the area stays the same.`;
      } else if (m === 'right') {
        const a = g('l'), b = g('b'), k = Math.min(200 / a, 140 / b, 34), x0 = 60, yb = 172, c2 = a * a + b * b, c = Math.sqrt(c2), whole = Number.isInteger(c);
        const bx = x0 + a * k, ty = yb - b * k;
        s += `<polygon class="tri" points="${x0},${yb} ${bx},${yb} ${x0},${ty}"/>
          <path class="mark" d="M${x0 + 10} ${yb}V${yb - 10}H${x0}"/>
          <line class="hyp" x1="${bx}" y1="${yb}" x2="${x0}" y2="${ty}"/>
          <text x="${x0 + (a * k) / 2}" y="${yb + 22}" text-anchor="middle" class="ink">a = ${a}</text>
          ${vtext(x0 - 10, yb - (b * k) / 2, `b = ${b}`, 'ink')}
          <text x="${(x0 + bx) / 2 + 8}" y="${(yb + ty) / 2 - 6}" class="ac">c = ${whole ? c : '√' + c2}</text>`;
        show('l', `${a} ${u}`); show('b', `${b} ${u}`);
        res.innerHTML = `c² = a² + b² = ${a * a} + ${b * b} = ${c2}. So c = √${c2} = <b>${whole ? c : '≈ ' + r2(c)} ${u}</b>. `
          + (whole ? `A whole number: ${Math.min(a, b)}, ${Math.max(a, b)}, ${c} is a Pythagoras triple.` : 'Not a whole number. Try 3 and 4, 6 and 8, or 5 and 12.');
      }
      svg.innerHTML = s;
    };
    const seg = m === 'unit' ? wireSeg(root, o.start || 'm', draw) : null;
    root.querySelectorAll('input').forEach((i) => (i.oninput = draw));
    if (seg) seg.set(o.start || 'm'); else draw();
  };

  // circle: radius slider; the rim unrolled as a straight line (about 3.14 diameters); full or half circle
  LW.msCircle = function (root, o) {
    const u = o.u || 'cm';
    root.innerHTML = `<div class="ln-ms">${o.seg === false ? '' : segH([['full', 'Full circle'], ['half', 'Half circle']])}
      <svg class="ln-ms-svg" viewBox="0 0 304 170" role="img" aria-label="Circle"></svg>
      <div class="ln-ms-ctl">${sld('r', 'Radius', o.step || 3.5, o.max || 14, o.step || 3.5, o.r ?? 7)}</div><p class="ln-res"></p></div>`;
    const svg = $('svg', root), res = $('.ln-res', root), sl = $('.ln-slider.r', root);
    let half = o.start === 'half';
    const draw = () => {
      const r = +sl.value, k = 42 / (o.max || 14), R = r * k, cx = 152, cy = 62, x0 = 20, y = 140, pr = (22 * r) / 7, C = 2 * pr, A = pr * r;
      $('.vr', root).textContent = `${r} ${u}`;
      let s = '';
      if (half) {
        s += `<path class="disc" d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}Z"/><path class="rim" d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}"/>
          <line class="dia" x1="${cx - R}" y1="${cy}" x2="${cx + R}" y2="${cy}"/>
          <line class="rim" x1="${x0}" y1="${y}" x2="${x0 + pr * k}" y2="${y}"/><line class="dia" x1="${x0 + pr * k}" y1="${y}" x2="${x0 + (pr + 2 * r) * k}" y2="${y}"/>
          <line class="tick" x1="${x0 + pr * k}" y1="${y - 6}" x2="${x0 + pr * k}" y2="${y + 6}"/>
          <text x="${x0 + (pr * k) / 2}" y="${y + 20}" text-anchor="middle" class="se">πr = ${n2(pr)}</text>
          <text x="${x0 + (pr + r) * k}" y="${y + 20}" text-anchor="middle" class="ac">2r = ${2 * r}</text>
          <text x="${x0}" y="${y - 12}">Edge unrolled: ${n2(pr + 2 * r)} ${u}</text>`;
        res.innerHTML = `Perimeter = curved edge + straight edge = πr + 2r = ${n2(pr)} + ${2 * r} = <b>${n2(pr + 2 * r)} ${u}</b>. Do not forget the straight edge. Area = ½ × πr² = <b>${n2(A / 2)} ${u}²</b>.`;
      } else {
        s += `<circle class="disc" cx="${cx}" cy="${cy}" r="${R}"/><rect class="rsq" x="${cx}" y="${cy - R}" width="${R}" height="${R}"/><circle class="rim" cx="${cx}" cy="${cy}" r="${R}"/>
          <line class="dia" x1="${cx}" y1="${cy}" x2="${cx + R}" y2="${cy}"/><circle class="dot" cx="${cx}" cy="${cy}" r="2.5"/>
          <text x="${cx + R + 6}" y="${cy + 4}" class="ac">r</text>
          <line class="rim" x1="${x0}" y1="${y}" x2="${x0 + C * k}" y2="${y}"/>`;
        for (let i = 0; i <= 3; i++) {
          const tx_ = x0 + i * 2 * r * k;
          s += `<line class="tick" x1="${tx_}" y1="${y - 6}" x2="${tx_}" y2="${y + 6}"/>${i ? `<text x="${tx_ - r * k}" y="${y + 20}" text-anchor="middle" class="se">${i === 1 ? '1 d' : i + ' d'}</text>` : ''}`;
        }
        s += `<text x="${x0}" y="${y - 12}">Rim unrolled: ${n2(C)} ${u}</text>`;
        res.innerHTML = `Circumference = 2πr = 2 × 22/7 × ${r} = <b>${n2(C)} ${u}</b>: a little more than 3 diameters. Area = πr² = 22/7 × ${r} × ${r} = <b>${n2(A)} ${u}²</b>: a little more than 3 squares of r × r.`;
      }
      svg.innerHTML = s;
    };
    if (o.seg !== false) wireSeg(root, half ? 'half' : 'full', () => { half = $('.ln-seg button.on', root).dataset.k === 'half'; draw(); }).set(half ? 'half' : 'full');
    else draw();
    sl.oninput = draw;
  };

  // a field with a path of width w, outside or inside; path = outer rectangle − inner rectangle; cost = area × rate
  LW.msPath = function (root, o) {
    const l = o.l, b = o.b, wm = o.wmax || 4, rate = o.rate, u = 'm';
    root.innerHTML = `<div class="ln-ms">${segH([['out', 'Path outside'], ['in', 'Path inside']])}
      <svg class="ln-ms-svg" viewBox="0 0 300 196" role="img" aria-label="Field with a path"></svg>
      <div class="ln-ms-ctl">${sld('w', 'Path width', 1, wm, 1, o.w ?? 2)}</div><p class="ln-res"></p></div>`;
    const svg = $('svg', root), res = $('.ln-res', root), sl = $('.ln-slider.w', root);
    let seg = null;
    const draw = () => {
      const w = +sl.value, out = seg.get() === 'out', L = out ? l + 2 * w : l, B = out ? b + 2 * w : b, il = L - 2 * w, ib = B - 2 * w;
      $('.vw', root).textContent = `${w} ${u}`;
      const k = out ? Math.min(260 / (l + 2 * wm), 165 / (b + 2 * wm)) : Math.min(260 / l, 165 / b);
      const ox = 150 - (L * k) / 2, oy = 4 + (165 - B * k) / 2, wk = w * k;
      let s = `<rect class="path" x="${ox}" y="${oy}" width="${L * k}" height="${B * k}"/>`;
      [[ox, oy], [ox + L * k - wk, oy], [ox, oy + B * k - wk], [ox + L * k - wk, oy + B * k - wk]].forEach(([x, y]) => (s += `<rect class="corner" x="${x}" y="${y}" width="${wk}" height="${wk}"/>`));
      s += `<rect class="grass" x="${ox + wk}" y="${oy + wk}" width="${il * k}" height="${ib * k}"/>
        <text x="150" y="${oy + (B * k) / 2 + 5}" text-anchor="middle" class="ink">${out ? 'Field' : 'Lawn'} ${il} × ${ib}</text>
        <text x="150" y="${oy + B * k + 20}" text-anchor="middle">${out ? 'Outside' : 'Field'} ${L} × ${B}</text>`;
      svg.innerHTML = s;
      const big = L * B, small = il * ib, P = big - small, strips = 2 * w * (out ? l + b : L + B), cor = 4 * w * w;
      res.innerHTML = `Path = ${out ? 'outside − field' : 'field − lawn'} = ${L} × ${B} − ${il} × ${ib} = ${n2(big)} − ${n2(small)} = <b>${n2(P)} ${u}²</b>. `
        + (out ? `Strips: 2 × ${w} × (${l} + ${b}) = ${n2(strips)}. Add the 4 dark corners: + ${cor} = ${n2(P)}.`
          : `Strips: 2 × ${w} × (${L} + ${B}) = ${n2(strips)}. That counts the 4 dark corners twice: − ${cor} = ${n2(P)}.`)
        + (rate ? ` Cost = ${n2(P)} × ₹${rate} = <b>₹${n2(P * rate)}</b>.` : '');
    };
    seg = wireSeg(root, o.start || 'out', draw);
    sl.oninput = draw;
    seg.set(o.start || 'out');
  };

  learnAdd({
    id: 'mensuration', title: 'Area and perimeter', minutes: 35, css: true,
    blurb: 'Rectangles, squares, triangles and circles; paths and borders; how area changes with the sides.',
    ideas: [
      {
        id: 'fence-carpet', title: 'Fence and carpet', line: 'Perimeter is the <em>fence</em>. Area is the <em>carpet</em>.',
        say: 'The perimeter is the length all round a shape, in m. The area is the number of 1 m × 1 m squares inside it, in m². Never mix the two units.',
        preview: { type: 'msFig', mode: 'fence', l: 8, b: 5 },
        screens: [
          { kind: 'explore', h: 'The fence goes round. The carpet fills the inside.', say: 'Move the sliders. The orange line is the fence (the perimeter). Count the squares: that is the carpet (the area).',
            w: { type: 'msFig', mode: 'fence', l: 6, b: 4 } },
          { kind: 'check', h: 'A garden is 12 m long and 8 m wide. How much fence goes round it, and what is its area?',
            opts: ['40 m and 96 m²', '20 m and 96 m²', '96 m and 40 m²', '40 m and 80 m²'], ans: 0, trap: 1,
            trapWhy: '12 + 8 = 20 m goes round only half the garden. The fence needs two lengths and two breadths.',
            work: [
              [R`P = 2 \times (l + b)`, 'The fence goes round all four sides: two lengths and two breadths.'],
              [R`= 2 \times (12 + 8) = 2 \times 20`, 'Add the length and the breadth first.'],
              [R`= 40\,\text{m}`, 'The fence is a length. So the unit is m.'],
              [R`A = l \times b = 12 \times 8`, 'The carpet covers the inside.'],
              [R`= 96\,\text{m}^2`, 'Area counts squares of 1 m × 1 m. So the unit is m².'],
              [R`\boxed{40\,\text{m and } 96\,\text{m}^2}`, ''],
            ] },
          { kind: 'explore', h: 'Why is 1 m² equal to 10,000 cm²?', say: 'Look at one square metre. Then tap "In centimetres". Each side is 100 cm, so the square holds 100 × 100 small squares of 1 cm².',
            w: { type: 'msFig', mode: 'unit', start: 'm' } },
          { kind: 'check', h: 'A floor is 3 m long and 2 m wide. How many square tiles of side 20 cm cover it?',
            opts: ['1,500', '150', '300', '15'], ans: 1, trap: 3,
            trapWhy: '15 tiles fill only one row along the 3 m side. The floor needs 10 such rows.',
            work: [
              [R`3\,\text{m} = 300\,\text{cm},\; 2\,\text{m} = 200\,\text{cm}`, 'Change all lengths to one unit first. The tile is in cm.'],
              [R`300 \div 20 = 15`, '15 tiles fit along the length.'],
              [R`200 \div 20 = 10`, '10 rows fit along the breadth.'],
              [R`15 \times 10 = \boxed{150}`, '15 tiles in each row, and 10 rows.'],
              [R`\text{Check: } 6\,\text{m}^2 = 60{,}000\,\text{cm}^2`, 'The floor is 3 × 2 = 6 m². And 1 m² = 10,000 cm².'],
              [R`60{,}000 \div 400 = 150 \;\checkmark`, 'One tile is 20 × 20 = 400 cm².'],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Rectangle: perimeter $= 2(l + b)$, area $= l \times b$. Square of side a: $4a$ and $a^2$.`,
            R`Perimeter is in m. Area is in m². Change all lengths to one unit before you start.`,
            R`$1\,\text{m}^2 = 100 \times 100 = 10{,}000\,\text{cm}^2$. $1$ hectare $= 10{,}000\,\text{m}^2$.`,
            'For per cent changes in the sides, use Percentage, idea 5: area changes by a + b + ab/100.'] },
        ],
      },
      {
        id: 'triangles', title: 'Triangles', line: 'A triangle is <em>half a box</em>.',
        say: 'Draw a box round a triangle, with the same base and height. The triangle fills exactly half of it. In a right triangle, the squares of the two short sides add up to the square of the long side.',
        preview: { type: 'msFig', mode: 'tri', l: 10, b: 6, x: 30 },
        screens: [
          { kind: 'explore', h: 'Half of the box, wherever the top corner is.', say: 'Move the top corner. The triangle changes shape, but its area stays half of the box. Then change the base and the height.',
            w: { type: 'msFig', mode: 'tri', l: 8, b: 6, x: 50 } },
          { kind: 'check', h: 'A triangle has a base of 14 cm and a height of 9 cm. What is its area?',
            opts: ['46 cm²', '31.5 cm²', '63 cm²', '126 cm²'], ans: 2, trap: 3,
            trapWhy: '14 × 9 = 126 cm² is the whole box. The triangle is only half of it.',
            work: [
              [R`A = \tfrac{1}{2} \times b \times h`, 'A triangle is half of a box with the same base and height.'],
              [R`= \tfrac{1}{2} \times 14 \times 9`, 'Put in the base and the height.'],
              [R`= 7 \times 9`, 'Half of 14 is 7. Halve first: the numbers stay small.'],
              [R`= \boxed{63\,\text{cm}^2}`, ''],
            ] },
          { kind: 'explore', h: 'Right triangles: a² + b² = c².', say: 'Move the two short sides. The long side (c) is a whole number only for special sets. Find 3 and 4, 6 and 8, and 5 and 12.',
            w: { type: 'msFig', mode: 'right', l: 4, b: 3 } },
          { kind: 'check', h: 'A 13 m ladder leans on a wall. Its foot is 5 m from the wall. How high up the wall does it reach?',
            opts: ['18 m', '√194 m', '8 m', '12 m'], ans: 3, trap: 2,
            trapWhy: '13 − 5 = 8 subtracts the sides. Pythagoras works with the squares of the sides.',
            work: [
              'The wall, the ground and the ladder make a right triangle. The ladder is the longest side.',
              [R`13^2 = 5^2 + h^2`, 'Long side squared = sum of the squares of the two short sides.'],
              [R`169 = 25 + h^2`, '13 × 13 = 169. 5 × 5 = 25.'],
              [R`h^2 = 169 - 25 = 144`, 'Take 25 from both sides.'],
              [R`h = \sqrt{144} = \boxed{12\,\text{m}}`, '12 × 12 = 144.'],
              R`Learn the triple 5, 12, 13. Then you see the answer at once.`,
            ], w: { type: 'msFig', mode: 'right', l: 5, b: 12 } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Triangle: $A = \tfrac12 \times \text{base} \times \text{height}$. The height meets the base at a right angle.`,
            R`Right triangle: $c^2 = a^2 + b^2$. Triples: 3-4-5, 6-8-10, 5-12-13, 8-15-17.`,
            R`Equilateral triangle, side a: $A = \dfrac{\sqrt3}{4}a^2$. Rhombus: $A = \tfrac12 \times d_1 \times d_2$.`] },
        ],
      },
      {
        id: 'circles', title: 'Circles', line: 'The rim of a circle is a little more than <em>3 diameters</em>.',
        say: 'Unroll the rim of any circle. It is about 3.14 diameters long. That number is π, and 22/7 is a good value for it. So the circumference is 2πr and the area is πr².',
        preview: { type: 'msCircle', r: 14, seg: false },
        screens: [
          { kind: 'explore', h: 'Unroll the rim.', say: 'Move the radius. The rim, laid straight, is always a little more than 3 diameters (d = 2r). The dashed square is r × r: the circle holds a little more than 3 of them.',
            w: { type: 'msCircle', r: 10.5, seg: false } },
          { kind: 'check', h: 'A round park has a radius of 21 m. How long is the walk once round it? (π = 22/7)',
            opts: ['66 m', '132 m', '1,386 m', '264 m'], ans: 1, trap: 0,
            trapWhy: 'πr = 66 m takes you only half way round. A full circle needs 2πr.',
            work: [
              [R`C = 2\pi r`, 'Once round the circle is the circumference.'],
              [R`= 2 \times \dfrac{22}{7} \times 21`, 'Take π as 22/7, because 21 divides by 7.'],
              [R`= 2 \times 22 \times 3`, 'Divide 21 by 7: you get 3.'],
              [R`= \boxed{132\,\text{m}}`, '2 × 22 = 44. 44 × 3 = 132.'],
              R`$1{,}386\,\text{m}^2$ is the area, $\pi r^2$. It is not a length.`,
            ] },
          { kind: 'explore', h: 'A half circle has two edges.', say: 'Tap "Half circle". The edge is half the rim (πr) plus the straight diameter (2r). Many people forget the straight edge.',
            w: { type: 'msCircle', r: 14, start: 'half' } },
          { kind: 'check', h: 'What is the perimeter of a half circle of radius 14 cm? (π = 22/7)',
            opts: ['72 cm', '44 cm', '88 cm', '58 cm'], ans: 0, trap: 1,
            trapWhy: '44 cm is only the curved edge. The straight diameter, 28 cm, closes the shape.',
            work: [
              [R`\text{Curved edge} = \tfrac12 \times 2\pi r = \pi r`, 'Half of the full rim.'],
              [R`= \dfrac{22}{7} \times 14 = 22 \times 2 = 44`, 'Divide 14 by 7: you get 2.'],
              [R`\text{Straight edge} = 2r = 2 \times 14 = 28`, 'The diameter closes the shape.'],
              [R`P = 44 + 28 = \boxed{72\,\text{cm}}`, 'Add both edges.'],
            ], w: { type: 'msCircle', r: 14, start: 'half' } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Circle: $C = 2\pi r = \pi d$, $A = \pi r^2$. Use $\pi = \dfrac{22}{7}$ when r divides by 7.`,
            R`Half circle: perimeter $= \pi r + 2r$, area $= \dfrac{\pi r^2}{2}$.`,
            R`Ring between radii R and r: $A = \pi(R^2 - r^2)$.`,
            'The question gives a diameter? Halve it first to get r.'] },
        ],
      },
      {
        id: 'paths', title: 'Paths, borders and cost', line: 'A path is the <em>big rectangle minus the small one</em>.',
        say: 'For a path round a field, find the outside rectangle and take away the field. Watch the four corner squares. The cost is then area × rate, and fencing is perimeter × rate.',
        preview: { type: 'msPath', l: 40, b: 30, w: 2 },
        screens: [
          { kind: 'explore', h: 'Outside minus inside.', say: 'Move the path width. The path is the light band. The four dark squares are its corners. Four strips alone miss them.',
            w: { type: 'msPath', l: 40, b: 30, w: 2 } },
          { kind: 'check', h: 'A field is 40 m × 30 m. A path 2 m wide runs round it, outside. What is the area of the path?',
            opts: ['264 m²', '1,496 m²', '280 m²', '296 m²'], ans: 3, trap: 2,
            trapWhy: '280 m² counts the four strips but misses the four corner squares (4 × 2 × 2 = 16 m²).',
            work: [
              [R`\text{Outside} = (40 + 4) \times (30 + 4)`, 'The path adds 2 m on each side. So add 2 × 2 = 4 m to each length.'],
              [R`= 44 \times 34 = 1496`, ''],
              [R`\text{Field} = 40 \times 30 = 1200`, ''],
              [R`\text{Path} = 1496 - 1200`, 'Outside area minus the field.'],
              [R`= \boxed{296\,\text{m}^2}`, ''],
              R`Strips way: $2 \times 2 \times (40 + 30) = 280$. Add 4 corners of $2 \times 2$: $280 + 16 = 296$.`,
            ] },
          { kind: 'explore', h: 'A path inside the field.', say: 'Tap "Path inside". Now the field is the big rectangle and the lawn is smaller by twice the path width each way. The strips now count the corners twice.',
            w: { type: 'msPath', l: 40, b: 30, w: 2, start: 'in', rate: 10 } },
          { kind: 'check', h: 'A square park has a side of 50 m. A path 2 m wide runs inside it, along the edge. Paving costs ₹10 per m². What is the cost?',
            opts: ['₹4,000', '₹4,160', '₹3,840', '₹21,160'], ans: 2, trap: 0,
            trapWhy: '₹4,000 uses 4 strips of 50 × 2. The strips overlap at the 4 corners, so they count 16 m² twice.',
            work: [
              [R`\text{Lawn side} = 50 - 2 \times 2 = 46`, 'The path takes 2 m from each end of a side.'],
              [R`\text{Park} = 50 \times 50 = 2500`, ''],
              [R`\text{Lawn} = 46 \times 46 = 2116`, ''],
              [R`\text{Path} = 2500 - 2116 = 384\,\text{m}^2`, 'Park minus lawn.'],
              [R`\text{Cost} = 384 \times 10 = \boxed{3840}`, 'Cost = area × rate per m². So the cost is ₹3,840.'],
            ], w: { type: 'msPath', l: 50, b: 50, w: 2, start: 'in', rate: 10 } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Path outside: $(l + 2w)(b + 2w) - lb$. Path inside: $lb - (l - 2w)(b - 2w)$.`,
            R`Strips way: outside $2w(l + b) + 4w^2$; inside $2w(l + b) - 4w^2$.`,
            R`Paving, carpet, paint: area × rate per m². Fencing: perimeter × rate per m.`] },
        ],
      },
    ],
    patterns: [
      {
        id: 'fence-cost', title: 'From area to fencing cost',
        q: 'A square plot has an area of 1,225 m². Fencing costs ₹15 per metre. What does it cost to fence the plot?',
        opts: ['₹525', '₹18,375', '₹1,050', '₹2,100'], ans: 3, trap: 1,
        trapWhy: '₹18,375 is area × rate. Fencing goes round the plot, so it uses the perimeter.',
        steps: [
          { h: 'Find the side from the area', work: [
            [R`a^2 = 1225`, 'The area of a square is side × side.'],
            [R`a = \sqrt{1225} = 35\,\text{m}`, '35 × 35 = 1,225. (A number ending in 25 often has a root ending in 5.)'],
          ] },
          { h: 'Find the fence, then the cost', work: [
            [R`P = 4a = 4 \times 35 = 140\,\text{m}`, 'A square has four equal sides.'],
            [R`\text{Cost} = 140 \times 15 = \boxed{2100}`, 'Fencing cost = perimeter × rate per metre. So the cost is ₹2,100.'],
            [R`\text{Check: } 2100 \div 15 = 140 = 4 \times 35 \;\checkmark`, ''],
          ], w: { type: 'msFig', mode: 'fence', l: 35, b: 35, lmax: 40, bmax: 40, step: 5 } },
        ],
        idea: 'Fencing uses the perimeter. Paving uses the area.', shortcut: R`\text{Cost} = 4\sqrt{A} \times \text{rate}`, trapNote: 'Read the rate: "per metre" means perimeter, "per m²" means area.',
      },
      {
        id: 'wire', title: 'Same wire, new shape',
        q: 'A wire is bent into a square of side 11 cm. The same wire is then bent into a circle. What is the area of the circle? (π = 22/7)',
        opts: ['44 cm²', '154 cm²', '616 cm²', '121 cm²'], ans: 1, trap: 3,
        trapWhy: '121 cm² is the area of the square. The wire keeps its <b>length</b>, not the area inside it.',
        steps: [
          { h: 'The length of the wire stays the same', work: [
            [R`\text{Wire} = 4 \times 11 = 44\,\text{cm}`, 'The wire is the perimeter of the square.'],
            [R`2\pi r = 44`, 'Now the same wire is the circumference of the circle.'],
            [R`2 \times \dfrac{22}{7} \times r = 44`, 'Take π as 22/7.'],
            [R`\dfrac{44}{7} \times r = 44`, '2 × 22 = 44.'],
            [R`r = 44 \times \dfrac{7}{44} = 7`, 'Multiply both sides by 7/44.'],
          ] },
          { h: 'Find the area of the circle', work: [
            [R`A = \pi r^2 = \dfrac{22}{7} \times 7 \times 7`, ''],
            [R`= 22 \times 7 = \boxed{154\,\text{cm}^2}`, 'Divide one 7 by the 7 below.'],
            R`The circle holds more than the square (154 > 121). For a fixed length of wire, a circle gives the most area.`,
          ], w: { type: 'msCircle', r: 7, max: 7, step: 3.5, seg: false } },
        ],
        idea: 'Bending or reshaping keeps the length of the wire. So the perimeter stays the same.', shortcut: R`2\pi r = \text{old perimeter}`, trapNote: 'The area changes when the shape changes. Only the length stays.',
      },
      {
        id: 'wheel', title: 'Turns of a wheel',
        q: 'A wheel has a radius of 28 cm. How many full turns does it make to cover 352 m? (π = 22/7)',
        opts: ['200', '400', '100', '2,000'], ans: 0, trap: 1,
        trapWhy: '400 uses πr (88 cm) for one turn. One turn moves the wheel by its full rim, 2πr.',
        steps: [
          { h: 'One turn moves the wheel by its rim', work: [
            [R`\text{One turn} = 2\pi r`, 'The rim rolls flat on the road once.'],
            [R`= 2 \times \dfrac{22}{7} \times 28`, ''],
            [R`= 2 \times 22 \times 4 = 176\,\text{cm}`, 'Divide 28 by 7: you get 4.'],
          ], w: { type: 'msCircle', r: 28, max: 28, step: 7, seg: false } },
          { h: 'Divide the distance by one turn', work: [
            [R`352\,\text{m} = 35{,}200\,\text{cm}`, 'Change to one unit. 1 m = 100 cm.'],
            [R`\text{Turns} = \dfrac{35200}{176}`, 'Distance ÷ distance in one turn.'],
            [R`= \boxed{200}`, '176 × 200 = 35,200.'],
          ] },
        ],
        idea: 'Each turn rolls out one circumference.', shortcut: R`\text{Turns} = \dfrac{\text{distance}}{2\pi r}`, trapNote: 'Use one unit for the distance and the radius. Use 2πr, not πr.',
      },
      {
        id: 'scale', title: 'Bigger circle: how much bigger?',
        q: 'Two round plates have radii of 14 cm and 21 cm. What is the ratio of their areas?',
        opts: ['8 : 27', '16 : 81', '4 : 9', '2 : 3'], ans: 2, trap: 3,
        trapWhy: '2 : 3 is the ratio of the radii, and also of the rims. Area uses r twice, so the ratio is squared.',
        steps: [
          { h: 'Write both areas', work: [
            [R`\dfrac{A_1}{A_2} = \dfrac{\pi \times 14^2}{\pi \times 21^2}`, 'Area = πr².'],
            [R`= \dfrac{14^2}{21^2} = \left(\dfrac{14}{21}\right)^2`, 'π cancels from the top and the bottom.'],
          ] },
          { h: 'Simplify, then square', work: [
            [R`\dfrac{14}{21} = \dfrac{2}{3}`, 'Divide the top and the bottom by 7.'],
            [R`\left(\dfrac{2}{3}\right)^2 = \boxed{4 : 9}`, '2 × 2 = 4. 3 × 3 = 9.'],
            R`Rims (circumferences) are in the ratio of the radii: $2 : 3$. Volumes of balls would be in the ratio of the cubes: $8 : 27$.`,
            R`Per cent change of the sides? Use Percentage, idea 5: $a + b + \dfrac{ab}{100}$.`,
          ] },
        ],
        idea: 'Lengths scale by k. Areas scale by k².', shortcut: R`\dfrac{A_1}{A_2} = \left(\dfrac{r_1}{r_2}\right)^2`, trapNote: 'Do not use the length ratio for area. Square it.',
      },
      {
        id: 'tank', title: 'Boxes: volume and litres',
        q: 'A water tank is 2.5 m long, 2 m wide and 1.2 m deep. How many litres does it hold when full?',
        opts: ['600 litres', '60 litres', '60,000 litres', '6,000 litres'], ans: 3, trap: 0,
        trapWhy: '600 litres takes 1 m³ as 100 litres. But 1 m³ = 100 × 100 × 100 cm³ = 1,000 litres.',
        steps: [
          { h: 'Find the volume of the box', work: [
            [R`V = l \times b \times h`, 'A box (cuboid) holds length × breadth × height cubes of 1 m.'],
            [R`= 2.5 \times 2 \times 1.2`, ''],
            [R`= 5 \times 1.2 = 6\,\text{m}^3`, '2.5 × 2 = 5 first. It keeps the numbers easy.'],
          ] },
          { h: 'Change m³ to litres', work: [
            [R`1\,\text{m}^3 = 100^3\,\text{cm}^3 = 10^6\,\text{cm}^3`, 'Each side of 1 m is 100 cm.'],
            [R`1\,\text{litre} = 1000\,\text{cm}^3`, 'A litre is a cube of 10 cm × 10 cm × 10 cm = 1,000 cm³.'],
            [R`\text{So } 1\,\text{m}^3 = 1000\,\text{litres}`, 'Divide 1,000,000 by 1,000.'],
            [R`6 \times 1000 = \boxed{6000\,\text{litres}}`, ''],
            R`Surfaces of a box: total $= 2(lb + bh + hl)$; four walls $= 2h(l + b)$. Cube of side a: volume $a^3$, surface $6a^2$.`,
          ] },
        ],
        idea: 'Volume counts unit cubes. A cubic metre holds 1,000 litres.', shortcut: R`V = lbh,\; 1\,\text{m}^3 = 1000\,\text{L}`, trapNote: 'Lengths in m, area in m², volume in m³. Convert each with the right power of 100.',
      },
    ],
    practice: [
      { q: 'A rectangular field has a perimeter of 46 m. Its length is 15 m. What is its area?', opts: ['345 m²', '120 m²', '465 m²', '690 m²'], ans: 1, trap: 2,
        trapWhy: '465 m² takes the breadth as 46 − 15 = 31. But 46 m is two lengths and two breadths.',
        work: [
          [R`2(l + b) = 46 \;\Rightarrow\; l + b = 23`, 'Divide both sides by 2.'],
          [R`b = 23 - 15 = 8\,\text{m}`, 'Take away the length.'],
          [R`A = 15 \times 8 = \boxed{120\,\text{m}^2}`, ''],
          [R`\text{Check: } 2 \times (15 + 8) = 46 \;\checkmark`, ''],
        ] },
      { q: 'A rectangle is 14 m × 10 m. A square has the same perimeter. Which has the larger area, and by how much?', opts: ['Both are equal', 'The rectangle, by 4 m²', 'The square, by 4 m²', 'The square, by 24 m²'], ans: 2, trap: 0,
        trapWhy: 'The same fence does not give the same area. The more square the shape, the more area it holds.',
        work: [
          [R`P = 2 \times (14 + 10) = 48\,\text{m}`, 'The perimeter of the rectangle.'],
          [R`\text{Square side} = 48 \div 4 = 12\,\text{m}`, 'Same perimeter, four equal sides.'],
          [R`\text{Square} = 12 \times 12 = 144`, ''],
          [R`\text{Rectangle} = 14 \times 10 = 140`, ''],
          [R`144 - 140 = \boxed{4\,\text{m}^2 \text{ more for the square}}`, ''],
        ], w: { type: 'msFig', mode: 'same', P: 48, l: 14 } },
      { q: 'The two short sides of a right triangle are 8 cm and 15 cm. What is its perimeter?', opts: ['40 cm', '23 cm', '60 cm', '17 cm'], ans: 0, trap: 2,
        trapWhy: '60 is the area (½ × 8 × 15) in cm². The perimeter is the sum of the three sides.',
        work: [
          [R`c^2 = 8^2 + 15^2 = 64 + 225`, 'Pythagoras gives the long side.'],
          [R`c^2 = 289 \;\Rightarrow\; c = 17`, '17 × 17 = 289. (8, 15, 17 is a triple.)'],
          [R`P = 8 + 15 + 17 = \boxed{40\,\text{cm}}`, 'Add all three sides.'],
        ], w: { type: 'msFig', mode: 'right', l: 8, b: 15 } },
      { q: 'What is the area of an equilateral triangle of side 6 cm?', opts: ['18 cm²', '36√3 cm²', '12√3 cm²', '9√3 cm²'], ans: 3, trap: 0,
        trapWhy: '18 cm² uses the side (6 cm) as the height. The height is shorter than the side.',
        work: [
          'Drop the height from the top corner. It cuts the base into two halves of 3 cm.',
          [R`h^2 = 6^2 - 3^2 = 36 - 9 = 27`, 'Pythagoras: the side is the long side of each half.'],
          [R`h = \sqrt{27} = \sqrt{9 \times 3} = 3\sqrt3`, 'Take the 9 out of the root as 3.'],
          [R`A = \tfrac12 \times 6 \times 3\sqrt3`, 'Half × base × height.'],
          [R`= \boxed{9\sqrt3\,\text{cm}^2}`, 'Half of 6 is 3. 3 × 3 = 9.'],
          R`Formula: $\dfrac{\sqrt3}{4} a^2 = \dfrac{\sqrt3}{4} \times 36 = 9\sqrt3$.`,
        ] },
      { q: 'The area of a circle is 616 cm². What is its circumference? (π = 22/7)', opts: ['176 cm', '154 cm', '88 cm', '44 cm'], ans: 2, trap: 3,
        trapWhy: '44 cm is πr, half of the rim. The circumference is 2πr.',
        work: [
          [R`\dfrac{22}{7} \times r^2 = 616`, 'Area = πr².'],
          [R`r^2 = 616 \times \dfrac{7}{22}`, 'Multiply both sides by 7/22.'],
          [R`= 28 \times 7 = 196`, '616 ÷ 22 = 28.'],
          [R`r = \sqrt{196} = 14\,\text{cm}`, '14 × 14 = 196.'],
          [R`C = 2 \times \dfrac{22}{7} \times 14 = \boxed{88\,\text{cm}}`, 'Divide 14 by 7: 2 × 22 × 2 = 88.'],
        ], w: { type: 'msCircle', r: 14, seg: false } },
      { q: 'A round lawn has a radius of 70 m. A track 7 m wide runs round it, outside. What is the area of the track? (π = 22/7)', opts: ['3,080 m²', '3,234 m²', '154 m²', '3,388 m²'], ans: 1, trap: 0,
        trapWhy: '3,080 m² is the inner rim × the width. It misses the extra length of the outer rim.',
        work: [
          [R`R = 70 + 7 = 77\,\text{m}`, 'The outer radius.'],
          [R`A = \pi(R^2 - r^2)`, 'Big circle minus small circle.'],
          [R`R^2 - r^2 = (77 + 70)(77 - 70)`, 'a² − b² = (a + b)(a − b). It saves big squares.'],
          [R`= 147 \times 7`, ''],
          [R`A = \dfrac{22}{7} \times 147 \times 7 = 22 \times 147`, 'The 7s cancel.'],
          [R`= \boxed{3234\,\text{m}^2}`, '22 × 147 = 3,234.'],
        ] },
      { q: 'A room is 6 m long, 4 m wide and 3 m high. Painting costs ₹20 per m². What does it cost to paint the four walls?', opts: ['₹1,200', '₹1,440', '₹1,680', '₹600'], ans: 0, trap: 1,
        trapWhy: '₹1,440 uses the volume, 6 × 4 × 3 = 72. Paint covers an area, not a volume.',
        work: [
          'Open the four walls out into one long strip. It is the perimeter of the floor long, and 3 m high.',
          [R`\text{Floor perimeter} = 2(6 + 4) = 20\,\text{m}`, ''],
          [R`\text{Walls} = 20 \times 3 = 60\,\text{m}^2`, 'Strip area = length × height. This is 2h(l + b).'],
          [R`\text{Cost} = 60 \times 20 = \boxed{1200}`, 'Area × rate. So the cost is ₹1,200.'],
        ] },
      { q: 'A cube has a volume of 343 cm³. What is its total surface area?', opts: ['49 cm²', '196 cm²', '294 cm²', '343 cm²'], ans: 2, trap: 1,
        trapWhy: '196 cm² counts only the 4 side faces. A cube has 6 faces.',
        work: [
          [R`a^3 = 343 \;\Rightarrow\; a = 7\,\text{cm}`, '7 × 7 × 7 = 343.'],
          [R`\text{One face} = 7 \times 7 = 49\,\text{cm}^2`, ''],
          [R`\text{Total} = 6 \times 49 = \boxed{294\,\text{cm}^2}`, 'A cube has 6 equal square faces.'],
        ] },
      { q: 'A lawn is 25 m × 16 m. Two roads, each 2 m wide, cross it through the middle, one parallel to each side. What is the area of the roads?', opts: ['400 m²', '82 m²', '74 m²', '78 m²'], ans: 3, trap: 1,
        trapWhy: '82 m² adds the two roads but counts the square where they cross (2 × 2) twice.',
        work: [
          [R`\text{Road 1} = 25 \times 2 = 50\,\text{m}^2`, 'It runs along the length.'],
          [R`\text{Road 2} = 16 \times 2 = 32\,\text{m}^2`, 'It runs along the breadth.'],
          [R`\text{Crossing} = 2 \times 2 = 4\,\text{m}^2`, 'Both roads cover this square.'],
          [R`50 + 32 - 4 = \boxed{78\,\text{m}^2}`, 'Count the crossing once.'],
        ] },
      { q: 'The diagonals of a rhombus are 10 cm and 24 cm. What is its perimeter?', opts: ['52 cm', '120 cm', '68 cm', '26 cm'], ans: 0, trap: 1,
        trapWhy: '120 is the area, ½ × 10 × 24, in cm². The question asks for the length round it.',
        work: [
          'The diagonals of a rhombus cut each other in half, at a right angle. They make 4 equal right triangles.',
          [R`\text{Short sides: } 10 \div 2 = 5,\; 24 \div 2 = 12`, 'Half of each diagonal.'],
          [R`\text{Side}^2 = 5^2 + 12^2 = 169`, 'Pythagoras. 25 + 144 = 169.'],
          [R`\text{Side} = 13\,\text{cm}`, 'The 5-12-13 triple.'],
          [R`P = 4 \times 13 = \boxed{52\,\text{cm}}`, 'A rhombus has four equal sides.'],
        ], w: { type: 'msFig', mode: 'right', l: 12, b: 5 } },
      { q: 'A round garden has a diameter of 28 m. Fencing costs ₹12 per metre. What does it cost to fence it? (π = 22/7)', opts: ['₹2,112', '₹1,056', '₹528', '₹7,392'], ans: 1, trap: 0,
        trapWhy: '₹2,112 uses 28 m as the radius. 28 m is the diameter, so the radius is 14 m.',
        work: [
          [R`r = 28 \div 2 = 14\,\text{m}`, 'The question gives the diameter. Halve it.'],
          [R`C = 2 \times \dfrac{22}{7} \times 14 = 88\,\text{m}`, 'Divide 14 by 7: 2 × 22 × 2 = 88.'],
          [R`\text{Cost} = 88 \times 12 = \boxed{1056}`, 'Perimeter × rate per metre. So the cost is ₹1,056.'],
        ] },
      { q: 'A plot is 250 m long and 80 m wide. What is its area in hectares? (1 hectare = 10,000 m²)', opts: ['2 hectares', '20 hectares', '0.2 hectares', '200 hectares'], ans: 0, trap: 1,
        trapWhy: '20 hectares takes 1 hectare as 1,000 m². It is 10,000 m² (a square of 100 m × 100 m).',
        work: [
          [R`A = 250 \times 80 = 20{,}000\,\text{m}^2`, ''],
          [R`20{,}000 \div 10{,}000 = \boxed{2\,\text{hectares}}`, '1 hectare = 10,000 m².'],
        ] },
    ],
    sheet: [
      ['Rectangle, square', R`Perimeter $2(l + b)$, area $lb$. Square: $4a$, $a^2$, diagonal $a\sqrt2$. Same perimeter: the square has the most area.`],
      ['Units', R`$1\,\text{m}^2 = 10{,}000\,\text{cm}^2$. $1$ hectare $= 10{,}000\,\text{m}^2$. $1\,\text{m}^3 = 1000$ litres. Convert first.`],
      ['Triangle', R`$A = \tfrac12 bh$. Right triangle: $c^2 = a^2 + b^2$ (3-4-5, 5-12-13, 8-15-17). Equilateral: $\dfrac{\sqrt3}{4}a^2$.`],
      ['Rhombus', R`$A = \tfrac12 d_1 d_2$. Side $= \sqrt{(d_1/2)^2 + (d_2/2)^2}$.`],
      ['Circle', R`$C = 2\pi r$, $A = \pi r^2$, $\pi = \dfrac{22}{7}$. Half circle: $\pi r + 2r$. Ring: $\pi(R^2 - r^2)$.`],
      ['Path', R`Outside: $(l + 2w)(b + 2w) - lb$. Inside: $lb - (l - 2w)(b - 2w)$. Crossing roads: subtract the crossing once.`],
      ['Cost, wheel', R`Fencing = perimeter × rate. Paving = area × rate. Turns = distance ÷ $2\pi r$. Same wire: perimeter stays.`],
      ['Scale, boxes', R`Lengths × k: area × $k^2$, volume × $k^3$. Box: $V = lbh$, surface $2(lb + bh + hl)$. Cube: $a^3$, $6a^2$.`],
    ],
  });
})();
