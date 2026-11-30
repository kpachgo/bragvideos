// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Todo se escribe en tiempo de la GRABACIÓN (rec/events.json); los tiempos del video se calculan solos.
// Si se vuelve a grabar, hay que revisar los r contra rec/events.json.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [2.6, 5.2, 0.7], [5.2, 'pausa', 0.3],         // 1 · gancho: cae la Agenda
    [5.25, 8.1, 1], [8.1, 'pausa', 0.4],          // 2 · buscar 'Vale' en Agenda
    [8.18, 11.45, 1],                             //     la burbuja ámbar: 'Se le indicó una limpieza…'
    [11.58, 16.5, 1], [16.5, 'pausa', 1.7],       //     abrir en Paciente: avisos de alergia y nota, e Información
    [16.59, 20.0, 1],                             //     las secciones en orden: Historia clínica
    [20.15, 24.2, 1],                             //     Odontograma: el paneo de izquierda a derecha…
    [24.2, 26.0, 0.45],                           //     …y el resumen, despacio (la pantalla está quieta): lo que falta y lo hecho
    [26.13, 29.4, 1],                             //     Endodoncia / Cirugía
    [29.48, 32.7, 1],                             //     Diagnóstico final
    [32.82, 35.5, 1],                             //     Radiografías y fotografías
    [35.58, 44.6, 1],                             //     el visor: su foto, la panorámica y doble clic para ampliar
    [45.42, 48.7, 1],                             //     Impresiones
    [48.77, 54.2, 1],                             //     Citas: de izquierda a derecha
    [54.32, 58.85, 1.2],                          // 3 · registro histórico: otra fecha (se corta el aviso 'cargado')
    [60.0, 63.25, 0.8]                            //     el odontograma del 30 de agosto (sigue debajo del cierre)
  ];
  // Encuadres: desde ese momento de la grabación, centro x (píxeles CSS de la app), zoom y, si hace falta, cuánto tarda
  // en llegar (por omisión 0.6 s; más largo = paneo suave) y la altura que centra (por omisión 540). Quieto todo el paso
  // (no sigue al ratón); pasa de uno a otro en 0.6 s. "Recorrer" una tabla ancha son dos encuadres seguidos.
  const CAMARA_REC = [ // el centro x va SOBRE lo que se toca; un clic que abre algo cambia de encuadre en ese momento
    [2.6, 960, 1],                    // gancho: ventana completa
    [5.26, 464, 2.0],                 // buscar: el buscador y la fila de Valeria
    [8.19, 300, 3.0],                 // la burbuja y su nota
    [11.59, 1747, 2.4],               // abrir: el botón, centrado
    [12.33, 960, 1],                  //     al hacer clic, el expediente completo
    [13.9, 1440, 2.0],                //     notas, alergias (roja), evolución y avisos
    [15.6, 950, 1.6],                 //     Información: los datos de contacto
    [16.6, 500, 1.8],                 // historia clínica: el menú
    [17.36, 950, 1.6],                //     motivo, historia médica y exámenes
    [20.16, 500, 1.8],                // odontograma: el menú
    [20.9, 640, 2.0],                 //     empieza a la izquierda (18 a 11, 48 a 41)…
    [21.55, 1320, 2.0, 2.3],          //     …y la recorre suave hasta la derecha (38): 2.3 s de paneo
    [24.25, 730, 2.4, 0.6, 880],      //     el resumen de cerca (centrado en su altura): lo que le falta…
    [25.1, 1450, 2.4, 0.6, 880],      //     …y lo que ya se hizo (ya realizados)
    [26.14, 500, 1.8, 0.6, 540],      // endodoncia: el menú (vuelve a la altura de siempre)
    [26.9, 1090, 1.4],                //     los datos de la endodoncia
    [29.49, 500, 1.8],                // diagnóstico: el menú
    [30.24, 800, 1.6],                //     el diagnóstico y las notas
    [32.83, 500, 1.8],                // fotos: el menú
    [33.6, 780, 1.3],                 //     las miniaturas
    [35.59, 443, 2.0],                //     la foto de Valeria
    [36.3, 960, 1.4],                 //     el visor (y el doble clic que amplía)
    [38.1, 1250, 1.3],                //     la foto entera y la flecha Siguiente
    [45.43, 500, 1.8],                // impresiones: el menú
    [46.2, 945, 1.35],                //     los documentos
    [48.78, 500, 1.8],                // citas: el menú
    [49.55, 700, 2.0],                //     a la izquierda: fecha, procedimiento y nota
    [51.3, 1450, 2.0],                //     a la derecha: valor, abono, saldo, doctora, firma y sello
    [54.33, 500, 1.8],                // registro histórico: el menú Odontograma
    [55.1, 1091, 1.8],                //     el selector de fecha y su menú
    [60.0, 1090, 1.35]                //     el odontograma del 30 de agosto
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
  const CAMARA = CAMARA_REC.map(([r, ...resto], i) => { const t = i ? vidAt(r) : 0; if (t === null) throw new Error('Encuadre en un tramo cortado: ' + r); return [t, ...resto]; });
  const api = { SEGS, CAMARA, DUR, OUTRO, GANCHO, segAt, recAt, vidAt };
  if (typeof module !== 'undefined') module.exports = api; else root.EDL = api;
})(this);
