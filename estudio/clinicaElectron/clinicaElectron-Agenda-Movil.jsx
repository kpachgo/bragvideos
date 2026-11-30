// clinicaElectron-Agenda-Movil v3 (híbrido, vertical para teléfono): la app de escritorio en una ventana
// sobre un degradado, con un encuadre fijo por paso (edl.js), sale de work/video.html y los
// letreros y el cierre los dibuja Remotion encima, con las mismas piezas que clinicaElectron.
// Cada <Letrero> va escrito aquí por separado (no un .map): así el Inspector y la línea de
// tiempo cambian solo ese letrero. Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 83;
export const vertical = true;

const AgendaMovil = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Agenda-Movil" />
    </Sequence>

    {/* 1 · Entrada */}
    <Letrero
      name="Letrero 1"
      from={8}
      durationInFrames={95}
      texto={"La agenda de tu clínica,\nsin libretas ni Excel."}
      tamano={76}
      grande
    />

    {/* 2 · Pasos clave */}
    <Letrero
      name="Letrero 2"
      from={112}
      durationInFrames={237}
      tamano={54}
      etiqueta="Agendar"
      texto="Lista en segundos, con autocompletado"
    />
    <Letrero
      name="Letrero 3"
      from={352}
      durationInFrames={206}
      tamano={54}
      etiqueta="Hora llena"
      texto="Te avisa antes de saturar la hora"
    />
    <Letrero
      name="Letrero 4"
      from={564}
      durationInFrames={123}
      tamano={54}
      etiqueta="Mover"
      texto="Arrástrala a su nueva hora"
    />
    <Letrero
      name="Letrero 5"
      from={693}
      durationInFrames={67}
      tamano={54}
      etiqueta="Deshacer"
      texto="¿Te equivocaste? Ctrl + Z"
    />

    {/* Reprogramar con clic: el recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 6"
      from={766}
      durationInFrames={56}
      tamano={54}
      etiqueta="Reprogramar"
      texto="1 · Copia la cita"
      sigue
    />
    <Letrero
      name="Letrero 7"
      from={822}
      durationInFrames={61}
      tamano={54}
      etiqueta="Reprogramar"
      texto="2 · Elige el nuevo día"
      continua
      sigue
    />
    <Letrero
      name="Letrero 8"
      from={883}
      durationInFrames={156}
      tamano={54}
      etiqueta="Reprogramar"
      texto="3 · Pega y guarda"
      continua
    />

    {/* Reprogramar arrastrando */}
    <Letrero
      name="Letrero 9"
      from={1045}
      durationInFrames={113}
      tamano={54}
      etiqueta="O arrastrando"
      texto="1 · Llévala a Mes"
      sigue
    />
    <Letrero
      name="Letrero 10"
      from={1158}
      durationInFrames={96}
      tamano={54}
      etiqueta="O arrastrando"
      texto="2 · Suéltala en el nuevo día"
      continua
      sigue
    />
    <Letrero
      name="Letrero 11"
      from={1254}
      durationInFrames={90}
      tamano={54}
      etiqueta="O arrastrando"
      texto="3 · Guarda"
      continua
    />
    <Letrero
      name="Letrero 12"
      from={1350}
      durationInFrames={223}
      tamano={54}
      etiqueta="Nota del día"
      texto="Un aviso para todo el equipo"
    />
    <Letrero
      name="Letrero 13"
      from={1579}
      durationInFrames={152}
      tamano={54}
      etiqueta="Confirmar"
      texto="Llamadas, mensajes y quién ya llegó"
    />
    <Letrero
      name="Letrero 14"
      from={1737}
      durationInFrames={108}
      tamano={54}
      etiqueta="Cancelar"
      texto="Con un solo clic"
    />

    {/* 3 · Y además: los letreros van seguidos y solo cambia el texto */}
    <Letrero
      name="Letrero 15"
      from={1851}
      durationInFrames={86}
      tamano={54}
      etiqueta="Y además"
      texto="Borra, siempre con confirmación"
      recorrido
      sigue
    />
    <Letrero
      name="Letrero 16"
      from={1937}
      durationInFrames={78}
      tamano={54}
      etiqueta="Y además"
      texto="Cualquier paciente, al instante"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 17"
      from={2015}
      durationInFrames={95}
      tamano={54}
      etiqueta="Y además"
      texto="Filtra por estado o contacto"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 18"
      from={2110}
      durationInFrames={122}
      tamano={54}
      etiqueta="Y además"
      texto="Todo el mes, por carga de citas"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 19"
      from={2232}
      durationInFrames={62}
      tamano={54}
      etiqueta="Y además"
      texto="Detecta quién no vino"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 20"
      from={2294}
      durationInFrames={62}
      tamano={54}
      etiqueta="Y además"
      texto="El día en números"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 21"
      from={2356}
      durationInFrames={44}
      tamano={54}
      etiqueta="Y además"
      texto="Reportes por semana y mes"
      recorrido
      continua
    />

    {/* 4 · Cierre */}
    <Cierre
      name="Cierre"
      from={2400}
      titulo="Cada cita,"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="en su lugar."
      modulos="Agendar, Mover, Deshacer, Reprogramar, Notas del día, Confirmar, Vista Mes, Reportes"
    />
  </AbsoluteFill>
);

export default AgendaMovil;
