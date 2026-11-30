// Synthesizes music + SFX as one mix -> audio.wav (44.1kHz stereo 16-bit). Times match video.html.
const fs = require('fs');
const SR = 44100, DUR = 20, N = SR * DUR;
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

// ---- harmony: one chord per bar (2s @120bpm) ----
const CH = { Am: [57, 60, 64, 69], F: [53, 57, 60, 65], C: [48, 55, 60, 64], G: [55, 59, 62, 67] };
const BASS = { Am: 45, F: 41, C: 36, G: 43 };
const prog = ['Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'G', 'F'];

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

// ---- music ----
// Hook (0-3): pad only, filtered feel via low gain + riser
pad(0, 2.0, CH.Am, 0.05);
for (let b = 1; b < prog.length; b++) {
  const t0 = b * 2, c = prog[b], end = b === prog.length - 1 ? 17.6 : t0 + 2;
  pad(t0, end - t0, CH[c], 0.045);
}
// from 3.0: groove until 17.4
for (let t = 2.5; t < 17.4 - 1e-6; t += 0.25) {
  const bar = Math.floor(t / 2), c = prog[Math.min(bar, prog.length - 1)];
  const step = Math.round((t % 2) / 0.25); // 0..7 eighths
  const notes = CH[c];
  const arpSeq = [0, 2, 1, 3, 2, 1, 3, 2];
  add(t, 0.5, pluck(midi(notes[arpSeq[step]] + 12), 0.22), 0.05, step % 2 ? 0.35 : -0.35, 0.35);
  if (step % 2 === 0) add(t, 0.45, kick, 0.32, 0, 0);
  if (step % 2 === 1) add(t, 0.06, hat(), 0.018, 0.25, 0.05);
  if (step === 0 || step === 3 || step === 6) add(t, 0.42, (tt) => env(tt, 0.01, 0.25) * (Math.sin(2 * Math.PI * midi(BASS[c]) * tt) + 0.2 * Math.sin(4 * Math.PI * midi(BASS[c]) * tt)), 0.13, 0, 0);
}
// Drop the beat to a riser under the hook
add(1.0, 1.4, whoosh(1.4, true), 0.06, 0, 0.3);
// Outro: resolved C major add9, ringing
[48, 55, 60, 64, 67, 74].forEach((m, k) => add(17.6, 2.4, (t) => env(t, 0.01, 1.4) * Math.sin(2 * Math.PI * midi(m) * t) * (t > 2.0 ? 1 - (t - 2.0) / 0.4 : 1), 0.06, (k - 2.5) * 0.25, 0.7));
add(17.6, 0.6, kick, 0.3);
pad(17.6, 2.0, [48, 55, 64, 67], 0.05);

// ---- SFX (in key, under the music) ----
// each module change: a pluck climbing the A minor scale
[69, 72, 74, 76, 79, 81].forEach((m, i) => add(5.0 + i * 2.1, 0.8, pluck(midi(m + 12), 0.3), 0.05, (i - 2.5) * 0.15, 0.5));
// contratos: typing price, prima, plazo, then the PMT cuota lands
const typing = (a, n, step) => { for (let i = 0; i < n; i++) add(a + i * step, 0.05, noiseBurst(0.012, 0.35), 0.03, 0.1 * ((i % 3) - 1), 0.1); };
typing(9.5, 8, 0.045); typing(9.92, 7, 0.04); typing(10.32, 2, 0.08);
add(10.55, 0.8, pluck(midi(84), 0.3), 0.04, 0.2, 0.5);
add(12.1, 0.5, pluck(midi(76), 0.2), 0.025, -0.2, 0.4); // pagos: atrasada pulse
add(15.85, 1.2, whoosh(1.2, true), 0.02, 0, 0.3);        // reportes: KPIs count up
// transitions
add(2.15, 0.5, whoosh(0.5, false), 0.05, 0, 0.3);
add(4.7, 0.45, whoosh(0.45, true), 0.045, 0, 0.3);
add(17.2, 0.5, whoosh(0.5, true), 0.05, 0, 0.3);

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
fs.writeFileSync(__dirname + '/audio.wav', buf);
console.log('audio.wav written, peak', peak.toFixed(3));
