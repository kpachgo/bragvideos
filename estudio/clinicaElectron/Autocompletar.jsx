// Cajita de texto donde se teclean unas letras ("Blan") y el resto se completa solo ("Blanqueamiento dental ✓"):
// acompaña al gancho "Escríbelo una vez, / úsalo en toda la clínica." de clinicaElectron-Servicios-Movil.
// Como el Letrero, es Interactive: en el estudio se cambian el texto, cuántas letras se teclean y la posición.
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { FUENTE, back, clamp, out } from "./animacion";

const AutocompletarBase = ({ texto = "Blanqueamiento dental", letras = 4, tamano = 46, izquierda = 48, abajo = 540 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const tecleadas = Math.min(letras, Math.max(0, Math.floor((t - 0.45) / 0.16) + 1));
  const completa = 0.45 + letras * 0.16 + 0.35; // segundo en que se completa solo
  const c = clamp((t - completa) / 0.3);
  const opacidad = Math.min(clamp(t / 0.3), clamp((durationInFrames / fps - t) / 0.25));
  const cursor = c < 1 && Math.floor(t * 2.5) % 2 === 0;
  return (
    <div
      style={{
        position: "absolute",
        left: izquierda,
        bottom: abajo,
        display: "flex",
        alignItems: "center",
        gap: 18,
        padding: "22px 30px",
        borderRadius: 22,
        background: "#fff",
        border: `3px solid ${c > 0 ? "#22c55e" : "#3b82f6"}`,
        boxShadow: `0 20px 50px rgba(15,23,42,.3), 0 0 0 ${out(c) * 10 * (1 - c * 0.6)}px rgba(34,197,94,.25)`,
        fontFamily: FUENTE,
        fontSize: tamano,
        fontWeight: 700,
        whiteSpace: "nowrap",
        opacity: opacidad,
        transform: `scale(${back(t / 0.45)})`,
        transformOrigin: "left center",
      }}
    >
      <span style={{ color: "#0f172a" }}>
        {texto.slice(0, tecleadas)}
        <span style={{ color: c > 0 ? "#0f172a" : "#cbd5e1", opacity: c > 0 ? 1 : 0 }}>{texto.slice(tecleadas)}</span>
        <span style={{ display: "inline-block", width: 4, height: tamano * 0.9, marginLeft: 3, verticalAlign: "-0.12em", background: "#2563eb", opacity: cursor ? 1 : 0 }} />
      </span>
      <span
        style={{
          width: tamano * 1.05,
          height: tamano * 1.05,
          borderRadius: "50%",
          background: "#22c55e",
          color: "#fff",
          fontSize: tamano * 0.7,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${back(c)})`,
        }}
      >
        ✓
      </span>
    </div>
  );
};

export const Autocompletar = Interactive.withSchema({
  Component: AutocompletarBase,
  componentName: "<Autocompletar>",
  wrapInSequence: true,
  layout: "absolute-fill",
  schema: {
    texto: { type: "string", default: "Blanqueamiento dental", description: "Texto completo" },
    letras: { type: "number", default: 4, min: 1, step: 1, description: "Letras que se teclean" },
    tamano: { type: "number", default: 46, min: 10, step: 1, description: "Tamaño del texto" },
    izquierda: { type: "number", default: 48, step: 1, description: "Distancia a la izquierda" },
    abajo: { type: "number", default: 540, step: 1, description: "Distancia abajo" },
  },
});
