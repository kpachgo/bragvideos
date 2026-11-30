// clinicaElectron-Agenda (híbrido): la grabación de la Agenda sale de work/video.html y los
// letreros y el cierre los dibuja Remotion encima, con las mismas piezas que clinicaElectron.
// Cada <Letrero> va escrito aquí por separado (no un .map): así el Inspector y la línea de
// tiempo cambian solo ese letrero. Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 30;

const Agenda = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Agenda" />
    </Sequence>

    {/* 1 · Entrada */}
    <Letrero
      name="Letrero 1"
      from={8}
      durationInFrames={85}
      texto={"La agenda de tu clínica,\nsin libretas ni Excel."}
      tamano={66}
      grande
    />

    {/* 2 · Pantallas clave */}
    <Letrero
      name="Letrero 2"
      from={108}
      durationInFrames={133}
      etiqueta="Agendar"
      texto="Lista en segundos, con autocompletado"
    />
    <Letrero
      name="Letrero 3"
      from={258}
      durationInFrames={97}
      etiqueta="Reprogramar"
      texto="Otro día, sin volver a escribir nada"
    />
    <Letrero
      name="Letrero 4"
      from={372}
      durationInFrames={100}
      etiqueta="Confirmar"
      texto="Llamadas, mensajes y quién ya llegó"
    />
    <Letrero
      name="Letrero 5"
      from={487}
      durationInFrames={32}
      etiqueta="Cancelar"
      texto="Con un solo clic"
    />
    <Letrero
      name="Letrero 6"
      from={532}
      durationInFrames={47}
      etiqueta="Borrar"
      texto="Siempre con confirmación"
    />
    <Letrero
      name="Letrero 7"
      from={592}
      durationInFrames={33}
      etiqueta="Buscar"
      texto="Cualquier paciente, al instante"
    />

    {/* 3 · Recorrido rápido: los letreros van seguidos y solo cambia el texto */}
    <Letrero
      name="Letrero 8"
      from={634}
      durationInFrames={36}
      etiqueta="Y además"
      texto="Filtra por estado o contacto"
      recorrido
      sigue
    />
    <Letrero
      name="Letrero 9"
      from={670}
      durationInFrames={36}
      etiqueta="Y además"
      texto="Todo el mes de un vistazo"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 10"
      from={706}
      durationInFrames={36}
      etiqueta="Y además"
      texto="Detecta quién no vino"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 11"
      from={742}
      durationInFrames={36}
      etiqueta="Y además"
      texto="El día en números"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 12"
      from={778}
      durationInFrames={32}
      etiqueta="Y además"
      texto="Reportes por semana y mes"
      recorrido
      continua
    />

    {/* 4 · Cierre */}
    <Cierre
      name="Cierre"
      from={810}
      titulo="Cada cita,"
      subtitulo="en su lugar."
      modulos="Agendar, Reprogramar, Confirmar, Cancelar, Borrar, Buscar, Vista Mes, Reportes"
    />
  </AbsoluteFill>
);

export default Agenda;
