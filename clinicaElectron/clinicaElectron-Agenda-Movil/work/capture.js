// node capture.js stills 1.2 4.5 ...   |   node capture.js frames
// Vertical: solo la grabación y la cámara; los letreros y el cierre salen en el estudio (npm run dev).
const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

// CORTO=X (variable de entorno): los cortes de cortos/X/edl.js; las imágenes van a cortos/X/stills
const CORTO = process.env.CORTO || '', OUT = path.join(__dirname, CORTO ? `cortos/${CORTO}` : '');
const FPS = 30, { DUR } = require(path.join(OUT, 'edl.js'));
(async () => {
  const [mode, ...times] = process.argv.slice(2);
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    headless: 'new',
    args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920 });
  await page.goto('file:///' + path.join(__dirname, 'video.html').replace(/\\/g, '/') + (CORTO ? '?corto=' + CORTO : ''));
  await page.evaluate(() => window.ready);
  const shot = async (t, file) => {
    await page.evaluate((t) => window.render(t), t);
    await page.screenshot({ path: file, type: 'png' });
  };
  if (mode === 'stills') {
    fs.mkdirSync(path.join(OUT, 'stills'), { recursive: true });
    for (const t of times) await shot(+t, path.join(OUT, 'stills', `t${t}.png`));
  } else {
    fs.mkdirSync(path.join(__dirname, 'frames'), { recursive: true });
    for (let i = 0; i < Math.round(FPS * DUR); i++) {
      await shot(i / FPS, path.join(__dirname, 'frames', `f${String(i).padStart(4, '0')}.png`));
      if (i % 60 === 0) console.log('frame', i);
    }
  }
  await browser.close();
})();
