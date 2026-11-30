// clinicaElectron-Seguimiento-Movil (híbrido, vertical para teléfono): Fernanda Ruiz (ortodoncia) lleva 3 meses sin
// venir; la recepción la encuentra en el Monitor de Seguimiento, le escribe y la llama, anota lo que dijo, le agenda
// la cita en Agenda y, de vuelta, el monitor ya muestra su próxima cita. Y además: cancelados, tratamiento, filtro de
// próxima cita y fecha de corte. Estilo final (encuadres en edl.js). La grabación sale de work/video.html; los
// letreros, el calendario del gancho y el cierre los dibuja Remotion encima. Cada <Letrero> va escrito por separado
// (no un .map). Cuadros a 30 fps.
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Calendario } from "./Calendario";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 56;
export const vertical = true;

const Seguimiento = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Seguimiento-Movil" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={8}
      durationInFrames={91}
      texto={"¿Quién dejó de venir?\nTu clínica ya lo sabe."}
      tamano={64}
      grande
    />
    <Calendario name="Calendario" from={8} durationInFrames={91} />

    {/* 2 · El monitor y los +3 meses */}
    <Letrero
      name="Letrero 2"
      from={103}
      durationInFrames={74}
      tamano={54}
      etiqueta="Monitor"
      texto="Quién dejó de venir, por meses"
    />
    <Letrero
      name="Letrero 3"
      from={177}
      durationInFrames={96}
      tamano={54}
      etiqueta="+3 meses"
      texto="Primero, los que llevan más tiempo"
    />

    {/* 3 · Contacto: el recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 4"
      from={273}
      durationInFrames={71}
      tamano={54}
      etiqueta="Contacto"
      texto="1 · Marca a quién ya le escribiste"
      sigue
    />
    <Letrero
      name="Letrero 5"
      from={344}
      durationInFrames={69}
      tamano={54}
      etiqueta="Contacto"
      texto="2 · …y a quién ya llamaste"
      continua
    />

    {/* 4 · Comentario */}
    <Letrero
      name="Letrero 6"
      from={413}
      durationInFrames={151}
      tamano={54}
      etiqueta="Comentario"
      texto="1 · Anota lo que te dijo"
      sigue
    />
    <Letrero
      name="Letrero 7"
      from={564}
      durationInFrames={112}
      tamano={54}
      etiqueta="Comentario"
      texto="2 · Queda a la vista de todos"
      continua
    />

    {/* 5 · Agéndala y el monitor se entera */}
    <Letrero
      name="Letrero 8"
      from={676}
      durationInFrames={295}
      tamano={54}
      etiqueta="Próxima cita"
      texto="1 · Agéndala en Agenda"
      sigue
    />
    <Letrero
      name="Letrero 9"
      from={971}
      durationInFrames={212}
      tamano={54}
      etiqueta="Próxima cita"
      texto="2 · El monitor ya lo sabe"
      continua
    />

    {/* 6 · Y además: los letreros van seguidos y solo cambia el texto */}
    <Letrero
      name="Letrero 10"
      from={1183}
      durationInFrames={75}
      tamano={54}
      etiqueta="Y además"
      texto="Cancelados sin reprogramar"
      recorrido
      sigue
    />
    <Letrero
      name="Letrero 11"
      from={1258}
      durationInFrames={136}
      tamano={54}
      etiqueta="Y además"
      texto="Filtra por tratamiento"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 12"
      from={1394}
      durationInFrames={74}
      tamano={54}
      etiqueta="Y además"
      texto="Con o sin próxima cita"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 13"
      from={1468}
      durationInFrames={122}
      tamano={54}
      etiqueta="Y además"
      texto="La lista en cualquier fecha"
      recorrido
      continua
    />

    {/* 7 · Cierre */}
    <Cierre
      name="Cierre"
      from={1590}
      titulo="Ningún paciente"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="sin seguimiento."
      modulos="Retrasados, +2 y +3 meses, Cancelados, SMS y Llamada, Comentarios, Próxima cita"
    />
  </AbsoluteFill>
);

export default Seguimiento;
