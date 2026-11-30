// Graba el Monitor de Seguimiento para el video vertical (estilo final, base: clinicaElectron-Doctores-Movil/work/record.js):
// 1920×1080 CSS a 1.5× (2880×1620). Historia: Fernanda Ruiz (ortodoncia) lleva 3 meses sin venir; la recepción la
// encuentra en +3 meses, le escribe y la llama, anota lo que dijo, le agenda una cita para mañana y, de vuelta en
// el monitor, la columna Próxima cita ya lo muestra. Y además: cancelados, tratamiento, filtro de próxima cita y
// fecha de corte. Usa harness.js y mocks.js del primer video (monitorApi).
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
      // Como el nativo: si no cabe abajo de la pantalla, se abre hacia arriba
      if (b.bottom + 4 + m.offsetHeight > innerHeight - 8) m.style.top = b.top - 4 - m.offsetHeight + 'px';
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
  // El aviso de la app entra con una animación: se espera a que termine antes de buscar el botón
  const confirmar = async () => { await sleep(650); const pt = await at('#sys-alert-primary'); if (pt) await click(pt, 'aceptar', 450); };

  const atText = (scope, text) => page.evaluate((scope, text) => { const e = [...document.querySelectorAll(scope)].find(x => x.offsetParent && x.textContent.trim() === text); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, scope, text);
  const hay = (sel, text) => page.waitForFunction((sel, text) => [...document.querySelectorAll(sel)].some(e => e.offsetParent && e.textContent.includes(text)), {}, sel, text);

  const nav = sec => at(`[data-pe-nav="${sec}"]`);

  const IMG = path.join(__dirname, '../../img');
  // Las ventanas nativas (confirm, alert) no salen en el screencast: se aceptan solas
  page.on('dialog', d => d.accept().catch(() => {}));
  // Un <input type="file">: el clic se ve, el archivo se pone sin el diálogo del sistema
  const subir = async (sel, archivo, what) => {
    const pt = await at(sel) || await page.evaluate(sel => { const e = document.querySelector(sel); const l = e && (e.closest('label') || e.previousElementSibling || e.parentElement); if (!l) return null; const b = l.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, sel);
    await moveTo(need(pt, what), 550); await pulse(pt, what);
    const input = await page.$(sel); await input.uploadFile(path.join(IMG, archivo));
    await page.evaluate(sel => document.querySelector(sel).dispatchEvent(new Event('change', { bubbles: true })), sel);
  };
  const login = async (correo, rapido) => {
    await click(await at('#login-user'), 'usuario', rapido ? 300 : 550);
    await page.evaluate(() => { document.querySelector('#login-user').value = ''; document.querySelector('#login-pass').value = ''; }); // el login recuerda el correo anterior
    await type(correo, rapido ? 15 : 45);
    await click(await at('#login-pass'), 'clave', 300);
    await type('clinica26', rapido ? 15 : 45);
    await click(await at('#btn-login'), 'entrar', 350);
  };

  // 0 · Entra (se corta). El monitor se abre una vez fuera de cámara para encender SMS y Llamada (la vista
  // los recuerda en la sesión) y se vuelve a Agenda: así, al entrar en cámara, la tabla cae con la columna Contactado.
  await sleep(600);
  await login('demo@clinica.test', true);
  await page.waitForFunction(() => !!document.querySelector('#agenda-search'));
  await sleep(500);
  mark('fuera', { what: 'preparar monitor' });
  await page.evaluate(() => document.querySelector('button.accordion[data-view="Monitor de Seguimiento"]').click());
  await page.waitForFunction(() => !!document.querySelector('#ms-toggle-sms'));
  // de una en una: las columnas entran con animación y dos a la vez dejan el encabezado desfasado
  for (const id of ['ms-toggle-sms', 'ms-toggle-llamada']) { await page.evaluate(id => { const e = document.getElementById(id); if (!e.checked) e.click(); }, id); await sleep(1200); }
  await page.evaluate(() => document.querySelector('button.accordion[data-view="Agenda"]').click());
  await page.waitForFunction(() => !!document.querySelector('#agenda-register'));
  await sleep(1200);

  // 1 · Gancho: cae el monitor
  mark('monitor');
  await page.evaluate(() => document.querySelector('button.accordion[data-view="Monitor de Seguimiento"]').click());
  await hay('#ms-tbody tr', 'Fernanda Ruiz');
  await sleep(2600);

  // 2 · Las tarjetas: cuántos, por meses
  mark('view', { view: 'Tarjetas' });
  await sleep(2600);
  mark('view', { view: '+3 meses' });
  await click(await at('.ms-kpi-card[data-kpi-key="m3"]'), '+3 meses', 650);
  await page.waitForFunction(() => document.querySelectorAll('#ms-tbody tr').length === 5);
  await sleep(2400);

  // 3 · Contacto: primero le escribe, luego la llama
  mark('view', { view: 'SMS' });
  await click(await inRow('Fernanda Ruiz', '.ms-contacto-flag.is-sms'), 'sms', 650);
  await sleep(1600);
  mark('view', { view: 'Llamada' });
  await click(await inRow('Fernanda Ruiz', '.ms-contacto-flag.is-llamada'), 'llamada', 500);
  await sleep(1800);

  // 4 · Comentario: lo que dijo, y el globo que lo muestra a todos
  mark('view', { view: 'Comentario' });
  await click(await inRow('Fernanda Ruiz', '.ms-comment-btn'), 'comentario', 600);
  await sleep(650);
  await click(await at('#sys-alert-input'), 'texto', 450);
  await type('Puede venir mañana a las 4', 55);
  await sleep(400);
  await click(await at('#sys-alert-primary'), 'guardar comentario', 450);
  await sleep(1500);
  mark('view', { view: 'Globo' });
  await moveTo(need(await inRow('Fernanda Ruiz', '.ms-col-paciente'), 'nombre'), 600);
  await page.waitForFunction(() => { const t = document.querySelector('.ms-comment-tooltip'); return t && getComputedStyle(t).opacity !== '0' && t.textContent.includes('mañana'); });
  await sleep(2800);
  await moveTo([960, 900], 400);

  // 5 · Agendarla en Agenda (mañana a las 4) y volver: el monitor ya tiene su próxima cita
  mark('view', { view: 'Agenda' });
  await click(await menu('Agenda'), 'menu agenda', 650);
  // ponytail: a veces el clic en el menú no cambia de vista (pasó en Doctores y aquí); respaldo: abrirla directo
  await sleep(900);
  if (!(await page.evaluate(() => !!document.querySelector('#agenda-register')?.offsetParent))) await page.evaluate(() => window.loadView('Agenda'));
  await page.waitForFunction(() => !!document.querySelector('#agenda-register')?.offsetParent);
  await sleep(1300);
  await click(await at('#agenda-date-next'), 'dia siguiente', 550);
  await sleep(1100);
  mark('view', { view: 'Nueva cita' });
  await click(await at('#agenda-register'), 'nueva cita', 600);
  await sleep(500);
  await click(await at('#modal-nombre'), 'nombre', 450);
  await type('Fer', 130);
  await sleep(700);
  await click(await atText('#modal-lista-pacientes-agenda .autocomplete-item', 'Fernanda Ruiz'), 'paciente', 500);
  await sleep(600);
  mark('fuera', { what: 'hora y tratamiento' }); // teclear la hora y el tratamiento no aporta
  await click(await at('#modal-hora'), 'hora', 400);
  await type('4:00 pm', 50);
  await click(await at('#modal-comentario'), 'comentario', 400);
  await type('Ortodoncia control', 40);
  await sleep(700);
  // se elige de la lista (Escape cerraría el formulario entero); si la lista no salió, queda lo tecleado
  const item = await page.evaluate(() => { const e = [...document.querySelectorAll('.autocomplete-item')].find(x => x.offsetParent && x.textContent.includes('Ortodoncia control')); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; });
  if (item) await click(item, 'tratamiento', 400); else console.log('sin lista de tratamientos', await page.evaluate(() => [...document.querySelectorAll('.autocomplete-item')].map(x => x.textContent.trim()).join(' | ')));
  await sleep(500);
  mark('view', { view: 'Guardar cita' });
  await click(await at('#modal-guardar'), 'guardar', 500);
  await hay('tbody tr', 'Fernanda Ruiz');
  await sleep(1800);
  mark('view', { view: 'Volver' });
  await click(await menu('Monitor de Seguimiento'), 'menu monitor', 650);
  await sleep(900);
  if (!(await page.evaluate(() => !!document.querySelector('#ms-tbody')?.offsetParent))) await page.evaluate(() => window.loadView('Monitor de Seguimiento'));
  await hay('#ms-tbody tr', 'Fernanda Ruiz');
  await sleep(1300);
  mark('view', { view: 'Proxima cita' });
  await click(await at('label[for="ms-toggle-proxima"]'), 'proxima cita', 600);
  await page.waitForFunction(() => !!document.querySelector('#ms-tbody .ms-proxima-flag.is-si'));
  await sleep(2800);

  // 6 · Y además: cancelados, tratamiento, el filtro de próxima cita y la fecha de corte
  mark('view', { view: 'Cancelados' });
  await click(await at('.ms-kpi-card[data-kpi-key="cancelados"]'), 'cancelados', 650);
  await hay('#ms-tbody tr', 'Natalia Portillo');
  await sleep(2000);
  mark('view', { view: 'Tratamiento' });
  await click(await at('.ms-kpi-card[data-kpi-key="total"]'), 'total', 550);
  await sleep(700);
  await choose('#ms-tratamiento', await at('#ms-tratamiento'), 'Ortodoncia', 'tratamiento');
  await sleep(1800);
  mark('view', { view: 'Con cita' });
  await click(await at('#ms-proxima-filter'), 'filtro proxima', 600);
  await sleep(2000);
  mark('fuera', { what: 'limpiar filtros' });
  await page.evaluate(() => document.getElementById('ms-clear').click());
  await sleep(900);
  mark('view', { view: 'Fecha de corte' });
  await click(await at('#ms-fecha-corte'), 'fecha de corte', 600);
  await sleep(400);
  // el calendario nativo no sale en la grabación: la fecha se pone como si se hubiera elegido (hace un mes)
  await page.evaluate(() => { const e = document.getElementById('ms-fecha-corte'), d = new Date(); d.setMonth(d.getMonth() - 1); e.value = d.toLocaleDateString('en-CA'); e.dispatchEvent(new Event('change', { bubbles: true })); });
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
