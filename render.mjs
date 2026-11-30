// Uso: npm run render -- <video>       → <proyecto>/<video>/brag.mp4
//      npm run render -- A,B,C         → exporta cada uno y los une en orden: out/A+B+C.mp4
// <video> es el nombre de su carpeta, el mismo que en el estudio. Calidad y 2K vienen de
// remotion.config.ts. La carpeta work/ del video se usa como carpeta pública (ver estudio/BragVideo.jsx).
import { execSync } from "node:child_process";
import { mkdirSync, unlinkSync, writeFileSync } from "node:fs";
import { buscarVideo } from "./buscar-video.mjs";

// PowerShell convierte "A,B" en "A B": se aceptan comas, espacios o ambos
const ids = process.argv.slice(2).join(" ").split(/[\s,]+/).filter(Boolean);
if (ids.length === 0) {
  console.error("Uso: npm run render -- <video>   (varios: A,B,C)");
  process.exit(1);
}
// Dónde está cada video pedido (o corto: ver buscar-video.mjs)
const donde = {};
for (const id of ids) {
  donde[id] = buscarVideo(id);
  if (!donde[id]) {
    console.error(`No existe <proyecto>/${id}/work/video.html (ni un corto <video>-<Corto> en work/cortos/)`);
    process.exit(1);
  }
}
const run = (cmd) => execSync(cmd, { stdio: "inherit" });
const video = (id) => donde[id].salida;

for (const id of new Set(ids)) {
  // La entrada va explícita: si no, Remotion confunde la carpeta <proyecto> con el punto de entrada
  run(
    `npx remotion render estudio/index.jsx ${id} "${video(id)}" --public-dir="${donde[id].work}"`,
  );
}

if (ids.length > 1) {
  // Todos salen con los mismos ajustes de remotion.config.ts → se pegan sin recodificar (sin pérdida)
  mkdirSync("out", { recursive: true });
  const salida = `out/${ids.join("+")}.mp4`;
  writeFileSync("out/lista.txt", ids.map((id) => `file '../${video(id)}'`).join("\n"));
  run(`npx remotion ffmpeg -y -v error -f concat -safe 0 -i out/lista.txt -c copy -movflags +faststart ${salida}`);
  unlinkSync("out/lista.txt");
  console.log(`+ ${salida}`);
}
