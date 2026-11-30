// Graba Servicios para el video vertical (estilo final, base: clinicaElectron-Cola-Movil/work/record.js): 1920×1080 CSS
// a 1.5× (2880×1620), con cada movimiento del ratón y cada clic guardados. Historia: se crea "Blanqueamiento dental"
// ($200) → en Agenda, nueva cita con autocompletado del paciente y del servicio → Cobrar → en Cobro, el servicio
// con su precio por autocompletado → Guardar; y además buscar cuentas, reporte del mes por tratamiento y precio.
// Usa harness.js y mocks.js del primer video. Salida: rec/NNNNN.jpg + rec/frames.js + rec/events.js(on).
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

  // 0 · Login; Servicios se abre fuera de cámara y se vuelve a abrir para que caiga la tabla
  await sleep(600);
  await click(await at('#login-user'), 'usuario', 400);
  await type('demo@clinica.test', 20);
  await click(await at('#login-pass'), 'clave', 250);
  await type('clinica26', 20);
  await click(await at('#btn-login'), 'entrar', 300);
  await page.waitForFunction(() => !!document.querySelector('#agenda-register'));
  await sleep(800);
  mark('servicios');
  await page.evaluate(() => document.querySelector('button.accordion[data-view="Servicios"]').click());
  await page.waitForFunction(() => !!document.querySelector('#servicio-add'));
  await sleep(2200);

  // 1 · Crear el servicio
  mark('view', { view: 'Crear' });
  await click(await at('#servicio-add'), 'agregar servicio', 650);
  await sleep(600);
  await click(await at('#servicio-nombre'), 'nombre', 450);
  await type('Blanqueamiento dental', 70);
  await sleep(300);
  await click(await at('#servicio-precio'), 'precio', 450);
  await type('200', 140);
  await sleep(400);
  await click(await at('#modal-servicio-save'), 'guardar', 500);
  await hay('#servicio-tbody td', 'Blanqueamiento dental');
  await sleep(1800);

  // 2 · Agendar: el paciente y el servicio con autocompletado
  mark('view', { view: 'Agenda' });
  await click(await menu('Agenda'), 'menu agenda', 650);
  await page.waitForFunction(() => !!document.querySelector('#agenda-register'));
  await sleep(1500);
  mark('view', { view: 'Paciente' });
  await click(await at('#agenda-register'), 'nueva cita', 650);
  await sleep(500);
  await click(await at('#modal-nombre'), 'nombre', 450);
  await type('Rober', 120);
  await sleep(700);
  await click(await atText('#modal-lista-pacientes-agenda .autocomplete-item', 'Roberto Salazar'), 'paciente', 500);
  await sleep(600);
  mark('fuera', { what: 'hora' }); // se corta: teclear la hora no aporta
  await click(await at('#modal-hora'), 'hora', 400);
  await type('4:00 pm', 60);
  mark('view', { view: 'Servicio' });
  await click(await at('#modal-comentario'), 'comentario', 450);
  await type('Blan', 140);
  await sleep(800);
  await click(await atText('.autocomplete-item', 'Blanqueamiento dental'), 'servicio', 500);
  await sleep(600);
  await click(await at('#modal-guardar'), 'guardar', 500);
  await hay('tbody tr', 'Roberto Salazar');
  await sleep(1800);

  // 3 · Cobrar: el paciente viene elegido y el servicio trae su precio
  mark('view', { view: 'Cobrar' });
  await click(await inRow('Roberto Salazar', '.is-cobrar'), 'cobrar', 650);
  await page.waitForFunction(() => { const s = document.querySelector('#buscar-servicio'); return s && !s.disabled; });
  await sleep(1800);
  mark('view', { view: 'Cobro servicio' });
  await click(await at('#buscar-servicio'), 'buscar servicio', 500);
  await type('Blan', 140);
  await sleep(800);
  await click(await atText('#lista-servicios .autocomplete-item', 'Blanqueamiento dental - $200.00'), 'servicio', 500);
  await sleep(1500);
  mark('view', { view: 'Pago' });
  await choose('#forma-pago', await at('#forma-pago'), 'Tarjeta', 'forma de pago');
  await sleep(600);
  await click(await at('#btn-guardar-cuenta'), 'guardar cobro', 500);
  await hay('#cuenta-tbody td', 'Roberto Salazar');
  await sleep(2000);

  // 4 · Y además: buscar cuentas por tratamiento, reporte del mes y cambiar un precio
  // Las cuentas del día quedan al borde de la pantalla: se baja hasta ellas fuera de cámara
  await offCamera('bajar a cuentas', () => document.querySelector('#cuenta-search').scrollIntoView({ block: 'center' }), 600);
  mark('view', { view: 'Buscar cuentas' });
  await click(await at('#cuenta-search'), 'buscar cuentas', 600);
  await type('Blan', 140);
  await sleep(1700);
  await offCamera('limpiar busqueda', () => { const s = document.querySelector('#cuenta-search'); s.value = ''; s.dispatchEvent(new Event('input', { bubbles: true })); });

  mark('view', { view: 'Reporte' });
  await click(await at('#btn-abrir-reporte-mensual'), 'reporte mensual', 600);
  await sleep(1500);
  await choose('#reporte-mensual-servicio', await at('#reporte-mensual-servicio'), 'Blanqueamiento dental', 'tratamiento');
  await sleep(2400);
  await offCamera('cerrar reporte', () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })), 800);

  mark('view', { view: 'Precio' });
  await click(await menu('Servicios'), 'menu servicios', 650);
  await hay('#servicio-tbody td', 'Limpieza dental');
  await sleep(1300);
  await dbl(await inRow('Limpieza dental', 'td:nth-child(2)'), 'precio', 650);
  await sleep(400);
  await page.keyboard.down('Control'); await page.keyboard.press('KeyA'); await page.keyboard.up('Control');
  await type('40', 160);
  await sleep(300);
  await page.keyboard.press('Enter');
  mark('key');
  await sleep(2600);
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
