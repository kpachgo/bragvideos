// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Todo se escribe en tiempo de la GRABACIÓN (rec/events.json); los tiempos del video se calculan solos.
// Si se vuelve a grabar, hay que revisar los r contra rec/events.json.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [44.4, 46.95, 0.75],                          // 1 · gancho: empieza por el final, la Agenda de mañana ya confirmada
    [5.83, 10.39, 1],                             // 2 · mensaje: Más → Recordatorios → la plantilla y "Así se verá"
    [10.39, 14.92, 1],                            // 3 · citas de mañana: fecha y Cargar pacientes
    [14.92, 26.48, 1.8], [26.48, 'pausa', 0.5],   // 4 · enviar: cada fila pasa a Enviado (la espera del lote, acelerada)
    [27.6, 33.69, 1],                             // 5 · respuesta 1: los chats nuevos y Patricia confirma (se corta cerrar la ventana)
    [33.69, 39.9, 1],                             //     2: Jorge cancela
    [39.9, 46.98, 1],                             // 6 · en la Agenda de mañana: Confirmado y Cancelado
    [46.98, 56.6, 1.25],                          // 7 · Y además: al volver a cargar, todos dicen Enviado (no se repite)
    [56.6, 58.6, 1], [58.6, 'pausa', 1.6],        //     familiares con el mismo número: un solo mensaje (quieto para leer)
    [58.6, 59.85, 1]                              //     (sigue debajo del cierre)
  ];
  // Encuadres: desde ese momento de la grabación, centro x (píxeles CSS de la app), zoom, cuánto tarda en llegar
  // (por omisión 0.6 s) y la altura que centra (por omisión 540). Quieto todo el paso; no sigue al ratón.
  // Ojo: el gancho usa la grabación desde 44.4; los encuadres de la Agenda en el paso 6 van antes de 44.4.
  const CAMARA_REC = [ // el centro va SOBRE lo que se toca; un clic que abre algo cambia de encuadre en ese momento
    [44.4, 590, 1.8, 0.6, 470],       // gancho: nombres y estado (Confirmado / Cancelado) de las citas de mañana
    [5.83, 1650, 2.2, 0.6, 180],      // Más y su menú con 🔔 Recordatorios
    [7.76, 740, 2.0, 0.6, 350],       //     al abrir, la plantilla y "Así se verá"
    [10.39, 1212, 2.0, 0.6, 280],     // citas: la fecha y Cargar pacientes
    [12.5, 960, 2.1, 0.6, 790],       //     las citas de mañana, ya marcadas
    [14.92, 960, 2.0, 0.6, 840],      // enviar: la lista y el botón; las filas pasan a Enviado
    [27.6, 240, 1.8, 0.6, 620],       // respuestas: los chats nuevos
    [30.66, 1100, 1.55, 0.6, 420],     //     el de Patricia: recordatorio, "Sí, ahí estaré" y la IA
    [33.69, 240, 1.8, 0.6, 620],      //     de vuelta a la lista
    [34.39, 1100, 1.55, 0.6, 420],     //     el de Jorge: cancela y la IA
    [39.9, 400, 1.8, 0.6, 120],       // Agenda: el menú
    [42.9, 450, 2.2, 0.6, 160],       //     la flecha al día siguiente
    [43.6, 590, 1.8, 0.6, 470],       //     Confirmado y Cancelado, sin tocar nada
    [46.98, 400, 1.8, 0.6, 120],      // Y además: el menú Mensajes
    [49.6, 1650, 2.2, 0.6, 180],      //     Más → Recordatorios
    [51.47, 1212, 2.0, 0.6, 280],     //     la fecha y Cargar
    [54.3, 960, 2.1, 0.6, 700],       //     todos dicen Enviado: no se repite
    [56.6, 960, 2.2, 0.6, 840]        //     Gabriela y Tomás Romero: un solo mensaje para 2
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
