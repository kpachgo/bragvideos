# Estructura de los videos de brag

Guía y flujo de trabajo para el video de lanzamiento de una app. Antes de escribir código, Claude propone el plan con la plantilla del final, y tú lo apruebas.

**La regla principal: que se entienda, no que quepa en X segundos.** No hay duración fija. Cada paso dura lo que necesita para que se vea **dónde se hace clic y qué pasa después**. Poner un límite de segundos obliga a apresurar justo las partes que más hay que explicar (pasó con Reprogramar en la primera versión de 30 s del video vertical). Lo que sí se cuida:
- **Gancho corto** (3–4 s): en el teléfono, la gente decide en segundos si se queda.
- **Un mensaje por paso**: si un paso necesita dos ideas, se parte en dos (ver "Pasos con varios clics").
- **Sin relleno**: se cortan las esperas, lo que se teclea de más y lo que solo prepara el siguiente paso.

## Estilo final (modelos: `clinicaElectron-Agenda-Movil`, `-Servicios` y `-Paciente`)

- **Vertical 1080×1920** (sale en 1440×2560) para teléfono. Se ve la app de **escritorio** en una ventana con sombra sobre un degradado, nunca su vista móvil. El horizontal 1920×1080 sigue disponible si se pide.
- **Velocidad real de la grabación** (1–1.15×; nunca más de 1.25× salvo en el login). A 1.35× ya se siente apurado, y a 1.6× es exagerado.
- **Pausa después de cada clic importante**: el cuadro se congela 0.4–0.8 s sobre el resultado.

### La cámara: enfoque y ritmo
**Cada momento del video tiene un área de enfoque: lo único que el espectador debe mirar.** La cámara la pone en el centro del teléfono, lo bastante cerca para leerla, y se mueve con un ritmo que también comunica. La pregunta antes de cada encuadre es: *¿qué tiene que entender aquí, y cómo se lo muestro?*

**1 · Enfoque: dónde mirar**
- **Lo que se toca va al centro del teléfono.** El centro x del encuadre es el botón, aunque asome el borde de la ventana sobre el degradado. Forzar que la ventana llene el ancho dejaba los botones de las orillas (Agregar, Nueva cita, Cobrar) pegados al borde, y no se entendía dónde se hacía clic.
- **Excepción: un campo muy ancho** (el buscador de Pacientes, casi de lado a lado). El clic cae a la mitad, pero lo escrito y el resultado salen en su orilla izquierda: se centra donde aparece el texto, no el clic (en Doctores, centrado en el clic, el buscador se veía como una línea vacía).
- **Una vista con tabla ancha que se presenta por primera vez** (lo que ve la doctora al entrar) va a 1×, la app completa. Un acercamiento a medias (1.35×) corta las columnas de la orilla y no se lee nada.
- **También en vertical.** Si el área de enfoque está arriba o abajo (un resumen al pie del odontograma), se centra con la altura (5º valor en `CAMARA_REC`, píxeles de la app; por omisión 540). A 2.4× o más, sin centrar la altura, lo de abajo queda al borde.
- **Tan cerca como haga falta para leerlo:**

  | Qué es | Zoom |
  |---|---|
  | Botón pequeño (un ícono en una fila, una flecha), nota o aviso que hay que leer | 2.4–3× |
  | Formulario, casillas, menú, autocompletado | 1.8–2× |
  | Resultado (la fila que cambió, el dato nuevo) | 1.8× |
  | Resultado ancho (carrito con precio y subtotal, ficha de datos) | ~1.5× |
  | Dos datos en extremos opuestos de una fila (nombre y precio) | el máximo en que caben los dos (~1.27×) |
  | Ventana completa | solo la entrada y algunos "Y además" |
- **Un enfoque por idea.** Si hay dos cosas que entender, son dos encuadres con su letrero cada uno, no uno intermedio que deja las dos pequeñas:
  - un autocompletado: la caja con su lista → el lugar donde cae el resultado;
  - un resumen: "lo que le falta" → "lo que ya se hizo";
  - una tabla ancha que hay que leer: las columnas de la izquierda → las de la derecha.
- **El resultado se ve de cerca, nunca a 1×:** a tamaño completo, la tabla no se lee.
- **Una vista con secciones** (un expediente con menú) se muestra entera: un paso por sección, en el orden del menú, con su nombre como etiqueta del letrero. Los datos de prueba llenan cada una.

