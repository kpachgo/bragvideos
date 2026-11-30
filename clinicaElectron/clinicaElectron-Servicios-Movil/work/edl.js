// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Todo se escribe en tiempo de la GRABACIÓN (rec/events.json); los tiempos del video se calculan solos.
// Si se vuelve a grabar, hay que revisar los r contra rec/events.json.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [3.51, 5.7, 0.6], [5.7, 'pausa', 0.4],        // 1 · gancho: cae la tabla de Servicios
    [5.72, 13, 1.1], [13, 'pausa', 0.6],      // 2 · crear: Agregar servicio, nombre, precio y guardar
    [13.37, 15.5, 1],                             //     a Agenda
    [15.68, 19.95, 1], [19.95, 'pausa', 0.5],     //     nueva cita: 'Rober' -> Roberto Salazar
    [20.98, 24, 1], [24, 'pausa', 0.6],       //     comentario: 'Blan' -> Blanqueamiento dental (sin teclear la hora)
    [24, 26.4, 1.1],                            //     guardar y la cita nueva
    [26.55, 29.1, 1],                             //     cobrar: Cobro abre con Roberto ya elegido
    [29.1, 32.5, 1], [32.5, 'pausa', 0.6],        //     servicio: 'Blan' -> con su precio, al carrito
    [33.2, 39, 1.1], [39, 'pausa', 0.8],      //     forma de pago, guardar y suben los totales del día
    [39.98, 42.95, 1.15],                         // 3 · buscar cuentas por tratamiento
    [44, 50.8, 1.3],                            //     reporte del mes por tratamiento
    [51.68, 56.1, 1], [56.1, 'pausa', 1.5],       //     cambiar un precio y verlo
    [56.1, 58.1, 0.7]                             //     (sigue debajo del cierre)
  ];
  // Encuadres: desde ese momento de la grabación, centro x (píxeles CSS de la app) y zoom. Quieto todo el paso
  // (no sigue al ratón); pasa de uno a otro en 0.6 s.
  const CAMARA_REC = [ // el centro x va SOBRE lo que se toca; un clic que abre algo cambia de encuadre en ese momento
    [3.51, 960, 1],                   // gancho: ventana completa
    [5.73, 1746, 2.2],                // crear: el botón Agregar servicio, centrado
    [6.5, 960, 1.8],                  //     al hacer clic, el formulario
    [12, 890, 1.27],                //     la fila nueva: a 1.27× caben nombre y precio
    [13.38, 400, 1.8],                // a Agenda: el menú (asoma el borde izquierdo de la ventana)
    [15.69, 1761, 2.2],               // nueva cita: el botón, centrado
    [16.45, 960, 1.8],                //     al hacer clic, el formulario y el autocompletado del paciente
    [20.99, 960, 2.4],                //     el comentario y el autocompletado del servicio
    [25, 1500, 1.8],                //     la cita nueva y su botón Cobrar
    [26.56, 1721, 2.4],               // cobrar: el botón, centrado
    [27.35, 700, 1.8],                //     al hacer clic, Cobro con el paciente elegido
    [29.11, 600, 2.0],                //     el servicio que se teclea y su autocompletado
    [31.75, 755, 1.5],                //     al elegirlo, el carrito entero: servicio, precio y subtotal
    [33.21, 1659, 2.0],               //     resumen, forma de pago y guardar, centrados
    [37.3, 750, 1.6],                 //     los totales del día suben
    [39.99, 760, 1.5],                // buscar cuentas
    [44.01, 1757, 1.8],               // reporte: el botón, centrado
    [44.72, 960, 1.5],                //     al hacer clic, el reporte
    [51.69, 890, 1.27]                // precio: Servicios, nombre y precio a la vez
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
