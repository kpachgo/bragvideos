// Drives the real app (mocked API) in real time and records it with the CDP screencast.
// Output: rec/NNNNN.jpg + rec/frames.json (timestamps) + rec/events.json (marks for edit and sound).
const fs = require('fs');
const path = require('path');
const { open, log } = require('./harness');
const OUT = path.join(__dirname, 'rec');
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT);
  const { browser, page } = await open({ auth: false });
  await page.evaluate(() => {
    // Fake cursor: real screencasts don't include the mouse pointer.
    const c = document.createElement('div');
    c.id = '__cur';
    c.innerHTML = '<svg width="34" height="34" viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z" fill="#0f172a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    Object.assign(c.style, { position: 'fixed', left: '0', top: '0', zIndex: 2147483647, pointerEvents: 'none', transform: 'translate(1500px, 900px)', transition: 'transform 0s', filter: 'drop-shadow(0 3px 6px rgba(0,0,0,.25))' });
    document.documentElement.appendChild(c);
    const r = document.createElement('div');
    r.id = '__ring';
    Object.assign(r.style, { position: 'fixed', left: '-22px', top: '-22px', width: '44px', height: '44px', borderRadius: '50%', border: '3px solid rgba(37,99,235,.7)', zIndex: 2147483646, pointerEvents: 'none', opacity: '0' });
    document.documentElement.appendChild(r);
    window.__move = (x, y, ms) => { c.style.transition = `transform ${ms}ms cubic-bezier(.45,0,.2,1)`; c.style.transform = `translate(${x - 6}px, ${y - 4}px)`; };
    window.__pulse = (x, y) => r.animate([{ transform: `translate(${x}px,${y}px) scale(.3)`, opacity: 1 }, { transform: `translate(${x}px,${y}px) scale(1.3)`, opacity: 0 }], { duration: 450, easing: 'ease-out' });
  });

  const cdp = await page.createCDPSession();
  const frames = [];
  const events = [];
  let t0 = null;
  const now = () => Date.now() / 1000 - t0;
  const mark = (name, extra = {}) => { events.push({ name, t: +now().toFixed(3), ...extra }); console.log(name, now().toFixed(2)); };
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    const f = String(frames.length).padStart(5, '0') + '.jpg';
    fs.writeFileSync(path.join(OUT, f), Buffer.from(data, 'base64'));
    frames.push({ f, ts: metadata.timestamp });
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  t0 = Date.now() / 1000;
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });

  // Keep the screencast producing frames even when the page is static.
  await page.evaluate(() => { const d = document.createElement('div'); Object.assign(d.style, { position: 'fixed', left: 0, top: 0, width: '1px', height: '1px', zIndex: 2147483647, pointerEvents: 'none' }); document.documentElement.appendChild(d); let k = 0; (function tick() { d.style.opacity = (k++ % 2) ? '0.01' : '0.02'; requestAnimationFrame(tick); })(); });

  const center = async sel => page.evaluate(sel => { const e = typeof sel === 'string' ? document.querySelector(sel) : null; if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, sel);
  const textCenter = async (scope, text) => page.evaluate((scope, text) => { const e = [...document.querySelectorAll(scope)].find(x => x.textContent.trim() === text); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, scope, text);
  const moveTo = async ([x, y], ms = 550) => { await page.evaluate((x, y, ms) => window.__move(x, y, ms), x, y, ms); await page.mouse.move(x, y, { steps: 6 }); await sleep(ms + 40); };
  const click = async (pt, name, ms) => { await moveTo(pt, ms); mark('click', { what: name }); await page.evaluate((x, y) => window.__pulse(x, y), pt[0], pt[1]); await page.mouse.click(pt[0], pt[1]); };
  const type = async (text, delay) => { for (const ch of text) { await page.keyboard.type(ch); mark('key'); await sleep(delay); } };
  const menu = async (view, wait) => { mark('view', { view }); await click(await center(`.accordion[data-view="${view}"]`), view, 380); await sleep(wait); };
  const readyCursor = async () => page.waitForFunction(() => !!window.__move);

  await sleep(700);
  mark('login');
  await click(await center('#login-user'), 'user', 650);
  await type('demo@clinica.test', 42);
  await click(await center('#login-pass'), 'pass', 300);
  await type('clinica26', 45);
  await click(await center('#btn-login'), 'entrar', 420);
  mark('view', { view: 'Agenda' });
  await readyCursor();
  await sleep(1700);
  await moveTo([980, 620], 900);
  await sleep(500);

  await page.evaluate(() => { window.__pacienteAbrirPendienteId = 41; });
  await menu('Paciente', 2300);
  await click(await textCenter('.content button, .content li, .content a', 'Odontograma'), 'odontograma', 450);
  mark('odonto');
  await sleep(600);
  await moveTo([1600, 650], 900);
  await sleep(800);

  await menu('Mensajes', 900);
  await click(await center('.mensajes-conversation[data-id="1"]'), 'chat', 450);
  mark('chat');
  await sleep(2200);

  for (const v of ['En Cola', 'Cobro', 'Monitor de Seguimiento', 'Inventario', 'Doctores', 'Servicios']) await menu(v, 900);
  await sleep(600);
  mark('end');

  await cdp.send('Page.stopScreencast');
  fs.writeFileSync(path.join(OUT, 'frames.json'), JSON.stringify(frames.map(f => ({ f: f.f, t: +(f.ts - t0).toFixed(4) }))));
  fs.writeFileSync(path.join(OUT, 'events.json'), JSON.stringify(events, null, 1));
  console.log('frames', frames.length, 'dur', now().toFixed(2));
  console.log(log.filter(l => !l.includes('_ts')).join('\n'));
  await browser.close();
})();
