# Clínica (clinicaElectron-Servicios-Movil): plan del video (54 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** que vale la pena ser ordenado. El servicio se crea una vez con su nombre y precio, y después en Agenda y en Cobro basta con teclear 4 letras.
Historia: "Blanqueamiento dental" ($200) recorre la clínica con el mismo paciente, Roberto Salazar.

## Guion
1. **Gancho** (0 – 4 s): cae la tabla de Servicios. "Escríbelo una vez, / úsalo en toda la clínica." con una cajita donde se teclea "Blan" y se completa sola en "Blanqueamiento dental ✓" (`estudio/clinicaElectron/Autocompletar.jsx`).
2. **Pasos clave**
   - SERVICIOS · "Créalo una vez, con su precio": Agregar servicio → nombre y precio → aparece en la tabla.
   - AUTOCOMPLETADO, 2 sub-pasos: 1 · "Rober" → Roberto Salazar; 2 · "Blan" → Blanqueamiento dental (en la cita nueva; teclear la hora se corta).
   - COBRO, 3 sub-pasos: 1 · $ Cobrar en Agenda abre Cobro con el paciente elegido; 2 · "Blan" → el servicio a $200 al carrito; 3 · Tarjeta, Guardar, y el total del día sube de $425 a $625.
3. **Y además**: buscar cuentas por tratamiento (salen las dos de "Blanqueamiento dental"), el reporte del mes filtrado por ese tratamiento y cambiar un precio con doble clic (Limpieza dental $35 → $40).
4. **Cierre** (51 – 54 s): "Ordenado una vez, / rápido siempre."

## Cómo se construye
- `work/record.js` (base: el de clinicaElectron-Cola-Movil): Servicios se abre después del login; antes de buscar cuentas, la página baja hasta la tabla fuera de cámara.
- `mocks.js` (compartido): servicios y cuentas guardan cambios, y el reporte mensual tiene análisis (totales, por día, por forma de pago, tratamiento y doctor). "Blanqueamiento" se quitó del catálogo y Camila tiene "Blanqueamiento dental" en Agenda y en su cuenta, para que no haya dos nombres del mismo servicio.
- `work/edl.js`: `TRAMOS` y `CAMARA_REC` en tiempo de la grabación. La fila de Servicios va a 1.27×, el máximo en que caben el nombre y el precio a la vez.
- Letreros, cajita y cierre: `estudio/clinicaElectron/clinicaElectron-Servicios-Movil.jsx`.
- Audio: `node clinicaElectron/clinicaElectron/work/sound.js clinicaElectron/clinicaElectron-Servicios-Movil/work`.
