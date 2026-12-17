// papercraft trial: a small paper harbour town (diorama, no hero)
// Built with the papercraft kit: harness.js as-is, all pieces designed for this brief.
// BRIEF  a quiet harbour at morning: cream houses with terracotta roofs along a sandy quay,
//        a red-and-cream lighthouse on the rocks, small sailboats on teal water, gulls above.
// PALETTE ground sand #d8c49a, sea #3f9a94 / deep #2b6f6e, quay path #f0e2c4, wall cream #eeddc0,
//        roofs #c05a38 / #a34a30 / #b96a41, lighthouse red #c8452d, ink #33241a, wood #9a6a3c
import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { boxHouse } from 'papercraft/examples/built-ground.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness } from './harness.js';

const C = {
  ground: '#d8c49a', wash: '#c9b183', sand: '#d8c49a', sandDark: '#c2ab7e', path: '#f0e2c4',
  sea: '#3f9a94', seaDeep: '#2b6f6e', foam: '#f4ecd6', wall: '#eeddc0', roofA: '#c05a38', roofB: '#a34a30', roofC: '#b96a41',
  window: '#ffc45a', wood: '#9a6a3c', stone: '#a99a80', green: '#5d7d43', greenDark: '#47663a', red: '#c8452d', ink: '#33241a',
};
const seaX = (z) => -10 + Math.sin(z * 0.11 + 0.6) * 2.6 + Math.sin(z * 0.23) * 1.4;   // the shoreline curve
const H = createHarness({ ground: C.ground, view: { pitch: 47, dist: 62, target: [0, 1.5, -5] }, bounds: { x0: -46, x1: 46, z0: -40, z1: 28 }, subject: [-13, -13] });
const { flags } = H;
const D = P2.draw2;
let rnd = P2.rng(77);
const between = (a, b) => a + rnd() * (b - a);
const mound = (w, h, lobes = 7, depth = 0.18) => P2.shape.mound(rnd, { w, h, lobes, depth });
const popup = (pts, paint, o = {}) => H.popup(pts, paint, o);

// ---------- printed ground: sand quay, torn shoreline, teal sea ----------
H.printGround(({ g, ppu, X, Z, rnd, washes, torn, ribbon, drifts }) => {
  washes([C.wash, C.wash, '#d3bf98', '#d8c49a']);
  ribbon((z) => seaX(z) + 3.4, 1.15, P2.rgba(C.path, 0.85), undefined, undefined, 0.25);   // the quay path along the shore
  // sea: a big torn polygon left of the shoreline
  const shore = []; for (let z = -40; z <= 28; z += 2) shore.push([seaX(z) + 0.9, z]);
  torn([...shore, [-46, 28], [-46, -40]], '#efe3c2');
  const seaPts = []; for (let z = -40; z <= 28; z += 2) seaPts.push([seaX(z), z]);
  torn([...seaPts, [-46, 28], [-46, -40]], C.sea, 'rgba(250,244,224,0.3)');
  const deepPts = []; for (let z = -40; z <= 28; z += 2) deepPts.push([seaX(z) - 7, z]);
  torn([...deepPts, [-46, 28], [-46, -40]], P2.rgba(C.seaDeep, 0.5), 'rgba(0,0,0,0)');
  for (let k = 0, n = 340; k < n; k++) {   // ripples on the water
    const z = -40 + rnd() * 68, x = seaX(z) - 1 - rnd() * 26, l = (0.5 + rnd() * 1.1) * ppu, pale = k % 3 !== 0;
    g.strokeStyle = pale ? P2.rgba(C.foam, 0.8) : P2.rgba(C.seaDeep, 0.65); g.lineWidth = (pale ? 0.11 : 0.08) * ppu;
    g.beginPath(); g.moveTo(X(x) - l / 2, Z(z)); g.quadraticCurveTo(X(x), Z(z) - 0.12 * ppu, X(x) + l / 2, Z(z)); g.stroke();
  }
  drifts((x, y) => {   // sand grit and tiny shells
    if (rnd() < 0.8) { g.fillStyle = P2.rgba(rnd() < 0.5 ? '#b39a68' : '#efe0ba', 0.6); g.beginPath(); g.ellipse(x, y, 1.6, 1.1, rnd() * 3, 0, 7); g.fill(); }
    else { g.strokeStyle = P2.rgba('#8a6f42', 0.55); g.lineWidth = 1.3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 4 - rnd() * 4); g.stroke(); }
  });
});

