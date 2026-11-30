# Comandos de bragvideos

Todos se ejecutan en la terminal, dentro de la carpeta `bragvideos`.

## Videos

Cada proyecto es una carpeta, y cada video es una carpeta dentro: `<proyecto>/<video>/`. El nombre del video es el mismo en el estudio (dentro de la carpeta del proyecto) y en `npm run render`.

| Proyecto | Video | Tipo | Dónde se editan los textos |
|---|---|---|---|
| lotifi | `lotifi` | normal (todo en `video.html`) | `lotifi/lotifi/work/video.html` |
| clinicaElectron | `clinicaElectron` | **híbrido** (letreros editables en el estudio) | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron.jsx` |
| clinicaElectron | `clinicaElectron-Agenda` | **híbrido**, 30 s: login, agendar, reprogramar, confirmar, cancelar, borrar, buscar y "Y además" | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Agenda.jsx` |
| clinicaElectron | `clinicaElectron-Agenda-Movil` | **híbrido, vertical 9:16** (teléfono), 83 s (v3, nov 2026): la app de escritorio en una ventana sobre un degradado, con un zoom fijo por paso y pausas después de cada clic; hora llena, arrastrar, Ctrl+Z, reprogramar con clic y arrastrando, nota del día | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Agenda-Movil.jsx` |
| clinicaElectron | `clinicaElectron-Agenda-Movil-Reprogramar` | **corto para estados**, vertical, 15 s: Reprogramar con clic, de la grabación de Agenda-Movil. Sale en `clinicaElectron-Agenda-Movil/cortos/Reprogramar/Reprogramar.mp4` | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-Reprogramar.jsx` |
| clinicaElectron | `clinicaElectron-Agenda-Movil-Arrastrar` | **corto para estados**, vertical, 16 s: Reprogramar arrastrando a Mes. Sale en `clinicaElectron-Agenda-Movil/cortos/Arrastrar/Arrastrar.mp4` | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-Arrastrar.jsx` |
| clinicaElectron | `clinicaElectron-Agenda-Movil-Mover-Deshacer` | **corto para estados**, vertical, 12 s: mover arrastrando y Ctrl+Z. Sale en `clinicaElectron-Agenda-Movil/cortos/Mover-Deshacer/Mover-Deshacer.mp4` | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-Mover-Deshacer.jsx` |
| clinicaElectron | `clinicaElectron-Agenda-Movil-Hora-Llena` | **corto para estados**, vertical, 14 s: el aviso de hora llena. Sale en `clinicaElectron-Agenda-Movil/cortos/Hora-Llena/Hora-Llena.mp4` | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-Hora-Llena.jsx` |
| clinicaElectron | `clinicaElectron-Agenda-Movil-Nota-del-Dia` | **corto para estados**, vertical, 17 s: la nota del día, en el día y en el mes. Sale en `clinicaElectron-Agenda-Movil/cortos/Nota-del-Dia/Nota-del-Dia.mp4` | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-Nota-del-Dia.jsx` |
| clinicaElectron | `clinicaElectron-Agenda-Movil-Buscar-Filtrar` | **corto para estados**, vertical, 13 s: buscar y filtrar por estado. Sale en `clinicaElectron-Agenda-Movil/cortos/Buscar-Filtrar/Buscar-Filtrar.mp4` | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-Buscar-Filtrar.jsx` |
| clinicaElectron | `clinicaElectron-Agenda-Movil-Confirmar-Cancelar` | **corto para estados**, vertical, 16 s: SMS, Llamada, Presente y cancelar. Sale en `clinicaElectron-Agenda-Movil/cortos/Confirmar-Cancelar/Confirmar-Cancelar.mp4` | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-Confirmar-Cancelar.jsx` |
| clinicaElectron | `clinicaElectron-Agenda-Movil-En-Numeros` | **corto para estados**, vertical, 17 s: Mes por carga, inasistencias, resumen y reportes. Sale en `clinicaElectron-Agenda-Movil/cortos/En-Numeros/En-Numeros.mp4` | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Agenda-Movil-En-Numeros.jsx` |
| clinicaElectron | `clinicaElectron-Cola-Movil` | **híbrido, vertical 9:16**, 51 s: En Cola (presente, enviar a cola, doctor, sincronizado con Agenda, atender) con un megáfono en el gancho | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Cola-Movil.jsx` |
| clinicaElectron | `clinicaElectron-Servicios-Movil` | **híbrido, vertical 9:16**, 54 s: crear un servicio y usarlo por autocompletado en Agenda y Cobro, con una cajita de autocompletado en el gancho | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Servicios-Movil.jsx` |
| clinicaElectron | `clinicaElectron-Paciente-Movil` | **híbrido, vertical 9:16**, 64 s: de la Agenda al expediente de Valeria (alertas de alergia, nota de próxima cita y todas las secciones en orden), con un archivero tachado en el gancho | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Paciente-Movil.jsx` |
| clinicaElectron | `clinicaElectron-Doctores-Movil` | **híbrido, vertical 9:16**, 75 s (v2, usuarios en Ajustes): registrar a una doctora con firma y sello, crearle usuario, y ella aprueba sus tratamientos uno por uno o todos | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Doctores-Movil.jsx` |
| clinicaElectron | `clinicaElectron-Seguimiento-Movil` | **híbrido, vertical 9:16**, 56 s: Monitor de Seguimiento (+3 meses, SMS y Llamada, comentario, agendarla y la próxima cita ✓), con un calendario que pasa los meses en el gancho | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Seguimiento-Movil.jsx` |
| clinicaElectron | `clinicaElectron-Inventario-Movil` | **híbrido, vertical 9:16**, 60 s: un pedido de material en un minuto (buscar, cantidad, por categoría, renglón libre, generar y copiar para WhatsApp), con una hoja escrita a mano que se tacha en el gancho | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Inventario-Movil.jsx` |
| clinicaElectron | `clinicaElectron-Recordatorios-Movil` | **híbrido, vertical 9:16**, 52 s: recordatorios de Mensajes (plantilla, citas de mañana, envío; un paciente confirma y otro cancela, la IA responde y la Agenda cambia sola), con un teléfono que suena y se tacha en el gancho | Inspector del estudio, o `estudio/clinicaElectron/clinicaElectron-Recordatorios-Movil.jsx` |

Para planear un video nuevo está la guía `estructura.md`: 4 partes, el estilo final, el flujo de trabajo y la plantilla para pedirlo (sin límite de segundos).

## Ver y editar

```
npm run dev
```

Abre el estudio en http://localhost:3000 con todos los videos, agrupados en una carpeta por proyecto. Los videos nuevos aparecen solos.

- **Híbridos:** selecciona un letrero en la línea de tiempo. En el Inspector cambias texto, etiqueta, tamaño, color, posición y opacidad. Se guarda al hacer clic fuera del campo. Arrastra la barra para cambiar en qué segundo sale.
- **Normales:** si cambia `video.html`, recarga la página (F5).
- Si cambias `remotion.config.ts`, cierra el estudio y vuelve a ejecutar `npm run dev`.

## Exportar (2K, máxima calidad)

```
npm run render -- clinicaElectron
```

Se usa el nombre del video. Genera `clinicaElectron/clinicaElectron/brag.mp4` → 2560×1440, con audio. Tarda alrededor de 1 minuto.
**Reemplaza el `brag.mp4` anterior.** Si quieres guardar una versión, cámbiale el nombre antes.

### Unir varios videos en uno

Separa los nombres con comas, en el orden en que quieres que salgan:

```
npm run render -- lotifi,clinicaElectron
```

Exporta cada uno (deja su `brag.mp4` en su carpeta) y los une en `out/lotifi+clinicaElectron.mp4`.

## Revisar un video vertical entero sin exportar

Desde la raíz:

```
node revisar.mjs clinicaElectron-Cola-Movil
```

Deja una imagen de cada encuadre en hojas de 8 (`<proyecto>/<video>/work/stills/hoja-1.png`, `hoja-2.png`…) y lista cada clic con dónde cae en el teléfono; ⚠ marca los que quedan fuera o pegados al borde. Como `capture.js stills`, no muestra los letreros.

## Revisar un segundo suelto sin exportar todo

Dentro de `<proyecto>/<video>/work/`:

```
node capture.js stills 5 9.5 20
```

Guarda una imagen por segundo en `stills/`. En los híbridos esa imagen **no** muestra los letreros nuevos (salen de `video.html`). Para esos usa el estudio.

## Agregar un video nuevo al estudio

Es automático. Cada video tiene su archivo `estudio/<proyecto>/<video>.jsx` (lo crea Claude) y `npm run dev` crea solo el enlace a su carpeta `work/`. Claude solo agrega una fila a la tabla de arriba.

## Si algo falla

- **Un video no aparece en el estudio:** cierra el estudio y vuelve a ejecutar `npm run dev`, que crea los enlaces que falten. Si el estudio está abierto, también sirve `node enlaces.mjs` y después F5.
- **Un video sale en blanco:** revisa que exista el enlace en `estudio/public/<video>`.
- **Windows no deja renombrar o mover la carpeta de un video ("Acceso denegado"):** cierra primero el estudio.
- **Aviso "zod: installed 3.23.8, required 4.5.4":** no afecta, ignóralo.
- **El render da "EISDIR":** se ejecutó `npx remotion render` sin `estudio/index.jsx`. Usa `npm run render -- <video>`.
