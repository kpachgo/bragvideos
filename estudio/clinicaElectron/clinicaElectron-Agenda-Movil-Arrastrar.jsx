// clinicaElectron-Agenda-Movil-Arrastrar: corto para estados (16 s, vertical). Reprogramar arrastrando a Mes,
// con la misma grabación y video.html de Agenda-Movil (cortes en work/cortos/Arrastrar). Mismo estilo:
// la app de escritorio en una ventana sobre el degradado, letreros y cierre de Remotion encima.
// Cada <Letrero> va escrito a mano (no un .map). Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 16;
export const vertical = true;

const CortoArrastrar = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Agenda-Movil" corto="Arrastrar" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={4}
      durationInFrames={74}
      texto={"¿Otro día?\nArrástrala al calendario."}
      tamano={76}
      grande
    />

    {/* 2 · Arrastrar: el recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 2"
      from={80}
      durationInFrames={110}
      tamano={54}
      etiqueta="Reprogramar arrastrando"
      texto="1 · Llévala a Mes"
      sigue
    />
    <Letrero
      name="Letrero 3"
      from={190}
      durationInFrames={97}
      tamano={54}
      etiqueta="Reprogramar arrastrando"
      texto="2 · Suéltala en el nuevo día"
      continua
      sigue
    />
    <Letrero
      name="Letrero 4"
      from={287}
      durationInFrames={113}
      tamano={54}
      etiqueta="Reprogramar arrastrando"
      texto="3 · Guarda"
      continua
    />

    {/* 3 · Cierre */}
    <Cierre
      name="Cierre"
      from={402}
      titulo="Reprograma"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="con un arrastre."
      modulos="Agendar, Reprogramar, Confirmar, Vista Mes, Reportes"
    />
  </AbsoluteFill>
);

export default CortoArrastrar;
