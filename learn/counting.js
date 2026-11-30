/* Learn chapter: Counting and arrangements (widgets ctSlots, ctList, ctCircle) */
(() => {
  const fmt = (x) => Number(x).toLocaleString('en-IN');
  const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
  const segHtml = (attr, opts) => `<div class="ln-seg">${opts.map(([k, t]) => `<button type="button" data-${attr}="${k}">${t}</button>`).join('')}</div>`;
  const mark = (root, attr, v) => root.querySelectorAll(`[data-${attr}]`).forEach((b) => b.classList.toggle('on', b.dataset[attr] === String(v)));
  const LET = 'ABCDEFGHIJKL';

  // slots in a row: each slot shows how many choices it has; the count is the product (optional tree)
  LW.ctSlots = function (root, o) {
    const C = o.count, unit = o.unit || 'ways', max = o.max || 6;
    let pi = 0, k = C ? C.v : 0;
    let slots = (o.presets ? o.presets[0].slots : o.slots || []).map((s) => ({ ...s }));
    root.innerHTML = `<div class="ln-ct">${o.presets ? segHtml('p', o.presets.map((p, i) => [i, p.t])) : ''}
      ${C ? `<label class="ln-ct-lab">Number of ${C.lab.toLowerCase()}s <b class="lk"></b><input class="ln-slider" type="range" min="${C.min}" max="${C.max}" step="1" value="${C.v}" aria-label="Number of ${C.lab.toLowerCase()}s"></label>` : ''}
      <div class="ln-ct-row"></div>${o.tree ? '<div class="ln-ct-tree"></div>' : ''}<p class="ln-res"></p></div>`;
    const tree = (prod) => {
      const el = $('.ln-ct-tree', root), m = slots.length;
      if (prod > 32 || m > 5) { el.innerHTML = `<p class="ln-ct-note">${fmt(prod)} ends are too many to draw. The count is still the product.</p>`; return; }
      const W = 340, top = 12, gap = m > 3 ? 40 : 54, H = top + m * gap + 38, x0 = 12, w = (W - 2 * x0) / prod, names = C ? Array(m).fill(['on', 'off']) : o.names;
      let ed = '', dots = `<circle class="nd" cx="${W / 2}" cy="${top}" r="4.5"/>`, labs = '', prev = [W / 2], P = 1;
      slots.forEach((s, L) => {
        P *= s.n;
        const span = prod / P, y = top + (L + 1) * gap, xs = [], leaf = L === m - 1;
        for (let j = 0; j < P; j++) {
          const x = x0 + (j * span + span / 2) * w;
          xs.push(x);
          ed += `<line x1="${prev[Math.floor(j / s.n)]}" y1="${y - gap}" x2="${x}" y2="${y}"/>`;
          dots += `<circle class="${leaf ? 'lf' : 'nd'}" cx="${x}" cy="${y}" r="${leaf ? (prod > 16 ? 3.5 : 5) : 4.5}"/>`;
          const nm = names && names[L] && names[L][j % s.n];
          if (nm && P <= 8) labs += `<text x="${x}" y="${y + 16}" text-anchor="middle">${nm}</text>`;
        }
        prev = xs;
      });
      labs += `<text class="ac" x="${W / 2}" y="${H - 4}" text-anchor="middle">${prod} ends = ${prod} ${unit}</text>`;
      el.innerHTML = `<svg class="ln-ct-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tree of choices"><g class="ed">${ed}</g>${dots}${labs}</svg>`;
    };
    const draw = () => {
      if (C) {
        slots = Array.from({ length: k }, (_, i) => ({ lab: `${C.lab} ${i + 1}`, n: C.n, why: C.why }));
        $('.lk', root).textContent = k;
      }
      const prod = slots.reduce((m, s) => m * s.n, 1), sm = slots.length > 5;
      $('.ln-ct-row', root).innerHTML = slots.map((s, i) => `<span class="ln-ct-cell"><div class="ln-ct-slot${s.first ? ' first' : ''}${sm ? ' sm' : ''}"><span class="lab">${sm && C ? i + 1 : s.lab}</span>
          ${o.edit ? `<div class="st"><button type="button" data-i="${i}" data-d="-1" aria-label="Fewer">−</button><b>${s.n}</b><button type="button" data-i="${i}" data-d="1" aria-label="More">+</button></div>` : `<b>${s.n}</b>`}
          ${s.why && !sm ? `<span class="why">${s.why}</span>` : ''}${s.first ? '<span class="fst">fill first</span>' : ''}</div><span class="ln-ct-op">${i < slots.length - 1 ? '×' : '='}</span></span>`).join('')
        + `<div class="ln-ct-slot tot${sm ? ' sm' : ''}"><span class="lab">${unit}</span><b>${fmt(prod)}</b></div>`;
      root.querySelectorAll('.st button').forEach((b) => (b.onclick = () => { const s = slots[+b.dataset.i]; s.n = Math.min(max, Math.max(1, s.n + +b.dataset.d)); draw(); }));
      const chain = sm ? `${C ? C.n : ''} multiplied ${slots.length} times` : slots.map((s) => s.n).join(' × ');
      const pre = o.presets && o.presets[pi];
      let res = (o.lead ? o.lead + ' ' : '') + `${chain} = <b>${fmt(prod)} ${unit}</b>.`;
      if (pre && pre.note) res += ' ' + pre.note;
      if (o.less1) res += ` One of these ways has ${o.less1}. If at least one must be on, take it away: ${fmt(prod)} − 1 = <b>${fmt(prod - 1)}</b>.`;
      $('.ln-res', root).innerHTML = res;
      if (o.tree) tree(prod);
    };
    root.querySelectorAll('[data-p]').forEach((b) => (b.onclick = () => { pi = +b.dataset.p; slots = o.presets[pi].slots.map((s) => ({ ...s })); mark(root, 'p', pi); draw(); }));
    if (C) $('.ln-slider', root).oninput = (e) => { k = +e.target.value; draw(); };
    if (o.presets) mark(root, 'p', 0);
    draw();
  };

  // every order listed as chips; "order does not matter" (or "remove the labels") gathers them into boxes
  LW.ctList = function (root, o) {
    const word = o.mode === 'word', words = o.words || ['SEE'];
    let n = o.n || 3, r = o.r || 2, wi = 0, view = o.start || 'order';
    const vOpts = word ? [['order', 'Letters labelled'], ['group', 'Labels removed']] : [['order', 'Order counts'], ['group', 'Order does not matter']];
    root.innerHTML = `<div class="ln-ct"><div class="ln-ct-segs">${word ? segHtml('w', words.map((x, i) => [i, x])) : ''}${o.toggle !== false ? segHtml('v', vOpts) : ''}</div>
      ${!word && o.sliders ? `<div class="ln-ct-ctl"><label class="ln-ct-lab">People to choose from <b class="ln"></b><input class="ln-slider n" type="range" min="2" max="5" step="1" value="${n}" aria-label="People"></label>
        <label class="ln-ct-lab">Places to fill <b class="lr"></b><input class="ln-slider r" type="range" min="1" max="${n}" step="1" value="${r}" aria-label="Places"></label></div>` : ''}
      <div class="ln-formula ln-ct-sum"></div><div class="ln-ct-list"></div><p class="ln-res"></p></div>`;
    const perms = (items, k) => {
      if (!k) return [[]];
      const out = [];
      items.forEach((it, i) => perms(items.filter((_, j) => j !== i), k - 1).forEach((p) => out.push([it, ...p])));
      return out;
    };
    const draw = () => {
      let toks, k;
      if (word) {
        const w = words[wi], cnt = {}, seen = {};
        [...w].forEach((ch) => (cnt[ch] = (cnt[ch] || 0) + 1));
        toks = [...w].map((ch) => ({ t: ch, s: cnt[ch] > 1 ? (seen[ch] = (seen[ch] || 0) + 1) : '' }));
        k = toks.length;
      } else {
        r = Math.min(r, n);
        if (o.sliders) { const rs = $('.ln-slider.r', root); rs.max = n; rs.value = r; $('.ln', root).textContent = n; $('.lr', root).textContent = r; }
        toks = LET.slice(0, n).split('').map((t) => ({ t, s: '' }));
        k = r;
      }
      const N = word ? fact(k) : fact(n) / fact(n - k), big = N > 60;
      const chip = (p) => `<span class="ln-ct-chip">${p.map((x) => x.t + (x.s ? `<sub>${x.s}</sub>` : '')).join('')}</span>`;
      const key = (p) => (word ? p.map((x) => x.t).join('') : p.map((x) => x.t).sort().join(''));
      const list = big ? [] : perms(toks, k), groups = {};
      list.forEach((p) => (groups[key(p)] = groups[key(p)] || []).push(p));
      const reps = word ? Object.values([...words[wi]].reduce((m, ch) => ((m[ch] = (m[ch] || 0) + 1), m), {})).filter((c) => c > 1) : [];
      const per = word ? reps.reduce((m, c) => m * fact(c), 1) : fact(k), G = N / per;
      const chain = word ? `${k}!` : Array.from({ length: k }, (_, i) => n - i).join(' × ');
      const grp = view === 'group';
      $('.ln-ct-list', root).innerHTML = big
        ? `<p class="ln-ct-note">${fmt(N)} orders are too many to list. The count is still the product.</p>`
        : grp ? Object.entries(groups).map(([g, ps]) => `<div class="ln-ct-grp"><b>${word ? g : g.split('').join('')}</b>${ps.map(chip).join('')}</div>`).join('')
          : list.map(chip).join('');
      const perTxt = word ? (reps.length ? reps.map((c) => `${c}!`).join(' × ') : '1') : `${k}!`;
      $('.ln-ct-sum', root).innerHTML = grp
        ? `${fmt(N)} ÷ ${perTxt} = ${fmt(N)} ÷ ${per} = <b>${fmt(G)}</b> ${word ? 'different words' : 'groups'}`
        : `${chain} = <b>${fmt(N)}</b> ${word ? 'words with labels' : 'orders'}`;
      let res;
      if (word) {
        res = grp
          ? (per > 1 ? `Without the labels, each box holds ${per} words that look the same. So ${fmt(N)} ÷ ${per} = <b>${fmt(G)} different words</b>.` : `No letter repeats, so every word is already different: <b>${fmt(G)} words</b>.`)
          : `With labels, the ${k} letters are all different. So there are ${k}! = <b>${fmt(N)} words</b>.`;
      } else {
        res = grp
          ? `Each group of ${k} shows up ${per} times in the list, once for each order (${k}! = ${per}). So ${fmt(N)} ÷ ${per} = <b>${fmt(G)} groups</b>.`
          : `${k} place${k > 1 ? 's' : ''} to fill from ${n} people. Each place uses up one person: ${chain} = <b>${fmt(N)} orders</b>.`;
      }
      $('.ln-res', root).innerHTML = res;
      mark(root, 'v', view); mark(root, 'w', wi);
    };
    root.querySelectorAll('[data-v]').forEach((b) => (b.onclick = () => { view = b.dataset.v; draw(); }));
    root.querySelectorAll('[data-w]').forEach((b) => (b.onclick = () => { wi = +b.dataset.w; draw(); }));
    if (!word && o.sliders) {
      $('.ln-slider.n', root).oninput = (e) => { n = +e.target.value; draw(); };
      $('.ln-slider.r', root).oninput = (e) => { r = +e.target.value; draw(); };
    }
    draw();
  };

  // dots on a circle joined by every possible line: handshakes, matches, lines; or sides and diagonals
  LW.ctCircle = function (root, o) {
    let n = o.n || 5, mode = o.mode || 'all';
    const min = o.min || (mode === 'diag' ? 3 : 2), max = o.max || 12, unit = o.unit || 'lines', who = o.who || 'Point';
    root.innerHTML = `<div class="ln-ct">${o.toggle ? segHtml('m', [['all', 'Every pair'], ['diag', 'Sides and diagonals']]) : ''}
      <svg class="ln-ct-svg ln-ct-circ" viewBox="0 0 260 260" role="img" aria-label="Points on a circle"></svg>
      <label class="ln-ct-lab">Number of points <b class="lk"></b><input class="ln-slider" type="range" min="${min}" max="${max}" step="1" value="${n}" aria-label="Number of points"></label>
      <p class="ln-res"></p><div class="ln-formula"></div></div>`;
    const draw = () => {
      const R0 = 98, cx = 130, cy = 130, P = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; return [cx + R0 * Math.cos(a), cy + R0 * Math.sin(a), a]; });
      const diag = mode === 'diag', C2 = (n * (n - 1)) / 2;
      let back = '', front = '';
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const side = j === i + 1 || (i === 0 && j === n - 1);
        const cls = diag ? (side ? 'side' : 'dg') : i === 0 ? 'a' : 'l';
        const ln = `<line class="${cls}" x1="${P[i][0]}" y1="${P[i][1]}" x2="${P[j][0]}" y2="${P[j][1]}"/>`;
        if (cls === 'a' || cls === 'side') front += ln; else back += ln;
      }
      const pts = P.map(([x, y, a], i) => `<circle class="pt${!diag && i === 0 ? ' on' : ''}" cx="${x}" cy="${y}" r="7"/>
        <text class="pl" x="${cx + (R0 + 17) * Math.cos(a)}" y="${cy + (R0 + 17) * Math.sin(a) + 4}" text-anchor="middle">${LET[i]}</text>`).join('');
      $('svg', root).innerHTML = `${back}${front}${pts}`;
      $('.lk', root).textContent = n;
      if (diag) {
        $('.ln-res', root).innerHTML = `All lines between two corners: <b>${C2}</b>. ${n} of them are the sides (thick lines). The rest are diagonals: ${C2} − ${n} = <b>${C2 - n}</b>.`;
        $('.ln-formula', root).innerHTML = `Diagonals = n(n − 3) ÷ 2 = ${n} × ${n - 3} ÷ 2 = <b>${C2 - n}</b>`;
      } else {
        $('.ln-res', root).innerHTML = `${who} A has a line to each of the other ${n - 1}. All ${n} points: ${n} × ${n - 1} = ${n * (n - 1)}. Each line has two ends, so it is counted twice. ${unit[0].toUpperCase() + unit.slice(1)} = ${n * (n - 1)} ÷ 2 = <b>${C2}</b>.`;
        $('.ln-formula', root).innerHTML = `Pairs from ${n} = n(n − 1) ÷ 2 = ${n} × ${n - 1} ÷ 2 = <b>${C2}</b>`;
      }
      mark(root, 'm', mode);
    };
    $('.ln-slider', root).oninput = (e) => { n = +e.target.value; draw(); };
    root.querySelectorAll('[data-m]').forEach((b) => (b.onclick = () => { mode = b.dataset.m; if (mode === 'diag' && n < 3) { n = 3; $('.ln-slider', root).value = 3; } draw(); }));
    draw();
  };

  const OUTFIT = { type: 'ctSlots', slots: [{ lab: 'Shirt', n: 3 }, { lab: 'Trousers', n: 2 }], edit: true, tree: true, unit: 'outfits',
    names: [['Red', 'Blue', 'White', 'Green', 'Pink', 'Grey'], ['Jeans', 'Black', 'Brown', 'Grey', 'Blue', 'Cream']] };
  const DIGITS3 = { type: 'ctSlots', unit: 'numbers', presets: [
    { t: 'Repeats allowed', slots: [{ lab: 'Hundreds', n: 9, why: '1 to 9 (not 0)' }, { lab: 'Tens', n: 10, why: '0 to 9' }, { lab: 'Units', n: 10, why: '0 to 9' }],
      note: 'Check: 100 to 999 has 999 − 100 + 1 = 900 numbers.' },
    { t: 'No repeats', slots: [{ lab: 'Hundreds', n: 9, why: '1 to 9 (not 0)' }, { lab: 'Tens', n: 9, why: '10 digits, 1 used' }, { lab: 'Units', n: 8, why: '10 digits, 2 used' }],
      note: 'The 0 can come back in the tens place. After that, each place loses one more digit.' },
  ] };

  learnAdd({
    id: 'counting', title: 'Counting and arrangements', minutes: 40, css: true,
    blurb: 'The multiply rule, arrangements, selections, handshakes, digits and shapes in a figure.',
    ideas: [
      {
        id: 'multiply', title: 'Choices in a row multiply', line: 'One choice <em>and then</em> another: multiply the counts.',
        say: 'Riya has 3 shirts and 2 trousers. Each shirt goes with each pair of trousers. So she has 3 × 2 = 6 outfits.',
        preview: OUTFIT,
        screens: [
          { kind: 'explore', h: 'Each shirt goes with each pair of trousers.', say: 'Press + or − to change the counts. Count the ends of the tree. The count is always the product.', w: OUTFIT },
          { kind: 'check', h: 'Three trains go from Delhi to Agra. Four buses go from Agra to Gwalior. In how many ways can Meena go from Delhi to Gwalior through Agra?',
            opts: ['7', '3', '12', '16'], ans: 2, trap: 0,
            trapWhy: '7 adds the counts. But Meena takes a train <b>and then</b> a bus. Each train goes with each bus, so multiply.',
            work: [
              [R`\text{Delhi to Agra: } 3 \text{ ways}`, 'The first step: any of the 3 trains.'],
              [R`\text{Agra to Gwalior: } 4 \text{ ways}`, 'The second step: any of the 4 buses. Each bus fits after each train.'],
              [R`3 \times 4 = \boxed{12}`, 'One step and then another: multiply.'],
              'Add only when you do one thing <b>or</b> the other, never both. For example: 3 trains or 4 flights from Delhi to Agra gives 3 + 4 = 7 ways.',
            ], w: { type: 'ctSlots', slots: [{ lab: 'Train', n: 3 }, { lab: 'Bus', n: 4 }], tree: true, unit: 'ways', names: [['T1', 'T2', 'T3'], ['B1', 'B2', 'B3', 'B4']] } },
          { kind: 'explore', h: 'Each lamp has two choices: on or off.', say: 'Move the slider to add lamps. Each new lamp doubles the count. If the hall must have light, take away the one way with every lamp off.',
            w: { type: 'ctSlots', count: { lab: 'Lamp', min: 1, max: 10, v: 3, n: 2, why: 'on or off' }, tree: true, unit: 'ways', less1: 'every lamp off' } },
          { kind: 'check', h: 'A test has 6 true-or-false questions. A student answers every question. In how many ways can she fill in the answers?',
            opts: ['64', '12', '36', '63'], ans: 0, trap: 1,
            trapWhy: '12 adds 2 for each question. But each answer goes with every set of the other answers. So multiply 2 by itself 6 times.',
            work: [
              [R`\text{Each question: } 2 \text{ choices}`, 'True or false.'],
              [R`2 \times 2 \times 2 \times 2 \times 2 \times 2`, 'Six answers, one after another: multiply.'],
              [R`= 2^6 = \boxed{64}`, '2 × 2 = 4, × 2 = 8, × 2 = 16, × 2 = 32, × 2 = 64.'],
              R`63 would be right only if one way had to be taken away (like "every lamp off"). Here every way counts.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`One step <b>and then</b> another: multiply. $3 \times 2 = 6$ outfits.`,
            R`One step <b>or</b> another (never both): add. $3 + 4 = 7$.`,
            R`n things with 2 choices each: $2^n$. At least one "on": $2^n - 1$.`] },
        ],
      },
      {
        id: 'arrange', title: 'Arrangements: order matters', line: 'In a row, each place has <em>one fewer</em> choice.',
        say: 'Put 4 books on a shelf. The first place has 4 choices, the next 3, then 2, then 1. So there are 4 × 3 × 2 × 1 = 24 orders. We write this as 4! ("4 factorial").',
        preview: { type: 'ctList', mode: 'pick', n: 3, r: 3, toggle: false },
        screens: [
          { kind: 'explore', h: 'Line up the friends.', say: 'Move the sliders. Each place in the row uses up one friend. So the choices go down by one: n × (n − 1) × …',
            w: { type: 'ctList', mode: 'pick', n: 3, r: 3, sliders: true, toggle: false } },
          { kind: 'check', h: 'Six runners run a race. In how many ways can the gold, silver and bronze medals go?',
            opts: ['20', '216', '18', '120'], ans: 3, trap: 1,
            trapWhy: '216 = 6 × 6 × 6. But one runner cannot win two medals. After the gold, only 5 runners are left for the silver.',
            work: [
              [R`\text{Gold: } 6 \text{ choices}`, 'Any of the 6 runners.'],
              [R`\text{Silver: } 5 \text{ choices}`, 'The gold winner is out.'],
              [R`\text{Bronze: } 4 \text{ choices}`, 'Two runners are out.'],
              [R`6 \times 5 \times 4 = \boxed{120}`, 'Choices in a row multiply.'],
              R`This is "arrange 3 of 6", written $\,{}^6P_3$. Take 3 factors, one for each medal: $6 \times 5 \times 4$.`,
            ] },
          { kind: 'explore', h: 'The same letters do not make new words.', say: 'In SEE, label the two E\'s as E₁ and E₂. Then tap "Labels removed". Words that look the same go into one box. Each box holds 2! = 2 words.',
            w: { type: 'ctList', mode: 'word', words: ['SEE', 'BOOK', 'NOON', 'TEA'] } },
          { kind: 'check', h: 'In how many ways can you arrange the letters of the word LEVEL?',
            opts: ['120', '30', '60', '20'], ans: 1, trap: 0,
            trapWhy: '120 = 5! treats the two L\'s as different, and the two E\'s too. Swapping the two L\'s gives the same word. Divide by 2! for L and by 2! for E.',
            work: [
              [R`\text{L, E, V, E, L: } 5 \text{ letters}`, 'L comes 2 times. E comes 2 times.'],
              [R`5! = 5 \times 4 \times 3 \times 2 \times 1`, 'Arrange the 5 letters as if all were different.'],
              [R`= 120`, ''],
              [R`\text{Swaps of the L's} = 2! = 2`, 'L₁L₂ and L₂L₁ look the same.'],
              [R`\text{Swaps of the E's} = 2! = 2`, ''],
              [R`\dfrac{120}{2 \times 2} = \dfrac{120}{4} = \boxed{30}`, 'Each word was counted 2 × 2 = 4 times. Divide by 4.'],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`$n! = n \times (n-1) \times \dots \times 1$. Learn: $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$.`,
            R`Arrange r of n: $\,{}^nP_r = n \times (n-1) \times \dots$ (r factors). $\,{}^6P_3 = 120$.`,
            R`Repeated letters: $\dfrac{n!}{p! \times q!}$. LEVEL: $\dfrac{120}{2! \times 2!} = 30$.`] },
        ],
      },
      {
        id: 'select', title: 'Selections: order does not matter', line: 'A team or a group has <em>no order</em>. Divide out the orders.',
        say: 'Picking A and then B gives the same pair as B and then A. So count the orders first. Then divide by the number of ways to order the people you picked.',
        preview: { type: 'ctCircle', n: 5, unit: 'handshakes', who: 'Person' },
        screens: [
          { kind: 'explore', h: 'AB and BA are the same pair.', say: 'Tap "Order does not matter". The 12 orders of 2 people from 4 fall into boxes of 2! = 2. So there are 12 ÷ 2 = 6 pairs. Then try 3 places.',
            w: { type: 'ctList', mode: 'pick', n: 4, r: 2, sliders: true, start: 'order' } },
          { kind: 'check', h: 'Arjun has 7 books. He takes 3 of them on a trip. In how many ways can he choose the 3 books?',
            opts: ['35', '210', '21', '343'], ans: 0, trap: 1,
            trapWhy: '210 = 7 × 6 × 5 counts each set of 3 books 6 times, once for each order. A bag of books has no order.',
            work: [
              [R`7 \times 6 \times 5 = 210`, 'First count as if the order mattered.'],
              [R`3! = 3 \times 2 \times 1 = 6`, 'Any set of 3 books can be put in order in 6 ways.'],
              [R`\dfrac{210}{6} = \boxed{35}`, 'Each set was counted 6 times. Divide by 6.'],
              R`This is "choose 3 of 7", written $\,{}^7C_3 = \dfrac{{}^7P_3}{3!}$.`,
            ] },
          { kind: 'explore', h: 'Every two people shake hands once.', say: 'Each dot is a person. Each line is one handshake. Move the slider. A has n − 1 lines. All n people together give n × (n − 1). But this counts every line twice, once from each end.',
            w: { type: 'ctCircle', n: 6, unit: 'handshakes', who: 'Person' } },
          { kind: 'check', h: 'At a meeting, 10 people shake hands with each other once. How many handshakes are there?',
            opts: ['90', '100', '45', '20'], ans: 2, trap: 0,
            trapWhy: '90 = 10 × 9 counts each handshake twice: once as "Ravi with Sita" and once as "Sita with Ravi". Halve it.',
            work: [
              [R`\text{Each person: } 9 \text{ handshakes}`, 'One with each of the other 9 people.'],
              [R`10 \times 9 = 90`, 'Add up over all 10 people.'],
              [R`\dfrac{90}{2} = \boxed{45}`, 'Each handshake has two people, so it was counted twice. Divide by 2.'],
              R`The same count gives matches (each team plays each other once) and lines through points: $\,{}^nC_2 = \dfrac{n(n-1)}{2}$.`,
            ], w: { type: 'ctCircle', n: 10, unit: 'handshakes', who: 'Person' } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Choose r of n: $\,{}^nC_r = \dfrac{{}^nP_r}{r!}$. $\,{}^7C_3 = \dfrac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$.`,
            R`Handshakes, matches, lines through points: $\,{}^nC_2 = \dfrac{n(n-1)}{2}$.`,
            R`Triangles from n points (no three in a line): a triangle needs 3 corners, and their order does not matter: $\,{}^nC_3$.`] },
        ],
      },
      {
        id: 'digits', title: 'Digits and numbers', line: 'Fill the digit places like slots. <em>Zero cannot lead.</em>',
        say: 'A 3-digit number has a hundreds, a tens and a units place. Fill the place with a rule first. The first digit cannot be 0, or the number has only 2 digits.',
        preview: DIGITS3,
        screens: [
          { kind: 'explore', h: 'How many 3-digit numbers are there?', say: 'Use the digits 0 to 9. Switch between "Repeats allowed" and "No repeats". Read why each place has its count.', w: DIGITS3 },
          { kind: 'check', h: 'How many 3-digit numbers can you make with the digits 1, 2, 3, 4 and 5 if no digit repeats?',
            opts: ['125', '15', '10', '60'], ans: 3, trap: 0,
            trapWhy: '125 = 5 × 5 × 5 lets a digit repeat, as in 112 or 555. With no repeats, each place has one digit fewer.',
            work: [
              [R`\text{Hundreds: } 5 \text{ choices}`, 'Any of the 5 digits. There is no 0 here, so any digit can lead.'],
              [R`\text{Tens: } 4 \text{ choices}`, 'One digit is used.'],
              [R`\text{Units: } 3 \text{ choices}`, 'Two digits are used.'],
              [R`5 \times 4 \times 3 = \boxed{60}`, 'Choices in a row multiply.'],
            ] },
          { kind: 'explore', h: 'Even numbers: fill the units place first.', say: 'Use the digits 1, 2, 3, 4 and 5 with no repeats. An even number ends in 2 or 4. So the units place has only 2 choices. Fill it first.',
            w: { type: 'ctSlots', unit: 'even numbers', slots: [{ lab: 'Hundreds', n: 4, why: '5 digits, 1 used' }, { lab: 'Tens', n: 3, why: '2 digits used' }, { lab: 'Units', n: 2, why: '2 or 4', first: true }] } },
          { kind: 'check', h: 'How many 4-digit even numbers can you make with the digits 1, 2, 3, 4, 5 and 6 if no digit repeats?',
            opts: ['360', '180', '120', '90'], ans: 1, trap: 0,
            trapWhy: '360 = 6 × 5 × 4 × 3 counts all the 4-digit numbers, odd and even. Fill the units place first: it has only 3 even digits.',
            work: [
              [R`\text{Units: } 3 \text{ choices}`, 'An even number ends in 2, 4 or 6. Fill this place first.'],
              [R`\text{Thousands: } 5 \text{ choices}`, 'One digit is used in the units place.'],
              [R`\text{Hundreds: } 4 \text{ choices}`, 'Two digits are used.'],
              [R`\text{Tens: } 3 \text{ choices}`, 'Three digits are used.'],
              [R`3 \times 5 \times 4 \times 3 = \boxed{180}`, 'Choices in a row multiply.'],
            ], w: { type: 'ctSlots', unit: 'even numbers', slots: [{ lab: 'Thousands', n: 5 }, { lab: 'Hundreds', n: 4 }, { lab: 'Tens', n: 3 }, { lab: 'Units', n: 3, why: '2, 4 or 6', first: true }] } },
          { kind: 'recap', h: 'In one line', lines: [
            'Fill the place with a rule first: the first digit (not 0), or the units place (even, odd).',
            R`3-digit numbers: $9 \times 10 \times 10 = 900$. No repeats: $9 \times 9 \times 8 = 648$.`,
            R`Numbers from a to b: $b - a + 1$ of them. 100 to 999: $900$.`] },
        ],
      },
    ],
    patterns: [
      {
        id: 'at-least', title: 'A committee with "at least"',
        q: 'A committee of 3 is chosen from 5 men and 4 women. It must have at least 2 women. In how many ways can you choose it?',
        opts: ['42', '84', '34', '30'], ans: 2, trap: 0,
        trapWhy: '42 picks 2 women first and then "any 1" of the other 7 people. Then a committee of 3 women is counted 3 times, once for each woman picked last.',
        steps: [
          { h: 'Split "at least 2 women" into cases', work: [
            'At least 2 women means 2 women or 3 women. The two cases never overlap.',
            [R`\text{Case A: } 2 \text{ women}, 1 \text{ man}`, ''],
            [R`\text{Case B: } 3 \text{ women}, 0 \text{ men}`, 'The committee has only 3 places.'],
          ] },
          { h: 'Count each case', work: [
            [R`{}^4C_2 = \dfrac{4 \times 3}{2 \times 1} = 6`, 'Choose 2 of the 4 women. Order does not matter.'],
            [R`{}^5C_1 = 5`, 'Choose 1 of the 5 men.'],
            [R`\text{Case A} = 6 \times 5 = 30`, 'The women and then the man: multiply.'],
            [R`\text{Case B} = {}^4C_3 = 4`, 'Choosing 3 of 4 women is the same as leaving out 1 of them: 4 ways.'],
          ], w: { type: 'ctSlots', unit: 'committees', presets: [
            { t: 'Case A', slots: [{ lab: 'Women', n: 6, why: '2 of 4' }, { lab: 'Man', n: 5, why: '1 of 5' }] },
            { t: 'Case B', slots: [{ lab: 'Women', n: 4, why: '3 of 4' }, { lab: 'Men', n: 1, why: 'none' }] }] } },
          { h: 'Add the cases', work: [
            [R`30 + 4 = \boxed{34}`, 'A committee is in case A or in case B, never both: add.'],
          ] },
        ],
        idea: 'Split "at least" into cases. Multiply inside a case. Add the cases.', shortcut: R`{}^4C_2 \times {}^5C_1 + {}^4C_3`,
        trapNote: 'Never pick the "at least" people first and then "anyone" from the rest. That counts some groups many times.',
      },
      {
        id: 'diagonals', title: 'Diagonals of a polygon',
        q: 'How many diagonals does a polygon with 10 sides have?',
        opts: ['35', '45', '90', '40'], ans: 0, trap: 1,
        trapWhy: '45 counts all the lines that join two corners. 10 of those lines are the sides, not diagonals.',
        steps: [
          { h: 'Join every two corners', work: [
            [R`{}^{10}C_2 = \dfrac{10 \times 9}{2 \times 1}`, 'A line needs 2 corners. The order of the corners does not matter.'],
            [R`= 45`, 'All the lines between two corners.'],
          ], w: { type: 'ctCircle', n: 10, mode: 'diag', toggle: true } },
          { h: 'Take away the sides', work: [
            [R`45 - 10 = \boxed{35}`, '10 of these lines are the sides. Each side joins two corners next to each other.'],
            R`Shortcut: $\dfrac{n(n-3)}{2} = \dfrac{10 \times 7}{2} = 35$. Each corner has a diagonal to $n - 3$ corners: not itself and not its 2 neighbours. Each diagonal has two ends, so it is counted twice. Divide by 2: $10 \times 7 \div 2 = 35$.`,
          ] },
        ],
        idea: 'A diagonal joins two corners that are not next to each other.', shortcut: R`\dfrac{n(n-3)}{2}`,
        trapNote: R`Do not stop at $\,{}^nC_2$. Take away the $n$ sides.`,
      },
      {
        id: 'together', title: 'Letters that must stay together',
        q: 'In how many ways can you arrange the letters of DELHI so that the two vowels stay together?',
        opts: ['24', '120', '96', '48'], ans: 3, trap: 0,
        trapWhy: '24 arranges the 4 blocks but keeps the vowels only as "EI". "IE" is also together, so multiply by 2.',
        steps: [
          { h: 'Glue the vowels into one block', work: [
            'The vowels are E and I. Tie them together as one block, [EI].',
            [R`\text{Blocks: D, L, H, [EI]}`, 'Now there are 4 blocks.'],
            [R`4! = 4 \times 3 \times 2 \times 1 = 24`, 'Arrange 4 different blocks in a row.'],
          ] },
          { h: 'Count the orders inside the block', work: [
            [R`\text{Inside: EI or IE} = 2! = 2`, 'The block itself has 2 orders.'],
            [R`24 \times 2 = \boxed{48}`, 'Arrange the blocks and then the inside: multiply.'],
          ], w: { type: 'ctSlots', unit: 'words', slots: [{ lab: 'Place 1', n: 4 }, { lab: 'Place 2', n: 3 }, { lab: 'Place 3', n: 2 }, { lab: 'Place 4', n: 1 }, { lab: 'Inside', n: 2, why: 'EI or IE' }] } },
        ],
        idea: 'Things that must stay together act as one block.', shortcut: R`(\text{blocks})! \times (\text{inside})!`,
        trapNote: 'Never forget the orders inside the block.',
      },
      {
        id: 'even-zero', title: 'Even numbers when 0 is a digit',
        q: 'How many 3-digit even numbers can you make from the digits 0, 1, 2, 3, 4 and 5 if no digit repeats?',
        opts: ['60', '52', '48', '100'], ans: 1, trap: 0,
        trapWhy: '60 = 3 × 5 × 4 lets the hundreds place take any of the 5 digits left. But when the number ends in 2 or 4, the 0 is still left, and 0 cannot lead.',
        steps: [
          { h: 'Fill the units first: two cases', work: [
            'An even number ends in 0, 2 or 4. The 0 matters for the hundreds place. So split into two cases.',
            [R`\text{Case A: units} = 0`, ''],
            [R`\text{Case B: units} = 2 \text{ or } 4`, ''],
          ] },
          { h: 'Count each case', work: [
            [R`\text{A, hundreds: } 5 \text{ choices}`, '0 is used. 1, 2, 3, 4 and 5 are left.'],
            [R`\text{A, tens: } 4 \text{ choices}`, 'Two digits are used.'],
            [R`\text{Case A} = 5 \times 4 \times 1 = 20`, 'Units: 1 choice (the 0). Hundreds, then tens, then units: multiply.'],
            [R`\text{B, units: } 2 \text{ choices}`, '2 or 4.'],
            [R`\text{B, hundreds: } 4 \text{ choices}`, 'Not 0 and not the units digit: 6 − 2 = 4.'],
            [R`\text{B, tens: } 4 \text{ choices}`, '0 is allowed here. 6 digits, 2 used.'],
            [R`\text{Case B} = 4 \times 4 \times 2 = 32`, ''],
          ], w: { type: 'ctSlots', unit: 'numbers', presets: [
            { t: 'Units = 0', slots: [{ lab: 'Hundreds', n: 5, why: '1 to 5' }, { lab: 'Tens', n: 4, why: '2 digits used' }, { lab: 'Units', n: 1, why: '0', first: true }] },
            { t: 'Units = 2 or 4', slots: [{ lab: 'Hundreds', n: 4, why: 'not 0, not the units digit' }, { lab: 'Tens', n: 4, why: '0 allowed; 2 digits used' }, { lab: 'Units', n: 2, why: '2 or 4', first: true }] }] } },
          { h: 'Add the cases', work: [
            [R`20 + 32 = \boxed{52}`, 'A number ends in 0 or in 2 or 4, never both: add.'],
          ] },
        ],
        idea: 'When 0 is one of the digits, "units = 0" is a case of its own.', shortcut: R`(\text{units} = 0) + (\text{units} \neq 0)`,
        trapNote: 'Zero cannot lead. When you fill the first place, check whether 0 is still left.',
      },
      {
        id: 'round', title: 'Sitting round a table',
        q: 'In how many ways can 6 friends sit around a round table?',
        opts: ['720', '360', '120', '60'], ans: 2, trap: 0,
        trapWhy: '720 = 6! treats the seats as a row. Around a table, moving everyone one seat to the left gives the same sitting. So 720 counts each sitting 6 times.',
        steps: [
          { h: 'Fix one person', work: [
            'A round table has no first seat. Seat Asha anywhere. Now each other seat is "1 to Asha\'s left", "2 to her left", and so on.',
            [R`\text{Asha: } 1 \text{ way}`, 'Her seat only marks the start.'],
          ] },
          { h: 'Arrange the others as a row', work: [
            [R`5! = 5 \times 4 \times 3 \times 2 \times 1`, 'The other 5 friends fill the 5 seats after Asha.'],
            [R`= \boxed{120}`, ''],
            [R`\text{Check: } \dfrac{6!}{6} = \dfrac{720}{6} = 120 \;\checkmark`, 'Each sitting can turn round the table in 6 ways.'],
          ], w: { type: 'ctSlots', unit: 'ways', slots: [{ lab: 'Asha', n: 1, why: 'fixed' }, { lab: 'Seat 2', n: 5 }, { lab: 'Seat 3', n: 4 }, { lab: 'Seat 4', n: 3 }, { lab: 'Seat 5', n: 2 }, { lab: 'Seat 6', n: 1 }] } },
        ],
        idea: 'In a circle, fix one person. The rest then sit as a row.', shortcut: R`(n-1)!`,
        trapNote: 'Do not use $n!$ for a round table. Turning everyone round gives the same sitting.',
      },
    ],
    practice: [
      { q: 'A suitcase lock has 3 rings. Each ring shows a digit from 0 to 9. How many different codes can you set?', opts: ['1,000', '30', '720', '999'], ans: 0, trap: 1,
        trapWhy: '30 adds 10 + 10 + 10. But the three rings are set together: multiply.', work: [
          [R`\text{Ring 1: } 10 \text{ choices}`, 'Any digit from 0 to 9.'],
          [R`\text{Ring 2: } 10 \text{ choices}`, 'Digits can repeat on a lock.'],
          [R`\text{Ring 3: } 10 \text{ choices}`, ''],
          [R`10 \times 10 \times 10 = \boxed{1000}`, 'Choices in a row multiply.'],
          R`720 = 10 × 9 × 8 would forbid repeats. A lock allows 000 and 777.`,
        ] },
      { ref: 'p1-2011-12-I-q020', trap: 2, trapWhy: '2¹⁰ = 1,024 includes the one way with every lamp off. Then the hall is dark.', work: [
        [R`\text{Each lamp: } 2 \text{ choices}`, 'On or off. Each lamp is switched on its own.'],
        [R`2 \times 2 \times \dots \times 2 = 2^{10}`, 'Ten lamps, one after another: multiply 10 twos.'],
        [R`2^{10} = 1024`, '2¹⁰ = 2⁵ × 2⁵. 2⁵ = 32, and 32 × 32 = 1,024.'],
        [R`\text{All off: } 1 \text{ way}`, 'This way gives no light.'],
        [R`1024 - 1 = \boxed{1023}`, 'The hall is lit when at least one lamp is on.'],
      ], w: { type: 'ctSlots', count: { lab: 'Lamp', min: 1, max: 10, v: 10, n: 2, why: 'on or off' }, unit: 'ways', less1: 'every lamp off' } },
      { q: 'A hall has 5 doors. In how many ways can Kiran go in by one door and come out by a different door?', opts: ['25', '10', '20', '9'], ans: 2, trap: 0,
        trapWhy: '25 = 5 × 5 lets Kiran come out by the same door. The question asks for a different door.', work: [
          [R`\text{In: } 5 \text{ ways}`, 'Any of the 5 doors.'],
          [R`\text{Out: } 4 \text{ ways}`, 'Any door except the one she came in by.'],
          [R`5 \times 4 = \boxed{20}`, 'Go in and then come out: multiply.'],
        ] },
      { q: 'In how many ways can you arrange the letters of PATNA?', opts: ['120', '24', '30', '60'], ans: 3, trap: 0,
        trapWhy: '120 = 5! treats the two A\'s as different letters. Swapping them gives the same word.', work: [
          [R`\text{P, A, T, N, A: } 5 \text{ letters}`, 'A comes 2 times.'],
          [R`5! = 120`, '5 × 4 × 3 × 2 × 1, as if all the letters were different.'],
          [R`\dfrac{120}{2!} = \dfrac{120}{2}`, 'Divide by the 2 ways to swap the two A\'s.'],
          [R`= \boxed{60}`, ''],
        ] },
      { ref: 'p1-2013-06-I-q017', trap: 0, trapWhy: 'Without halving, you solve n × (n − 1) = 45. No whole number fits. 8 × 7 = 56 is close, so 8 looks right. But n × (n − 1) counts each match twice, once for each team.', work: [
        [R`\text{Matches} = {}^nC_2 = \dfrac{n(n-1)}{2}`, 'A match is a pair of teams. Order does not matter.'],
        [R`\dfrac{n(n-1)}{2} = 45`, ''],
        [R`n(n-1) = 90`, 'Multiply both sides by 2.'],
        [R`10 \times 9 = 90`, 'Look for two numbers next to each other whose product is 90.'],
        [R`n = \boxed{10}`, ''],
        [R`\text{Check: } \dfrac{10 \times 9}{2} = 45 \;\checkmark`, ''],
      ], w: { type: 'ctCircle', n: 10, unit: 'matches', who: 'Team' } },
      { q: 'Twelve points lie on a circle. How many straight lines can you draw through two of the points?', opts: ['66', '132', '144', '24'], ans: 0, trap: 1,
        trapWhy: '132 = 12 × 11 counts each line twice: once from each end.', work: [
          [R`12 \times 11 = 132`, 'Each point joins the 11 others.'],
          [R`\dfrac{132}{2} = \boxed{66}`, 'Line AB is the same as line BA. Divide by 2.'],
          R`This is $\,{}^{12}C_2$. Points on a circle never have three in one line.`,
        ], w: { type: 'ctCircle', n: 12 } },
      { q: 'A team of 3 men and 2 women is chosen from 6 men and 4 women. In how many ways can you choose the team?', opts: ['26', '252', '120', '60'], ans: 2, trap: 0,
        trapWhy: '26 adds the two counts (20 + 6). But the team needs the men and the women together: multiply.', work: [
          [R`{}^6C_3 = \dfrac{6 \times 5 \times 4}{3 \times 2 \times 1}`, 'Choose 3 of the 6 men. Order does not matter.'],
          [R`= \dfrac{120}{6} = 20`, ''],
          [R`{}^4C_2 = \dfrac{4 \times 3}{2 \times 1} = 6`, 'Choose 2 of the 4 women.'],
          [R`20 \times 6 = \boxed{120}`, 'The men and then the women: multiply.'],
        ] },
      { ref: 'p1-2011-12-I-q021', trap: 0, trapWhy: '100 counts only 200 to 299. Numbers such as 112 and 152 end with 2, so they count too.', work: [
        [R`\text{Begin with 2: } 200 \text{ to } 299`, 'Every number from 200 to 299 begins with 2.'],
        [R`299 - 200 + 1 = 100`, 'Numbers from a to b: b − a + 1.'],
        [R`\text{End with 2: } 102, 112, \dots, 192`, 'Only 100 to 199 is left to check. The tens digit runs from 0 to 9.'],
        [R`\text{That is } 10 \text{ numbers}`, ''],
        [R`100 + 10 = \boxed{110}`, 'No number is in both lists now: add.'],
        'Numbers such as 212 or 292 begin and end with 2. They are already in 200 to 299, so do not count them again.',
      ] },
      { q: 'How many 4-digit numbers have all four digits different?', opts: ['5,040', '9,000', '3,024', '4,536'], ans: 3, trap: 0,
        trapWhy: '5,040 = 10 × 9 × 8 × 7 lets 0 be the first digit. A number such as 0123 has only 3 digits.', work: [
          [R`\text{Thousands: } 9 \text{ choices}`, '1 to 9. The first digit cannot be 0.'],
          [R`\text{Hundreds: } 9 \text{ choices}`, '0 is allowed now. 10 digits, 1 used.'],
          [R`\text{Tens: } 8 \text{ choices}`, '2 digits used.'],
          [R`\text{Units: } 7 \text{ choices}`, '3 digits used.'],
          [R`9 \times 9 \times 8 \times 7 = 81 \times 56`, '9 × 9 = 81 and 8 × 7 = 56.'],
          [R`= \boxed{4536}`, '81 × 56 = 4,536.'],
        ] },
      { ref: 'p1-2014-06-I-q012', trap: 2, trapWhy: '40 = 4 × 10 takes out 7 only from the tens place. But the units place must also skip 2 and 7, as in 52 and 87.', work: [
        [R`\text{Tens: } 5, 6, 8, 9`, '50 to 99 has tens digits 5 to 9. Take out 7.'],
        [R`\text{That is } 4 \text{ choices}`, ''],
        [R`\text{Units: } 0, 1, 3, 4, 5, 6, 8, 9`, 'All 10 digits except 2 and 7.'],
        [R`\text{That is } 8 \text{ choices}`, ''],
        [R`4 \times 8 = \boxed{32}`, 'The tens and then the units: multiply.'],
      ], w: { type: 'ctSlots', unit: 'numbers', slots: [{ lab: 'Tens', n: 4, why: '5, 6, 8, 9' }, { lab: 'Units', n: 8, why: 'not 2, not 7' }] } },
      { ref: 'p1-2013-09-I-q008', trap: 1, trapWhy: '19 counts 33 only once. But 33 has two 3s, and the question asks how many times the digit is written.', work: [
        [R`\text{Units place: } 3, 13, 23, \dots, 93`, 'The tens digit runs from 0 to 9.'],
        [R`\text{That is } 10 \text{ times}`, ''],
        [R`\text{Tens place: } 30, 31, \dots, 39`, ''],
        [R`\text{That is } 10 \text{ times}`, ''],
        [R`10 + 10 = \boxed{20}`, '33 is in both lists. That is right: it has a 3 in each place.'],
      ] },
      { q: 'Four boys and three girls sit in a row. In how many ways can they sit if the three girls must sit together?', opts: ['120', '144', '5,040', '720'], ans: 3, trap: 0,
        trapWhy: '120 = 5! arranges the blocks. But the 3 girls can also sit in 3! = 6 orders inside their block.', work: [
          [R`4 \text{ boys} + 1 \text{ block} = 5`, 'Glue the 3 girls into one block. Now there are 5 things to arrange.'],
          [R`5! = 120`, '5 × 4 × 3 × 2 × 1.'],
          [R`\text{Inside the block: } 3! = 6`, 'The 3 girls can sit in 6 orders.'],
          [R`120 \times 6 = \boxed{720}`, 'The blocks and then the inside: multiply.'],
        ] },
    ],
    sheet: [
      ['Multiply', 'One step <b>and then</b> another: multiply. One <b>or</b> the other (never both): add.'],
      ['On or off', R`n things with 2 choices each: $2^n$. At least one on: $2^n - 1$.`],
      ['Arrange', R`$n!$ in a row. r of n: $\,{}^nP_r = n(n-1)\dots$ (r factors). Repeats: $\dfrac{n!}{p!\,q!}$.`],
      ['Together', 'Glue them into one block. Arrange the blocks, then multiply by the orders inside.'],
      ['Round table', R`$(n-1)!$: fix one person, then arrange the rest as a row.`],
      ['Choose', R`$\,{}^nC_r = \dfrac{{}^nP_r}{r!}$. Pairs: $\dfrac{n(n-1)}{2}$. Triangles (3 corners, order does not matter): $\,{}^nC_3$. Diagonals: $\dfrac{n(n-3)}{2}$.`],
      ['Committees', 'Split "at least" into cases. Multiply inside a case. Add the cases.'],
      ['Digits', R`Zero cannot lead. Fill the place with a rule first. a to b: $b - a + 1$ numbers.`],
    ],
  });
})();
