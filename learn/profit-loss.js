/* Learn chapter: Profit, loss and discount */
(() => {
  /* ---------- widgets ---------- */
  const money = (o) => (v) => (o.rs ? inr(r2(v)) : String(r2(v)));
  // one coloured piece of a bar; S is the full scale of the bar
  const seg = (S, a, b, cls, t) => (b - a > 0.0001
    ? `<div class="sg ${cls}" style="left:${(100 * a) / S}%;width:${(100 * (b - a)) / S}%">${t && (b - a) / S > 0.15 ? t : ''}</div>` : '');
  const row = (name, val, inner) => `<div class="ln-pl-row"><div class="hd"><span>${name}</span><b>${val}</b></div><div class="ln-pl-tr">${inner}</div></div>`;
  const mark = (S, v) => `<div class="ln-pl-line" style="left:calc(${(100 * v) / S}% - 1px)"></div>`;
  const key = (items) => `<div class="ln-pl-key">${items.map(([c, t]) => `<span><i class="${c}"></i>${t}</span>`).join('')}</div>`;

  // price ladder: CP, (MP), SP on one scale; profit or loss is the gap over the CP line
  LW.plLadder = function (root, o) {
    const md = o.mode === 'md', cp = o.cp ?? 100, f = money(o), S = cp * 1.65;
    root.innerHTML = `<div class="ln-pl-ctl">${md
      ? `<label>Mark-up on the CP <b class="lm"></b><input class="ln-slider m" type="range" min="0" max="60" step="5" value="${o.m ?? 25}" aria-label="Mark-up per cent"></label>
         <label>Discount on the MP <b class="ld"></b><input class="ln-slider d" type="range" min="0" max="40" step="5" value="${o.d ?? 10}" aria-label="Discount per cent"></label>`
      : `<label>Profit or loss on the CP <b class="lg"></b><input class="ln-slider g" type="range" min="-40" max="60" step="5" value="${o.g ?? 20}" aria-label="Profit or loss per cent"></label>`}</div>
      <div class="ln-pl-rows"></div>
      ${key([['cp', 'covers the cost'], ['gain', 'profit'], ['loss', 'loss'], ...(md ? [['disc', 'discount']] : []), ['line', 'cost price (the base)']])}
      <p class="ln-res"></p><div class="ln-formula"></div>`;
    const set = () => {
      let sp, mp, m, d, g;
      if (md) { m = +$('.m', root).value; d = +$('.d', root).value; mp = cp * (1 + m / 100); sp = mp * (1 - d / 100); g = (100 * (sp - cp)) / cp; }
      else { g = +$('.g', root).value; sp = cp * (1 + g / 100); }
      const pl = sp - cp, L = mark(S, cp);
      $('.ln-pl-rows', root).innerHTML = row('Cost price (CP)', f(cp), seg(S, 0, cp, 'cp') + L)
        + (md ? row('Marked price (MP)', f(mp), seg(S, 0, sp, 'mp') + seg(S, sp, mp, 'disc', 'discount') + L) : '')
        + row('Selling price (SP)', f(sp), (pl >= 0 ? seg(S, 0, cp, 'cp') + seg(S, cp, sp, 'gain', 'profit') : seg(S, 0, sp, 'cp') + seg(S, sp, cp, 'loss', 'loss')) + L);
      const w = pl > 0 ? 'Profit' : 'Loss', amt = f(Math.abs(pl));
      const tail = Math.abs(pl) < 0.001 ? 'SP = CP, so there is <b>no profit and no loss</b>.'
        : `${w} = ${pl > 0 ? 'SP − CP' : 'CP − SP'} = <b>${amt}</b>. ${w} % = ${amt} ÷ <b>CP</b> ${f(cp)} × 100 = <b>${r2(Math.abs(g))}%</b>.`;
      if (md) {
        $('.lm', root).textContent = m + '%'; $('.ld', root).textContent = d + '%';
        $('.ln-res', root).innerHTML = `MP = CP × ${r2(1 + m / 100)} = ${f(mp)}. Discount = ${d}% of the <b>MP</b> = ${f(mp - sp)}. SP = ${f(mp)} − ${f(mp - sp)} = ${f(sp)}. ${tail}`;
        $('.ln-formula', root).innerHTML = `SP ÷ CP = ${r2(1 + m / 100)} × ${r2(1 - d / 100)} = <b>${+(sp / cp).toFixed(4)}</b>`;
      } else {
        const mu = r2(1 + g / 100);
        $('.lg', root).textContent = g > 0 ? g + '% profit' : g < 0 ? -g + '% loss' : '0%';
        $('.ln-res', root).innerHTML = `SP = CP × ${mu} = ${f(sp)}. ${tail}`;
        $('.ln-formula', root).innerHTML = `Forward: SP = CP × ${mu}. Back: CP = SP ÷ ${mu}.`;
      }
    };
    root.querySelectorAll('input').forEach((i) => (i.oninput = set)); set();
  };

  // two items at the same SP: r% gain on one, r% loss on the other
  LW.plPair = function (root, o) {
    const sp = o.sp ?? 600, f = (v) => inr(r2(v)), S = sp * 2.05;
    root.innerHTML = `<div class="ln-pl-ctl"><label>Gain on A = loss on B <b class="lr"></b><input class="ln-slider r" type="range" min="5" max="50" step="5" value="${o.r ?? 20}" aria-label="Gain and loss per cent"></label></div>
      <div class="ln-pl-rows"></div>
      ${key([['cp', 'covers the cost'], ['gain', 'gain on A'], ['loss', 'loss on B'], ['line', 'the same SP, ' + f(sp)]])}
      <p class="ln-res"></p><div class="ln-formula"></div>`;
    const set = () => {
      const r = +$('.r', root).value, a = sp / (1 + r / 100), b = sp / (1 - r / 100), L = mark(S, sp), tc = a + b, ts = 2 * sp;
      $('.lr', root).textContent = r + '%';
      $('.ln-pl-rows', root).innerHTML = row(`Item A: ${r}% gain`, `CP ${f(a)} → SP ${f(sp)}`, seg(S, 0, a, 'cp') + seg(S, a, sp, 'gain', 'gain') + L)
        + row(`Item B: ${r}% loss`, `CP ${f(b)} → SP ${f(sp)}`, seg(S, 0, sp, 'cp') + seg(S, sp, b, 'loss', 'loss') + L);
      $('.ln-res', root).innerHTML = `Gain on A = ${f(sp - a)}. Loss on B = <b>${f(b - sp)}</b>, which is bigger. Total CP = ${f(tc)}. Total SP = ${f(ts)}. Net <b>loss ${f(tc - ts)}</b> = <b>${r2((100 * (tc - ts)) / tc)}%</b> of the total CP.`;
      $('.ln-formula', root).innerHTML = `Shortcut: loss % = r² ÷ 100 = ${r} × ${r} ÷ 100 = <b>${r2((r * r) / 100)}%</b>`;
    };
    $('.r', root).oninput = set; set();
  };

  // "CP of x = SP of y": one sum of money cut into x pieces and into y pieces; a false weight is the same idea
  LW.plCount = function (root, o) {
    const wt = o.mode === 'weight', hasP = o.p != null;
    root.innerHTML = `<div class="ln-pl-ctl">${wt
      ? `<label>Grams he gives for 1 kg <b class="lw"></b><input class="ln-slider w" type="range" min="750" max="1000" step="10" value="${o.w ?? 900}" aria-label="Grams given for 1 kg"></label>
         ${hasP ? `<label>Price above the CP <b class="lp"></b><input class="ln-slider p" type="range" min="0" max="40" step="5" value="${o.p}" aria-label="Price above cost"></label>` : ''}`
      : `<label>Cost price of <b class="lx"></b><input class="ln-slider x" type="range" min="2" max="20" step="1" value="${o.x ?? 12}" aria-label="Articles bought"></label>
         <label>= selling price of <b class="ly"></b><input class="ln-slider y" type="range" min="2" max="20" step="1" value="${o.y ?? 10}" aria-label="Articles sold"></label>`}</div>
      <div class="ln-pl-rows"></div><p class="ln-res"></p><div class="ln-formula"></div>`;
    const cells = (n, cls) => `<div class="ln-pl-strip ${cls}">${Array.from({ length: n }, (_, i) => `<i class="${i ? '' : 'one'}"></i>`).join('')}</div>`;
    const set = () => {
      if (wt) {
        const w = +$('.w', root).value, p = hasP ? +$('.p', root).value : 0, kept = 1000 - w, paid = 10 * (100 + p);
        $('.lw', root).textContent = w + ' g'; if (hasP) $('.lp', root).textContent = p + '%';
        const giv = Array.from({ length: 10 }, (_, i) => `<i><b style="width:${Math.max(0, Math.min(1, (w - 100 * i) / 100)) * 100}%"></b></i>`).join('');
        $('.ln-pl-rows', root).innerHTML = `<div class="ln-pl-row"><div class="hd"><span>He is paid for</span><b>1000 g</b></div><div class="ln-pl-strip">${'<i></i>'.repeat(10)}</div></div>
          <div class="ln-pl-row"><div class="hd"><span>He gives</span><b>${w} g${kept ? ` · keeps ${kept} g` : ''}</b></div><div class="ln-pl-strip w">${giv}</div>
          <div class="ln-sl"><span>0 g</span><span>500 g</span><span>1000 g</span></div></div>`;
        if (!hasP) {
          const gp = r2((100 * kept) / w);
          $('.ln-res', root).innerHTML = kept
            ? `His cost is for the <b>${w} g</b> he gives. He is paid for 1000 g. Gain = ${kept} g. Gain % = ${kept} ÷ <b>${w}</b> × 100 = <b>${gp}%</b>.`
            : 'He gives the full 1000 g, so there is <b>no gain</b>.';
          $('.ln-formula', root).innerHTML = `"CP of 1000 g = SP of ${w} g": (1000 − ${w}) ÷ ${w} × 100 = <b>${gp}%</b>`;
        } else {
          const fct = (paid / w);
          $('.ln-res', root).innerHTML = `Take the CP as ₹1 a gram. He is paid ${r2(1 + p / 100)} × 1000 = ₹${paid} for "1 kg". His cost is ₹${w} for the ${w} g he gives. Real gain = (${paid} − ${w}) ÷ <b>${w}</b> × 100 = <b>${r2((fct - 1) * 100)}%</b>.`;
          $('.ln-formula', root).innerHTML = `Factor = ${r2(1 + p / 100)} × 1000 ÷ ${w} = <b>${+fct.toFixed(4)}</b>`;
        }
      } else {
        const x = +$('.x', root).value, y = +$('.y', root).value, M = x * y, d = x - y, w = d > 0 ? 'Profit' : 'Loss';
        $('.lx', root).textContent = x + ' articles'; $('.ly', root).textContent = y + ' articles';
        $('.ln-pl-rows', root).innerHTML = `<div class="ln-pl-row"><div class="hd"><span>Money M is the CP of ${x}</span><b>CP of 1 = M ÷ ${x}</b></div>${cells(x, '')}</div>
          <div class="ln-pl-row"><div class="hd"><span>The same M is the SP of ${y}</span><b>SP of 1 = M ÷ ${y}</b></div>${cells(y, 's')}</div>
          ${key([['cp', 'cost of 1 article'], ['gain', 'price of 1 article']])}`;
        $('.ln-res', root).innerHTML = `Take M = ${x} × ${y} = ${M}. CP of 1 = ${M} ÷ ${x} = <b>${y}</b>. SP of 1 = ${M} ÷ ${y} = <b>${x}</b>. `
          + (d ? `${w} on 1 = ${Math.abs(d)}. ${w} % = ${Math.abs(d)} ÷ <b>${y}</b> × 100 = <b>${r2((100 * Math.abs(d)) / y)}%</b>.` : 'SP = CP, so there is <b>no profit and no loss</b>.');
        $('.ln-formula', root).innerHTML = `Shortcut: (x − y) ÷ y × 100 = (${x} − ${y}) ÷ ${y} × 100 = <b>${pc((100 * d) / y)}</b>`;
      }
    };
    root.querySelectorAll('input').forEach((i) => (i.oninput = set)); set();
  };

  /* ---------- chapter ---------- */
  learnAdd({
    id: 'profit-loss', title: 'Profit, loss and discount', minutes: 45, css: true,
    blurb: 'Cost, selling and marked price; profit and loss per cent; discounts and false weights.',
    ideas: [
      {
        id: 'cp-base', title: 'The cost price is the base', line: 'Profit % and loss % are always <em>of the cost price</em>.',
        say: 'The cost price (CP) is what the seller pays. The selling price (SP) is what the seller gets. Profit % = profit ÷ CP × 100. So SP = CP × (1 + r/100).',
        preview: { type: 'plLadder', g: 20 },
        screens: [
          { kind: 'explore', h: 'Profit is the gap above the cost price.', say: 'Move the slider. The dashed line is the CP. The green part above it is the profit. You divide the profit by the CP.', w: { type: 'plLadder', g: 20 } },
          { kind: 'check', h: 'Ravi buys a fan for ₹1,600 and sells it for ₹2,000. His profit per cent is:', opts: ['20%', '25%', '400%', '80%'], ans: 1, trap: 0,
            trapWhy: '20% divides the profit of ₹400 by the SP, ₹2,000. The profit % is always of the CP, ₹1,600.',
            work: [
              [R`\text{Profit} = 2000 - 1600 = 400`, 'Profit = SP − CP.'],
              [R`\text{Profit \%} = \dfrac{\text{profit}}{\text{CP}} \times 100`, 'The base is the cost price.'],
              [R`= \dfrac{400}{1600} \times 100`, ''],
              [R`= \dfrac{1}{4} \times 100`, 'Divide the top and the bottom by 400.'],
              [R`= \boxed{25\%}`, ''],
              R`The trap: $\dfrac{400}{2000} \times 100 = 20\%$ divides by the SP. Always divide by the CP.`,
            ], w: { type: 'plLadder', rs: true, cp: 1600, g: 25 } },
          { kind: 'explore', h: 'A loss is a gap below the cost price.', say: 'This bag cost ₹840. Move the slider below 0. The striped part is the loss. It is also a per cent of the CP.', w: { type: 'plLadder', rs: true, cp: 840, g: -15 } },
          { kind: 'check', h: 'A bag bought for ₹840 is sold at a loss of 15%. What is the selling price?', opts: ['₹126', '₹966', '₹724', '₹714'], ans: 3, trap: 0,
            trapWhy: '₹126 is only the loss. The question asks for the selling price. Take the loss away from the CP.',
            work: [
              [R`\text{Loss} = 15\% \text{ of } 840`, 'The loss % is of the CP. The CP is ₹840.'],
              [R`= 84 + 42 = 126`, '10% of 840 = 84. 5% is half of that, 42.'],
              [R`\text{SP} = 840 - 126 = \boxed{714}`, 'SP = CP − loss. So the SP is ₹714.'],
              R`Multiplier way: a 15% loss leaves 85% of the CP. $840 \times 0.85 = 714$.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            'Profit = SP − CP. Loss = CP − SP.',
            R`Profit % $= \dfrac{\text{profit}}{\text{CP}} \times 100$. The base is always the CP.`,
            R`Profit r%: SP $=$ CP $\times \left(1 + \dfrac{r}{100}\right)$. Loss r%: SP $=$ CP $\times \left(1 - \dfrac{r}{100}\right)$.`] },
        ],
      },
      {
        id: 'go-back', title: 'Going back to the cost price', line: 'To find the cost price, <em>divide</em> the SP by the multiplier.',
        say: 'A 25% profit means SP = CP × 1.25. So CP = SP ÷ 1.25. Do not take 25% of the SP: the 25% was of the CP.',
        preview: { type: 'chain', steps: [['₹800', 'cost price'], ['× 1.25', '25% profit'], ['₹1,000', 'selling price']] },
        screens: [
          { kind: 'explore', h: 'Forward: multiply. Back: divide.', say: 'A book cost ₹800 and was sold at a 25% profit. Going forward, 800 × 1.25 = 1,000. Going back, 1,000 ÷ 1.25 = 800.',
            w: { type: 'chain', steps: [['₹800', 'cost price'], ['× 1.25', '25% profit'], ['₹1,000', 'selling price']], note: 'Going back: ₹1,000 ÷ 1.25 = ₹800. Do <b>not</b> take 25% off ₹1,000 (that gives ₹750). The 25% was of the CP.' } },
          { kind: 'check', h: 'A watch is sold for ₹1,380 at a profit of 15%. What is its cost price?', opts: ['₹1,200', '₹1,173', '₹1,207', '₹1,150'], ans: 0, trap: 1,
            trapWhy: '₹1,173 takes away 15% <b>of ₹1,380</b>. But the 15% profit was of the CP, which is smaller than ₹1,380.',
            work: [
              [R`\text{CP} \times 1.15 = 1380`, 'A 15% profit means SP = CP × (1 + 15/100).'],
              [R`\text{CP} = \dfrac{1380}{1.15}`, 'To undo "× 1.15", divide by 1.15.'],
              [R`= \dfrac{1{,}38{,}000}{115}`, 'Multiply the top and the bottom by 100. Now there is no decimal.'],
              [R`= \boxed{1200}`, '115 × 12 = 1,380. So 115 × 1,200 = 1,38,000.'],
              [R`\text{Check: } 15\% \text{ of } 1200 = 180`, 'Go forward again from the CP.'],
              [R`1200 + 180 = 1380 \;\checkmark`, ''],
            ], w: { type: 'chain', steps: [['₹1,200', 'cost price'], ['× 1.15', '15% profit'], ['₹1,380', 'selling price']] } },
          { kind: 'explore', h: 'A loss gives a multiplier below 1.', say: 'Move the slider to a loss. Read the line at the bottom. You still go back by dividing, now by a number below 1.', w: { type: 'plLadder', g: -10 } },
          { kind: 'check', h: 'A cycle is sold for ₹3,060 at a loss of 10%. What is its cost price?', opts: ['₹3,366', '₹2,754', '₹3,400', '₹3,600'], ans: 2, trap: 0,
            trapWhy: '₹3,366 adds 10% <b>of ₹3,060</b>. But the 10% loss was of the CP, which is bigger than ₹3,060.',
            work: [
              [R`\text{CP} \times 0.9 = 3060`, 'A 10% loss means SP = CP × (1 − 10/100).'],
              [R`\text{CP} = \dfrac{3060}{0.9}`, 'To undo "× 0.9", divide by 0.9.'],
              [R`= \dfrac{30{,}600}{9}`, 'Multiply the top and the bottom by 10.'],
              [R`= \boxed{3400}`, '9 × 3,400 = 30,600. So the CP is ₹3,400.'],
              [R`\text{Check: } 10\% \text{ of } 3400 = 340`, ''],
              [R`3400 - 340 = 3060 \;\checkmark`, ''],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Profit r%: CP $= \dfrac{\text{SP}}{1 + r/100}$. Loss r%: CP $= \dfrac{\text{SP}}{1 - r/100}$.`,
            'Never take the per cent of the SP to go back. The per cent is of the CP.',
            'Check: go forward from your CP. You must reach the SP.'] },
        ],
      },
      {
        id: 'mp-discount', title: 'Marked price and discount', line: 'Discount is a % of the <em>marked price</em>. Profit is still a % of the CP.',
        say: 'A shop marks a price (MP) above the cost. Then it gives a discount on the MP. The mark-up and the discount are two multipliers in a row.',
        preview: { type: 'plLadder', mode: 'md', m: 40, d: 15 },
        screens: [
          { kind: 'explore', h: 'Mark up, then give a discount.', say: 'Move both sliders. The discount is cut from the MP. The profit is what is left above the CP line.', w: { type: 'plLadder', mode: 'md', m: 40, d: 15 } },
          { kind: 'check', h: 'A trader marks a lamp 50% above its cost price. Then he gives a 20% discount. His profit per cent is:', opts: ['20%', '30%', '10%', '25%'], ans: 0, trap: 1,
            trapWhy: '30% takes 20 away from 50. But the 20% discount is of the MP (150), not of the CP (100). So the discount is 30, not 20.',
            work: [
              [R`\text{CP} = 100`, 'Take the CP as 100, because the mark-up % is of the CP.'],
              [R`\text{MP} = 100 + 50 = 150`, '50% above the CP.'],
              [R`\text{Discount} = 20\% \text{ of } 150 = 30`, 'The discount % is of the MP.'],
              [R`\text{SP} = 150 - 30 = 120`, ''],
              [R`\text{Profit} = 120 - 100 = 20`, ''],
              [R`\text{Profit \%} = \boxed{20\%}`, 'The CP was 100, so the profit is already a per cent.'],
              R`Multiplier way: $1.5 \times 0.8 = 1.2$. The SP is 1.2 times the CP: a 20% profit.`,
            ], w: { type: 'chain', steps: [[100, 'CP'], ['× 1.5', '+50%'], [150, 'MP'], ['× 0.8', '20% off'], [120, 'SP']] } },
          { kind: 'explore', h: 'Two multipliers in a row.', say: 'From the CP, multiply by the mark-up to reach the MP. Then multiply by the discount to reach the SP.',
            w: { type: 'chain', steps: [[100, 'CP'], ['× 1.4', 'mark up 40%'], [140, 'MP'], ['× 0.85', '15% off'], [119, 'SP']], note: 'SP ÷ CP = 1.4 × 0.85 = 1.19. So the profit is 19%. To go back from the SP to the MP, divide by 0.85.' } },
          { kind: 'check', h: 'A shop wants a 5% profit after it gives a 25% discount. How far above the cost price must it mark the goods?', opts: ['30%', '35%', '45%', '40%'], ans: 3, trap: 0,
            trapWhy: '30% adds 25 and 5. But the discount is of the MP, which is bigger than the CP. A 30% mark-up and then 25% off gives 97.5: a loss.',
            work: [
              [R`\text{CP} = 100`, 'Take the CP as 100, because the profit % is of the CP.'],
              [R`\text{SP} = 100 + 5 = 105`, 'A 5% profit.'],
              [R`\text{MP} \times 0.75 = 105`, 'A 25% discount leaves 75% of the MP.'],
              [R`\text{MP} = \dfrac{105}{0.75} = \dfrac{10{,}500}{75}`, 'Divide by 0.75. Then multiply the top and the bottom by 100.'],
              [R`= 140`, '75 × 140 = 10,500.'],
              [R`\text{Mark-up} = 140 - 100 = 40`, 'The gap between the MP and the CP.'],
              [R`40 \text{ on a CP of } 100 = \boxed{40\%}`, 'The CP was 100, so the gap is already a per cent.'],
              [R`\text{Check: } 25\% \text{ of } 140 = 35`, ''],
              [R`140 - 35 = 105 \;\checkmark`, 'A 5% profit on 100.'],
            ], w: { type: 'plLadder', mode: 'md', m: 40, d: 25 } },
          { kind: 'recap', h: 'In one line', lines: [
            'Mark-up % is of the CP. Discount % is of the MP. Profit % is of the CP.',
            R`SP $=$ MP $\times \left(1 - \dfrac{d}{100}\right)$.`,
            R`Mark up m%, then d% off: $\dfrac{\text{SP}}{\text{CP}} = \left(1 + \dfrac{m}{100}\right)\left(1 - \dfrac{d}{100}\right)$.`] },
        ],
      },
      {
        id: 'same-sp', title: 'Equal gain and loss', line: 'Same SP, r% gain on one item and r% loss on the other: <em>always a loss</em>.',
        say: 'The item sold at a loss cost more. So its loss is bigger than the other item\'s gain. The net loss is r²/100 % of the total CP.',
        preview: { type: 'plPair', sp: 600, r: 20 },
        screens: [
          { kind: 'explore', h: 'Two items, one selling price.', say: 'Both items sell for ₹600. Move the slider. Item B cost more than item A, so its loss is bigger than A\'s gain.', w: { type: 'plPair', sp: 600, r: 20 } },
          { kind: 'check', h: 'Two phones are sold for ₹9,900 each. One gives a 10% profit and the other a 10% loss. What is the net result?', opts: ['Loss of ₹200', 'No profit, no loss', 'Profit of ₹200', 'Loss of ₹198'], ans: 0, trap: 1,
            trapWhy: 'The gain and the loss are 10% of <b>different</b> cost prices. Phone B cost more, so its loss is bigger than A\'s gain.',
            work: [
              [R`\text{CP of A} \times 1.1 = 9900`, 'Phone A gives a 10% profit.'],
              [R`\text{CP of A} = 9900 \div 1.1 = 9000`, 'Multiply the top and the bottom by 10: 99,000 ÷ 11 = 9,000.'],
              [R`\text{CP of B} \times 0.9 = 9900`, 'Phone B gives a 10% loss.'],
              [R`\text{CP of B} = 9900 \div 0.9 = 11{,}000`, 'Multiply the top and the bottom by 10: 99,000 ÷ 9 = 11,000.'],
              [R`\text{Total CP} = 9000 + 11{,}000 = 20{,}000`, ''],
              [R`\text{Total SP} = 2 \times 9900 = 19{,}800`, ''],
              [R`20{,}000 - 19{,}800 = \boxed{200 \text{ loss}}`, 'The total SP is less than the total CP. So it is a loss of ₹200.'],
              R`Shortcut: loss $= \dfrac{r^2}{100}\% = \dfrac{10^2}{100}\% = 1\%$ of the total CP. And $1\%$ of $20{,}000 = 200$.`,
              R`Why $\dfrac{r^2}{100}\%$? Take the SP of each item as S. Then the total SP is 2S.`,
              R`Total CP $= \dfrac{S}{1 + r/100} + \dfrac{S}{1 - r/100}$.`,
              R`This is $\dfrac{2S \times 10{,}000}{10{,}000 - r^2}$, a little more than 2S.`,
              R`Loss ÷ total CP works out to $\dfrac{r^2}{10{,}000}$, that is $\dfrac{r^2}{100}\%$ of the total CP.`,
              R`Here: $200 \div 20{,}000 = 1\% = \dfrac{10^2}{100}\%$.`,
            ], w: { type: 'plPair', sp: 9900, r: 10 } },
          { kind: 'explore', h: 'Two discounts in a row also multiply.', say: 'The shop takes the second discount off the price after the first one. So 20% and 15% do not make 35%.',
            w: { type: 'chain', steps: [[100, 'MP'], ['× 0.8', '20% off'], [80, 'after 1st'], ['× 0.85', '15% off'], [68, 'you pay']], note: 'You pay 68 for every 100. So the single discount is 100 − 68 = <b>32%</b>, not 35%.' } },
          { kind: 'check', h: 'A shop gives two successive discounts of 25% and 20%. They are equal to one discount of:', opts: ['45%', '40%', '42.5%', '35%'], ans: 1, trap: 0,
            trapWhy: '45% adds the two discounts. But the 20% is taken of the price after the first discount, which is only 75.',
            work: [
              [R`\text{MP} = 100`, 'Take the marked price as 100. Both discounts are per cents of a price.'],
              [R`\text{After 25\% off: } 100 - 25 = 75`, ''],
              [R`\text{After 20\% off: } 75 - 15 = 60`, 'The second discount is 20% of 75. 20% = 1/5, and 75 ÷ 5 = 15.'],
              [R`\text{Total off} = 100 - 60 = 40`, 'You pay 60. You save 40.'],
              [R`\text{Single discount} = \boxed{40\%}`, 'The saving is 40 for every 100.'],
              R`Why the shortcut works: you pay $\left(1 - \dfrac{a}{100}\right)\left(1 - \dfrac{b}{100}\right)$ of the MP.`,
              R`That is $1 - \dfrac{a + b}{100} + \dfrac{ab}{10{,}000}$.`,
              R`So the single discount is $a + b - \dfrac{ab}{100}$ %.`,
              R`Shortcut: $a + b - \dfrac{ab}{100} = 25 + 20 - \dfrac{25 \times 20}{100} = 40$.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Same SP, r% gain and r% loss: always a loss of $\dfrac{r^2}{100}\%$ of the total CP.`,
            R`Successive discounts a% and b%: one discount of $a + b - \dfrac{ab}{100}$ %.`,
            'Per cents of different bases never cancel. Multiply the multipliers.'] },
        ],
      },
      {
        id: 'count-weight', title: 'Articles and false weights', line: '"CP of x = SP of y" and a false weight are <em>one idea</em>: the seller is paid for more than he gives.',
        say: 'If the cost of 12 pens equals the price of 10 pens, the seller gets the money of 12 pens for only 10. A dealer who gives 900 g for 1 kg does the same thing.',
        preview: { type: 'plCount', x: 12, y: 10 },
        screens: [
          { kind: 'explore', h: 'The cost of 12 pens = the price of 10 pens.', say: 'Both strips are the same sum of money. The top strip is cut into 12 costs. The bottom strip is cut into only 10 prices. So one price is bigger than one cost. Move the sliders.', w: { type: 'plCount', x: 12, y: 10 } },
          { kind: 'check', h: 'The cost price of 15 notebooks equals the selling price of 12 notebooks. The profit per cent is:', opts: ['20%', '3%', '15%', '25%'], ans: 3, trap: 0,
            trapWhy: '20% is 3 ÷ 15, and 15 is the SP of one notebook. Take the money as 180. Then one notebook costs 12. The base must be this cost, 12.',
            work: [
              [R`\text{Money} = 15 \times 12 = 180`, 'Take a sum that both 15 and 12 divide. Easy numbers.'],
              [R`\text{CP of 1} = 180 \div 15 = 12`, '180 is the cost of 15 notebooks.'],
              [R`\text{SP of 1} = 180 \div 12 = 15`, 'The same 180 is the price of 12 notebooks.'],
              [R`\text{Profit on 1} = 15 - 12 = 3`, ''],
              [R`\text{Profit \%} = \dfrac{3}{12} \times 100`, 'The base is the CP of one notebook, 12.'],
              [R`= \dfrac{1}{4} \times 100 = \boxed{25\%}`, 'Divide the top and the bottom by 3.'],
              R`Shortcut: CP of x = SP of y gives a profit of $\dfrac{x - y}{y} \times 100\%$. Here $\dfrac{15 - 12}{12} \times 100 = 25\%$.`,
            ], w: { type: 'plCount', x: 15, y: 12 } },
          { kind: 'explore', h: 'A false weight works the same way.', say: 'The dealer is paid for 1,000 g but he gives only 900 g. Move the slider. His cost is for the grams he gives, so that is the base.', w: { type: 'plCount', mode: 'weight', w: 900 } },
          { kind: 'check', h: 'A dealer says he sells at cost price. But he gives only 800 g for every kilogram. His gain per cent is:', opts: ['20%', '12.5%', '25%', '80%'], ans: 2, trap: 0,
            trapWhy: '20% divides the 200 g by 1,000 g. But the dealer\'s cost is for the 800 g he gives, so 800 is the base.',
            work: [
              [R`\text{Paid for} = 1000\text{ g}`, 'He charges the cost price of 1 kg.'],
              [R`\text{Gives} = 800\text{ g}`, 'His real cost is the cost of 800 g.'],
              [R`\text{Gain} = 1000 - 800 = 200\text{ g}`, 'He is paid for 200 g that he does not give.'],
              [R`\text{Gain \%} = \dfrac{200}{800} \times 100`, 'The base is what he gives, 800 g. That is his cost.'],
              [R`= \dfrac{1}{4} \times 100 = \boxed{25\%}`, 'Divide the top and the bottom by 200.'],
              R`This is "CP of 1,000 g = SP of 800 g". So $\dfrac{1000 - 800}{800} \times 100 = 25\%$.`,
            ], w: { type: 'plCount', mode: 'weight', w: 800 } },
          { kind: 'recap', h: 'In one line', lines: [
            R`CP of x = SP of y: profit $= \dfrac{x - y}{y} \times 100\%$. If y is bigger than x, it is a loss of $\dfrac{y - x}{y} \times 100\%$.`,
            R`False weight: w grams for 1 kg at the CP gives a gain of $\dfrac{1000 - w}{w} \times 100\%$.`,
            R`"Buy n, get m free" is a discount of $\dfrac{m}{n + m} \times 100\%$. You pay for n of the n + m items.`] },
        ],
      },
    ],
    patterns: [
      {
        id: 'two-sp', title: 'Two selling prices, one cost price',
        q: 'A fridge is sold at a loss of 6%. If it were sold for ₹1,320 more, there would be a gain of 5%. What is the cost price of the fridge?',
        opts: ['₹12,000', '₹1,32,000', '₹13,200', '₹11,000'], ans: 0, trap: 1,
        trapWhy: '₹1,32,000 takes the gap as 6 − 5 = 1%. But a 6% loss and a 5% gain are on opposite sides of the CP. The gap is 6 + 5 = 11%.',
        steps: [
          { h: 'See the extra money as a per cent of the CP', work: [
            [R`\text{CP} = 100`, 'Take the CP as 100, because both per cents are of the CP.'],
            [R`\text{SP at a 6\% loss} = 94`, '100 − 6 = 94.'],
            [R`\text{SP at a 5\% gain} = 105`, '100 + 5 = 105.'],
            [R`\text{Gap} = 105 - 94 = 11`, 'So the extra ₹1,320 is 11% of the CP.'],
          ], w: { type: 'chain', steps: [[94, '6% loss'], ['+ 11', 'of every 100'], [105, '5% gain']], note: 'The extra ₹1,320 fills a gap of <b>11</b> for every 100 of the CP.' } },
          { h: 'Find the CP', work: [
            [R`11\% \text{ of CP} = 1320`, ''],
            [R`\text{CP} = \dfrac{1320 \times 100}{11}`, 'Divide by 11 to find 1%. Multiply by 100 to find 100%.'],
            [R`= 120 \times 100 = \boxed{12{,}000}`, '1,320 ÷ 11 = 120. So the CP is ₹12,000.'],
            [R`\text{Check: } 94\% \text{ of } 12{,}000 = 11{,}280`, ''],
            [R`105\% \text{ of } 12{,}000 = 12{,}600`, ''],
            [R`12{,}600 - 11{,}280 = 1320 \;\checkmark`, ''],
          ] },
        ],
        idea: 'Two selling prices of one article differ by a known per cent of the same CP.',
        shortcut: R`\text{CP} = \dfrac{\text{difference in SP}}{\text{difference in \%}} \times 100`,
        trapNote: 'A loss and a gain are on opposite sides of the CP: add the two per cents. For two gains or two losses, subtract them.',
      },
      {
        id: 'mark-for-discount', title: 'Mark the price for a discount',
        q: 'A shop buys a mixer for ₹2,500. It wants to give a 10% discount and still make a 26% profit. What price must it mark on the mixer?',
        opts: ['₹3,400', '₹3,500', '₹3,150', '₹3,250'], ans: 1, trap: 0,
        trapWhy: '₹3,400 adds 26% and 10% to get 36% of the CP. But the 10% discount is of the marked price, not of the CP.',
        steps: [
          { h: 'Find the SP from the CP', work: [
            [R`\text{SP} = 2500 \times 1.26`, 'A 26% profit on the CP of ₹2,500.'],
            [R`= 2500 + 650 = 3150`, '1% of 2,500 = 25. So 26% = 25 × 26 = 650.'],
          ] },
          { h: 'Go back from the SP to the MP', work: [
            [R`\text{MP} \times 0.9 = 3150`, 'A 10% discount leaves 90% of the MP.'],
            [R`\text{MP} = \dfrac{3150}{0.9} = \dfrac{31{,}500}{9}`, 'Divide by 0.9. Then multiply the top and the bottom by 10.'],
            [R`= \boxed{3500}`, '9 × 3,500 = 31,500. So the shop marks ₹3,500.'],
            [R`\text{Check: } 10\% \text{ of } 3500 = 350`, ''],
            [R`3500 - 350 = 3150 \;\checkmark`, 'This is the SP with a 26% profit.'],
          ], w: { type: 'plLadder', mode: 'md', rs: true, cp: 2500, m: 40, d: 10 } },
        ],
        idea: 'Find the SP from the CP first. Then divide by the discount multiplier to reach the MP.',
        shortcut: R`\text{MP} = \text{CP} \times \dfrac{1 + p/100}{1 - d/100}`,
        trapNote: 'Do not add the discount % to the profit %. They have different bases: the MP and the CP.',
      },
      {
        id: 'count-new-price', title: 'How many articles for the money',
        q: 'A vendor sells 40 lemons for ₹54 and loses 10%. How many lemons must he sell for ₹108 to gain 20%?',
        opts: ['80', '72', '45', '60'], ans: 3, trap: 0,
        trapWhy: '80 keeps the old rate of 40 lemons for ₹54. But to gain 20% he must charge more for each lemon. So ₹108 pays for fewer lemons.',
        steps: [
          { h: 'Find the cost of 40 lemons', work: [
            [R`\text{CP of 40} \times 0.9 = 54`, 'A 10% loss leaves 90% of the CP.'],
            [R`\text{CP of 40} = \dfrac{54}{0.9}`, 'To undo "× 0.9", divide by 0.9.'],
            [R`= \dfrac{540}{9} = 60`, 'Multiply the top and the bottom by 10.'],
          ] },
          { h: 'Find the new price of one lemon', work: [
            [R`\text{New SP of 40} = 60 \times 1.2 = 72`, 'A 20% gain on the CP of ₹60.'],
            [R`\text{SP of 1} = \dfrac{72}{40} = 1.8`, 'Each lemon must sell for ₹1.80.'],
          ], w: { type: 'chain', steps: [['₹54', 'SP of 40'], ['÷ 0.9', 'undo the loss'], ['₹60', 'CP of 40'], ['× 1.2', '20% gain'], ['₹72', 'new SP of 40']] } },
          { h: 'Count the lemons for ₹108', work: [
            [R`\text{Lemons} = \dfrac{108}{1.8}`, 'Money ÷ the price of one lemon.'],
            [R`= \dfrac{1080}{18} = \boxed{60}`, 'Multiply the top and the bottom by 10. 18 × 60 = 1,080.'],
            [R`\text{Check: } 60 \times 1.8 = 108 \;\checkmark`, ''],
          ] },
        ],
        idea: 'Find the CP first. Then find the new price of the same number of articles.',
        shortcut: R`\text{Count} = n \times \dfrac{\text{money}}{\text{new SP of } n}`,
        trapNote: 'A bigger profit means a bigger price for each article. So the same money pays for fewer articles.',
      },
      {
        id: 'dealer-markup', title: 'False weight and a higher price',
        q: 'A grocer sells rice at 20% above the cost price. He also uses a 960 g weight in place of 1 kg. What is his real gain per cent?',
        opts: ['24%', '20%', '25%', '26%'], ans: 2, trap: 0,
        trapWhy: '24% adds 20% and the 4% of weight that he keeps back. But the two gains multiply, and the weight gain is of 960 g, not of 1,000 g.',
        steps: [
          { h: 'Find his cost and his price for one "kilogram"', work: [
            [R`\text{CP of 1 g} = 1`, 'Take the CP as ₹1 a gram. Easy numbers.'],
            [R`\text{His cost} = 960 \times 1 = 960`, 'He gives only 960 g. That is his real cost.'],
            [R`\text{Price of 1 g} = 1 \times 1.2 = 1.2`, '20% above the CP.'],
            [R`\text{He is paid} = 1000 \times 1.2 = 1200`, 'The buyer pays for 1,000 g.'],
          ], w: { type: 'plCount', mode: 'weight', w: 960, p: 20 } },
          { h: 'Find the gain on his real cost', work: [
            [R`\text{Gain} = 1200 - 960 = 240`, ''],
            [R`\text{Gain \%} = \dfrac{240}{960} \times 100`, 'The base is his real cost, 960.'],
            [R`= \dfrac{1}{4} \times 100 = \boxed{25\%}`, 'Divide the top and the bottom by 240.'],
            R`Multiplier way: $1.2 \times \dfrac{1000}{960} = 1.2 \times \dfrac{25}{24} = 1.25$. A 25% gain.`,
          ] },
        ],
        idea: 'A false weight is one more multiplier: 1000 ÷ the grams he gives.',
        shortcut: R`\text{Factor} = \left(1 + \dfrac{p}{100}\right) \times \dfrac{1000}{w}`,
        trapNote: 'Do not add the two gains. Multiply the two factors.',
      },
      {
        id: 'chain-sellers', title: 'A chain of sellers',
        q: 'A sells a scooter to B at a 10% profit. B sells it to C at a 20% profit. C pays ₹33,000. How much did A pay for the scooter?',
        opts: ['₹25,000', '₹23,100', '₹25,385', '₹26,400'], ans: 0, trap: 2,
        trapWhy: '₹25,385 divides by 1.3, as if the two profits add to 30%. But B\'s 20% is of what B paid, which is already 10% above what A paid.',
        steps: [
          { h: 'Write each sale as a multiplier', work: [
            [R`\text{A to B: } \times 1.1`, 'A 10% profit on what A paid.'],
            [R`\text{B to C: } \times 1.2`, 'A 20% profit on what B paid.'],
            [R`\text{A paid} \times 1.1 \times 1.2 = 33{,}000`, 'C pays the end of the chain.'],
          ] },
          { h: 'Undo both multipliers', work: [
            [R`1.1 \times 1.2 = 1.32`, ''],
            [R`\text{A paid} = \dfrac{33{,}000}{1.32}`, 'Divide by 1.32 to undo both sales.'],
            [R`= \dfrac{33{,}00{,}000}{132}`, 'Multiply the top and the bottom by 100.'],
            [R`= \boxed{25{,}000}`, '132 × 25,000 = 33,00,000. So A paid ₹25,000.'],
            [R`\text{Check: } 25{,}000 \times 1.1 = 27{,}500`, 'What B paid.'],
            [R`27{,}500 \times 1.2 = 33{,}000 \;\checkmark`, 'What C paid.'],
          ], w: { type: 'chain', steps: [['₹25,000', 'A paid'], ['× 1.1', '+10%'], ['₹27,500', 'B paid'], ['× 1.2', '+20%'], ['₹33,000', 'C paid']] } },
        ],
        idea: 'Each seller\'s profit is on what that seller paid. So the profits multiply.',
        shortcut: R`\text{First CP} = \dfrac{\text{last SP}}{\left(1 + \dfrac{a}{100}\right)\left(1 + \dfrac{b}{100}\right)}`,
        trapNote: 'Do not add the per cents in a chain. 10% and then 20% is 32%, not 30%.',
      },
    ],
    practice: [
      { q: 'The cost price of a toy is 80% of its selling price. What is the profit per cent?', opts: ['20%', '25%', '80%', '125%'], ans: 1, trap: 0,
        trapWhy: '20% divides the profit by the SP. The base is the CP.',
        work: [
          [R`\text{SP} = 100`, 'Take the SP as 100, because the 80% is of the SP.'],
          [R`\text{CP} = 80`, '80% of 100.'],
          [R`\text{Profit} = 100 - 80 = 20`, ''],
          [R`\text{Profit \%} = \dfrac{20}{80} \times 100`, 'The base is the CP, 80.'],
          [R`= \dfrac{1}{4} \times 100 = \boxed{25\%}`, 'Divide the top and the bottom by 20.'],
          R`The trap: 20% divides by the SP. The profit is 20 on a CP of 80, not of 100.`,
        ], w: { type: 'plLadder', cp: 80, g: 25 } },
      { q: 'A shopkeeper buys 50 kg of rice at ₹36 a kg. He sells all of it at ₹42 a kg. What is his profit per cent?', opts: ['14²⁄₇%', '6%', '16⅔%', '20%'], ans: 2, trap: 0,
        trapWhy: '14²⁄₇% divides the profit of ₹6 by the SP, ₹42. The base is the CP, ₹36.',
        work: [
          [R`\text{Profit per kg} = 42 - 36 = 6`, 'SP − CP for 1 kg. The 50 kg does not change the per cent.'],
          [R`\text{Profit \%} = \dfrac{6}{36} \times 100`, 'The base is the CP, ₹36.'],
          [R`= \dfrac{1}{6} \times 100`, 'Divide the top and the bottom by 6.'],
          [R`= \dfrac{100}{6} = \boxed{16\tfrac{2}{3}\%}`, '100 ÷ 6 = 16, with 4 left over. And 4/6 = 2/3.'],
          R`The trap: $\dfrac{6}{42} \times 100 = 14\tfrac{2}{7}\%$ divides by the SP.`,
        ] },
      { q: 'A chair costs a shop ₹800. The shop marks it at ₹1,000 and gives a 10% discount. What is the profit per cent?', opts: ['12.5%', '10%', '11.1%', '20%'], ans: 0, trap: 1,
        trapWhy: '10% divides the profit of ₹100 by the MP, ₹1,000. The profit % is of the CP, ₹800.',
        work: [
          [R`\text{Discount} = 10\% \text{ of } 1000 = 100`, 'The discount is of the MP, ₹1,000.'],
          [R`\text{SP} = 1000 - 100 = 900`, ''],
          [R`\text{Profit} = 900 - 800 = 100`, ''],
          [R`\text{Profit \%} = \dfrac{100}{800} \times 100`, 'The profit is of the CP, ₹800.'],
          [R`= \dfrac{1}{8} \times 100 = \boxed{12.5\%}`, 'Divide the top and the bottom by 100. 1/8 = 12.5%: you learnt this in Percentage, idea 1.'],
        ], w: { type: 'plLadder', mode: 'md', rs: true, cp: 800, m: 25, d: 10 } },
      { q: 'A shop offers "buy 4 shirts, get 1 free". All the shirts have the same marked price. What is the real discount per cent?', opts: ['25%', '20%', '16⅔%', '80%'], ans: 1, trap: 0,
        trapWhy: '25% compares the free shirt with the 4 shirts you pay for. The discount is of the marked price of all 5 shirts.',
        work: [
          [R`\text{Shirts you get} = 4 + 1 = 5`, ''],
          [R`\text{Shirts you pay for} = 4`, ''],
          [R`\text{Free} = 1 \text{ out of } 5`, 'The base is the marked price of all that you get: 5 shirts.'],
          [R`\text{Discount} = \dfrac{1}{5} \times 100 = \boxed{20\%}`, ''],
          R`The trap: $\dfrac{1}{4} = 25\%$ divides by the shirts you pay for.`,
        ] },
      { q: 'A cooler is marked ₹2,000. The shop gives two successive discounts of 15% and 10%. How much does the buyer pay?', opts: ['₹1,500', '₹1,550', '₹1,470', '₹1,530'], ans: 3, trap: 0,
        trapWhy: '₹1,500 takes 25% off at once. But the 10% is taken of the price after the first discount.',
        work: [
          [R`\text{After 15\% off: } 2000 - 300 = 1700`, '15% of 2,000 = 300.'],
          [R`\text{After 10\% off: } 1700 - 170 = 1530`, 'The second discount is 10% of 1,700, not of 2,000.'],
          [R`\text{The buyer pays } \boxed{1530}`, 'So the buyer pays ₹1,530.'],
          R`Multiplier way: $2000 \times 0.85 \times 0.9 = 2000 \times 0.765 = 1530$.`,
        ] },
      { q: 'Two saris are sold for ₹3,000 each. One is sold at a 25% gain and the other at a 25% loss. What is the overall result?', opts: ['No profit, no loss', '6.25% gain', '5% loss', '6.25% loss'], ans: 3, trap: 0,
        trapWhy: 'The 25% gain and the 25% loss are of different cost prices. They do not cancel.',
        work: [
          [R`\text{CP}_1 = 3000 \div 1.25 = 2400`, 'Sari 1: a 25% gain. Multiply the top and the bottom by 100: 3,00,000 ÷ 125 = 2,400.'],
          [R`\text{CP}_2 = 3000 \div 0.75 = 4000`, 'Sari 2: a 25% loss. Multiply the top and the bottom by 100: 3,00,000 ÷ 75 = 4,000.'],
          [R`\text{Total CP} = 2400 + 4000 = 6400`, ''],
          [R`\text{Total SP} = 3000 + 3000 = 6000`, ''],
          [R`\text{Loss} = 6400 - 6000 = 400`, ''],
          [R`\text{Loss \%} = \dfrac{400}{6400} \times 100`, 'The base is the total CP.'],
          [R`= \dfrac{1}{16} \times 100`, 'Divide the top and the bottom by 400.'],
          [R`= \boxed{6.25\% \text{ loss}}`, '100 ÷ 16 = 6.25.'],
          R`Shortcut: $\dfrac{r^2}{100} = \dfrac{25 \times 25}{100} = 6.25\%$ loss.`,
        ], w: { type: 'plPair', sp: 3000, r: 25 } },
      { q: 'The selling price of 20 eggs equals the cost price of 16 eggs. What is the gain or loss per cent?', opts: ['20% gain', '25% loss', '25% gain', '20% loss'], ans: 3, trap: 1,
        trapWhy: '25% divides the loss on one egg by its SP. The base is the CP of one egg.',
        work: [
          [R`\text{Money} = 16 \times 20 = 320`, 'Take a sum that both 16 and 20 divide.'],
          [R`\text{CP of 1} = 320 \div 16 = 20`, 'The money is the CP of 16 eggs.'],
          [R`\text{SP of 1} = 320 \div 20 = 16`, 'The same money is the SP of 20 eggs.'],
          [R`\text{Loss on 1} = 20 - 16 = 4`, 'The SP is less than the CP: a loss.'],
          [R`\text{Loss \%} = \dfrac{4}{20} \times 100`, 'The base is the CP of one egg, 20.'],
          [R`= \boxed{20\% \text{ loss}}`, '4 ÷ 20 = 1/5 = 20%.'],
        ], w: { type: 'plCount', x: 16, y: 20 } },
      { q: 'A dealer says he sells sugar at cost price. But he gives only 750 g for every kilogram. What is his gain per cent?', opts: ['33⅓%', '25%', '20%', '75%'], ans: 0, trap: 1,
        trapWhy: '25% divides the 250 g by 1,000 g. His cost is for the 750 g he gives.',
        work: [
          [R`\text{Paid for } 1000\text{ g, gives } 750\text{ g}`, 'His real cost is the cost of 750 g.'],
          [R`\text{Gain} = 1000 - 750 = 250\text{ g}`, ''],
          [R`\text{Gain \%} = \dfrac{250}{750} \times 100`, 'The base is what he gives, 750 g.'],
          [R`= \dfrac{1}{3} \times 100 = \boxed{33\tfrac{1}{3}\%}`, 'Divide the top and the bottom by 250. 1/3 = 33⅓%: you learnt this in Percentage, idea 1.'],
        ], w: { type: 'plCount', mode: 'weight', w: 750 } },
      { q: 'A trader buys 80 kg of sugar at ₹40 a kg. He sells a part at a 20% gain and the rest at a 10% loss. His overall gain is 8%. How many kg did he sell at a gain?', opts: ['32 kg', '40 kg', '48 kg', '50 kg'], ans: 2, trap: 0,
        trapWhy: '32 kg is the part that he sold at a loss. The question asks for the part sold at a gain.',
        work: [
          [R`\text{Total CP} = 80 \times 40 = 3200`, ''],
          [R`\text{Wanted gain} = 8\% \text{ of } 3200 = 256`, 'The overall gain is of the total CP.'],
          [R`\text{Gain on 1 kg} = 20\% \text{ of } 40 = 8`, ''],
          [R`\text{Loss on 1 kg} = 10\% \text{ of } 40 = 4`, ''],
          [R`8x - 4(80 - x) = 256`, 'Let x kg sell at a gain. The other 80 − x kg sell at a loss.'],
          [R`8x - 320 + 4x = 256`, 'Open the bracket: 4 × 80 = 320.'],
          [R`12x - 320 = 256`, '8x + 4x = 12x.'],
          [R`12x = 576`, 'Add 320 to both sides.'],
          [R`x = \boxed{48}`, '576 ÷ 12 = 48. So he sold 48 kg at a gain.'],
          [R`\text{Check: } 48 \times 8 - 32 \times 4`, '48 kg at a gain, 32 kg at a loss.'],
          [R`= 384 - 128 = 256 \;\checkmark`, ''],
        ] },
      { q: 'Selling a table for ₹1,150 gives the same profit as the loss when it is sold for ₹850. At what price should it be sold to gain 20%?', opts: ['₹1,380', '₹1,200', '₹1,020', '₹1,250'], ans: 1, trap: 0,
        trapWhy: '₹1,380 takes 20% more than ₹1,150. But ₹1,150 is a selling price. The 20% gain is of the CP.',
        work: [
          [R`1150 - \text{CP} = \text{CP} - 850`, 'Profit at ₹1,150 = loss at ₹850.'],
          [R`2 \times \text{CP} = 1150 + 850`, 'Add CP and 850 to both sides.'],
          [R`2 \times \text{CP} = 2000 \;\Rightarrow\; \text{CP} = 1000`, '1,150 + 850 = 2,000. Divide both sides by 2. The CP is halfway between the two prices.'],
          [R`\text{SP} = 1000 \times 1.2 = \boxed{1200}`, 'A 20% gain on the CP of ₹1,000.'],
        ] },
      { q: 'Which of these statements are correct?\n\nA. An article sold for ₹460 at a 15% gain cost ₹400.\n\nB. If the CP of 12 pens equals the SP of 10 pens, the profit is 20%.\n\nC. Two items are sold at the same price, one at a 30% gain and one at a 30% loss. There is no overall loss.',
        opts: ['A and B only', 'A only', 'B and C only', 'A, B and C'], ans: 0, trap: 3,
        trapWhy: 'C is wrong. An equal gain and loss on the same SP always gives a loss.',
        work: [
          [R`\text{A: } 400 \times 1.15 = 460 \;\checkmark`, '15% of 400 = 60, and 400 + 60 = 460. A is correct.'],
          [R`\text{B: } \dfrac{12 - 10}{10} \times 100 = 20\% \;\checkmark`, 'CP of x = SP of y gives (x − y) ÷ y. B is correct.'],
          [R`\text{C: loss} = \dfrac{30^2}{100}\% = 9\%`, 'The same SP with an equal gain and loss always gives a loss. C is wrong.'],
          [R`\boxed{\text{A and B only}}`, ''],
        ] },
      { q: 'Match List I with List II.\n\n| List I | List II |\n|---|---|\n| A. Profit % when the CP of 12 articles = the SP of 10 | I. 4% |\n| B. One discount equal to 20% and then 25% | II. 11⅑% |\n| C. Gain % of a dealer who gives 900 g for 1 kg at the CP | III. 20% |\n| D. Loss % on two items sold at one price, at a 20% gain and a 20% loss | IV. 40% |\n\nChoose the correct answer.',
        opts: ['A-II, B-IV, C-III, D-I', 'A-III, B-I, C-II, D-IV', 'A-III, B-IV, C-II, D-I', 'A-IV, B-III, C-II, D-I'], ans: 2, trap: 0,
        trapWhy: 'This swaps A and C. A is 20%, because (12 − 10) ÷ 10 = 20%. C is 11⅑%, because 100 ÷ 900 × 100 = 11⅑%.',
        work: [
          [R`\text{A: } \dfrac{12 - 10}{10} \times 100 = 20\%`, 'CP of x = SP of y. A → III.'],
          [R`\text{B: } 20 + 25 - \dfrac{20 \times 25}{100}`, 'Two discounts in a row.'],
          [R`= 45 - 5 = 40\%`, 'B → IV.'],
          [R`\text{C: } \dfrac{1000 - 900}{900} \times 100`, 'The base is the 900 g he gives.'],
          [R`= \dfrac{10{,}000}{900} = \dfrac{100}{9}`, 'Divide the top and the bottom by 100.'],
          [R`= 11\tfrac{1}{9}\%`, '100 ÷ 9 = 11, with 1 left over. C → II.'],
          [R`\text{D: } \dfrac{20^2}{100} = 4\%`, 'Same SP, equal gain and loss. D → I.'],
          [R`\boxed{\text{A-III, B-IV, C-II, D-I}}`, ''],
        ] },
    ],
    sheet: [
      ['Base', R`Profit % and loss % are of the CP: $\dfrac{\text{profit}}{\text{CP}} \times 100$.`],
      ['SP from CP', R`Profit r%: SP $=$ CP $\times \left(1 + \dfrac{r}{100}\right)$. Loss r%: SP $=$ CP $\times \left(1 - \dfrac{r}{100}\right)$.`],
      ['CP from SP', R`Divide: CP $= \dfrac{\text{SP}}{1 \pm r/100}$ (+ for a profit, − for a loss). Never take r% of the SP.`],
      ['Discount', R`Discount % is of the MP. Mark up m%, then d% off: $\dfrac{\text{SP}}{\text{CP}} = \left(1 + \dfrac{m}{100}\right)\left(1 - \dfrac{d}{100}\right)$.`],
      ['In a row', R`Successive discounts a% and b%: one discount of $a + b - \dfrac{ab}{100}$ %. Chain of sellers: multiply the factors.`],
      ['Same SP', R`r% gain and r% loss on the same SP: a loss of $\dfrac{r^2}{100}\%$ of the total CP.`],
      ['Articles, weight', R`CP of x = SP of y: $\dfrac{x - y}{y} \times 100\%$. w g for 1 kg: $\dfrac{1000 - w}{w} \times 100\%$. Buy n, get m free: $\dfrac{m}{n + m} \times 100\%$ off.`],
      ['Two SPs', R`The gap between two SPs is a per cent of the CP. A loss and a gain: add the two per cents.`],
    ],
  });
})();
