// Edit decision list shared by video.html (browser) and sound.js (node). Times in seconds.
(function (root) {
  const SEGS = [ // video [v0, v1) plays recording from r0 at rate
    { v0: 0.0, v1: 7.2, r0: 0.0, rate: 1 },     // login -> agenda
    { v0: 7.2, v1: 8.9, r0: 7.4, rate: 1.4 },     // pacientes: click + tooth spinner + expediente
    { v0: 8.9, v1: 11.5, r0: 10.0, rate: 1 },   // odontograma
    { v0: 11.5, v1: 12.0, r0: 13.0, rate: 1 },  // mensajes
    { v0: 12.0, v1: 14.5, r0: 14.4, rate: 1 },  // chat con IA
    { v0: 14.5, v1: 21.0, r0: 17.1, rate: 1.3 } // recorrido por el menu
  ];
  const DUR = 24.0, OUTRO = 21.0;
  const CAPS = [
    { a: 0.25, b: 3.75, k: '', t: 'Tu clínica dental,<br>en una sola app.', big: true },
    { a: 4.1, b: 7.15, k: 'Agenda', t: 'Todas las citas del día, de un vistazo' },
    { a: 7.45, b: 11.45, k: 'Pacientes', t: 'Expediente con odontograma interactivo' },
    { a: 11.7, b: 14.45, k: 'Mensajes', t: 'La IA responde y agenda por WhatsApp' }
  ];
  const TOUR = [[17.38, 'Cola de espera'], [18.77, 'Cobros y caja del día'], [20.17, 'Seguimiento de pacientes'], [21.56, 'Inventario'], [22.94, 'Doctores'], [24.31, 'Servicios y precios']];
  const segAt = v => SEGS.find(s => v >= s.v0 && v < s.v1) || SEGS[SEGS.length - 1];
  const recAt = v => { const s = segAt(v); return s.r0 + (Math.min(v, s.v1) - s.v0) * s.rate; };
  // recording time -> video time (first segment that contains it), or null if cut out
  const vidAt = r => { for (const s of SEGS) { const v = s.v0 + (r - s.r0) / s.rate; if (v >= s.v0 && v < s.v1) return v; } return null; };
  TOUR.forEach((x, i) => CAPS.push({ a: vidAt(x[0]) + 0.12, b: i < TOUR.length - 1 ? vidAt(TOUR[i + 1][0]) + 0.12 : OUTRO, k: 'Y además', t: x[1], tour: true }));
  const api = { SEGS, DUR, OUTRO, CAPS, segAt, recAt, vidAt };
  if (typeof module !== 'undefined') module.exports = api; else root.EDL = api;
})(this);
