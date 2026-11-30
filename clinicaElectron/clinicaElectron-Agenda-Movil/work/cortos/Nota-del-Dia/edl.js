// Corto para estados: Nota del día. Usa la grabación de clinicaElectron-Agenda-Movil (work/rec, v3) y su
// video.html?corto=Nota-del-Dia. Tiempos en tiempo de esa GRABACIÓN.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos (el primero es el gancho)
  const TRAMOS = [[48.65,"pausa",2.6],[48.65,56.3,1],[56.3,"pausa",0.4],[81.2,84.2,1],[84.2,"pausa",2.6]];
  // [r, centro x, zoom, viaje, centro y]; el primero es el gancho (desde el segundo 0)
  const CAMARA_REC = [[48.65,620,1.8,0.6,420],[48.7,712,2.4,0.6,300],[49.6,960,2.2],[54,620,1.8,0.6,420],[81.2,460,1.8,0.6,860]];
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