// ---------- pieces (all drawn for this harbour) ----------
const paintWood = (base) => (P) => { const { box, g } = P; P.fill(base); P.marks('stripe', { color: P2.shade(base, -0.35), alpha: 0.5, size: 0.1, vertical: true }); P.draw(() => { g.fillStyle = P2.rgba(P2.shade(base, -0.5), 0.8); g.fillRect(box.x0 - 1, box.y0 + box.h * 0.32, box.w + 2, box.h * 0.07); g.fillRect(box.x0 - 1, box.y0 + box.h * 0.66, box.w + 2, box.h * 0.07); }); P.innerShade(P2.shade(base, -0.55), { alpha: 0.35, blurPx: 6 }); };
const K = {
  lighthouse: () => [P2.fromDrawing((g) => {
      D.poly(g, [[-0.62, 0], [0.62, 0], [0.42, 2.6], [-0.42, 2.6]]);
      D.rect(g, -0.55, 2.6, 1.1, 0.22, 0.03);
      D.rect(g, -0.34, 2.82, 0.68, 0.62, 0.05);
      D.poly(g, [[-0.52, 3.44], [0, 4.05], [0.52, 3.44]]);
    }, { w: 1.35, h: 4.05, name: 'lighthouse' }),
    (P) => { const { box, g } = P; P.fill('#f2e4c4'); P.draw(() => {
      g.fillStyle = C.red; for (const f of [0.08, 0.38]) g.fillRect(box.x0 - 1, box.y0 + box.h * f, box.w + 2, box.h * 0.17);
      g.fillStyle = '#ffd27a'; g.fillRect(box.x0 + box.w * 0.28, box.y0 + box.h * 0.72, box.w * 0.44, box.h * 0.13);
      g.fillStyle = '#4a3424'; g.fillRect(box.x0 - 1, box.y0 + box.h * 0.63, box.w + 2, box.h * 0.05);
      g.fillStyle = C.red; g.beginPath(); g.moveTo(box.x0 + box.w * 0.06, box.y1); g.lineTo(box.x0 + box.w * 0.5, box.y1 + box.h * 0.16); g.lineTo(box.x0 + box.w * 0.94, box.y1); g.closePath(); g.fill();
    }); P.innerShade('#5a2c14', { alpha: 0.3, blurPx: 6 }); }],
  boat: (sail = '#f3e6c8', stripe = C.red) => [P2.fromDrawing((g) => {
      D.poly(g, [[-0.95, 0.34], [0.95, 0.34], [0.6, 0], [-0.6, 0]]);
      D.rect(g, -0.045, 0.32, 0.09, 1.3);
      D.poly(g, [[0.02, 0.5], [0.02, 1.58], [0.78, 0.55]]);
      D.poly(g, [[-0.02, 0.5], [-0.02, 1.4], [-0.6, 0.55]]);
    }, { w: 2.0, h: 1.65, name: 'boat' }),
    (P) => { const { box, g } = P; P.fill(sail); P.draw(() => { g.fillStyle = '#8a5a30'; g.fillRect(box.x0 - 1, box.y0 - 1, box.w + 2, box.h * 0.22 + 1); g.fillStyle = stripe; g.fillRect(box.x0 - 1, box.y0 + box.h * 0.13, box.w + 2, box.h * 0.05); }); P.innerShade('#4a2410', { alpha: 0.3, blurPx: 6 }); }],
  crate: () => [P2.fromDrawing((g) => { D.rect(g, -0.5, 0, 1.0, 0.95, 0.04); }, { w: 1.05, h: 1.0, name: 'crate' }),
    (P) => { const { box, g } = P; P.fill('#b0824e'); P.marks('stripe', { color: '#7d5527', alpha: 0.5, size: 0.12 }); P.draw(() => { g.strokeStyle = '#7d5527'; g.lineWidth = box.w * 0.07; g.beginPath(); g.moveTo(box.x0, box.y0); g.lineTo(box.x1, box.y1); g.moveTo(box.x1, box.y0); g.lineTo(box.x0, box.y1); g.stroke(); }); P.innerShade('#4a2c10', { alpha: 0.35, blurPx: 5 }); }],
  barrel: () => [P2.fromDrawing((g) => { D.rect(g, -0.34, 0, 0.68, 1.05, 0.16); }, { w: 0.75, h: 1.1, name: 'barrel' }), paintWood('#97552f')],
  rock: () => { const w = between(3.4, 5); return [P2.roughen(mound(w, w * 0.55, 4, 0.1), rnd), (P) => { P.gradient(P2.shade(C.stone, 0.12), P2.shade(C.stone, -0.16), 0.45); P.marks('dot', { color: P2.shade(C.stone, -0.4), alpha: 0.4, size: 0.035, density: 0.5 }); P.innerShade(P2.shade(C.stone, -0.55), { alpha: 0.4, blurPx: 8 }); }]; },
  bush: () => { const w = between(4, 5.4); return [P2.roughen(mound(w, w * 0.6, 8, 0.14), rnd), (P) => { P.gradient(P2.shade(C.green, 0.14), P2.shade(C.green, -0.14), 0.5); P.marks('dot', { color: P2.shade(C.green, 0.4), alpha: 0.5, size: 0.045, density: 0.7 }); P.marks('dot', { color: '#e8b4b8', alpha: 0.75, size: 0.05, density: 0.16 }); P.innerShade(P2.shade(C.green, -0.5), { alpha: 0.4, blurPx: 8 }); }]; },
  cypress: () => { const h = between(6.5, 8.5); const p = [[h * 0.16, 0]]; for (let i = 1; i < 22; i++) { const t = i / 22, x = h * 0.16 * Math.cos(t * Math.PI); p.push([x * (1 - t * 0.25), h * Math.sin(Math.min(1, t * 1.04) * Math.PI * 0.5) * (t < 0.5 ? (0.4 + t) : 1)]); } p.push([-h * 0.16, 0]); return [P2.roughen(p, rnd), (P) => { P.gradient(P2.shade(C.greenDark, 0.15), P2.shade(C.greenDark, -0.2), 0.5); P.marks('tick', { color: P2.shade(C.greenDark, 0.35), alpha: 0.4, size: 0.05, angle: 0.4 }); P.innerShade(P2.shade(C.greenDark, -0.55), { alpha: 0.45, blurPx: 7 }); }]; },
  lamp: () => [P2.fromDrawing((g) => { D.rect(g, -0.07, 0, 0.14, 2.3); D.rect(g, -0.22, 2.2, 0.44, 0.5, 0.06); D.poly(g, [[-0.3, 2.68], [0, 2.95], [0.3, 2.68]]); D.rect(g, -0.25, 0, 0.5, 0.14); }, { w: 0.7, h: 3.0, name: 'lamp' }),
    (P) => { const { box, g } = P; P.fill('#37474a'); P.draw(() => { g.fillStyle = '#ffd27a'; g.fillRect(box.x0 + box.w * 0.25, box.y0 + box.h * 0.75, box.w * 0.5, box.h * 0.12); }); P.innerShade('#10181a', { alpha: 0.4, blurPx: 4 }); }],
  tuft: () => [P2.shape.mound(rnd, { w: 3.2, h: 2.2, lobes: 8, depth: 0.42 }), (P) => { P.gradient(P2.shade('#7d8f4f', 0.12), P2.shade('#7d8f4f', -0.15), 0.5); P.marks('tick', { color: P2.shade('#7d8f4f', -0.4), alpha: 0.45, size: 0.06, angle: 0.3 }); P.innerShade(P2.shade('#7d8f4f', -0.5), { alpha: 0.35, blurPx: 6 }); }],
};

