// Lista de cortes que comparten video.html (navegador) y sound.js (node). Tiempos en segundos.
// Todo se escribe en tiempo de la GRABACIÓN (rec/events.json); los tiempos del video se calculan solos.
// Si se vuelve a grabar, hay que revisar los r contra rec/events.json.
(function (root) {
  // [r0, r1, velocidad] reproduce la grabación; [r, 'pausa', s] congela ese cuadro s segundos
  const TRAMOS = [
    [3.29, 5.92, 0.8],                            // 1 · gancho: cae el catálogo
    [5.92, 10.19, 1],                             // 2 · Pedidos → Nuevo pedido
    [10.19, 14.21, 1],                            // 3 · agregar 1: busca "resina" y un clic
    [14.21, 17.16, 1],                            //     2: la cantidad con +
    [17.68, 23.42, 1],                            //     3: por categoría (se corta el buscador que se limpia)
    [23.42, 29.48, 1],                            //     4: renglón libre
    [29.48, 31.69, 1],                            // 4 · generar: la nota…
    [31.69, 37.19, 1],                            //     …Generar, confirmar y el pedido agrupado por categoría
    [37.19, 40.49, 1], [40.49, 'pausa', 0.4],     // 5 · copiar para WhatsApp y su aviso
    [40.49, 43.2, 1.1],                           // 6 · Y además: la lista de pedidos
    [43.2, 46.93, 1.1],                           //     el catálogo por categoría
    [46.93, 53.65, 1.15],                         //     agregar un artículo
    [53.65, 56.6, 1.2],                           //     editar un pedido generado: abrirlo…
    [57.0, 62.6, 1.15], [62.6, 'pausa', 1.0],     //     …Editar, agregar y guardar
    [62.6, 64.5, 1]                               //     (sigue debajo del cierre)
  ];
  // Encuadres: desde ese momento de la grabación, centro x (píxeles CSS de la app), zoom, cuánto tarda en llegar
  // (por omisión 0.6 s) y la altura que centra (por omisión 540). Quieto todo el paso; no sigue al ratón.
  const CAMARA_REC = [ // el centro va SOBRE lo que se toca; un clic que abre algo cambia de encuadre en ese momento
    [3.29, 960, 1],                   // gancho: ventana completa
    [5.92, 420, 2.0, 0.6, 170],       // la pestaña Pedidos
    [7.4, 1650, 2.0, 0.6, 200],       //     Nuevo pedido
    [8.88, 960, 1.1, 0.6, 420],       //     al hacer clic, el editor: catálogo a la izquierda, pedido a la derecha
    [10.19, 600, 1.8, 0.6, 330],      // buscar: el buscador, la lista y donde cae el renglón
    [14.21, 820, 2.2, 0.6, 280],      // cantidad: el nombre y los botones − 3 +
    [17.68, 640, 1.6, 0.6, 420],      // categoría: el chip Ortodoncia, la lista y los renglones con su cantidad
    [23.42, 640, 1.6, 0.6, 500],      // renglón libre: el botón y el renglón nuevo
    [26.5, 900, 1.8, 0.6, 381],       //     su unidad y su cantidad
    [29.48, 1000, 1.4, 0.6, 420],     // la nota del pedido
    [31.69, 1650, 2.0, 0.6, 470],     // Generar pedido
    [32.33, 980, 2.0, 0.6, 590],      //     al hacer clic, el aviso centrado
    [33.6, 510, 1.8, 0.6, 360],       //     el pedido agrupado por categoría
    [37.19, 760, 2.0, 0.6, 500],      // Copiar texto
    [37.9, 1720, 3.4, 0.6, 90],      //     al hacer clic, el aviso "listo para pegar en WhatsApp"
    [40.49, 600, 1.4, 0.6, 300],      // Y además: la lista de pedidos
    [43.2, 700, 1.4, 0.6, 400],       //     el catálogo por categoría
    [46.93, 1650, 2.0, 0.6, 210],     //     Agregar artículo
    [47.62, 960, 2.0, 0.6, 610],      //     al hacer clic, su ventana
    [51.2, 700, 1.4, 0.6, 400],       //     el artículo nuevo en la lista
    [53.65, 960, 1],                  //     editar un generado: la lista (ventana completa)
    [55.9, 500, 1.4, 0.6, 380],       //     al abrirlo, el pedido y su botón Editar
    [57.4, 960, 1]                    //     al editar, el editor completo (agrega y guarda de lado a lado)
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
