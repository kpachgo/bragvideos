# Clínica (clinicaElectron-Agenda-Movil): plan del video (46 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** el mismo guion que `clinicaElectron-Agenda`, para verse en un teléfono (Reels, TikTok, Shorts, estados de WhatsApp). Siempre se ve **la versión de escritorio** de la app, nunca su vista móvil.

## Estilo: ventana sobre degradado, con zoom por pasos (estilo Screen Studio)
- Fondo degradado azul → morado (`#3b82f6 → #6366f1 → #a855f7`). Arriba: el logo (diente en un cuadro blanco), "Clínica Dental" y "App de escritorio · Agenda".
- En el centro, la ventana completa de la app (barra de título, esquinas redondeadas, sombra).
- **Un encuadre fijo por paso**, decidido a mano en `CAMARA` de `edl.js`: login, formulario de agendar, reprogramar (1.3× sin moverse), casillas de confirmar, estado, papelera + aviso y buscador. La cámara se queda quieta todo el paso y solo se mueve, 0.6 s y suave, al cambiar de paso. **No sigue al ratón**: ni de forma continua ni de clic en clic; las dos cosas se probaron y se sintieron como seguimiento.
- El cierre (Remotion) usa el mismo degradado, con el texto en blanco (`fondo` en `<Cierre>`).

## Cómo se construye
- `work/record.js`: el guion de `clinicaElectron-Agenda` a 1920×1080 CSS y 1.5× (2880×1620), para que el zoom se vea nítido. Guarda cada movimiento del ratón (`move`: x, y, ms) y cada clic en `rec/events.js`.
- `work/video.html`: interpola entre los encuadres de `CAMARA` (centro x y zoom; con zoom ≤ 1.8 se ve todo el alto).
- `work/edl.js`: los mismos cortes que el video horizontal (los tiempos de la grabación coinciden con ~0.1 s de diferencia).
- Letreros y cierre: `estudio/clinicaElectron/clinicaElectron-Agenda-Movil.jsx` (`vertical = true`).
- Audio: `node ../../clinicaElectron/work/sound.js .`

## Guion
Igual que `clinicaElectron-Agenda`: entrada con login (0 – 3.3 s) · agendar · reprogramar · confirmar · cancelar · borrar · buscar (hasta 21 s) · "Y además" con 5 pantallas de 1.2 s (hasta 27 s) · cierre "Cada cita, / en su lugar." (27 – 30 s).

## Versión 2 (46 s, sin límite de 30 s)
La versión de 30 s quedó en `brag-30s.mp4` y `work/edl-30s.js`. En Reprogramar no se veía dónde se hacía clic: el encuadre 1.3× dejaba el botón de copiar en el borde y la flecha del día diminuta, y todo pasaba a 1.35×.
- Velocidad real (1–1.15×) y una **pausa** (cuadro congelado, 0.4–0.8 s) después de cada clic importante.
- `edl.js` se escribe en **tiempo de la grabación**: `TRAMOS` (`[r0, r1, velocidad]` o `[r, 'pausa', s]`) y `CAMARA_REC`. Los tiempos del video se calculan solos; los `from` de los letreros sí van a mano (cuadros = segundo × 30).
- Reprogramar en 3 encuadres, con un letrero que conserva el recuadro y cambia el texto: "1 · Copia la cita" (2.4× sobre el botón), "2 · Elige el nuevo día" (2.4× sobre la flecha) y "3 · Pega y guarda" (1.8×).
- Agendar empieza con 2.2× sobre "Nueva cita". Los resultados (fila nueva, cita en el día nuevo) se ven a 1.8×, no a 1×.
- "Y además": 2 s por pantalla.
