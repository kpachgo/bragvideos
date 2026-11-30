// clinicaElectron-Agenda-Movil-Nota-del-Dia: corto para estados (17 s, vertical). Nota del día, con la misma grabación y
// video.html de Agenda-Movil (cortes en work/cortos/Nota-del-Dia). Letreros y cierre de Remotion encima.
// Cada <Letrero> va escrito a mano (no un .map). Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 17;
export const vertical = true;

const CortoNotadelDia = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Agenda-Movil" corto="Nota-del-Dia" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={4}
      durationInFrames={74}
      texto={"¿No viene la doctora?\nQue todos lo sepan."}
      tamano={76}
      grande
    />

    {/* 2 · El tema */}
    <Letrero
      name="Letrero 2"
      from={80}
      durationInFrames={156}
      tamano={54}
      etiqueta="Nota del día"
      texto="1 · Escribe el aviso"
      sigue
    />
    <Letrero
      name="Letrero 3"
      from={236}
      durationInFrames={83}
      tamano={54}
      etiqueta="Nota del día"
      texto="2 · Todos lo ven en ese día"
      continua
      sigue
    />
    <Letrero
      name="Letrero 4"
      from={319}
      durationInFrames={113}
      tamano={54}
      etiqueta="Nota del día"
      texto="3 · Y en el mes, marcado"
      continua
    />

    {/* 3 · Cierre */}
    <Cierre
      name="Cierre"
      from={432}
      titulo="Un aviso"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="para todo el equipo."
      modulos="Agendar, Reprogramar, Confirmar, Vista Mes, Reportes"
    />
  </AbsoluteFill>
);

export default CortoNotadelDia;
