// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Todo se escribe en tiempo de la GRABACIÓN (rec/events.json); los tiempos del video se calculan solos.
// Si se vuelve a grabar, hay que revisar los r contra rec/events.json.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [3.3, 5.6, 0.6], [5.6, 'pausa', 0.3],         // 1 · gancho: cae la tabla de Doctores
    [5.72, 16.9, 1.1],                            // 2 · registrar: nombre, teléfono, firma, sello y guardar
    [17.0, 19.4, 1],                              //     cerrar sesión (se corta la apertura del registro: su atajo no se muestra)
    [21.1, 28.9, 1.25],                           //     su usuario: correo, contraseña, nombre y rol Doctor
    [29.54, 34.8, 1.1],                           //     vincularla: Dra. Andrea Baronte y Crear usuario
    [35.73, 43.4, 1.2],                           // 3 · ella entra: solo ve lo suyo
    [43.59, 49.4, 1], [49.4, 'pausa', 0.6],       // 4 · autoriza uno por uno y todos de una vez
    [49.5, 51.5, 1],                              // 5 · el resultado: a Pacientes…
    [53.0, 56.9, 1.2],                            //     …busca a Valeria…
    [57.6, 61.0, 1],                              //     …y en sus citas, la de hoy con su firma y su sello
    [61.03, 71.6, 1.15],                          // 6 · actualiza su firma y su sello
    [73.85, 81.4, 1.1],                           // 7 · inactiva y activa otra vez (se corta un clic que no abrió la ventana)
    [81.52, 88.6, 1.1]                            //     cambia su contraseña (sigue debajo del cierre)
  ];
  // Encuadres: desde ese momento de la grabación, centro x (píxeles CSS de la app), zoom, cuánto tarda en llegar
  // (por omisión 0.6 s) y la altura que centra (por omisión 540). Quieto todo el paso; no sigue al ratón.
  const CAMARA_REC = [ // el centro va SOBRE lo que se toca; un clic que abre algo cambia de encuadre en ese momento
    [3.3, 960, 1],                    // gancho: ventana completa
    [5.73, 1747, 2.2, 0.6, 170],      // registrar: el botón, centrado
    [6.5, 960, 1.8, 0.6, 560],        //     al hacer clic, el formulario
    [10.44, 960, 2.2, 0.6, 478],      //     la firma en el lienzo
    [12.7, 960, 2.2, 0.6, 784],       //     el sello
    [14.5, 960, 1.8, 0.6, 600],       //     guardar
    [15.3, 700, 1.6, 0.6, 300],       //     la fila nueva con su firma y su sello
    [17.0, 1863, 2.2, 0.6, 120],      // cerrar sesión: el botón
    [18.4, 960, 1.6],                 //     el aviso
    [21.11, 960, 1.8, 0.6, 840],      // su usuario: el formulario de registro
    [29.55, 960, 2.0, 0.6, 1000],     //     vincular la doctora y crear el usuario
    [35.74, 960, 1.8, 0.6, 410],      // ella entra: el login
    [40.3, 400, 1.8, 0.6, 120],       //     el menú
    [41.5, 960, 1.35, 0.6, 400],      //     su fila (firma y sello) y sus pendientes
    [43.6, 1100, 1.4, 0.6, 470],      // autorizar: pacientes, procedimientos y los botones
    [49.51, 400, 1.8, 0.6, 120],      // resultado: el menú Pacientes
    [53.0, 790, 2.0, 0.6, 170],       //     el buscador
    [55.5, 960, 1],                   //     el expediente
    [57.61, 500, 1.8],                //     el menú Citas
    [58.4, 700, 2.0, 0.6, 660],       //     la cita de hoy: fecha y procedimiento…
    [59.7, 1450, 2.0, 0.6, 660],      //     …doctora, firma y sello
    [61.04, 400, 1.8, 0.6, 120],      // actualizar: el menú Doctores
    [62.6, 1100, 1.8, 0.6, 270],      //     su fila y los botones
    [64.05, 960, 1.6, 0.6, 520],      //     la ventana de la firma
    [67.9, 1000, 1.8, 0.6, 270],      //     la firma nueva y el sello
    [73.86, 1173, 2.0, 0.6, 256],     // estado: el botón
    [74.3, 960, 1.8, 0.6, 590],       //     la contraseña
    [76.2, 760, 1.8, 0.6, 256],       //     el estado: Inactivo
    [78.45, 960, 1.8, 0.6, 590],      //     la contraseña otra vez
    [80.4, 760, 1.8, 0.6, 256],       //     Activo de nuevo
    [81.53, 1737, 2.0, 0.6, 170],     // contraseña: el botón
    [82.3, 960, 1.8, 0.6, 580]        //     la ventana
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
