// Dónde está un video por su nombre (el del estudio y `npm run render`). Lo usan render.mjs y revisar.mjs.
// - Video:  <proyecto>/<video>/work/video.html          → sale en <proyecto>/<video>/brag.mp4
// - Corto:  <video>-<Corto>, con sus cortes en <proyecto>/<video>/work/cortos/<Corto>/edl.js
//           (usa la grabación y el video.html del video)  → sale en <proyecto>/<video>/cortos/<Corto>/<Corto>.mp4
// Devuelve { work, cortes, salida } (cortes: carpeta del edl.js) o null.
import { existsSync, readdirSync } from "node:fs";

const dirs = (d) => (existsSync(d) ? readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name) : []);

export function buscarVideo(id) {
  if (!/^[A-Za-z0-9_-]+$/.test(id)) return null;
  for (const p of dirs(".")) {
    if (p === "node_modules") continue;
    for (const v of dirs(p)) {
      const work = `${p}/${v}/work`;
      if (!existsSync(`${work}/video.html`)) continue;
      if (v === id) return { work, cortes: work, salida: `${p}/${v}/brag.mp4` };
      for (const c of dirs(`${work}/cortos`))
        if (`${v}-${c}` === id && existsSync(`${work}/cortos/${c}/edl.js`))
          return { work, cortes: `${work}/cortos/${c}`, corto: c, salida: `${p}/${v}/cortos/${c}/${c}.mp4` };
    }
  }
  return null;
}
