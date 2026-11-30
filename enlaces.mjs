// Crea estudio/public/<video> → <proyecto>/<video>/work para cada video que tenga work/video.html.
// Corre solo antes de `npm run dev` (predev). Es un enlace (junction), no una copia: frames/ y rec/
// pesan cientos de MB, y Windows lo permite sin Modo de programador.
import { existsSync, lstatSync, readdirSync, symlinkSync, unlinkSync } from "node:fs";
import { resolve } from "node:path";

const carpetas = (d) =>
  readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);

for (const proyecto of carpetas(".")) {
  if (proyecto === "node_modules") continue;
  for (const video of carpetas(proyecto)) {
    const work = resolve(proyecto, video, "work");
    const enlace = `estudio/public/${video}`;
    if (!existsSync(`${work}/video.html`) || existsSync(enlace)) continue;
    // Si quedó un enlace roto (carpeta renombrada), se reemplaza
    try {
      lstatSync(enlace);
      unlinkSync(enlace);
    } catch {}
    symlinkSync(work, enlace, "junction");
    console.log(`+ enlace ${enlace} → ${proyecto}/${video}/work`);
  }
}
