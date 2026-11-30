import { Composition, Folder, registerRoot } from "remotion";

// Los videos se encuentran solos: cada estudio/<proyecto>/<video>.jsx que exporta `segundos`
// (y su componente como default) sale en el estudio dentro de la carpeta <proyecto>.
// <video> es también el nombre de su carpeta <proyecto>/<video>/ y del enlace estudio/public/<video>,
// que crea enlaces.mjs al iniciar `npm run dev`. Los .jsx sin `segundos` (Letrero, Cierre) son piezas.
const archivos = import.meta.webpackContext("./", {
  recursive: true,
  regExp: /^\.\/[^/]+\/[^/]+\.jsx$/,
  // public/ lleva por los enlaces a frames/ y rec/: cientos de MB que no hay que recorrer ni vigilar
  exclude: /[\/]public$/,
});
const videos = archivos.keys().flatMap((k) => {
  const [, proyecto, archivo] = k.split("/");
  const { segundos, vertical, default: componente } = archivos(k);
  return segundos ? [{ proyecto, id: archivo.replace(/\.jsx$/, ""), segundos, vertical, componente }] : [];
});
const proyectos = [...new Set(videos.map((v) => v.proyecto))];

// 1920×1080 a 30 fps, o 1080×1920 si el video exporta `vertical = true` (teléfono). El render los sube a 2K.
const Root = () => (
  <>
    {proyectos.map((p) => (
      <Folder key={p} name={p}>
        {videos
          .filter((v) => v.proyecto === p)
          .map((v) => (
            <Composition
              key={v.id}
              id={v.id}
              component={v.componente}
              durationInFrames={Math.round(v.segundos * 30)}
              fps={30}
              width={v.vertical ? 1080 : 1920}
              height={v.vertical ? 1920 : 1080}
            />
          ))}
      </Folder>
    ))}
  </>
);

registerRoot(Root);
