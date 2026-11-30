/* Writes art/moti3d/moti.glb (+ moti-palette.png): Moti (मोती), the peachick from src/moti.js, as a
   low-poly, flat-shaded 3D model in the "hello" pose (fan up, eyes open, beak shut). One mesh, one
   material, one tiny 4×4 palette texture (one texel per colour, NEAREST sampling, UVs at texel centres),
   colours taken from the fallback hexes in src/moti.js. No dependencies.
   Also writes a preview copy and viewer to dist/moti3d/ (served by the `dist` launch config).
   Run: node tools/moti3d.js
   Coordinates: SVG units / 100, y up, feet on y = 0, Moti faces +z. */
const fs = require("fs"), path = require("path"), zlib = require("zlib");
const ROOT = path.join(__dirname, "..");

/* ---------- palette (4×4 texture, one texel per swatch) ---------- */
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => hex(a).map((v, i) => Math.round(v * (1 - t) + hex(b)[i] * t));
const SW = [
  ["body", hex("#2f5fd0")], ["belly", hex("#4b7ce8")], ["wing", hex("#2853c0")], ["white", hex("#ffffff")],
  ["pupil", hex("#1b1233")], ["beak", hex("#ff8a3d")], ["beakDk", hex("#d9662a")], ["cheek", mix("#2f5fd0", "#f6407e", 0.5)],
  ["crest", hex("#22a87e")], ["fan", hex("#1f9a73")], ["fanln", hex("#168062")], ["eye1", hex("#ffc04d")],
  ["eye2", hex("#2f4fc0")], ["brow", hex("#1b2f7a")], ["marigold", hex("#ff9a1f")], ["spare", hex("#888888")],
];
const TEX = 4, UV = {};
SW.forEach(([n], i) => UV[n] = [((i % TEX) + 0.5) / TEX, (Math.floor(i / TEX) + 0.5) / TEX]);

/* ---------- vector helpers ---------- */
const add = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]);
const mul = (a, s) => a.map(v => v * s), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = a => mul(a, 1 / Math.hypot(...a));
const rotX = t => p => [p[0], p[1] * Math.cos(t) - p[2] * Math.sin(t), p[1] * Math.sin(t) + p[2] * Math.cos(t)];
const rotZ = t => p => [p[0] * Math.cos(t) - p[1] * Math.sin(t), p[0] * Math.sin(t) + p[1] * Math.cos(t), p[2]];
const rad = d => d * Math.PI / 180;

/* ---------- mesh: non-indexed, flat normals ---------- */
const P = [], N = [], T = [];
let flips = 0;
/* ref: {c: centre the face must point away from} or {d: direction the face must point along} */
function tri(a, b, c, sw, ref){
  let n = cross(sub(b, a), sub(c, a));
  if (Math.hypot(...n) < 1e-12) return;
  const out = ref.c ? sub(mul(add(add(a, b), c), 1 / 3), ref.c) : ref.d;
  if (dot(n, out) < 0){ [b, c] = [c, b]; n = mul(n, -1); flips++; }
  n = norm(n);
  for (const p of [a, b, c]){ P.push(...p); N.push(...n); T.push(...UV[sw]); }
}
const quad = (a, b, c, d, sw, ref) => { tri(a, b, c, sw, ref); tri(a, c, d, sw, ref); };

/* lat-long ellipsoid; xf maps local points (centred on 0) to world; color(localUnitPoint) → swatch */
function ellipsoid(r, segU, segV, xf, color){
  const pt = (i, j) => {
    const th = Math.PI * j / segV, ph = 2 * Math.PI * i / segU;
    return [Math.sin(th) * Math.sin(ph), Math.cos(th), Math.sin(th) * Math.cos(ph)];
  };
  const W = u => xf([u[0] * r[0], u[1] * r[1], u[2] * r[2]]), C = xf([0, 0, 0]);
  for (let j = 0; j < segV; j++) for (let i = 0; i < segU; i++){
    const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
    const m = norm(add(add(a, b), add(c, d))), sw = typeof color === "function" ? color(m) : color;
    if (j === 0) tri(W(a), W(c), W(d), sw, {c: C});
    else if (j === segV - 1) tri(W(a), W(b), W(c), sw, {c: C});
    else quad(W(a), W(b), W(c), W(d), sw, {c: C});
  }
}

