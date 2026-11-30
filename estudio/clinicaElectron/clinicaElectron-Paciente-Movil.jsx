// clinicaElectron-Paciente-Movil (híbrido, vertical para teléfono): desde Agenda se busca a Valeria, se lee su nota
// para la próxima cita y se abre su expediente: alertas de alergia y todas sus secciones en orden.
// Estilo final (encuadres en edl.js). La grabación sale de work/video.html; los letreros, el archivero del gancho
// y el cierre los dibuja Remotion encima. Cada <Letrero> va escrito por separado (no un .map). Cuadros a 30 fps.
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Archivero } from "./Archivero";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 64;
export const vertical = true;

const Paciente = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Paciente-Movil" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={8}
      durationInFrames={112}
      texto={"Sin archiveros ni carpetas:\nsu historia, en un clic."}
      tamano={64}
      grande
    />
    <Archivero name="Archivero" from={8} durationInFrames={112} />

    {/* 2 · Pasos clave: en Agenda y al abrir el expediente, el recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 2"
      from={122}
      durationInFrames={96}
      tamano={54}
      etiqueta="Agenda"
      texto="Encuéntrala por su nombre"
      sigue
    />
    <Letrero
      name="Letrero 3"
      from={218}
      durationInFrames={98}
      tamano={54}
      etiqueta="Agenda"
      texto="Lo pendiente, a la vista"
      continua
    />
    <Letrero
      name="Letrero 4"
      from={318}
      durationInFrames={68}
      tamano={54}
      etiqueta="Expediente"
      texto="Su expediente, en un clic"
      sigue
    />
    <Letrero
      name="Letrero 5"
      from={386}
      durationInFrames={51}
      tamano={54}
      etiqueta="Alertas"
      texto="Sus alergias, antes de atender"
      continua
      sigue
    />
    <Letrero
      name="Letrero 6"
      from={437}
      durationInFrames={76}
      tamano={54}
      etiqueta="Información"
      texto="Sus datos de contacto, a la mano"
      continua
    />

    {/* Las secciones del expediente, en el orden del menú */}
    <Letrero
      name="Letrero 7"
      from={517}
      durationInFrames={98}
      tamano={54}
      etiqueta="Historia clínica"
      texto="Motivo, antecedentes y exámenes"
    />
    <Letrero
      name="Letrero 8"
      from={619}
      durationInFrames={123}
      tamano={54}
      etiqueta="Odontograma"
      texto="1 · Su boca, pieza por pieza"
      sigue
    />
    <Letrero
      name="Letrero 9"
      from={742}
      durationInFrames={56}
      tamano={54}
      etiqueta="Odontograma"
      texto="2 · Lo que le falta"
      continua
      sigue
    />
    <Letrero
      name="Letrero 10"
      from={798}
      durationInFrames={58}
      tamano={54}
      etiqueta="Odontograma"
      texto="3 · Lo que ya se hizo"
      continua
    />
    <Letrero
      name="Letrero 11"
      from={860}
      durationInFrames={95}
      tamano={54}
      etiqueta="Endodoncia / Cirugía"
      texto="Cada tratamiento, con su detalle"
    />
    <Letrero
      name="Letrero 12"
      from={959}
      durationInFrames={92}
      tamano={54}
      etiqueta="Diagnóstico final"
      texto="El plan de tratamiento, por escrito"
    />
    <Letrero
      name="Letrero 13"
      from={1055}
      durationInFrames={234}
      tamano={54}
      etiqueta="Radiografías y fotografías"
      texto="Registro fotográfico"
      sigue
    />
    <Letrero
      name="Letrero 14"
      from={1289}
      durationInFrames={113}
      tamano={54}
      etiqueta="Radiografías y fotografías"
      texto="Doble clic para ampliar"
      continua
    />
    <Letrero
      name="Letrero 15"
      from={1406}
      durationInFrames={95}
      tamano={54}
      etiqueta="Impresiones"
      texto="Documentos y consentimientos"
    />
    <Letrero
      name="Letrero 16"
      from={1505}
      durationInFrames={158}
      tamano={54}
      etiqueta="Citas"
      texto="Registra cada visita en su expediente"
    />

    {/* 3 · Y además */}
    <Letrero
      name="Letrero 17"
      from={1665}
      durationInFrames={165}
      tamano={54}
      etiqueta="Y además"
      texto="Registro histórico del odontograma"
      recorrido
    />

    {/* 4 · Cierre */}
    <Cierre
      name="Cierre"
      from={1830}
      titulo="Cada paciente,"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="en un solo lugar."
      modulos="Agenda, Alertas, Información, Historia clínica, Odontograma, Endodoncia, Diagnóstico, Radiografías, Impresiones, Citas"
    />
  </AbsoluteFill>
);

export default Paciente;
