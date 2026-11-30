// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Todo se escribe en tiempo de la GRABACIÓN (rec/events.json); los tiempos del video se calculan solos.
// Si se vuelve a grabar, hay que revisar los r contra rec/events.json.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [2.4, 5.0, 0.75], [5.0, 'pausa', 0.5],        // 1 · gancho: cae la Agenda
    [6.25, 7.9, 1], [7.9, 'pausa', 0.6],          // 2 · presente: llegó Valeria
    [8.32, 10.4, 1], [10.4, 'pausa', 0.6],        //     enviar a cola y el aviso
    [10.92, 13.8, 1], [13.8, 'pausa', 0.5],       //     En Cola: cae la tabla con Valeria al final
    [13.9, 17.6, 1], [17.6, 'pausa', 0.6],        //     asignar doctor (menú dibujado)
    [17.77, 19.6, 1],                             //     sincronizado 1: a Agenda…
    [20.09, 24.3, 1.1],                           //     …doble clic en el comentario y " + Relleno"
    [24.4, 27.6, 1], [27.6, 'pausa', 0.9],        //     2 y 3: vuelve a En Cola y ya dice "Limpieza + Relleno"
    [27.77, 30.3, 1], [30.3, 'pausa', 0.6],       //     atender: pasa a Atendido y baja
    [30.52, 34.4, 1.25],                          // 3 · filtro por doctor
    [35.48, 39.4, 1.25],                          //     filtro por estado
    [40.45, 42.8, 1.1],                           //     subir en la cola
    [42.9, 46.5, 1.25],                           //     limpiar atendidos
    [46.62, 51.0, 1.2],                           //     al revés: se edita en la cola…
    [51.0, 54.5, 0.6]                             //     …y Agenda ya lo tiene (sigue debajo del cierre)
  ];
  // Encuadres: desde ese momento de la grabación, centro x (píxeles CSS de la app) y zoom. Quieto todo el paso
  // (no sigue al ratón); pasa de uno a otro en 0.6 s.
  const CAMARA_REC = [
    [2.4, 960, 1],                    // gancho: ventana completa
    [6.26, 432, 2.4],                 // presente: la casilla y el nombre
    [8.33, 1490, 2.4],                // enviar a cola: el botón y el comentario
    [10.93, 600, 1.8],                // En Cola: menú y tabla
    [13.91, 1000, 2.2],               // doctor: el selector y su menú
    [17.78, 400, 1.8, 0.6, 120],      // sincronizado 1: el menú Agenda (el clic, a la vista)
    [20.1, 1300, 2.4],                //     el comentario
    [24.41, 600, 1.8],                //     2: menú y En Cola
    [26.3, 430, 2.4],                 //     3: el tratamiento de Valeria
    [27.78, 1300, 2.0],               // atender: doctor, estado y acciones
    [30.53, 900, 1.8],                // filtro doctor
    [35.49, 800, 1.8],                // filtro estado
    [40.46, 1300, 2.0, 0.6, 376],     // subir en la cola: la flecha de Diego, centrada
    [41.5, 790, 1.35, 0.6, 376],      //     el nuevo orden, con los nombres
    [42.91, 1000, 1.4],               // limpiar atendidos
    [46.63, 600, 1.8],                // al revés: el tratamiento en la cola
    [51.01, 400, 1.8, 0.6, 120],      //     el menú Agenda (el clic, a la vista)
    [51.6, 720, 1.5, 0.6, 496]        //     la fila de Camila, de la casilla al comentario nuevo (el zoom que deja ver los dos)
  ];
  const CIERRE = 3;

  const SEGS = [];
  let v = 0;
  for (const [r0, b, c] of TRAMOS) {
    const s = b === 'pausa' ? { v0: v, v1: v + c, r0, rate: 0 } : { v0: v, v1: v + (b - r0) / c, r0, rate: c };
    SEGS.push(s); v = s.v1;
  }
  const DUR = Math.ceil(v), OUTRO = DUR - CIERRE, GANCHO = SEGS[1].v1; // DUR entero: sound.js lo usa como tamaño
  SEGS[SEGS.length - 1].v1 = DUR;
  const segAt = v => SEGS.find(s => v >= s.v0 && v < s.v1) || SEGS[SEGS.length - 1];
  const recAt = v => { const s = segAt(v); return s.r0 + (Math.min(v, s.v1) - s.v0) * s.rate; };
  // tiempo de la grabación -> tiempo del video (primer tramo que lo contiene), o null si quedó cortado
  const vidAt = r => { for (const s of SEGS) { if (!s.rate) continue; const v = s.v0 + (r - s.r0) / s.rate; if (v >= s.v0 && v < s.v1) return v; } return null; };
  const CAMARA = CAMARA_REC.map(([r, x, z], i) => { const t = i ? vidAt(r) : 0; if (t === null) throw new Error('Encuadre en un tramo cortado: ' + r); return [t, x, z]; });
  const api = { SEGS, CAMARA, DUR, OUTRO, GANCHO, segAt, recAt, vidAt };
  if (typeof module !== 'undefined') module.exports = api; else root.EDL = api;
})(this);
