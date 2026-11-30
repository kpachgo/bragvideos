// Muestra un video de brag-slim en Remotion sin reescribirlo: carga su video.html
// y en cada cuadro le pide window.render(segundo), igual que hacía capture.js.
import { useEffect, useRef, useState } from "react";
import {
  AbsoluteFill,
  Audio,
  IFrame,
  cancelRender,
  continueRender,
  delayRender,
  getRemotionEnvironment,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// En el estudio los archivos están en estudio/public/<carpeta> (enlace a work/).
// Al exportar, render.mjs usa la propia carpeta work/ como pública: Windows no deja copiar los enlaces.
export const archivo = (carpeta, nombre) =>
  staticFile(
    getRemotionEnvironment().isStudio ? `${carpeta}/${nombre}` : nombre,
  );

// `ocultar`: selector CSS de lo que video.html no debe dibujar porque ahora lo dibuja Remotion encima
// (video híbrido). Se inyecta al cargar; el archivo video.html no se modifica.
// `corto`: un corto para estados de ese mismo video: misma grabación, sus cortes en work/cortos/<corto>/
export const BragVideo = ({ carpeta, ocultar, corto }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ref = useRef(null);
  const [listo, setListo] = useState(false);
  const [espera] = useState(() => delayRender(`Cargando ${carpeta}/video.html`));
  // Al recargar el estudio (F5) se pide el video.html nuevo, no el guardado en caché
  const [version] = useState(() => Date.now());

  // window.ready espera fuentes e imágenes del video.html
  const alCargar = async () => {
    const win = ref.current.contentWindow;
    if (ocultar) {
      const css = win.document.createElement("style");
      css.textContent = `${ocultar} { display: none !important; }`;
      win.document.head.append(css);
    }
    await win.ready;
    setListo(true);
    continueRender(espera);
  };

  // Un render(t) a la vez y solo el del último cuadro pedido: si empieza otro antes de que
  // termine, el navegador cancela la imagen a medio cargar (EncodingError en clinicaElectron)
  const cola = useRef(Promise.resolve());
  const ultimo = useRef(null);
  useEffect(() => {
    if (!listo) return;
    const t = frame / fps;
    const h = delayRender(`render(${t}) de ${carpeta}`);
    ultimo.current = t;
    cola.current = cola.current
      .then(() =>
        ultimo.current === t ? ref.current.contentWindow.render(t) : null,
      )
      .then(
        () => continueRender(h),
        // Al exportar, un error real detiene el render; en el estudio solo se salta ese cuadro
        (e) =>
          getRemotionEnvironment().isRendering
            ? cancelRender(e)
            : continueRender(h),
      );
  }, [frame, fps, listo, carpeta]);

  return (
    <AbsoluteFill>
      <IFrame
        ref={ref}
        src={`${archivo(carpeta, "video.html")}?v=${version}${corto ? `&corto=${corto}` : ""}`}
        onLoad={alCargar}
        style={{ width: "100%", height: "100%", border: "none" }}
      />
      <Audio src={archivo(carpeta, corto ? `cortos/${corto}/audio.wav` : "audio.wav")} />
    </AbsoluteFill>
  );
};
