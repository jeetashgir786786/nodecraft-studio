// NodeCraft Studio: the self-assembling board on the home page.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const W = 6.4, H = 4.2, S = 320, TH = 0.07;
const px = (x) => (x + W / 2) * S, py = (z) => (z + H / 2) * S;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => 1 - Math.pow(1 - t, 3);
const back = (t) => { const c = 1.4; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

// Trace centre lines in board units. n = parallel tracks, p = pitch.
const BUSES = [
  { pts: [[0.62, -0.28], [1.05, -0.28], [1.4, -0.63], [1.84, -0.63]], n: 7, p: 0.085 },
  { pts: [[0.62, 0.3], [1.0, 0.3], [1.5, 0.8], [1.5, 1.35], [1.9, 1.75], [2.75, 1.75]], n: 4, p: 0.09 },
  { pts: [[-0.5, -0.2], [-1.0, -0.2], [-1.3, -0.5], [-2.65, -0.5]], n: 2, p: 0.08 },
  { pts: [[-0.2, -0.6], [-0.2, -1.0], [-0.55, -1.35], [-0.55, -1.82]], n: 6, p: 0.1 },
  { pts: [[0.25, 0.65], [0.25, 1.05], [0.0, 1.3], [-1.0, 1.3], [-1.3, 1.6], [-1.6, 1.6]], n: 5, p: 0.085 },
  { pts: [[-0.5, 0.3], [-0.95, 0.3], [-1.25, 0.6], [-1.7, 0.6]], n: 3, p: 0.1 },
  { pts: [[0.35, -0.6], [0.35, -1.1], [0.85, -1.6], [1.75, -1.6]], n: 3, p: 0.09 },
];
const POWER = [
  [[-2.7, -0.15], [-2.3, -0.15], [-2.0, 0.15], [-2.0, 0.7]],
  [[-1.85, 1.15], [-1.4, 1.15], [-1.1, 0.85], [-0.7, 0.85]],
  [[-2.75, 1.35], [-2.3, 1.35]],
  [[2.95, 1.0], [2.95, 0.6], [2.6, 0.25]],
];
function offset(pts, d) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[Math.min(pts.length - 1, i + 1)];
    let n1 = [-(b[1] - a[1]), b[0] - a[0]], n2 = [-(c[1] - b[1]), c[0] - b[0]];
    const l = (v) => Math.hypot(v[0], v[1]) || 0;
    if (!l(n1)) n1 = n2; if (!l(n2)) n2 = n1;
    n1 = [n1[0] / l(n1), n1[1] / l(n1)]; n2 = [n2[0] / l(n2), n2[1] / l(n2)];
    const m = [n1[0] + n2[0], n1[1] + n2[1]], k = 2 / (m[0] * m[0] + m[1] * m[1]);
    out.push([b[0] + m[0] * d * k, b[1] + m[1] * d * k]);
  }
  return out;
}
const TRACKS = BUSES.flatMap((b) => Array.from({ length: b.n }, (_, i) => offset(b.pts, (i - (b.n - 1) / 2) * b.p)));

const HOLES = [[-2.9, -1.8], [2.9, -1.8], [-2.9, 1.8], [2.9, 1.8]];
// passives: x, z, rot, kind
const PASSIVES = [];
(() => {
  const add = (x, z, r = 0, k = 0) => PASSIVES.push([x, z, r, k]);
  for (let i = 0; i < 4; i++) { add(-0.42 + i * 0.28, 0.95, 1, i % 2); }
  for (let i = 0; i < 3; i++) add(0.95, -0.9 + i * 0.16 - 0.1, 0, 1);
  for (let i = 0; i < 5; i++) add(-1.62 + i * 0.17, -0.95, 1, i % 2);
  for (let i = 0; i < 4; i++) add(-1.05, -1.3 - i * 0.14, 0, 0);
  for (let i = 0; i < 6; i++) add(0.65 + i * 0.2, 1.62, 1, i % 2);
  for (let i = 0; i < 4; i++) add(-2.55 + i * 0.18, 0.35, 1, 1);
  for (let i = 0; i < 3; i++) add(0.8 + i * 0.22, 1.12, 1, 0);
  for (let i = 0; i < 3; i++) add(2.0 + i * 0.2, 0.62, 1, i % 2);
  for (let i = 0; i < 4; i++) add(-2.2 + i * 0.18, -1.32, 1, 1);
})();