// ---------- the world ----------
const LIFE = { chimneys: [] };
const keepOut = []; const mark = (x, z, r) => keepOut.push([x, z, r]);
const free = (x, z, m = 0) => x > seaX(z) + 4.6 + m && keepOut.every(([hx, hz, r]) => Math.hypot(x - hx, z - hz) > r + m);

// lighthouse on its rocks at the shore
for (let k = 0; k < 3; k++) popup(...K.rock(), { x: -15 + (k - 1) * 2.6, z: -13 + (k % 2) * 1.4, yaw: (rnd() - 0.5) * 0.5, scale: 1.15 });
const lh = popup(...K.lighthouse(), { x: -14.5, z: -13.5, scale: 2.6, yaw: 0.15 });
H.glowing(lh.group); H.lamp(-14.5, 9.6, -13.2, 1.2, 13); H.spots.lighthouse = [-14.5, -13.5, 0, 10]; mark(-14.5, -13.5, 4.5);

// houses along the quay
const homes = [[-19, C.roofA, 71], [-8.5, C.roofB, 73], [2, C.roofC, 79]];
for (const [z, roof, seed] of homes) {
  const x = seaX(z) + 10.5;
  const dims = { w: 5.2, d: 4.0, wallH: 3.5, roofH: 2.6 };
  const node = boxHouse({ ...dims, colors: { wall: C.wall, roof, window: C.window, door: '#3f6a6e', ink: C.ink }, paper: H.paper, seed, print: H.cardOpts(x, z) });
  const h = popup(null, null, { node, height: dims.wallH + dims.roofH, x, z, yaw: -0.5, solid: 3.2 });
  if (node.userData.chimneyTop) LIFE.chimneys.push(node.userData.chimneyTop);
  H.glowing(h.group); mark(x, z, 4.4);
  // a door scene: crates and a barrel, never the same twice
  popup(...K.crate(), { x: x - 3.4, z: z + 2.6, yaw: 0.3, scale: 1.15 });
  popup(...K.barrel(), { x: x - 2.2, z: z + 3.1, scale: 1.2 });
  if (seed !== 73) popup(...K.crate(), { x: x - 3.1, z: z + 2.4, yaw: -0.2, scale: 0.8 });
}
// lamps along the quay path
for (const z of [-24, -13, -2, 9]) { const x = seaX(z) + 4.4; popup(...K.lamp(), { x, z, scale: 1.2 }); H.lamp(x, 3.4, z + 0.3, 0.5, 8); mark(x, z, 0.9); }
// boats on the water
popup(...K.boat(), { x: -21, z: -5, yaw: 0.4, scale: 1.7, sway: 0.35 });
popup(...K.boat('#e8f0e4', '#3f6a8e'), { x: -26, z: 7, yaw: -0.3, scale: 1.35, sway: 0.35 });
popup(...K.boat(), { x: -19, z: -25, yaw: 0.9, scale: 1.25, sway: 0.3 });
// shore rocks and grass
for (const z of [-30, -21, 4, 14, 20]) popup(...K.rock(), { x: seaX(z) + 2.2, z, yaw: (rnd() - 0.5) * 0.6, scale: 0.8 });
// fill: bushes, cypresses, tufts and crates on the land side
rnd = P2.rng(202);
for (let gz = -34; gz <= 22; gz += 3.4) for (let gx = -34; gx <= 42; gx += 3.4) {
  const x = gx + (rnd() - 0.5) * 2.4, z = gz + (rnd() - 0.5) * 2.4;
  if (!H.inFrame(x, z, 0.1, 3) || !free(x, z, 0.8) || rnd() < 0.42) continue;
  const k = rnd();
  if (k < 0.3) popup(...K.bush(), { x, z, yaw: (rnd() - 0.5) * 0.7, sway: 0.5 });
  else if (k < 0.48) popup(...K.cypress(), { x, z, cross: true, sway: 0.45 });
  else if (k < 0.72) popup(...K.tuft(), { x, z, yaw: (rnd() - 0.5) * 0.7, scale: 0.8 + rnd() * 0.3, sway: 0.6 });
  else if (k < 0.86) popup(...K.rock(), { x, z, yaw: (rnd() - 0.5) * 0.6, scale: 0.75 });
  else popup(...K.crate(), { x, z, yaw: (rnd() - 0.5) * 0.8, scale: 0.9 });
}
// big blurred pieces at the bottom edge sell the miniature scale
for (const [sx, dz, s, kind] of [[-1.02, 5.4, 1.9, 'cypress'], [0.42, 6.6, 1.7, 'bush'], [1.04, 7.4, 2.0, 'cypress']]) {
  const p = H.groundAt(sx, -1); if (!p) continue;
  if (kind === 'bush') popup(...K.bush(), { x: p.x, z: p.z + dz, scale: s, sway: 0.5 });
  else popup(...K.cypress(), { x: p.x, z: p.z + dz, cross: true, scale: s, sway: 0.45 });
}

// ---------- life: gulls, chimney smoke, cloud shadows ----------
if (!flags.TEST) {
  const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 9, wind: [0.8, 0.3] });
  life.flock({ size: 5, height: 3.6, colors: ['#f6f1e6', '#e9e2d4'] });
  life.puffs({ at: LIFE.chimneys, perEmitter: 3, life: 4.5, rise: 0.45, size: [0.2, 0.45], colors: ['#f3e8d2', '#ece0c8'] });
  life.cloudShadows({ count: 4 });
  life.reset(H.target);
  H.onStep((t, dt) => life.update(dt, H.target));
  H.onRestart(() => life.reset(H.target));
}

H.start();