**2 · Ritmo: cómo se mueve**
No todos los movimientos son iguales: la velocidad dice qué tipo de cosa está pasando.

| Movimiento | Para qué | Cómo |
|---|---|---|
| **Corte rápido** (0.6 s) | Ir a lo siguiente: el botón, el formulario que se abre | Por omisión entre dos encuadres. Si el clic abre algo, el encuadre cambia **en ese mismo instante**: si espera, lo nuevo aparece cortado |
| **Paneo lento** (2–3 s) | **Mostrar algo entero** que no cabe de cerca: un odontograma con todas sus piezas | 4º valor en `CAMARA_REC` (`[r, x, z, 2.3]`), a ~2×, de izquierda a derecha, y luego un instante quieto |
| **Quieto** | **Leer**: un aviso, un resumen, un resultado | La cámara no se mueve en todo el paso. Si la pantalla está quieta y hace falta tiempo, el tramo va más despacio (`velocidad` 0.45) en lugar de congelarse, para que la cámara pueda pasar de un bloque a otro |
| **Nunca** | Seguir al ratón | Ni de forma continua ni de clic en clic: se probó y cansa |

- **Después de mover un encuadre, se vuelve a sacar la imagen fija de ese momento** antes de exportar: un centro movido para el lado equivocado corta justo lo que se quería mostrar.

## Las 4 partes

| # | Parte | Qué cuenta | Qué se ve | Letrero |
|---|---|---|---|---|
| 1 | **Gancho** | Qué es y para quién | La entrada a la app (login, panel o portada) | Grande, sin etiqueta, 2 líneas: "La agenda de tu clínica, / sin libretas ni Excel." |
| 2 | **Pasos clave** | Cómo se usa lo importante | Cada acción completa: dónde se hace clic → qué pasa → el resultado | Etiqueta con la acción + beneficio corto: AGENDAR · "Lista en segundos, con autocompletado" |
| 3 | **Y además** | Que hay mucho más | Otras pantallas, ~2 s cada una | "Y ADEMÁS" + qué hace. Los letreros van seguidos y solo cambia el texto |
| 4 | **Cierre** | El remate | Degradado (o fondo de la app), logo, lema y módulos en fila | Lema en 2 líneas y todos los módulos, ~3 s |

### Gancho: empezar por el final
Si el resultado se entiende de un vistazo (la Agenda de mañana llena de "Confirmado"), el gancho puede mostrarlo **antes** de contar cómo se llegó: el primer tramo de `TRAMOS` toma ese momento de la grabación y el video sigue desde el principio. En `CAMARA_REC`, los encuadres del momento repetido van antes del inicio de ese primer tramo (`vidAt` toma el primer tramo que contiene el tiempo). Modelo: `clinicaElectron-Recordatorios-Movil`.

### Una historia, no una lista de botones
En el video de una vista, los pasos clave cuentan **un caso de principio a fin** con el mismo personaje: un paciente llega → espera → recibe doctor → se atiende (modelo `clinicaElectron-Cola-Movil`). Cada paso sale del anterior y el espectador sigue a alguien, no un menú. Lo que no cabe en la historia va a "Y además".
- **Al final no queda nada a medias** (nadie "Sin doctor", nada sin guardar): en el último estado de la pantalla, todo está resuelto. Si el ejemplo necesitaba algo pendiente, se completa fuera de cámara en un corte que ya exista.
- **Gancho con apoyo visual:** si la frase tiene una imagen clara ("sin gritar nombres"), una pieza animada en Remotion la refuerza (`Megafono.jsx`: grita y se tacha). Una sola, junto al letrero.

### Pasos con varios clics
Si una acción tiene más de un clic que hay que entender (copiar → elegir día → pegar), cada clic es un **sub-paso** con su propio encuadre y su propio texto numerado ("1 · Copia la cita", "2 · Elige el nuevo día", "3 · Pega y guarda"). El recuadro del letrero se queda y solo cambia el texto (`sigue` / `continua` en `<Letrero>`).

### Tiempos de referencia (no son límites)
| Qué | Cuánto |
|---|---|
| Gancho | 3–4 s |
| Clic simple + resultado | 2–2.5 s |
| Formulario corto | 4–7 s |
| Sub-paso | 1.5–2.5 s |
| Pantalla de "Y además" | ~2 s |
| Cierre | 3 s |

## Reglas de los letreros

