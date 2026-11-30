// clinicaElectron-Agenda-Movil-Buscar-Filtrar: corto para estados (13 s, vertical). Buscar y filtrar, con la misma grabación y
// video.html de Agenda-Movil (cortes en work/cortos/Buscar-Filtrar). Letreros y cierre de Remotion encima.
// Cada <Letrero> va escrito a mano (no un .map). Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 13;
export const vertical = true;

const CortoBuscarFiltrar = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Agenda-Movil" corto="Buscar-Filtrar" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={4}
      durationInFrames={74}
      texto={"¿Dónde quedó\nesa cita?"}
      tamano={76}
      grande
    />

    {/* 2 · El tema */}
    <Letrero
      name="Letrero 2"
      from={80}
      durationInFrames={100}
      tamano={54}
      etiqueta="Buscar"
      texto="Escribe y aparece al instante"
    />
    <Letrero
      name="Letrero 3"
      from={180}
      durationInFrames={132}
      tamano={54}
      etiqueta="Filtrar"
      texto="Solo las que faltan por confirmar"
    />

    {/* 3 · Cierre */}
    <Cierre
      name="Cierre"
      from={312}
      titulo="Todo a mano,"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="en segundos."
      modulos="Agendar, Reprogramar, Confirmar, Vista Mes, Reportes"
    />
  </AbsoluteFill>
);

export default CortoBuscarFiltrar;
