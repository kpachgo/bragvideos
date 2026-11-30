// Cierre: fondo del login desenfocado, logo oficial (work/incisoft.svg), título y módulos, como #outro de video.html.
// Con Interactive.withSchema el Inspector muestra título, subtítulo y módulos para editarlos.
// Cada parte es una Sequence con nombre para seleccionarla y moverla por separado en el estudio.
import {
  Img,
  Interactive,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { archivo } from "../BragVideo";
import { FUENTE, back, clamp, ease, out } from "./animacion";

// `fondo`: un fondo CSS propio (p. ej. un degradado) en vez de la foto del login; el texto pasa a blanco
const CierreBase = ({ titulo = "", subtitulo = "", modulos = "", fondo = "" }) => {
  const frame = useCurrentFrame();
  // `id` es el nombre del video, que es también su carpeta: cada video lleva su FondoLogin.jpg en work/
  const { fps, id, width, height } = useVideoConfig();
  const vertical = height > width; // teléfono: todo más abajo y los módulos en columnas más anchas
  const t = frame / fps;
  const m = (t - 0.35) / 0.55;
  const h1 = (t - 0.55) / 0.5;
  const h2 = (t - 0.85) / 0.5;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        fontFamily: FUENTE,
        opacity: ease(t / 0.7),
      }}
    >
      <Sequence name="Fondo del cierre">
        {fondo ? (
          <div style={{ position: "absolute", inset: 0, background: fondo }} />
        ) : (
          <>
        <div
          style={{
            position: "absolute",
            inset: -40,
            background: `url(${archivo(id, "FondoLogin.jpg")}) center/cover`,
            filter: "blur(14px) saturate(1.1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,.92), rgba(240,246,255,.80) 60%, rgba(219,234,254,.75))",
          }}
        />
          </>
        )}
      </Sequence>
      <Sequence name="Logo">
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: vertical ? 610 : 300,
            padding: "16px 22px",
            borderRadius: 18,
            background: "#0b1e40",
            boxShadow: "0 20px 50px rgba(15, 23, 42, .3)",
            opacity: clamp(m * 2),
            transform: `translateX(-50%) scale(${0.4 + 0.6 * back(m)})`,
          }}
        >
          <Img
            src={archivo(id, "incisoft.svg")}
            style={{ display: "block", width: vertical ? 280 : 240 }}
          />
        </div>
      </Sequence>
      <Sequence name="Título">
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: vertical ? 760 : 420,
            textAlign: "center",
            fontSize: vertical ? 104 : 92,
            fontWeight: 800,
            letterSpacing: "-.02em",
            lineHeight: 1.05,
            color: fondo ? "#ffffff" : "#0f172a",
            opacity: clamp(h1 * 1.5),
            transform: `translateY(${(1 - out(h1)) * 30}px)`,
          }}
        >
          {titulo}
          <span
            style={{
              display: "block",
              color: fondo ? "#dbeafe" : "#2563eb",
              opacity: clamp(h2 * 1.5),
              transform: `translateY(${(1 - out(h2)) * 24}px)`,
            }}
          >
            {subtitulo}
          </span>
        </div>
      </Sequence>
      <Sequence name="Módulos">
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: vertical ? 1080 : 690,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 14,
            padding: vertical ? "0 70px" : "0 240px",
          }}
        >
          {modulos
            .split(",")
            .map((nombre) => nombre.trim())
            .filter(Boolean)
            .map((nombre, k) => {
            const x = (t - 1.15 - k * 0.06) / 0.4;
            return (
              <div
                key={nombre}
                style={{
                  padding: "12px 24px",
                  borderRadius: 999,
                  background: "#fff",
                  border: "1px solid #dbe6f5",
                  color: "#1e3a5f",
                  fontSize: vertical ? 32 : 26,
                  fontWeight: 600,
                  boxShadow: "0 6px 16px rgba(15, 23, 42, .06)",
                  opacity: clamp(x * 1.4),
                  transform: `translateY(${(1 - back(x)) * 26}px)`,
                }}
              >
                {nombre}
              </div>
            );
          })}
        </div>
      </Sequence>
    </div>
  );
};

export const Cierre = Interactive.withSchema({
  Component: CierreBase,
  componentName: "<Cierre>",
  wrapInSequence: true,
  layout: "absolute-fill",
  schema: {
    titulo: { type: "string", default: "", description: "Título" },
    subtitulo: { type: "string", default: "", description: "Subtítulo (azul)" },
    fondo: { type: "string", default: "", description: "Fondo (CSS; vacío = foto del login)" },
    modulos: {
      type: "string",
      default: "",
      description: "Módulos (separados por coma)",
    },
  },
});
