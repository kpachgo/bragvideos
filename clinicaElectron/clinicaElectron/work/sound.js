// Synthesizes music + SFX as one mix -> audio.wav (44.1kHz stereo 16-bit). Times come from edl.js + rec/events.json.
// node sound.js [work dir]: without it uses this folder. clinicaElectron-Agenda reuses it with its own work/.
const fs = require('fs');
const DIR = process.argv[2] ? require('path').resolve(process.argv[2]) : __dirname;
const { vidAt, OUTRO, DUR, GANCHO = 3.7 } = require(DIR + '/edl.js'); // GANCHO: groove starts when the hook ends
const SR = 44100, N = SR * DUR;
const dry = [new Float32Array(N), new Float32Array(N)];
const wet = new Float32Array(N); // mono reverb send
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

function add(t0, len, fn, gain, pan = 0, send = 0) {
  const s0 = Math.floor(t0 * SR), n = Math.floor(len * SR);
  const gl = gain * Math.cos((pan + 1) * Math.PI / 4), gr = gain * Math.sin((pan + 1) * Math.PI / 4);
  for (let i = 0; i < n && s0 + i < N; i++) {
    if (s0 + i < 0) continue;
    const v = fn(i / SR);
    dry[0][s0 + i] += v * gl; dry[1][s0 + i] += v * gr; wet[s0 + i] += v * gain * send;
  }
}
const env = (t, a, d) => Math.min(1, t / a) * Math.exp(-t / d);

// pad: detuned soft saws via few harmonics, slow attack
function pad(t0, len, notes, g) {
  notes.forEach((m, k) => {
    const f = midi(m);
    add(t0, len + 1.2, (t) => {
      const a = Math.min(1, t / 0.6) * (t > len ? Math.exp(-(t - len) / 0.4) : 1);
      let v = 0;
      for (const d of [-0.12, 0.12]) { const ff = f * Math.pow(2, d / 12); v += Math.sin(2 * Math.PI * ff * t) + 0.25 * Math.sin(4 * Math.PI * ff * t) + 0.08 * Math.sin(6 * Math.PI * ff * t); }
      return v * a * 0.5;
    }, g, (k - 1.5) * 0.35, 0.6);
  });
}
const pluck = (f, d = 0.35) => (t) => env(t, 0.004, d) * (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(4 * Math.PI * f * t) * Math.exp(-t / 0.08));
const kick = (t) => Math.sin(2 * Math.PI * (48 * t + 60 * 0.03 * (1 - Math.exp(-t / 0.03)))) * Math.exp(-t / 0.22);
function noiseBurst(len, lpA) { let y = 0; return (t) => { y += lpA * (rnd() - y); return y * env(t, 0.002, len); }; }
function hat() { let x1 = 0; return (t) => { const x = rnd(); const v = x - x1; x1 = x; return v * Math.exp(-t / 0.03); }; }
function whoosh(len, up = true) {
  let lp = 0, bp = 0;
  return (t) => {
    const p = t / len, fc = up ? 300 + 3200 * p * p : 3500 - 3200 * p;
    const f = 2 * Math.sin(Math.PI * fc / SR), x = rnd();
    lp += f * bp; const hp = x - lp - 0.7 * bp; bp += f * hp;
    return bp * Math.sin(Math.PI * Math.min(1, p)) ** 2;
  };
}

// ---- harmony: A major, one chord per bar (2s @120bpm): A E F#m D ----
const CH = { A: [57, 61, 64, 69], E: [56, 59, 64, 68], Fm: [54, 57, 61, 66], D: [50, 57, 62, 66] };
const BASS = { A: 45, E: 40, Fm: 42, D: 38 };
const prog = ['A', 'E', 'Fm', 'D'];
const chordAt = t => prog[Math.floor(t / 2) % 4];

