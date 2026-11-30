# Clínica (clinicaElectron-Paciente-Movil): plan del video (64 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** que con un clic desde la Agenda se tiene toda la historia del paciente, sin archiveros ni carpetas. Nada se edita: el expediente de Valeria Rodríguez ya está lleno.

## Guion
1. **Gancho** (0 – 4 s): cae la Agenda. "Sin archiveros ni carpetas: / su historia, en un clic." con un archivero que se sacude (cajones y hojas), se tacha, y al lado un cursor que hace clic (`estudio/clinicaElectron/Archivero.jsx`).
2. **Pasos clave**
   - AGENDA · "Encuéntrala por su nombre": "Vale" en el buscador.
   - AGENDA · "Lo pendiente, a la vista": el ratón sobre la burbuja ámbar → "Se le indicó una limpieza para la próxima cita" (3×).
   - EXPEDIENTE · "Su expediente, en un clic": 🔍 Abrir en Paciente; el expediente con su foto.
   - ALERTAS · "Sus alergias, antes de atender": avisos "Alérgica a la penicilina: no recetar amoxicilina." y de la próxima cita, tarjeta roja de Alergias (2×).
   - INFORMACIÓN · "Sus datos de contacto, a la mano" (1.6×, tras las alertas).
   - Las secciones del expediente, en el orden del menú, cada una con su letrero:
     HISTORIA CLÍNICA · "Motivo, antecedentes y exámenes" ·
     ODONTOGRAMA · "1 · Su boca, pieza por pieza" (paneo suave de izquierda a derecha, 2×, 2.3 s) / "2 · Lo que le falta" / "3 · Lo que ya se hizo" (el resumen, 2.4× y centrado en su altura) ·
     ENDODONCIA / CIRUGÍA · "Cada tratamiento, con su detalle" · DIAGNÓSTICO FINAL · "El plan de tratamiento, por escrito" ·
     RADIOGRAFÍAS Y FOTOGRAFÍAS · "Registro fotográfico" (su foto y la panorámica en el visor) / "Doble clic para ampliar" ·
     IMPRESIONES · "Documentos y consentimientos" ·
     CITAS · "Registra cada visita en su expediente" (recorrido de izquierda a derecha, 2×): Limpieza $30, Endodoncia multirradicular pieza 36 $300 (saldo $150), Blanqueamiento dental $200.
3. **Y además**: "Registro histórico del odontograma" (el del 30 de agosto, con menos tratamientos).
4. **Cierre**: "Cada paciente, / en un solo lugar."

## Cómo se construye
- `work/record.js` (base: el de Servicios). El aviso "Odontograma cargado" se corta en `edl.js`.
- `mocks.js` (compartido): Valeria con alergia, nota del paciente, nota para la próxima cita (también en su fila de Agenda), foto principal y radiografías, 3 citas autorizadas con firma y sello SVG ficticios, y 3 versiones del odontograma (5, 6, 7) con la marca "Realizado" (RL) en lo hecho.
- `harness.js` sirve `clinicaElectron/img` en `/fotos/` (fotos y radiografías de ejemplo que dio el usuario).
- `work/edl.js`: `TRAMOS` y `CAMARA_REC` en tiempo de la grabación.
- Letreros, archivero y cierre: `estudio/clinicaElectron/clinicaElectron-Paciente-Movil.jsx`.
- Audio: `node clinicaElectron/clinicaElectron/work/sound.js clinicaElectron/clinicaElectron-Paciente-Movil/work`.
