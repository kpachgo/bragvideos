// Graba la Agenda de escritorio (API simulada) para el video vertical: 1920×1080 CSS a 1.5× (2880×1620),
// y guarda cada movimiento del ratón para que la cámara lo siga con zoom (video.html). Mismo guion que
// clinicaElectron-Agenda:
// login, agendar, reprogramar, confirmar, cancelar, borrar, buscar y el "Y además". Usa harness.js y mocks.js del primer video.
// Salida: rec/NNNNN.jpg + rec/frames.js (tiempos) + rec/events.js(on) (marcas; 'move' y 'click' llevan x, y en CSS).
// El cursor, el screencast y click/type son los de clinicaElectron/clinicaElectron/work/record.js.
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
  const atText = (scope, text) => page.evaluate((scope, text) => { const e = [...document.querySelectorAll(scope)].find(x => x.textContent.trim() === text); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, scope, text);
  // Un control dentro de la fila de la tabla de un paciente
  const inRow = (name, sel) => page.evaluate((name, sel) => { const tr = [...document.querySelectorAll('tbody tr')].find(r => r.textContent.includes(name)); const e = tr && tr.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, name, sel);
  const need = (pt, what) => { if (!pt) throw new Error('No se encontró: ' + what); return pt; };
  const moveTo = async ([x, y], ms = 550) => { mark('move', { x: Math.round(x), y: Math.round(y), ms }); await page.evaluate((x, y, ms) => window.__move(x, y, ms), x, y, ms); await page.mouse.move(x, y, { steps: 6 }); await sleep(ms + 40); };
  const pulse = async (pt, what) => { mark('click', { what, x: Math.round(pt[0]), y: Math.round(pt[1]) }); await page.evaluate((x, y) => window.__pulse(x, y), pt[0], pt[1]); };
  const click = async (pt, what, ms) => { await moveTo(need(pt, what), ms); await pulse(pt, what); await page.mouse.click(pt[0], pt[1]); };
  const type = async (text, delay) => { for (const ch of text) { await page.keyboard.type(ch); mark('key'); await sleep(delay); } };

  // Cambia un <select> como el usuario: su menú no sale en el screencast, así que el clic es solo visual
  const choose = async (pt, what, set) => { await moveTo(need(pt, what), 550); await pulse(pt, what); await sleep(250); await page.evaluate(set); };
  // Fuera de cámara (edl.js lo corta): deja la Agenda lista para la siguiente parte
  const offCamera = async (what, fn, ms = 1000) => { mark('fuera', { what }); await page.evaluate(fn); await sleep(ms); };

  // 1 · Entrada: login con su fondo; al entrar se abre la Agenda y cae la tabla
  await sleep(600);
  mark('view', { view: 'Entrada' });
  await click(await at('#login-user'), 'usuario', 550);
  await type('demo@clinica.test', 38);
  await click(await at('#login-pass'), 'clave', 300);
  await type('clinica26', 40);
  await click(await at('#btn-login'), 'entrar', 400);
  mark('agenda');
  await page.waitForFunction(() => !!window.__move && !!document.querySelector('#agenda-register'));
  await sleep(2200);

  // 2 · Agendar: nombre y servicio con autocompletado
  mark('view', { view: 'Agendar' });
  await click(await at('#agenda-register'), 'nueva cita', 600);
  await sleep(500);
  await click(await at('#modal-nombre'), 'nombre', 450);
  await type('Rober', 90);
  await sleep(600);
  await click(await atText('#modal-lista-pacientes-agenda .autocomplete-item', 'Roberto Salazar'), 'paciente', 450);
  await sleep(400);
  await click(await at('#modal-hora'), 'hora', 400);
  await type('4:00 pm', 70);
  await click(await at('#modal-comentario'), 'comentario', 400);
  await type('Limp', 90);
  await sleep(550);
  await click(await atText('.autocomplete-item', 'Limpieza dental'), 'servicio', 450);
  await sleep(400);
  await click(await at('#modal-guardar'), 'guardar', 450);
  await sleep(1500);

  // 3 · Reprogramar: copiar, pasar al día siguiente y pegar
  mark('view', { view: 'Reprogramar' });
  await click(await inRow('Mariana López', '.is-reprogramar'), 'copiar', 600);
  await sleep(700);
  await click(await at('#agenda-date-next'), 'dia siguiente', 550);
  await sleep(900);
  await click(await at('#agenda-paste-cita'), 'pegar', 500);
  await sleep(800);
  await click(await at('#modal-guardar'), 'guardar', 500);
  await sleep(1500);
  await offCamera('hoy', () => document.querySelector('#agenda-today').click(), 1500);

  // 4 · Confirmar: se encienden SMS, Llamada y Presente y se marcan dos pacientes
  mark('view', { view: 'Confirmar' });
  for (const id of ['sms', 'llamada', 'presente']) {
    await click(await at(`#agenda-toggle-${id}`), id, 380);
    await sleep(250);
  }
  await sleep(600);
  await click(await inRow('Lucía Hernández', '.agenda-contacto-flag.is-llamada'), 'llamada', 600);
  await sleep(600);
  await click(await inRow('Camila Ortiz', '.agenda-contacto-flag.is-presente'), 'presente', 600);
  await sleep(1200);

  // 5 · Cancelar
  mark('view', { view: 'Cancelar' });
  await choose(await inRow('Lucía Hernández', 'select'), 'estado', () => {
    const s = [...document.querySelectorAll('tbody tr')].find(r => r.textContent.includes('Lucía Hernández')).querySelector('select');
    s.value = 'Cancelado';
    s.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await sleep(1400);

  // 6 · Borrar
  mark('view', { view: 'Borrar' });
  await click(await inRow('José Ramírez', '.is-eliminar'), 'papelera', 600);
  await sleep(800);
  await click(await at('#sys-alert-primary'), 'aceptar', 500);
  await sleep(1300);

  // 7 · Buscar
  mark('view', { view: 'Buscar' });
  await click(await at('#agenda-search'), 'buscar', 600);
  await type('Vale', 130);
  await sleep(1400);
  await offCamera('limpiar busqueda', () => { const s = document.querySelector('#agenda-search'); s.value = ''; s.dispatchEvent(new Event('input', { bubbles: true })); });

  // 8 · Y además: filtros, vista Mes, inasistencias, resumen del día y reportes
  mark('view', { view: 'Filtros' });
  await choose(await at('#agenda-filter-estado'), 'filtro estado', () => {
    const s = document.querySelector('#agenda-filter-estado');
    s.value = 'Pendiente';
    s.dispatchEvent(new Event('change', { bubbles: true }));
  });
  await sleep(1500);
  await offCamera('filtro todos', () => { const s = document.querySelector('#agenda-filter-estado'); s.value = ''; s.dispatchEvent(new Event('change', { bubbles: true })); });

  mark('view', { view: 'Mes' });
  await click(await at('#agenda-view-month'), 'mes', 550);
  await sleep(1800);
  await offCamera('dia', () => document.querySelector('#agenda-view-day').click());

  mark('view', { view: 'Inasistencias' });
  await click(await at('#agenda-review-ina'), 'inasistencias', 550);
  await sleep(1800);
  await offCamera('cerrar', () => document.querySelector('#agenda-ina-close').click(), 800);

  mark('view', { view: 'Resumen' });
  await click(await at('#agenda-day-summary-open'), 'resumen', 550);
  await sleep(1800);
  await offCamera('cerrar', () => document.querySelector('#agenda-day-summary-close').click(), 800);

  mark('view', { view: 'Reportes' });
  await click(await at('#agenda-report-open'), 'reportes', 550);
  await sleep(2400);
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
