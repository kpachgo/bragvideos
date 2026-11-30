// clinicaElectron-Cola-Movil (híbrido, vertical para teléfono): la vista En Cola con el estilo final
// (ventana sobre degradado, un encuadre fijo por paso: edl.js). La grabación sale de work/video.html y
// los letreros, el megáfono del gancho y el cierre los dibuja Remotion encima.
// Cada <Letrero> va escrito aquí por separado (no un .map): así el Inspector y la línea de
// tiempo cambian solo ese letrero. Tiempos en cuadros a 30 fps (30 = 1 s).
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";
import { Megafono } from "./Megafono";

export const segundos = 51;
export const vertical = true;

const Cola = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Cola-Movil" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={8}
      durationInFrames={108}
      texto={"Del mostrador al consultorio,\nsin gritar nombres."}
      tamano={64}
      grande
    />
    <Megafono name="Megáfono" from={8} durationInFrames={108} tacha={1.6} />

    {/* 2 · Pasos clave */}
    <Letrero
      name="Letrero 2"
      from={121}
      durationInFrames={64}
      tamano={54}
      etiqueta="Presente"
      texto="Márcalo al llegar a la clínica"
    />
    <Letrero
      name="Letrero 3"
      from={189}
      durationInFrames={76}
      tamano={54}
      etiqueta="En cola"
      texto="A la sala de espera con un clic"
    />
    <Letrero
      name="Letrero 4"
      from={269}
      durationInFrames={97}
      tamano={54}
      etiqueta="En cola"
      texto="Quién espera y en qué orden"
    />
    <Letrero
      name="Letrero 5"
      from={370}
      durationInFrames={125}
      tamano={54}
      etiqueta="Doctor"
      texto="Cada paciente, con su doctor"
    />

    {/* Sincronizado en 3 pasos: el recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 6"
      from={499}
      durationInFrames={168}
      tamano={54}
      etiqueta="Sincronizado"
      texto="1 · Cambia el tratamiento en Agenda"
      sigue
    />
    <Letrero
      name="Letrero 7"
      from={667}
      durationInFrames={57}
      tamano={54}
      etiqueta="Sincronizado"
      texto="2 · Abre En Cola…"
      continua
      sigue
    />
    <Letrero
      name="Letrero 8"
      from={724}
      durationInFrames={64}
      tamano={54}
      etiqueta="Sincronizado"
      texto="3 · Ya está actualizado"
      continua
    />
    <Letrero
      name="Letrero 9"
      from={792}
      durationInFrames={90}
      tamano={54}
      etiqueta="Atender"
      texto="Un clic cuando pasa a consulta"
    />

    {/* 3 · Y además: los letreros van seguidos y solo cambia el texto */}
    <Letrero
      name="Letrero 10"
      from={884}
      durationInFrames={93}
      tamano={54}
      etiqueta="Y además"
      texto="Filtra por doctor"
      recorrido
      sigue
    />
    <Letrero
      name="Letrero 11"
      from={977}
      durationInFrames={94}
      tamano={54}
      etiqueta="Y además"
      texto="Filtra por estado"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 12"
      from={1071}
      durationInFrames={64}
      tamano={54}
      etiqueta="Y además"
      texto="Cambia el orden de la cola"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 13"
      from={1135}
      durationInFrames={87}
      tamano={54}
      etiqueta="Y además"
      texto="Limpia los atendidos"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 14"
      from={1222}
      durationInFrames={218}
      tamano={54}
      etiqueta="Y además"
      texto="Edita en la cola y Agenda se actualiza"
      recorrido
      continua
    />

    {/* 4 · Cierre */}
    <Cierre
      name="Cierre"
      from={1440}
      titulo="Tu sala de espera,"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="en orden."
      modulos="Presente, Enviar a cola, Doctor, Sincronizado con Agenda, Atender, Filtros"
    />
  </AbsoluteFill>
);

export default Cola;
