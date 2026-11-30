// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Todo se escribe en tiempo de la GRABACIÓN (rec/events.json); los tiempos del video se calculan solos.
// Si se vuelve a grabar, hay que revisar los r contra rec/events.json.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [3.31, 5.62, 0.6], [5.62, 'pausa', 0.3],         // 1 · gancho: cae la tabla de Doctores
    [5.74, 16.96, 1.1],                            // 2 · registrar: nombre, teléfono, firma, sello y guardar
    [17.06, 20.6, 1], [20.6, 'pausa', 0.5],         // 2 · v2: Ajustes > Usuarios (la lista de la clínica)
    [20.65, 29.0, 1.2],                             //     Agregar usuario: nombre, correo, contraseña y rol Doctor
    [29.85, 35.4, 1.1],                             //     vincularla: Dra. Andrea Baronte, Crear usuario y la lista con ella
    [38.16, 45.94, 1.2],                            // 3 · ella entra (login nuevo): solo ve lo suyo (la salida del admin se corta)
    [46.05, 51.87, 1], [51.87, 'pausa', 0.6],       // 4 · autoriza uno por uno y todos de una vez
    [51.94, 53.97, 1],                              // 5 · el resultado: a Pacientes…
    [55.48, 59.42, 1.2],                            //     …busca a Valeria…
    [60.16, 63.56, 1],                              //     …y en sus citas, la de hoy con su firma y su sello
    [63.61, 74.21, 1.15],                           // 6 · actualiza su firma y su sello
    [76.44, 84.06, 1.1],                            // 7 · inactiva y activa otra vez (se corta un clic que no abrió la ventana)
    [84.18, 91.24, 1.1]                             //     cambia su contraseña (sigue debajo del cierre)
  ];
  // Encuadres: desde ese momento de la grabación, centro x (píxeles CSS de la app), zoom, cuánto tarda en llegar
  // (por omisión 0.6 s) y la altura que centra (por omisión 540). Quieto todo el paso; no sigue al ratón.
  const CAMARA_REC = [ // el centro va SOBRE lo que se toca; un clic que abre algo cambia de encuadre en ese momento
    [3.31, 960, 1],                    // gancho: ventana completa
    [5.75, 1747, 2.2, 0.6, 170],      // registrar: el botón, centrado
    [6.51, 960, 1.8, 0.6, 560],        //     al hacer clic, el formulario
    [10.49, 960, 2.2, 0.6, 478],      //     la firma en el lienzo
    [12.75, 960, 2.2, 0.6, 784],       //     el sello
    [14.54, 960, 1.8, 0.6, 600],       //     guardar
    [15.35, 700, 1.6, 0.6, 300],       //     la fila nueva con su firma y su sello
    [17.07, 1640, 2.4, 0.6, 120],      // usuarios (v2): el engrane y su menú
    [19.12, 960, 2.2],                 //     la lista de usuarios
    [21.34, 960, 2.0],                 //     el formulario (y el menú de Rol y de Doctor)
    [33.45, 960, 2.2],                 //     la lista, ya con la doctora
    [38.17, 960, 1.8, 0.6, 410],      // ella entra: el login
    [42.75, 400, 1.8, 0.6, 120],       //     el menú
    [43.97, 960, 1],                   //     la app completa: su fila (firma y sello) y sus pendientes
    [46.06, 1100, 1.4, 0.6, 470],      // autorizar: pacientes, procedimientos y los botones
    [48.84, 1450, 1.8, 0.6, 430],     //     Autorizar todos: el botón y las filas que quedan
    [49.58, 960, 1.8],                //     al hacer clic, el aviso "Listo · Citas autorizadas", centrado (v2)
    [52.0, 400, 1.8, 0.6, 120],       // resultado: el menú Pacientes (después del aviso; llega antes del clic de 52.68)
    [55.48, 560, 1.8, 0.6, 170],      //     el buscador: su lado izquierdo, donde salen el texto y el resultado
    [58.01, 960, 1],                   //     el expediente
    [60.17, 500, 1.8],                //     el menú Citas
    [60.98, 700, 2.0, 0.6, 660],       //     la cita de hoy: fecha y procedimiento…
    [62.28, 1450, 2.0, 0.6, 660],      //     …doctora, firma y sello
    [63.62, 400, 1.8, 0.6, 120],      // actualizar: el menú Doctores
    [65.19, 1100, 1.8, 0.6, 270],      //     su fila y los botones
    [66.64, 960, 1.6, 0.6, 520],      //     la ventana de la firma
    [70.49, 1000, 1.8, 0.6, 270],      //     la firma nueva y el sello
    [76.45, 1173, 2.0, 0.6, 256],     // estado: el botón
    [76.89, 960, 1.8, 0.6, 590],       //     la contraseña
    [78.85, 760, 1.8, 0.6, 256],       //     el estado: Inactivo
    [81.11, 960, 1.8, 0.6, 590],      //     la contraseña otra vez
    [83.06, 760, 1.8, 0.6, 256],       //     Activo de nuevo
    [84.19, 1737, 2.0, 0.6, 170],     // contraseña: el botón
    [84.96, 960, 1.8, 0.6, 580]        //     la ventana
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
