// Letrero de abajo a la izquierda (etiqueta pequeña + título), como #cap de video.html.
// Interactive.withSchema lo registra en el estudio: al seleccionarlo, el Inspector muestra los campos
// de `schema` (etiqueta, texto, tamaño, color…) y los guarda en la línea donde se usa el <Letrero>.
// Su duración es la de su barra en la línea de tiempo: si se alarga, la animación se adapta.
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { FUENTE, clamp, out } from "./animacion";

const LetreroBase = ({
  etiqueta = "",
  texto = "",
  tamano = 42,
  color = "#ffffff",
  grande = false,
  recorrido = false,
  continua = false,
  sigue = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  // Vertical (teléfono): a lo ancho y más arriba, fuera de la franja que tapan los botones de Reels/TikTok
  const vertical = height > width;
  const t = frame / fps;
  const entra = t / (recorrido ? 0.22 : 0.4);
  const sale = (durationInFrames / fps - t) / 0.25;
  const opacidad = Math.min(continua ? 1 : out(entra), sigue ? 1 : clamp(sale));
  return (
    <div
      style={{
        position: "absolute",
        left: vertical ? 48 : 64,
        right: vertical ? 48 : undefined,
        bottom: vertical ? 300 : 64,
        boxSizing: "border-box",
        maxWidth: vertical ? undefined : 1100,
        padding: "22px 34px 24px 30px",
        borderRadius: 20,
        background: "rgba(15, 23, 42, .86)",
        borderLeft: "6px solid #3b82f6",
        boxShadow: "0 18px 50px rgba(15, 23, 42, .28)",
        fontFamily: FUENTE,
        opacity: opacidad,
        transform: `translateY(${(1 - out(entra)) * (continua ? 14 : 30)}px)`,
      }}
    >
      {grande ? null : (
        <div
          style={{
            fontSize: vertical ? 28 : 20,
            fontWeight: 700,
            letterSpacing: ".14em",
            textTransform: "uppercase",
            color: "#93c5fd",
            marginBottom: 6,
          }}
        >
          {etiqueta}
        </div>
      )}
      <div
        style={{
          fontSize: tamano,
          color,
          fontWeight: 700,
          lineHeight: grande ? 1.08 : 1.15,
          letterSpacing: "-.01em",
          whiteSpace: "pre-line",
          opacity: continua ? out(entra) : 1,
        }}
      >
        {texto}
      </div>
    </div>
  );
};

// El nombre de la barra es el `name` escrito en ClinicaElectron.jsx ("Letrero 1"…): el estudio no
// acepta un nombre calculado del texto, y cambiarlo mientras se escribe corta la edición.
export const Letrero = Interactive.withSchema({
  Component: LetreroBase,
  componentName: "<Letrero>",
  wrapInSequence: true,
  layout: "absolute-fill",
  schema: {
    etiqueta: { type: "string", default: "", description: "Etiqueta" },
    texto: { type: "string", default: "", description: "Texto" },
    tamano: {
      type: "number",
      default: 42,
      min: 10,
      step: 1,
      description: "Tamaño del texto",
    },
    color: { type: "color", default: "#ffffff", description: "Color del texto" },
    grande: {
      type: "boolean",
      default: false,
      description: "Grande, sin etiqueta",
    },
    recorrido: { type: "boolean", default: false, description: "Entrada corta" },
    continua: {
      type: "boolean",
      default: false,
      description: "Viene del letrero anterior",
    },
    sigue: {
      type: "boolean",
      default: false,
      description: "Sigue en el siguiente",
    },
  },
});