/* prism along a polyline, `sides` around, flat caps */
function tube(pts, rr, sides, sw){
  const rings = pts.map((p, k) => {
    const t = norm(sub(pts[Math.min(k + 1, pts.length - 1)], pts[Math.max(k - 1, 0)]));
    const u = norm(cross(t, Math.abs(t[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0])), v = cross(t, u);
    const r = Array.isArray(rr) ? rr[k] : rr;
    return Array.from({length: sides}, (_, s) => {
      const a = 2 * Math.PI * s / sides;
      return add(p, add(mul(u, r * Math.cos(a)), mul(v, r * Math.sin(a))));
    });
  });
  for (let k = 0; k < pts.length - 1; k++){
    const c = mul(add(pts[k], pts[k + 1]), 0.5);
    for (let s = 0; s < sides; s++){
      const s2 = (s + 1) % sides;
      quad(rings[k][s], rings[k][s2], rings[k + 1][s2], rings[k + 1][s], sw, {c});
    }
  }
  for (const k of [0, pts.length - 1]){
    const inward = pts[k === 0 ? 1 : k - 1];
    for (let s = 1; s < sides - 1; s++) tri(rings[k][0], rings[k][s], rings[k][s + 1], sw, {c: inward});
  }
}

/* ---------- body: an egg, belly coloured by face ---------- */
const BC = [0, 0.62, 0], BR = [0.54, 0.54, 0.46];
const at = c => p => add(p, c);
ellipsoid(BR, 12, 8, at(BC), m => m[2] > 0.42 && m[1] < -0.12 && Math.abs(m[0]) < 0.62 ? "belly" : "body");

/* point on the true body surface in front, at world x, y */
const bodyZ = (x, y) => BR[2] * Math.sqrt(Math.max(0, 1 - (x / BR[0]) ** 2 - ((y - BC[1]) / BR[1]) ** 2));
const bodyN = (x, y) => norm([x / BR[0] ** 2, (y - BC[1]) / BR[1] ** 2, bodyZ(x, y) / BR[2] ** 2]);

/* decal on the face: an n-gon outline (world x,y) fanned from its centre, lifted along z off `surf` */
function decal(outline, centre, surf, lift, sw, dome = 0, tuck = 0.012){
  const R = Math.max(...outline.map(p => Math.hypot(p[0] - centre[0], p[1] - centre[1])));
  const P3 = ([x, y], extra) => [x, y, surf(x, y) + lift + extra];
  const mid = outline.map(p => [(p[0] + centre[0]) / 2, (p[1] + centre[1]) / 2]);
  const c3 = P3(centre, dome), d = bodyN(centre[0], centre[1]);
  const prof = p => dome * (1 - (Math.hypot(p[0] - centre[0], p[1] - centre[1]) / R) ** 2);
  for (let i = 0; i < outline.length; i++){
    const j = (i + 1) % outline.length;
    const o1 = P3(outline[i], -tuck), o2 = P3(outline[j], -tuck);   // rim tucked into the surface below
    if (!dome){ tri(c3, o1, o2, sw, {d}); continue; }
    const m1 = P3(mid[i], prof(mid[i])), m2 = P3(mid[j], prof(mid[j]));
    tri(c3, m1, m2, sw, {d}); quad(m1, o1, o2, m2, sw, {d});
  }
}
const ellipse = (cx, cy, rx, ry, n, rot = 0) => Array.from({length: n}, (_, i) => {
  const a = 2 * Math.PI * i / n, x = rx * Math.cos(a), y = ry * Math.sin(a);
  return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)];
});

/* eye patches (domed white), pupils with a highlight, cheeks */
const EYE_DOME = 0.035;
for (const s of [-1, 1]){
  const ex = 0.19 * s, ey = 0.68, rx = 0.15, ry = 0.13;
  decal(ellipse(ex, ey, rx, ry, 10), [ex, ey], bodyZ, 0.004, "white", EYE_DOME);
  const patch = (x, y) => bodyZ(x, y) + EYE_DOME * Math.max(0, 1 - ((x - ex) / rx) ** 2 - ((y - ey) / ry) ** 2);
  const px = 0.18 * s, py = 0.68;
  decal(ellipse(px, py, 0.095, 0.095, 8), [px, py], patch, 0.016, "pupil", 0, 0);
  decal(ellipse(px + 0.045, py + 0.045, 0.032, 0.032, 6), [px + 0.045, py + 0.045], patch, 0.026, "white", 0, 0);
  decal(ellipse(0.34 * s, 0.50, 0.07, 0.05, 8), [0.34 * s, 0.50], bodyZ, 0.006, "cheek");
}

