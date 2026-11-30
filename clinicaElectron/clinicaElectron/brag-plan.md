# Clínica (clinicaElectron): plan del video (tono default, 1920×1080, 30 fps, unos 23 s)

**Qué es:** una app de escritorio (Electron) para clínicas dentales. Reúne en un solo lugar la agenda, el expediente con odontograma, la cola de espera, los cobros, los mensajes de WhatsApp atendidos por IA, el seguimiento de pacientes y el inventario.
**Para quién:** clínicas dentales pequeñas y medianas: recepción, doctores y administración.
**Qué la distingue:** el odontograma interactivo dentro del expediente y una IA que agenda citas por WhatsApp.
**Gancho:** el login real con su fondo de clínica. Se teclea el usuario y se entra. "Tu clínica dental, en una sola app."
**Remate:** "Nueve módulos. Una sola app." con los nombres de los módulos.

## Cómo se construye
Se usa la app real: `frontend/` se sirve sin modificarla y la API se reemplaza por respuestas ficticias (`work/mocks.js`, `work/harness.js`). No se toca el backend ni la base de datos. La sesión se graba en tiempo real con el screencast de Edge, así salen las animaciones reales: tablas que caen, el deslizamiento entre vistas y el diente de carga. Encima se montan los textos y un cursor.

## Datos ficticios
Todos los pacientes, doctores, teléfonos, montos y chats son inventados. La usuaria demo es "Dra. Sofía Martínez" con el correo demo@clinica.test.

## Guion
| # | Tiempo | Escena | Texto |
|---|---|---|---|
| 1 | 0.0–3.6 | **Login.** Se teclean el correo y la contraseña, clic en Entrar. | Tu clínica dental, en una sola app. |
| 2 | 3.6–6.4 | **Agenda.** Entra la vista y las citas del día caen fila por fila. | Agenda del día |
| 3 | 6.4–10.4 | **Pacientes.** Carga el expediente (diente de carga), clic en Odontograma. | Expediente con odontograma |
| 4 | 10.4–13.6 | **Mensajes.** Chat de WhatsApp en el que la IA agenda una limpieza. | La IA agenda por WhatsApp |
| 5 | 13.6–19.6 | **Recorrido por el menú.** En Cola, Cobros, Seguimiento, Inventario, Doctores y Servicios, aproximadamente 1 s cada una, con el deslizamiento real. | Nombre de cada vista |
| 6 | 19.6–23.0 | **Cierre.** Fondo del login desenfocado, título y fila de módulos. | Nueve módulos. Una sola app. |

## Sonido
Pad suave con pulso ligero en La mayor, a 120 bpm. Tecleo suave en el login y clics apagados en los cambios de vista, todo debajo de la música.
