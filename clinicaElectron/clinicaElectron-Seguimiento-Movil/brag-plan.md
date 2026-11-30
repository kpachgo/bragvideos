# Clínica (clinicaElectron-Seguimiento-Movil): plan del video (56 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** el Monitor de Seguimiento. Fernanda Ruiz (ortodoncia) lleva 3 meses sin venir: la recepción la encuentra, le escribe y la llama, anota lo que dijo, le agenda la cita y el monitor ya lo sabe.

| # | Parte | Qué se ve | Letrero |
|---|---|---|---|
| 1 | Gancho | Cae el monitor completo (1×); un calendario pasa de julio a octubre y se marca "3 MESES" | "¿Quién dejó de venir? / Tu clínica ya lo sabe." |
| 2 | Monitor | Las tarjetas, con un paneo lento de Total a Cancelados | MONITOR · Quién dejó de venir, por meses |
| 3 | +3 meses | Clic en la tarjeta: la tabla se filtra a 5 | +3 MESES · Primero, los que llevan más tiempo |
| 4 | Contacto | Casillas SMS y Llamada de Fernanda (3×) | CONTACTO · 1 · Marca a quién ya le escribiste / 2 · …y a quién ya llamaste |
| 5 | Comentario | El aviso: "Puede venir mañana a las 4"; el globo sobre su nombre | COMENTARIO · 1 · Anota lo que te dijo / 2 · Queda a la vista de todos |
| 6 | Próxima cita | Agenda → mañana → Nueva cita → "Fer…" → Guardar; de vuelta, casilla Próxima cita y su ✓ (3×) | PRÓXIMA CITA · 1 · Agéndala en Agenda / 2 · El monitor ya lo sabe |
| 7 | Y además | Cancelados sin reprogramar · tratamiento Ortodoncia · encabezado con/sin cita · fecha de corte de hace un mes | Y ADEMÁS · … |
| 8 | Cierre | Degradado, logo | "Ningún paciente / sin seguimiento." + módulos |

## Cómo se hizo
- Datos: `monitorApi` en `clinicaElectron/clinicaElectron/work/mocks.js`. La última visita se cuenta hacia atrás desde hoy (los segmentos no cambian al volver a grabar); guarda SMS, Llamada y comentario; la próxima cita se busca en la agenda simulada por nombre (como el backend: futura y no cancelada).
- `work/record.js` (base: Doctores-Movil): SMS y Llamada se encienden fuera de cámara, de una en una. El menú a veces no cambia de vista: hay respaldo con `loadView`. En el formulario de la cita, el tratamiento se elige de la lista (Escape cierra el formulario).
- Letreros, calendario y cierre: `estudio/clinicaElectron/clinicaElectron-Seguimiento-Movil.jsx` y `Calendario.jsx`.
- Audio: `node clinicaElectron/clinicaElectron/work/sound.js clinicaElectron/clinicaElectron-Seguimiento-Movil/work`.
- Revisión: `node revisar.mjs clinicaElectron-Seguimiento-Movil`.
