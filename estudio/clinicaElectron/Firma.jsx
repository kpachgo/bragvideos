// Una firma que se dibuja sola y un sello que cae encima con un golpe: acompaña al gancho
// "Aprueba sus tratamientos / sin firmar un solo papel." de clinicaElectron-Doctores-Movil.
// Como el Letrero, es Interactive: se mueve, se escala y se cambia cuándo cae el sello.
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { back, clamp, out } from "./animacion";

const FirmaBase = ({ tamano = 190, cae = 1.4, derecha = 70, abajo = 520 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const opacidad = Math.min(clamp(t / 0.3), clamp((durationInFrames / fps - t) / 0.25));
  const trazo = out(clamp((t - 0.25) / 1.0)); // la firma se dibuja en 1 s
  const golpe = clamp((t - cae) / 0.22); // el sello baja rápido…
  const rebote = Math.sin(clamp((t - cae - 0.22) / 0.3) * Math.PI) * 0.06; // …y rebota
  return (
    <div style={{ position: "absolute", right: derecha, bottom: abajo, width: tamano * 1.6, height: tamano, borderRadius: 26, background: "#fff", boxShadow: "0 20px 50px rgba(15,23,42,.3)", opacity: opacidad, transform: `scale(${back(t / 0.45)})` }}>
      <svg viewBox="0 0 160 100" width={tamano * 1.6} height={tamano}>
        <line x1="16" y1="74" x2="144" y2="74" stroke="#cbd5e1" strokeWidth="1.5" />
        <path d="M18 62 C 26 30, 34 70, 44 44 S 58 30, 62 56 C 66 70, 76 26, 86 44 S 104 60, 112 40 C 118 28, 126 54, 142 46" fill="none" stroke="#1e3a8a" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - trazo} />
        <g transform={`translate(116 30) scale(${1 + (1 - golpe) * 0.9 - rebote}) rotate(-14)`} opacity={golpe > 0 ? 0.92 : 0}>
          <circle r="22" fill="none" stroke="#dc2626" strokeWidth="3" />
          <circle r="16" fill="none" stroke="#dc2626" strokeWidth="1.5" />
          <text y="3.5" textAnchor="middle" fontFamily="Segoe UI" fontWeight="800" fontSize="9" fill="#dc2626">APROBADO</text>
        </g>
      </svg>
    </div>
  );
};

export const Firma = Interactive.withSchema({
  Component: FirmaBase,
  componentName: "<Firma>",
  wrapInSequence: true,
  layout: "absolute-fill",
  schema: {
    tamano: { type: "number", default: 190, min: 40, step: 1, description: "Tamaño" },
    cae: { type: "number", default: 1.4, min: 0, step: 0.1, description: "Segundo en que cae el sello" },
    derecha: { type: "number", default: 70, step: 1, description: "Distancia a la derecha" },
    abajo: { type: "number", default: 520, step: 1, description: "Distancia abajo" },
  },
});
