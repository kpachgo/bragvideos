// clinicaElectron-Agenda-Movil-Hora-Llena: corto para estados (14 s, vertical). Hora llena, con la misma grabación y
// video.html de Agenda-Movil (cortes en work/cortos/Hora-Llena). Letreros y cierre de Remotion encima.
// Cada <Letrero> va escrito a mano (no un .map). Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 14;
export const vertical = true;

const CortoHoraLlena = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Agenda-Movil" corto="Hora-Llena" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={4}
      durationInFrames={74}
      texto={"¿Dos citas\na la misma hora?"}
      tamano={76}
      grande
    />

    {/* 2 · El tema */}
    <Letrero
      name="Letrero 2"
      from={80}
      durationInFrames={45}
      tamano={54}
      etiqueta="Hora llena"
      texto="1 · Elige la hora"
      sigue
    />
    <Letrero
      name="Letrero 3"
      from={125}
      durationInFrames={85}
      tamano={54}
      etiqueta="Hora llena"
      texto="2 · Si ya está llena, te avisa"
      continua
      sigue
    />
    <Letrero
      name="Letrero 4"
      from={210}
      durationInFrames={132}
      tamano={54}
      etiqueta="Hora llena"
      texto="3 · Cambia la hora y guarda"
      continua
    />

    {/* 3 · Cierre */}
    <Cierre
      name="Cierre"
      from={342}
      titulo="Sin citas"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="encimadas."
      modulos="Agendar, Reprogramar, Confirmar, Vista Mes, Reportes"
    />
  </AbsoluteFill>
);

export default CortoHoraLlena;
