/* 애엄마 타로 — 78장 카드 데이터
 * 그림은 표준 타로(라이더-웨이트 계열)의 카드별 상징을 담아 SVG로 직접 그린 것입니다.
 */
(function () {
  'use strict';

  /* ---------- 기본 도형 ---------- */
  const S = '#7a5560';
  const ST = `stroke="${S}" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"`;
  let UID = 0;
  const K = {
    skin: '#ffe3d3', pink: '#ffc8d6', rose: '#ff8fab', red: '#ff9b9b', redD: '#e8707c',
    orange: '#ffc59a', yellow: '#ffe58a', gold: '#f6c85f', green: '#c4ebb4', greenD: '#86c98a',
    mint: '#c8f0e0', blue: '#b5dcff', blueD: '#86b8ec', purple: '#dccdff', purpleD: '#ac8fe3',
    grey: '#e3dee8', greyD: '#b3abba', brown: '#d6b08a', brownD: '#a07a58', white: '#ffffff',
    black: '#6f6276', cream: '#fffaf3'
  };

  const R = (x, y, w, h, f, rx = 0, s = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${s ? ST : ''}/>`;
  const C = (x, y, r, f, s = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s ? ST : ''}/>`;
  const E = (x, y, rx, ry, f, s = 1, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${s ? ST : ''}${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}/>`;
  const P = (d, f = 'none', s = 1) => `<path d="${d}" fill="${f}" ${s ? ST : ''}/>`;
  const L = (x1, y1, x2, y2, w = 1.4, c = S) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const PL = (d, w, c) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const T = (x, y, t, sz = 8, f = S) => `<text x="${x}" y="${y}" font-size="${sz}" fill="${f}" text-anchor="middle" font-family="Jua, 'Gowun Dodum', sans-serif">${t}</text>`;
  const G = (tr, inner) => `<g transform="${tr}">${inner}</g>`;
  const at = (x, y, k, inner, flip) => G(`translate(${x} ${y}) scale(${flip ? -k : k} ${k})`, inner);

  function sky(c1, c2) {
    const id = 'tg' + (++UID);
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2 || c1}"/></linearGradient></defs><rect width="120" height="180" fill="url(#${id})"/>`;
  }
  const hill = (y, f = K.green) => P(`M-2 ${y} Q30 ${y - 8} 60 ${y} T122 ${y} V182 H-2Z`, f);
  const water = (y, f = K.blue) => {
    let s = R(-2, y, 124, 184 - y, f, 0);
    for (let yy = y + 7; yy < 160; yy += 9) for (let x = 6 + ((yy / 9) % 2) * 10; x < 116; x += 22) s += PL(`M${x} ${yy} q3 -2.5 6 0 t6 0`, 1, '#ffffff');
    return s;
  };
  const mount = (x, y, w, h, f = K.grey, snow = true) =>
    P(`M${x - w / 2} ${y} L${x} ${y - h} L${x + w / 2} ${y}Z`, f) +
    (snow ? P(`M${x - w * 0.14} ${y - h * 0.72} L${x} ${y - h} L${x + w * 0.14} ${y - h * 0.72} L${x + w * 0.05} ${y - h * 0.66} L${x - w * 0.04} ${y - h * 0.74}Z`, '#fff') : '');

  function face(x, y, k = 1, o = {}) {
    let s = '';
    if (o.closed) {
      s += PL(`M${x - 5 * k} ${y} Q${x - 3.5 * k} ${y - 1.6 * k} ${x - 2 * k} ${y}`, 1.1 * k, S);
      s += PL(`M${x + 2 * k} ${y} Q${x + 3.5 * k} ${y - 1.6 * k} ${x + 5 * k} ${y}`, 1.1 * k, S);
    } else {
      s += C(x - 3.5 * k, y, 1.15 * k, S, 0) + C(x + 3.5 * k, y, 1.15 * k, S, 0);
    }
    s += E(x - 6 * k, y + 3 * k, 1.8 * k, 1.1 * k, '#ffadc0', 0) + E(x + 6 * k, y + 3 * k, 1.8 * k, 1.1 * k, '#ffadc0', 0);
    s += PL(`M${x - 1.5 * k} ${y + 2.6 * k} Q${x} ${y + 3.9 * k} ${x + 1.5 * k} ${y + 2.6 * k}`, 1.1 * k, S);
    return s;
  }

  function star(x, y, r, f = K.yellow, n = 5, inner = 0.45, s = 1) {
    const p = [];
    for (let i = 0; i < n * 2; i++) {
      const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r * inner : r;
      p.push((x + Math.cos(a) * rr).toFixed(1) + ',' + (y + Math.sin(a) * rr).toFixed(1));
    }
    return `<polygon points="${p.join(' ')}" fill="${f}" ${s ? ST : ''}/>`;
  }
  function sun(x, y, r, withFace = true, rays = 12) {
    let s = '';
    for (let i = 0; i < rays; i++) {
      const a = i * 2 * Math.PI / rays;
      s += L(x + Math.cos(a) * (r + 2), y + Math.sin(a) * (r + 2), x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6), 1.6, '#f2a93b');
    }
    s += C(x, y, r, K.yellow);
    if (withFace) s += face(x, y, r / 10);
    return s;
  }
  const moon = (x, y, r, f = K.yellow) => P(`M${x} ${y - r} A${r} ${r} 0 1 0 ${x} ${y + r} A${r * 0.68} ${r} 0 1 1 ${x} ${y - r}Z`, f);
  const cloud = (x, y, k = 1, f = '#fff') => at(x, y, k, P('M-15 4 Q-18 -4 -9 -5 Q-7 -13 1 -11 Q8 -15 12 -6 Q19 -5 16 4Z', f));
  const heart = (x, y, k = 1, f = K.rose) => at(x, y, k, P('M0 4 C-8 -2 -6 -9 0 -5 C6 -9 8 -2 0 4Z', f));
  const rose = (x, y, r = 3, f = K.red) => C(x, y, r, f) + PL(`M${x - r * 0.45} ${y} Q${x} ${y - r * 0.6} ${x + r * 0.45} ${y}`, 0.9, S);
  const flower = (x, y, r = 2.5, f = '#fff', c = K.yellow) => {
    let s = '';
    for (let i = 0; i < 5; i++) { const a = i * 2 * Math.PI / 5 - Math.PI / 2; s += C(x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.75, f); }
    return s + C(x, y, r * 0.6, c);
  };
  const lily = (x, y, k = 1) => at(x, y, k, L(0, 0, 0, -12, 1.4, K.greenD) + E(-3, -14, 2, 4, '#fff', 1, -30) + E(3, -14, 2, 4, '#fff', 1, 30) + E(0, -15, 2, 4.5, '#fff'));
  const tree = (x, y, k = 1, f = K.greenD) => at(x, y, k, R(-2.5, -20, 5, 20, K.brownD, 1) + P('M-14 -20 Q-17 -36 0 -40 Q17 -36 14 -20 Q0 -14 -14 -20Z', f));
  const castle = (x, y, k = 1, f = '#f1e8f6') => at(x, y, k,
    R(-11, -15, 22, 15, f) + R(-16, -24, 8, 24, f) + R(8, -24, 8, 24, f) +
    P('M-16 -24 v-3 h2.6 v3 h2.8 v-3 h2.6 v3', 'none') + P('M8 -24 v-3 h2.6 v3 h2.8 v-3 h2.6 v3', 'none') +
    P('M-3 0 v-6 a3 3 0 0 1 6 0 v6', K.brownD) + P('M-14 -24 L-12 -32 L-10 -24', K.rose) + P('M10 -24 L12 -32 L14 -24', K.rose));
  const house = (x, y, k = 1) => at(x, y, k, R(-8, -10, 16, 10, '#fff') + P('M-10 -10 L0 -18 L10 -10Z', K.redD) + R(-2, -6, 4, 6, K.brownD));
  const ship = (x, y, k = 1) => at(x, y, k, P('M-9 0 H9 L6 4 H-6Z', K.brownD) + L(0, 0, 0, -14) + P('M0.8 -13 L8 -2 H0.8Z', '#fff') + P('M-0.8 -11 L-6 -2 H-0.8Z', '#fff'));
  const pyramid = (x, y, w, h) => P(`M${x - w / 2} ${y} L${x} ${y - h} L${x + w / 2} ${y}Z`, '#f3d29b');

  function cup(x, y, k = 1, f = K.gold) {
    return at(x, y, k, P('M-6 -16 H6 Q6 -8 0 -7 Q-6 -8 -6 -16Z', f) + R(-1, -7, 2, 5, f) + E(0, -1.6, 4.5, 1.6, f));
  }
  function pent(x, y, r = 6) {
    return C(x, y, r, K.gold) + star(x, y, r * 0.75, 'none', 5, 0.38);
  }
  function sword(x, y, len = 40, ang = 0, k = 1) {
    return G(`translate(${x} ${y}) rotate(${ang}) scale(${k})`,
      P(`M-1.9 -8.5 L-1.9 ${-len + 5} L0 ${-len} L1.9 ${-len + 5} L1.9 -8.5Z`, '#eef3fb') +
      R(-1.1, -7.5, 2.2, 6.5, K.brownD, 1) + R(-5.5, -9.5, 11, 2.2, K.gold, 1) + C(0, 0, 1.7, K.gold));
  }
  function wand(x1, y1, x2, y2) {
    let s = L(x1, y1, x2, y2, 4.4, S) + L(x1, y1, x2, y2, 2.5, K.brown);
    [0.1, 0.28, 0.5].forEach((t, i) => {
      const px = x2 + (x1 - x2) * t, py = y2 + (y1 - y2) * t, side = i % 2 ? 1 : -1;
      s += E(px + side * 3.2, py, 3, 1.5, K.greenD, 1, side * -30);
    });
    return s;
  }
  const handC = (x, y) => C(x, y, 3.6, K.skin);
  function cloudArm(x, y, left = true) {
    const cx = left ? 12 : 108;
    return L(cx, y + 2, x, y, 6.6, S) + L(cx, y + 2, x, y, 4.4, '#fff') + cloud(cx, y + 4, 1.25);
  }
  const yod = (x, y, f = K.yellow) => P(`M${x} ${y - 3} Q${x + 2.2} ${y} ${x} ${y + 1.6} Q${x - 2.2} ${y} ${x} ${y - 3}Z`, f);

  function bird(x, y, k = 1, f = '#fff', flip = false) {
    return at(x, y, k, E(0, 0, 6, 4, f) + P('M-3 -1 Q1 -8 4 -1Z', f) + C(5, -3, 3, f) + P('M7.6 -3.6 L11 -2.6 L7.6 -1.6Z', K.orange) + C(5.6, -3.6, 0.6, S, 0), flip);
  }
  function dog(x, y, k = 1, f = '#fff', flip = false, howl = false) {
    const head = howl
      ? C(9, -18, 5, f) + E(12, -23, 2.4, 3.2, f, 1, 30) + E(6.5, -21, 1.8, 3.4, f, 1, -20) + C(9.5, -19, 0.7, S, 0)
      : C(9, -16, 5, f) + E(13, -15, 2.6, 2, f) + E(6.5, -19, 2, 3.5, f) + C(10, -17, 0.7, S, 0) + C(15, -15.5, 0.8, S, 0);
    return at(x, y, k, PL('M-9 -10 Q-14 -16 -12 -20', 1.8, S) + R(-7, -8, 3, 8, f, 1) + R(4, -8, 3, 8, f, 1) + E(0, -10, 9.5, 5, f) + head, flip);
  }
  function cat(x, y, k = 1, f = K.black) {
    return at(x, y, k, PL('M6 -4 Q12 -8 10 -14', 2, f) + E(0, -6, 7, 6, f) + C(0, -15, 5, f) + P('M-4.5 -17 L-4 -22 L-1 -19Z', f) + P('M4.5 -17 L4 -22 L1 -19Z', f) + C(-2, -15, 0.8, '#fff', 0) + C(2, -15, 0.8, '#fff', 0));
  }
  function rabbit(x, y, k = 1) {
    return at(x, y, k, E(0, -5, 6, 5, '#fff') + C(4, -11, 4, '#fff') + E(2.5, -18, 1.5, 4, '#fff', 1, -10) + E(5.5, -18, 1.5, 4, '#fff', 1, 10) + C(5, -11.5, 0.6, S, 0) + C(-6, -5, 1.6, '#fff'));
  }
  function lion(x, y, k = 1, flip = false) {
    let mane = '';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; mane += C(10 + Math.cos(a) * 8, -22 + Math.sin(a) * 8, 3.6, K.orange, 0); }
    return at(x, y, k,
      PL('M-17 -12 Q-24 -16 -22 -24', 1.8, S) + C(-22, -25, 2, K.orange) +
      R(-14, -9, 4, 9, K.yellow, 1.5) + R(4, -9, 4, 9, K.yellow, 1.5) + E(-4, -11, 14, 7.5, K.yellow) +
      mane + C(10, -22, 10, 'none') + C(10, -22, 6.5, K.yellow) + face(10, -22, 0.6) + C(10, -19.6, 0.9, S, 0), flip);
  }
  function horse(x, y, k = 1, f = '#fff', o = {}) {
    const mane = o.mane || (f === K.black ? '#a99cb3' : K.greyD);
    return at(x, y, k,
      PL('M-17 -24 Q-26 -20 -23 -6', 3, mane) +
      R(-14, -15, 3.6, 15, f, 1.6) + R(-7, -15, 3.6, 15, f, 1.6) + R(6, -15, 3.6, 15, f, 1.6) + R(12, -15, 3.6, 15, f, 1.6) +
      E(0, -22, 18, 10, f) + P('M9 -27 L16 -44 L25 -40 L17 -20Z', f) +
      P('M16 -44 Q22 -51 31 -41 Q32 -36 28 -35 L22 -38Z', f) + P('M18 -46 L19 -51 L21 -46Z', f) +
      C(22.5, -42, 0.9, S, 0) + PL('M16 -45 Q10 -36 9 -27', 3, mane) +
      (o.blanket ? R(-9, -32, 17, 11, o.blanket, 2) : ''), o.flip);
  }
  function throne(x, y, w, h, f = K.grey) {
    return R(x - w / 2, y - h, w, h, f, 4) + R(x - w / 2 - 3, y - h * 0.45, 7, h * 0.45, f, 2) + R(x + w / 2 - 4, y - h * 0.45, 7, h * 0.45, f, 2);
  }
  function pillar(x, y, h, f, lbl, lc) {
    return R(x - 5, y - h, 10, h, f) + R(x - 7, y - h - 3, 14, 3.5, f, 1) + R(x - 7, y - 2, 14, 3.5, f, 1) + (lbl ? T(x, y - h + 12, lbl, 7, lc || S) : '');
  }
  const infinity = (x, y, k = 1, c = S) => at(x, y, k, PL('M0 0 C-3 -4 -9 -4 -9 0 C-9 4 -3 4 0 0 C3 -4 9 -4 9 0 C9 4 3 4 0 0Z', 1.4, c));
  const wreath = (x, y, rx, ry) => {
    let s = E(x, y, rx, ry, 'none', 0) + `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${K.greenD}" stroke-width="6"/>`;
    for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; s += E(x + Math.cos(a) * rx, y + Math.sin(a) * ry, 2.6, 1.3, '#a6dc98', 0, a * 57 + 90); }
    return s;
  };
  function jug(x, y, k = 1, f = K.orange) {
    return at(x, y, k, P('M-4 -12 H4 L3 -9 Q7 -6 5 0 H-5 Q-7 -6 -3 -9Z', f));
  }

  /* ---------- 사람 ---------- */
  function person(x, y, o = {}) {
    const s = o.s || 1, robe = o.robe || K.pink, hair = o.hair || K.brownD;
    const lh = o.lh || [-12, -21], rh = o.rh || [12, -21];
    const skin = o.skull ? '#fff' : K.skin;
    let b = '';
    if (o.aura) b += C(0, -48, 15, o.aura, 0);
    if (o.wings) b += P('M-5 -34 Q-30 -56 -27 -16 Q-17 -24 -5 -24Z', o.wings) + P('M5 -34 Q30 -56 27 -16 Q17 -24 5 -24Z', o.wings);
    if (o.cape) b += P('M-8 -38 L-16 0 H16 L8 -38Z', o.cape);
    if (o.longHair && !o.hood) b += P('M-11 -50 Q-14 -32 -9 -30 H9 Q14 -32 11 -50Z', hair);
    b += P('M-8 -38 Q0 -41 8 -38 L13 0 H-13Z', robe);
    if (o.pattern) b += o.pattern;
    if (o.belt) b += L(-10.5, -19, 10.5, -19, 2.2, o.belt);
    if (o.chest) b += o.chest;
    const arm = (h, sx) => L(sx, -35, h[0], h[1], 4.6, S) + L(sx, -35, h[0], h[1], 2.6, o.sleeve || robe) + C(h[0], h[1], 2.2, skin);
    if (!o.noArms) b += arm(lh, -6) + arm(rh, 6);
    if (o.hood) b += C(0, -48, 12.5, o.hood);
    b += C(0, -48, 10, skin);
    if (o.back) {
      b += C(0, -48, 10, o.hood || hair);
    } else {
      if (!o.bald && !o.skull) b += P('M-10.5 -47 Q-11 -59 0 -59 Q11 -59 10.5 -47 Q6 -53 0 -52.5 Q-6 -53 -10.5 -47Z', o.hood || hair);
      if (o.skull) b += C(-3.6, -48, 2.3, S, 0) + C(3.6, -48, 2.3, S, 0) + P('M0 -45 L-1 -43 H1Z', S, 0) + L(-3, -41, 3, -41, 1, S);
      else b += face(0, -46.5, 1, { closed: o.closed });
      if (o.blind) b += R(-10.6, -49.6, 21.2, 4.2, '#fff', 1.5);
      if (o.beard) b += P('M-8 -44 Q-7 -32 0 -30 Q7 -32 8 -44 Q4 -41 0 -41.5 Q-4 -41 -8 -44Z', '#fff');
    }
    if (o.crown) b += P('M-8 -55 L-8 -63 L-4 -59 L0 -65 L4 -59 L8 -63 L8 -55Z', o.crownColor || K.gold);
    if (o.halo) b += `<ellipse cx="0" cy="-63" rx="8" ry="2.2" fill="none" stroke="#f2b84b" stroke-width="1.8"/>`;
    if (o.head) b += o.head;
    const flip = o.flip ? -1 : 1;
    return G(`translate(${x} ${y}) scale(${s * flip} ${s})${o.rot ? ` rotate(${o.rot})` : ''}`, b);
  }
  // 사람의 손 위치(절대좌표)
  const hp = (x, y, o, side) => { const s = o.s || 1, h = side === 'l' ? (o.lh || [-12, -21]) : (o.rh || [12, -21]); return [x + h[0] * s, y + h[1] * s]; };

  // 머리 장식 (사람 좌표계 기준: 머리 중심 0,-48)
  const H = {
    hat: (f = K.redD) => P('M-12 -54 Q0 -66 12 -54 Q0 -57 -12 -54Z', f) + E(0, -55, 13, 2.5, f),
    tallHat: (f = K.red) => R(-7, -74, 14, 18, f, 2) + E(0, -56, 12, 2.5, f),
    beret: (f = K.blueD) => E(-2, -58, 12, 4.5, f) + C(-2, -63, 1.6, f),
    plume: (f = K.red) => P('M2 -58 Q10 -72 16 -66 Q10 -64 4 -57Z', f),
    helmet: (f = '#dfe5ee') => P('M-11 -48 Q-11 -62 0 -62 Q11 -62 11 -48 Z', f) + L(-11, -48, 11, -48, 1.4),
    wingHelm: () => P('M-11 -48 Q-11 -62 0 -62 Q11 -62 11 -48 Z', '#dfe5ee') + P('M-11 -56 Q-20 -64 -18 -52Z', '#fff') + P('M11 -56 Q20 -64 18 -52Z', '#fff'),
    bandage: () => R(-11, -55, 22, 4, '#fff', 1.5),
    wreath: () => `<ellipse cx="0" cy="-56" rx="10" ry="3" fill="none" stroke="${K.greenD}" stroke-width="2.4"/>`,
    flowers: () => flower(-7, -56, 1.6, '#fff', K.rose) + flower(0, -59, 1.6, K.pink, K.yellow) + flower(7, -56, 1.6, '#fff', K.rose),
    starCrown: () => star(0, -62, 4.5, K.yellow),
    horns: (f = '#f3e6d3') => P('M-6 -56 Q-14 -66 -10 -72 Q-9 -64 -3 -58Z', f) + P('M6 -56 Q14 -66 10 -72 Q9 -64 3 -58Z', f),
    tripleCrown: () => R(-7, -60, 14, 4, K.gold, 1) + R(-6, -64.5, 12, 4.5, K.gold, 1) + R(-5, -69, 10, 4.5, K.gold, 1) + C(0, -71, 1.6, K.gold),
    moonCrown: () => C(0, -64, 3.2, '#fff') + P('M-8 -60 Q-9 -67 -4 -69 Q-6 -64 -4 -60Z', '#fff') + P('M8 -60 Q9 -67 4 -69 Q6 -64 4 -60Z', '#fff'),
    stars12: () => { let s = ''; for (let i = 0; i < 12; i++) { const a = Math.PI * (1.05 + i * 0.9 / 11); s += star(Math.cos(a) * 12, -50 + Math.sin(a) * 12, 1.8, K.yellow, 5, 0.45, 0); } return s; },
    butterfly: () => P('M0 -60 Q-6 -68 -8 -60 Q-6 -56 0 -60Z', K.purple) + P('M0 -60 Q6 -68 8 -60 Q6 -56 0 -60Z', K.purple),
    sunDisc: () => C(0, -56, 2, K.yellow)
  };

  // 네 생명체(천사·독수리·황소·사자) — 운명의 수레바퀴, 세계
  function creatures(top = 22, bot = 138) {
    const angel = (x, y) => E(x - 6, y + 1, 4, 2.4, '#fff', 1, -20) + E(x + 6, y + 1, 4, 2.4, '#fff', 1, 20) + C(x, y, 5, K.skin) + P(`M${x - 5} ${y - 0.5} Q${x} ${y - 8} ${x + 5} ${y - 0.5}Z`, K.gold) + face(x, y + 0.5, 0.42);
    const eagle = (x, y) => C(x, y, 5, '#e3c9a3') + P(`M${x + 3.5} ${y - 1} L${x + 8} ${y + 1} L${x + 3.5} ${y + 2}Z`, K.orange) + C(x + 1.5, y - 1.5, 0.7, S, 0) + P(`M${x - 4} ${y - 3} L${x - 9} ${y - 7} L${x - 6} ${y}Z`, '#e3c9a3');
    const bull = (x, y) => P(`M${x - 4} ${y - 3} Q${x - 9} ${y - 5} ${x - 8} ${y - 9}`, 'none') + P(`M${x + 4} ${y - 3} Q${x + 9} ${y - 5} ${x + 8} ${y - 9}`, 'none') + C(x, y, 5, '#d8b28c') + E(x, y + 2.6, 3, 1.8, K.pink) + C(x - 2, y - 1, 0.7, S, 0) + C(x + 2, y - 1, 0.7, S, 0);
    const lionH = (x, y) => C(x, y, 7, K.orange) + C(x, y, 4.8, K.yellow) + face(x, y, 0.42);
    return cloud(16, top + 7, 1.1) + angel(16, top) + cloud(104, top + 7, 1.1) + eagle(104, top) +
      cloud(16, bot + 7, 1.1) + bull(16, bot) + cloud(104, bot + 7, 1.1) + lionH(104, bot);
  }

  /* ---------- 카드 틀 ---------- */
  function frame(name, num) {
    return `<rect x="2" y="2" width="116" height="176" rx="9" fill="none" stroke="#fff" stroke-width="4"/>` +
      `<rect x="4.5" y="4.5" width="111" height="171" rx="7" fill="none" stroke="${S}" stroke-width="1.1"/>` +
      R(13, 156.5, 94, 16, K.cream, 8, 1) + T(60, 168, name, 8.5) +
      (num !== undefined ? C(60, 13.5, 8, K.cream) + T(60, 16.6, num, 7) : '');
  }
  const wrap = (inner, name, num) => `<svg viewBox="0 0 120 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${name}">${inner}${frame(name, num)}</svg>`;

  /* ================= 메이저 아르카나 ================= */
  const MAJOR = [
    ['바보', '0', () => {
      const o = { robe: '#fff3b0', cape: K.redD, hair: K.gold, lh: [-13, -38], rh: [13, -30], head: P('M3 -58 Q10 -68 15 -61 Q9 -61 5 -57Z', K.red) };
      return sky('#fff3c4', '#fffdf3') + sun(98, 26, 9) + mount(26, 124, 46, 40) + mount(64, 124, 56, 52) +
        P('M-2 124 L84 124 Q88 150 92 182 H-2Z', K.green) +
        L(69, 94, 82, 70, 4.4, S) + L(69, 94, 82, 70, 2.5, K.brown) + C(84, 69, 5.5, K.redD) +
        person(56, 124, o) + rose(43, 84, 3.4, '#fff') + dog(28, 120, 0.85, '#fff');
    }],
    ['마법사', 'I', () => {
      let roses = ''; for (let i = 0; i < 5; i++) roses += rose(12 + i * 24, 22, 4.5, K.red);
      const o = { robe: K.red, hair: K.brownD, lh: [-11, -10], rh: [11, -58], chest: P('M-4 -38 L-6 0 H6 L4 -38Z', '#fff', 0), belt: K.purpleD };
      return sky('#fff1c4', '#fffaf0') + roses + infinity(60, 54, 1, S) +
        L(71, 66, 73, 46, 4, S) + L(71, 66, 73, 46, 2.4, '#fff') +
        person(60, 118, o) +
        R(18, 112, 84, 7, K.brownD, 2) + R(24, 119, 72, 30, K.brown, 2) +
        cup(32, 112, 0.8) + pent(48, 106, 5.5) + sword(80, 109, 22, -90, 0.8) + L(88, 110, 104, 103, 3, K.brownD) +
        lily(14, 154) + lily(106, 154);
    }],
    ['여사제', 'II', () => {
      let pom = ''; [[34, 44], [52, 36], [70, 46], [86, 38], [40, 70], [80, 68], [30, 96], [90, 96]].forEach(([x, y]) => { pom += C(x, y, 3.4, K.redD) + L(x - 1, y - 3.4, x + 1, y - 4.6, 1); });
      const o = { robe: K.blue, hair: K.black, longHair: true, cape: '#e9f4ff', lh: [-7, -26], rh: [7, -26], head: H.moonCrown(), chest: L(0, -36, 0, -28, 1.4, S) + L(-3, -33, 3, -33, 1.4, S) };
      return sky('#dccdff', '#f1ebff') + R(22, 28, 76, 120, '#eaf8ef', 0) + pom +
        pillar(15, 152, 118, K.black, 'B', '#fff') + pillar(105, 152, 118, '#fff', 'J') +
        R(40, 118, 40, 32, K.grey, 3) + person(60, 144, o) +
        R(51, 113, 18, 9, '#fff', 2) + T(60, 120, 'TORA', 4.8) + moon(52, 148, 6, K.yellow);
    }],
    ['여황제', 'III', () => {
      let wheat = ''; for (let x = 6; x < 120; x += 9) wheat += L(x, 156, x + 1, 138, 1.2, K.brownD) + E(x + 1, 136, 2, 4, K.gold);
      const o = { robe: '#fff', hair: K.gold, longHair: true, lh: [-14, -24], rh: [13, -40], head: H.stars12(), pattern: C(-4, -28, 1.6, K.redD, 0) + C(4, -20, 1.6, K.redD, 0) + C(-6, -12, 1.6, K.redD, 0) + C(5, -8, 1.6, K.redD, 0) };
      return sky('#fff0d4', '#fffdf6') + tree(14, 124, 1.1) + tree(30, 120, 0.85) + tree(106, 120, 1.0) +
        R(86, 66, 7, 56, K.blue, 2, 0) + R(36, 100, 48, 44, K.pink, 8) +
        person(60, 140, o) + L(73, 100, 76, 80, 2.6, K.gold) + C(76, 78, 2.8, K.gold) +
        heart(32, 136, 1.5, K.pink) + T(32, 138.5, '♀', 7) + wheat;
    }],
    ['황제', 'IV', () => {
      const ram = (x, y) => C(x, y, 5, '#fff') + PL(`M${x - 3} ${y - 1} q-4 -1 -3 3 q1 3 4 1`, 1.2, S) + PL(`M${x + 3} ${y - 1} q4 -1 3 3 q-1 3 -4 1`, 1.2, S);
      const o = { robe: K.red, hair: '#fff', beard: true, crown: true, lh: [-14, -26], rh: [14, -36], sleeve: '#e3e9f2', chest: R(-6, -36, 12, 10, '#e3e9f2', 2, 0) };
      return sky('#ffd9b8', '#fff3e6') + mount(16, 124, 46, 64, '#f6b48c', false) + mount(104, 124, 46, 58, '#f6b48c', false) +
        R(26, 66, 68, 86, K.greyD, 5) + ram(32, 72) + ram(88, 72) + ram(30, 118) + ram(90, 118) +
        person(60, 146, o) +
        `<ellipse cx="74" cy="101" rx="3" ry="4" fill="none" stroke="${K.gold}" stroke-width="2.2"/>` + L(74, 105, 74, 122, 2.4, K.gold) + L(70, 107, 78, 107, 2.4, K.gold) +
        C(46, 118, 4.5, K.gold) + L(46, 113.5, 46, 109, 1.4) + L(44, 111, 48, 111, 1.4);
    }],
    ['교황', 'V', () => {
      const key = (x, y, r) => G(`translate(${x} ${y}) rotate(${r})`, C(0, -12, 3, 'none') + `<circle cx="0" cy="-12" r="3" fill="none" stroke="${K.gold}" stroke-width="2"/>` + L(0, -9, 0, 6, 2, K.gold) + L(0, 3, 3, 3, 2, K.gold) + L(0, 6, 3, 6, 2, K.gold));
      const o = { robe: K.red, hair: '#fff', lh: [-14, -38], rh: [13, -46], head: H.tripleCrown(), chest: P('M-3 -38 L-4 0 H4 L3 -38Z', '#fff', 0) };
      return sky('#f6eee4', '#fffaf2') + pillar(15, 150, 116, K.greyD) + pillar(105, 150, 116, K.greyD) +
        R(38, 70, 44, 70, K.grey, 4) + person(60, 132, o) +
        L(46, 84, 46, 140, 2.4, K.gold) + L(42, 88, 50, 88, 2, K.gold) + L(41, 93, 51, 93, 2, K.gold) + L(40, 98, 52, 98, 2, K.gold) +
        key(56, 146, -35) + key(64, 146, 35) +
        person(34, 158, { s: 0.55, robe: K.red, back: true, pattern: rose(0, -20, 3, '#fff') }) +
        person(86, 158, { s: 0.55, robe: '#fff', back: true, hair: K.gold, pattern: lily(0, -12, 0.8) });
    }],
    ['연인', 'VI', () => {
      let flames = ''; [[18, 86], [26, 80], [34, 86], [22, 94], [32, 96]].forEach(([x, y]) => { flames += P(`M${x} ${y} q-3 -4 0 -8 q3 4 0 8Z`, K.orange); });
      return sky('#fff3c8', '#e9f6ff') + sun(60, 24, 13, false, 16) +
        cloud(60, 72, 1.8) + person(60, 66, { s: 0.6, robe: K.purple, wings: K.purpleD, hair: K.redD, lh: [-14, -34], rh: [14, -34] }) +
        mount(60, 150, 34, 50, K.grey) +
        R(24, 98, 4, 52, K.brownD, 1) + flames +
        tree(98, 150, 1.25, K.greenD) + C(92, 112, 2.4, K.redD) + C(104, 108, 2.4, K.redD) + C(98, 118, 2.4, K.redD) +
        PL('M96 150 q-5 -8 2 -14 q6 -6 -1 -14', 2.4, '#9ad07f') +
        person(30, 152, { s: 0.85, robe: '#ffe1cf', hair: K.brownD }) +
        person(90, 152, { s: 0.85, robe: K.pink, longHair: true, hair: K.gold });
    }],
    ['전차', 'VII', () => {
      let cs = ''; for (let i = 0; i < 6; i++) cs += star(38 + i * 9, 55, 2, '#fff', 5, 0.45, 0);
      const sphinx = (x, f) => E(x, 148, 13, 6, f) + C(x, 134, 6, f) + P(`M${x - 7} ${136} L${x - 6} ${128} Q${x} ${124} ${x + 6} ${128} L${x + 7} ${136}Z`, f === '#fff' ? '#e9eef7' : '#8c7f96') + face(x, 135, 0.5);
      return sky('#ffe9a6', '#fff8dd') + castle(18, 104, 0.8) + castle(102, 104, 0.8) + hill(112, K.green) +
        L(36, 58, 36, 104, 2) + L(84, 58, 84, 104, 2) + R(30, 50, 60, 8, K.blueD, 2) + cs +
        person(60, 112, { s: 0.85, robe: K.grey, sleeve: '#dfe5ee', hair: K.gold, rh: [13, -40], head: H.starCrown() }) +
        L(71, 78, 74, 60, 2.6, K.gold) + C(74, 58, 2.6, K.gold) +
        R(28, 98, 64, 32, K.greyD, 4) + C(60, 112, 3.5, K.red) + P('M56 112 Q46 106 40 110 Q48 112 56 114Z', '#fff') + P('M64 112 Q74 106 80 110 Q72 112 64 114Z', '#fff') +
        sphinx(40, K.black) + sphinx(80, '#fff');
    }],
    ['힘', 'VIII', () => {
      let gar = ''; [[54, 124], [62, 128], [70, 126]].forEach(([x, y]) => { gar += rose(x, y, 2.4, K.red); });
      return sky('#fff1b0', '#fffbea') + mount(98, 124, 44, 38) + hill(132, K.green) +
        lion(80, 150, 1.25, true) +
        person(46, 146, { robe: '#fff', longHair: true, hair: K.gold, lh: [10, -20], rh: [17, -26], head: H.flowers() + infinity(0, -70, 0.9) }) +
        PL('M50 126 Q62 132 72 126', 1.6, K.greenD) + gar;
    }],
    ['은둔자', 'IX', () => {
      let st = ''; [[16, 20], [32, 40], [96, 18], [104, 46], [70, 26]].forEach(([x, y]) => { st += star(x, y, 1.8, '#fff', 4, 0.4, 0); });
      return sky('#c9cff5', '#eef0ff') + st + mount(60, 186, 150, 66, '#fff', false) +
        person(54, 150, { s: 1.2, robe: K.greyD, hood: '#9f97a8', beard: true, closed: true, lh: [-14, -30], rh: [14, -42] }) +
        L(37, 114, 33, 156, 3.4, K.brownD) +
        L(71, 100, 71, 106, 1.2) + R(65.5, 106, 11, 14, K.yellow, 2) + star(71, 113, 4.2, '#fff', 6, 0.5);
    }],
    ['운명의 수레바퀴', 'X', () => {
      let sp = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; sp += L(60 + Math.cos(a) * 8, 92 + Math.sin(a) * 8, 60 + Math.cos(a) * 22, 92 + Math.sin(a) * 22, 1.4); }
      return sky('#cfe7ff', '#eef7ff') + creatures(24, 136) +
        PL('M26 60 q8 10 0 20 q-8 10 0 20 q8 10 0 20', 3.4, '#f2d36b') + C(26, 58, 2.6, '#f2d36b') +
        C(60, 92, 30, K.orange) + C(60, 92, 22, K.yellow) + sp + C(60, 92, 8, K.orange) +
        T(60, 69, 'T', 6) + T(83.5, 94, 'A', 6) + T(60, 118, 'R', 6) + T(36.5, 94, 'O', 6) +
        P('M50 62 Q60 50 70 62Z', '#b8d4ff') + C(60, 52, 5, '#b8d4ff') + face(60, 52, 0.45) + sword(66, 58, 18, 15, 0.7) +
        E(94, 112, 6, 10, K.redD) + C(94, 98, 4.5, K.redD) + P('M91 95 L92 89 L94 94Z', K.redD) + P('M97 95 L96 89 L94.5 94Z', K.redD);
    }],
    ['정의', 'XI', () => {
      const o = { s: 1.1, robe: K.red, hair: K.brownD, crown: true, cape: '#bfe3c6', lh: [-16, -30], rh: [13, -50] };
      const [lx, ly] = hp(60, 150, o, 'l');
      return sky('#fff1d6', '#fffaf0') + R(20, 26, 80, 126, K.purple, 0) + pillar(14, 150, 118, K.greyD) + pillar(106, 150, 118, K.greyD) +
        throne(60, 150, 46, 80, K.grey) + person(60, 150, o) + sword(74.3, 95, 42, 0) +
        L(lx, ly, lx, ly - 8, 1.6) + L(lx - 11, ly - 8, lx + 11, ly - 8, 1.6) +
        L(lx - 11, ly - 8, lx - 14, ly + 2, 1) + L(lx - 11, ly - 8, lx - 8, ly + 2, 1) + P(`M${lx - 16} ${ly + 2} Q${lx - 11} ${ly + 8} ${lx - 6} ${ly + 2}Z`, K.gold) +
        L(lx + 11, ly - 8, lx + 8, ly + 2, 1) + L(lx + 11, ly - 8, lx + 14, ly + 2, 1) + P(`M${lx + 6} ${ly + 2} Q${lx + 11} ${ly + 8} ${lx + 16} ${ly + 2}Z`, K.gold);
    }],
    ['매달린 사람', 'XII', () => {
      let lv = ''; [[30, 28], [44, 26], [76, 26], [90, 28], [64, 60]].forEach(([x, y]) => { lv += E(x, y, 3, 1.6, K.greenD, 1, 20); });
      return sky('#e8f6ff', '#fafdff') + hill(152, K.green) +
        L(60, 30, 60, 156, 7, K.brownD) + L(22, 30, 98, 30, 7, K.brownD) + lv +
        L(60, 30, 60, 38, 1.4) +
        G('rotate(180 60 90)', person(60, 142, { robe: K.blue, hair: K.gold, aura: '#fff1a0', lh: [-7, -19], rh: [7, -19], closed: true })) +
        PL('M60 40 L68 48 L60 52', 3, K.redD);
    }],
    ['죽음', 'XIII', () => {
      return sky('#ebe3f3', '#fffaf6') + R(80, 108, 8, 26, K.greyD) + R(102, 108, 8, 26, K.greyD) +
        P('M88 134 a7 7 0 0 1 14 0Z', K.yellow) + L(95, 124, 95, 120, 1.4, '#f2a93b') + L(89, 127, 86, 124, 1.4, '#f2a93b') + L(101, 127, 104, 124, 1.4, '#f2a93b') +
        hill(138, K.green) + horse(46, 152, 1.1, '#fff', { blanket: K.redD }) +
        person(44, 126, { s: 0.8, robe: K.black, skull: true, rh: [14, -36] }) +
        L(55, 98, 58, 52, 2) + R(58, 52, 26, 18, K.black, 1) + flower(71, 61, 3, '#fff', K.yellow) +
        G('rotate(-90 100 150)', person(100, 150, { s: 0.45, robe: K.red, crown: true, closed: true }));
    }],
    ['절제', 'XIV', () => {
      return sky('#e6f5ff', '#fbfdff') + mount(98, 112, 32, 26) + sun(98, 80, 4.5, false, 8) +
        P('M-2 130 Q30 126 56 132 L56 182 H-2Z', K.blue) + P('M56 132 Q90 124 122 130 V182 H56Z', K.green) +
        lily(96, 148, 0.9) + lily(106, 152, 0.9) +
        person(60, 150, { s: 1.1, robe: '#fff', wings: K.red, hair: K.gold, lh: [-16, -32], rh: [15, -22], head: H.sunDisc(), chest: R(-4, -35, 8, 8, '#fff', 0) + P('M0 -34 L3.2 -28.5 H-3.2Z', K.orange) }) +
        cup(42.4, 116, 0.75) + cup(76.5, 127, 0.75) + PL('M44 105 Q60 108 75 116', 2, K.blueD) +
        E(54, 152, 4, 2, K.skin) + E(66, 152, 4, 2, K.skin);
    }],
    ['악마', 'XV', () => {
      return sky('#6c6080', '#9a8db0') +
        P('M44 76 Q16 56 14 92 Q26 84 44 92Z', '#8d7d9c') + P('M76 76 Q104 56 106 92 Q94 84 76 92Z', '#8d7d9c') +
        G('rotate(180 60 40)', star(60, 40, 6, 'none')) +
        person(60, 112, { s: 0.95, robe: '#c49276', hair: '#c49276', lh: [-16, -12], rh: [14, -46], head: H.horns() }) +
        R(42, 110, 36, 24, K.black, 2) + C(60, 122, 2.4, 'none') +
        L(44.8, 100.6, 38, 118, 2.6, K.brownD) + P('M38 118 q-4 4 0 9 q4 -5 0 -9Z', K.orange) +
        PL('M60 124 Q46 128 36 126', 1.4, '#c7c0cf') + PL('M60 124 Q74 128 84 126', 1.4, '#c7c0cf') +
        person(34, 158, { s: 0.62, robe: K.skin, head: H.horns('#ffe3d3') }) +
        person(86, 158, { s: 0.62, robe: K.pink, longHair: true, hair: K.gold, head: H.horns('#ffe3d3') });
    }],
    ['탑', 'XVI', () => {
      let y = ''; [[20, 40], [32, 70], [96, 88], [104, 60], [88, 120], [24, 110]].forEach(([a, b]) => { y += yod(a, b); });
      return sky('#5d5675', '#8d83a6') + cloud(26, 26, 1.4, '#cfcadb') + cloud(94, 20, 1.2, '#cfcadb') +
        P('M28 182 L44 140 L76 140 L92 182Z', K.greyD) + R(46, 62, 28, 80, K.grey) +
        R(56, 82, 8, 10, K.black, 3) + R(56, 108, 8, 10, K.black, 3) +
        P('M58 82 q-3 -6 2 -10 q1 5 4 4 q2 4 -2 6Z', K.orange) + P('M74 70 q6 -6 4 -12 q-3 4 -5 2Z', K.orange) +
        G('rotate(30 80 52)', P('M70 56 L70 46 L75 51 L80 44 L85 51 L90 46 L90 56Z', K.gold)) +
        P('M104 8 L84 38 L92 40 L74 66 L88 36 L80 34Z', K.yellow) + y +
        G('rotate(150 26 92)', person(26, 92, { s: 0.42, robe: K.blue })) + G('rotate(-150 94 112)', person(94, 112, { s: 0.42, robe: K.red, crown: true }));
    }],
    ['별', 'XVII', () => {
      let sm = ''; [[20, 18], [36, 40], [96, 16], [104, 42], [24, 62], [88, 60], [60, 62]].forEach(([x, y]) => { sm += star(x, y, 4.2, '#fff', 8, 0.42); });
      return sky('#7d8ad8', '#cfdaff') + star(60, 32, 15, K.yellow, 8, 0.42) + sm +
        water(134) + P('M62 182 L62 136 Q90 124 122 130 V182Z', K.green) +
        tree(104, 126, 0.75) + bird(104, 94, 0.7, '#ffd1dc') +
        person(58, 150, { s: 0.95, robe: '#ffe7ef', longHair: true, hair: K.gold, lh: [-17, -18], rh: [17, -18] }) +
        jug(40, 134, 0.9) + jug(74, 134, 0.9) + PL('M37 124 Q30 132 32 146', 2, '#fff') + PL('M77 124 Q86 130 88 138', 2, '#fff');
    }],
    ['달', 'XVIII', () => {
      let yd = ''; [[34, 62], [48, 70], [72, 70], [86, 62], [60, 74]].forEach(([x, y]) => { yd += yod(x, y); });
      let rays = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; rays += L(60 + Math.cos(a) * 18, 34 + Math.sin(a) * 18, 60 + Math.cos(a) * 23, 34 + Math.sin(a) * 23, 1.4, '#f2c94c'); }
      return sky('#c3cbf5', '#eef0ff') + rays + C(60, 34, 16, K.yellow) + P('M64 19 A16 16 0 0 1 64 49 A11 16 0 0 0 64 19Z', '#fff2b3', 0) + face(58, 35, 1.1, { closed: true }) + yd +
        hill(122, K.green) + R(8, 76, 14, 60, K.grey) + R(98, 76, 14, 60, K.grey) + R(12, 84, 6, 8, K.black, 2) + R(102, 84, 6, 8, K.black, 2) +
        P('M57 112 Q63 122 57 132 Q53 140 58 146 H64 Q59 140 62 132 Q68 122 61 112Z', '#f7e3c4') +
        E(60, 152, 40, 9, K.blue) + dog(28, 138, 0.95, '#ffe0a8', false, true) + dog(92, 138, 0.95, '#cfc9d6', true, true) +
        at(60, 152, 1, E(0, 0, 4, 5.5, K.orange) + P('M-4 -3 L-9 -7 L-6 -1Z', K.orange) + P('M4 -3 L9 -7 L6 -1Z', K.orange) + C(-1.4, -3, 0.6, S, 0) + C(1.4, -3, 0.6, S, 0));
    }],
    ['태양', 'XIX', () => {
      let sf = ''; [[14, 98], [34, 92], [86, 92], [106, 98]].forEach(([x, y]) => { sf += L(x, y, x, 114, 1.6, K.greenD); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; sf += E(x + Math.cos(a) * 4.6, y + Math.sin(a) * 4.6, 2.6, 1.4, K.yellow, 1, a * 57); } sf += C(x, y, 3, K.brownD); });
      let br = ''; for (let x = 0; x < 120; x += 12) br += L(x, 112, x, 130, 0.8, '#c9c1cf');
      return sky('#c5e8ff', '#fffdf2') + sun(60, 38, 20, true, 16) + R(-2, 112, 124, 18, K.grey, 0) + br + L(0, 121, 120, 121, 0.8, '#c9c1cf') + sf +
        hill(150, K.green) + horse(52, 158, 1.0, '#fff') +
        person(50, 134, { s: 0.65, robe: '#ffe8d6', hair: K.gold, lh: [-12, -42], head: H.flowers() + P('M4 -58 Q10 -68 14 -62Z', K.red) }) +
        L(42, 107, 40, 66, 1.6) + P('M40 66 Q52 62 62 68 Q54 76 64 84 Q52 80 41 84Z', K.redD);
    }],
    ['심판', 'XX', () => {
      return sky('#dde8ff', '#fffaf4') + mount(16, 140, 40, 52, '#fff') + mount(104, 140, 40, 52, '#fff') +
        cloud(60, 60, 2.2) + person(60, 54, { s: 0.6, robe: K.blue, wings: K.red, hair: K.gold, lh: [-14, -30], rh: [-10, -24] }) +
        P('M52 40 L30 66 L34 68 L54 42Z', K.gold) + P('M30 66 l-4 6 l10 0Z', K.gold) +
        R(32, 70, 12, 10, '#fff', 0) + L(38, 70, 38, 80, 1.6, K.redD) + L(32, 75, 44, 75, 1.6, K.redD) +
        water(138) + R(12, 140, 26, 9, K.greyD, 2) + R(48, 142, 26, 9, K.greyD, 2) + R(84, 140, 26, 9, K.greyD, 2) +
        person(25, 144, { s: 0.5, robe: K.grey, lh: [-12, -46], rh: [12, -46] }) +
        person(61, 146, { s: 0.42, robe: K.pink, hair: K.gold, lh: [-12, -46], rh: [12, -46] }) +
        person(97, 144, { s: 0.5, robe: K.grey, longHair: true, lh: [-12, -46], rh: [12, -46] });
    }],
    ['세계', 'XXI', () => {
      const ribbon = y => P(`M52 ${y} L68 ${y + 6} M52 ${y + 6} L68 ${y}`, 'none') + PL(`M52 ${y} L68 ${y + 6} M52 ${y + 6} L68 ${y}`, 2.4, K.redD);
      return sky('#e0d4ff', '#f8f4ff') + creatures(24, 136) + wreath(60, 92, 27, 44) + ribbon(45) + ribbon(133) +
        person(60, 124, { s: 0.85, robe: '#fff', cape: K.purpleD, longHair: true, hair: K.brownD, lh: [-13, -42], rh: [13, -16] }) +
        L(48, 92, 48, 80, 2.2, K.brownD) + L(71, 106, 71, 96, 2.2, K.brownD);
    }]
  ];

  /* ================= 마이너 아르카나 ================= */
  const SUIT = {
    wands: { ko: '완드', bg: ['#e4f6d6', '#fffbea'] },
    cups: { ko: '컵', bg: ['#d9eeff', '#f6fbff'] },
    swords: { ko: '소드', bg: ['#e9e1ff', '#faf7ff'] },
    pentacles: { ko: '펜타클', bg: ['#ffe3cc', '#fffaf2'] }
  };
  const RANK_KO = ['에이스', '2', '3', '4', '5', '6', '7', '8', '9', '10', '시종', '기사', '여왕', '왕'];
  const bgOf = s => sky(SUIT[s].bg[0], SUIT[s].bg[1]);

  const W = (x, top = 64, bot = 156) => wand(x, bot, x, top);
  const WANDS = [
    () => bgOf('wands') + hill(140) + castle(92, 132, 0.8) + PL('M10 160 Q40 146 70 160', 3, K.blueD) +
      cloudArm(56, 100, true) + wand(53, 142, 64, 36) + handC(57, 100) + E(72, 52, 3, 1.5, K.greenD, 1, 40) + E(48, 60, 3, 1.5, K.greenD, 1, -30),
    () => bgOf('wands') + water(104) + hill(118, K.green) + R(-2, 126, 124, 56, K.grey, 0) + P('M-2 126 v-6 h10 v6 h10 v-6 h10 v6 h10 v-6 h10 v6 h10 v-6 h10 v6 h10 v-6 h10 v6 h10 v-6 h10 v6 h10 v-6 h10 v6', K.grey) +
      W(18, 52, 150) + person(58, 128, { robe: K.redD, hair: K.brownD, lh: [-12, -32], rh: [14, -34], head: H.hat(K.red) }) +
      C(46, 92, 6, '#a8ddd0') + P('M42 90 q3 -3 5 0 q2 3 -1 4Z', K.greenD) + W(76, 52, 150),
    () => bgOf('wands') + water(110) + ship(30, 128, 0.9) + ship(80, 120, 0.7) + ship(56, 134, 0.6) +
      P('M-2 150 Q40 136 80 148 Q100 154 122 150 V182 H-2Z', K.brown) +
      W(18, 70, 158) + W(100, 66, 158) + person(56, 152, { back: true, robe: K.red, cape: K.green, hair: K.brownD, rh: [14, -30] }) + wand(70, 154, 72, 74),
    () => {
      let g = PL('M16 72 Q26 84 36 72 Q60 92 84 72 Q94 84 104 72', 3, K.greenD);
      [[26, 80], [48, 84], [60, 86], [72, 84], [94, 80]].forEach(([x, y]) => { g += rose(x, y, 2.4, K.red); });
      return bgOf('wands') + castle(60, 116, 1.1) + hill(124) + W(16, 66) + W(36, 68) + W(84, 68) + W(104, 66) + g +
        person(48, 146, { s: 0.6, robe: K.red, lh: [-10, -48] }) + flower(42, 117, 2, K.pink) +
        person(72, 146, { s: 0.6, robe: K.blue, longHair: true, rh: [10, -48] }) + flower(78, 117, 2, K.yellow);
    },
    () => {
      let s = bgOf('wands') + hill(136);
      const xs = [16, 38, 60, 82, 104], rob = [K.red, K.blue, K.yellow, K.green, K.purple];
      xs.forEach((x, i) => { s += person(x, 152, { s: 0.55, robe: rob[i], rh: [12, -40] }); });
      [[22, 140, 70, 60], [44, 140, 30, 64], [66, 140, 94, 62], [88, 140, 50, 66], [110, 140, 76, 58]].forEach(a => { s += wand(...a); });
      return s;
    },
    () => {
      let s = bgOf('wands') + hill(140);
      [14, 28, 92, 106, 78].forEach(x => { s += W(x, 72, 150); });
      s += person(20, 156, { s: 0.45, robe: K.blue }) + person(100, 156, { s: 0.45, robe: K.yellow });
      s += horse(54, 156, 1.0, '#fff', { blanket: K.greenD }) +
        person(52, 132, { s: 0.75, robe: K.red, rh: [14, -48], head: H.wreath() }) + wand(62.5, 112, 64, 54) +
        `<ellipse cx="64" cy="56" rx="6" ry="3.5" fill="none" stroke="${K.greenD}" stroke-width="2.4"/>`;
      return s;
    },
    () => bgOf('wands') + P('M-2 120 Q30 112 60 124 L60 182 H-2Z', K.greenD) + hill(158, K.green) +
      wand(64, 182, 76, 128) + wand(74, 182, 88, 126) + wand(84, 182, 98, 130) + wand(94, 182, 108, 128) + wand(104, 182, 116, 134) + wand(114, 182, 122, 138) +
      person(36, 122, { robe: K.green, rh: [16, -30], lh: [10, -24] }) + wand(30, 108, 70, 82),
    () => {
      let s = bgOf('wands') + hill(146) + PL('M60 182 Q70 160 90 150', 6, K.blue) + castle(98, 146, 0.6);
      for (let i = 0; i < 8; i++) s += wand(94 + (i % 2) * 6, 58 + i * 10, 22 + (i % 2) * 6, 22 + i * 10);
      return s;
    },
    () => {
      let s = bgOf('wands') + hill(146);
      for (let i = 0; i < 8; i++) s += W(10 + i * 14.3, 70, 152);
      return s + person(60, 154, { robe: K.green, hair: K.brownD, rh: [14, -36], head: H.bandage() }) + wand(74, 156, 74, 66);
    },
    () => {
      let s = bgOf('wands') + hill(146) + house(104, 138, 1.1);
      s += person(50, 152, { robe: K.orange, lh: [-4, -34], rh: [6, -36] });
      for (let i = 0; i < 10; i++) s += wand(42 + i * 2, 136, 30 + i * 5.5, 72);
      return s;
    },
    () => bgOf('wands') + hill(144, '#f6deb0') + pyramid(22, 140, 30, 22) + pyramid(100, 140, 26, 18) +
      person(56, 152, { robe: '#ffd27d', hair: K.brownD, lh: [10, -46], rh: [16, -40], head: H.hat(K.redD) + H.plume() }) + wand(72, 156, 72, 64),
    () => bgOf('wands') + hill(144, '#f6deb0') + pyramid(100, 140, 28, 22) +
      G('rotate(-12 52 154)', horse(52, 154, 1.05, '#ffc78a') + person(50, 130, { s: 0.75, robe: '#ffd27d', sleeve: '#dfe5ee', rh: [14, -46], head: H.helmet() + H.plume() }) + wand(61, 112, 64, 62)),
    () => {
      const lh = x => C(x, 80, 5, K.yellow) + face(x, 80, 0.4);
      return bgOf('wands') + throne(60, 152, 52, 76, '#ffe08a') + lh(38) + lh(82) +
        person(60, 150, { robe: K.yellow, hair: K.gold, longHair: true, crown: true, lh: [-14, -26], rh: [14, -40] }) +
        wand(74, 150, 74, 66) + L(46, 124, 44, 104, 1.4, K.greenD) + flower(44, 100, 3.4, K.yellow, K.brownD) + cat(38, 158, 0.9);
    },
    () => bgOf('wands') + throne(60, 152, 52, 78, '#ffd7a8') + PL('M40 88 q4 -4 8 0 q4 4 8 0', 2, K.greenD) + PL('M66 88 q4 -4 8 0 q4 4 8 0', 2, K.greenD) +
      person(60, 150, { robe: K.orange, cape: K.greenD, hair: K.brownD, beard: true, crown: true, rh: [14, -40] }) +
      wand(74, 154, 74, 66) + PL('M30 156 q4 -4 8 0 q4 4 8 0 q3 -3 6 -6', 2.4, K.greenD) + lion(96, 158, 0.55, true)
  ];

  const CUPS = [
    () => {
      let s = bgOf('cups') + water(138) + lily(28, 150) + lily(92, 152);
      s += cloudArm(60, 104, false) + PL('M52 90 Q46 112 44 140', 1.6, K.blueD) + PL('M55 92 Q52 118 52 140', 1.6, K.blueD) + PL('M60 92 V140', 1.6, K.blueD) + PL('M65 92 Q68 118 68 140', 1.6, K.blueD) + PL('M68 90 Q74 112 76 140', 1.6, K.blueD);
      s += cup(60, 102, 1.4) + handC(64, 104) + bird(60, 54, 1.1, '#fff') + C(60, 66, 3, '#fff') + L(58.5, 66, 61.5, 66, 0.8) + L(60, 64.5, 60, 67.5, 0.8);
      [[44, 76], [76, 74], [50, 84], [70, 84]].forEach(([x, y]) => { s += yod(x, y, '#cfe6ff'); });
      return s;
    },
    () => bgOf('cups') + hill(140) + house(104, 132, 0.9) +
      L(60, 72, 60, 108, 2, K.brownD) + PL('M56 76 q8 6 0 12 q-8 6 0 12', 1.6, K.greenD) + PL('M64 76 q-8 6 0 12 q8 6 0 12', 1.6, K.greenD) +
      E(52, 74, 6, 2.4, '#fff') + E(68, 74, 6, 2.4, '#fff') + C(60, 66, 6, K.orange) + C(60, 66, 4.2, K.yellow) + face(60, 66, 0.38) +
      person(36, 152, { robe: K.yellow, rh: [14, -30] }) + cup(52, 124, 0.8) +
      person(84, 152, { robe: '#fff', longHair: true, hair: K.gold, lh: [-14, -30], head: H.wreath() }) + cup(70, 124, 0.8),
    () => {
      let s = bgOf('cups') + hill(144);
      [[36, K.red, K.gold], [60, '#fff', K.brownD], [84, K.orange, K.black]].forEach(([x, r, h], i) => {
        s += person(x, 150, { s: 0.8, robe: r, hair: h, longHair: true, lh: [i === 0 ? -10 : -8, -54], rh: [i === 2 ? 10 : 8, -54], head: H.flowers() }) + cup(x, 104, 0.75);
      });
      return s + C(18, 154, 5, K.orange) + C(28, 156, 4, K.yellow) + C(100, 155, 4, '#c9a2e0') + C(106, 152, 3.4, '#c9a2e0');
    },
    () => bgOf('cups') + hill(144) + tree(24, 146, 1.6) +
      person(46, 150, { robe: K.blue, lh: [5, -26], rh: [-5, -26] }) +
      cup(70, 154, 0.85) + cup(84, 154, 0.85) + cup(98, 154, 0.85) +
      cloudArm(90, 70, false) + cup(90, 68, 0.85) + handC(90, 70),
    () => bgOf('cups') + castle(100, 116, 0.6) + R(-2, 124, 124, 22, K.blue, 0) + P('M86 128 a10 10 0 0 1 20 0', 'none') + PL('M84 126 a12 10 0 0 1 24 0', 3, K.greyD) +
      hill(150) + G('rotate(90 24 148)', cup(24, 148, 0.8)) + G('rotate(80 36 150)', cup(36, 150, 0.8)) + G('rotate(100 46 146)', cup(46, 146, 0.8)) +
      E(16, 154, 6, 2, K.redD, 0) + E(30, 157, 5, 1.8, K.greenD, 0) +
      person(58, 152, { robe: K.black, hood: K.black, back: true, noArms: true }) + cup(80, 154, 0.85) + cup(94, 152, 0.85),
    () => {
      let s = bgOf('cups') + house(26, 112, 1.6) + house(96, 110, 1.3) + hill(132);
      s += person(40, 150, { s: 0.75, robe: K.red, hood: K.red, rh: [12, -28] }) + cup(49, 130, 0.65) + flower(49, 117, 2, '#fff');
      s += person(72, 152, { s: 0.6, robe: K.yellow, longHair: true, hair: K.gold });
      s += R(92, 134, 14, 20, K.grey, 1) + cup(99, 134, 0.65) + flower(99, 121, 1.8, '#fff');
      [[14, 156], [26, 157], [56, 157], [112, 156]].forEach(([x, y]) => { s += cup(x, y, 0.62) + flower(x, y - 13, 1.8, '#fff'); });
      return s;
    },
    () => {
      let s = bgOf('cups') + R(16, 40, 88, 40, '#fff', 20) + R(10, 90, 100, 40, '#fff', 20);
      const row1 = [[38, 70], [60, 66], [82, 70]], row2 = [[28, 120], [48, 116], [72, 116], [92, 120]];
      const sym = [
        (x, y) => castle(x, y, 0.32),
        (x, y) => C(x - 2, y - 2, 1.6, K.gold) + C(x + 2, y - 3, 1.6, '#c9a2e0') + C(x, y, 1.6, K.red),
        (x, y) => `<circle cx="${x}" cy="${y - 2}" r="3.4" fill="none" stroke="${K.greenD}" stroke-width="1.6"/>`,
        (x, y) => C(x, y - 2, 3.6, K.skin) + face(x, y - 2, 0.3),
        (x, y) => P(`M${x - 4} ${y} q2 -6 4 -3 q2 3 4 -3`, 'none'),
        (x, y) => E(x, y - 2, 4, 3, K.greenD) + P(`M${x + 3} ${y - 4} l3 -2 l-1 3Z`, K.greenD),
        (x, y) => P(`M${x - 4} ${y} Q${x} ${y - 10} ${x + 4} ${y}Z`, '#fff')
      ];
      [...row1, ...row2].forEach(([x, y], i) => { s += cup(x, y, 0.75) + sym[i](x, y - 13); });
      return s + person(16, 166, { s: 0.75, back: true, robe: K.black, hair: K.black, lh: [-6, -44], rh: [6, -44] });
    },
    () => {
      let s = sky('#b9c2f0', '#e8ecff') + C(84, 30, 10, K.yellow) + P('M88 21 A10 10 0 0 1 88 39 A7 10 0 0 0 88 21Z', '#fff4c0', 0) + face(82, 31, 0.8, { closed: true }) +
        mount(92, 120, 64, 56) + R(-2, 120, 124, 62, K.blue, 0) + hill(140, K.green);
      [12, 24, 36, 48, 60].forEach(x => { s += cup(x, 156, 0.7); });
      [18, 30, 42].forEach(x => { s += cup(x, 139, 0.7); });
      return s + person(88, 140, { s: 0.7, back: true, robe: K.red, hood: K.redD, rh: [14, -34] }) + L(98, 116, 100, 142, 1.8, K.brownD);
    },
    () => {
      let s = bgOf('cups') + P('M10 104 Q60 72 110 104 V118 Q60 88 10 118Z', K.blueD);
      for (let i = 0; i < 9; i++) { const t = i / 8, x = 14 + t * 92, y = 102 - Math.sin(t * Math.PI) * 24; s += cup(x, y, 0.62); }
      return s + R(36, 136, 48, 10, K.brown, 2) + person(60, 150, { robe: '#fff', hair: K.brownD, lh: [5, -26], rh: [-5, -26], head: H.hat(K.redD) });
    },
    () => {
      let s = bgOf('cups') + hill(140) + house(104, 136, 0.8);
      ['#ffb3b3', '#ffd9a3', '#fff1a3', '#c4ebb4', '#b5dcff'].forEach((c, i) => { s += PL(`M8 ${96 - i * 3} Q60 ${22 - i * 3} 112 ${96 - i * 3}`, 3.2, c); });
      for (let i = 0; i < 10; i++) { const t = i / 9, x = 12 + t * 96, y = 94 - Math.sin(t * Math.PI) * 50; s += cup(x, y, 0.55); }
      return s + person(38, 154, { s: 0.7, robe: K.blue, lh: [-12, -48], rh: [10, -28] }) +
        person(56, 154, { s: 0.7, robe: K.red, longHair: true, hair: K.gold, lh: [-10, -28], rh: [12, -48] }) +
        person(82, 154, { s: 0.5, robe: K.yellow, lh: [-12, -40], rh: [12, -40] }) +
        person(98, 154, { s: 0.5, robe: K.pink, longHair: true, hair: K.gold, lh: [-12, -40], rh: [12, -40] });
    },
    () => bgOf('cups') + water(126) + person(54, 154, { robe: '#d7c6ff', hair: K.brownD, rh: [16, -34], head: H.beret() + PL('M-10 -56 Q-16 -50 -12 -40', 2.4, K.blueD), pattern: lily(-4, -6, 0.6) }) +
      cup(70, 122, 1.15) + E(71, 101, 4.6, 3, K.orange) + P('M74 103 L79 108 L76 100Z', K.orange) + C(69.5, 100, 0.7, S, 0),
    () => bgOf('cups') + hill(142) + PL('M-2 166 Q60 152 122 160', 6, K.blue) + tree(104, 140, 0.8) +
      horse(50, 154, 1.05, '#fff', { blanket: K.blueD }) + person(48, 130, { s: 0.75, robe: '#cfe6ff', sleeve: '#dfe5ee', rh: [16, -36], head: H.wingHelm() }) + cup(61, 106, 0.75),
    () => {
      const cherub = (x, y) => C(x, y, 3.4, K.skin) + face(x, y, 0.28) + E(x - 4, y, 2.4, 1.2, '#fff', 1) + E(x + 4, y, 2.4, 1.2, '#fff', 1);
      return bgOf('cups') + water(130) + P('M60 182 L60 138 Q90 130 122 136 V182Z', K.brown) +
        throne(66, 152, 46, 72, '#e3f1ff') + cherub(52, 86) + cherub(80, 86) +
        person(66, 150, { robe: K.blue, cape: '#fff', longHair: true, hair: K.gold, crown: true, lh: [-6, -30], rh: [6, -30] }) +
        E(57, 112, 2.6, 4, 'none') + E(75, 112, 2.6, 4, 'none') + cup(66, 124, 1.0) + P('M60 108 Q66 100 72 108Z', K.gold) + L(66, 102, 66, 98, 1.4) + L(64, 100, 68, 100, 1.4);
    },
    () => bgOf('cups') + water(98) + ship(18, 110, 0.9) + PL('M96 118 q6 -12 14 0', 3, K.orange) + E(103, 113, 4, 2.5, K.orange, 1, -30) +
      R(34, 134, 52, 10, K.greyD, 2) + throne(60, 136, 42, 64, K.grey) +
      person(60, 134, { robe: K.blue, cape: K.yellow, hair: K.brownD, beard: true, crown: true, lh: [-14, -30], rh: [14, -30], chest: E(0, -28, 2.4, 1.4, K.orange) }) +
      L(46, 104, 44, 84, 2.2, K.gold) + cup(74, 106, 0.8)
  ];

  const SW_UP = (x, y, len = 40) => sword(x, y, len, 0);
  const SW_DOWN = (x, y, len = 40) => sword(x, y, len, 180);
  const SWORDS = [
    () => {
      let s = bgOf('swords') + mount(28, 158, 60, 40) + mount(92, 158, 60, 46);
      s += cloudArm(58, 130, true) + SW_UP(60, 134, 82) + handC(60, 130);
      s += P('M52 62 L52 54 L56 58 L60 51 L64 58 L68 54 L68 62Z', K.gold) + PL('M52 62 Q42 70 40 84', 2, K.greenD) + PL('M68 62 Q78 70 80 84', 2, K.greenD);
      [[42, 74], [41, 80], [78, 74], [79, 80]].forEach(([x, y]) => { s += E(x, y, 2.6, 1.3, K.greenD, 1, 40); });
      [[34, 40], [86, 36], [40, 100], [82, 104]].forEach(([x, y]) => { s += yod(x, y); });
      return s;
    },
    () => sky('#c9d0f5', '#eef0ff') + moon(96, 28, 8) + water(118) + E(18, 124, 10, 4, K.greyD) + E(100, 128, 12, 4, K.greyD) +
      R(42, 134, 36, 16, K.grey, 2) + person(60, 140, { robe: '#fff', hair: K.brownD, blind: true, lh: [6, -28], rh: [-6, -28] }) +
      sword(54, 112, 44, -40) + sword(66, 112, 44, 40),
    () => {
      let s = sky('#d7d9e6', '#f2f2f8') + cloud(24, 24, 1.4, '#c9c6d6') + cloud(64, 18, 1.6, '#c9c6d6') + cloud(102, 26, 1.3, '#c9c6d6');
      for (let i = 0; i < 14; i++) s += L(8 + i * 8, 36 + (i % 3) * 8, 5 + i * 8, 44 + (i % 3) * 8, 1, '#a9b6d6');
      return s + heart(60, 100, 3.3, K.rose) + SW_DOWN(60, 52, 72) + sword(30, 66, 66, 135) + sword(90, 66, 66, 225);
    },
    () => {
      let s = sky('#f1ebf7', '#faf6fd') + P('M44 44 V26 a16 16 0 0 1 32 0 V44Z', K.yellow) + L(60, 12, 60, 44, 1) + L(44, 30, 76, 30, 1) + C(60, 30, 4, K.rose, 0);
      s += SW_DOWN(36, 52, 42) + SW_DOWN(60, 54, 42) + SW_DOWN(84, 52, 42);
      s += R(16, 120, 88, 26, K.grey, 3) + E(62, 116, 34, 6.5, '#dfe5ee') + C(26, 112, 7, '#dfe5ee') + face(26, 112, 0.6, { closed: true }) + P('M56 110 L60 102 L64 110Z', '#dfe5ee');
      return s + sword(94, 133, 64, -90);
    },
    () => {
      let s = sky('#e1dcef', '#f8f6fd') + P('M10 30 L30 18 L44 34 L64 14 L86 30 L110 20 L110 34 L86 44 L64 30 L44 48 L30 34 L10 44Z', '#c9c4da') + water(118) + hill(136);
      s += person(96, 132, { s: 0.48, back: true, robe: K.blue }) + person(108, 136, { s: 0.48, back: true, robe: K.yellow });
      s += sword(70, 156, 34, -82) + sword(84, 150, 30, -100);
      return s + person(40, 152, { robe: K.green, hair: K.brownD, rh: [12, -34], lh: [-12, -26] }) +
        sword(52, 118, 40, 20) + sword(54, 120, 40, 34) + sword(28, 126, 34, 200);
    },
    () => {
      let s = bgOf('swords') + hill(110, K.green) + water(114);
      for (let i = 0; i < 6; i++) s += SW_DOWN(26 + i * 7, 104, 34);
      s += person(56, 140, { s: 0.6, back: true, hood: K.blueD, robe: K.blueD }) + person(44, 140, { s: 0.4, back: true, robe: K.yellow });
      s += person(92, 136, { s: 0.75, robe: K.orange, lh: [-14, -40], rh: [-10, -24] }) + L(82, 100, 72, 164, 2, K.brownD);
      return s + P('M10 136 L104 136 Q96 152 20 152Z', K.brownD);
    },
    () => {
      const tent = (x, c) => P(`M${x - 12} 112 L${x} 86 L${x + 12} 112Z`, c) + L(x, 86, x, 112, 1);
      return bgOf('swords') + tent(74, K.yellow) + tent(98, K.pink) + hill(118) +
        sword(92, 128, 26, 180) + sword(104, 126, 26, 180) +
        person(46, 152, { robe: K.red, hair: K.brownD, lh: [-10, -24], rh: [12, -24], head: H.hat(K.redD) }) +
        sword(50, 132, 36, -58) + sword(52, 133, 36, -64) + sword(54, 134, 36, -70) + sword(56, 135, 36, -76) + sword(58, 136, 36, -82);
    },
    () => {
      let s = bgOf('swords') + P('M84 60 L104 60 L110 76 L80 76Z', K.greyD) + castle(94, 62, 0.5) + hill(124);
      [10, 21, 32, 43, 77, 88, 99, 110].forEach((x, i) => { s += sword(x, 98 + (i % 2) * 6, 50, 180); });
      s += E(28, 156, 8, 2.4, K.blue, 0) + E(92, 154, 9, 2.4, K.blue, 0);
      return s + person(60, 154, { robe: K.red, hair: K.brownD, blind: true, lh: [-6, -20], rh: [6, -20], pattern: L(-10, -30, 10, -26, 1.6, '#f3e6d3') + L(-11, -20, 11, -16, 1.6, '#f3e6d3') + L(-12, -10, 12, -6, 1.6, '#f3e6d3') });
    },
    () => {
      let s = sky('#5d5476', '#7a6f95');
      for (let i = 0; i < 9; i++) s += sword(14, 22 + i * 9, 92, 90, 0.9);
      s += R(12, 140, 96, 14, K.brownD, 2) + person(60, 132, { robe: '#fff', hair: K.brownD, lh: [-4, -46], rh: [4, -46] });
      s += R(12, 118, 96, 24, '#ffd2dc', 3);
      [[24, 126], [44, 132], [64, 126], [84, 132], [100, 124]].forEach(([x, y], i) => { s += i % 2 ? rose(x, y, 2.4, K.red) : star(x, y, 2.4, K.yellow, 5, 0.45, 0); });
      return s;
    },
    () => {
      let s = sky('#4a4060', '#5a4f72') + R(-2, 116, 124, 10, K.yellow, 0, 0) + mount(30, 126, 50, 20, '#5a4f72', false) + R(-2, 126, 124, 56, '#7d8fd0', 0) + P('M-2 148 Q60 138 122 146 V182 H-2Z', '#c9b49b');
      s += E(62, 144, 32, 6, '#f2a5ae') + C(24, 142, 6.5, K.skin) + P('M18 140 Q24 132 30 140Z', K.brownD);
      for (let i = 0; i < 10; i++) s += sword(38 + i * 5, 108, 34, 180, 0.85);
      return s;
    },
    () => {
      let s = bgOf('swords') + cloud(24, 40, 1.3) + cloud(92, 30, 1.2) + hill(140) + tree(104, 140, 0.8);
      s += PL('M20 64 l4 3 l4 -3', 1.4, S) + PL('M34 56 l4 3 l4 -3', 1.4, S) + PL('M80 60 l4 3 l4 -3', 1.4, S);
      return s + person(56, 152, { robe: K.purple, hair: K.brownD, rh: [14, -48], lh: [-12, -22] }) + SW_UP(70, 104, 44);
    },
    () => {
      let s = bgOf('swords') + cloud(30, 30, 1.4, '#e3def0') + cloud(96, 40, 1.2, '#e3def0') + hill(146) + G('rotate(-20 104 146)', tree(104, 146, 0.8));
      return s + G('rotate(-8 56 156)', horse(56, 156, 1.1, '#fff', { blanket: K.purpleD }) + person(54, 132, { s: 0.75, robe: '#cfd8e8', sleeve: '#dfe5ee', rh: [16, -50], head: H.helmet() + H.plume(K.redD) }) + sword(66, 95, 38, 35));
    },
    () => bgOf('swords') + cloud(20, 120, 1.6) + cloud(104, 118, 1.4) +
      throne(60, 152, 48, 72, '#e8e2f6') + P('M60 88 Q52 80 50 88 Q52 92 60 88Z', K.purple) + P('M60 88 Q68 80 70 88 Q68 92 60 88Z', K.purple) +
      person(60, 150, { robe: '#fff', cape: K.blue, longHair: true, hair: K.gold, crown: true, rh: [14, -48], lh: [-18, -36], head: H.butterfly() }) +
      SW_UP(74, 102, 44) + L(42, 114, 42, 120, 1.4, K.purpleD),
    () => bgOf('swords') + tree(14, 140, 0.8) + tree(106, 140, 0.8) + bird(96, 60, 0.6, '#fff') + bird(104, 52, 0.5, '#fff') +
      throne(60, 152, 52, 78, '#e3dcf3') + P('M40 80 Q34 74 32 80 Q34 84 40 80Z', K.purple) + P('M80 80 Q86 74 88 80 Q86 84 80 80Z', K.purple) +
      person(60, 150, { robe: K.blue, cape: K.purpleD, hair: K.brownD, beard: true, crown: true, rh: [14, -50] }) + sword(74, 100, 44, 8)
  ];

  const PENTACLES = [
    () => bgOf('pentacles') + mount(60, 112, 40, 30) + hill(124) + R(38, 102, 44, 26, K.greenD, 10) + P('M52 128 V114 a8 8 0 0 1 16 0 V128Z', '#f7e3c4') +
      lily(16, 152) + lily(28, 154) + lily(96, 154) + lily(106, 150) +
      cloudArm(56, 74, true) + pent(60, 62, 14) + handC(56, 74),
    () => {
      let s = bgOf('pentacles') + P('M-2 112 Q14 94 30 112 Q46 96 62 112 Q78 92 94 112 Q108 98 122 110 V130 H-2Z', K.blue) + ship(18, 100, 0.8) + G('rotate(14 84 96)', ship(84, 96, 0.8)) + hill(138, K.green);
      s += person(60, 150, { robe: K.orange, hair: K.brownD, lh: [-17, -30], rh: [17, -24], head: H.tallHat(K.redD) });
      return s + PL('M60 116 C50 100 36 100 36 116 C36 132 50 132 60 116 C70 100 84 100 84 116 C84 132 70 132 60 116Z', 2.4, K.greenD) + pent(43, 120, 7) + pent(77, 126, 7);
    },
    () => {
      let s = sky('#f5ece0', '#fbf6ef') + P('M22 156 V84 Q22 40 60 30 Q98 40 98 84 V156', 'none') + PL('M22 156 V84 Q22 40 60 30 Q98 40 98 84 V156', 5, K.greyD);
      s += pent(60, 50, 6) + pent(48, 66, 6) + pent(72, 66, 6) + rose(60, 80, 3, K.red);
      s += R(78, 118, 26, 8, K.brown, 1) + person(91, 118, { s: 0.68, robe: K.purple, hair: K.brownD, rh: [-14, -40] }) + L(81, 91, 76, 88, 2.4, K.brownD);
      return s + person(32, 154, { s: 0.75, robe: K.greyD, hood: K.greyD }) + person(54, 154, { s: 0.75, robe: K.orange, hair: K.black, lh: [-12, -36] }) + R(36, 120, 10, 12, '#fff', 1);
    },
    () => {
      let s = bgOf('pentacles') + R(6, 90, 14, 42, K.grey) + R(22, 80, 16, 52, '#f1e8f6') + R(84, 84, 14, 48, '#f1e8f6') + R(100, 94, 14, 38, K.grey);
      s += R(36, 132, 48, 20, K.grey, 2) + person(60, 140, { robe: K.red, hair: K.brownD, crown: true, lh: [-5, -30], rh: [5, -30] });
      return s + pent(60, 110, 8) + pent(60, 74, 6) + pent(48, 150, 6) + pent(72, 150, 6);
    },
    () => {
      let s = sky('#8a8fb8', '#c6cbe8') + R(66, 22, 46, 64, K.yellow, 8);
      [[78, 38], [100, 38], [89, 52], [78, 68], [100, 68]].forEach(([x, y]) => { s += pent(x, y, 5.5); });
      s += R(-2, 140, 124, 42, '#fff', 0);
      [[14, 20], [30, 50], [50, 30], [20, 96], [56, 80], [104, 104], [80, 110], [40, 120]].forEach(([x, y]) => { s += C(x, y, 1.6, '#fff', 0); });
      return s + person(38, 152, { s: 0.8, robe: K.greyD, hair: K.brownD, lh: [-14, -24], rh: [14, -24], head: H.bandage() }) + L(26.8, 132.8, 24, 154, 2, K.brownD) + L(49.2, 132.8, 52, 154, 2, K.brownD) +
        person(72, 154, { s: 0.8, back: true, hood: '#9aa0b8', robe: '#b9b0c8' });
    },
    () => {
      let s = bgOf('pentacles') + hill(146);
      [[30, 24], [60, 22], [90, 24], [30, 44], [60, 42], [90, 44]].forEach(([x, y]) => { s += pent(x, y, 6.5); });
      const o = { robe: K.red, hair: K.brownD, lh: [-14, -46], rh: [14, -28] };
      const [lx, ly] = hp(60, 148, o, 'l');
      s += person(60, 148, o) + L(lx, ly, lx, ly - 6, 1.4) + L(lx - 9, ly - 6, lx + 9, ly - 6, 1.4) + P(`M${lx - 12} ${ly - 1} Q${lx - 9} ${ly + 3} ${lx - 6} ${ly - 1}Z`, K.gold) + P(`M${lx + 6} ${ly - 1} Q${lx + 9} ${ly + 3} ${lx + 12} ${ly - 1}Z`, K.gold) + L(lx - 9, ly - 6, lx - 9, ly - 1, 0.8) + L(lx + 9, ly - 6, lx + 9, ly - 1, 0.8);
      s += C(76, 126, 1.4, K.gold) + C(78, 132, 1.4, K.gold);
      return s + person(26, 162, { s: 0.6, robe: K.greyD, lh: [10, -40] }) + person(96, 162, { s: 0.6, robe: '#b9a7d8', rh: [-10, -40] });
    },
    () => {
      let s = bgOf('pentacles') + hill(142) + P('M70 152 Q56 120 72 96 Q86 78 104 90 Q122 108 110 140 Q100 156 70 152Z', K.greenD);
      [[80, 102], [98, 98], [76, 122], [94, 118], [108, 128], [88, 138]].forEach(([x, y]) => { s += pent(x, y, 5.5); });
      return s + person(34, 152, { robe: K.blue, hair: K.brownD, lh: [8, -34], rh: [12, -38] }) + L(48, 98, 50, 156, 2.4, K.brownD) + P('M50 156 l6 0 l-2 4 l-6 0Z', K.greyD) + pent(60, 152, 5);
    },
    () => {
      let s = bgOf('pentacles') + hill(150) + castle(22, 96, 0.6) + R(92, 36, 6, 120, K.brown, 1);
      for (let i = 0; i < 6; i++) s += pent(i % 2 ? 103 : 87, 46 + i * 17, 5);
      return s + R(36, 136, 40, 8, K.brown, 1) + person(56, 136, { robe: K.blue, hair: K.black, lh: [-6, -12], rh: [12, -24] }) + pent(56, 126, 5.5) + L(68, 112, 74, 104, 2, K.brownD) + pent(30, 154, 5);
    },
    () => {
      let s = bgOf('pentacles') + castle(96, 108, 0.6) + hill(140);
      const grape = (x, y) => C(x - 2, y, 2, '#b48ad8', 0) + C(x + 2, y, 2, '#b48ad8', 0) + C(x, y + 3, 2, '#b48ad8', 0);
      s += P('M4 156 Q10 100 20 60', 'none') + PL('M8 156 Q14 100 22 60', 3, K.greenD) + PL('M112 156 Q106 100 98 60', 3, K.greenD);
      [[18, 68], [12, 88], [20, 108], [12, 128], [20, 146], [102, 70], [108, 92], [100, 114], [108, 136]].forEach(([x, y]) => { s += pent(x, y, 5.5); });
      s += grape(26, 80) + grape(28, 120) + grape(94, 84) + grape(92, 126);
      s += person(60, 152, { robe: K.yellow, longHair: true, hair: K.brownD, lh: [-14, -42], rh: [10, -24], head: H.hat(K.redD), pattern: flower(-4, -24, 1.6, '#fff', K.rose) + flower(5, -12, 1.6, '#fff', K.rose) });
      return s + bird(46, 106, 0.7, '#d6b08a') + C(49.5, 103.5, 1.8, K.redD, 0) + at(30, 156, 1, E(0, 0, 4, 1.8, '#e8d7b6') + C(1, -3, 3, '#f3c9a0') + PL('M1 -3 m-1.6 0 a1.6 1.6 0 1 1 1.6 1.6', 0.8, S));
    },
    () => {
      let s = bgOf('pentacles') + castle(80, 122, 0.8) + R(30, 30, 7, 126, K.grey, 1) + R(108, 30, 7, 126, K.grey, 1);
      [[60, 14], [44, 26], [76, 26], [44, 44], [76, 44], [60, 54], [44, 66], [76, 66], [60, 78], [60, 96]].forEach(([x, y]) => { s += pent(x, y, 5); });
      s += person(22, 154, { s: 0.85, robe: K.purple, hair: '#fff', beard: true, pattern: star(-4, -22, 2.4, K.gold, 5, 0.45, 0) + star(5, -10, 2.4, K.gold, 5, 0.45, 0) });
      s += dog(36, 156, 0.6, '#fff') + dog(42, 162, 0.55, '#cfc9d6');
      return s + person(70, 150, { s: 0.7, robe: K.red, back: true }) + person(86, 150, { s: 0.7, robe: K.blue, longHair: true, hair: K.gold }) + person(100, 154, { s: 0.42, robe: K.yellow, hair: K.gold });
    },
    () => {
      let s = bgOf('pentacles') + hill(140) + tree(14, 136, 0.7) + tree(104, 136, 0.8);
      for (let i = 0; i < 5; i++) s += L(0, 146 + i * 4, 120, 144 + i * 4, 0.8, K.greenD);
      return s + person(56, 152, { robe: K.green, hair: K.brownD, lh: [-7, -56], rh: [7, -56], head: H.hat(K.redD) }) + pent(56, 86, 8.5);
    },
    () => {
      let s = bgOf('pentacles') + hill(132, '#e8c9a0');
      for (let i = 0; i < 6; i++) s += L(0, 138 + i * 6, 120, 134 + i * 6, 1, K.brownD);
      return s + horse(52, 156, 1.1, K.black, { blanket: K.redD }) + person(50, 132, { s: 0.75, robe: '#d6b08a', sleeve: '#dfe5ee', rh: [14, -30], head: H.helmet() + P('M0 -62 Q4 -70 10 -68 Q6 -64 2 -61Z', K.greenD) }) + pent(61, 109, 6);
    },
    () => {
      let s = bgOf('pentacles');
      for (let i = 0; i < 6; i++) s += rose(12 + i * 19, 22 + (i % 2) * 4, 4, K.red) + E(18 + i * 19, 26, 3, 1.5, K.greenD, 1, 20);
      return s + hill(146) + throne(60, 152, 52, 76, '#f4dcc6') + C(40, 80, 4, '#fff') + C(80, 80, 4, '#fff') +
        person(60, 150, { robe: K.red, cape: K.greenD, longHair: true, hair: K.brownD, crown: true, lh: [-6, -26], rh: [6, -26] }) + pent(60, 124, 8) + rabbit(98, 156, 0.9);
    },
    () => {
      const bull = (x, y) => PL(`M${x - 4} ${y - 2} Q${x - 9} ${y - 4} ${x - 8} ${y - 8}`, 1.6, S) + PL(`M${x + 4} ${y - 2} Q${x + 9} ${y - 4} ${x + 8} ${y - 8}`, 1.6, S) + C(x, y, 5, '#d8b28c') + E(x, y + 2.6, 3, 1.8, K.pink);
      let s = bgOf('pentacles') + castle(96, 98, 0.7) + throne(60, 152, 54, 78, K.grey) + bull(38, 80) + bull(82, 80);
      const grapes = [[-6, -28], [5, -22], [-4, -12], [6, -6]].map(([x, y]) => C(x, y, 1.6, '#c9a2e0', 0) + C(x + 2, y + 1, 1.6, '#c9a2e0', 0)).join('');
      s += person(60, 150, { robe: K.purpleD, hair: K.brownD, beard: true, crown: true, lh: [-14, -28], rh: [14, -40], pattern: grapes, head: H.flowers() });
      return s + pent(46, 122, 7) + L(74, 112, 76, 88, 2.4, K.gold) + C(76, 86, 2.6, K.gold) + PL('M10 156 Q20 146 30 156 Q40 146 50 156', 2, K.greenD);
    }
  ];

  /* ================= 풀이 ================= */
  const MAJOR_READ = [
    '아무 계산 없이 첫발을 내딛는 용기가 들어왔어요. 아이가 처음 걸음마 떼듯, 서툴러도 괜찮으니 해보고 싶던 일에 살짝 발을 담가보세요. 다만 발밑은 한 번만 확인하고요 😊',
    '필요한 재료는 이미 다 손에 쥐고 계세요. 망설이지 말고 지금 가진 재주와 말솜씨를 꺼내 쓰면, 생각보다 일이 술술 풀릴 거예요 ✨',
    '지금은 크게 움직이기보다 조용히 마음의 소리를 들을 때예요. 엄마의 직감은 틀리지 않는다고 하죠? 내담자님의 직감도 꼭 믿어보세요 🌙',
    '풍요와 사랑이 가득 차오르는 카드예요. 나를 잘 먹이고 잘 쉬게 해주면, 그 넉넉함이 주변 사람들에게도 자연스레 흘러가요 🌾',
    '흔들리지 않는 기둥이 필요한 때예요. 계획을 세우고 규칙을 정해 두면, 집안도 일도 단단하게 자리를 잡아요 🏰',
    '믿을 만한 어른이나 선배의 조언이 큰 힘이 돼요. 혼자 끙끙 앓지 말고, 경험 있는 분께 한 번 여쭤보세요 🙏',
    '마음이 통하는 인연, 그리고 중요한 선택이 함께 들어왔어요. 머리보다 진심이 기우는 쪽을 따라가면 후회가 적을 거예요 💕',
    '목표를 향해 힘차게 달려나갈 기운이에요. 마음속 두 갈래 마음을 한 방향으로 모으면, 원하는 곳까지 씽씽 나아가요 🏁',
    '큰소리보다 부드러운 손길이 사자를 길들여요. 속상한 상황에서도 한 번 더 웃어주는 그 인내심이 진짜 힘이에요 🦁',
    '잠시 혼자만의 시간을 가지며 등불을 켤 때예요. 조용히 정리하다 보면 답이 저절로 보이니, 나만의 시간을 꼭 챙겨주세요 🏮',
    '수레바퀴가 돌듯 흐름이 바뀌는 시기예요. 좋은 기회가 굴러들어올 수 있으니, 마음의 문을 활짝 열어두세요 🎡',
    '뿌린 대로 거두는 공정한 결과가 찾아와요. 약속이나 서류는 꼼꼼히 확인하고, 균형 있게 판단하면 손해 볼 일이 없어요 ⚖️',
    '잠시 멈춰서 거꾸로 바라보면 새로운 답이 보여요. 지금의 기다림은 헛된 시간이 아니라 꼭 필요한 숨 고르기예요 🌿',
    '무서운 카드 같지만 사실은 \'끝과 새 시작\'을 알려줘요. 묵은 것을 정리하면 그 자리에 새싹이 돋아날 거예요 🌅',
    '물을 조심조심 옮겨 담듯 균형을 맞출 때예요. 너무 무리하지도, 너무 놓지도 말고 딱 알맞게 조절하면 다 잘 어우러져요 🍵',
    '끊기 어려운 습관이나 집착이 발목을 잡고 있진 않나요? 사슬은 생각보다 느슨하니, 마음만 먹으면 충분히 벗어날 수 있어요 ⛓️',
    '갑작스러운 변화에 깜짝 놀랄 수 있어요. 하지만 무너진 자리에 더 튼튼한 집을 지을 수 있으니, 너무 겁먹지 마세요 ⚡',
    '힘든 시간 뒤에 반짝이는 희망이 찾아와요. 마음의 상처가 천천히 아물고 있으니, 소원 하나 마음에 품어보세요 ⭐',
    '마음이 싱숭생숭하고 앞이 흐릿하게 느껴질 수 있어요. 불안한 마음은 잠시 내려두고, 확실해질 때까지 서두르지 마세요 🌙',
    '아이처럼 환하게 웃을 일이 생기는 최고의 카드예요! 자신감을 갖고 활짝 드러내면 모두가 내담자님을 반겨줄 거예요 ☀️',
    '오래 기다린 소식이나 다시 일어설 기회가 찾아와요. 지난 일을 털고 새로 시작하라는 나팔 소리가 울리고 있어요 📯',
    '한 바퀴를 멋지게 완성하는 카드예요. 그동안 애쓴 만큼 보람이 찾아오니, 스스로를 마음껏 칭찬해 주세요 🌍'
  ];
  const MINOR_READ = {
    wands: [
      '가슴 뛰는 새 일의 씨앗이 손에 쥐어졌어요. 하고 싶은 마음이 들 때 바로 시작해 보세요 🌱',
      '더 넓은 세상을 바라보며 계획을 세우는 때예요. 지도를 펴듯 앞으로의 길을 차근차근 그려보세요 🌏',
      '배가 들어오길 기다리듯, 노력한 일이 멀리서 결과로 돌아오고 있어요. 조금만 더 기다려 주세요 ⛵',
      '집안에 웃음꽃이 피고 축하할 일이 생겨요. 가족, 친구와 함께하는 시간을 꼭 만들어보세요 🎉',
      '의견이 부딪쳐 시끌시끌할 수 있어요. 싸움보다는 건강한 경쟁이라 생각하면 오히려 실력이 늘어요 🤸',
      '노력이 인정받고 박수를 받는 때예요. 어깨 쫙 펴고 그 칭찬을 기쁘게 받아도 돼요 🏆',
      '여기저기 참견이 들어와도 내 자리는 내가 지킬 수 있어요. 소신 있게 버티면 결국 이겨요 💪',
      '일이 화살처럼 빠르게 진행돼요. 기다리던 연락이나 소식이 곧 날아올 거예요 💌',
      '지치고 힘들어도 거의 다 왔어요. 반창고 하나 붙이고 딱 한 걸음만 더 가보면 끝이 보여요 🩹',
      '혼자 너무 많은 짐을 짊어지고 계시네요. 다 끌어안지 말고 나눌 수 있는 건 가족에게 나눠주세요 🧺',
      '새로운 것에 대한 호기심이 반짝반짝해요. 배우고 싶던 걸 가볍게 시작해 보기 좋은 때예요 📚',
      '망설임 없이 달려나가는 에너지가 넘쳐요. 다만 너무 급하면 넘어지니 속도 조절만 살짝 해주세요 🐎',
      '밝고 당당한 매력이 빛나는 때예요. 내담자님이 웃으면 주변까지 환해지니 자신 있게 나서보세요 🌻',
      '큰 그림을 그리고 사람들을 이끄는 힘이 있어요. 내가 정한 방향을 믿고 밀고 나가세요 👑'
    ],
    cups: [
      '마음이 넘치도록 따뜻해지는 일이 생겨요. 새로운 인연이나 기쁜 감정을 활짝 받아들이세요 💧',
      '서로 마음을 주고받는 좋은 짝이 함께해요. 고마운 사람에게 먼저 따뜻한 말 한마디 건네보세요 🥂',
      '친구들과 웃고 떠들며 기운을 충전할 때예요. 맛있는 거 먹으며 수다 한판 어떠세요? 🎶',
      '지금 가진 것에 시큰둥해져 있진 않나요? 구름 속에서 내미는 새 기회를 놓치지 않게 고개를 들어보세요 ☁️',
      '엎질러진 컵에 마음이 아프지만, 뒤에 아직 두 잔이 남아 있어요. 남아 있는 소중한 것에 눈을 돌려보세요 🫂',
      '어린 시절처럼 순수하고 다정한 기운이 찾아와요. 옛 친구에게 연락해 보면 반가운 일이 생길지도 몰라요 🌼',
      '이것저것 다 좋아 보여 마음이 흔들려요. 꿈은 크게 꾸되, 진짜 손에 잡히는 것 하나를 골라보세요 🍭',
      '익숙한 것을 뒤로하고 마음이 원하는 곳으로 떠날 때예요. 아쉬워도 더 의미 있는 길이 기다리고 있어요 🌙',
      '\'소원 카드\'라고 불리는 카드예요! 바라던 일이 이루어지는 기쁨이 다가오고 있어요 🥰',
      '무지개처럼 행복한 가정의 기운이 가득해요. 사랑하는 사람들과 함께하는 지금이 가장 큰 복이에요 🌈',
      '귀여운 고백이나 마음 담긴 소식이 찾아올 수 있어요. 섬세한 감성을 마음껏 표현해 보세요 🐟',
      '다정한 제안이나 초대가 도착할 거예요. 마음이 끌리는 쪽으로 천천히 다가가 보세요 💐',
      '누구보다 깊은 공감으로 주변을 품어주는 때예요. 다만 내 마음도 꼭 같이 돌봐주세요 🤍',
      '출렁이는 바다 위에서도 침착함을 잃지 않는 힘이 있어요. 너그러운 마음이 좋은 사람들을 불러와요 🌊'
    ],
    swords: [
      '안개가 걷히듯 생각이 또렷해져요. 미뤄둔 결정을 내리기 딱 좋은 때예요 🗡️',
      '두 마음 사이에서 눈을 가리고 버티고 있네요. 잠시 쉬어도 괜찮지만, 언젠가는 눈가리개를 벗고 마주해야 해요 🌙',
      '마음이 아픈 일이 있을 수 있어요. 비가 그치면 하늘이 맑아지듯, 실컷 울고 나면 한결 가벼워질 거예요 ☔',
      '지금은 무조건 쉬어야 하는 때예요! 푹 자고 충전하면 다시 힘차게 일어날 수 있어요 😴',
      '이겨도 마음이 찜찜한 다툼은 피하는 게 좋아요. 한 발 물러서는 것도 지혜랍니다 🍃',
      '거친 물결을 지나 잔잔한 곳으로 건너가는 중이에요. 힘든 시기는 점점 뒤로 멀어지고 있어요 ⛵',
      '누군가 꾀를 부리거나, 나도 모르게 요령을 피우고 싶어질 수 있어요. 중요한 건 꼼꼼히 챙겨두세요 🔒',
      '꽁꽁 묶인 것 같지만 사실 발은 자유로워요. \'못 해\'라는 생각만 내려놓으면 빠져나올 길이 보여요 🎀',
      '밤마다 걱정이 꼬리를 물고 있진 않나요? 걱정의 대부분은 실제로 일어나지 않아요. 따뜻한 우유 한 잔 하고 푹 주무세요 🥛',
      '더 내려갈 곳 없는 바닥이지만, 저 멀리 동이 트고 있어요. 이제는 올라갈 일만 남았답니다 🌄',
      '궁금한 게 많아지고 머리가 팽팽 돌아가요. 새로운 정보를 모으되, 말은 한 번 더 생각하고 해주세요 🐦',
      '바람처럼 빠르게 결정하고 움직이는 기운이에요. 추진력은 좋지만 주변 사람 마음도 한 번 살펴주세요 🌪️',
      '감정에 휘둘리지 않고 똑 부러지게 판단하는 힘이 있어요. 솔직하게, 하지만 다정하게 말하면 최고예요 🦋',
      '논리와 원칙으로 문제를 깔끔하게 해결하는 때예요. 전문가의 조언을 듣는 것도 큰 도움이 돼요 📜'
    ],
    pentacles: [
      '재물과 기회의 씨앗이 손에 들어왔어요. 작은 저축이나 새로운 일이 든든한 열매로 자랄 거예요 🪙',
      '이것저것 동시에 챙기느라 바쁘시죠? 리듬을 타듯 유연하게 저글링하면 다 잘 굴러가요 🤹',
      '함께 손발을 맞추면 멋진 작품이 나와요. 내담자님의 솜씨가 인정받는 때이기도 해요 🛠️',
      '꼭 쥐고 지키는 것도 좋지만, 너무 움켜쥐면 숨이 막혀요. 필요한 곳엔 기분 좋게 써도 괜찮아요 💰',
      '춥고 힘든 시기일 수 있어요. 하지만 바로 옆에 불 켜진 창문이 있듯, 도움을 청하면 손 내밀어 줄 곳이 있어요 🕯️',
      '주고받는 기운이 좋아요. 베푼 만큼 돌아오고, 필요한 도움도 받을 수 있는 때예요 🤲',
      '열심히 가꾼 밭이 조금씩 열매를 맺고 있어요. 조급해하지 말고 잠시 쉬며 점검해 보세요 🌿',
      '한 땀 한 땀 정성 들이는 노력이 빛을 봐요. 꾸준히 하는 사람이 결국 이겨요 🔨',
      '스스로 일군 풍요를 누리는 카드예요. 나를 위한 작은 사치도 오늘은 허락해 주세요 🍇',
      '대대로 이어지는 든든한 복이 들어와요. 가족과 집안의 일이 안정되고 넉넉해질 거예요 🏡',
      '차근차근 배우고 모으는 기운이에요. 공부나 자격증, 재테크 공부를 시작하기 좋아요 📖',
      '느리지만 한 걸음씩 확실하게 나아가는 때예요. 묵묵히 하다 보면 누구보다 멀리 가 있을 거예요 🐢',
      '집안 살림과 가족을 따뜻하고 알뜰하게 챙기는 힘이 있어요. 나를 위한 휴식도 살림의 일부랍니다 🐰',
      '경제적으로 든든한 안정이 찾아와요. 그동안 쌓은 노력이 풍성한 결실로 돌아올 거예요 🐂'
    ]
  };

  /* ================= 덱 조립 ================= */
  const DECK = [];
  MAJOR.forEach(([name, num, draw], i) => {
    DECK.push({ id: 'major-' + i, name, svg: () => wrap(draw(), name, num), reading: MAJOR_READ[i] });
  });
  const SCENES = { wands: WANDS, cups: CUPS, swords: SWORDS, pentacles: PENTACLES };
  Object.keys(SCENES).forEach(suit => {
    SCENES[suit].forEach((draw, r) => {
      const name = `${SUIT[suit].ko} ${RANK_KO[r]}`;
      DECK.push({ id: `${suit}-${r}`, name, svg: () => wrap(draw(), name), reading: MINOR_READ[suit][r] });
    });
  });

  window.TAROT = DECK;
  window.CARD_ART = { sky, cloud, star, C, P, L, T, R, E, PL, face, K, frame, wrap, UID: () => ++UID };
})();
