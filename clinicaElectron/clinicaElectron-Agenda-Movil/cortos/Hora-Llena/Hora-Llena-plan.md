# Clínica (clinicaElectron-Agenda-Movil-Hora-Llena): corto para estados, vertical

**Qué muestra:** Hora llena, a velocidad real y con pausas. Es un corte de la grabación de `clinicaElectron-Agenda-Movil` (v3); se construye igual que `cortos/Reprogramar` (ver su plan).

## Guion
- Gancho (0 – 2.6 s): el formulario de Roberto Salazar ya lleno. "¿Dos citas / a la misma hora?"
- HORA LLENA
- 1
- Elige la hora (10:00 am) / 2
- Si ya está llena, te avisa ("A las 10:00 AM ya hay 2 citas y el tope es 2 por hora", 2.4×) / 3
- Cambia la hora y guarda (4:00 pm y la fila nueva)
- Cierre (11.4 – 14 s): "Sin citas / encimadas."

## Archivos
`work/cortos/Hora-Llena/edl.js` y `audio.wav` · `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-Hora-Llena.jsx` · `npm run render -- clinicaElectron-Agenda-Movil-Hora-Llena`.
