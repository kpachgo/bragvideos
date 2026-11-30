// Serves the real clinicaElectron frontend (read-only) and fakes /api with fictional data.
const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');
const FRONT = 'C:/Users/gkpac/Desktop/Proyectos/clinicaElectron/frontend';
const ORIGIN = 'http://clinica.test';
const MIME = { '.html':'text/html', '.js':'application/javascript', '.css':'text/css', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.svg':'image/svg+xml', '.ogg':'audio/ogg', '.json':'application/json', '.woff2':'font/woff2' };
const mocks = require('./mocks.js');
const log = [];

async function open({ w = 1920, h = 1080, auth = false } = {}) {
  const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new', args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', '--hide-scrollbars', '--force-device-scale-factor=1'] });
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h });
  await page.setRequestInterception(true);
  page.on('console', m => { if (m.type() === 'error') log.push('console: ' + m.text()); });
  page.on('pageerror', e => log.push('pageerror: ' + e.message));
  page.on('request', req => {
    const u = new URL(req.url());
    if (u.origin !== ORIGIN) return req.abort();
    if (u.pathname.startsWith('/api/') || u.pathname === '/health') {
      const body = mocks(req.method(), u.pathname, u.searchParams, req.postData());
      if (body === undefined) log.push('unmocked ' + req.method() + ' ' + u.pathname + u.search);
      return req.respond({ status: 200, contentType: 'application/json', body: JSON.stringify(body ?? { ok: true, data: [] }) });
    }
    // Fotos y radiografías de ejemplo de los videos (clinicaElectron/img), donde la app las sirve: /fotos/...
    const f = u.pathname.startsWith('/fotos/')
      ? path.join(__dirname, '../../img', decodeURIComponent(u.pathname.slice(7)))
      : path.join(FRONT, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname));
    if (!fs.existsSync(f)) { log.push('404 ' + u.pathname); return req.respond({ status: 404, body: '' }); }
    req.respond({ status: 200, contentType: MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', body: fs.readFileSync(f) });
  });
  if (auth) {
    await page.evaluateOnNewDocument(u => { localStorage.setItem('token', 'demo'); sessionStorage.setItem('user', JSON.stringify(u)); }, mocks.user);
  }
  await page.goto(ORIGIN + '/', { waitUntil: 'networkidle0' });
  return { browser, page };
}
module.exports = { open, log };
