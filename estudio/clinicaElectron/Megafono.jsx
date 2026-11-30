// Megáfono que "grita" (vibra y lanza ondas) y luego se tacha con la señal de prohibido: acompaña al
// gancho "Del mostrador al consultorio, / sin gritar nombres." de clinicaElectron-Cola-Movil.
// Como el Letrero, es Interactive: en el estudio se mueve, se escala y se cambia cuándo se tacha.
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { back, clamp, out } from "./animacion";

const MegafonoBase = ({ tamano = 190, tacha = 1.3, derecha = 70, abajo = 520 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const tachado = clamp((t - tacha) / 0.35);
  const grita = 1 - tachado; // ondas y vibración se apagan al tacharse
  const opacidad = Math.min(clamp(t / 0.3), clamp((durationInFrames / fps - t) / 0.25));
  const vibra = Math.sin(t * 38) * 5 * grita;
  const onda = (i) => {
    const p = (t * 1.6 + i / 3) % 1;
    return { opacity: (1 - p) * grita, transform: `scale(${0.75 + p * 0.45})`, transformOrigin: "62px 50px" };
  };
  return (
    <div
      style={{
        position: "absolute",
        right: derecha,
        bottom: abajo,
        width: tamano,
        height: tamano,
        borderRadius: "50%",
        background: "#fff",
        boxShadow: "0 20px 50px rgba(15,23,42,.3)",
        opacity: opacidad,
        transform: `scale(${back(t / 0.45)})`,
      }}
    >
      <svg viewBox="0 0 100 100" width={tamano} height={tamano}>
        <g transform={`rotate(${vibra} 45 50)`}>
          <rect x="16" y="41" width="12" height="18" rx="4" fill="#1e3a8a" />
          <polygon points="26,41 60,26 60,74 26,59" fill="#2563eb" strokeLinejoin="round" />
          <rect x="58" y="24" width="7" height="52" rx="3.5" fill="#1d4ed8" />
          <path d="M33 60 L38 76 L45 76 L42 61" fill="#1e3a8a" />
        </g>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${70 + i * 7} ${38 - i * 7} Q${80 + i * 10} 50 ${70 + i * 7} ${62 + i * 7}`} fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" style={onda(i)} />
        ))}
        <circle cx="50" cy="50" r="42" fill="none" stroke="#ef4444" strokeWidth="7" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - out(tachado)} transform="rotate(-135 50 50)" />
        <line x1="21" y1="21" x2="79" y2="79" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - out(clamp((t - tacha - 0.2) / 0.3))} />
      </svg>
    </div>
  );
};

export const Megafono = Interactive.withSchema({
  Component: MegafonoBase,
  componentName: "<Megafono>",
  wrapInSequence: true,
  layout: "absolute-fill",
  schema: {
    tamano: { type: "number", default: 190, min: 40, step: 1, description: "Tamaño" },
    tacha: { type: "number", default: 1.3, min: 0, step: 0.1, description: "Segundo en que se tacha" },
    derecha: { type: "number", default: 70, step: 1, description: "Distancia a la derecha" },
    abajo: { type: "number", default: 520, step: 1, description: "Distancia abajo" },
  },
});
