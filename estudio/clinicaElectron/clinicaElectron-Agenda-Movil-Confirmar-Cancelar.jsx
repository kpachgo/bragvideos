// clinicaElectron-Agenda-Movil-Confirmar-Cancelar: corto para estados (16 s, vertical). Confirmar y cancelar, con la misma grabación y
// video.html de Agenda-Movil (cortes en work/cortos/Confirmar-Cancelar). Letreros y cierre de Remotion encima.
// Cada <Letrero> va escrito a mano (no un .map). Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";

export const segundos = 16;
export const vertical = true;

const CortoConfirmarCancelar = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Agenda-Movil" corto="Confirmar-Cancelar" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={4}
      durationInFrames={74}
      texto={"¿Ya le llamaste?\n¿Ya llegó?"}
      tamano={76}
      grande
    />

    {/* 2 · El tema */}
    <Letrero
      name="Letrero 2"
      from={80}
      durationInFrames={181}
      tamano={54}
      etiqueta="Confirmar"
      texto="Llamadas, mensajes y quién ya llegó"
    />
    <Letrero
      name="Letrero 3"
      from={261}
      durationInFrames={141}
      tamano={54}
      etiqueta="Cancelar"
      texto="Con un solo clic"
    />

    {/* 3 · Cierre */}
    <Cierre
      name="Cierre"
      from={402}
      titulo="Cada paciente,"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="confirmado."
      modulos="Agendar, Reprogramar, Confirmar, Vista Mes, Reportes"
    />
  </AbsoluteFill>
);

export default CortoConfirmarCancelar;
