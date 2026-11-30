// clinicaElectron-Recordatorios-Movil (híbrido, vertical para teléfono): los recordatorios de Mensajes. Empieza por el
// final (la Agenda de mañana ya confirmada); luego el lote: plantilla, citas de mañana y envío; Patricia confirma y
// Jorge cancela por WhatsApp, la IA les contesta y la Agenda cambia sola. Y además: no se repite y los familiares con
// el mismo número reciben un solo mensaje. Estilo final (encuadres en edl.js). La grabación sale de work/video.html;
// los letreros, el teléfono del gancho y el cierre los dibuja Remotion encima. Cada <Letrero> va escrito por separado
// (no un .map). Cuadros a 30 fps.
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";
import { Telefono } from "./Telefono";

export const segundos = 52;
export const vertical = true;

const Recordatorios = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Recordatorios-Movil" />
    </Sequence>

    {/* 1 · Gancho: la Agenda de mañana, ya confirmada */}
    <Letrero
      name="Letrero 1"
      from={8}
      durationInFrames={94}
      texto={"Tus citas se confirman\nmientras tú atiendes."}
      tamano={64}
      grande
    />
    <Telefono name="Teléfono" from={8} durationInFrames={94} />

    {/* 2 · El lote */}
    <Letrero
      name="Letrero 2"
      from={102}
      durationInFrames={137}
      tamano={54}
      etiqueta="Mensaje"
      texto="Uno solo, con cada nombre"
    />
    <Letrero
      name="Letrero 3"
      from={239}
      durationInFrames={136}
      tamano={54}
      etiqueta="Citas"
      texto="Las de mañana, ya marcadas"
    />
    <Letrero
      name="Letrero 4"
      from={375}
      durationInFrames={207}
      tamano={54}
      etiqueta="Enviar"
      texto="Salen solos, con pausas"
    />

    {/* 3 · Las respuestas: el recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 5"
      from={582}
      durationInFrames={183}
      tamano={54}
      etiqueta="Respuestas"
      texto="1 · Patricia confirma y la IA responde"
      sigue
    />
    <Letrero
      name="Letrero 6"
      from={765}
      durationInFrames={186}
      tamano={54}
      etiqueta="Respuestas"
      texto="2 · Jorge cancela por WhatsApp"
      continua
      sigue
    />
    <Letrero
      name="Letrero 7"
      from={951}
      durationInFrames={213}
      tamano={54}
      etiqueta="Respuestas"
      texto="3 · Y la Agenda se actualiza sola"
      continua
    />

    {/* 4 · Y además */}
    <Letrero
      name="Letrero 8"
      from={1164}
      durationInFrames={231}
      tamano={54}
      etiqueta="Y además"
      texto="Lo ya enviado no se repite"
      recorrido
      sigue
    />
    <Letrero
      name="Letrero 9"
      from={1395}
      durationInFrames={75}
      tamano={54}
      etiqueta="Y además"
      texto="Familia: un solo mensaje"
      recorrido
      continua
    />

    {/* 5 · Cierre */}
    <Cierre
      name="Cierre"
      from={1470}
      titulo="Tus citas,"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="confirmadas solas."
      modulos="Plantilla, Citas del día, Envío con pausas, Sin repetir, Respuesta con IA, Agenda"
    />
  </AbsoluteFill>
);

export default Recordatorios;
