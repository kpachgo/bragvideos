# Clínica (clinicaElectron-Inventario-Movil): plan del video (60 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** el pedido de material que se hacía en una hoja a mano, armado en un minuto en Inventario y listo para mandar por WhatsApp.

| # | Parte | Qué se ve | Letrero |
|---|---|---|---|
| 1 | Gancho | Cae el catálogo (1×); una hoja escrita a mano se tacha | "La hoja del pedido, / sin papel ni lápiz." |
| 2 | Pedidos | Pestaña Pedidos → Nuevo pedido → el editor | PEDIDOS · Empieza tu pedido |
| 3 | Agregar | 1 · "resina" y clic en Resina fluida A2 · 2 · + + (3 jeringas) · 3 · chip Ortodoncia: arco superior y ligas grises (dos clics = 2) · 4 · Renglón libre: Fresas de diamante redondas, 2 cajas | AGREGAR · 1…4 |
| 4 | Generar | Nota "Urgente la resina" → Generar pedido → aviso → el pedido #15 agrupado por categoría | GENERAR · Listo en un minuto, por categoría |
| 5 | Enviar | Copiar texto → aviso "Pedido copiado, listo para pegar en WhatsApp" (3.4×) | ENVIAR · Cópialo y mándalo por WhatsApp |
| 6 | Y además | La lista de pedidos · catálogo por categoría · agregar "Ligas rojas" · editar un generado (Rollos de algodón) | Y ADEMÁS · … |
| 7 | Cierre | Degradado, logo | "Tu pedido, / en un minuto." + módulos |

## Cómo se hizo
- Datos: `inventarioApi` en `clinicaElectron/clinicaElectron/work/mocks.js`: 27 artículos (variantes por tono, superior/inferior y color), pedidos #12–#14 de antes y guardado de catálogo y pedidos.
- `work/record.js` (base: Seguimiento-Movil). El buscador del editor se limpia fuera de cámara antes de usar los chips.
- Letreros, la hoja tachada y el cierre: `estudio/clinicaElectron/clinicaElectron-Inventario-Movil.jsx` y `Libreta.jsx`.
- Audio: `node clinicaElectron/clinicaElectron/work/sound.js clinicaElectron/clinicaElectron-Inventario-Movil/work`.
- Revisión: `node revisar.mjs clinicaElectron-Inventario-Movil` (los dos ⚠ que quedan son del último "Y además", a 1×, donde se ve la ventana completa).
