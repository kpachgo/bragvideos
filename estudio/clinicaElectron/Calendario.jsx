// Un calendario que pasa sus hojas (julio, agosto, septiembre, octubre) y se marca en rojo con "3 meses":
// acompaña al gancho "¿Quién dejó de venir? / Tu clínica ya lo sabe." de clinicaElectron-Seguimiento-Movil.
// Como el Letrero, es Interactive: se mueve, se escala y se cambia cuándo aparece la marca.
import { Interactive, useCurrentFrame, useVideoConfig } from "remotion";
import { back, clamp, out } from "./animacion";

const MESES = ["JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE"];

const CalendarioBase = ({ tamano = 190, marca = 1.7, derecha = 70, abajo = 520 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const opacidad = Math.min(clamp(t / 0.3), clamp((durationInFrames / fps - t) / 0.25));
  const paso = Math.min(MESES.length - 1, Math.floor(clamp((t - 0.3) / (marca - 0.3)) * MESES.length)); // una hoja por mes
  const hoja = clamp(((t - 0.3) / (marca - 0.3)) * MESES.length - paso); // la hoja actual baja desde arriba
  const sello = clamp((t - marca) / 0.22);
  const rebote = Math.sin(clamp((t - marca - 0.22) / 0.3) * Math.PI) * 0.06;
  const ancho = tamano * 1.15;
  return (
    <div style={{ position: "absolute", right: derecha, bottom: abajo, width: ancho, height: tamano, borderRadius: 24, background: "#fff", boxShadow: "0 20px 50px rgba(15,23,42,.3)", overflow: "hidden", opacity: opacidad, transform: `scale(${back(t / 0.45)})` }}>
      <div style={{ height: tamano * 0.26, background: "#ef4444", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Segoe UI", fontWeight: 800, fontSize: tamano * 0.11, letterSpacing: ".06em", transform: `translateY(${(1 - out(paso === MESES.length - 1 ? 1 : hoja)) * -8}px)` }}>
        {MESES[paso]}
      </div>
      <svg viewBox="0 0 140 100" width={ancho} height={tamano * 0.74}>
        {Array.from({ length: 20 }, (_, i) => (
          <rect key={i} x={14 + (i % 5) * 24} y={10 + Math.floor(i / 5) * 21} width="16" height="13" rx="3" fill="#e2e8f0" />
        ))}
        <g transform={`translate(70 48) scale(${1 + (1 - sello) * 0.9 - rebote}) rotate(-12)`} opacity={sello > 0 ? 0.95 : 0}>
          <rect x="-50" y="-17" width="100" height="34" rx="8" fill="#fff" stroke="#dc2626" strokeWidth="3.5" />
          <text y="7" textAnchor="middle" fontFamily="Segoe UI" fontWeight="800" fontSize="19" fill="#dc2626">3 MESES</text>
        </g>
      </svg>
    </div>
  );
};

export const Calendario = Interactive.withSchema({
  Component: CalendarioBase,
  componentName: "<Calendario>",
  wrapInSequence: true,
  layout: "absolute-fill",
  schema: {
    tamano: { type: "number", default: 190, min: 40, step: 1, description: "Tamaño" },
    marca: { type: "number", default: 1.7, min: 0.5, step: 0.1, description: "Segundo en que aparece «3 meses»" },
    derecha: { type: "number", default: 70, step: 1, description: "Distancia a la derecha" },
    abajo: { type: "number", default: 520, step: 1, description: "Distancia abajo" },
  },
});
