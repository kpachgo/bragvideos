// Agenda-Movil v3: graba la Agenda de escritorio (API simulada) a 1920×1080 CSS y 1.5× (2880×1620), y guarda
// cada movimiento del ratón para la cámara (video.html). Guion: login, agendar (con aviso de hora llena),
// mover la hora arrastrando, Ctrl+Z, reprogramar con clic y arrastrando a Mes, nota del día, confirmar,
// cancelar y el "Y además". Usa harness.js y mocks.js de clinicaElectron/clinicaElectron/work.
// La v2 está en record-v2.js. Salida: rec/NNNNN.jpg + rec/frames.js + rec/events.js(on).
const fs = require('fs');
const path = require('path');
const { open, log } = require('../../clinicaElectron/work/harness');
const mocks = require('../../clinicaElectron/work/mocks');
const OUT = path.join(__dirname, 'rec');
const sleep = ms => new Promise(r => setTimeout(r, ms));
mocks.topePorHora = 2; // "A las 10 AM ya hay 2 citas y el tope es 2 por hora"

(async () => {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT);
  const { browser, page } = await open({ auth: false });
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1.5 });
  page.on('dialog', d => d.accept().catch(() => {}));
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
    // Una tecla no se ve: se dibuja como tecla junto al cursor ("Ctrl + Z")
    window.__tecla = (txt, x, y) => {
      const k = document.createElement('div');
      k.innerHTML = txt.split('+').map(t => `<b style="display:inline-block;padding:6px 14px;border-radius:9px;background:#0f172a;color:#fff;box-shadow:0 4px 0 #334155">${t.trim()}</b>`).join('<span style="margin:0 8px;color:#0f172a">+</span>');
      Object.assign(k.style, { position: 'fixed', left: x + 'px', top: y + 'px', zIndex: 2147483645, font: '700 22px "Segoe UI", sans-serif', pointerEvents: 'none' });
      document.body.appendChild(k);
      k.animate([{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 220, easing: 'ease-out' });
      setTimeout(() => k.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).onfinish = () => k.remove(), 1700);
    };
    // Menú de un <select> dibujado (el nativo no sale en el screencast): copia sus opciones y resalta la elegida.
    window.__menu = (sel, pick) => {
      const s = document.querySelector(sel), b = s.getBoundingClientRect(), m = document.createElement('div');
      m.id = '__menu';
      Object.assign(m.style, { position: 'fixed', left: b.left + 'px', top: b.bottom + 4 + 'px', minWidth: Math.max(b.width, 220) + 'px', background: '#fff', border: '1px solid #cbd5e1', borderRadius: '10px', boxShadow: '0 14px 34px rgba(15,23,42,.22)', padding: '5px', zIndex: 2147483640, font: '600 14px "Segoe UI", sans-serif', color: '#0f172a' });
      for (const o of s.options) {
        const d = document.createElement('div');
        d.textContent = o.textContent;
        Object.assign(d.style, { padding: '8px 12px', borderRadius: '7px', whiteSpace: 'nowrap' });
        if (o.textContent.trim() === pick) Object.assign(d.style, { background: '#dbeafe', color: '#1d4ed8' });
        m.appendChild(d);
      }
      document.body.appendChild(m);
      if (b.bottom + 4 + m.offsetHeight > innerHeight - 8) m.style.top = b.top - 4 - m.offsetHeight + 'px';
      const d = [...m.children].find(x => x.textContent.trim() === pick).getBoundingClientRect();
      return [d.left + d.width / 2, d.top + d.height / 2];
    };
    // Regla del usuario: la IA solo se cuenta en Mensajes. La sección "Hecho por la IA" de Reportes no se graba.
    new MutationObserver(() => document.querySelectorAll('.agenda-report-section h4').forEach(h => { if (/IA/.test(h.textContent)) h.closest('section').style.display = 'none'; }))
      .observe(document.body, { childList: true, subtree: true });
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

  const at = sel => page.evaluate(sel => { const e = document.querySelector(sel); if (!e || !e.getClientRects().length) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, sel);
  const atText = (scope, text) => page.evaluate((scope, text) => { const e = [...document.querySelectorAll(scope)].find(x => x.offsetParent && x.textContent.trim() === text); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, scope, text);
  const inRow = (name, sel) => page.evaluate((name, sel) => { const tr = [...document.querySelectorAll('tbody tr')].find(r => r.offsetParent && r.textContent.includes(name)); const e = tr && tr.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, name, sel);
  // Zona para arrastrar: el espacio libre a la derecha del nombre (sobre el texto se selecciona); dy: mitad baja
  const dragZone = (name, dy = 0) => page.evaluate((name, dy) => { const td = [...document.querySelectorAll('tbody tr')].find(r => r.offsetParent && r.textContent.includes(name))?.querySelector('td.agenda-col-nombre'); if (!td) return null; const rg = document.createRange(); rg.selectNodeContents(td); const right = Math.max(...[...rg.getClientRects()].map(r => r.right)); const b = td.getBoundingClientRect(); return [Math.min(right + 140, b.right - 30), b.y + b.height / 2 + dy]; }, name, dy);
  const rowSel = (name, sel) => page.evaluate((name, sel) => { document.querySelectorAll('[data-rec]').forEach(e => e.removeAttribute('data-rec')); const tr = [...document.querySelectorAll('tbody tr')].find(r => r.offsetParent && r.textContent.includes(name)); tr.querySelector(sel).setAttribute('data-rec', '1'); return '[data-rec="1"]'; }, name, sel);
  const need = (pt, what) => { if (!pt) throw new Error('No se encontró: ' + what); return pt; };
  const moveTo = async ([x, y], ms = 550, steps = 6) => { mark('move', { x: Math.round(x), y: Math.round(y), ms }); await page.evaluate((x, y, ms) => window.__move(x, y, ms), x, y, ms); await page.mouse.move(x, y, { steps }); await sleep(ms + 40); };
  const pulse = async (pt, what) => { mark('click', { what, x: Math.round(pt[0]), y: Math.round(pt[1]) }); await page.evaluate((x, y) => window.__pulse(x, y), pt[0], pt[1]); };
  const click = async (pt, what, ms) => { await moveTo(need(pt, what), ms); await pulse(pt, what); await page.mouse.click(pt[0], pt[1]); };
  const type = async (text, delay) => { for (const ch of text) { await page.keyboard.type(ch); mark('key'); await sleep(delay); } };
  const choose = async (sel, pick, what) => {
    await click(need(await at(sel), what), what, 550);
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
  const offCamera = async (what, fn, ms = 1000) => { mark('fuera', { what }); await page.evaluate(fn); await sleep(ms); };
  // Los avisos de la app entran con animación: se espera antes de buscar su botón
  const aviso = async (btn, what) => { await page.waitForSelector('#sys-alert-overlay.is-open', { timeout: 4000 }).catch(() => {}); await sleep(650); await click(need(await at(btn), what), what, 500); };

  // 1 · Entrada: el login nuevo y cae la Agenda
  await sleep(600);
  mark('view', { view: 'Entrada' });
  await click(await at('#login-user'), 'usuario', 550);
  await type('demo@clinica.test', 38);
  await click(await at('#login-pass'), 'clave', 300);
  await type('clinica26', 40);
  await click(await at('#btn-login'), 'entrar', 400);
  mark('agenda');
  await page.waitForFunction(() => !!document.querySelector('#agenda-register'));
  await sleep(2200);

  // 2 · Agendar: nombre y servicio con autocompletado; a las 10 la hora está llena y avisa
  mark('view', { view: 'Agendar' });
  await click(await at('#agenda-register'), 'nueva cita', 600);
  await sleep(500);
  await click(await at('#modal-nombre'), 'nombre', 450);
  await type('Rober', 90);
  await sleep(600);
  await click(await atText('#modal-lista-pacientes-agenda .autocomplete-item', 'Roberto Salazar'), 'paciente', 450);
  await sleep(400);
  await click(await at('#modal-comentario'), 'comentario', 400);
  await type('Limp', 90);
  await sleep(550);
  await click(await atText('.autocomplete-item', 'Limpieza dental'), 'servicio', 450);
  await sleep(400);
  await click(await at('#modal-hora'), 'hora', 400);
  await type('10:00 am', 70);
  await sleep(300);
  mark('view', { view: 'HoraLlena' });
  await click(await at('#modal-guardar'), 'guardar', 450);
  await sleep(2200); // leer el aviso
  await aviso('#sys-alert-cancel', 'cambiar hora');
  await sleep(500);
  await click(await at('#modal-hora'), 'hora', 400);
  await page.keyboard.down('Control'); await page.keyboard.press('a'); await page.keyboard.up('Control');
  await type('4:00 pm', 70);
  await sleep(300);
  await click(await at('#modal-guardar'), 'guardar', 450);
  await sleep(1800);

  // 3 · Mover la hora arrastrando: Gabriela (2:30 PM) se suelta debajo de Daniela (1:00 PM)
  mark('view', { view: 'Mover' });
  const g = need(await dragZone('Gabriela Pineda'), 'zona de Gabriela');
  await moveTo(g, 600);
  await sleep(400);
  mark('drag', { what: 'tomar' });
  await page.mouse.down();
  await sleep(250);
  await moveTo(need(await dragZone('Daniela Cruz', 10), 'hueco'), 1100, 25);
  await sleep(500);
  mark('drop', { what: 'soltar' });
  await page.mouse.up();
  await sleep(2000);

  // 4 · Deshacer: Ctrl+Z y Gabriela vuelve a las 2:30
  mark('view', { view: 'Deshacer' });
  await moveTo([1000, 900], 500);
  await page.evaluate(() => window.__tecla('Ctrl + Z', 880, 860));
  mark('key', { what: 'ctrl+z' });
  await page.keyboard.down('Control'); await page.keyboard.press('z'); await page.keyboard.up('Control');
  await sleep(2400);

  // 5 · Reprogramar con clic: copiar, pasar al día siguiente y pegar
  mark('view', { view: 'Reprogramar' });
  await click(await inRow('Mariana López', '.is-reprogramar'), 'copiar', 600);
  await sleep(700);
  await click(await at('#agenda-date-next'), 'dia siguiente', 550);
  await sleep(900);
  await click(await at('#agenda-paste-cita'), 'pegar', 500);
  await sleep(900);
  await click(await at('#modal-guardar'), 'guardar', 500);
  await sleep(1600);
  await offCamera('hoy', () => document.querySelector('#agenda-today').click(), 1500);

  // 6 · Reprogramar arrastrando: Carlos sobre "Mes", se abre el calendario y se suelta en el lunes 30
  mark('view', { view: 'Arrastrar' });
  const c = need(await dragZone('Carlos Méndez'), 'zona de Carlos');
  await moveTo(c, 600);
  await sleep(400);
  mark('drag', { what: 'tomar' });
  await page.mouse.down();
  await sleep(250);
  await moveTo(need(await at('#agenda-view-month'), 'boton Mes'), 1100, 25);
  await page.waitForSelector('.agenda-month-day[data-fecha]', { visible: true });
  await sleep(1200);
  await moveTo(need(await at('.agenda-month-day[data-fecha="2026-11-30"]'), 'lunes 30'), 1000, 20);
  await sleep(700);
  mark('drop', { what: 'soltar' });
  await page.mouse.up();
  await sleep(1300);
  await click(await at('#modal-guardar'), 'guardar', 500);
  await sleep(1800);

  // 7 · Nota del día (en el lunes 30): "No estará la doctora en la tarde"
  mark('view', { view: 'Nota' });
  await click(await at('#agenda-nota-dia-open'), 'nota', 600);
  await sleep(800);
  await click(await at('#sys-alert-input'), 'texto', 400);
  await type('No estará la doctora en la tarde, no agendar', 45);
  await sleep(400);
  await click(await at('#sys-alert-primary'), 'guardar', 450);
  await sleep(2600);
  await offCamera('hoy', () => document.querySelector('#agenda-today').click(), 1500);

  // 8 · Confirmar: se encienden SMS, Llamada y Presente y se marcan dos pacientes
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

  // 9 · Cancelar
  mark('view', { view: 'Cancelar' });
  await choose(await rowSel('Lucía Hernández', 'select'), 'Cancelado', 'estado');
  await sleep(1400);

  // 10 · Y además: borrar, buscar, filtros, vista Mes, inasistencias, resumen y reportes
  mark('view', { view: 'Borrar' });
  await click(await inRow('José Ramírez', '.is-eliminar'), 'papelera', 600);
  await aviso('#sys-alert-primary', 'aceptar');
  await sleep(1300);

  mark('view', { view: 'Buscar' });
  await click(await at('#agenda-search'), 'buscar', 600);
  await type('Vale', 130);
  await sleep(1400);
  await offCamera('limpiar busqueda', () => { const s = document.querySelector('#agenda-search'); s.value = ''; s.dispatchEvent(new Event('input', { bubbles: true })); });

  mark('view', { view: 'Filtros' });
  await choose('#agenda-filter-estado', 'Pendiente', 'filtro estado');
  await sleep(1500);
  await offCamera('filtro todos', () => { const s = document.querySelector('#agenda-filter-estado'); s.value = ''; s.dispatchEvent(new Event('change', { bubbles: true })); });

  mark('view', { view: 'Mes' });
  await click(await at('#agenda-view-month'), 'mes', 550);
  await sleep(1500);
  await moveTo(need(await at('.agenda-month-day[data-fecha="2026-11-30"]'), 'lunes 30'), 700);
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
