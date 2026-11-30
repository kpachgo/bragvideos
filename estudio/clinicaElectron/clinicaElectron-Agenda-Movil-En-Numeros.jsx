// clinicaElectron-Agenda-Movil-En-Numeros: corto para estados (17 s, vertical). Tu agenda en números, con la misma grabación y
// video.html de Agenda-Movil (cortes en work/cortos/En-Numeros). Letreros y cierre de Remotion encima.
// Cada <Letrero> va escrito a mano (no un .map). Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 17;
export const vertical = true;

const CortoEnNumeros = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Agenda-Movil" corto="En-Numeros" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={4}
      durationInFrames={74}
      texto={"Tu agenda,\nen números."}
      tamano={76}
      grande
    />

    {/* 2 · El tema */}
    <Letrero
      name="Letrero 2"
      from={80}
      durationInFrames={78}
      tamano={54}
      etiqueta="Tu agenda"
      texto="Todo el mes, por carga de citas"
      recorrido
      sigue
    />
    <Letrero
      name="Letrero 3"
      from={158}
      durationInFrames={90}
      tamano={54}
      etiqueta="Tu agenda"
      texto="Detecta quién no vino"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 4"
      from={248}
      durationInFrames={88}
      tamano={54}
      etiqueta="Tu agenda"
      texto="El día en números"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 5"
      from={336}
      durationInFrames={96}
      tamano={54}
      etiqueta="Tu agenda"
      texto="Reportes por semana y mes"
      recorrido
      continua
    />

    {/* 3 · Cierre */}
    <Cierre
      name="Cierre"
      from={432}
      titulo="Decide"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="con datos."
      modulos="Agendar, Reprogramar, Confirmar, Vista Mes, Reportes"
    />
  </AbsoluteFill>
);

export default CortoEnNumeros;
