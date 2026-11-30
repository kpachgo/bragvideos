// Corto para estados (~15 s): Reprogramar con clic. Usa la grabación de clinicaElectron-Agenda-Movil (work/rec)
// (v3) y su video.html?corto=Reprogramar. Tiempos en tiempo de esa GRABACIÓN.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [29.65, 'pausa', 2.6],                    // gancho: la Agenda de hoy, quieta, con la frase grande
    [29.65, 30.9, 1], [30.9, 'pausa', 0.6],   // 1 · copiar la cita
    [30.95, 32.4, 1], [32.4, 'pausa', 0.6],   // 2 · día siguiente
    [32.5, 37.2, 1], [37.2, 'pausa', 3.2]     // 3 · pegar, guardar y la cita en el sábado (sigue bajo el cierre)
  ];
  // [r, centro x, zoom, viaje, centro y]; el primero es el gancho (desde el segundo 0)
  const CAMARA_REC = [
    [29.65, 700, 1.4],                  // gancho: la tabla (sin el aviso del Ctrl+Z de la derecha)
    [29.66, 1695, 2.4],                 // 1: el botón de copiar en la fila
    [30.96, 540, 2.4],                  // 2: la flecha y la fecha
    [32.51, 1300, 1.8],                 // 3: "Pegar cita"
    [33.3, 960, 1.8],                   //    el formulario
    [36.3, 580, 1.8, 0.6, 420]          //    la cita en el sábado
  ];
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