/* beak (shut): a small pyramid, tip forward and down */
{
  const z0 = bodyZ(0, 0.54) - 0.02, top = [0, 0.575, z0], l = [-0.065, 0.565, z0], r = [0.065, 0.565, z0];
  const bot = [0, 0.46, z0 - 0.01], tip = [0, 0.50, z0 + 0.11], c = [0, 0.53, z0 + 0.02];
  tri(top, l, tip, "beak", {c}); tri(top, r, tip, "beak", {c});
  tri(l, bot, tip, "beakDk", {c}); tri(r, bot, tip, "beakDk", {c});
  tri(top, l, bot, "beak", {c}); tri(top, r, bot, "beak", {c});
}

/* wings: flattened ellipsoids on the sides, top leaning out like the SVG crescents */
for (const s of [-1, 1]){
  const xf = p => add(rotZ(rad(-24 * s))(rotX(rad(-8))(p)), [0.455 * s, 0.42, 0.0]);
  ellipsoid([0.075, 0.29, 0.21], 8, 6, xf, "wing");
}

/* crest: three stalks with green tips */
for (const [tx, ty, ang] of [[-0.13, 1.35, 35], [0, 1.41, 0], [0.13, 1.35, -35]]){
  const base = [0, 1.11, -0.02], tip = [tx * 0.92, ty - 0.03, -0.05];
  const midp = [tx * 0.35, (base[1] + tip[1]) / 2 + 0.02, -0.04];
  tube([base, midp, tip], 0.014, 4, "wing");
  ellipsoid([0.038, 0.058, 0.03], 6, 4, p => add(rotZ(rad(ang))(p), [tx, ty, -0.05]), "crest");
}

/* legs and feet: three toes on the ground, poking out in front */
for (const s of [-1, 1]){
  const x = 0.14 * s, ankle = [x, 0.05, 0.16];
  tube([[x, 0.16, 0.10], ankle], 0.022, 4, "beak");
  for (const [dx, dz] of [[-0.075, 0.12], [0, 0.15], [0.075, 0.12]])
    tube([ankle, [x + dx, 0.018, 0.16 + dz]], [0.02, 0.014], 4, "beak");
}

/* ---------- the fan: 11 feathers behind the body, cupped forward, built in SVG coords round the hub ---------- */
const HUB = [0, 0.56];
const pol = (a, r) => [r * Math.sin(rad(a)), -r * Math.cos(rad(a))];         // SVG units, y down, a from up, clockwise
const F = ([X, Y], lift = 0) => {                                           // fan plane (SVG units) → world
  const x = X / 100, y = HUB[1] - Y / 100, r = Math.hypot(X, Y) / 100;
  return [x, y, -0.5 + 0.22 * r + lift];
};
const FAN_D = [0, 0.15, 1];
const ANG = [-90, -72, -54, -36, -18, 0, 18, 36, 54, 72, 90], INNER = [-81, -63, -45, -27, -9, 9, 27, 45, 63, 81];
for (const a of ANG) for (const h of [-1, 1]){
  const e = a + 9 * h;
  tri(F([0, 0]), F(pol(a, 60)), F(pol(e, 60)), "fan", {d: FAN_D});
  quad(F(pol(e, 60)), F(pol(a, 60)), F(pol(a, 110)), F(pol(e, 104)), "fan", {d: FAN_D});
}
/* spokes: thin dark strips along each feather's quill */
for (const a of ANG){
  const w = 0.9, l1 = 44, l2 = 104;
  quad(F(add2(pol(a, l1), pol(a + 90, w)), 0.006), F(add2(pol(a, l1), pol(a - 90, w)), 0.006),
       F(add2(pol(a, l2), pol(a - 90, w)), 0.006), F(add2(pol(a, l2), pol(a + 90, w)), 0.006), "fanln", {d: FAN_D});
}
function add2(a, b){ return [a[0] + b[0], a[1] + b[1]]; }
/* eyespots: the SVG's teardrop (round end outward), gold with a blue centre */
const SPOT = [[0, -12], [6.5, -10.5], [9.8, -5], [10, 2], [7, 8.5], [0, 14], [-7, 8.5], [-10, 2], [-9.8, -5], [-6.5, -10.5]];
function eyespot(a, R, s){
  const place = ([lx, ly]) => {                                            // translate(0 -R) scale(s), then rotate(a)
    const x = lx * s, y = ly * s - R, c = Math.cos(rad(a)), si = Math.sin(rad(a));
    return [x * c - y * si, x * si + y * c];
  };
  for (const [shape, sw, lift] of [[SPOT, "eye1", 0.012], [SPOT.map(([x, y]) => [x * 0.6, y * 0.6 + 1.5]), "eye2", 0.02]]){
    const pts = shape.map(place), c = place([0, 1]);
    for (let i = 0; i < pts.length; i++) tri(F(c, lift), F(pts[i], lift), F(pts[(i + 1) % pts.length], lift), sw, {d: FAN_D});
  }
}
INNER.forEach(a => eyespot(a, 62, 0.72));
ANG.forEach(a => eyespot(a, 95, 1));

