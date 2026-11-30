# BragVideos

Espacio central para crear los videos de lanzamiento (/brag-slim) de mis proyectos. Existe para no llenar los repos reales de carpetas `brag-output` ni de `node_modules`.

## Reglas
- El proyecto original solo se **lee**. Nunca se escribe nada en su carpeta.
- Cada video va en `bragvideos/<proyecto>/<video>/`, y todo el trabajo se hace ahí. Un proyecto puede tener varios videos. El primero se llama como el proyecto (`lotifi/lotifi/`) y los siguientes llevan su tema (`clinicaElectron/clinicaElectron-Agenda/`). `<video>` es el nombre en el estudio y en `npm run render`, así que es único entre todos los proyectos (solo letras, números y `-`). Un video vertical (teléfono) termina en `-Movil` (`clinicaElectron-Cola-Movil`), para que su versión de escritorio pueda llevar el nombre sin sufijo sin pisarlo.
- Un video nuevo de un proyecto que ya tiene otro reutiliza lo que ya existe (`harness.js`, `mocks.js`, `Letrero`, `Cierre`) en vez de copiarlo: solo se agrega lo que falta.
- `node_modules` (puppeteer-core y Remotion) vive **una sola vez** aquí en la raíz y lo comparten todos los proyectos. No se hace `npm install` en las subcarpetas. Node lo encuentra subiendo de carpeta en carpeta.
- El navegador es Edge del sistema: `C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe` (en `executablePath` de `capture.js`).

## Estructura de cada video
```
<proyecto>/<video>/
  brag-plan.md      plan y guion del video
  brag.mp4          video final
  brag.jpg          miniatura
  share-copy.txt    texto para publicar
  work/
    video.html      la animación
    capture.js      captura de frames con puppeteer
    sound.js        genera audio.wav
    pages.css       CSS real extraído del proyecto
    frames/ stills/ intermedios
```

## Estructura de los videos
Todo video nuevo se planea y se construye con `estructura.md` (guía, estilo final, flujo de trabajo y plantilla): 4 partes (gancho, pasos clave, "Y además" y cierre). Antes de construir, proponer el plan con su plantilla y esperar la aprobación del usuario: cambiar algo ya construido es tiempo perdido, así que los cambios se discuten en el plan.
- **Sin límite de segundos.** Lo que importa es que se entienda: cada paso dura lo que necesita para que se vea dónde se hace clic y qué pasa. Un límite apresura justo lo que hay que explicar. Solo el gancho es corto (3–4 s).
- **La cámara: enfoque y ritmo.** Cada momento tiene un área de enfoque (lo único que hay que mirar), centrada en x y en y, y tan cerca como haga falta para leerla. El movimiento comunica: corte rápido (0.6 s) para ir a lo siguiente, paneo lento (2–3 s) para mostrar algo entero, quieto para leer, y nunca seguir al ratón. Detalle en `estructura.md`.
- **Estilo final** (modelo `clinicaElectron-Agenda-Movil`): vertical, app de escritorio en una ventana sobre un degradado, un encuadre fijo por paso (nunca sigue al ratón), 2.4× en botones pequeños, el resultado a 1.8×, velocidad real y una pausa después de cada clic importante. Una acción con varios clics se parte en sub-pasos numerados.