// ---- music ----
for (let b = 0; b * 2 < OUTRO; b++) pad(b * 2, Math.min(2, OUTRO - b * 2), CH[chordAt(b * 2)], b < 2 ? 0.05 : 0.042);
// hook: light arpeggio only; groove starts when the hook ends (GANCHO)
for (let t = 0.5; t < OUTRO - 1e-6; t += 0.25) {
  const c = chordAt(t), step = Math.round((t % 2) / 0.25), notes = CH[c];
  const arp = [0, 2, 1, 3, 2, 1, 3, 2];
  add(t, 0.5, pluck(midi(notes[arp[step]] + 12), 0.22), t < GANCHO ? 0.035 : 0.045, step % 2 ? 0.35 : -0.35, 0.35);
  if (t < GANCHO + 0.05) continue;
  if (step % 2 === 0) add(t, 0.45, kick, 0.3, 0, 0);
  if (step % 2 === 1) add(t, 0.06, hat(), 0.016, 0.25, 0.05);
  if (step === 0 || step === 3 || step === 6) add(t, 0.42, (tt) => env(tt, 0.01, 0.25) * (Math.sin(2 * Math.PI * midi(BASS[c]) * tt) + 0.2 * Math.sin(4 * Math.PI * midi(BASS[c]) * tt)), 0.12, 0, 0);
}
add(GANCHO - 1.3, 1.3, whoosh(1.3, true), 0.05, 0, 0.3); // riser into the end of the hook
// outro: ringing A add9
[45, 52, 57, 61, 64, 71].forEach((m, k) => add(OUTRO, 3, (t) => env(t, 0.01, 1.6) * Math.sin(2 * Math.PI * midi(m) * t) * (t > 2.6 ? 1 - (t - 2.6) / 0.4 : 1), 0.06, (k - 2.5) * 0.25, 0.7));
add(OUTRO, 0.6, kick, 0.3);
pad(OUTRO, 2.6, [45, 57, 64, 69], 0.05);
add(OUTRO - 0.5, 0.6, whoosh(0.6, true), 0.045, 0, 0.3);

// ---- SFX from the recording's own events, mapped through the edit ----
const scale = [69, 71, 73, 76, 78, 81, 83, 85];
let viewIdx = 0;
// Un corto (work/cortos/X) no tiene rec/: usa la grabación de su video, dos carpetas arriba
for (const e of require((fs.existsSync(DIR + '/rec') ? DIR : require('path').resolve(DIR, '../..')) + '/rec/events.json')) {
  const v = vidAt(e.t);
  if (v === null || v >= OUTRO) continue;
  if (e.name === 'key') add(v, 0.05, noiseBurst(0.012, 0.35), 0.028, 0.1 * (Math.random() - 0.5), 0.1);
  if (e.name === 'click') add(v, 0.4, pluck(midi(81), 0.08), 0.03, 0.15, 0.3);
  if (e.name === 'view') add(v + 0.05, 0.8, pluck(midi(scale[viewIdx++ % scale.length] + 12), 0.3), 0.04, 0, 0.5);
}

// ---- reverb: Schroeder (4 combs + 2 allpasses), one shared space ----
function reverb(x) {
  const combs = [1116, 1188, 1277, 1356].map((d) => ({ d, b: new Float32Array(d), i: 0, lp: 0 }));
  const aps = [556, 441].map((d) => ({ d, b: new Float32Array(d), i: 0 }));
  const out = new Float32Array(N);
  for (let n = 0; n < N; n++) {
    let s = 0;
    for (const c of combs) { const y = c.b[c.i]; c.lp = y * 0.6 + c.lp * 0.4; c.b[c.i] = x[n] + c.lp * 0.82; c.i = (c.i + 1) % c.d; s += y; }
    s *= 0.25;
    for (const a of aps) { const y = a.b[a.i]; const v = -0.5 * s + y; a.b[a.i] = s + 0.5 * y; a.i = (a.i + 1) % a.d; s = v; }
    out[n] = s;
  }
  return out;
}
const rv = reverb(wet);

// ---- master: sum, gentle high-shelf cut, soft clip, normalize, fade ----
const L = new Float32Array(N), R = new Float32Array(N);
let peak = 0, hl = 0, hr = 0;
for (let n = 0; n < N; n++) {
  let l = dry[0][n] + rv[n] * 0.35, r = dry[1][n] + rv[(n + 331) % N] * 0.35;
  hl += 0.35 * (l - hl); hr += 0.35 * (r - hr); // tame harsh highs
  l = 0.6 * hl + 0.4 * l; r = 0.6 * hr + 0.4 * r;
  L[n] = Math.tanh(l * 1.4); R[n] = Math.tanh(r * 1.4);
  peak = Math.max(peak, Math.abs(L[n]), Math.abs(R[n]));
}
const g = 0.89 / peak, buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8); buf.writeUInt32LE(16, 16);
buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 4, 28);
buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let n = 0; n < N; n++) {
  const f = Math.min(1, n / (SR * 0.02)) * Math.min(1, (N - n) / (SR * 0.3));
  buf.writeInt16LE(Math.round(L[n] * g * f * 32767), 44 + n * 4);
  buf.writeInt16LE(Math.round(R[n] * g * f * 32767), 46 + n * 4);
}
fs.writeFileSync(DIR + '/audio.wav', buf);
console.log('audio.wav written, peak', peak.toFixed(3));
