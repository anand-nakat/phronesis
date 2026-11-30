/* Learn chapter: Time, speed and distance */
(() => {
  const hm = (min) => { const m = Math.round(min), h = Math.floor(m / 60), r = m % 60; return h && r ? `${h} h ${r} min` : h ? `${h} h` : `${r} min`; };
  const nice = (raw) => { const p = 10 ** Math.floor(Math.log10(raw)); for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= raw - 1e-9) return m * p; return 10 * p; };
  const anc = (x) => (x < 60 ? 'start' : x > 280 ? 'end' : 'middle');
  const autoStep = (max) => { for (const s of [30, 20, 15, 10, 6, 5, 4, 3, 2, 1]) if (max % s === 0 && max / s >= 6) return s; return 1; };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const ruler = (y, lo, hi, X, unit) => {
    const st = nice((hi - lo) / 5);
    let s = `<line class="ruler" x1="${X(lo)}" y1="${y}" x2="${X(hi)}" y2="${y}"/>`;
    for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9; v += st) {
      s += `<line class="tick" x1="${X(v)}" y1="${y - 4}" x2="${X(v)}" y2="${y + 4}"/><text x="${X(v)}" y="${y + 17}" text-anchor="${anc(X(v))}">${r2(v)}${v + st > hi + 1e-9 ? ' ' + unit : ''}</text>`;
    }
    return s;
  };
  const segHtml = (opts) => `<div class="ln-seg">${opts.map(([k, t]) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>`;
  const slider = (cls, lab, min, max, step, val) => `<label>${lab} <b class="l${cls}"></b><input class="ln-slider ${cls}" type="range" min="${min}" max="${max}" step="${step}" value="${val}" aria-label="${lab}"></label>`;

  // a track with one or two movers and a time slider; mode 'one' | 'meet' | 'chase' | 'boat'
  LW.sdTrack = function (root, o) {
    const W = 340, X0 = 22, X1 = 316, du = o.du || 'km', su = o.su || 'km/h', vb = o.verb || ['covers', 'covered'];
    const A = o.a || { n: 'Car', v: 40 }, B = o.b || { n: 'Bus', v: 30 };
    let mode = o.mode || 'one', dir = o.start || 'down';
    const boat = mode === 'boat', one = mode === 'one', two = !boat && !one;
    const seg = two && o.toggle ? [['meet', 'Towards'], ['chase', 'Same way']] : boat ? [['down', 'Downstream'], ['up', 'Upstream']] : null;
    const H = one ? 128 : boat ? 112 : 146;
    root.innerHTML = `<div class="ln-sd">${seg ? segHtml(seg) : ''}
      <svg class="ln-sd-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Track"></svg>${boat ? '<div class="ln-sd-arrows"></div>' : ''}
      <div class="ln-sd-ctl">${one && o.vs ? slider('v', 'Speed', o.vs[0], o.vs[1], o.vs[2], A.v) : ''}${boat ? slider('b', 'Boat in still water', 6, 20, 1, o.bv ?? 12) + slider('s', 'Stream', 0, 5, 1, o.sv ?? 3) : ''}${slider('t', 'Time', 0, 60, 10, 0)}</div>
      <p class="ln-res"></p>${one ? '' : '<div class="ln-formula"></div>'}</div>`;
    const ts = $('.ln-slider.t', root), svg = $('svg', root);
    const endMin = () => (60 * o.L) / (mode === 'meet' ? A.v + B.v : A.v - B.v);
    const setT = (keep) => {
      if (!two) { ts.max = (o.T || (boat ? 1 : 2)) * 60; ts.step = o.step || 15; ts.value = o.t ?? 60; return; }
      const f = keep ? +ts.value / +ts.max : null, e = Math.round(endMin()), st = o.step || autoStep(e);
      ts.max = e; ts.step = st; ts.value = f == null ? Math.min(o.t ?? 0, e) : Math.round((f * e) / st) * st;
    };
    const draw = () => {
      const tm = +ts.value, t = tm / 60, res = $('.ln-res', root), fm = $('.ln-formula', root);
      $('.lt', root).textContent = hm(tm);
      if (one) {
        const v = o.vs ? +$('.ln-slider.v', root).value : A.v, T = o.T || 2, max = (o.vs ? o.vs[1] : v) * T;
        if (o.vs) $('.lv', root).textContent = `${v} ${su}`;
        const X = (d) => X0 + (d / max) * (X1 - X0), d = v * t, y = 56;
        let hrs = '';
        for (let k = 1; k <= T; k++) hrs += `<circle class="hr" cx="${X(v * k)}" cy="${y}" r="4"/><text x="${X(v * k)}" y="${y + 24}" text-anchor="middle">${k} h</text>`;
        svg.innerHTML = `<line class="lane" x1="${X0}" y1="${y}" x2="${X1}" y2="${y}"/><line class="goA" x1="${X(0)}" y1="${y}" x2="${X(d)}" y2="${y}"/>${hrs}
          <circle class="mA" cx="${X(d)}" cy="${y}" r="11"/><text class="on" x="${X(d)}" y="${y + 4}" text-anchor="middle">${esc(A.n[0])}</text>
          <text class="ac" x="${X(d)}" y="${y - 18}" text-anchor="${anc(X(d))}">${r2(d)} ${du}</text>${ruler(102, 0, max, X, du)}`;
        res.innerHTML = `Speed ${v} ${su}, time ${hm(tm)} = ${r2(t)} h. Distance = ${v} × ${r2(t)} = <b>${r2(d)} ${du}</b>.`;
      } else if (two) {
        const meet = mode === 'meet', L = o.L, e = endMin() / 60, a = A.v * t, b = B.v * t;
        const hi = meet ? L : L + B.v * e, X = (d) => X0 + (d / hi) * (X1 - X0);
        const pa = a, pb = meet ? L - b : L + b, gap = Math.abs(pb - pa), done = gap < 1e-6, yA = 44, yB = 90, yG = 70;
        let s = `<line class="lane" x1="${X0}" y1="${yA}" x2="${X1}" y2="${yA}"/><line class="lane" x1="${X0}" y1="${yB}" x2="${X1}" y2="${yB}"/>
          <line class="start" x1="${X(0)}" y1="${yA - 14}" x2="${X(0)}" y2="${yA + 14}"/><line class="start" x1="${X(L)}" y1="${yB - 14}" x2="${X(L)}" y2="${yB + 14}"/>
          <line class="goA" x1="${X(0)}" y1="${yA}" x2="${X(pa)}" y2="${yA}"/><line class="goB" x1="${X(L)}" y1="${yB}" x2="${X(pb)}" y2="${yB}"/>`;
        if (!done) {
          const l = Math.min(X(pa), X(pb)), r = Math.max(X(pa), X(pb));
          s += `<line class="gap" x1="${l}" y1="${yG}" x2="${r}" y2="${yG}"/><line class="gapEnd" x1="${l}" y1="${yG - 5}" x2="${l}" y2="${yG + 5}"/><line class="gapEnd" x1="${r}" y1="${yG - 5}" x2="${r}" y2="${yG + 5}"/>
            <text class="wa" x="${Math.min(Math.max((l + r) / 2, 70), 270)}" y="${yG - 6}" text-anchor="middle">${o.gapWord || 'gap'} ${r2(gap)} ${du}</text>`;
        } else s += `<text class="ac" x="${X(pa)}" y="${yG + 4}" text-anchor="${anc(X(pa))}">${o.meetMark || 'meet here'}</text>`;
        s += `<circle class="mA" cx="${X(pa)}" cy="${yA}" r="11"/><text class="on" x="${X(pa)}" y="${yA + 4}" text-anchor="middle">${esc(A.n[0])}</text>
          <circle class="mB" cx="${X(pb)}" cy="${yB}" r="11"/><text class="on" x="${X(pb)}" y="${yB + 4}" text-anchor="middle">${esc(B.n[0])}</text>
          <text class="ac" x="${X(pa)}" y="${yA - 18}" text-anchor="${anc(X(pa))}">${esc(A.n)} ${r2(a)} ${du}</text>
          <text class="se" x="${X(pb)}" y="${yB + 27}" text-anchor="${anc(X(pb))}">${esc(B.n)} ${r2(b)} ${du}</text>${ruler(126, 0, hi, X, du)}`;
        svg.innerHTML = s;
        const rel = meet ? A.v + B.v : A.v - B.v;
        if (meet) {
          res.innerHTML = done
            ? `${o.meetWord || 'They meet'} after <b>${hm(tm)}</b>. ${esc(A.n)} has ${vb[1]} ${r2(a)} ${du} and ${esc(B.n)} ${r2(b)} ${du}.`
            : `In ${hm(tm)}, ${esc(A.n)} ${vb[0]} ${r2(a)} ${du} and ${esc(B.n)} ${vb[0]} ${r2(b)} ${du}. Together ${r2(a + b)} ${du}. ${cap(o.gapWord || 'gap')} = ${L} − ${r2(a + b)} = <b>${r2(gap)} ${du}</b>.`;
          fm.innerHTML = `Relative speed = ${A.v} + ${B.v} = <b>${rel} ${su}</b>. Time = ${L} ÷ ${rel} = <b>${hm(e * 60)}</b>.`;
        } else {
          res.innerHTML = done
            ? `${esc(A.n)} catches ${esc(B.n)} after <b>${hm(tm)}</b>, ${r2(pa)} ${du} from ${esc(A.n)}'s start.`
            : `In ${hm(tm)}, ${esc(A.n)} ${vb[0]} ${r2(a)} ${du} and ${esc(B.n)} ${vb[0]} ${r2(b)} ${du}. ${esc(A.n)} gains ${r2(a - b)} ${du}. Gap = ${L} − ${r2(a - b)} = <b>${r2(gap)} ${du}</b>.`;
          fm.innerHTML = `Relative speed = ${A.v} − ${B.v} = <b>${rel} ${su}</b>. Time = ${L} ÷ ${rel} = <b>${hm(e * 60)}</b>.`;
        }
      } else {
        const b = +$('.ln-slider.b', root).value, sw = +$('.ln-slider.s', root).value, down = dir === 'down', v = down ? b + sw : b - sw, d = v * t;
        $('.lb', root).textContent = `${b} km/h`; $('.ls', root).textContent = `${sw} km/h`;
        const T = o.T || 1, span = 25 * T, C = W / 2, X = (x) => C + (x / span) * (X1 - C), px = X(down ? d : -d), y = 52, k = down ? 1 : -1;
        let fl = '';
        for (let i = 0; i < 8; i++) { const x = X0 + 14 + i * 40; fl += `<path class="flow" d="M${x + 4} 70l5 5-5 5"/>`; }
        svg.innerHTML = `<rect class="river" x="${X0 - 12}" y="22" width="${W - 2 * (X0 - 12)}" height="64" rx="12"/>${fl}
          <line class="start" x1="${C}" y1="24" x2="${C}" y2="84"/><line class="goA" x1="${C}" y1="${y}" x2="${px}" y2="${y}"/>
          <polygon class="boat" points="${px - 15 * k},${y - 7} ${px + 9 * k},${y - 7} ${px + 18 * k},${y} ${px + 9 * k},${y + 7} ${px - 15 * k},${y + 7}"/>
          <text class="ac" x="${px}" y="${y - 15}" text-anchor="${anc(px)}">${r2(d)} km</text>
          <text x="${X0 - 8}" y="104">← upstream</text><text x="${W - X0 + 8}" y="104" text-anchor="end">downstream →</text><text x="${C}" y="104" text-anchor="middle">start</text>`;
        const row = (lab, val, sgn, cls) => `<div class="r"><span>${lab}</span><div class="t"><div class="f ${cls}" style="${sgn > 0 ? 'left' : 'right'}:50%;width:${(val / 25) * 50}%"></div></div><b>${sgn > 0 ? '→' : '←'} ${val} km/h</b></div>`;
        $('.ln-sd-arrows', root).innerHTML = row('Boat', b, k, 'a') + row('Stream', sw, 1, 's') + row(down ? 'Downstream' : 'Upstream', v, k, 'g');
        res.innerHTML = (down ? `Downstream, the stream helps. Speed = ${b} + ${sw} = <b>${v} km/h</b>.` : `Upstream, the stream holds the boat back. Speed = ${b} − ${sw} = <b>${v} km/h</b>.`) + ` In ${hm(tm)}, the boat goes ${r2(d)} km.`;
        fm.innerHTML = `Down ${b + sw}, up ${b - sw}. Boat = (${b + sw} + ${b - sw}) ÷ 2 = <b>${b}</b>. Stream = (${b + sw} − ${b - sw}) ÷ 2 = <b>${sw}</b>.`;
      }
    };
    const mark = () => root.querySelectorAll('.ln-seg button').forEach((x) => x.classList.toggle('on', x.dataset.k === (boat ? dir : mode)));
    root.querySelectorAll('.ln-seg button').forEach((x) => (x.onclick = () => { if (boat) dir = x.dataset.k; else { mode = x.dataset.k; setT(true); } mark(); draw(); }));
    root.querySelectorAll('input').forEach((i) => (i.oninput = draw));
    setT(false); mark(); draw();
  };

  // a train passing a pole, a platform, or another train; the time slider moves it
  LW.sdTrain = function (root, o) {
    const W = 340, X0 = 18, X1 = 322, other = o.other, k1 = o.kmh, v1 = (k1 * 5) / 18, what = o.what || 'platform', post = o.post || 'pole';
    let kind = o.start || (o.plat ? 'plat' : 'pole'), T = 1, frac = false;
    const same = other && other.dir === 'same', H = other ? 136 : 140;
    root.innerHTML = `<div class="ln-sd">${o.toggle ? segHtml([['pole', cap(post)], ['plat', cap(what)]]) : ''}
      ${same ? '<p class="ln-sd-cap">Seen from the slower train: it looks still, and the faster train gains on it.</p>' : ''}
      <svg class="ln-sd-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Train"></svg>
      <div class="ln-sd-ctl">${slider('t', 'Time', 0, 10, 1, 0)}</div><p class="ln-res"></p><div class="ln-formula"></div></div>`;
    const ts = $('.ln-slider.t', root), svg = $('svg', root);
    const geo = () => {
      if (other) { const k2 = other.kmh, rel = (((same ? k1 - k2 : k1 + k2)) * 5) / 18; return { rel, dist: o.len + other.len, k2 }; }
      const P = kind === 'pole' ? 0 : o.plat; return { rel: v1, dist: o.len + P, P };
    };
    const setT = () => {
      const g = geo(); T = g.dist / g.rel; frac = Math.abs(T - Math.round(T)) > 1e-9;
      ts.max = frac ? 40 : Math.round(T); ts.step = 1; ts.value = Math.round(+ts.max * (o.at ?? 0.45));
    };
    const train = (x, y, len, X, cls, label, left) => {
      const w = X(x + len) - X(x);
      return `<rect class="${cls}" x="${X(x)}" y="${y}" width="${w}" height="22" rx="5"/><rect class="nose" x="${left ? X(x) : X(x + len) - 7}" y="${y}" width="7" height="22" rx="3"/>
        ${w > String(label).length * 6.6 + 8 ? `<text class="on" x="${X(x) + w / 2}" y="${y + 15}" text-anchor="middle">${label}</text>` : ''}`;
    };
    const draw = () => {
      const g = geo(), t = frac ? (T * +ts.value) / 40 : +ts.value, end = Math.abs(t - T) < 1e-9, res = $('.ln-res', root), fm = $('.ln-formula', root);
      $('.lt', root).textContent = `${r2(t)} s`;
      if (!other) {
        const L = o.len, P = g.P, f = v1 * t, lo = -L, hi = P + L, X = (x) => X0 + ((x - lo) / (hi - lo)) * (X1 - X0), yT = 50, yR = 76;
        let s = `<line class="rail" x1="${X0}" y1="${yR}" x2="${X1}" y2="${yR}"/>`;
        if (P) s += `<rect class="plat" x="${X(0)}" y="${yR + 3}" width="${X(P) - X(0)}" height="17" rx="3"/><text x="${(X(0) + X(P)) / 2}" y="${yR + 15}" text-anchor="middle">${cap(what)} ${P} m</text>`;
        if (!P) s += `<line class="pole" x1="${X(0)}" y1="${yT - 22}" x2="${X(0)}" y2="${yR + 10}"/><text class="ink" x="${X(0)}" y="${yT - 28}" text-anchor="middle">${cap(post)}</text>`;
        s += train(f - L, yT, L, X, 'trA', `Train ${L} m`);
        s += `<line class="goal" x1="${X(P + L) - 1}" y1="${yT - 22}" x2="${X(P + L) - 1}" y2="${yR + 36}"/><text class="ac" x="${X(P + L) - 5}" y="${yT - 28}" text-anchor="end">front ends here</text>
          <line class="tick" x1="${X(0)}" y1="${yR + 28}" x2="${X(0)}" y2="${yR + 42}"/><line class="path" x1="${X(0)}" y1="${yR + 35}" x2="${X(f)}" y2="${yR + 35}"/>
          <text class="ac" x="${W / 2}" y="${yR + 60}" text-anchor="middle">front moved ${r2(f)} m of ${g.dist} m</text>`;
        svg.innerHTML = s;
        res.innerHTML = `In ${r2(t)} s, the front moves ${r2(v1)} × ${r2(t)} = <b>${r2(f)} m</b>. `
          + (end ? `Now the tail passes the end of the ${P ? what : post}. Distance = ${P ? `${L} + ${P} = ` : ''}<b>${g.dist} m</b>.` : `The train is clear when the front has moved ${P ? `${L} + ${P} = ` : ''}${g.dist} m.`);
        fm.innerHTML = `${k1} km/h × 5/18 = <b>${r2(v1)} m/s</b>. Time = ${g.dist} ÷ ${r2(v1)} = <b>${r2(T)} s</b>.`;
      } else {
        const L1 = o.len, L2 = other.len, rel = g.rel, yA = 30, yB = 72;
        let lo, hi, ax, bx;
        if (same) { lo = -L1; hi = L2 + L1; ax = rel * t - L1; bx = 0; } else {
          const a1 = v1, a2 = (other.kmh * 5) / 18;
          lo = Math.min(-L1, -a2 * T); hi = Math.max(L2, a1 * T); ax = a1 * t - L1; bx = -a2 * t;
        }
        const X = (x) => X0 + ((x - lo) / (hi - lo)) * (X1 - X0);
        svg.innerHTML = `<line class="rail" x1="${X0}" y1="${yA + 24}" x2="${X1}" y2="${yA + 24}"/><line class="rail" x1="${X0}" y1="${yB + 24}" x2="${X1}" y2="${yB + 24}"/>
          ${train(ax, yA, L1, X, 'trA', `A ${L1} m →`)}${train(bx, yB, L2, X, 'trB', same ? `B ${L2} m →` : `← B ${L2} m`, !same)}
          <text class="ac" x="${W / 2}" y="${yB + 50}" text-anchor="middle">closed ${r2(rel * t)} m of ${L1} + ${L2} = ${g.dist} m</text>`;
        res.innerHTML = end
          ? `Clear after <b>${r2(T)} s</b>. The trains have closed ${L1} + ${L2} = <b>${g.dist} m</b> at ${r2(rel)} m/s.`
          : `In ${r2(t)} s, the trains close ${r2(rel)} × ${r2(t)} = <b>${r2(rel * t)} m</b>. They are clear at ${L1} + ${L2} = ${g.dist} m.`;
        fm.innerHTML = `Relative speed = ${k1} ${same ? '−' : '+'} ${g.k2} = ${same ? k1 - g.k2 : k1 + g.k2} km/h = <b>${r2(rel)} m/s</b>. Time = ${g.dist} ÷ ${r2(rel)} = <b>${r2(T)} s</b>.`;
      }
    };
    const mark = () => root.querySelectorAll('.ln-seg button').forEach((x) => x.classList.toggle('on', x.dataset.k === kind));
    root.querySelectorAll('.ln-seg button').forEach((x) => (x.onclick = () => { kind = x.dataset.k; setT(); mark(); draw(); }));
    ts.oninput = draw;
    setT(); mark(); draw();
  };

  // two legs of a trip as blocks: height = speed, width = time, area = distance
  LW.sdTrip = function (root, o) {
    let mode = o.mode || 'dist';
    root.innerHTML = `<div class="ln-sd">${o.toggle ? segHtml([['dist', 'Equal distances'], ['time', 'Equal times']]) : ''}
      <svg class="ln-sd-svg" viewBox="0 0 360 200" role="img" aria-label="Two legs of a trip"></svg>
      <div class="ln-sd-ctl">${slider('x', 'First leg', 10, 90, 5, o.x)}${slider('y', 'Second leg', 10, 90, 5, o.y)}</div>
      <p class="ln-res"></p><div class="ln-formula"></div></div>`;
    const svg = $('svg', root);
    const draw = () => {
      const x = +$('.ln-slider.x', root).value, y = +$('.ln-slider.y', root).value, d = o.d || 60, tt = o.t || 1, dm = mode === 'dist';
      $('.lx', root).textContent = `${x} km/h`; $('.ly', root).textContent = `${y} km/h`;
      const t1 = dm ? d / x : tt, t2 = dm ? d / y : tt, d1 = x * t1, d2 = y * t2, T = t1 + t2, D = d1 + d2, avg = D / T, mean = (x + y) / 2;
      const PX0 = 40, PX1 = 262, P0 = 176, Y = (v) => P0 - v * 1.5, w1 = (t1 / T) * (PX1 - PX0), w2 = PX1 - PX0 - w1;
      const blk = (x0, w, v, t, dd, cls) => {
        const h = v * 1.5, cx = x0 + w / 2;
        return `<rect class="${cls}" x="${x0}" y="${Y(v)}" width="${w}" height="${h}"/>
          <text class="ink" x="${cx}" y="${h >= 40 ? Y(v) + 16 : Y(v) - 6}" text-anchor="middle">${w >= 62 ? `${v} km/h` : v}</text>
          ${h >= 64 && w >= 44 ? `<text x="${cx}" y="${P0 - 10}" text-anchor="middle">${r2(dd)} km</text>` : ''}
          <text x="${cx}" y="${P0 + 16}" text-anchor="middle">${r2(t)} h</text>`;
      };
      let s = `<line class="axis" x1="${PX0}" y1="16" x2="${PX0}" y2="${P0}"/><line class="axis" x1="${PX0}" y1="${P0}" x2="${PX1}" y2="${P0}"/>
        ${[0, 50, 100].map((v) => `<text x="${PX0 - 6}" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}<text x="${PX0 - 6}" y="10" text-anchor="end">km/h</text>
        ${blk(PX0, w1, x, t1, d1, 'leg1')}${blk(PX0 + w1, w2, y, t2, d2, 'leg2')}`;
      const two = Math.abs(avg - mean) > 1e-9, mid = (Y(avg) + Y(mean)) / 2, sep = Math.abs(Y(avg) - Y(mean)) < 16;
      const yM = sep ? mid - 4 : Y(mean) + 4, yA = two ? (sep ? mid + 12 : Y(avg) + 4) : Y(avg) + 4;
      if (two) s += `<line class="mean" x1="${PX0}" y1="${Y(mean)}" x2="${PX1}" y2="${Y(mean)}"/><text class="wa" x="${PX1 + 6}" y="${yM}">simple mean ${r2(mean)}</text>`;
      s += `<line class="avg" x1="${PX0}" y1="${Y(avg)}" x2="${PX1}" y2="${Y(avg)}"/><text class="ink" x="${PX1 + 6}" y="${yA}">average ${r2(avg)}</text>`;
      svg.innerHTML = s;
      $('.ln-res', root).innerHTML = dm
        ? `Each leg is ${d} km. Times: ${d} ÷ ${x} = ${r2(t1)} h and ${d} ÷ ${y} = ${r2(t2)} h. Average = ${2 * d} ÷ ${r2(T)} = <b>${r2(avg)} km/h</b>.${x !== y ? ` The simple mean, ${r2(mean)}, is too high: more time goes at the slower speed.` : ''}`
        : `Each leg takes ${tt} h. Distance = ${r2(d1)} + ${r2(d2)} = ${r2(D)} km. Average = ${r2(D)} ÷ ${r2(T)} = <b>${r2(avg)} km/h</b>. With equal times, this is the simple mean.`;
      $('.ln-formula', root).innerHTML = dm
        ? `Equal distances: 2xy ÷ (x + y) = 2 × ${x} × ${y} ÷ ${x + y} = <b>${r2(avg)}</b>`
        : `Equal times: (x + y) ÷ 2 = (${x} + ${y}) ÷ 2 = <b>${r2(mean)}</b>`;
    };
    const mark = () => root.querySelectorAll('.ln-seg button').forEach((b) => b.classList.toggle('on', b.dataset.k === mode));
    root.querySelectorAll('.ln-seg button').forEach((b) => (b.onclick = () => { mode = b.dataset.k; mark(); draw(); }));
    root.querySelectorAll('input').forEach((i) => (i.oninput = draw));
    mark(); draw();
  };

  learnAdd({
    id: 'speed', title: 'Time, speed and distance', minutes: 45, css: true,
    blurb: 'Speed as a rate, average speed, relative speed, trains and boats.',
    ideas: [
      {
        id: 'dst', title: 'Distance = speed × time', line: 'Speed is the <em>distance in one hour</em>.',
        say: 'At 40 km/h a car covers 40 km in each hour. So in 3 hours it covers 40 × 3 = 120 km. Turn this one rule round to find the speed or the time.',
        preview: { type: 'sdTrack', mode: 'one', a: { n: 'Car', v: 40 }, T: 3, t: 90 },
        screens: [
          { kind: 'explore', h: 'Each hour adds 40 km.', say: 'Move the time slider. The car moves 40 km in each hour. Then move the speed slider and watch the distance.',
            w: { type: 'sdTrack', mode: 'one', a: { n: 'Car', v: 40 }, T: 3, vs: [20, 80, 10], t: 60 } },
          { kind: 'check', h: 'A bus runs at 45 km/h for 2 hours 20 minutes. How far does it go?', opts: ['99 km', '108 km', '90 km', '105 km'], ans: 3, trap: 0,
            trapWhy: '99 km uses 2 h 20 min as 2.2 h. But 20 minutes is 20/60 of an hour. That is 1/3 h, not 0.2 h.',
            work: [
              [R`20 \text{ min} = \dfrac{20}{60} \text{ h} = \dfrac{1}{3} \text{ h}`, 'An hour has 60 minutes. Divide the top and the bottom by 20.'],
              [R`\text{Time} = 2\tfrac{1}{3} \text{ h} = \dfrac{7}{3} \text{ h}`, '2 h = 6/3 h. Add 1/3 h.'],
              [R`\text{Distance} = \text{speed} \times \text{time}`, ''],
              [R`= 45 \times \dfrac{7}{3}`, ''],
              [R`= 15 \times 7 = \boxed{105 \text{ km}}`, 'Divide 45 by 3 first: 45 ÷ 3 = 15.'],
              [R`\text{Check: } \dfrac{105}{45} = \dfrac{7}{3} \text{ h} \;\checkmark`, 'Time = distance ÷ speed. 7/3 h = 2 h 20 min.'],
            ] },
          { kind: 'explore', h: 'km/h to m/s: multiply by 5/18.', say: 'Train questions give lengths in metres and times in seconds. So change km/h to m/s first. One km is 1,000 m. One hour is 3,600 s.',
            w: { type: 'chain', steps: [['1 km', 'in 1 hour'], ['× 1000', 'km to m'], ['1000 m', 'in 1 hour'], ['÷ 3600', '1 h = 3600 s'], [F(5, 18) + ' m', 'in 1 second']],
              note: '1000/3600: divide the top and the bottom by 200. You get 5/18. So 36 km/h = 36 × 5/18 = <b>10 m/s</b>. To go back from m/s to km/h, multiply by 18/5.' } },
          { kind: 'check', h: 'A train runs at 72 km/h. What is its speed in metres per second?', opts: ['259.2 m/s', '20 m/s', '25 m/s', '7.2 m/s'], ans: 1, trap: 0,
            trapWhy: '259.2 comes from × 18/5. That factor changes m/s to km/h. To change km/h to m/s, multiply by 5/18. The number in m/s is always the smaller one.',
            work: [
              [R`72 \text{ km/h} = 72 \times \dfrac{5}{18} \text{ m/s}`, 'km/h to m/s: multiply by 5/18.'],
              [R`= 4 \times 5`, 'Divide 72 by 18 first: 72 ÷ 18 = 4.'],
              [R`= \boxed{20 \text{ m/s}}`, ''],
              [R`\text{Check: } 20 \times 3600 = 72000 \text{ m}`, 'In one hour (3,600 s) the train covers 72,000 m.'],
              [R`72000 \text{ m} = 72 \text{ km} \;\checkmark`, ''],
              R`Learn these: $36 \to 10$, $54 \to 15$, $72 \to 20$, $90 \to 25$ (km/h to m/s).`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`$\text{Distance} = \text{speed} \times \text{time}$. So $\text{speed} = \dfrac{\text{distance}}{\text{time}}$ and $\text{time} = \dfrac{\text{distance}}{\text{speed}}$.`,
            R`Minutes to hours: divide by 60. $20 \text{ min} = \tfrac13 \text{ h}$, not 0.2 h.`,
            R`km/h to m/s: $\times \dfrac{5}{18}$. m/s to km/h: $\times \dfrac{18}{5}$.`] },
        ],
      },
      {
        id: 'avg', title: 'Average speed', line: 'Average speed = <em>total distance ÷ total time</em>.',
        say: 'Go at 30 km/h and come back at 60 km/h. The average is not 45 km/h. You spend more time at the slow speed, so the average is closer to 30.',
        preview: { type: 'sdTrip', x: 30, y: 60, d: 60 },
        screens: [
          { kind: 'explore', h: 'Out at 30 km/h, back at 60 km/h.', say: 'Each block is one leg of 60 km. Its height is the speed. Its width is the time. So its area is the distance. The dark dashed line is the average speed. The dotted line is the simple mean. Move the sliders.',
            w: { type: 'sdTrip', x: 30, y: 60, d: 60 } },
          { kind: 'check', h: 'Riya drives 60 km to a town at 30 km/h. She drives back at 60 km/h. What is her average speed?', opts: ['40 km/h', '45 km/h', '42 km/h', '36 km/h'], ans: 0, trap: 1,
            trapWhy: '45 is the simple mean of 30 and 60. But Riya drives 2 hours at 30 km/h and only 1 hour at 60 km/h. The slow part takes more of the time.',
            work: [
              [R`\text{Time out} = \dfrac{60}{30} = 2 \text{ h}`, 'Time = distance ÷ speed.'],
              [R`\text{Time back} = \dfrac{60}{60} = 1 \text{ h}`, ''],
              [R`\text{Total distance} = 60 + 60 = 120 \text{ km}`, 'She goes there and comes back.'],
              [R`\text{Total time} = 2 + 1 = 3 \text{ h}`, ''],
              [R`\text{Average} = \dfrac{120}{3} = \boxed{40 \text{ km/h}}`, 'Total distance ÷ total time.'],
              'Why the shortcut works: take each distance as d, and the two speeds as x and y.',
              [R`\text{Total distance} = 2d`, 'Two legs of d each.'],
              [R`\text{Total time} = \dfrac{d}{x} + \dfrac{d}{y}`, 'Time = distance ÷ speed, for each leg.'],
              [R`= \dfrac{dy + dx}{xy} = \dfrac{d(x + y)}{xy}`, 'The common denominator is xy.'],
              [R`\text{Average} = 2d \div \dfrac{d(x + y)}{xy}`, 'Total distance ÷ total time.'],
              [R`= 2d \times \dfrac{xy}{d(x + y)}`, 'To divide by a fraction, multiply by it upside down.'],
              [R`= \dfrac{2xy}{x + y}`, 'd cancels from the top and the bottom.'],
              R`Shortcut for two equal distances: $\dfrac{2xy}{x + y} = \dfrac{2 \times 30 \times 60}{90} = 40$.`,
            ] },
          { kind: 'explore', h: 'Equal times give the simple mean.', say: 'Tap "Equal distances", then "Equal times". With equal times, each leg takes 1 hour, so both blocks have the same width. The average sits in the middle. The 2xy/(x + y) rule is only for equal distances.',
            w: { type: 'sdTrip', x: 30, y: 60, d: 60, t: 1, toggle: true, mode: 'time' } },
          { kind: 'check', h: 'Arjun cycles for 1 hour at 12 km/h. Then he cycles for 2 hours at 18 km/h. What is his average speed?', opts: ['15 km/h', '14.4 km/h', '16 km/h', '17 km/h'], ans: 2, trap: 0,
            trapWhy: '15 is the simple mean of 12 and 18. But Arjun rides twice as long at 18 km/h. So the average is closer to 18.',
            work: [
              [R`\text{Leg 1} = 12 \times 1 = 12 \text{ km}`, 'Distance = speed × time.'],
              [R`\text{Leg 2} = 18 \times 2 = 36 \text{ km}`, ''],
              [R`\text{Total distance} = 12 + 36 = 48 \text{ km}`, ''],
              [R`\text{Total time} = 1 + 2 = 3 \text{ h}`, ''],
              [R`\text{Average} = \dfrac{48}{3} = \boxed{16 \text{ km/h}}`, 'Total distance ÷ total time.'],
              R`Do not use $\dfrac{2xy}{x+y}$ here. It gives 14.4, but the two distances are not equal.`,
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Average speed $= \dfrac{\text{total distance}}{\text{total time}}$. This always works.`,
            R`Two equal distances at x and y: average $= \dfrac{2xy}{x + y}$.`,
            R`Two equal times at x and y: average $= \dfrac{x + y}{2}$.`] },
        ],
      },
      {
        id: 'rel', title: 'Relative speed', line: 'Towards each other, <em>add</em> the speeds. Same direction, <em>subtract</em>.',
        say: 'Two cars drive towards each other at 40 and 50 km/h. The gap between them shrinks by 90 km every hour. If one car chases the other, the gap shrinks only by the difference.',
        preview: { type: 'sdTrack', mode: 'meet', toggle: true, L: 180, a: { n: 'Bela', v: 50 }, b: { n: 'Aman', v: 40 }, t: 60 },
        screens: [
          { kind: 'explore', h: 'Towards each other, the gap shrinks fast.', say: 'Aman and Bela start 180 km apart. They drive towards each other. Move the time slider. Each hour, Aman covers 40 km and Bela covers 50 km. So the gap shrinks by 90 km.',
            w: { type: 'sdTrack', mode: 'meet', L: 180, a: { n: 'Aman', v: 40 }, b: { n: 'Bela', v: 50 }, t: 30 } },
          { kind: 'check', h: 'Two cars start at the same time from towns 210 km apart. They drive towards each other at 40 km/h and 30 km/h. After how long do they meet?', opts: ['2 h 30 min', '21 h', '5 h 15 min', '3 h'], ans: 3, trap: 1,
            trapWhy: '21 h uses 40 − 30 = 10 km/h. But the cars move towards each other, so both cars close the gap. Add the speeds.',
            work: [
              [R`\text{Relative speed} = 40 + 30 = 70 \text{ km/h}`, 'They move towards each other. So the gap shrinks by both speeds.'],
              [R`\text{Time} = \dfrac{\text{gap}}{\text{relative speed}}`, ''],
              [R`= \dfrac{210}{70} = \boxed{3 \text{ h}}`, ''],
              [R`\text{Check: } 40 \times 3 = 120,\; 30 \times 3 = 90`, 'The distance each car covers.'],
              [R`120 + 90 = 210 \;\checkmark`, 'Together they cover the full gap.'],
            ], w: { type: 'sdTrack', mode: 'meet', L: 210, a: { n: 'Car 1', v: 40 }, b: { n: 'Car 2', v: 30 }, t: 180 } },
          { kind: 'explore', h: 'Same direction: the gap shrinks slowly.', say: 'A police jeep chases a truck that is 20 km ahead. The jeep gains only 60 − 40 = 20 km each hour. Tap "Towards" to compare.',
            w: { type: 'sdTrack', mode: 'chase', toggle: true, L: 20, a: { n: 'Jeep', v: 60 }, b: { n: 'Truck', v: 40 }, t: 30 } },
          { kind: 'check', h: 'A thief runs at 8 km/h. A policeman starts 300 m behind him and runs at 10 km/h the same way. How long does the policeman take to catch him?', opts: ['1 min', '9 min', '18 min', '6 min'], ans: 1, trap: 0,
            trapWhy: '1 min uses 8 + 10 = 18 km/h. But both run the same way. The policeman gains only 10 − 8 = 2 km each hour.',
            work: [
              [R`\text{Relative speed} = 10 - 8 = 2 \text{ km/h}`, 'Same direction: subtract. The policeman gains 2 km each hour.'],
              [R`\text{Gap} = 300 \text{ m} = 0.3 \text{ km}`, '1 km = 1,000 m. Use the same unit as the speed.'],
              [R`\text{Time} = \dfrac{0.3}{2} \text{ h} = 0.15 \text{ h}`, 'Time = gap ÷ relative speed.'],
              [R`0.15 \times 60 = \boxed{9 \text{ min}}`, 'Hours to minutes: multiply by 60.'],
              [R`\text{Check: } 2 \text{ km/h} = 2000 \text{ m in } 60 \text{ min}`, ''],
              [R`\text{In 9 min: } \dfrac{9}{60} \times 2000 = 300 \text{ m} \;\checkmark`, 'The policeman gains the full 300 m.'],
            ] },
          { kind: 'recap', h: 'In one line', lines: [
            R`Towards each other (or away from each other): relative speed $= a + b$.`,
            R`Same direction: relative speed $= a - b$.`,
            R`Time to meet or to catch up $= \dfrac{\text{gap}}{\text{relative speed}}$.`] },
        ],
      },
      {
        id: 'trains', title: 'Trains: what length to cover', line: 'A train must also cover <em>its own length</em>.',
        say: 'A train has passed a pole only when its tail passes the pole. So its front moves one full train length. For a platform, the front moves the train length plus the platform length.',
        preview: { type: 'sdTrain', len: 150, kmh: 54, plat: 150, toggle: true, start: 'plat' },
        screens: [
          { kind: 'explore', h: 'Passing a pole: cover the train length.', say: 'Move the slider. Watch the front of the train. The train is past the pole only when its tail passes it.',
            w: { type: 'sdTrain', len: 150, kmh: 54, plat: 0 } },
          { kind: 'check', h: 'A train 200 m long passes a signal post in 10 seconds. What is its speed in km/h?', opts: ['72 km/h', '20 km/h', '36 km/h', '54 km/h'], ans: 0, trap: 1,
            trapWhy: '20 is the speed in m/s. The question asks for km/h. Multiply by 18/5.',
            work: [
              [R`\text{Distance} = 200 \text{ m}`, 'A post has almost no width. The train covers only its own length.'],
              [R`\text{Speed} = \dfrac{200}{10} = 20 \text{ m/s}`, 'Speed = distance ÷ time.'],
              [R`20 \times \dfrac{18}{5} = 4 \times 18`, 'm/s to km/h: multiply by 18/5. 20 ÷ 5 = 4.'],
              [R`= \boxed{72 \text{ km/h}}`, ''],
            ] },
          { kind: 'explore', h: 'Crossing a platform: cover both lengths.', say: 'The front starts at one end of the platform. The train is clear when its tail leaves the other end. So the front moves 150 + 150 = 300 m. Tap "Pole" to compare.',
            w: { type: 'sdTrain', len: 150, kmh: 54, plat: 150, toggle: true, start: 'plat' } },
          { kind: 'check', h: 'A train 120 m long runs at 54 km/h. How long does it take to cross a bridge 330 m long?', opts: ['22 s', '8 s', '30 s', '25 s'], ans: 2, trap: 0,
            trapWhy: '22 s covers only the bridge. The train is clear only when its tail leaves the bridge. So it must cover 330 + 120 m.',
            work: [
              [R`54 \times \dfrac{5}{18} = 3 \times 5 = 15 \text{ m/s}`, 'km/h to m/s. 54 ÷ 18 = 3.'],
              [R`\text{Distance} = 120 + 330 = 450 \text{ m}`, 'Train length plus bridge length.'],
              [R`\text{Time} = \dfrac{450}{15} = \boxed{30 \text{ s}}`, 'Time = distance ÷ speed.'],
            ], w: { type: 'sdTrain', len: 120, kmh: 54, plat: 330, what: 'bridge', at: 1 } },
          { kind: 'recap', h: 'In one line', lines: [
            'Pole, post or a person standing still: the distance is the train\'s own length.',
            R`Platform, bridge or tunnel: distance $=$ train length $+$ platform length.`,
            R`Work in metres and seconds. Change km/h with $\times \dfrac{5}{18}$ first.`] },
        ],
      },
      {
        id: 'boats', title: 'Boats and streams', line: 'Downstream the stream <em>helps</em>. Upstream it <em>holds you back</em>.',
        say: 'A boat moves at b km/h in still water. The stream flows at s km/h. Downstream the boat goes at b + s. Upstream it goes at b − s.',
        preview: { type: 'sdTrack', mode: 'boat', bv: 12, sv: 3, t: 60 },
        screens: [
          { kind: 'explore', h: 'Downstream: b + s.', say: 'Move the sliders. Each bar is a speed. Downstream, the stream adds to the boat\'s own speed.',
            w: { type: 'sdTrack', mode: 'boat', bv: 12, sv: 3, t: 60, start: 'down' } },
          { kind: 'check', h: 'A boat moves at 10 km/h in still water. The stream flows at 2 km/h. How long does the boat take to go 24 km upstream?', opts: ['2 h', '2 h 24 min', '4 h', '3 h'], ans: 3, trap: 0,
            trapWhy: '2 h uses the downstream speed, 10 + 2 = 12 km/h. Upstream the stream works against the boat: 10 − 2 = 8 km/h.',
            work: [
              [R`\text{Upstream} = b - s`, 'The stream pushes against the boat.'],
              [R`= 10 - 2 = 8 \text{ km/h}`, ''],
              [R`\text{Time} = \dfrac{24}{8} = \boxed{3 \text{ h}}`, 'Time = distance ÷ speed.'],
            ] },
          { kind: 'explore', h: 'Upstream: b − s.', say: 'Tap "Downstream", then "Upstream". Upstream, the stream pushes against the boat. Read the last line: the boat speed is half the sum of the two speeds. The stream is half the difference.',
            w: { type: 'sdTrack', mode: 'boat', bv: 12, sv: 3, t: 60, start: 'up' } },
          { kind: 'check', h: 'A boat goes downstream at 18 km/h and upstream at 12 km/h. What is the speed of the stream?', opts: ['6 km/h', '3 km/h', '15 km/h', '1.5 km/h'], ans: 1, trap: 0,
            trapWhy: '6 is the gap between the two speeds. But that gap holds the stream twice: once added and once taken away. Halve it.',
            work: [
              [R`b + s = 18`, 'Downstream speed.'],
              [R`b - s = 12`, 'Upstream speed.'],
              [R`(b + s) - (b - s) = 2s`, 'Subtract the second line from the first. b cancels.'],
              [R`2s = 18 - 12 = 6`, ''],
              [R`s = \dfrac{6}{2} = \boxed{3 \text{ km/h}}`, ''],
              [R`b = 18 - 3 = 15 \text{ km/h}`, 'The boat in still water.'],
              [R`\text{Check: } 15 - 3 = 12 \;\checkmark`, 'This is the upstream speed.'],
            ], w: { type: 'sdTrack', mode: 'boat', bv: 15, sv: 3, t: 60, start: 'up' } },
          { kind: 'recap', h: 'In one line', lines: [
            R`Downstream $= b + s$. Upstream $= b - s$.`,
            R`Boat in still water: $b = \dfrac{\text{down} + \text{up}}{2}$. Stream: $s = \dfrac{\text{down} - \text{up}}{2}$.`,
            'A raft or a log has no engine. It moves at the speed of the stream.'] },
        ],
      },
    ],
    patterns: [
      {
        id: 'late-early', title: 'Late at one speed, early at another',
        q: 'Walking at 4 km/h, Kiran reaches school 10 minutes late. Walking at 5 km/h, she reaches 5 minutes early. How far is the school from her home?',
        opts: ['1⅔ km', '5 km', '4 km', '6 km'], ans: 1, trap: 0,
        trapWhy: '1⅔ km uses 10 − 5 = 5 minutes. But "late" and "early" lie on opposite sides of the right time. So the two walks differ by 10 + 5 = 15 minutes.',
        steps: [
          { h: 'Find the gap between the two walking times', work: [
            'The slow walk ends 10 min after the bell. The fast walk ends 5 min before the bell.',
            [R`\text{Gap} = 10 + 5 = 15 \text{ min}`, 'Late and early lie on opposite sides of the bell. So add.'],
            [R`15 \text{ min} = \dfrac{15}{60} \text{ h} = \dfrac{1}{4} \text{ h}`, 'The speeds are in km/h, so use hours. Divide the top and the bottom by 15.'],
          ] },
          { h: 'Write the gap with the distance d', work: [
            [R`\dfrac{d}{4} - \dfrac{d}{5} = \dfrac{1}{4}`, 'Time = distance ÷ speed. The slow time minus the fast time is the gap.'],
            [R`\dfrac{5d - 4d}{20} = \dfrac{1}{4}`, 'The common denominator of 4 and 5 is 20.'],
            [R`\dfrac{d}{20} = \dfrac{1}{4}`, '5d − 4d = d.'],
            [R`d = \dfrac{20}{4} = \boxed{5 \text{ km}}`, 'Multiply both sides by 20.'],
          ] },
          { h: 'Check', work: [
            [R`\dfrac{5}{4} \text{ h} = 75 \text{ min}`, 'The slow walk: 5 km at 4 km/h.'],
            [R`\dfrac{5}{5} \text{ h} = 60 \text{ min}`, 'The fast walk: 5 km at 5 km/h.'],
            [R`75 - 60 = 15 \text{ min} \;\checkmark`, 'The gap is 15 minutes, as needed.'],
          ], w: { type: 'sdTrack', mode: 'one', a: { n: 'Kiran', v: 4 }, T: 2, vs: [4, 5, 1], t: 75, step: 15 } },
        ],
        idea: 'The two trip times differ by the late time plus the early time.', shortcut: R`\dfrac{d}{v_1} - \dfrac{d}{v_2} = \text{late} + \text{early}`,
        trapNote: 'Late and early: add the minutes. Late both times: subtract them. Then change minutes to hours.',
      },
      {
        id: 'meet-late-start', title: 'Meeting when one starts later',
        q: 'Ravi and Sunil live 22 km apart. Ravi starts walking towards Sunil\'s house at 8 am at 4 km/h. Sunil starts walking towards Ravi at 9 am at 5 km/h. At what time do they meet?',
        opts: ['11 am', '10:27 am', '10:30 am', '12 noon'], ans: 0, trap: 1,
        trapWhy: '10:27 am divides all 22 km by 4 + 5 = 9 km/h from 8 am. But from 8 am to 9 am only Ravi walks.',
        steps: [
          { h: 'Use the head start', work: [
            [R`8 \text{ am to } 9 \text{ am} = 1 \text{ h}`, 'Ravi walks alone for this hour.'],
            [R`\text{Head start} = 4 \times 1 = 4 \text{ km}`, 'Distance = speed × time.'],
            [R`\text{Gap at 9 am} = 22 - 4 = 18 \text{ km}`, ''],
          ] },
          { h: 'Both walk towards each other', work: [
            [R`\text{Relative speed} = 4 + 5 = 9 \text{ km/h}`, 'They walk towards each other. So add.'],
            [R`\text{Time} = \dfrac{18}{9} = 2 \text{ h}`, 'Time = gap ÷ relative speed.'],
            [R`9 \text{ am} + 2 \text{ h} = \boxed{11 \text{ am}}`, 'Count from 9 am, when both are walking.'],
          ], w: { type: 'sdTrack', mode: 'meet', L: 18, a: { n: 'Ravi', v: 4 }, b: { n: 'Sunil', v: 5 }, t: 60 } },
          { h: 'Check', work: [
            [R`\text{Ravi: } 4 \times 3 = 12 \text{ km}`, 'Ravi walks from 8 am to 11 am: 3 hours.'],
            [R`\text{Sunil: } 5 \times 2 = 10 \text{ km}`, 'Sunil walks from 9 am to 11 am: 2 hours.'],
            [R`12 + 10 = 22 \text{ km} \;\checkmark`, 'Together they cover the whole distance.'],
          ] },
        ],
        idea: 'Take away the head start first. Then both people close the gap together.', shortcut: R`t_{\text{from later start}} = \dfrac{\text{distance} - \text{head start}}{a + b}`,
        trapNote: 'Do not divide the full distance by $a + b$. One person walked alone for a while. And count t from the later start (9 am here), not from 8 am.',
      },
      {
        id: 'pole-platform', title: 'From a pole to a platform',
        q: 'A train 180 m long passes a pole in 9 seconds. How long will it take to cross a platform 220 m long?',
        opts: ['11 s', '29 s', '20 s', '18 s'], ans: 2, trap: 0,
        trapWhy: '11 s covers only the platform (220 ÷ 20). The train must also cover its own 180 m.',
        steps: [
          { h: 'Find the speed from the pole', work: [
            [R`\text{Pole: distance} = 180 \text{ m}`, 'The train covers only its own length.'],
            [R`\text{Speed} = \dfrac{180}{9} = 20 \text{ m/s}`, 'Speed = distance ÷ time.'],
          ], w: { type: 'sdTrain', len: 180, kmh: 72, plat: 0 } },
          { h: 'Cross the platform', work: [
            [R`\text{Distance} = 180 + 220 = 400 \text{ m}`, 'Train length plus platform length.'],
            [R`\text{Time} = \dfrac{400}{20} = \boxed{20 \text{ s}}`, 'Time = distance ÷ speed.'],
            R`Quick way: the extra 220 m takes $220 \div 20 = 11$ s more. So $9 + 11 = 20$ s.`,
          ], w: { type: 'sdTrain', len: 180, kmh: 72, plat: 220 } },
        ],
        idea: 'The pole gives the speed. The platform adds its own length to the distance.', shortcut: R`t = \dfrac{L_{\text{train}} + L_{\text{platform}}}{v}`,
        trapNote: 'Never leave out the train\'s own length.',
      },
      {
        id: 'two-trains', title: 'Two trains pass each other',
        q: 'Two trains, 140 m and 160 m long, run on parallel tracks in opposite directions at 50 km/h and 58 km/h. How long do they take to pass each other completely?',
        opts: ['135 s', '12 s', '5⅓ s', '10 s'], ans: 3, trap: 0,
        trapWhy: '135 s uses 58 − 50 = 8 km/h. That is for trains going the same way. In opposite directions, add the speeds.',
        steps: [
          { h: 'Find the relative speed', work: [
            [R`50 + 58 = 108 \text{ km/h}`, 'Opposite directions: add the speeds.'],
            [R`108 \times \dfrac{5}{18} = 6 \times 5 = 30 \text{ m/s}`, 'km/h to m/s. 108 ÷ 18 = 6.'],
          ] },
          { h: 'Find the distance to close', work: [
            'They start to pass when the fronts meet. They finish when the tails meet.',
            [R`\text{Distance} = 140 + 160 = 300 \text{ m}`, 'Both lengths.'],
            [R`\text{Time} = \dfrac{300}{30} = \boxed{10 \text{ s}}`, 'Time = distance ÷ relative speed.'],
            R`Same direction would be $58 - 50 = 8$ km/h $= \tfrac{20}{9}$ m/s. Then $300 \div \tfrac{20}{9} = 135$ s.`,
          ], w: { type: 'sdTrain', len: 140, kmh: 50, other: { len: 160, kmh: 58, dir: 'opp' } } },
        ],
        idea: 'Two trains: cover both lengths at the relative speed.', shortcut: R`t = \dfrac{L_1 + L_2}{v_1 \pm v_2}`,
        trapNote: 'Opposite directions: add the speeds. Same direction: subtract. Always add both lengths.',
      },
      {
        id: 'work-rate', title: 'Work as a speed',
        q: 'Asha can paint a wall in 6 hours. Bina can paint the same wall in 12 hours. If they work together, how long will they take?',
        opts: ['4 h', '9 h', '3 h', '18 h'], ans: 0, trap: 1,
        trapWhy: '9 h is the average of 6 and 12. But two people together must finish faster than the faster one alone. So the answer is less than 6 h.',
        steps: [
          { h: 'Give the wall a size', work: [
            [R`\text{LCM of } 6 \text{ and } 12 = 12`, 'Take the wall as 12 units. Then both rates are whole numbers.'],
            [R`\text{Asha: } \dfrac{12}{6} = 2 \text{ units an hour}`, 'Rate = work ÷ time, like speed = distance ÷ time.'],
            [R`\text{Bina: } \dfrac{12}{12} = 1 \text{ unit an hour}`, ''],
          ] },
          { h: 'Add the rates, like speeds towards each other', work: [
            [R`\text{Together} = 2 + 1 = 3 \text{ units an hour}`, 'Both work on the same wall. So the rates add.'],
            [R`\text{Time} = \dfrac{12}{3} = \boxed{4 \text{ h}}`, 'Time = work ÷ rate.'],
            [R`\text{Check: } 2 \times 4 + 1 \times 4 = 12 \;\checkmark`, 'Asha paints 8 units and Bina paints 4 units.'],
            'Why the shortcut works: one person takes a hours, the other b hours.',
            [R`\text{Rates: } \dfrac{1}{a} + \dfrac{1}{b} = \dfrac{a + b}{ab}`, 'Each does 1/a and 1/b of the job an hour. The common denominator is ab.'],
            [R`\text{Time} = 1 \div \dfrac{a + b}{ab} = \dfrac{ab}{a + b}`, 'Time = whole job ÷ rate. Turn the fraction upside down.'],
            R`Shortcut for two people: $\dfrac{ab}{a + b} = \dfrac{6 \times 12}{18} = 4$ h.`,
          ], w: { type: 'sdTrack', mode: 'meet', L: 12, a: { n: 'Asha', v: 2 }, b: { n: 'Bina', v: 1 }, t: 120, du: 'units', su: 'units/h', verb: ['paints', 'painted'], gapWord: 'left', meetWord: 'The wall is done', meetMark: 'done' } },
        ],
        idea: 'Work is like distance. Rate is like speed. People who work together add their rates.', shortcut: R`T = \dfrac{ab}{a + b}`,
        trapNote: 'Never average the times. A leak or an emptying pipe has a minus rate.',
      },
    ],
    practice: [
      { q: 'A runner covers 300 m in 1 minute. What is her speed in km/h?', opts: ['5 km/h', '18 km/h', '30 km/h', '20 km/h'], ans: 1, trap: 0,
        trapWhy: '5 is the speed in m/s. The question asks for km/h.',
        work: [
          [R`1 \text{ min} = 60 \text{ s}`, 'Change the time to seconds.'],
          [R`\text{Speed} = \dfrac{300}{60} = 5 \text{ m/s}`, 'Speed = distance ÷ time.'],
          [R`5 \times \dfrac{18}{5} = \boxed{18 \text{ km/h}}`, 'm/s to km/h: multiply by 18/5.'],
          [R`\text{Check: } 18 \text{ km/h} = 18000 \text{ m in } 60 \text{ min}`, ''],
          [R`18000 \div 60 = 300 \text{ m a minute} \;\checkmark`, ''],
          'The trap: 5 is the speed in m/s, not in km/h.',
        ] },
      { q: 'A bus goes from Pune to Nashik at 40 km/h. It comes back by the same road at 60 km/h. What is its average speed for the round trip?', opts: ['50 km/h', '52 km/h', '45 km/h', '48 km/h'], ans: 3, trap: 0,
        trapWhy: '50 is the simple mean. The bus spends more time at 40 km/h.',
        work: [
          [R`\text{Take the distance} = 120 \text{ km}`, 'No distance is given. 120 is the LCM of 40 and 60, so the times are whole numbers.'],
          [R`\text{Time there} = \dfrac{120}{40} = 3 \text{ h}`, 'Time = distance ÷ speed.'],
          [R`\text{Time back} = \dfrac{120}{60} = 2 \text{ h}`, ''],
          [R`\text{Average} = \dfrac{120 + 120}{3 + 2} = \dfrac{240}{5}`, 'Total distance ÷ total time.'],
          [R`= \boxed{48 \text{ km/h}}`, ''],
          R`Shortcut: $\dfrac{2 \times 40 \times 60}{40 + 60} = \dfrac{4800}{100} = 48$.`,
          'The trap: 50 is the simple mean. It forgets that the slow leg takes longer.',
        ], w: { type: 'sdTrip', x: 40, y: 60, d: 120 } },
      { q: 'A goods train leaves a station at 6 am at 36 km/h. An express train leaves the same station at 8 am at 54 km/h on a parallel track, in the same direction. When does the express catch up with the goods train?', opts: ['12 noon', '8:48 am', '10 am', '11 am'], ans: 0, trap: 1,
        trapWhy: '8:48 am adds the speeds. The trains go the same way, so subtract.',
        work: [
          [R`\text{Head start} = 36 \times 2 = 72 \text{ km}`, 'From 6 am to 8 am, the goods train runs alone for 2 hours.'],
          [R`\text{Relative speed} = 54 - 36 = 18 \text{ km/h}`, 'Same direction: subtract.'],
          [R`\text{Time} = \dfrac{72}{18} = 4 \text{ h}`, 'Time = gap ÷ relative speed.'],
          [R`8 \text{ am} + 4 \text{ h} = \boxed{12 \text{ noon}}`, 'Count from 8 am, when the chase starts.'],
          [R`\text{Check: } 36 \times 6 = 216,\; 54 \times 4 = 216 \;\checkmark`, 'At noon, both trains are 216 km from the station.'],
          'The trap: 8:48 am adds the speeds (72 ÷ 90 = 0.8 h). The trains go the same way, so subtract.',
        ], w: { type: 'sdTrack', mode: 'chase', L: 72, a: { n: 'Express', v: 54 }, b: { n: 'Goods', v: 36 }, t: 240 } },
      { q: 'A train 240 m long runs at 72 km/h. How long does it take to pass a signal post?', opts: ['3⅓ s', '12 s', '20 s', '24 s'], ans: 1, trap: 0,
        trapWhy: '3⅓ comes from 240 ÷ 72. That mixes metres with km/h.',
        work: [
          [R`72 \times \dfrac{5}{18} = 4 \times 5 = 20 \text{ m/s}`, 'km/h to m/s. 72 ÷ 18 = 4.'],
          [R`\text{Distance} = 240 \text{ m}`, 'A post has almost no width. The train covers its own length.'],
          [R`\text{Time} = \dfrac{240}{20} = \boxed{12 \text{ s}}`, 'Time = distance ÷ speed.'],
          'The trap: 240 ÷ 72 mixes metres with km/h. Change the units first.',
        ], w: { type: 'sdTrain', len: 240, kmh: 72, plat: 0, post: 'post', at: 1 } },
      { q: 'A train 110 m long passes a man in 6 seconds. The man walks at 6 km/h towards the train. What is the speed of the train?', opts: ['66 km/h', '72 km/h', '60 km/h', '55 km/h'], ans: 2, trap: 0,
        trapWhy: '66 km/h is the relative speed of the train and the man. Take away the man\'s 6 km/h.',
        work: [
          [R`\text{Distance} = 110 \text{ m}`, 'A man has almost no width. The train covers its own length.'],
          [R`\text{Relative speed} = \dfrac{110}{6} \text{ m/s}`, 'Speed = distance ÷ time.'],
          [R`\dfrac{110}{6} \times \dfrac{18}{5} = 22 \times 3`, 'm/s to km/h. 110 ÷ 5 = 22 and 18 ÷ 6 = 3.'],
          [R`= 66 \text{ km/h}`, ''],
          [R`\text{Train} + 6 = 66`, 'They move towards each other, so the speeds add.'],
          [R`\text{Train} = 66 - 6 = \boxed{60 \text{ km/h}}`, ''],
          'The trap: 66 km/h is the relative speed. Take away the man\'s 6 km/h.',
        ] },
      { q: 'A train 250 m long at 75 km/h overtakes a train 150 m long at 57 km/h on a parallel track. How long does it take to pass the slower train completely?', opts: ['80 s', '50 s', '10.9 s', '30 s'], ans: 0, trap: 1,
        trapWhy: '50 s covers only the faster train\'s own 250 m. It must also pass the whole slower train.',
        work: [
          [R`75 - 57 = 18 \text{ km/h}`, 'Same direction: subtract the speeds.'],
          [R`18 \times \dfrac{5}{18} = 5 \text{ m/s}`, 'km/h to m/s.'],
          [R`\text{Distance} = 250 + 150 = 400 \text{ m}`, 'Both lengths.'],
          [R`\text{Time} = \dfrac{400}{5} = \boxed{80 \text{ s}}`, 'Time = distance ÷ relative speed.'],
          'The trap: 50 s covers only the faster train\'s own length. It must pass the whole slower train too.',
        ], w: { type: 'sdTrain', len: 250, kmh: 75, other: { len: 150, kmh: 57, dir: 'same' } } },
      { q: 'A boat covers 36 km downstream in 3 hours. It covers the same 36 km upstream in 4 hours. What is the speed of the boat in still water?', opts: ['21 km/h', '10.5 km/h', '1.5 km/h', '12 km/h'], ans: 1, trap: 0,
        trapWhy: '21 is the sum of the two speeds. The sum holds the boat speed twice. Halve it.',
        work: [
          [R`\text{Down} = \dfrac{36}{3} = 12 \text{ km/h}`, 'Speed = distance ÷ time.'],
          [R`\text{Up} = \dfrac{36}{4} = 9 \text{ km/h}`, ''],
          [R`b = \dfrac{\text{down} + \text{up}}{2} = \dfrac{12 + 9}{2}`, '(b + s) + (b − s) = 2b. So halve the sum.'],
          [R`= \dfrac{21}{2} = \boxed{10.5 \text{ km/h}}`, ''],
          [R`s = 12 - 10.5 = 1.5 \text{ km/h}`, 'The stream.'],
          [R`\text{Check: } 10.5 - 1.5 = 9 \;\checkmark`, 'This is the upstream speed.'],
          'The trap: 21 is the sum. Halve it. And 1.5 is the stream, not the boat.',
        ] },
      { q: 'A boat moves at 15 km/h in still water. The stream flows at 3 km/h. The boat goes 36 km downstream and comes back. How long does the round trip take?', opts: ['4.8 h', '4 h', '6 h', '5 h'], ans: 3, trap: 0,
        trapWhy: '4.8 h is 72 ÷ 15. It ignores the stream. The stream saves less time going down than it costs coming up.',
        work: [
          [R`\text{Down} = 15 + 3 = 18 \text{ km/h}`, 'The stream helps.'],
          [R`\text{Up} = 15 - 3 = 12 \text{ km/h}`, 'The stream holds the boat back.'],
          [R`\text{Time down} = \dfrac{36}{18} = 2 \text{ h}`, ''],
          [R`\text{Time up} = \dfrac{36}{12} = 3 \text{ h}`, ''],
          [R`\text{Total} = 2 + 3 = \boxed{5 \text{ h}}`, ''],
          'The trap: 72 ÷ 15 = 4.8 h ignores the stream. A stream always makes a round trip slower.',
        ], w: { type: 'sdTrack', mode: 'boat', bv: 15, sv: 3, t: 60, start: 'up' } },
      { q: 'At 30 km/h a bus reaches the city 10 minutes late. At 40 km/h it reaches 5 minutes late. How far is the city?', opts: ['30 km', '15 km', '20 km', '10 km'], ans: 3, trap: 0,
        trapWhy: '30 km adds 10 + 5 = 15 min. But both trips are late. The gap between them is 10 − 5 = 5 min.',
        work: [
          [R`\text{Gap} = 10 - 5 = 5 \text{ min}`, 'Both trips are late. The fast trip is 5 minutes less late. So subtract.'],
          [R`5 \text{ min} = \dfrac{5}{60} \text{ h} = \dfrac{1}{12} \text{ h}`, 'Divide the top and the bottom by 5.'],
          [R`\dfrac{d}{30} - \dfrac{d}{40} = \dfrac{1}{12}`, 'Slow time minus fast time.'],
          [R`\dfrac{4d - 3d}{120} = \dfrac{1}{12}`, 'The common denominator of 30 and 40 is 120.'],
          [R`\dfrac{d}{120} = \dfrac{1}{12}`, '4d − 3d = d.'],
          [R`d = \dfrac{120}{12} = \boxed{10 \text{ km}}`, 'Multiply both sides by 120.'],
          [R`\text{Check: } 20 - 15 = 5 \text{ min} \;\checkmark`, '10 km takes 20 min at 30 km/h and 15 min at 40 km/h.'],
          'The trap: add the minutes only when one trip is late and the other is early.',
        ] },
      { q: 'Walking at 5/6 of his usual speed, Mohit reaches his office 10 minutes late. What is his usual time for the walk?', opts: ['50 min', '60 min', '40 min', '55 min'], ans: 0, trap: 1,
        trapWhy: '60 min is the time at the slower speed. The question asks for the usual time.',
        work: [
          [R`\text{Speed} \times \dfrac{5}{6} \;\Rightarrow\; \text{time} \times \dfrac{6}{5}`, 'Same distance: time = distance ÷ speed. So 5/6 of the speed takes 6/5 of the time.'],
          [R`\text{New time} = \dfrac{6}{5}T`, 'T is the usual time.'],
          [R`\dfrac{6}{5}T - T = \dfrac{1}{5}T`, 'The extra time.'],
          [R`\dfrac{1}{5}T = 10`, 'He is 10 minutes late.'],
          [R`T = 10 \times 5 = \boxed{50 \text{ min}}`, 'Multiply both sides by 5.'],
          [R`\text{Check: } \dfrac{6}{5} \times 50 = 60 \text{ min}`, 'The slow walk.'],
          [R`60 - 50 = 10 \text{ min} \;\checkmark`, ''],
          'The trap: 60 min is the slow time, not the usual time.',
        ] },
      { q: 'A tap fills a tank in 4 hours. A leak can empty the full tank in 12 hours. With the tap and the leak both open, how long does the tank take to fill?', opts: ['3 h', '8 h', '6 h', '16 h'], ans: 2, trap: 0,
        trapWhy: '3 h adds the two rates. But the leak takes water out. Subtract its rate.',
        work: [
          [R`\text{Tank} = 12 \text{ units}`, 'The LCM of 4 and 12 is 12. Then both rates are whole numbers.'],
          [R`\text{Tap: } \dfrac{12}{4} = 3 \text{ units an hour}`, 'Rate = work ÷ time.'],
          [R`\text{Leak: } \dfrac{12}{12} = 1 \text{ unit an hour}`, 'The leak takes water out.'],
          [R`\text{Net} = 3 - 1 = 2 \text{ units an hour}`, 'The leak works against the tap, like a stream against a boat.'],
          [R`\text{Time} = \dfrac{12}{2} = \boxed{6 \text{ h}}`, ''],
          'The trap: 3 h adds the two rates. A leak takes water away, so subtract.',
        ] },
      { ref: 'p1-2012-06-I-q022', work: [
        [R`\text{Tank} = 60 \text{ units}`, 'The LCM of 15, 20, 30 and 60 is 60.'],
        [R`\text{Rates: } 4,\; 3,\; 2,\; 1 \text{ units an hour}`, '60 ÷ 15 = 4, 60 ÷ 20 = 3, 60 ÷ 30 = 2, 60 ÷ 60 = 1.'],
        [R`\text{Pipe 1, 6 to 9 am: } 4 \times 3 = 12`, 'Count the work done up to 9 am, when the last pipe opens.'],
        [R`\text{Pipe 2, 7 to 9 am: } 3 \times 2 = 6`, ''],
        [R`\text{Pipe 3, 8 to 9 am: } 2 \times 1 = 2`, ''],
        [R`\text{Filled by 9 am: } 12 + 6 + 2 = 20`, 'Units filled before the fourth pipe opens.'],
        [R`\text{Left} = 60 - 20 = 40 \text{ units}`, ''],
        [R`\text{All four: } 4 + 3 + 2 + 1 = 10`, 'From 9 am all four pipes run: 10 units an hour.'],
        [R`\text{Time} = \dfrac{40}{10} = 4 \text{ h}`, ''],
        [R`9 \text{ am} + 4 \text{ h} = \boxed{1 \text{ pm}}`, ''],
        [R`\text{Check: } 4{\times}7 + 3{\times}6 + 2{\times}5 + 1{\times}4`, 'Hours each pipe runs up to 1 pm: 7, 6, 5 and 4.'],
        [R`= 28 + 18 + 10 + 4 = 60 \;\checkmark`, 'The tank is full.'],
      ] },
    ],
    sheet: [
      ['Basic', R`$d = s \times t$, $s = \dfrac{d}{t}$, $t = \dfrac{d}{s}$. Minutes to hours: ÷ 60. km/h to m/s: $\times \dfrac{5}{18}$. m/s to km/h: $\times \dfrac{18}{5}$.`],
      ['Average', R`Total distance ÷ total time. Two equal distances: $\dfrac{2xy}{x + y}$. Two equal times: $\dfrac{x + y}{2}$.`],
      ['Relative', R`Towards each other: $a + b$. Same direction: $a - b$. Time to meet or catch up $= \dfrac{\text{gap}}{\text{relative speed}}$. Take away any head start first.`],
      ['Trains', R`Pole or man: the train's length. Platform or bridge: $L + P$. Another train: $L_1 + L_2$ at the relative speed.`],
      ['Boats', R`Down $= b + s$, up $= b - s$. $b = \dfrac{\text{down} + \text{up}}{2}$, $s = \dfrac{\text{down} - \text{up}}{2}$.`],
      ['Late, early', R`$\dfrac{d}{v_1} - \dfrac{d}{v_2} =$ time gap. Late and early: add the minutes. Late both times: subtract.`],
      ['Work', R`Rate $= \dfrac{1}{\text{time}}$. Take the work as the LCM of the times. Together: add rates. A leak: subtract. Two people: $\dfrac{ab}{a + b}$.`],
    ],
  });
})();
