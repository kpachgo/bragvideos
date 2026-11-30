// clinicaElectron híbrido: la grabación de la app sale de work/video.html (brag-slim) y los
// letreros y el cierre los dibuja Remotion encima, para editarlos en el estudio.
// Cada <Letrero> va escrito aquí por separado (no un .map): así el Inspector y la línea de
// tiempo cambian solo ese letrero. Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 24;

const ClinicaElectron = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron" ocultar="#cap, #outro" />
    </Sequence>

    <Letrero
      name="Letrero 1"
      from={8}
      durationInFrames={105}
      texto={"Tu clínica dental,\nen una sola app."}
      tamano={66}
      grande
    />
    <Letrero
      name="Letrero 2"
      from={123}
      durationInFrames={92}
      etiqueta="Agenda"
      texto="Todas las citas del día, de un vistazo"
    />
    <Letrero
      name="Letrero 3"
      from={224}
      durationInFrames={120}
      etiqueta="Pacientes"
      texto="Expediente con odontograma interactivo"
    />
    <Letrero
      name="Letrero 4"
      from={351}
      durationInFrames={83}
      etiqueta="Mensajes"
      texto="La IA responde y agenda por WhatsApp"
    />

    {/* Recorrido por el menú: los letreros van seguidos y solo cambia el texto */}
    <Letrero
      name="Letrero 5"
      from={445}
      durationInFrames={32}
      etiqueta="Y además"
      texto="Cola de espera"
      recorrido
      sigue
    />
    <Letrero
      name="Letrero 6"
      from={477}
      durationInFrames={32}
      etiqueta="Y además"
      texto="Cobros y caja del día"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 7"
      from={509}
      durationInFrames={33}
      etiqueta="Y además"
      texto="Seguimiento de pacientes"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 8"
      from={542}
      durationInFrames={31}
      etiqueta="Y además"
      texto="Inventario"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 9"
      from={573}
      durationInFrames={32}
      etiqueta="Y además"
      texto={"Doctoras"}
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 10"
      from={605}
      durationInFrames={25}
      etiqueta="Y además"
      texto="Servicios y precios"
      recorrido
      continua
    />

    <Cierre
      name="Cierre"
      from={630}
      titulo="Nueve módulos."
      subtitulo="Una sola app."
      modulos="Agenda, Pacientes, Odontograma, En Cola, Cobros, Mensajes con IA, Seguimiento, Inventario, Doctores, Servicios"
    />
  </AbsoluteFill>
);

export default ClinicaElectron;
