// Una hoja de pedido escrita a mano (renglones que se escriben solos) que al final se tacha en rojo:
// acompaña al gancho "La hoja del pedido, / sin papel ni lápiz." de clinicaElectron-Inventario-Movil.
// Como el Letrero, es Interactive: se mueve, se escala y se cambia cuándo se tacha.
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { back, clamp, out } from "./animacion";

// Garabatos de "letra a mano", uno por renglón
const RENGLONES = [
  "M14 26 C 20 18, 24 32, 30 24 S 40 18, 44 26 C 48 32, 56 18, 62 24 S 74 30, 80 22",
  "M14 46 C 22 38, 26 52, 34 44 S 46 38, 52 46 C 58 52, 66 40, 74 46 S 90 50, 98 42",
  "M14 66 C 18 58, 26 72, 32 64 S 42 58, 48 66 C 52 72, 60 60, 66 66",
  "M14 86 C 22 78, 28 92, 36 84 S 50 78, 56 86 C 62 92, 72 80, 82 86 S 96 90, 104 82",
];

const LibretaBase = ({ tamano = 190, tacha = 1.7, derecha = 70, abajo = 520 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const opacidad = Math.min(clamp(t / 0.3), clamp((durationInFrames / fps - t) / 0.25));
  const escrito = clamp((t - 0.25) / (tacha - 0.45)) * RENGLONES.length; // los renglones se escriben uno tras otro
  const raya = out(clamp((t - tacha) / 0.3)); // la tacha cruza la hoja
  return (
    <div style={{ position: "absolute", right: derecha, bottom: abajo, width: tamano * 0.9, height: tamano, borderRadius: 18, background: "#fffdf5", boxShadow: "0 20px 50px rgba(15,23,42,.3)", opacity: opacidad, transform: `scale(${back(t / 0.45)}) rotate(-4deg)` }}>
      <svg viewBox="0 0 120 120" width={tamano * 0.9} height={tamano}>
        <line x1="10" y1="10" x2="10" y2="112" stroke="#fca5a5" strokeWidth="1" />
        {[30, 50, 70, 90].map((y) => <line key={y} x1="6" y1={y} x2="114" y2={y} stroke="#dbeafe" strokeWidth="1" />)}
        {RENGLONES.map((d, k) => (
          <path key={k} d={d} fill="none" stroke="#1e3a8a" strokeWidth="2.2" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - clamp(escrito - k)} />
        ))}
        <path d="M12 104 L 108 16" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - raya} opacity={raya > 0 ? 0.92 : 0} />
      </svg>
    </div>
  );
};

export const Libreta = Interactive.withSchema({
  Component: LibretaBase,
  componentName: "<Libreta>",
  wrapInSequence: true,
  layout: "absolute-fill",
  schema: {
    tamano: { type: "number", default: 190, min: 40, step: 1, description: "Tamaño" },
    tacha: { type: "number", default: 1.7, min: 0.6, step: 0.1, description: "Segundo en que se tacha" },
    derecha: { type: "number", default: 70, step: 1, description: "Distancia a la derecha" },
    abajo: { type: "number", default: 520, step: 1, description: "Distancia abajo" },
  },
});
