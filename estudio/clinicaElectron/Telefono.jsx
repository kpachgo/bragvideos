// Un teléfono que suena (vibra y lanza ondas) y luego se tacha en rojo: acompaña al gancho
// "Tus citas se confirman / mientras tú atiendes." de clinicaElectron-Recordatorios-Movil (ya no se llama uno por uno).
// Como el Letrero, es Interactive: se mueve, se escala y se cambia cuándo se tacha.
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { back, clamp, out } from "./animacion";

const AURICULAR =
  "M30 18c3-3 8-3 10 1l7 12c2 3 1 7-2 9l-6 4c3 8 9 14 17 17l4-6c2-3 6-4 9-2l12 7c4 2 4 7 1 10l-6 6c-5 5-13 6-20 3C38 70 22 54 15 36c-3-7-2-15 3-20z";

const TelefonoBase = ({ tamano = 190, tacha = 1.6, derecha = 70, abajo = 520 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const opacidad = Math.min(clamp(t / 0.3), clamp((durationInFrames / fps - t) / 0.25));
  const suena = t < tacha ? Math.sin(t * 46) * 7 * clamp((t - 0.3) / 0.2) : 0; // vibra mientras suena
  const raya = out(clamp((t - tacha) / 0.3));
  const ondas = [0, 1, 2].map((k) => ((t * 1.6 + k / 3) % 1)); // tres ondas que salen y se desvanecen
  return (
    <div style={{ position: "absolute", right: derecha, bottom: abajo, width: tamano, height: tamano, borderRadius: 30, background: "#fff", boxShadow: "0 20px 50px rgba(15,23,42,.3)", opacity: opacidad, transform: `scale(${back(t / 0.45)})` }}>
      <svg viewBox="0 0 120 120" width={tamano} height={tamano}>
        {t < tacha && ondas.map((p, k) => (
          <path key={k} d={`M${78 + p * 14} ${22 - p * 6} a${18 + p * 16} ${18 + p * 16} 0 0 1 ${16 + p * 10} ${22 + p * 12}`} fill="none" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" opacity={(1 - p) * 0.8} />
        ))}
        <g transform={`translate(8 14) rotate(${suena} 50 50)`}>
          <path d={AURICULAR} fill="#2563eb" />
        </g>
        <path d="M16 104 L 104 16" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - raya} opacity={raya > 0 ? 0.95 : 0} />
      </svg>
    </div>
  );
};

export const Telefono = Interactive.withSchema({
  Component: TelefonoBase,
  componentName: "<Telefono>",
  wrapInSequence: true,
  layout: "absolute-fill",
  schema: {
    tamano: { type: "number", default: 190, min: 40, step: 1, description: "Tamaño" },
    tacha: { type: "number", default: 1.6, min: 0.5, step: 0.1, description: "Segundo en que se tacha" },
    derecha: { type: "number", default: 70, step: 1, description: "Distancia a la derecha" },
    abajo: { type: "number", default: 520, step: 1, description: "Distancia abajo" },
  },
});
