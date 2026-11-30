# Clínica (clinicaElectron-Agenda-Movil-Arrastrar): corto para estados (16 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** solo Reprogramar arrastrando a Mes, a velocidad real y con pausas. Es un corte de la grabación de `clinicaElectron-Agenda-Movil` (v3); se construye igual que `cortos/Reprogramar` (ver su plan).

## Guion
1. **Gancho** (0 – 2.6 s): la Agenda de hoy, quieta, a 1.3×. "¿Otro día? / Arrástrala al calendario."
2. **Reprogramar arrastrando** (1.3×, sin moverse, para que se vea todo el recorrido) · 1 · Llévala a Mes (Carlos Méndez sobre el botón: se abre el calendario por carga) / 2 · Suéltala en el nuevo día (lunes 30) / 3 · Guarda (formulario a 1.8× y la cita en el lunes).
3. **Cierre** (13.4 – 16 s): "Reprograma / con un arrastre." y módulos: Agendar, Reprogramar, Confirmar, Vista Mes, Reportes.

## Detalle conocido
Al subir hacia "Mes", el ratón cruza el nombre de Valeria y su globo ("Indicaciones para la próxima cita") aparece menos de 0.4 s (a los 4.0 s). Quitarlo exige volver a grabar Agenda-Movil y ajustar los tiempos del completo y de los cortos.

## Archivos
`work/cortos/Arrastrar/edl.js` y `audio.wav` · `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-Arrastrar.jsx` · `npm run render -- clinicaElectron-Agenda-Movil-Arrastrar`.
