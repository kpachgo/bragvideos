// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Versión 3 (la 2 está en edl-v2.js; la de 30 s en edl-30s.js). Todo en tiempo de la GRABACIÓN
// (rec/events.json); los tiempos del video se calculan solos. Si se vuelve a grabar, revisar los r.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [0.85, 5.4, 1.25],                          // 1 · entrada: el login nuevo y cae la Agenda
    [5.65, 13.75, 1],                           // 2 · agendar: nombre, servicio y la hora (10:00)
    [13.75, 16.6, 1],                           //     hora llena: el aviso, quieto para leerlo
    [16.9, 20.4, 1], [20.4, 'pausa', 0.7],      //     cambiar hora (4:00 pm), guardar y la fila nueva
    [21.45, 24.95, 1], [24.95, 'pausa', 0.8],   // 2 · mover: arrastrar a Gabriela a la 1:00 PM
    [26.65, 28.6, 1], [28.6, 'pausa', 0.5],     // 2 · deshacer: Ctrl+Z y vuelve a las 2:30
    [29.65, 30.9, 1], [30.9, 'pausa', 0.6],     // 2 · reprogramar con clic 1: copiar
    [30.95, 32.4, 1], [32.4, 'pausa', 0.6],     //     2: día siguiente
    [32.5, 37.2, 1], [37.2, 'pausa', 0.7],      //     3: pegar, guardar y la cita en el sábado
    [39.05, 42.3, 1], [42.3, 'pausa', 0.5],     // 2 · reprogramar arrastrando 1: sobre "Mes" se abre el calendario
    [42.3, 45.0, 1], [45.0, 'pausa', 0.5],      //     2: soltar en el lunes 30
    [45.0, 48.2, 1],                            //     3: guardar y la cita en el lunes
    [48.65, 56.3, 1],                           // 2 · nota del día
    [58.0, 63.6, 1.15], [63.6, 'pausa', 0.4],   // 2 · confirmar: SMS, Llamada y Presente
    [64.1, 67.4, 1], [67.4, 'pausa', 0.5],      // 2 · cancelar
    [67.75, 70.9, 1.1],                         // 3 · borrar
    [71.0, 73.6, 1],                            // 3 · buscar
    [74.75, 78.4, 1.15],                        // 3 · filtro por estado
    [79.55, 84.2, 1.15],                        // 3 · vista Mes por carga, con la nota 📌
    [85.3, 87.7, 1.15],                         // 3 · posibles inasistencias
    [88.6, 90.95, 1.15],                        // 3 · resumen del día
    [91.85, 95.0, 0.75]                         // 3 · reportes (sigue debajo del cierre hasta el final)
  ];
  // Encuadres: [r, centro x (píxeles CSS de la app), zoom, viaje en s (0.6), centro y (540)]. Quieto todo el paso.
  const CAMARA_REC = [
    [0.85, 960, 1], [1.04, 960, 1.8],   // login
    [3.16, 960, 1],                     // cae la Agenda
    [5.66, 1761, 2.2],                  // agendar: el botón "Nueva cita"
    [6.6, 960, 1.8],                    //     el formulario
    [13.8, 960, 2.4],                   //     el aviso "Horario lleno"
    [17.25, 960, 1.8],                  //     de vuelta al formulario
    [20.15, 580, 1.8, 0.6, 760],        //     la fila nueva (Roberto, 4:00 PM)
    [21.46, 560, 1.8, 0.6, 700],        // mover y deshacer: nombres y horas de Daniela y Gabriela
    [29.66, 1695, 2.4],                 // reprogramar 1: el botón de copiar en la fila
    [30.96, 540, 2.4],                  //     2: la flecha y la fecha
    [32.51, 1300, 1.8],                 //     3: "Pegar cita"
    [33.3, 960, 1.8],                   //     el formulario
    [36.3, 580, 1.8, 0.6, 420],         //     la cita en el sábado
    [39.06, 760, 1.3],                  // arrastrar: la fila, el botón "Mes" y el calendario
    [45.01, 960, 1.8],                  //     el formulario con el lunes 30
    [47.4, 580, 1.8, 0.6, 400],         //     la cita en el lunes
    [48.66, 712, 2.4, 0.6, 300],        // nota: el lápiz
    [49.6, 960, 2.2],                   //     el texto de la nota
    [54.0, 620, 1.8, 0.6, 420],         //     el aviso ámbar sobre la tabla
    [58.0, 580, 1.8],                   // confirmar: casillas y columna Contactado
    [64.1, 1091, 1.8],                  // cancelar: el estado y su menú
    [67.76, 1350, 1.6],                 // borrar: la papelera
    [68.6, 980, 2.0, 0.6, 580],         //     el aviso de borrar, centrado
    [71.01, 470, 1.8],                  // buscar
    [74.76, 960, 1],                    // filtros y vista Mes: ventana completa
    [81.8, 460, 1.8, 0.6, 860],         //     el lunes 30 con su 📌 y la nota
    [85.31, 960, 1]                     // inasistencias, resumen, reportes y cierre
  ];
  const CIERRE = 3;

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
  // tiempo de la grabación -> tiempo del video (primer tramo que lo contiene), o null si quedó cortado
  const vidAt = r => { for (const s of SEGS) { if (!s.rate) continue; const v = s.v0 + (r - s.r0) / s.rate; if (v >= s.v0 && v < s.v1) return v; } return null; };
  const CAMARA = CAMARA_REC.map(([r, x, z, viaje, y]) => { const t = vidAt(r); if (t === null) throw new Error('Encuadre en un tramo cortado: ' + r); return [r === 0.85 ? 0 : t, x, z, viaje, y]; });
  const api = { SEGS, CAMARA, DUR, OUTRO, GANCHO, segAt, recAt, vidAt };
  if (typeof module !== 'undefined') module.exports = api; else root.EDL = api;
})(this);