## Estudio: ver y editar sin renderizar (Remotion)
- `npm run dev` abre el estudio (http://localhost:3000) con todos los videos. Se ve en vivo y se puede ir a cualquier segundo. Al cambiar `video.html`, se recarga la página (F5).
- Los comandos para el usuario están en `comandos.md`: mantenerlo al día al agregar un video o un comando.
- `npm run render -- A,B` exporta cada uno y los une sin recodificar en `out/A+B.mp4`.
- `npm run render -- <video>` genera `<proyecto>/<video>/brag.mp4` con audio, en **2K (2560×1440)**, CRF 10, preset slow y bt709: las mismas opciones de calidad que RemotionVid, en `remotion.config.ts`. No subir a veryslow ni a CRF 1 (bloques en TVs). Tarda cerca de 1 minuto por video. Reemplaza el paso `capture.js frames` + ffmpeg. `capture.js stills` sigue sirviendo para revisar segundos sueltos. Para revisar un vertical entero antes de exportar: `node revisar.mjs <video>` (hojas con un encuadre por imagen y aviso de clics fuera de cuadro).
- Cómo funciona: `estudio/BragVideo.jsx` carga `work/video.html` y en cada cuadro llama `window.render(segundo)` después de `window.ready`. Por eso **todo video.html nuevo debe exponer `window.ready` y `window.render(t)`**, como lotifi y clinicaElectron. El audio es `work/audio.wav`.
- **Los videos entran solos al estudio.** `estudio/index.jsx` no tiene lista: busca cada `estudio/<proyecto>/<video>.jsx` que exporte `segundos` (la duración de su `capture.js`) y su componente como `export default`, y lo pone en la carpeta `<proyecto>` del panel Compositions. Los `.jsx` sin `segundos` (`Letrero`, `Cierre`) son piezas y no salen. Son 1920×1080 a 30 fps; si el archivo exporta `vertical = true`, 1080×1920 (teléfono). `Letrero` y `Cierre` se acomodan solos en vertical.
- Los enlaces `estudio/public/<video>` → `<proyecto>/<video>/work` los crea `enlaces.mjs`, que corre solo antes de `npm run dev` (`predev`). Al crear un video con el estudio abierto, ejecutar `node enlaces.mjs` y recargar (F5). Para quitar un enlace: `cmd /c rmdir estudio\public\<video>` (quita el enlace, no la carpeta). Con el estudio abierto, Windows no deja renombrar las carpetas de los videos.
- Al exportar no se usan los enlaces (Windows no deja copiarlos sin el Modo de programador): `render.mjs` busca `<proyecto>/<video>/work` y lo pasa como `--public-dir`. Por eso la entrada `estudio/index.jsx` va siempre explícita en los comandos de Remotion: si no, toma una carpeta del proyecto como punto de entrada.
- El aviso "zod: installed 3.23.8, required 4.5.4" no afecta: Remotion trae su propia copia.

## Videos híbridos (letreros editables en el estudio)
La parte difícil (grabación o maquetas de la app) sigue en `work/video.html`. Los textos y el cierre los dibuja Remotion encima, en `estudio/<proyecto>/<video>.jsx`. `Letrero.jsx`, `Cierre.jsx` y `animacion.js` de `estudio/<proyecto>/` los comparten todos los videos del proyecto. Modelo: **clinicaElectron** (`estudio/clinicaElectron/clinicaElectron.jsx`).
- `<BragVideo carpeta="..." ocultar="#cap, #outro" />` oculta dentro de `video.html` lo que ahora dibuja Remotion. El CSS se inyecta al cargar, así que `video.html` no se toca y `capture.js` sigue funcionando.
- Los letreros y el cierre son componentes hechos con **`Interactive.withSchema`** (`wrapInSequence: true`, `layout: "absolute-fill"`). Su `schema` declara los campos que el Inspector muestra: `etiqueta` y `texto` (type `string`: textarea de varias líneas), `tamano` (`number`), `color` (`color`) y opciones (`boolean`). Ver `estudio/clinicaElectron/Letrero.jsx`.
- El `name` de cada barra es su número de orden ("Letrero 1", "Letrero 2"…), **nunca el texto**: el estudio solo usa el `name` escrito en el código, así que si repite el texto queda desactualizado al editarlo. Calcularlo desde el texto tampoco sirve: el estudio lo ignora y la edición se corta en la primera letra (probado).
- **Cada letrero va escrito a mano, sin `.map`**: `<Letrero name="Letrero 2" from={123} durationInFrames={92} etiqueta="..." texto="..." />`, con `from` y `durationInFrames` como números. Así el Inspector y la línea de tiempo cambian solo esa línea. Comprobado: arrastrar la barra reescribe `from`, y editar "Texto" en el Inspector reescribe `texto` (se guarda al salir del campo).
- El componente lee su duración con `useVideoConfig()` (dentro de su secuencia es la de la barra): si se alarga en la línea de tiempo, la animación se adapta.
- Las curvas de animación se copian de `video.html` (`animacion.js`) para que se vea idéntico. Antes de darlo por bueno, comparar imágenes fijas del híbrido contra `capture.js stills` en los mismos segundos.
- Lo que se edita en el estudio: texto, etiqueta, tamaño y color de cada letrero; título, subtítulo y módulos del cierre; posición, escala, rotación y opacidad; y los tiempos arrastrando las barras.
- Un video **nuevo** de brag-slim se hace híbrido desde el principio: la animación de la app en `video.html` (con `window.ready`/`window.render`) y los letreros y el cierre en `estudio/<proyecto>/<video>.jsx`.
- Si se mueven letreros, `sound.js` no se entera: los sonidos de clics y tecleo siguen la grabación, no los letreros.

## Proyectos hechos
- **lotifi**: sistema web para lotificadoras. Video de 20 s a 1920×1080 que recorre sus 6 módulos. Toma como referencia `lotifi/lotifi/brag-plan.md`.
- **clinicaElectron**: app de escritorio para clínicas dentales. Video de 24 s que muestra el login y las 9 vistas. Se hizo de otra forma: se **graba la app real** con su API simulada. `work/harness.js` sirve `frontend/` (solo lectura) y responde `/api/*` con `work/mocks.js` (datos ficticios). `record.js` maneja la app con un screencast CDP y genera `rec/`. `edl.js` define los cortes, `video.html` y `capture.js` ponen los textos y el cierre, y `sound.js` sincroniza los clics y el tecleo con `rec/events.json`. Sirve de modelo para apps con login y API. Es **híbrido**: en el estudio sus letreros y su cierre están en `estudio/clinicaElectron/clinicaElectron.jsx` (los `CAPS` de `edl.js` ya no se usan en el estudio ni en `npm run render`). Todo está en `clinicaElectron/clinicaElectron/`. App original: `C:/Users/gkpac/Desktop/Proyectos/clinicaElectron` (cada vista tiene su `contextos/NN_<vista>.md`; para un video de una sola vista basta con ese archivo).
- **clinicaElectron-Agenda**: video de 30 s de la Agenda: login, agendar, reprogramar, confirmar (SMS/Llamada/Presente), cancelar, borrar, buscar y un "Y además" con filtros, vista Mes, inasistencias, resumen y reportes. Todo sale de una sola grabación; los pasos que solo preparan la siguiente parte se marcan `fuera` en `record.js` y se cortan. Reutiliza `harness.js`, `mocks.js` (la agenda guarda cambios por fecha) y `sound.js` (`node ../../clinicaElectron/work/sound.js .`) del primer video, y en el estudio los mismos `Letrero` y `Cierre`. Lo que se aprendió grabando:
  - Recargar la vista en la que ya se está no la anima. Para ver caer la tabla, se entra desde otra vista con clic en el menú.
  - El menú de un `<select>` no sale en el screencast. El clic es solo visual y el valor se cambia con un evento `change`.
  - Los avisos `showSystemConfirm` de la app son HTML y sí se ven (`#sys-alert-primary`).
  - Después de "Guardar" la app espera ~0.7 s con "Guardado". En `edl.js` se corta ese tramo para que se vea la fila nueva.
  - Si se vuelve a grabar, los `r0` de `edl.js` se revisan contra `rec/events.json`.
- **clinicaElectron-Agenda-Movil**: el mismo guion en vertical para teléfono, con el estilo "ventana sobre degradado": la app de **escritorio** (nunca su vista móvil) en una ventana con sombra sobre un degradado, y **un encuadre fijo por paso** (`CAMARA` en `edl.js`, a mano): la cámara se queda quieta todo el paso y solo se mueve, 0.6 s, al cambiar de paso. Seguir al ratón, de forma continua o de clic en clic, se probó y al usuario le pareció excesivo. `record.js` graba a 1.5× y guarda cada movimiento del ratón (`move`: x, y, ms). `video.html` reconstruye el recorrido y precalcula la cámara cuadro a cuadro; con zoom, la ventana llena siempre el ancho. El cierre usa `fondo` (el degradado) en `<Cierre>`. Es el modelo para videos verticales de una app de escritorio. Desde la versión 2 dura 46 s, sin el límite de 30: al usuario le importa más que se entienda que la duración. Corre a velocidad real, con pausas después de los clics, y un clic pequeño lleva su propio encuadre (2.4×). `edl.js` se escribe en tiempo de la grabación (`TRAMOS`, `CAMARA_REC`). La versión de 30 s está en `brag-30s.mp4`.
  - **Versión 3 (27-11-2026, 83 s)**, con la Agenda actualizada: el login nuevo, el aviso de hora llena, mover arrastrando, Ctrl+Z, reprogramar **con clic y arrastrando a Mes** (el usuario quiere que se vean las dos formas), la nota del día y el mes por carga. La v2 está en `brag-v2.mp4` (`*-v2.*`, `rec-v2/`). Lo nuevo:
    - El arrastre de la Agenda usa eventos de puntero: se hace con `page.mouse.down/move/up`, empezando en la zona libre a la derecha del nombre (`td.agenda-col-nombre`; `cells[0]` es Contactado, que está oculta).
    - Una tecla no se ve en la grabación: `window.__tecla('Ctrl + Z', x, y)` la dibuja.
    - `mocks.topePorHora` (0 por omisión) activa el aviso "Horario lleno"; record.js lo pone en 2. Notas del día en `mocks.js`.
- **Cortos para estados (~15 s, vertical):** salen de la grabación de un video completo, sin volver a grabar, y **viven dentro de ese video** (el usuario lo prefiere así, más ordenado). Gancho (~2.6 s, cuadro quieto y frase grande), un solo tema a velocidad real con sus pausas, y cierre corto (~2.6 s, lema propio). Modelo: `clinicaElectron-Agenda-Movil-Reprogramar`.
  - Nombre: `<video>-<Tema>` (estudio y `npm run render`). Lo de publicar va en `<video>/cortos/<Tema>/` con el nombre del tema, **nunca "brag"**: `Reprogramar.mp4`, `Reprogramar.jpg`, `Reprogramar-share.txt`, `Reprogramar-plan.md`.
  - Sus cortes y su audio van en `<video>/work/cortos/<Tema>/` (`edl.js`, `audio.wav`, `stills/`). Usa la `rec/` y el `video.html` del video con `?corto=<Tema>`: no se copia nada.
  - `.jsx`: `estudio/<proyecto>/<video>-<Tema>.jsx` con `<BragVideo carpeta="<video>" corto="<Tema>" />`.
  - `buscar-video.mjs` (lo usan `render.mjs` y `revisar.mjs`) encuentra videos y cortos. `capture.js` (con la variable `CORTO`) y `sound.js` (sin `rec/` toma la de dos carpetas arriba) también aceptan cortos. Por ahora solo Agenda-Movil tiene el `video.html` y el `capture.js` preparados para cortos; otro video necesita esas dos líneas. Agenda-Movil ya tiene 8 cortos (12–17 s): Reprogramar, Arrastrar, Mover-Deshacer, Hora-Llena, Nota-del-Dia, Buscar-Filtrar, Confirmar-Cancelar y En-Numeros. Cuidado: un subtítulo largo en el cierre ("sin miedo a equivocarte.") ocupa 3 líneas y tapa los módulos; máximo ~20 letras por línea.
- **clinicaElectron-Cola-Movil**: la vista En Cola, 51 s, vertical, con el estilo final. Historia: presente → enviar a cola → asignar doctor → cambiar el tratamiento en Agenda y verlo en la cola (sub-pasos numerados) → atender, más "Y además" con filtros, mover, limpiar y la sincronización al revés. Lo nuevo:
  - Los `<select>` se muestran con un **menú dibujado** (`window.__menu` en `record.js`): copia las opciones del select y resalta la elegida, porque el menú nativo no sale en la grabación.
  - Una casilla que la app vuelve a marcar sola al abrir una vista ("Ocultar acciones") se desmarca con un `MutationObserver` antes de que se pinte.
  - **Al final nadie queda a medias** (por ejemplo, "Sin doctor"): se completa fuera de cámara en un corte que ya exista.
  - `mocks.js` ahora tiene la cola con estado y la sincronización Agenda ↔ Cola. Valeria empieza sin Presente y los doctores son Dra. Sofía Martínez, Dra. Andrea Hernández y Dr. Luis Herrera. Si se vuelve a grabar un video anterior, sus datos cambian.
  - `Megafono.jsx` es una pieza animada del gancho (vibra, lanza ondas y se tacha), editable en el Inspector.
- **clinicaElectron-Servicios-Movil**: 54 s, vertical, estilo final. "Blanqueamiento dental" ($200) se crea en Servicios y se usa por autocompletado al agendar a Roberto Salazar y al cobrarle (Agenda → $ Cobrar → Cobro). Mensaje: ser ordenado ahorra tiempo. Lo nuevo:
  - La historia cruza **tres vistas** con el mismo dato. El catálogo de `mocks.js` no debe tener dos nombres del mismo servicio ("Blanqueamiento" se quitó), porque el autocompletado los mostraría juntos.
  - Si lo que hay que mostrar queda fuera de la pantalla de 1080 (las cuentas del día en Cobro), se baja hasta ahí fuera de cámara con `scrollIntoView`.
  - Cuando el resultado de un paso es un número que cambia (el total del día sube $200), ese número es el mejor encuadre para "listo".
  - **El clic va centrado**: `video.html` ya no fuerza a que la ventana llene el ancho (los botones de la orilla quedaban pegados al borde del teléfono), y un clic que abre algo cambia de encuadre en ese instante. Ver `estructura.md`. Desde el 20-10-2026, Agenda-Movil y Cola también usan esta cámara (antes la ventana llenaba el ancho y la altura se ignoraba: el final de Cola salía cortado).
  - Si dos datos de una fila están en extremos opuestos (nombre y precio), el zoom máximo es el que los deja ver a los dos (aquí 1.27×; a partir de 1.25× desaparece el título del fondo).
  - Si lo último que pasa queda debajo del cierre, se agrega una pausa antes del último tramo.
  - `Autocompletar.jsx` es la pieza animada del gancho (teclea unas letras y se completa sola), editable en el Inspector.
- **clinicaElectron-Paciente-Movil**: 64 s, vertical, estilo final. De la Agenda al expediente de Valeria Rodríguez, ya lleno (no se edita nada). Lo nuevo:
  - **Imágenes de ejemplo:** `clinicaElectron/img` (foto de perfil y radiografías que dio el usuario). `harness.js` las sirve en `/fotos/`, que es donde la app las busca. Se reutilizan para cualquier video con fotos.
  - **Las alertas salen de lo que la app ya tiene:** la nota del paciente (`notasObservacionP`) dispara un aviso amarillo con sonido al abrir el expediente; la nota para la próxima cita sale como burbuja ámbar en Agenda (`notasProximaCita` en la fila) y como segundo aviso; la alergia (`alergiasP`) pinta roja su tarjeta.
  - **Odontograma "lleno":** lo hecho necesita la marca `RL` (Realizado, círculo verde con ✓) en `pieza_completa`; sin ella, el resumen pone todo en "Pendientes". `odonto(version)` da una versión por fecha para el historial.
  - **Citas:** fecha con `T12:00:00` (con solo la fecha salen un día antes por la zona horaria); `idDoctor` y `estadoAutorizacionCP: 'Autorizada'` para que no diga "Sin doctor"; firma y sello SVG ficticios.
  - **Doble clic en la app:** si la app cuenta dos clics separados (el visor de fotos, < 320 ms), `clickCount: 2` de puppeteer no lo activa; se hacen dos `page.mouse.click` con ~110 ms entre ellos (`dobleClic` en `record.js`).
  - Historia clínica, endodoncia y diagnóstico de Valeria están llenos en `mocks.js`, para recorrer todas las secciones.
  - `Archivero.jsx` es la pieza animada del gancho (archivero que busca, se tacha y aparece un clic).
- **clinicaElectron-Doctores-Movil**: 72 s, vertical. El admin registra a la Dra. Andrea Baronte (firma `img/firma.png`, sello ficticio `img/sello-andrea.png`, hecho con `sello-andrea.svg`) y le crea su usuario; ella entra y aprueba sus tratamientos. Lo nuevo:
  - **El atajo del registro oculto no se muestra** (la ruta no pide sesión): el formulario se abre fuera de cámara.
  - `mocks.js` recuerda con qué usuario se inició sesión (`sesion`), porque no ve los encabezados; así la doctora ve solo su fila.
  - Las ventanas nativas (`confirm`/`alert`) no salen en la grabación: se aceptan solas con `page.on('dialog')`. Los avisos HTML de la app entran con animación: esperar ~650 ms antes de buscar su botón.
  - Los `<input type="file">` se llenan con `uploadFile` (el clic se ve; el diálogo del sistema no).
  - Una firma guardada como `data:` se rompe (la app le agrega `?v=`): se guarda como ruta `/fotos/...`.
  - El menú dibujado (`window.__menu`) se abre **hacia arriba** si no cabe abajo de la pantalla de 1080 (como el nativo): los selects al pie del formulario se cortaban.
  - `Firma.jsx`: pieza del gancho (firma que se dibuja y sello APROBADO que cae).

- **Actualización de noviembre de 2026:** la app cambió (login, Agenda, registro de usuarios, Paciente, Cobro…). Cada video se rehace como **una nueva versión** (sin empezar de cero): se reutiliza todo, se graba otra vez con su plan actualizado, y el anterior queda como `brag-vN.mp4`. Van de uno en uno porque `mocks.js` es compartido. **Todos se actualizan**, aunque su vista no haya cambiado: los exportados antes del 20-10-2026 traen el logo viejo (diente blanco + "Clínica Dental"). Después de cada video completo, el usuario puede pedir sus cortos para estados. La receta está en `estructura.md` ("Actualizar un video" y "Cortos para estados"). Estado:
  - Agenda-Movil ✅ v3 + 8 cortos.
  - Cola-Movil ✅ solo el logo (27-11-2026): al usuario solo le importaba el logo, así que se **volvió a exportar sin grabar** (`npm run render`, ~1 min). Mismo guion, pero sale el login viejo de octubre. La v1 está en `brag-v1.mp4`. Si un video solo necesita el logo, basta con esto, siempre que su `video.html` y su `Cierre` ya usen `incisoft.svg`.
  - Doctores-Movil ✅ v2 (75 s): el usuario se crea en ⚙ Ajustes > Usuarios (solo el Administrador, sin salir), con el login nuevo. Ver su `brag-plan.md`. Un clic que abre un aviso centrado cambia la cámara al centro, y el siguiente encuadre llega ≥0.6 s antes del siguiente clic (si no, `revisar.mjs` lo marca ⚠).
  - **PENDIENTE DE INVESTIGAR (27-11-2026): pequeños tirones ("lag")** en los videos verticales, más notorios en Doctores-Movil v2. El usuario los ve **al abrir y al cerrar una ventana (modal) mientras la cámara se mueve** (Doctores, segundo 4–5: clic en "Registrar Doctor", la ventana se abre con su animación y la cámara pasa de 2.2× a 1.8× en el mismo instante).
    - Descartado (medido): el mp4 (30 fps exactos, sin cuadros perdidos), el cursor (avanza parejo), la GPU (Edge ya usa la RTX 4060), el formato y el tamaño del screencast, y el fondo desenfocado de las ventanas (~95 cuadros/s con o sin ventana).
    - Pista principal: la grabación tiene huecos de ~100–260 ms justo cuando se abre o se cierra una ventana (en Doctores, 5.26 s del video: 257 ms). La animación de la ventana queda entrecortada y, como la cámara se mueve a la vez, el brinco se nota más.
    - Ideas a probar: (1) que la cámara cambie **antes** del clic o **después** de que la ventana termine de abrirse (~0.3 s), y no en el mismo instante; (2) un `TRAMOS` más lento o una pausa corta justo después del clic que abre la ventana; (3) desactivar la animación de las ventanas al grabar (CSS inyectado en `record.js`), si el tirón es la animación misma; (4) revisar los cortes con fundido de 0.2 s (Doctores tiene 12).
    - Herramientas de la investigación (scratchpad, se pueden rehacer): medir huecos de `rec/frames.js` que salen en el video, y el PSNR entre el cuadro de antes y el de después de cada hueco (PSNR < 38 = salto visible).
  - Pendientes: Paciente-Movil (abonos, incapacidad, impresiones) → Cola, Servicios, Seguimiento, Inventario, Recordatorios, y los horizontales `clinicaElectron` y `clinicaElectron-Agenda`.
  - **La IA solo se menciona en los videos de Mensajes.** Agenda solo recibe las citas: en Reportes se oculta "Hecho por la IA desde Mensajes".
  - **La campana con las solicitudes de la app del paciente está en desarrollo:** no se muestra ni se menciona hasta que el usuario diga que está lista (con `/api/paciente-app/*` vacío, la campana sale sin marca).
  - Puppeteer no arranca Edge desde Git Bash (por su carpeta temporal): `record.js` y `revisar.mjs` se corren desde PowerShell.
- **Logo oficial (todos los videos de clinicaElectron):** los `brag.mp4` exportados antes del 20-10-2026 todavía muestran el diente viejo; los nuevos ya salen con InciSoft. InciSoft, `C:/Users/gkpac/Desktop/Proyectos/clinicaElectron/InsisoftLogos/incisoft-texto.svg` (sin su `<metadata>`), copiado como `work/incisoft.svg` en cada video: "Inci" es blanco, así que va en un recuadro azul marino (`#0b1e40`). Lo usan la intro de los verticales (`#marca` en `video.html`) y el `Cierre` compartido. Un video nuevo copia `incisoft.svg` a su `work/`.

- **clinicaElectron-Seguimiento-Movil**: 56 s, vertical, estilo final. Monitor de Seguimiento: Fernanda Ruiz (ortodoncia, 3 meses sin venir) → +3 meses → SMS y Llamada → comentario y su globo → se agenda en Agenda (mañana a las 4) → de vuelta, Próxima cita ✓; "Y además": cancelados, tratamiento, con/sin cita y fecha de corte. Lo nuevo:
  - `monitorApi` en `mocks.js` reemplaza el monitor fijo (también lo usa el recorrido del primer video). La última visita se cuenta hacia atrás desde hoy; meses por aniversario vencido, como el SP. La próxima cita se busca en la agenda simulada por nombre, desde mañana.
  - Las columnas SMS y Llamada se encienden fuera de cámara **de una en una**: entran con animación y la vista las recuerda en la sesión.
  - En el formulario de cita, **Escape cierra el formulario entero**: el tratamiento se elige de la lista.
  - El encabezado "Paciente" sale centrado y los nombres a la izquierda: así es la app, no un error.
  - `Calendario.jsx`: pieza del gancho (pasa de julio a octubre y se marca "3 MESES").

- **clinicaElectron-Inventario-Movil**: 60 s, vertical, estilo final. El pedido de material que se hacía en una hoja a mano: Nuevo pedido → buscar y agregar (Resina fluida A2), + + , chip Ortodoncia (arco y ligas), renglón libre (fresas) → nota → Generar → agrupado por categoría → Copiar texto (aviso "listo para pegar en WhatsApp"); "Y además": lista, catálogo por categoría, agregar artículo y editar un generado. Lo nuevo:
  - `inventarioApi` en `mocks.js` (catálogo de 27 variantes y pedidos #12–#14 que guardan cambios). El pedido del video es el #15.
  - Los avisos (toasts) de la app tienen letra pequeña: para que se lean van a ~3.4×.
  - En el último "Y además" (editar un generado) los clics van de lado a lado: va a 1×, y `revisar.mjs` lo marca ⚠ aunque se vea.
  - `Libreta.jsx`: pieza del gancho (hoja escrita a mano que se tacha).

- **clinicaElectron-Recordatorios-Movil**: 52 s, vertical, estilo final. Solo los recordatorios de Mensajes (el resto de la vista aún se pule). El gancho empieza por el final: la Agenda de mañana con Confirmado y Cancelado; luego Más → 🔔 Recordatorios, plantilla, citas de mañana, enviar; Patricia confirma y Jorge cancela, la IA responde y la Agenda cambia sola; "Y además": no se repite y familia con un número = un mensaje. Lo nuevo:
  - `recordatoriosApi` en `mocks.js`: mañana trae 8 citas fijas (`filasManana`); el lote y las respuestas avanzan con el reloj en cada consulta (`avanzarRecordatorios`). Los chats del recordatorio quedan vinculados al paciente. WhatsApp sale "Conectado" e "IA activa".
  - **El screencast se detiene** mientras una ventana espera sin cambios grandes (5 cuadros en 10 s durante el envío): se mueve el ratón real en un bucle hasta que termina.
  - Detalles de la app que se ven en la grabación: el campo "Hasta" (de Retrasos) aparece también en Recordatorios (se oculta en `record.js`) y el progreso dice "completed" en inglés.
  - `Telefono.jsx`: pieza del gancho (teléfono que suena y se tacha).

## Lectura mínima
No hace falta leer todo el proyecto. Basta con el README o `contextos/`, los estilos, las pantallas que van a salir y el menú o las rutas. El backend no se lee, salvo algún cálculo que deba verse real o una regla entre vistas que el video promete (por ejemplo, la sincronización Agenda ↔ Cola).