- **Título:** máximo 7 palabras. Debe decir el beneficio, no el nombre del botón: "La mora ya viene calculada" en vez de "Pantalla de pagos". En los sub-pasos, la acción numerada.
- **Etiqueta:** la acción o el módulo en una o dos palabras ("AGENDAR", "REPROGRAMAR"). En el recorrido siempre dice "Y ADEMÁS".
- **Tiempos:** el letrero entra al empezar su paso y dura todo el paso; en los sub-pasos y en "Y además" van pegados.
- **No tapan el clic:** el letrero va abajo. Se revisa en imágenes fijas.
- **Datos:** siempre ficticios (nombres, montos, teléfonos).
- **Cifras de dinero de la clínica, difuminadas:** los totales de reportes (monto del mes, promedios, montos por día, por forma de pago, tratamiento o doctor) se graban con `filter: blur(9px)` mediante un `<style>` que se agrega en `record.js`. No es profesional mostrar cifras de una clínica, aunque sean de ejemplo. Se ven las cantidades, los porcentajes y la forma de las gráficas. El precio de un servicio sí se muestra, porque es parte de lo que se explica. Modelo: `clinicaElectron-Servicios-Movil/work/record.js`.
- **Sonido:** música debajo, clics y tecleo sincronizados con la grabación (`sound.js`) y un acorde al cierre.

## Flujo de trabajo (para Claude)

1. **Leer lo mínimo** de la app (README o `contextos/`, estilos, las pantallas que salen) y proponer el plan con la plantilla. Esperar la aprobación. Si el video **promete algo entre vistas** ("cambias aquí y se actualiza allá"), se confirma en el código, también en el backend, antes de ponerlo en el plan: la documentación puede contar solo un sentido.
2. **Datos de prueba** (`mocks.js`): si la vista cambia datos, la API simulada guarda los cambios y copia las reglas del backend que se van a ver (por ejemplo, la sincronización). Se prueba con `node -e` antes de grabar: un error en plena grabación cuesta una toma entera.
3. **Grabar** la app real con su API simulada (`record.js`, modelo `clinicaElectron-Cola-Movil/work/record.js`): 1920×1080 CSS a 1.5× para que el zoom se vea nítido, un cursor falso con su anillo en cada clic, y cada `move`/`click` guardado en `rec/events.json`. Lo que solo prepara el siguiente paso se marca `fuera`. Se graba con calma: las pausas se agregan después.
   - **`<select>`**: su menú nativo no sale en la grabación. Se usa `choose()` con el **menú dibujado** (`window.__menu`): copia las opciones, resalta la elegida, se hace clic en ella y se cambia el valor con un evento `change`. Si no cabe abajo de la pantalla de 1080, se abre **hacia arriba**, como el nativo (copiar `__menu` de `clinicaElectron-Doctores-Movil/work/record.js`; los anteriores no lo tienen). Al revisar, ver una imagen fija de cada menú abierto: que se vean todas sus opciones.
   - **Si la app reinicia algo al abrir una vista** (una casilla que se vuelve a marcar sola), un `MutationObserver` lo corrige antes de que se pinte. La app no se toca.
   - Si se vuelve a grabar, se comparan los tiempos de `events.json` con la toma anterior: con menos de 0.1 s de diferencia, los cortes siguen sirviendo. Si es más (en Doctores se acumuló hasta 0.39 s al final), cada tiempo de `TRAMOS` y `CAMARA_REC` se mueve lo mismo que el clic o la marca de `events.json` más cercana antes de él, y se comprueba que `DUR` no cambie (si cambia, los letreros se desfasan).
4. **Cortar** en `work/edl.js`, todo en **tiempo de la grabación**:
   - `TRAMOS`: `[r0, r1, velocidad]` reproduce la grabación y `[r, 'pausa', s]` congela ese cuadro.
   - `CAMARA_REC`: `[r, centro x, zoom]`, un encuadre por paso o sub-paso.
   - Los tiempos del video (`SEGS`, `CAMARA`, `DUR`, `OUTRO`) se calculan solos, así que alargar una pausa no obliga a recalcular nada.
