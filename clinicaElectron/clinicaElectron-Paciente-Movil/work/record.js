// Graba la vista Paciente para el video vertical (estilo final, base: clinicaElectron-Servicios-Movil/work/record.js):
// 1920×1080 CSS a 1.5× (2880×1620). Historia: en Agenda se busca a Valeria, se lee su nota para la próxima cita
// (burbuja ámbar) y se abre su expediente: avisos de alergia y de la nota, odontograma ya lleno, radiografías y
// todas las secciones en orden (con el odontograma y las citas recorridos de izquierda a derecha y doble clic
// para ampliar una radiografía); y además el registro histórico del odontograma. Nada se edita.
// Usa harness.js (sirve clinicaElectron/img en /fotos/) y mocks.js del primer video.
// Salida: rec/NNNNN.jpg + rec/frames.js + rec/events.js(on).
const fs = require('fs');
const path = require('path');
const { open, log } = require('../../clinicaElectron/work/harness');
const OUT = path.join(__dirname, 'rec');
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT);
  const { browser, page } = await open({ auth: false });
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1.5 });
  await page.evaluate(() => {
    // Cursor falso: el screencast no dibuja el puntero real.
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
    // Los montos del reporte mensual van difuminados: no se muestran cifras de dinero de una clínica, aunque sean de ejemplo
    const blur = document.createElement('style');
    blur.textContent = '.rma-kpi:nth-child(1) .rma-kpi-value, .rma-kpi:nth-child(4) .rma-kpi-value, .rma-card-sub, .rma-cols-y, .rma-col-cap, .rma-rank-value strong { filter: blur(9px); }';
    document.head.appendChild(blur);
    // En Cola marca "Ocultar acciones" cada vez que se abre: se desmarca antes de que se pinte
    new MutationObserver(() => { const t = document.getElementById('cola-toggle-acciones'); if (t && t.checked) { t.checked = false; t.dispatchEvent(new Event('change')); } }).observe(document.body, { childList: true, subtree: true });
    // Menú de un <select> dibujado (el nativo no sale en el screencast): copia sus opciones y resalta la elegida.
    window.__menu = (sel, pick) => {
      const s = document.querySelector(sel), b = s.getBoundingClientRect(), m = document.createElement('div');
      m.id = '__menu';
      Object.assign(m.style, { position: 'fixed', left: b.left + 'px', top: b.bottom + 4 + 'px', minWidth: Math.max(b.width, 220) + 'px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '10px', boxShadow: '0 14px 34px rgba(15,23,42,.22)', padding: '5px', zIndex: 2147483640, font: '600 14px "Segoe UI", sans-serif', color: '#0f172a' });
      let pt = null;
      for (const o of s.options) {
        const d = document.createElement('div');
        d.textContent = o.textContent;
        Object.assign(d.style, { padding: '8px 12px', borderRadius: '7px', whiteSpace: 'nowrap' });
        if (o.textContent.trim() === pick) Object.assign(d.style, { background: '#dbeafe', color: '#1d4ed8' });
        m.appendChild(d);
      }
      document.body.appendChild(m);
      const d = [...m.children].find(x => x.textContent.trim() === pick).getBoundingClientRect();
      pt = [d.left + d.width / 2, d.top + d.height / 2];
      return pt;
    };
  });

  const cdp = await page.createCDPSession();
  const frames = [];
  const events = [];
  let t0 = null;
  const now = () => Date.now() / 1000 - t0;
  const mark = (name, extra = {}) => { events.push({ name, t: +now().toFixed(3), ...extra }); if (name !== 'move' && name !== 'key') console.log(name, extra.what || extra.view || '', now().toFixed(2)); };
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    const f = String(frames.length).padStart(5, '0') + '.jpg';
    fs.writeFileSync(path.join(OUT, f), Buffer.from(data, 'base64'));
    frames.push({ f, ts: metadata.timestamp });
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  t0 = Date.now() / 1000;
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 85, maxWidth: 2880, maxHeight: 1620, everyNthFrame: 1 });

  // Mantiene el screencast enviando cuadros aunque la página esté quieta.
  await page.evaluate(() => { const d = document.createElement('div'); Object.assign(d.style, { position: 'fixed', left: 0, top: 0, width: '1px', height: '1px', zIndex: 2147483647, pointerEvents: 'none' }); document.documentElement.appendChild(d); let k = 0; (function tick() { d.style.opacity = (k++ % 2) ? '0.01' : '0.02'; requestAnimationFrame(tick); })(); });

  const at = sel => page.evaluate(sel => { const e = document.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, sel);
  const inRow = (name, sel) => page.evaluate((name, sel) => { const tr = [...document.querySelectorAll('tbody tr')].find(r => r.textContent.includes(name)); const e = tr && tr.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, name, sel);
  const need = (pt, what) => { if (!pt) throw new Error('No se encontró: ' + what); return pt; };
  const moveTo = async ([x, y], ms = 550) => { mark('move', { x: Math.round(x), y: Math.round(y), ms }); await page.evaluate((x, y, ms) => window.__move(x, y, ms), x, y, ms); await page.mouse.move(x, y, { steps: 6 }); await sleep(ms + 40); };
  const pulse = async (pt, what) => { mark('click', { what, x: Math.round(pt[0]), y: Math.round(pt[1]) }); await page.evaluate((x, y) => window.__pulse(x, y), pt[0], pt[1]); };
  const click = async (pt, what, ms) => { await moveTo(need(pt, what), ms); await pulse(pt, what); await page.mouse.click(pt[0], pt[1]); };
  const dbl = async (pt, what, ms) => { await moveTo(need(pt, what), ms); await pulse(pt, what); await page.mouse.click(pt[0], pt[1], { clickCount: 2 }); };
  const type = async (text, delay) => { for (const ch of text) { await page.keyboard.type(ch); mark('key'); await sleep(delay); } };
  // Elige en un <select> como el usuario: clic, se abre el menú dibujado, clic en la opción y se cambia el valor.
  const choose = async (sel, pt, pick, what) => {
    await click(need(pt, what), what, 550);
    await sleep(300);
    const op = await page.evaluate((sel, pick) => window.__menu(sel, pick), sel, pick);
    await sleep(700);
    await click(op, pick, 500);
    await page.evaluate((sel, pick) => {
      document.getElementById('__menu').remove();
      const s = document.querySelector(sel);
      s.value = [...s.options].find(o => o.textContent.trim() === pick).value;
      s.dispatchEvent(new Event('change', { bubbles: true }));
    }, sel, pick);
  };
  // Marca el selector de la fila de un paciente para poder nombrarlo con un selector de CSS
  const rowSel = (name, sel) => page.evaluate((name, sel) => { document.querySelectorAll('[data-rec]').forEach(e => e.removeAttribute('data-rec')); const tr = [...document.querySelectorAll('tbody tr')].find(r => r.textContent.includes(name)); tr.querySelector(sel).setAttribute('data-rec', '1'); return '[data-rec="1"]'; }, name, sel);
  const offCamera = async (what, fn, ms = 1000) => { mark('fuera', { what }); await page.evaluate(fn); await sleep(ms); };
  const menu = view => at(`button.accordion[data-view="${view}"]`);
  const confirmar = async () => { const pt = await at('#sys-alert-primary'); if (pt) { await sleep(500); await click(pt, 'aceptar', 450); } };

  const atText = (scope, text) => page.evaluate((scope, text) => { const e = [...document.querySelectorAll(scope)].find(x => x.offsetParent && x.textContent.trim() === text); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, scope, text);
  const hay = (sel, text) => page.waitForFunction((sel, text) => [...document.querySelectorAll(sel)].some(e => e.offsetParent && e.textContent.includes(text)), {}, sel, text);

  const nav = sec => at(`[data-pe-nav="${sec}"]`);

  // 0 · Login (se corta: el video empieza cuando cae la Agenda)
  await sleep(600);
  await click(await at('#login-user'), 'usuario', 400);
  await type('demo@clinica.test', 20);
  await click(await at('#login-pass'), 'clave', 250);
  await type('clinica26', 20);
  await click(await at('#btn-login'), 'entrar', 300);
  mark('agenda');
  await page.waitForFunction(() => !!document.querySelector('#agenda-search'));
  await sleep(2600);

  // 1 · Buscar en Agenda
  mark('view', { view: 'Buscar' });
  await click(await at('#agenda-search'), 'buscar', 650);
  await type('Vale', 150);
  await sleep(1500);

  // 2 · La nota para la próxima cita: el ratón sobre la burbuja ámbar
  mark('view', { view: 'Nota' });
  await moveTo(need(await inRow('Valeria Rodríguez', '.agenda-nota-proxima-mark'), 'burbuja'), 700);
  await sleep(2600);

  // 3 · Abrir en Paciente: se despliega el expediente y saltan los avisos
  mark('view', { view: 'Abrir' });
  await click(await inRow('Valeria Rodríguez', '.is-open'), 'abrir en paciente', 650);
  await page.waitForFunction(() => !!document.querySelector('.pe.is-exp'));
  await sleep(4200);

  // 4 · El recorrido por las secciones del expediente, en el orden del menú (Información ya está abierta)
  mark('view', { view: 'Historia' });
  await click(await nav('historia'), 'historia clinica', 650);
  await sleep(2800);

  mark('view', { view: 'Odontograma' });
  await click(await nav('odontograma'), 'odontograma', 650);
  await sleep(5200); // la cámara lo recorre de izquierda a derecha y baja al resumen

  mark('view', { view: 'Endodoncia' });
  await click(await nav('endodoncia'), 'endodoncia', 650);
  await sleep(2600);

  mark('view', { view: 'Diagnostico' });
  await click(await nav('diagnostico'), 'diagnostico', 650);
  await sleep(2600);

  // Registro fotográfico: la foto de la paciente, la siguiente y doble clic para ampliarla
  mark('view', { view: 'Fotos' });
  await click(await nav('fotos'), 'fotos', 650);
  await sleep(2000);
  mark('view', { view: 'Visor' });
  await click(await at('#fotos-grid .foto-item:nth-child(1) img'), 'foto paciente', 600);
  await sleep(1800);
  await click(await at('#foto-next'), 'siguiente', 550);
  await sleep(1300);
  mark('view', { view: 'Zoom' });
  // El visor cuenta dos clics separados (< 320 ms): el clickCount 2 de puppeteer no lo activa
  const dobleClic = async (pt, what, ms) => { await moveTo(pt, ms); await pulse(pt, what); await page.mouse.click(pt[0], pt[1]); await sleep(110); await page.mouse.click(pt[0], pt[1]); };
  await dobleClic([1000, 560], 'doble clic', 650);
  await sleep(2400);
  await dobleClic([1000, 560], 'doble clic', 300);
  await sleep(900);
  await offCamera('cerrar visor', () => document.getElementById('modal-close').click(), 700);

  mark('view', { view: 'Impresiones' });
  await click(await nav('impresiones'), 'impresiones', 650);
  await sleep(2600);

  mark('view', { view: 'Citas' });
  await click(await nav('citas'), 'citas', 650);
  await sleep(4800); // la cámara recorre la tabla de izquierda a derecha

  // 5 · Y además: el registro histórico del odontograma (una fecha anterior)
  mark('view', { view: 'Historial' });
  await click(await nav('odontograma'), 'odontograma', 650);
  await sleep(1500);
  const fechas = await page.evaluate(() => [...document.querySelector('#fechaO').options].map(o => o.textContent.trim()));
  await choose('#fechaO', await at('#fechaO'), fechas[fechas.length - 1], 'fecha odontograma');
  await sleep(500);
  const ok = await at('#sys-alert-primary');
  if (ok) await click(ok, 'aceptar', 450);
  await sleep(3400);
  mark('end');

  await cdp.send('Page.stopScreencast');
  const times = frames.map(f => +(f.ts - t0).toFixed(4));
  fs.writeFileSync(path.join(OUT, 'frames.js'), 'window.REC=' + JSON.stringify(times) + ';');
  fs.writeFileSync(path.join(OUT, 'events.json'), JSON.stringify(events, null, 1));
  fs.writeFileSync(path.join(OUT, 'events.js'), 'window.EVENTS=' + JSON.stringify(events) + ';');
  console.log('frames', frames.length, 'dur', now().toFixed(2));
  console.log(log.filter(l => !l.includes('_ts')).join('\n'));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
