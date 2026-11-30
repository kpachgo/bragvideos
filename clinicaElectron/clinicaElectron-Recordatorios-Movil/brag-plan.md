# Clínica (clinicaElectron-Recordatorios-Movil): plan del video (52 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** solo los recordatorios de la vista Mensajes (el resto de la vista aún se está puliendo). Los recordatorios de las citas de mañana salen en un lote; los pacientes contestan por WhatsApp, la IA les responde y la Agenda queda con Confirmado y Cancelado sin tocar nada.

| # | Parte | Qué se ve | Letrero |
|---|---|---|---|
| 1 | Gancho | **Empieza por el final**: la Agenda de mañana ya con Confirmado y Cancelado (1.8×); un teléfono que suena y se tacha | "Tus citas se confirman / mientras tú atiendes." |
| 2 | Mensaje | Más → 🔔 Recordatorios → la plantilla y "Así se verá" | MENSAJE · Uno solo, con cada nombre |
| 3 | Citas | Fecha de mañana → Cargar pacientes: 8 citas marcadas | CITAS · Las de mañana, ya marcadas |
| 4 | Enviar | Enviar recordatorios → cada fila pasa a Enviado (la espera, a 1.8×) | ENVIAR · Salen solos, con pausas |
| 5 | Respuestas | 1 · Patricia: "Sí, ahí estaré 🙌" y la IA confirma · 2 · Jorge: "No voy a poder ir…" y la IA cancela · 3 · la Agenda de mañana: Confirmado y Cancelado | RESPUESTAS · 1…3 |
| 6 | Y además | Al volver a cargar, todos dicen Enviado · Gabriela y Tomás Romero (mismo número): un solo mensaje | Y ADEMÁS · … |
| 7 | Cierre | Degradado, logo | "Tus citas, / confirmadas solas." + módulos |

## Cómo se hizo
- Datos: `recordatoriosApi` en `clinicaElectron/clinicaElectron/work/mocks.js`. Mañana trae 8 citas fijas; el lote "envía" uno cada 0.9 s (en la app son 20–45 s) y crea su chat; al terminar contestan Patricia, Sandra, Kevin y Rocío (confirman) y Jorge (cancela), la IA responde y la cita cambia, como `aiAppointmentAction.service.js`. Todo avanza con el reloj en cada consulta de Mensajes o Agenda.
- `work/record.js` (base: Seguimiento-Movil): la barra de herramientas de Mensajes se deja abierta (localStorage); 🔔 Recordatorios está en el menú "Más"; mientras el lote se envía se mueve el ratón real para que el screencast no se detenga.
- El gancho reutiliza la grabación de la Agenda (r 44.4–46.95): en `CAMARA_REC`, los encuadres del paso de la Agenda van antes de 44.4.
- Letreros, teléfono y cierre: `estudio/clinicaElectron/clinicaElectron-Recordatorios-Movil.jsx` y `Telefono.jsx`.
- Audio: `node clinicaElectron/clinicaElectron/work/sound.js clinicaElectron/clinicaElectron-Recordatorios-Movil/work`.
- Revisión: `node revisar.mjs clinicaElectron-Recordatorios-Movil`.