5. **Revisar el video entero** con `node revisar.mjs <video>` (desde la raíz): saca una imagen fija de cada encuadre ya quieto y del último cuadro antes del cierre, las junta en hojas de 8 (`work/stills/hoja-N.png`) y avisa con ⚠ cada clic que cae fuera del teléfono o pegado al borde. En las hojas se mira lo que el aviso no ve: que el resultado se lea, que una ventana o un menú que se abre quede centrado (un clic que abre algo cambia de encuadre en ese instante) y que al final no quede nada a medias. Corregir antes de seguir. Para un segundo suelto sigue `node capture.js stills …`.
6. **Letreros y cierre** en `estudio/<proyecto>/<video>.jsx`. Los `from` van en cuadros (segundo × 30), calculados desde `SEGS`, y `segundos` = `DUR`.
7. **Audio**: `node <ruta>/sound.js <carpeta del video>/work`.
8. **Exportar una vez al final** (`npm run render -- <video>`) y revisar 2–3 cuadros del mp4 para confirmar que ningún letrero tape un clic.
9. Si se rehace un video ya publicado, guardar antes la versión anterior (`brag-<versión>.mp4`, `edl-<versión>.js`).

## Actualizar un video cuando la app cambió (modelo: Agenda-Movil v3, 27-11-2026)

La app avanza y los videos se quedan viejos (y los exportados antes del 20-10-2026 traen el logo viejo: un diente en vez de InciSoft). Se rehacen **de uno en uno**, como nueva versión, no desde cero:

1. **Qué cambió**: `git log --since=<fecha de rec/events.json> -- frontend/` en el proyecto original (solo leer) y el `contextos/NN_<vista>.md` de la vista. Ver la pantalla actual con una prueba rápida (login + captura) antes de planear: el login de noviembre era otro.
2. **Plan actualizado** (esperar aprobación): qué se queda, qué entra nuevo y qué pasa a "Y además". Si hay varias formas de hacer algo (reprogramar con clic y arrastrando), se muestran todas.
3. **Reglas del usuario al planear**: cada vista en su lugar (la IA solo se menciona en Mensajes; en Agenda se oculta la sección de la IA de Reportes) y nada en desarrollo (la campana de solicitudes de la app del paciente).
4. **Guardar la versión anterior**: `brag.mp4` → `brag-vN.mp4`, `brag-plan-vN.md`, `edl-vN.js`, `record-vN.js`, `rec/` → `rec-vN/`.
5. **`mocks.js`** (compartido): solo agregar. Lo que cambiaría otros videos va apagado por omisión y el `record.js` lo enciende (`mocks.topePorHora`).
6. **Grabar, cortar, revisar, exportar** como siempre. Ya sale con el logo InciSoft en la intro y el cierre.
7. Anotar lo aprendido en `CLAUDE.md` (entrada del video) y aquí si sirve para otros.

Trucos que salieron en Agenda v3:
- **Arrastrar** (eventos de puntero): `page.mouse.down` → `moveTo(..., pasos)` → `page.mouse.up`, empezando donde la app permite tomar la fila. Buscar la celda por su clase, no por `cells[0]` (puede ser una columna oculta).
- **Una tecla no se ve**: `window.__tecla('Ctrl + Z', x, y)` la dibuja junto al cursor.
- **Puppeteer desde PowerShell**: desde Git Bash no arranca Edge.

## Cortos para estados (~15 s) de un video ya hecho (modelo: `clinicaElectron-Agenda-Movil/cortos/`)

Un tema por corto, sacado de la grabación del video completo **sin volver a grabar** y a **velocidad real** (no se acelera para que quepa: duran 12–17 s).

1. **Elegir temas**: cada paso clave o grupo del "Y además" que se entienda solo (reprogramar, hora llena, nota del día, buscar y filtrar…). Proponer la lista con su duración (sumar los tramos de la grabación) y esperar aprobación.
2. **Estructura**: gancho (pausa de 2.6 s sobre un cuadro limpio, sin avisos sobrantes, con frase grande en 2 líneas) → el tema con los mismos encuadres y letreros del completo → cierre de 2.6 s con lema propio (máx. ~20 letras por línea: más largo tapa los módulos).
3. **Dónde vive**: dentro del video. `work/cortos/<Tema>/edl.js` (y su `audio.wav`, `stills/`); lo publicable en `<video>/cortos/<Tema>/<Tema>.mp4`, `.jpg`, `-share.txt`, `-plan.md` (nunca "brag"). Estudio: `estudio/<proyecto>/<video>-<Tema>.jsx` con `<BragVideo carpeta="<video>" corto="<Tema>" />`.
4. **`edl.js` del corto**: igual que el del video; el primer tramo es `[r, 'pausa', 2.6]` (el gancho) y el primer encuadre de `CAMARA_REC` vale desde el segundo 0. Si el primer clic cae mientras la cámara sale del gancho, empezar ese tramo ~0.4 s antes.
5. `node <sound.js> <video>/work/cortos/<Tema>` · `node revisar.mjs <video>-<Tema>` · `npm run render -- <video>-<Tema>`.
6. **Para otro video**: su `video.html` necesita la línea que carga `cortos/<X>/edl.js` con `?corto=X`, y su `capture.js` la variable `CORTO` (copiar ambas de Agenda-Movil). Con varios cortos, un generador (temas → `edl.js` + `.jsx`) evita errores en los cuadros de los letreros.