function canvas(draw, w = W * S, h = H * S) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const path = (g, pts) => { g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(px(x), py(z)) : g.moveTo(px(x), py(z)))); };

function drawTop(g, w, h) {
  g.fillStyle = '#06562f'; g.fillRect(0, 0, w, h);
  // ground pour hatch
  g.strokeStyle = 'rgba(255,255,255,.035)'; g.lineWidth = 2;
  for (let i = -h; i < w; i += 13) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); }
  g.lineJoin = g.lineCap = 'round';
  const tr = (pts, lw) => { path(g, pts); g.strokeStyle = '#033f21'; g.lineWidth = lw + 9; g.stroke(); path(g, pts); g.strokeStyle = '#1c8f58'; g.lineWidth = lw; g.stroke(); };
  POWER.forEach((p) => tr(p, 34)); TRACKS.forEach((p) => tr(p, 9));
  // vias
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 130; i++) {
    const x = rnd() * w, y = rnd() * h;
    g.fillStyle = '#c9a24a'; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); g.fillStyle = '#063d25'; g.beginPath(); g.arc(x, y, 2.8, 0, 7); g.fill();
  }
  TRACKS.forEach((t) => { const e = t[t.length - 1]; g.fillStyle = '#e3bb5c'; g.beginPath(); g.arc(px(e[0]), py(e[1]), 10, 0, 7); g.fill(); });
  // pads
  g.fillStyle = '#e3bb5c';
  PASSIVES.forEach(([x, z, r]) => { for (const s of [-1, 1]) { const dx = r ? 0 : s * 0.06, dz = r ? s * 0.06 : 0; g.fillRect(px(x + dx) - 14, py(z + dz) - 14, 28, 28); } });
  for (let i = 0; i < 16; i++) { const o = -0.375 + i * 0.05; for (const s of [-1, 1]) { g.fillRect(px(0.06 + s * 0.6) - 20, py(0.02 + o) - 4, 40, 8); g.fillRect(px(0.06 + o) - 4, py(0.02 + s * 0.6) - 20, 8, 40); } }
  HOLES.forEach(([x, z]) => { g.beginPath(); g.arc(px(x), py(z), 46, 0, 7); g.fill(); });
  // silkscreen
  g.strokeStyle = g.fillStyle = '#f4fbf6'; g.lineWidth = 4;
  const box = (x, z, bw, bh) => g.strokeRect(px(x - bw / 2), py(z - bh / 2), bw * S, bh * S);
  box(0.06, 0.02, 1.02, 1.02); box(-1.95, 0.95, 0.72, 0.72); box(2.35, -0.63, 1.18, 1.5); box(-0.55, -1.86, 1.42, 0.26); box(2.1, 1.72, 1.36, 0.5);
  g.font = '600 24px Archivo, Arial, sans-serif';
  [['U1', -0.6, -0.5], ['U2', 1.62, -1.45], ['L1', -2.5, 0.72], ['J1', -2.5, -0.72], ['J2', -1.42, -1.62], ['J3', 1.3, 1.45], ['Y1', 0.75, 0.82], ['5V', -2.2, 1.2], ['3V3', -1.35, 1.08], ['GND', 2.5, 0.2]].forEach(([t, x, z]) => g.fillText(t, px(x), py(z)));
  g.font = '800 66px Archivo, Arial, sans-serif'; g.fillText('NodeCraft Studio', px(-2.45), py(1.9));
  g.font = '500 25px Archivo, Arial, sans-serif'; g.fillText('NC-01  rev A', px(-0.45), py(1.9));
}
function drawLogic(g, w, h) {
  g.fillStyle = '#12302a'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 2; for (let x = 0; x < w; x += 80) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  const names = ['CLK', 'SDA', 'SCL', 'TX', 'RX', 'PWM', 'EN', 'INT']; let s = 11; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  g.font = '700 44px Archivo, Arial, sans-serif'; g.lineJoin = 'miter';
  names.forEach((n, k) => {
    const y0 = 150 + k * ((h - 190) / 8), a = 74; g.fillStyle = '#cfe6dc'; g.fillText(n, 90, y0 - 18);
    g.beginPath(); let x = 260, v = 0; g.moveTo(x, y0);
    while (x < w - 100) { const d = k === 0 ? 40 : k === 5 ? (v ? 90 : 30) : 30 + Math.floor(r() * 5) * 30; x += d; g.lineTo(x, y0 - v * a); v = 1 - v; g.lineTo(x, y0 - v * a); }
    g.strokeStyle = k % 3 === 1 ? '#ffc24b' : '#ff8a4c'; g.lineWidth = 8; g.stroke();
  });
}
function drawWaves(g, w, h) {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#d5dfe6'; g.lineWidth = 3;
  for (let x = 128; x < w; x += 128) { g.beginPath(); g.moveTo(x, 70); g.lineTo(x, h - 70); g.stroke(); }
  for (let y = 70; y < h; y += 120.4) { g.beginPath(); g.moveTo(70, y); g.lineTo(w - 70, y); g.stroke(); }
  g.strokeStyle = '#33423b'; g.lineWidth = 7; g.strokeRect(70, 70, w - 140, h - 140);
  const C = ['#0072BD', '#D95319', '#EDB120'];
  C.forEach((c, k) => { g.beginPath(); for (let x = 70; x <= w - 70; x += 4) { const t = (x - 70) / (w - 140); const y = h * 0.34 - Math.sin(t * 22 + (k * 2 * Math.PI) / 3) * 220 * (1 - Math.exp(-t * 7)); x === 70 ? g.moveTo(x, y) : g.lineTo(x, y); } g.strokeStyle = c; g.lineWidth = 13; g.stroke(); });
  g.beginPath(); for (let x = 70; x <= w - 70; x += 4) { const t = (x - 70) / (w - 140) * 9; const y = h * 0.93 - 360 * (1 - Math.exp(-t * 0.9) * Math.cos(t * 4)); x === 70 ? g.moveTo(x, y) : g.lineTo(x, y); } g.strokeStyle = '#7E2F8E'; g.lineWidth = 13; g.stroke();
}
function drawMesh(g, w, h) {
  const nx = 22, ny = 15; let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; const P = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const e = i === 0 || j === 0 || i === nx || j === ny ? 0 : 0.55; P.push([(i + (r() - 0.5) * e) * (w / nx), (j + (r() - 0.5) * e) * (h / ny)]); }
  const ramp = ['#3b2a8c', '#0072BD', '#2bb3a3', '#9bcf4c', '#EDB120', '#E5632A'].map((c) => new THREE.Color(c));
  const col = (x, y) => { const d = Math.exp(-(((x - w * 0.36) / 420) ** 2 + ((y - h * 0.45) / 330) ** 2)) + 0.75 * Math.exp(-(((x - w * 0.78) / 270) ** 2 + ((y - h * 0.62) / 260) ** 2)); const v = clamp(d) * 4.99, k = Math.floor(v); return '#' + ramp[k].clone().lerp(ramp[k + 1], v - k).getHexString(THREE.SRGBColorSpace); };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = P[j * (nx + 1) + i], b = P[j * (nx + 1) + i + 1], c = P[(j + 1) * (nx + 1) + i], d = P[(j + 1) * (nx + 1) + i + 1]; for (const t of [[a, b, c], [b, d, c]]) { g.beginPath(); t.forEach((p, q) => (q ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fillStyle = col((t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3); g.fill(); g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2.5; g.stroke(); } }
}

function slab() {
  const r = 0.22, s = new THREE.Shape(), x = -W / 2, y = -H / 2;
  s.moveTo(x + r, y); s.lineTo(x + W - r, y); s.absarc(x + W - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + W, y + H - r); s.absarc(x + W - r, y + H - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + H); s.absarc(x + r, y + H - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  HOLES.forEach(([hx, hz]) => { const p = new THREE.Path(); p.absarc(hx, -hz, 0.085, 0, Math.PI * 2, true); s.holes.push(p); });
  const g = new THREE.ExtrudeGeometry(s, { depth: TH, bevelEnabled: false, curveSegments: 10 });
  const uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) + W / 2) / W, (p.getY(i) + H / 2) / H);
  g.rotateX(-Math.PI / 2); return g;
}

