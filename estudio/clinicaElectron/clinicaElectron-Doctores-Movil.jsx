// clinicaElectron-Doctores-Movil (híbrido, vertical para teléfono): el administrador registra a la Dra. Andrea Baronte
// con su firma y su sello y le crea su usuario (v2: en Ajustes > Usuarios, solo el Administrador); ella entra,
// aprueba sus tratamientos uno por uno o todos de una vez (su firma y su sello quedan en el expediente), los
// actualiza, se marca inactiva y cambia su contraseña.
// Estilo final (encuadres en edl.js). La grabación sale de work/video.html; los letreros, la firma del gancho y el
// cierre los dibuja Remotion encima. Cada <Letrero> va escrito por separado (no un .map). Cuadros a 30 fps.
// La v1 (72 s, registro oculto del login) está en work/letreros-v1.jsx.txt.
import { AbsoluteFill, Sequence } from "remotion";
import { BragVideo } from "../BragVideo";
import { Cierre } from "./Cierre";
import { Firma } from "./Firma";
import { Letrero } from "./Letrero";

export const segundos = 75;
export const vertical = true;

const Doctores = () => (
  <AbsoluteFill>
    <Sequence name="Grabación de la app">
      <BragVideo carpeta="clinicaElectron-Doctores-Movil" />
    </Sequence>

    {/* 1 · Gancho */}
    <Letrero
      name="Letrero 1"
      from={8}
      durationInFrames={112}
      texto={"Aprueba sus tratamientos\nsin firmar un solo papel."}
      tamano={64}
      grande
    />
    <Firma name="Firma" from={8} durationInFrames={112} />

    {/* 2 · El administrador la registra */}
    <Letrero
      name="Letrero 2"
      from={124}
      durationInFrames={305}
      tamano={54}
      etiqueta="Doctores"
      texto="1 · Regístrala con su firma y su sello"
    />

    {/* Usuarios (v2): el Administrador lo crea sin salir, en Ajustes. El recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 3"
      from={431}
      durationInFrames={121}
      tamano={54}
      etiqueta="Usuarios"
      texto="1 · Solo el administrador, en Ajustes"
      sigue
    />
    <Letrero
      name="Letrero 4"
      from={552}
      durationInFrames={209}
      tamano={54}
      etiqueta="Usuarios"
      texto="2 · Su correo, su contraseña y el rol"
      continua
      sigue
    />
    <Letrero
      name="Letrero 5"
      from={761}
      durationInFrames={147}
      tamano={54}
      etiqueta="Usuarios"
      texto="3 · Vincúlala a su doctora"
      continua
    />

    {/* 3 · Ella entra */}
    <Letrero
      name="Letrero 6"
      from={912}
      durationInFrames={192}
      tamano={54}
      etiqueta="Doctora"
      texto="Entra y ve solo lo suyo"
    />

    {/* 4 · Autorizaciones: el recuadro se queda y solo cambia el texto */}
    <Letrero
      name="Letrero 7"
      from={1104}
      durationInFrames={82}
      tamano={54}
      etiqueta="Autorizaciones"
      texto="1 · Uno por uno, con un clic…"
      sigue
    />
    <Letrero
      name="Letrero 8"
      from={1186}
      durationInFrames={110}
      tamano={54}
      etiqueta="Autorizaciones"
      texto="2 · …o todos de una vez"
      continua
      sigue
    />
    <Letrero
      name="Letrero 9"
      from={1296}
      durationInFrames={263}
      tamano={54}
      etiqueta="Autorizaciones"
      texto="3 · Su firma y su sello, en cada cita"
      continua
    />

    {/* 5 · Lo suyo */}
    <Letrero
      name="Letrero 10"
      from={1559}
      durationInFrames={272}
      tamano={54}
      etiqueta="Doctora"
      texto="Actualiza su firma y su sello"
    />

    {/* 6 · Y además */}
    <Letrero
      name="Letrero 11"
      from={1831}
      durationInFrames={206}
      tamano={54}
      etiqueta="Y además"
      texto="Se marca activa o inactiva"
      recorrido
      sigue
    />
    <Letrero
      name="Letrero 12"
      from={2037}
      durationInFrames={123}
      tamano={54}
      etiqueta="Y además"
      texto="Cambia su contraseña"
      recorrido
      continua
    />

    {/* 7 · Cierre */}
    <Cierre
      name="Cierre"
      from={2160}
      titulo="Cada doctora,"
      fondo="linear-gradient(160deg, #3b82f6 0%, #6366f1 55%, #a855f7 100%)"
      subtitulo="con su firma."
      modulos="Registro, Firma, Sello, Usuario, Autorizaciones, Estado, Contraseña"
    />
  </AbsoluteFill>
);

export default Doctores;
