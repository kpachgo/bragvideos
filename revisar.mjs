// Uso: node revisar.mjs <video>   (solo videos verticales con edl.js y CAMARA; también un corto <video>-<Corto>)
// 1. Saca una imagen fija por encuadre, ya quieto, más la del último cuadro antes del cierre, y las junta
//    en hojas de 8: <proyecto>/<video>/work/stills/hoja-N.png. Así se revisa el video entero de un vistazo.
// 2. Revisa cada clic de rec/events.json: dónde cae en el teléfono con la cámara de ese momento.
//    ⚠ = fuera de la pantalla o pegado al borde. No ve ventanas ni menús: eso se mira en las hojas.
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { buscarVideo } from "./buscar-video.mjs";
import { createRequire } from "node:module";
import path from "node:path";
import puppeteer from "puppeteer-core";

const id = process.argv[2];
const v = id && buscarVideo(id);
if (!v) {
  console.error("Uso: node revisar.mjs <video>   (no se encontró el video ni el corto)");
  process.exit(1);
}
const work = path.resolve(v.work), cortes = path.resolve(v.cortes), dir = v.cortes;
const require = createRequire(import.meta.url);
const E = require(`${cortes}/edl.js`);
const eventos = require(`${work}/rec/events.json`);
const C = E.CAMARA;

// 1 · Imágenes fijas: cada encuadre cuando ya llegó (viaje + 0.3 s), sin pasar a la mitad del siguiente
const tiempos = C.map(([t, , , viaje = 0.6], i) => {
  const sig = i + 1 < C.length ? C[i + 1][0] : E.OUTRO;
  return Math.min(t + viaje + 0.3, (t + sig) / 2).toFixed(2);
}).concat((E.OUTRO - 0.1).toFixed(2));
// capture.js deja las imágenes en la carpeta de los cortes (CORTO: la del corto)
execFileSync("node", ["capture.js", "stills", ...tiempos], { cwd: work, stdio: "inherit", env: { ...process.env, CORTO: v.corto || "" } });

const url = (f) => "file:///" + f.split(path.sep).join("/");
const browser = await puppeteer.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
const page = await browser.newPage();
await page.setViewport({ width: 1600, height: 1480 });
for (let k = 0; k < tiempos.length; k += 8) {
  const celdas = tiempos.slice(k, k + 8).map((t) =>
    `<div style="position:relative"><img src="${url(path.join(cortes, "stills", `t${t}.png`))}" style="width:400px;height:711px;display:block">` +
    `<b style="position:absolute;left:6px;top:4px;background:#000a;padding:2px 6px">${t} s</b></div>`);
  const html = path.join(cortes, "stills", "hoja.html");
  writeFileSync(html, `<body style="margin:0;background:#111;display:grid;grid-template-columns:repeat(4,400px);font:20px sans-serif;color:#fff">${celdas.join("")}</body>`);
  await page.goto(url(html), { waitUntil: "load" });
  await page.screenshot({ path: path.join(cortes, "stills", `hoja-${k / 8 + 1}.png`) });
}
await browser.close();
console.log(`Hojas en ${dir}/stills/hoja-*.png`);

// 2 · Clics. La cámara copia la de video.html (S0, CENTRO, VIAJE): si cambia allá, cambiarla aquí.
const S0 = 1000 / 1920, CENTRO = [540, 860], VIAJE = 0.6;
const ease = (x) => { x = Math.max(0, Math.min(1, x)); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const camara = (t) => {
  let k = 0;
  while (k + 1 < C.length && C[k + 1][0] <= t) k++;
  const [t1, x1, z1, viaje = VIAJE, y1 = 540] = C[k], [, x0, z0, , y0 = 540] = C[Math.max(0, k - 1)], p = ease((t - t1) / viaje);
  return [z0 + (z1 - z0) * p, x0 + (x1 - x0) * p, y0 + (y1 - y0) * p];
};
let malos = 0;
for (const e of eventos) {
  if (e.name !== "click") continue;
  const t = E.vidAt(e.t);
  if (t === null || t >= E.OUTRO) continue;
  const [z, fx, fy] = camara(t);
  const x = CENTRO[0] + (e.x - fx) * S0 * z, y = CENTRO[1] + (e.y - fy) * S0 * z;
  const mal = x < 120 || x > 960 || y < 300 || y > 1500;
  malos += mal;
  console.log(`${mal ? "⚠" : " "} ${t.toFixed(2).padStart(6)} s  ${String(e.what).padEnd(26)} → x ${Math.round(x)}, y ${Math.round(y)}  (zoom ${z.toFixed(2)})`);
}
console.log(malos ? `${malos} clic(s) fuera o al borde (⚠)` : "Todos los clics caen dentro del teléfono");
