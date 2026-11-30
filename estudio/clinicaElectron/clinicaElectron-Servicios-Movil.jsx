// clinicaElectron-Servicios-Movil (híbrido, vertical para teléfono): un servicio nuevo, "Blanqueamiento dental" ($200),
// se crea una vez y se usa por autocompletado en Agenda y en Cobro. Estilo final (encuadres en edl.js).
// La grabación sale de work/video.html; los letreros, la cajita de autocompletado del gancho y el cierre los
// dibuja Remotion encima. Cada <Letrero> va escrito por separado (no un .map). Tiempos en cuadros a 30 fps.
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Autocompletar } from "./Autocompletar";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 54;
export const vertical = true;

const Servicios = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Servicios-Movil" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={8}
      durationInFrames={110}
      texto={"Escríbelo una vez,\núsalo en toda la clínica."}
      tamano={64}
      grande
    />
    <Autocompletar name="Autocompletado" from={8} durationInFrames={110} />

    {/* 2 · Pasos clave */}
    <Letrero
      name="Letrero 2"
      from={124}
      durationInFrames={212}
      tamano={54}
      etiqueta="Servicios"
      texto="Créalo una vez, con su precio"
    />

    {/* En Agenda y en Cobro, sub-pasos: el recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 3"
      from={340}
      durationInFrames={205}
      tamano={54}
      etiqueta="Autocompletado"
      texto="1 · El paciente, con 5 letras"
      sigue
    />
    <Letrero
      name="Letrero 4"
      from={545}
      durationInFrames={174}
      tamano={54}
      etiqueta="Autocompletado"
      texto="2 · El servicio, con 4"
      continua
    />
    <Letrero
      name="Letrero 5"
      from={721}
      durationInFrames={75}
      tamano={54}
      etiqueta="Cobro"
      texto="1 · El paciente ya viene elegido"
      sigue
    />
    <Letrero
      name="Letrero 6"
      from={796}
      durationInFrames={120}
      tamano={54}
      etiqueta="Cobro"
      texto="2 · El servicio y su precio, solos"
      continua
      sigue
    />
    <Letrero
      name="Letrero 7"
      from={916}
      durationInFrames={180}
      tamano={54}
      etiqueta="Cobro"
      texto="3 · Cobrado y sumado al día"
      continua
    />

    {/* 3 · Y además: los letreros van seguidos y solo cambia el texto */}
    <Letrero
      name="Letrero 8"
      from={1098}
      durationInFrames={77}
      tamano={54}
      etiqueta="Y además"
      texto="Busca cuentas por tratamiento"
      recorrido
      sigue
    />
    <Letrero
      name="Letrero 9"
      from={1175}
      durationInFrames={157}
      tamano={54}
      etiqueta="Y además"
      texto="El reporte del mes, por tratamiento"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 10"
      from={1332}
      durationInFrames={198}
      tamano={54}
      etiqueta="Y además"
      texto="Cambia un precio con doble clic"
      recorrido
      continua
    />

    {/* 4 · Cierre */}
    <Cierre
      name="Cierre"
      from={1530}
      titulo="Ordenado una vez,"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="rápido siempre."
      modulos="Servicios, Autocompletado, Agenda, Cobro, Reportes"
    />
  </AbsoluteFill>
);

export default Servicios;