/* ---------- write PNG + GLB ---------- */
function png(w, h, px){
  const crcT = Array.from({length: 256}, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = b => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]);
    const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) px[y * w + x].forEach((v, i) => raw[y * (w * 3 + 1) + 1 + x * 3 + i] = v);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}
const pal = png(TEX, TEX, SW.map(s => s[1]));

const pad4 = (b, fill) => b.length % 4 ? Buffer.concat([b, Buffer.alloc(4 - b.length % 4, fill)]) : b;
const f32 = a => Buffer.from(new Float32Array(a).buffer);
const views = [f32(P), f32(N), f32(T), pal];
let off = 0; const bvs = [], bins = [];
views.forEach((b, i) => { bvs.push({buffer: 0, byteOffset: off, byteLength: b.length, ...(i < 3 ? {target: 34962} : {})}); const pb = pad4(b, 0); bins.push(pb); off += pb.length; });
const P32 = new Float32Array(P), count = P.length / 3;   // bounds from the stored float32 values
const mn = [0, 1, 2].map(k => Math.min(...P32.filter((_, i) => i % 3 === k))), mx = [0, 1, 2].map(k => Math.max(...P32.filter((_, i) => i % 3 === k)));
const gltf = {
  asset: {version: "2.0", generator: "tools/moti3d.js"},
  scene: 0, scenes: [{nodes: [0]}], nodes: [{name: "Moti", mesh: 0}],
  meshes: [{name: "Moti", primitives: [{attributes: {POSITION: 0, NORMAL: 1, TEXCOORD_0: 2}, material: 0, mode: 4}]}],
  materials: [{name: "moti-palette", doubleSided: true,
    pbrMetallicRoughness: {baseColorTexture: {index: 0}, metallicFactor: 0, roughnessFactor: 1}}],
  textures: [{sampler: 0, source: 0}], images: [{name: "moti-palette", bufferView: 3, mimeType: "image/png"}],
  samplers: [{magFilter: 9728, minFilter: 9728, wrapS: 33071, wrapT: 33071}],
  accessors: [
    {bufferView: 0, componentType: 5126, count, type: "VEC3", min: mn, max: mx},
    {bufferView: 1, componentType: 5126, count, type: "VEC3"},
    {bufferView: 2, componentType: 5126, count, type: "VEC2"}],
  bufferViews: bvs, buffers: [{byteLength: off}],
};
const json = pad4(Buffer.from(JSON.stringify(gltf)), 0x20), bin = Buffer.concat(bins);
const head = Buffer.alloc(12); head.write("glTF", 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(12 + 8 + json.length + 8 + bin.length, 8);
const ch = (len, type) => { const b = Buffer.alloc(8); b.writeUInt32LE(len, 0); b.write(type, 4); return b; };
const glb = Buffer.concat([head, ch(json.length, "JSON"), json, ch(bin.length, "BIN\0"), bin]);

const out = path.join(ROOT, "art", "moti3d"), prev = path.join(ROOT, "dist", "moti3d");
fs.mkdirSync(out, {recursive: true}); fs.mkdirSync(prev, {recursive: true});
fs.writeFileSync(path.join(out, "moti.glb"), glb);
fs.writeFileSync(path.join(out, "moti-palette.png"), pal);
fs.writeFileSync(path.join(prev, "moti.glb"), glb);
fs.copyFileSync(path.join(__dirname, "moti3d-viewer.html"), path.join(prev, "index.html"));
console.log(`moti.glb: ${count / 3} triangles, ${glb.length} bytes, ${TEX}×${TEX} texture; bounds ${mn.map(v => v.toFixed(2))} → ${mx.map(v => v.toFixed(2))}; ${flips} faces re-wound outward`);
