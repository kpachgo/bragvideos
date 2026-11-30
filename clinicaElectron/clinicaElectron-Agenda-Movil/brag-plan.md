# Clínica (clinicaElectron-Agenda-Movil): plan del video, versión 3 (83 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** la Agenda actualizada (noviembre de 2026), en la app de **escritorio** dentro de una ventana sobre el degradado, con un encuadre fijo por paso. La versión 2 (46 s) está en `brag-v2.mp4` / `brag-plan-v2.md` / `work/edl-v2.js` / `work/record-v2.js` / `work/rec-v2/`, y la de 30 s en `brag-30s.mp4`.

**Reglas del usuario:** la IA solo se menciona en los videos de Mensajes. En Agenda no se nombra: la sección "Hecho por la IA desde Mensajes" de Reportes se oculta al grabar, y el aviso de hora llena no dice de dónde sale el tope. Tampoco sale la campana con las solicitudes de la app del paciente, que todavía está en desarrollo.

## Guion
1. **Gancho** (0 – 3.6 s): el login nuevo y la Agenda que cae. "La agenda de tu clínica, / sin libretas ni Excel."
2. **Pasos clave**
   - AGENDAR · "Lista en segundos, con autocompletado": Roberto Salazar, Limpieza dental, 10:00 am.
   - HORA LLENA · "Te avisa antes de saturar la hora": "A las 10:00 AM ya hay 2 citas y el tope es 2 por hora" (2.4×) → Cambiar hora → 4:00 pm → la fila nueva.
   - MOVER · "Arrástrala a su nueva hora": Gabriela (2:30 PM) se arrastra debajo de Daniela y queda a la 1:00 PM.
   - DESHACER · "¿Te equivocaste? Ctrl + Z": la tecla dibujada en pantalla; Gabriela vuelve a las 2:30.
   - REPROGRAMAR (con clic) · 1 · Copia la cita / 2 · Elige el nuevo día / 3 · Pega y guarda (Mariana López al sábado 28).
   - O ARRASTRANDO · 1 · Llévala a Mes (se abre el calendario por carga) / 2 · Suéltala en el nuevo día / 3 · Guarda (Carlos Méndez al lunes 30).
   - NOTA DEL DÍA · "Un aviso para todo el equipo": "No estará la doctora en la tarde, no agendar" (en el lunes 30).
   - CONFIRMAR · "Llamadas, mensajes y quién ya llegó". CANCELAR · "Con un solo clic".
3. **Y además** (~2 s cada uno): borrar, buscar, filtros, el mes por carga (el lunes 30 con 📌 y su globo), inasistencias, resumen del día y reportes.
4. **Cierre** (80 – 83 s): "Cada cita, / en su lugar." con el logo de InciSoft.

## Cómo se construye
- `work/record.js`: graba 1920×1080 CSS a 1.5×. Pone `mocks.topePorHora = 2` (el tope por omisión es 0, para que los otros videos no cambien). Arrastra con `page.mouse.down/move/up` desde la zona libre a la derecha del nombre (`td.agenda-col-nombre`; la primera celda es Contactado, que está oculta). `window.__tecla` dibuja "Ctrl + Z".
- `mocks.js` (compartido): `/api/agenda/ocupacion-hora` y las notas del día (`/api/agenda/notas`, con GET/POST/PUT/DELETE).
- `work/edl.js`: `TRAMOS` y `CAMARA_REC` en tiempo de la grabación. Ahora el 5º valor (la altura) sí llega a `video.html`.
- Letreros y cierre: `estudio/clinicaElectron/clinicaElectron-Agenda-Movil.jsx`.
- Audio: `node ../../clinicaElectron/work/sound.js .` desde `work/`.
- Ojo: en Mes, un día que no se ha abierto muestra citas inventadas por `delMes`. Al abrirlo se ven sus 3 fijas más las agregadas (el lunes 30 pasa de 5 a 4).
