// Corto para estados (~16 s): Reprogramar arrastrando a Mes. Usa la grabación de clinicaElectron-Agenda-Movil
// (work/rec, v3) y su video.html?corto=Arrastrar. Tiempos en tiempo de esa GRABACIÓN.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [39.05, 'pausa', 2.6],                    // gancho: la Agenda de hoy, quieta, con la frase grande
    [39.05, 42.3, 1], [42.3, 'pausa', 0.5],   // 1 · tomar a Carlos y llevarlo sobre "Mes": se abre el calendario
    [42.3, 45.0, 1], [45.0, 'pausa', 0.5],    // 2 · soltarlo en el lunes 30
    [45.0, 48.2, 1], [48.2, 'pausa', 3.0]     // 3 · guardar y la cita en el lunes (sigue bajo el cierre)
  ];
  // [r, centro x, zoom, viaje, centro y]; el primero es el gancho (desde el segundo 0)
  const CAMARA_REC = [
    [39.05, 760, 1.3],                  // gancho y arrastre: la fila, el botón "Mes" y el calendario
    [45.01, 960, 1.8],                  // 3: el formulario con el lunes 30
    [47.4, 580, 1.8, 0.6, 400]          //    la cita en el lunes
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
