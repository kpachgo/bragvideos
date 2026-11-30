# LOTIFI, todos los módulos: plan del video (tono default, 1920×1080, 20 s)

**Qué es:** LOTIFI es un sistema web para lotificadoras que venden lotes a plazos. Tiene seis módulos: Clientes, Lotificaciones, Contratos, Pagos, Deudores y Reportes.
**Para quién:** quienes administran una lotificadora y hoy llevan clientes, cuotas y mora en papel o en hojas sueltas.
**Idea:** un recorrido por los seis módulos. Primero el panel principal real con sus 6 tarjetas, después un paseo de unos 2 segundos por la pantalla real de cada módulo, con datos en movimiento.
**Gancho:** "Tu lotificadora, en seis módulos."
**Remate:** LOTIFI con sus seis módulos y el lema "Tu lotificadora, completa."

## Identidad visual
Se usan el HTML y el CSS reales de las 7 páginas (`index`, `cliente`, `lotificaciones`, `contratos`, `pagos`, `deudores`, `reportes`), extraídos a `work/pages.css`. Cada pantalla conserva su hero, sus títulos de sección, sus tablas y sus colores. A la izquierda hay un menú con los 6 módulos (con los mismos emojis de las tarjetas del panel), que marca el módulo activo y muestra una frase corta.

## Datos ficticios
Todos los nombres, lotificaciones, DUI, montos y KPIs son inventados. La cuota del contrato se calcula con la misma fórmula PMT de `contratos.js`: $10,800 a 72 meses al 16 % anual da una cuota de $234.27.

## Guion
| # | Tiempo | Escena | Texto |
|---|---|---|---|
| 1 | 0.0–2.4 | **Gancho.** Fondo oscuro. | Tu lotificadora, en seis módulos. |
| 2 | 2.4–5.0 | **Panel principal.** Las 6 tarjetas entran con `reveal-up`. | Seis módulos. Un solo panel. |
| 3 | 5.0–7.1 | **Clientes.** El listado se llena fila por fila. | Registra una vez, úsalo siempre. |
| 4 | 7.1–9.2 | **Lotificaciones.** El catálogo de proyectos con sus ubicaciones. | Lotificaciones, polígonos y lotes. |
| 5 | 9.2–11.3 | **Contratos.** Se escribe el precio, la prima y el plazo, y aparece la cuota automática PMT. | Cuota calculada al instante. |
| 6 | 11.3–13.4 | **Pagos.** Estado de cuenta: cuota atrasada con la mora calculada. | La mora ya viene calculada. |
| 7 | 13.4–15.5 | **Deudores.** "Clientes en Mora": cuotas vencidas, días de atraso y monto en mora. | Quién debe, y cuánto. |
| 8 | 15.5–17.6 | **Reportes.** Las 4 tarjetas de resumen cuentan hacia arriba. | Resumen financiero en un vistazo. |
| 9 | 17.6–20.0 | **Cierre.** LOTIFI y los seis módulos. | Tu lotificadora, completa. |

## Sonido
120 BPM en La menor (Am–F–C–G): pad, arpegio y bombo suave desde el panel. Cada cambio de módulo lleva una nota del acorde que sube, para que el recorrido suene como una escalera. Teclas y clics bajos, y un acorde de Do mayor al final.
