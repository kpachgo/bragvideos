// clinicaElectron-Agenda-Movil-Reprogramar: corto para estados (15 s, vertical). Reprogramar con clic,
// con la misma grabación y video.html de Agenda-Movil (cortes en work/cortos/Reprogramar). Mismo estilo:
// la app de escritorio en una ventana sobre el degradado, letreros y cierre de Remotion encima.
// Cada <Letrero> va escrito a mano (no un .map). Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 15;
export const vertical = true;

const CortoReprogramar = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Agenda-Movil" corto="Reprogramar" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={4}
      durationInFrames={74}
      texto={"¿Cambió de día?\nMuévela en segundos."}
      tamano={76}
      grande
    />

    {/* 2 · Reprogramar: el recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 2"
      from={80}
      durationInFrames={54}
      tamano={54}
      etiqueta="Reprogramar"
      texto="1 · Copia la cita"
      sigue
    />
    <Letrero
      name="Letrero 3"
      from={134}
      durationInFrames={61}
      tamano={54}
      etiqueta="Reprogramar"
      texto="2 · Elige el nuevo día"
      continua
      sigue
    />
    <Letrero
      name="Letrero 4"
      from={195}
      durationInFrames={175}
      tamano={54}
      etiqueta="Reprogramar"
      texto="3 · Pega y guarda"
      continua
    />

    {/* 3 · Cierre */}
    <Cierre
      name="Cierre"
      from={372}
      titulo="Reprograma"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="sin volver a escribir."
      modulos="Agendar, Reprogramar, Confirmar, Vista Mes, Reportes"
    />
  </AbsoluteFill>
);

export default CortoReprogramar;
