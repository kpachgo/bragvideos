// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Los r0 salen de las marcas de rec/events.json: si se vuelve a grabar, hay que revisarlos.
(function (root) {
  const SEGS = [ // el video [v0, v1) reproduce la grabación desde r0 a la velocidad rate
    { v0: 0.0, v1: 3.3, r0: 0.85, rate: 1.25 },    // 1 · entrada: login y cae la Agenda
    { v0: 3.3, v1: 5.86, r0: 6.05, rate: 1.35 },   // 2 · agendar: nueva cita y nombre con autocompletado
    { v0: 5.86, v1: 7.93, r0: 10.85, rate: 1.35 }, //     servicio con autocompletado y guardar (sin teclear la hora)
    { v0: 7.93, v1: 8.3, r0: 14.6, rate: 1 },      //     la fila nueva (se salta el "Guardado")
    { v0: 8.3, v1: 11.78, r0: 15.4, rate: 1.35 },  // 2 · reprogramar: copiar, día siguiente, pegar y guardar
    { v0: 11.78, v1: 12.1, r0: 21.05, rate: 0.9 }, //     la cita en el día nuevo (a 21.39 viene el clic en Hoy)
    { v0: 12.1, v1: 16.0, r0: 23.05, rate: 1.35 }, // 2 · confirmar: SMS, Llamada y Presente
    { v0: 16.0, v1: 17.5, r0: 29.2, rate: 1.1 },   // 2 · cancelar
    { v0: 17.5, v1: 19.5, r0: 31.65, rate: 1.3 },  // 2 · borrar
    { v0: 19.5, v1: 21.0, r0: 35.1, rate: 1.2 },   // 2 · buscar
    { v0: 21.0, v1: 22.2, r0: 38.75, rate: 1.2 },  // 3 · filtro por estado
    { v0: 22.2, v1: 23.4, r0: 42.25, rate: 1.2 },  // 3 · vista Mes
    { v0: 23.4, v1: 24.6, r0: 45.75, rate: 1.2 },  // 3 · posibles inasistencias
    { v0: 24.6, v1: 25.8, r0: 49.0, rate: 1.2 },   // 3 · resumen del día
    { v0: 25.8, v1: 30.0, r0: 52.25, rate: 1.2 }   // 3 · reportes (sigue debajo del cierre)
  ];
  const DUR = 30.0, OUTRO = 27.0, GANCHO = 3.3;
  const segAt = v => SEGS.find(s => v >= s.v0 && v < s.v1) || SEGS[SEGS.length - 1];
  const recAt = v => { const s = segAt(v); return s.r0 + (Math.min(v, s.v1) - s.v0) * s.rate; };
  // tiempo de la grabación -> tiempo del video (primer segmento que lo contiene), o null si quedó cortado
  const vidAt = r => { for (const s of SEGS) { const v = s.v0 + (r - s.r0) / s.rate; if (v >= s.v0 && v < s.v1) return v; } return null; };
  const api = { SEGS, DUR, OUTRO, GANCHO, segAt, recAt, vidAt };
  if (typeof module !== 'undefined') module.exports = api; else root.EDL = api;
})(this);
