// Archivero que se sacude buscando (cajones que se abren, hojas que salen), se tacha en rojo y al lado aparece
// un cursor que hace clic: acompaña al gancho "Sin archiveros ni carpetas: / su historia, en un clic." de
// clinicaElectron-Paciente-Movil. Como el Letrero, es Interactive: se mueve, se escala y se cambia cuándo se tacha.
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { back, clamp, out } from "./animacion";

const ArchiveroBase = ({ tamano = 190, tacha = 1.5, derecha = 70, abajo = 520 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const busca = 1 - clamp((t - tacha) / 0.3); // se sacude y saca hojas hasta que se tacha
  const opacidad = Math.min(clamp(t / 0.3), clamp((durationInFrames / fps - t) / 0.25));
  const cajon = (i) => Math.max(0, Math.sin(t * 9 + i * 2.1)) * 9 * busca; // cada cajón entra y sale
  const hoja = (i) => {
    const p = (t * 1.3 + i / 3) % 1;
    return { opacity: (1 - p) * busca, transform: `translate(${(i - 1) * 16 * p}px, ${-34 * p}px) rotate(${(i - 1) * 25 * p}deg)` };
  };
  const clic = clamp((t - tacha - 0.55) / 0.35); // aparece el cursor
  const onda = clamp((t - tacha - 0.95) / 0.5);
  const circulo = { width: tamano, height: tamano, borderRadius: "50%", background: "#fff", boxShadow: "0 20px 50px rgba(15,23,42,.3)" };
  return (
    <div style={{ position: "absolute", right: derecha, bottom: abajo, display: "flex", gap: 26, alignItems: "center", opacity: opacidad }}>
      <div style={{ ...circulo, width: tamano * 0.8, height: tamano * 0.8, transform: `scale(${back(clic)})`, display: clic > 0 ? "block" : "none" }}>
        <svg viewBox="0 0 100 100" width={tamano * 0.8} height={tamano * 0.8}>
          <circle cx="44" cy="40" r={10 + onda * 30} fill="none" stroke="#3b82f6" strokeWidth="4" opacity={onda > 0 ? 1 - onda : 0} />
          <path d="M38 28 L68 46 L55 50 L62 66 L55 69 L48 53 L38 62 Z" fill="#0f172a" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" transform={`translate(${(1 - out(clic)) * 12} ${(1 - out(clic)) * 12})`} />
        </svg>
      </div>
      <div style={{ ...circulo, transform: `scale(${back(t / 0.45)}) rotate(${Math.sin(t * 30) * 4 * busca}deg)` }}>
        <svg viewBox="0 0 100 100" width={tamano} height={tamano}>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={38 + i * 6} y="20" width="22" height="28" rx="2" fill="#fff" stroke="#94a3b8" strokeWidth="2" style={{ ...hoja(i), transformOrigin: "50px 34px" }} />
          ))}
          <rect x="28" y="24" width="44" height="58" rx="5" fill="#64748b" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${cajon(i) * 0.15}) translate(${-cajon(i) * 0.2} 0)`}>
              <rect x="31" y={28 + i * 18} width="38" height="15" rx="2.5" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
              <rect x="44" y={33 + i * 18} width="12" height="4" rx="2" fill="#475569" />
            </g>
          ))}
          <circle cx="50" cy="50" r="42" fill="none" stroke="#ef4444" strokeWidth="7" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - out(clamp((t - tacha) / 0.35))} transform="rotate(-135 50 50)" />
          <line x1="21" y1="21" x2="79" y2="79" stroke="#ef4444" strokeWidth="7" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - out(clamp((t - tacha - 0.2) / 0.3))} />
        </svg>
      </div>
    </div>
  );
};

export const Archivero = Interactive.withSchema({
  Component: ArchiveroBase,
  componentName: "<Archivero>",
  wrapInSequence: true,
  layout: "absolute-fill",
  schema: {
    tamano: { type: "number", default: 190, min: 40, step: 1, description: "Tamaño" },
    tacha: { type: "number", default: 1.5, min: 0, step: 0.1, description: "Segundo en que se tacha" },
    derecha: { type: "number", default: 70, step: 1, description: "Distancia a la derecha" },
    abajo: { type: "number", default: 520, step: 1, description: "Distancia abajo" },
  },
});
