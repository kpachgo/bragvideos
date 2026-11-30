// Graba En Cola para el video vertical (estilo de clinicaElectron-Agenda-Movil): 1920×1080 CSS a 1.5× (2880×1620),
// con cada movimiento del ratón y cada clic guardados. Historia: Valeria llega (Presente) → Enviar a cola →
// En Cola → se le asigna doctor → se cambia su tratamiento en Agenda y aparece en la cola → Atender; y además
// filtros, mover en la cola, limpiar atendidos y la sincronización al revés (de la cola a Agenda).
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

  // 0 · Login (se corta: el video empieza cuando cae la Agenda)
  await sleep(600);
  await click(await at('#login-user'), 'usuario', 400);
  await type('demo@clinica.test', 20);
  await click(await at('#login-pass'), 'clave', 250);
  await type('clinica26', 20);
  await click(await at('#btn-login'), 'entrar', 300);
  mark('agenda');
  await page.waitForFunction(() => !!document.querySelector('#agenda-toggle-presente'));
  await sleep(2400);
  // La columna de "Presente" se enciende fuera de cámara
  await offCamera('presente on', () => { const c = document.querySelector('#agenda-toggle-presente'); if (!c.checked) c.click(); }, 1200);

  // 1 · Llegó: Presente en la fila de Valeria
  mark('view', { view: 'Presente' });
  await click(await inRow('Valeria Rodríguez', '.agenda-contacto-flag.is-presente'), 'presente', 650);
  await sleep(1300);

  // 2 · Enviar a cola
  mark('view', { view: 'Enviar' });
  await click(await inRow('Valeria Rodríguez', '.is-cola'), 'enviar a cola', 700);
  await sleep(1800);

  // 3 · La cola
  mark('view', { view: 'Cola' });
  await click(await menu('En Cola'), 'menu en cola', 650);
  await page.waitForFunction(() => [...document.querySelectorAll('tbody tr')].some(r => r.textContent.includes('Valeria')));
  await sleep(2200);

  // 4 · Asignar doctor
  mark('view', { view: 'Doctor' });
  const selDr = await rowSel('Valeria Rodríguez', '.cola-doctor-select');
  await choose(selDr, await at(selDr), 'Dra. Sofía Martínez', 'doctor');
  await sleep(1600);

  // 5 · Sincronizado: cambiar el tratamiento en Agenda y verlo en la cola
  mark('view', { view: 'Agenda' });
  await click(await menu('Agenda'), 'menu agenda', 650);
  await page.waitForFunction(() => !!document.querySelector('.comment-text'));
  await sleep(1500);
  mark('view', { view: 'Editar' });
  await dbl(await inRow('Valeria Rodríguez', '.comment-text'), 'comentario', 650);
  await sleep(400);
  await page.keyboard.press('End');
  await type(' + Relleno', 110);
  await sleep(500);
  await page.keyboard.press('Enter');
  mark('key');
  await sleep(1400);
  mark('view', { view: 'Volver' });
  await click(await menu('En Cola'), 'menu en cola', 650);
  await page.waitForFunction(() => [...document.querySelectorAll('tbody tr')].some(r => r.textContent.includes('Relleno')));
  await sleep(2600);

  // 6 · Atender
  mark('view', { view: 'Atender' });
  await click(await inRow('Valeria Rodríguez', '.cola-btn-toggle'), 'atender', 650);
  await sleep(2000);

  // 7 · Y además: filtro por doctor, por estado, mover, limpiar atendidos y la sincronización al revés
  mark('view', { view: 'Filtro doctor' });
  await choose('#cola-filter-doctor', await at('#cola-filter-doctor'), 'Dra. Sofía Martínez', 'filtro doctor');
  await sleep(1700);
  // Fuera de cámara: se quita el filtro y Diego recibe doctor, para que al final nadie quede "Sin doctor"
  await offCamera('doctor todos', () => {
    const s = document.querySelector('#cola-filter-doctor'); s.value = ''; s.dispatchEvent(new Event('change', { bubbles: true }));
    setTimeout(() => {
      const d = [...document.querySelectorAll('tbody tr')].find(r => r.textContent.includes('Diego Castillo')).querySelector('.cola-doctor-select');
      d.value = [...d.options].find(o => o.textContent.trim() === 'Dr. Luis Herrera').value;
      d.dispatchEvent(new Event('change', { bubbles: true }));
    }, 150);
  });

  mark('view', { view: 'Filtro estado' });
  await choose('#cola-filter-estado', await at('#cola-filter-estado'), 'En espera', 'filtro estado');
  await sleep(1700);
  await offCamera('estado todos', () => { const s = document.querySelector('#cola-filter-estado'); s.value = ''; s.dispatchEvent(new Event('change', { bubbles: true })); });

  mark('view', { view: 'Mover' });
  await click(await inRow('Diego Castillo', '.cola-btn-move-up'), 'subir', 650);
  await sleep(1700);

  mark('view', { view: 'Limpiar' });
  await click(await at('#cola-clear-atendidos'), 'limpiar atendidos', 650);
  await sleep(300);
  await confirmar();
  await sleep(1600);

  mark('view', { view: 'Al revés' });
  await dbl(await inRow('Camila Ortiz', '.cola-tratamiento-text'), 'tratamiento', 650);
  await sleep(400);
  await page.keyboard.press('End');
  await type(' + Control', 100);
  await sleep(400);
  await page.keyboard.press('Enter');
  mark('key');
  await sleep(1200);
  mark('view', { view: 'Al revés agenda' });
  await click(await menu('Agenda'), 'menu agenda', 650);
  await page.waitForFunction(() => [...document.querySelectorAll('.comment-text')].some(e => e.textContent.includes('Control')));
  await sleep(3200);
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
