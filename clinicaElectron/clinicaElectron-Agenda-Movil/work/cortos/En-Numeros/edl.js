// Corto para estados: Tu agenda en números. Usa la grabación de clinicaElectron-Agenda-Movil (work/rec, v3) y su
// video.html?corto=En-Numeros. Tiempos en tiempo de esa GRABACIÓN.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos (el primero es el gancho)
  const TRAMOS = [[94.5,"pausa",2.6],[79.55,82.2,1],[85.3,87.7,1],[87.7,"pausa",0.6],[88.6,90.95,1],[90.95,"pausa",0.6],[91.85,95,1],[95,"pausa",2.6]];
  // [r, centro x, zoom, viaje, centro y]; el primero es el gancho (desde el segundo 0)
  const CAMARA_REC = [[94.5,960,1.6],[79.55,960,1],[85.31,960,1],[85.95,960,1.8],[88.61,960,1],[89.21,960,1.8],[91.86,960,1],[92.47,960,1.7]];
  const CIERRE = 2.6;

  const SEGS = [];
  let v = 0;
  for (const [r0, b, c] of TRAMOS) {
    const s = b === 'pausa' ? { v0: v, v1: v + c, r0, rate: 0 } : { v0: v, v1: v + (b - r0) / c, r0, rate: c };
    SEGS.push(s); v = s.v1;
  }
  const DUR = Math.ceil(v), OUTRO = DUR - CIERRE, GANCHO = SEGS[0].v1; // DUR entero: sound.js lo usa como tamaño
  SEGS[SEGS.length - 1].v1 = DUR;
  const segAt = v => SEGS.find(s => v >= s.v0 && v < s.v1) || SEGS[SEGS.length - 1];
  const recAt = v => { const s = segAt(v); return s.r0 + (Math.min(v, s.v1) - s.v0) * s.rate; };
  const vidAt = r => { for (const s of SEGS) { if (!s.rate) continue; const v = s.v0 + (r - s.r0) / s.rate; if (v >= s.v0 && v < s.v1) return v; } return null; };
  const CAMARA = CAMARA_REC.map(([r, x, z, viaje, y], i) => { const t = i === 0 ? 0 : vidAt(r); if (t === null) throw new Error('Encuadre en un tramo cortado: ' + r); return [t, x, z, viaje, y]; });
  const api = { SEGS, CAMARA, DUR, OUTRO, GANCHO, segAt, recAt, vidAt, TRAMOS };
  if (typeof module !== 'undefined') module.exports = api; else root.EDL = api;
})(this);
