# Clínica (clinicaElectron-Agenda): plan del video (30 s, 1920×1080 → 2K, 30 fps)

**Qué muestra:** cómo se usa la Agenda de la app de clínica dental, de punta a punta.
**Para quién:** recepción y administración de clínicas dentales.

## Cómo se construye
Se graba la app real con la API simulada. Se reutilizan `harness.js` y `mocks.js` del primer video (`clinicaElectron/clinicaElectron/work`): la agenda guarda cambios por fecha y trae un mes completo para la vista Mes y los reportes. `work/record.js` hace todo el recorrido en una sola grabación (~55 s). Lo que solo prepara la siguiente parte se marca como `fuera` y se corta. `work/edl.js` define los cortes. `work/video.html` solo reproduce la grabación. Los letreros y el cierre están en `estudio/clinicaElectron/clinicaElectron-Agenda.jsx` (híbrido). El audio sale de `node ../../clinicaElectron/work/sound.js .`.

## Guion
| Parte | Tiempo | Qué se ve | Letrero |
|---|---|---|---|
| 1 · Entrada | 0 – 3.3 s | Login con su fondo → Entrar → cae la Agenda | "La agenda de tu clínica, / sin libretas ni Excel." |
| 2 · Agendar | 3.3 – 8.3 s | Nueva cita → Roberto Salazar (se llena el teléfono) → Limpieza dental → Guardar → fila nueva | AGENDAR · "Lista en segundos, con autocompletado" |
| 2 · Reprogramar | 8.3 – 12.1 s | Copiar → día siguiente → Pegar Cita → Guardar | REPROGRAMAR · "Otro día, sin volver a escribir nada" |
| 2 · Confirmar | 12.1 – 16 s | Se encienden SMS, Llamada y Presente → 📞 a Lucía, 🧍 a Camila | CONFIRMAR · "Llamadas, mensajes y quién ya llegó" |
| 2 · Cancelar | 16 – 17.5 s | Estado → Cancelado | CANCELAR · "Con un solo clic" |
| 2 · Borrar | 17.5 – 19.5 s | Papelera → confirmar → la fila sale | BORRAR · "Siempre con confirmación" |
| 2 · Buscar | 19.5 – 21 s | "Vale" → Valeria | BUSCAR · "Cualquier paciente, al instante" |
| 3 · Y además | 21 – 27 s | 1.2 s cada uno: filtro Pendiente, vista Mes, posibles inasistencias, resumen del día, reportes | Y ADEMÁS · Filtra por estado o contacto · Todo el mes de un vistazo · Detecta quién no vino · El día en números · Reportes por semana y mes |
| 4 · Cierre | 27 – 30 s | Fondo, lema y funciones | "Cada cita, / en su lugar." |

Las acciones van a 1.35× como máximo. Se saltan el tecleo de la hora y el "Guardado" para que se vea cada resultado.
