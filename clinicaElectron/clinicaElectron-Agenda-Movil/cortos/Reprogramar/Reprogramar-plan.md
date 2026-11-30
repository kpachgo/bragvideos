# Clínica (clinicaElectron-Agenda-Movil-Reprogramar): corto para estados (15 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** solo Reprogramar con clic, a velocidad real y con pausas, para un estado de WhatsApp. Es un corte de la grabación de `clinicaElectron-Agenda-Movil` (v3), sin volver a grabar.

## Guion
1. **Gancho** (0 – 2.6 s): la Agenda de hoy, quieta, a 1.4× (deja fuera el aviso del Ctrl+Z). "¿Cambió de día? / Muévela en segundos."
2. **Reprogramar** · 1 · Copia la cita (2.4×) / 2 · Elige el nuevo día (2.4×) / 3 · Pega y guarda (1.8×) → Mariana López en el sábado 28.
3. **Cierre** (12.4 – 15 s): "Reprograma / sin volver a escribir." y módulos: Agendar, Reprogramar, Confirmar, Vista Mes, Reportes.

## Cómo se construye (modelo para los demás cortos)
- Vive dentro de su video: `clinicaElectron-Agenda-Movil/cortos/Reprogramar/` (mp4, jpg, texto y plan, con el nombre del tema) y `work/cortos/Reprogramar/` (`edl.js` y `audio.wav`).
- Usa la misma grabación (`work/rec`) y el mismo `video.html`, con `?corto=Reprogramar`: no se copia nada.
- `edl.js`: `TRAMOS` y `CAMARA_REC` en tiempo de la grabación de Agenda-Movil; el primer encuadre es el del gancho (desde el segundo 0).
- Letreros y cierre: `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-Reprogramar.jsx` (`<BragVideo carpeta="clinicaElectron-Agenda-Movil" corto="Reprogramar" />`).
- Audio: `node clinicaElectron/clinicaElectron/work/sound.js clinicaElectron/clinicaElectron-Agenda-Movil/work/cortos/Reprogramar`.
- Revisar: `node revisar.mjs clinicaElectron-Agenda-Movil-Reprogramar`. Exportar: `npm run render -- clinicaElectron-Agenda-Movil-Reprogramar` (sale en `cortos/Reprogramar/Reprogramar.mp4`).
