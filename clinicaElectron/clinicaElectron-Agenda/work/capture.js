// node capture.js stills 1.2 4.5 ...   |   node capture.js frames
// Solo la grabación: los letreros y el cierre salen en el estudio (npm run dev).
const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const FPS = 30, { DUR } = require('./edl.js');
(async () => {
  const [mode, ...times] = process.argv.slice(2);
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    headless: 'new',
    args: ['--hide-scrollbars', '--force-device-scale-factor=1'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto('file:///' + path.join(__dirname, 'video.html').replace(/\\/g, '/'));
  await page.evaluate(() => window.ready);
  const shot = async (t, file) => {
    await page.evaluate((t) => window.render(t), t);
    await page.screenshot({ path: file, type: 'png' });
  };
  if (mode === 'stills') {
    fs.mkdirSync(path.join(__dirname, 'stills'), { recursive: true });
    for (const t of times) await shot(+t, path.join(__dirname, 'stills', `t${t}.png`));
  } else {
    fs.mkdirSync(path.join(__dirname, 'frames'), { recursive: true });
    for (let i = 0; i < Math.round(FPS * DUR); i++) {
      await shot(i / FPS, path.join(__dirname, 'frames', `f${String(i).padStart(4, '0')}.png`));
      if (i % 60 === 0) console.log('frame', i);
    }
  }
  await browser.close();
})();
