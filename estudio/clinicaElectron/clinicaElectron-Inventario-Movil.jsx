// clinicaElectron-Inventario-Movil (híbrido, vertical para teléfono): se acabó la resina A2 y material de ortodoncia;
// el pedido que se hacía en una hoja a mano se arma en un minuto (buscar, cantidad, por categoría y renglón libre),
// se genera y se copia para WhatsApp. Y además: la lista de pedidos, el catálogo por categoría, agregar un artículo y
// editar un pedido generado. Estilo final (encuadres en edl.js). La grabación sale de work/video.html; los letreros,
// la hoja tachada del gancho y el cierre los dibuja Remotion encima. Cada <Letrero> va escrito por separado
// (no un .map). Cuadros a 30 fps.
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Letrero } from "./Letrero";
import { Libreta } from "./Libreta";

export const segundos = 60;
export const vertical = true;

const Inventario = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Inventario-Movil" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={8}
      durationInFrames={91}
      texto={"La hoja del pedido,\nsin papel ni lápiz."}
      tamano={64}
      grande
    />
    <Libreta name="Libreta" from={8} durationInFrames={91} />

    {/* 2 · Nuevo pedido */}
    <Letrero
      name="Letrero 2"
      from={103}
      durationInFrames={124}
      tamano={54}
      etiqueta="Pedidos"
      texto="Empieza tu pedido"
    />

    {/* 3 · Agregar: el recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 3"
      from={227}
      durationInFrames={120}
      tamano={54}
      etiqueta="Agregar"
      texto="1 · Busca y agrega con un clic"
      sigue
    />
    <Letrero
      name="Letrero 4"
      from={347}
      durationInFrames={89}
      tamano={54}
      etiqueta="Agregar"
      texto="2 · Ajusta la cantidad"
      continua
      sigue
    />
    <Letrero
      name="Letrero 5"
      from={436}
      durationInFrames={172}
      tamano={54}
      etiqueta="Agregar"
      texto="3 · Por categoría, sin buscar"
      continua
      sigue
    />
    <Letrero
      name="Letrero 6"
      from={608}
      durationInFrames={182}
      tamano={54}
      etiqueta="Agregar"
      texto="4 · Lo que no está en el catálogo"
      continua
    />

    {/* 4 · Generar y enviar */}
    <Letrero
      name="Letrero 7"
      from={790}
      durationInFrames={231}
      tamano={54}
      etiqueta="Generar"
      texto="Listo en un minuto, por categoría"
    />
    <Letrero
      name="Letrero 8"
      from={1021}
      durationInFrames={111}
      tamano={54}
      etiqueta="Enviar"
      texto="Cópialo y mándalo por WhatsApp"
    />

    {/* 5 · Y además: los letreros van seguidos y solo cambia el texto */}
    <Letrero
      name="Letrero 9"
      from={1132}
      durationInFrames={74}
      tamano={54}
      etiqueta="Y además"
      texto="Todos tus pedidos, en una lista"
      recorrido
      sigue
    />
    <Letrero
      name="Letrero 10"
      from={1206}
      durationInFrames={102}
      tamano={54}
      etiqueta="Y además"
      texto="El catálogo, por categoría"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 11"
      from={1308}
      durationInFrames={175}
      tamano={54}
      etiqueta="Y además"
      texto="Agrega lo que falte al catálogo"
      recorrido
      continua
      sigue
    />
    <Letrero
      name="Letrero 12"
      from={1483}
      durationInFrames={227}
      tamano={54}
      etiqueta="Y además"
      texto="¿Se te olvidó algo? Edítalo"
      recorrido
      continua
    />

    {/* 6 · Cierre */}
    <Cierre
      name="Cierre"
      from={1710}
      titulo="Tu pedido,"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="en un minuto."
      modulos="Catálogo, Categorías, Pedidos, Renglón libre, WhatsApp, PDF"
    />
  </AbsoluteFill>
);

export default Inventario;
