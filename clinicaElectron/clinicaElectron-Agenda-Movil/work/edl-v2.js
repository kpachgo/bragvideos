// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Versión sin límite de 30 s (la anterior está en edl-30s.js): velocidad real, una pausa después de cada clic
// importante y un encuadre fijo por paso. Todo se escribe en tiempo de la GRABACIÓN (rec/events.json) y los
// tiempos del video se calculan solos, así que alargar una pausa no obliga a recalcular nada.
// Si se vuelve a grabar, hay que revisar los r contra rec/events.json.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [0.85, 5.4, 1.25],                      // 1 · entrada: login y cae la Agenda
    [5.55, 9.75, 1],                        // 2 · agendar: "Nueva cita", nombre y autocompletado
    [10.75, 13.6, 1],                       //     servicio y guardar (sin teclear la hora)
    [14.5, 14.8, 1], [14.8, 'pausa', 0.7],  //     la fila nueva (se salta el "Guardado")
    [14.82, 15.9, 1], [15.9, 'pausa', 0.6], // 2 · reprogramar 1: copiar la cita
    [15.95, 17.5, 1], [17.5, 'pausa', 0.6], //     2: día siguiente
    [17.6, 20.0, 1],                        //     3: pegar y guardar
    [20.95, 21.28, 0.9], [21.28, 'pausa', 0.8], //  la cita en el día nuevo (a 21.30 viene el clic en Hoy)
    [22.95, 28.6, 1.15], [28.6, 'pausa', 0.4], // 2 · confirmar: SMS, Llamada y Presente
    [28.9, 30.9, 1], [30.9, 'pausa', 0.5],  // 2 · cancelar
    [31.2, 34.5, 1.1],                      // 2 · borrar
    [34.6, 37.2, 1], [37.2, 'pausa', 0.4],  // 2 · buscar
    [38.3, 40.6, 1.15],                     // 3 · filtro por estado
    [41.75, 44.1, 1.15],                    // 3 · vista Mes
    [45.25, 47.6, 1.15],                    // 3 · posibles inasistencias
    [48.5, 50.85, 1.15],                    // 3 · resumen del día
    [51.8, 54.8, 0.75]                       // 3 · reportes (sigue debajo del cierre hasta el final)
  ];
  // Encuadres: desde ese momento de la grabación, centro x (píxeles CSS de la app) y zoom. Quieto todo el paso
  // (no sigue al ratón); pasa de uno a otro en 0.6 s. Hasta zoom ~3 se ve todo el alto de la ventana.
  const CAMARA_REC = [
    [0.85, 960, 1], [1.04, 960, 1.8], // login
    [3.16, 960, 1],                   // cae la Agenda
    [5.56, 1761, 2.2],                // agendar: el botón "Nueva cita"
    [6.55, 960, 1.8],                 //     el formulario
    [14.5, 580, 1.8],                 //     la fila nueva, legible
    [14.83, 1695, 2.4],               // reprogramar 1: el botón de copiar en la fila
    [15.96, 537, 2.4],                //     2: la flecha y la fecha
    [17.61, 1120, 1.8],               //     3: "Pegar cita" y el formulario
    [18.4, 960, 1.8],                 //     al pegar se abre el formulario: centrado
    [20.95, 580, 1.8],                //     la cita en el día nuevo, legible
    [22.95, 580, 1.8],                // confirmar: casillas y columna Contactado
    [28.9, 1091, 1.8],                // cancelar: el estado
    [31.2, 1350, 1.6],                // borrar: la papelera y el aviso
    [31.9, 980, 2.0, 0.6, 580],       //     el aviso de borrar, centrado
    [34.6, 470, 1.8],                 // buscar: el buscador
    [38.3, 960, 1]                    // "Y además" y cierre: ventana completa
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
  const CAMARA = CAMARA_REC.map(([r, x, z]) => { const t = vidAt(r); if (t === null) throw new Error('Encuadre en un tramo cortado: ' + r); return [r === 0.85 ? 0 : t, x, z]; });
  const api = { SEGS, CAMARA, DUR, OUTRO, GANCHO, segAt, recAt, vidAt };
  if (typeof module !== 'undefined') module.exports = api; else root.EDL = api;
})(this);