## Videos hechos, como referencia

| Video | Duración | Cómo encaja |
|---|---|---|
| **clinicaElectron-Agenda-Movil** | 83 s (v3) | **Es el modelo del estilo final, de una actualización y de los cortos.** Vertical: login nuevo · agendar con hora llena · mover y Ctrl+Z · reprogramar con clic y arrastrando · nota del día · confirmar · cancelar, a velocidad real y con pausas · 7 "Y además" · cierre 3 s. Tiene 8 cortos de 12–17 s en `cortos/`. La v2 (46 s) está en `brag-v2.mp4` y la de 30 s (`brag-30s.mp4`) es el ejemplo de lo que pasa al apresurar. |
| **clinicaElectron-Cola-Movil** | 51 s | Estilo final con una historia de principio a fin: un paciente llega, espera, recibe doctor y se atiende. La sincronización entre vistas va en sub-pasos y un menú dibujado muestra la elección del doctor. Al final no queda nada a medias. |
| **clinicaElectron-Paciente-Movil** | 64 s | Mostrar sin editar: el expediente ya lleno, recorrido sección por sección desde la Agenda. Las alertas (alergia, nota de próxima cita) son el momento fuerte. |
| **clinicaElectron-Servicios-Movil** | 54 s | Una historia que cruza tres vistas con el mismo dato (Servicios → Agenda → Cobro) para transmitir una idea ("ser ordenado ahorra tiempo"), no una función. El cierre del cobro se muestra con el total del día que sube. |
| **clinicaElectron-Seguimiento-Movil** | 56 s | Una historia con una paciente (3 meses sin venir → contacto → comentario → cita) que termina con la prueba entre vistas: se agenda en Agenda y el monitor ya muestra su próxima cita. El resultado pequeño (una ✓, una casilla) va a 3×. |
| **clinicaElectron-Inventario-Movil** | 60 s | Una vista sin conexión con otras: la historia es reemplazar algo de papel (la hoja del pedido) en sub-pasos numerados. El aviso pequeño de la app que confirma el resultado ("listo para pegar en WhatsApp") va hasta 3.4× para que se lea. |
| **clinicaElectron-Recordatorios-Movil** | 52 s | El gancho empieza por el final (la Agenda ya confirmada). La API simulada hace que el lote se envíe y que los pacientes contesten con el reloj, y la Agenda cambia sola, como en la app real. Muestra la confirmación y la cancelación. |
| **clinicaElectron-Agenda** | 30 s | Horizontal, de antes del estilo final, con la regla de 30 s. Las acciones a 1.35× se sienten rápidas. |
| **clinicaElectron** | 24 s | Horizontal: recorrido de 9 vistas, gancho con login y 3 pantallas clave. |
| **lotifi** | 20 s | Horizontal: 6 módulos parejos, hechos con maquetas (sin grabación). |

## Plantilla para pedir un video

Copia, llena y pásasela a Claude. Él completa lo que falte y te propone el plan antes de construir.

```
Proyecto: nombre-de-la-carpeta
Video: nombre del video (el primero se llama como el proyecto; los demás, proyecto-Tema)
Formato: vertical (teléfono) / horizontal

1. Gancho
   Qué se ve: (login, panel, portada…)
   Frase: "… / …"

2. Pasos clave (los que haya que explicar; sin límite)
   - Acción: …   Dónde se hace clic: …   Qué resultado se ve: …   Letrero: ETIQUETA · beneficio
     Qué hay que mirar (el enfoque): …   ¿Se muestra entero (paneo lento) o se lee (quieto)?
     (si tiene varios clics: 1 · …, 2 · …, 3 · …)

3. Y además
   Pantallas: …, …, …

4. Cierre
   Lema: "… / …"
   Módulos en fila: …
```