export function createBoard(host, { onReady } = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.9;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.5;
  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 60); cam.position.set(0, 7.6, 9.4); cam.lookAt(0, 0, 0);
  const sun = new THREE.DirectionalLight('#fff6e6', 2.5); sun.position.set(-4, 9, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 24 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5; scene.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.16, color: '#06301f' })); floor.rotation.x = -Math.PI / 2; floor.position.y = -1.7; floor.receiveShadow = true; scene.add(floor);

  const root = new THREE.Group(); scene.add(root);
  const std = (color, roughness = 0.55, metalness = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const geo = slab();
  const layers = [[drawTop, '#0a5a39', 0.42], [drawLogic, '#ff8a4c', 0.5], [drawWaves, '#c5d3dc', 0.6], [drawMesh, '#7E2F8E', 0.5]].map(([fn, edge, ro]) => {
    const g = new THREE.Group(); const m = new THREE.Mesh(geo, [std('#fff', ro, 0.05, { map: canvas(fn) }), std(edge, 0.6)]); m.castShadow = m.receiveShadow = true; g.add(m); root.add(g); return g;
  });
  // parts sit on layer 0
  const parts = []; const top = layers[0];
  const M = { black: std('#191d1b', 0.5), dark: std('#2b302d', 0.65), metal: std('#cdd4d1', 0.25, 0.95), gold: std('#d9a93f', 0.3, 0.9), white: std('#f2f2ec', 0.6), green: std('#2aa566', 0.5), tan: std('#b9885a', 0.55), blue: std('#1f62b5', 0.45) };
  const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
  const box = (w, h, d, r = 0.02) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, h / 2.1));
  const part = (x, z, kids, drop = 2.6) => { const g = new THREE.Group(); kids.forEach((k) => g.add(k)); g.position.set(x, TH, z); g.userData = { x, z, drop }; top.add(g); parts.push(g); return g; };
  const label = (lines, w = 256, bg = '#191d1b') => new THREE.MeshStandardMaterial({ roughness: 0.5, map: canvas((g, a, b) => { g.fillStyle = bg; g.fillRect(0, 0, a, b); g.fillStyle = '#c9d4ce'; g.font = `700 ${a / 8.5}px Archivo, Arial, sans-serif`; lines.forEach((l, i) => g.fillText(l, a * 0.12, b * 0.42 + i * a * 0.16)); g.beginPath(); g.arc(a * 0.14, b * 0.14, a * 0.035, 0, 7); g.fill(); }, w, w) });
  const decal = (mat, w, d, y) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat); o.rotation.x = -Math.PI / 2; o.position.y = y; o.receiveShadow = true; return o; };
  // MCU
  { const pins = new THREE.InstancedMesh(box(0.14, 0.02, 0.026, 0.005), M.metal, 64), d = new THREE.Object3D(); let n = 0; for (let s = 0; s < 4; s++) for (let i = 0; i < 16; i++) { const o = -0.375 + i * 0.05, a = (s * Math.PI) / 2; d.position.set(Math.cos(a) * 0.57 - Math.sin(a) * o, 0.02, Math.sin(a) * 0.57 + Math.cos(a) * o); d.rotation.y = -a; d.updateMatrix(); pins.setMatrixAt(n++, d.matrix); } pins.castShadow = true;
    part(0.06, 0.02, [mesh(box(1.02, 0.13, 1.02), M.black, 0, 0.09, 0), decal(label(['NodeCraft', 'NC-STM32', '2612']), 0.96, 0.96, 0.158), pins], 3.4); }
  // radio module
  { const ant = canvas((g, a, b) => { g.fillStyle = '#12211a'; g.fillRect(0, 0, a, b); g.strokeStyle = '#e3bb5c'; g.lineWidth = 12; g.beginPath(); g.moveTo(20, b - 8); let x = 20; for (let i = 0; i < 6; i++) { g.lineTo(x, 16); x += 38; g.lineTo(x, 16); g.lineTo(x, b - 30); x += 1; } g.stroke(); }, 256, 80);
    part(2.35, -0.72, [mesh(box(1.1, 0.06, 1.62, 0.01), M.dark, 0, 0.03, 0), mesh(box(0.94, 0.15, 1.1), M.metal, 0, 0.12, 0.17), decal(new THREE.MeshStandardMaterial({ map: ant, roughness: 0.5 }), 1.0, 0.36, 0.064).translateY(0.6)], 3.2); }
  // USB-C
  { const g = new THREE.CapsuleGeometry(0.11, 0.26, 6, 14); g.rotateX(Math.PI / 2); const shell = mesh(g, M.metal, 0, 0.12, 0); shell.scale.set(1, 1, 1); const body = mesh(box(0.56, 0.23, 0.5, 0.1), M.metal, 0, 0.12, 0); part(-2.98, -0.32, [body, mesh(box(0.02, 0.12, 0.34, 0.01), M.black, -0.28, 0.12, 0)]); }
  // inductor, caps, regulator
  part(-1.95, 0.95, [mesh(box(0.66, 0.34, 0.66, 0.06), M.dark, 0, 0.18, 0), decal(label(['4R7'], 128, '#2b302d'), 0.5, 0.5, 0.352)]);
  [[-2.72, 1.12], [-2.72, 0.72]].forEach(([x, z]) => part(x, z, [mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.36, 28), M.metal, 0, 0.22, 0), mesh(box(0.36, 0.05, 0.36, 0.01), M.black, 0, 0.03, 0), mesh(new THREE.CylinderGeometry(0.171, 0.171, 0.365, 28, 1, false, 0, 1.6), M.dark, 0, 0.222, 0)]));
  part(-1.28, 0.62, [mesh(box(0.34, 0.11, 0.42), M.black, 0, 0.07, 0), mesh(box(0.5, 0.02, 0.34, 0.005), M.metal, 0, 0.02, 0)]);
  // pin header
  { const k = [mesh(box(1.34, 0.12, 0.17), M.black, 0, 0.06, 0)]; for (let i = 0; i < 10; i++) k.push(mesh(box(0.035, 0.42, 0.035, 0.005), M.gold, -0.585 + i * 0.13, 0.22, 0)); part(-0.55, -1.86, k); }
  // terminal block
  { const k = [mesh(box(1.28, 0.36, 0.4, 0.03), M.green, 0, 0.19, 0)]; for (let i = 0; i < 4; i++) { k.push(mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.02, 18), M.metal, -0.465 + i * 0.31, 0.375, -0.02)); k.push(mesh(box(0.2, 0.16, 0.02, 0.005), M.black, -0.465 + i * 0.31, 0.15, 0.2)); } part(2.1, 1.72, k); }
  // crystal and relay
  part(1.0, 0.72, [mesh(box(0.2, 0.1, 0.36, 0.05), M.metal, 0, 0.06, 0)]);
  part(1.75, -1.62, [mesh(box(0.3, 0.1, 0.3), M.black, 0, 0.06, 0)]);
  // LEDs
  const leds = ['#59ff9c', '#ffb13b', '#4fb4ff'].map((c, i) => { const m = std(c, 0.4, 0, { emissive: c, emissiveIntensity: 1.2 }); part(2.95, 0.35 + i * 0.22, [mesh(box(0.13, 0.07, 0.09, 0.01), m, 0, 0.045, 0)]); return m; });
  // passives (instanced, animated as a sweep)
  const pb = new THREE.InstancedMesh(box(0.1, 0.07, 0.085, 0.008), std('#ffffff', 0.55), PASSIVES.length), pe = new THREE.InstancedMesh(box(0.165, 0.066, 0.08, 0.008), M.metal, PASSIVES.length);
  PASSIVES.forEach((p, i) => pb.setColorAt(i, new THREE.Color(p[3] ? '#1c201e' : '#b98a5c'))); pb.castShadow = pe.castShadow = true; pb.frustumCulled = pe.frustumCulled = false; top.add(pe, pb);
  // signal pulses
  const pulseTracks = TRACKS.filter((_, i) => i % 2 === 0).map((t) => { const c = new THREE.CurvePath(); for (let i = 1; i < t.length; i++) c.add(new THREE.LineCurve3(new THREE.Vector3(t[i - 1][0], TH + 0.012, t[i - 1][1]), new THREE.Vector3(t[i][0], TH + 0.012, t[i][1]))); return c; });
  const TAIL = 7, pulses = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshBasicMaterial({ color: '#fff1a8', toneMapped: false }), pulseTracks.length * TAIL); pulses.frustumCulled = false; top.add(pulses);

  const state = { a: 0, explode: 0, focus: -1, x: 0, y: 0, scale: 1, spin: 0, power: 0 };
  const cur = { mx: 0, my: 0, f: [0, 0, 0, 0] }; let mx = 0, my = 0;
  addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
  const O = new THREE.Object3D(), v = new THREE.Vector3(), GAP = 0.98;
  function pose(t) {
    cur.mx += (mx - cur.mx) * 0.07; cur.my += (my - cur.my) * 0.07;
    const a = state.a, e = state.explode;
    const lift = [0, 1, 2, 3].map((i) => { let k = 0; for (let j = i + 1; j < 4; j++) k += cur.f[j]; return k * 0.55; });
    layers.forEach((g, i) => {
      const q = ease(clamp(a * 2.6 - (3 - i) * 0.28)); // bottom layer lands first
      const f = (cur.f[i] += ((state.focus === i ? e : 0) - cur.f[i]) * 0.09);
      g.position.y = lerp((3 - i) * TH, (1.5 - i) * GAP, e) + lift[i] + (1 - q) * (3 + (3 - i) * 0.5);
      g.position.x = f * -0.35; g.position.z = f * (i ? 1.75 : 0.4) - lift[i] * 0.9 + (1 - q) * (i % 2 ? 1.5 : -1.5);
      g.rotation.y = (1 - q) * (i % 2 ? -1.1 : 1.1); g.rotation.x = f * (i ? 0.2 : 0.06);
      g.scale.setScalar(Math.max(0.001, lerp(0.5, 1, q))); g.visible = q > 0.01;
    });
    parts.forEach((p, i) => { const q = clamp((a - 0.46 - (i / parts.length) * 0.34) / 0.16), b = back(q); p.visible = q > 0; p.position.y = TH + (1 - b) * p.userData.drop; p.rotation.y = (1 - ease(q)) * 1.4; });
    PASSIVES.forEach((p, i) => { const q = clamp((a - 0.6 - (i / PASSIVES.length) * 0.26) / 0.12); O.position.set(p[0], TH + 0.036 + (1 - ease(q)) * 1.5, p[1]); O.rotation.set(0, p[2] ? Math.PI / 2 : 0, 0); O.scale.setScalar(q > 0 ? 1 : 0.0001); O.updateMatrix(); pb.setMatrixAt(i, O.matrix); pe.setMatrixAt(i, O.matrix); });
    pb.instanceMatrix.needsUpdate = pe.instanceMatrix.needsUpdate = true;
    const on = clamp((a - 0.95) / 0.05); O.rotation.set(0, 0, 0);
    pulseTracks.forEach((c, i) => { const base = (t * 0.42 + i * 0.37) % 1.5; for (let k = 0; k < TAIL; k++) { const u = base - k * 0.018; const ok = on > 0 && u > 0 && u < 1; if (ok) c.getPoint(u, v); O.position.copy(v); O.scale.setScalar(ok ? 1 - k / TAIL : 0.0001); O.updateMatrix(); pulses.setMatrixAt(i * TAIL + k, O.matrix); } });
    pulses.instanceMatrix.needsUpdate = true;
    leds.forEach((m, i) => (m.emissiveIntensity = on * (0.9 + 1.6 * Math.max(0, Math.sin(t * 3 + i * 2)))));
    root.position.set(state.x, state.y + Math.sin(t * 0.8) * 0.05 * on, 0); root.scale.setScalar(state.scale);
    root.rotation.set(cur.my * 0.28, -0.42 + cur.mx * 0.5 + state.spin, cur.mx * -0.06);
    floor.position.y = state.y - lerp(0.55, 2.2, e) * state.scale;
  }
  function size() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
  new ResizeObserver(size).observe(host); size();
  let run = true, seen = true, raf = 0; const t0 = performance.now();
  const frame = () => { raf = 0; pose((performance.now() - t0) / 1000); renderer.render(scene, cam); if (run && seen) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && run && !raf) frame(); }, { rootMargin: '80px' }).observe(host);
  const kick = () => { if (!raf && seen) raf = requestAnimationFrame(frame); };
  document.addEventListener('visibilitychange', () => { run = !document.hidden && !state.still; kick(); });
  renderer.compile(scene, cam); kick(); onReady?.();
  return { state, kick, still() { state.still = true; run = false; cur.f = [0, 0, 0, 0]; kick(); }, renderAt(t) { run = false; cur.f = cur.f.map((_, i) => (state.focus === i ? state.explode : 0)); pose(t); renderer.render(scene, cam); } };
}
