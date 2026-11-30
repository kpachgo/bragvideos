// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Todo se escribe en tiempo de la GRABACIÓN (rec/events.json); los tiempos del video se calculan solos.
// Si se vuelve a grabar, hay que revisar los r contra rec/events.json.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [6.98, 9.62, 0.8],                            // 1 · gancho: cae el monitor
    [9.62, 12.23, 1],                             // 2 · las tarjetas, por meses
    [12.23, 15.43, 1],                            //     +3 meses: la tabla se filtra
    [15.43, 17.78, 1],                            // 3 · contacto 1: le escribió (SMS)
    [17.78, 19.6, 1], [19.6, 'pausa', 0.5],       //     2: y la llamó
    [20.19, 25.2, 1],                             // 4 · comentario 1: lo que dijo
    [26.16, 29.9, 1],                             //     2: el globo que lo muestra a todos
    [30.14, 31.6, 1],                             // 5 · Agenda 1: el menú…
    [33.0, 38.97, 1],                             //     …mañana, Nueva cita y "Fer…" (se corta la espera de la vista)
    [42.92, 45.33, 1],                            //     guardar (se cortan la hora y el tratamiento)
    [45.33, 51.8, 1], [51.8, 'pausa', 0.6],       //     2: de vuelta al monitor, Próxima cita ✓
    [51.81, 54.57, 1.1],                          // 6 · Y además: cancelados sin reprogramar
    [54.58, 60.0, 1.2],                           //     por tratamiento
    [60.01, 62.72, 1.1],                          //     con o sin próxima cita (se cortan los filtros que se limpian)
    [63.63, 66.0, 1], [66.0, 'pausa', 2.5],       //     fecha de corte: la lista de hace un mes, quieta antes del cierre
    [66.0, 67.3, 1]                               //     (sigue debajo del cierre)
  ];
  // Encuadres: desde ese momento de la grabación, centro x (píxeles CSS de la app), zoom, cuánto tarda en llegar
  // (por omisión 0.6 s) y la altura que centra (por omisión 540). Quieto todo el paso; no sigue al ratón.
  const CAMARA_REC = [ // el centro va SOBRE lo que se toca; un clic que abre algo cambia de encuadre en ese momento
    [6.98, 960, 1],                   // gancho: ventana completa
    [9.62, 500, 1.8, 0.6, 300],       // tarjetas: Total y Retrasado…
    [10.4, 1450, 1.8, 2.0, 300],      //     …paneo lento hasta +3 meses y Cancelados
    [12.98, 590, 2.0, 0.6, 500],      // +3 meses: al filtrar, la tabla (contacto, nombre, última visita, meses)
    [15.43, 330, 3.0, 0.6, 560],      // contacto: las casillas SMS y Llamada de Fernanda (botón pequeño: 3×)
    [20.19, 700, 2.4, 0.6, 560],      // comentario: el botón
    [20.88, 960, 2.0, 0.6, 610],      //     al hacer clic, el aviso centrado
    [26.16, 430, 2.2, 0.6, 610],      //     el globo junto a su nombre
    [30.14, 400, 1.8, 0.6, 120],      // Agenda: el menú
    [33.0, 450, 2.2, 0.6, 160],       //     la flecha al día siguiente y la fecha
    [34.9, 1700, 2.2, 0.6, 210],      //     Nueva cita
    [35.6, 960, 1.8, 0.6, 520],       //     al hacer clic, el formulario
    [43.6, 700, 1.6, 0.6, 420],       //     la cita de Fernanda, mañana a las 4
    [45.33, 470, 1.8, 0.6, 120],      // de vuelta: el menú del monitor
    [48.3, 430, 2.2, 0.6, 300],       //     la casilla Próxima cita
    [49.0, 330, 3.0, 0.6, 560],       //     al marcarla, la ✓ de Fernanda junto a su nombre (3×)
    [51.81, 1450, 1.6, 0.6, 330],     // Y además: la tarjeta Cancelados
    [52.6, 700, 1.4, 0.6, 450],       //     al hacer clic, quiénes son
    [54.58, 600, 1.5, 0.6, 330],      //     tratamiento: Total, el selector y la tabla
    [60.01, 600, 1.6, 0.6, 450],      //     el encabezado Próxima cita
    [63.63, 600, 1.4, 0.6, 330]       //     la fecha de corte y las tarjetas que cambian
  ];
  const CIERRE = 3;

  const SEGS = [];
  let v = 0;
  for (const [r0, b, c] of TRAMOS) {
    const s = b === 'pausa' ? { v0: v, v1: v + c, r0, rate: 0 } : { v0: v, v1: v + (b - r0) / c, r0, rate: c };
    SEGS.push(s); v = s.v1;
  }
  const DUR = Math.ceil(v), OUTRO = DUR - CIERRE, GANCHO = SEGS[0].v1; // DUR entero: sound.js lo usa como tamaño; GANCHO: fin del primer tramo
  SEGS[SEGS.length - 1].v1 = DUR;
  const segAt = v => SEGS.find(s => v >= s.v0 && v < s.v1) || SEGS[SEGS.length - 1];
  const recAt = v => { const s = segAt(v); return s.r0 + (Math.min(v, s.v1) - s.v0) * s.rate; };
  // tiempo de la grabación -> tiempo del video (primer tramo que lo contiene), o null si quedó cortado
  const vidAt = r => { for (const s of SEGS) { if (!s.rate) continue; const v = s.v0 + (r - s.r0) / s.rate; if (v >= s.v0 && v < s.v1) return v; } return null; };
  const CAMARA = CAMARA_REC.map(([r, ...resto], i) => { const t = i ? vidAt(r) : 0; if (t === null) throw new Error('Encuadre en un tramo cortado: ' + r); return [t, ...resto]; });
  const api = { SEGS, CAMARA, DUR, OUTRO, GANCHO, segAt, recAt, vidAt };
  if (typeof module !== 'undefined') module.exports = api; else root.EDL = api;
})(this);
