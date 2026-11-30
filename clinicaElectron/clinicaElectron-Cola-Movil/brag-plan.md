# Clínica (clinicaElectron-Cola-Movil): plan del video (51 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** la vista En Cola con el estilo final (`estructura.md`): llega un paciente, pasa a la sala de espera, se le asigna doctor, se cambia su tratamiento en Agenda y aparece en la cola, y se atiende.

## Guion
1. **Gancho** (0 – 4 s): cae la Agenda. "Del mostrador al consultorio, / sin gritar nombres." con un megáfono que vibra y se tacha (`estudio/clinicaElectron/Megafono.jsx`).
2. **Pasos clave**
   - PRESENTE · "Márcalo al llegar a la clínica": casilla Presente de Valeria Rodríguez (2.4×).
   - EN COLA · "A la sala de espera con un clic": botón Enviar a cola y el aviso (2.4×).
   - EN COLA · "Quién espera y en qué orden": menú En Cola, Valeria al final (1.8×).
   - DOCTOR · "Cada paciente, con su doctor": selector de doctor con un **menú dibujado** (el nativo no sale en la grabación) → Dra. Sofía Martínez (2.2×).
   - SINCRONIZADO, 3 sub-pasos: 1 · en Agenda, doble clic en "Limpieza" → "Limpieza + Relleno"; 2 · vuelve a En Cola; 3 · ya está actualizado (2.4×).
   - ATENDER · "Un clic cuando pasa a consulta" (2×).
3. **Y además**: filtro por doctor, filtro por estado, subir en la cola, limpiar atendidos y al revés (se edita en la cola y Agenda lo muestra).
4. **Cierre** (48 – 51 s): "Tu sala de espera, / en orden." con el degradado.

## Cómo se construye
- `work/record.js`: graba la app real con la API simulada. En Cola marca "Ocultar acciones" cada vez que se abre: un `MutationObserver` lo desmarca antes de que se pinte. Diego Castillo recibe doctor fuera de cámara (al quitar el filtro por doctor) para que al final nadie quede "Sin doctor".
- `mocks.js` (compartido): la cola guarda cambios (enviar, doctor, estado, mover, tratamiento, limpiar) y el comentario de Agenda y el tratamiento de la cola son el mismo dato, como en el backend. Doctores: Dra. Sofía Martínez, Dra. Andrea Hernández, Dr. Luis Herrera.
- `work/edl.js`: `TRAMOS` y `CAMARA_REC` en tiempo de la grabación.
- Letreros, megáfono y cierre: `estudio/clinicaElectron/clinicaElectron-Cola-Movil.jsx`.
- Audio: `node clinicaElectron/clinicaElectron/work/sound.js clinicaElectron/clinicaElectron-Cola-Movil/work`.
