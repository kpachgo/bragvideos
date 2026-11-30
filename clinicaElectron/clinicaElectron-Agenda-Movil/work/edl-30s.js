// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Los r0 salen de las marcas de rec/events.json: si se vuelve a grabar, hay que revisarlos.
// La cámara (zoom) va en CAMARA, más abajo.
(function (root) {
  const SEGS = [ // el video [v0, v1) reproduce la grabación desde r0 a la velocidad rate
    { v0: 0.0, v1: 3.3, r0: 0.85, rate: 1.25 },    // 1 · entrada: login y cae la Agenda
    { v0: 3.3, v1: 5.86, r0: 6.02, rate: 1.35 },   // 2 · agendar: nueva cita y nombre con autocompletado
    { v0: 5.86, v1: 7.93, r0: 10.75, rate: 1.35 }, //     servicio y guardar (sin teclear la hora)
    { v0: 7.93, v1: 8.3, r0: 14.5, rate: 1 },                  //     la fila nueva (se salta el "Guardado")
    { v0: 8.3, v1: 11.78, r0: 15.3, rate: 1.35 },  // 2 · reprogramar: copiar, día siguiente, pegar y guardar
    { v0: 11.78, v1: 12.1, r0: 20.95, rate: 0.9 },             //     la cita en el día nuevo (a 21.30 viene el clic en Hoy)
    { v0: 12.1, v1: 16.0, r0: 22.95, rate: 1.35 }, // 2 · confirmar: SMS, Llamada y Presente
    { v0: 16.0, v1: 17.5, r0: 29.1, rate: 1.1 },   // 2 · cancelar
    { v0: 17.5, v1: 19.5, r0: 31.55, rate: 1.3 },  // 2 · borrar
    { v0: 19.5, v1: 21.0, r0: 35.0, rate: 1.2 },   // 2 · buscar
    { v0: 21.0, v1: 22.2, r0: 38.65, rate: 1.2 },              // 3 · filtro por estado
    { v0: 22.2, v1: 23.4, r0: 42.15, rate: 1.2 },              // 3 · vista Mes
    { v0: 23.4, v1: 24.6, r0: 45.65, rate: 1.2 },              // 3 · posibles inasistencias
    { v0: 24.6, v1: 25.8, r0: 48.9, rate: 1.2 },               // 3 · resumen del día
    { v0: 25.8, v1: 30.0, r0: 52.15, rate: 1.2 }               // 3 · reportes (sigue debajo del cierre)
  ];
  // Encuadres de la cámara, uno por paso y quieto todo el paso (no sigue al ratón): desde ese segundo,
  // centro x (píxeles CSS de la app) y zoom. Pasa de uno a otro en 0.6 s. Con zoom ≤ 1.8 se ve todo el alto.
  const CAMARA = [
    [0.0, 960, 1], [0.15, 960, 1.8],  // login
    [1.85, 960, 1],                   // cae la Agenda y se toca "Nueva cita"
    [3.6, 960, 1.8],                  // agendar: el formulario
    [7.75, 960, 1],                   // la fila nueva
    [8.3, 960, 1.3],                  // reprogramar: fila, fecha y formulario sin moverse
    [11.6, 960, 1],                   // la cita en el día nuevo
    [12.1, 580, 1.8],                 // confirmar: casillas y columna Contactado
    [15.85, 1091, 1.8],               // cancelar: el estado
    [17.35, 1350, 1.6],               // borrar: la papelera y el aviso
    [19.35, 470, 1.8],                // buscar: el buscador
    [20.85, 960, 1]                   // "Y además" y cierre: ventana completa
  ];
  const DUR = 30.0, OUTRO = 27.0, GANCHO = 3.3;
  const segAt = v => SEGS.find(s => v >= s.v0 && v < s.v1) || SEGS[SEGS.length - 1];
  const recAt = v => { const s = segAt(v); return s.r0 + (Math.min(v, s.v1) - s.v0) * s.rate; };
  // tiempo de la grabación -> tiempo del video (primer segmento que lo contiene), o null si quedó cortado
  const vidAt = r => { for (const s of SEGS) { const v = s.v0 + (r - s.r0) / s.rate; if (v >= s.v0 && v < s.v1) return v; } return null; };
  const api = { SEGS, CAMARA, DUR, OUTRO, GANCHO, segAt, recAt, vidAt };
  if (typeof module !== 'undefined') module.exports = api; else root.EDL = api;
})(this);
