// clinicaElectron-Agenda-Movil-Mover-Deshacer: corto para estados (12 s, vertical). Mover y deshacer, con la misma grabación y
// video.html de Agenda-Movil (cortes en work/cortos/Mover-Deshacer). Letreros y cierre de Remotion encima.
// Cada <Letrero> va escrito a mano (no un .map). Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 12;
export const vertical = true;

const CortoMoverDeshacer = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Agenda-Movil" corto="Mover-Deshacer" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={4}
      durationInFrames={74}
      texto={"¿Hora equivocada?\nArrástrala."}
      tamano={76}
      grande
    />

    {/* 2 · El tema */}
    <Letrero
      name="Letrero 2"
      from={80}
      durationInFrames={127}
      tamano={54}
      etiqueta="Mover"
      texto="Arrástrala a su nueva hora"
    />
    <Letrero
      name="Letrero 3"
      from={207}
      durationInFrames={75}
      tamano={54}
      etiqueta="Deshacer"
      texto="¿Te equivocaste? Ctrl + Z"
    />

    {/* 3 · Cierre */}
    <Cierre
      name="Cierre"
      from={282}
      titulo="Mueve citas"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="sin miedo."
      modulos="Agendar, Reprogramar, Confirmar, Vista Mes, Reportes"
    />
  </AbsoluteFill>
);

export default CortoMoverDeshacer;
