// Graba Inventario para el video vertical (estilo final, base: clinicaElectron-Seguimiento-Movil/work/record.js):
// 1920×1080 CSS a 1.5× (2880×1620). Historia: se acabó la resina A2 y material de ortodoncia; el pedido que se hacía
// en una hoja a mano se arma en un minuto (buscar, cantidad, por categoría, renglón libre), se genera y se copia para
// WhatsApp. Y además: la lista de pedidos, el catálogo por categoría, agregar un artículo y editar un pedido generado.
// Usa harness.js y mocks.js del primer video (inventarioApi).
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

  // 0 · Entra (se corta) y se abre Inventario: cae el catálogo
  await sleep(600);
  await login('demo@clinica.test', true);
  await page.waitForFunction(() => !!document.querySelector('#agenda-search'));
  await sleep(800);
  mark('inventario');
  await page.evaluate(() => document.querySelector('button.accordion[data-view="Inventario"]').click());
  await hay('#inv-cat-tbody tr', 'Resina fluida A2');
  await sleep(2600);

  const item = (scope, texto) => page.evaluate((scope, texto) => { const e = [...document.querySelectorAll(scope)].find(x => x.offsetParent && x.textContent.includes(texto)); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, scope, texto);
  const enRenglon = (texto, sel) => page.evaluate((texto, sel) => { const tr = [...document.querySelectorAll('#inv-ed-tbody tr')].find(r => r.textContent.includes(texto) || [...r.querySelectorAll('input')].some(i => i.value === texto)); const e = tr && tr.querySelector(sel); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }, texto, sel);

  // 1 · Nuevo pedido
  mark('view', { view: 'Pedidos' });
  await click(await at('[data-inv-tab="pedidos"]'), 'pestaña pedidos', 650);
  await page.waitForSelector('#inv-ped-nuevo', { visible: true });
  await sleep(1500);
  mark('view', { view: 'Nuevo pedido' });
  await click(await at('#inv-ped-nuevo'), 'nuevo pedido', 600);
  await page.waitForSelector('#inv-ed-search', { visible: true });
  await sleep(1300);

  // 2 · Agregar: buscar, cantidad, por categoría y renglón libre
  mark('view', { view: 'Buscar' });
  await click(await at('#inv-ed-search'), 'buscar', 500);
  await type('resina', 110);
  await sleep(800);
  await click(need(await item('.inv-picker-item', 'Resina fluida A2'), 'resina A2'), 'resina A2', 500);
  await sleep(1300);
  mark('view', { view: 'Cantidad' });
  for (const vez of [1, 2]) { await click(need(await enRenglon('Resina fluida A2', '.inv-qty-btn[data-d="1"]'), 'más'), 'más', vez === 1 ? 550 : 300); await sleep(450); }
  await sleep(1000);
  mark('fuera', { what: 'limpiar buscador' });
  await page.evaluate(() => { const s = document.getElementById('inv-ed-search'); s.value = ''; s.dispatchEvent(new Event('input', { bubbles: true })); });
  await sleep(500);
  mark('view', { view: 'Categoria' });
  await click(await at('#inv-ed-chips .inv-chip[data-cat="Ortodoncia"]'), 'ortodoncia', 600);
  await sleep(900);
  await click(need(await item('.inv-picker-item', 'Arco 16x22 Acero Superior'), 'arco'), 'arco superior', 500);
  await sleep(700);
  await click(need(await item('.inv-picker-item', 'Ligas grises'), 'ligas'), 'ligas grises', 450);
  await sleep(600);
  await click(need(await item('.inv-picker-item', 'Ligas grises'), 'ligas'), 'ligas otra vez', 300);
  await sleep(1300);
  mark('view', { view: 'Libre' });
  await click(await at('#inv-ed-libre'), 'renglon libre', 600);
  await sleep(500);
  await type('Fresas de diamante redondas', 45);
  await sleep(300);
  await click(need(await enRenglon('Fresas de diamante redondas', '.inv-in-unidad'), 'unidad'), 'unidad', 450);
  await type('Caja', 70);
  await sleep(300);
  await click(need(await enRenglon('Fresas de diamante redondas', '.inv-qty-btn[data-d="1"]'), 'más'), 'más libre', 450);
  await sleep(1300);

  // 3 · Generar: nota, generar y el pedido agrupado por categoría
  mark('view', { view: 'Nota' });
  await click(await at('#inv-ed-nota'), 'nota', 550);
  await type('Urgente la resina', 55);
  await sleep(500);
  mark('view', { view: 'Generar' });
  await click(await at('#inv-ed-generar'), 'generar pedido', 550);
  await confirmar();
  await page.waitForSelector('#inv-ed-copiar', { visible: true });
  await sleep(3000);

  // 4 · Enviar: copiar el texto para WhatsApp
  mark('view', { view: 'Copiar' });
  await click(await at('#inv-ed-copiar'), 'copiar texto', 600);
  await sleep(2600);

  // 5 · Y además: la lista, el catálogo por categoría, agregar un artículo y editar un pedido generado
  mark('view', { view: 'Lista' });
  await click(await at('#inv-ed-back'), 'volver a pedidos', 600);
  await hay('#inv-ped-tbody tr', '#15');
  await sleep(2000);
  mark('view', { view: 'Catalogo' });
  await click(await at('[data-inv-tab="catalogo"]'), 'pestaña catalogo', 600);
  await sleep(800);
  await click(await at('#inv-cat-chips .inv-chip[data-cat="Ortodoncia"]'), 'chip ortodoncia', 500);
  await sleep(1600);
  mark('view', { view: 'Agregar' });
  await click(await at('#inv-cat-add'), 'agregar articulo', 600);
  await sleep(700);
  await click(await at('#inv-articulo-nombre'), 'nombre', 400);
  await type('Ligas rojas', 60);
  await click(await at('#inv-articulo-unidad'), 'unidad', 350);
  await type('Bolsa', 60);
  await sleep(300);
  await click(await at('#inv-articulo-save'), 'guardar articulo', 450);
  await hay('#inv-cat-tbody tr', 'Ligas rojas');
  await sleep(1800);
  mark('view', { view: 'Editar' });
  await click(await at('[data-inv-tab="pedidos"]'), 'pestaña pedidos', 600);
  await sleep(900);
  await click(need(await page.evaluate(() => { const tr = [...document.querySelectorAll('#inv-ped-tbody tr')].find(r => r.textContent.includes('#15')); const e = tr && tr.querySelector('[data-act="abrir"]'); if (!e) return null; const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }), 'ver 15'), 'ver pedido', 550);
  await page.waitForSelector('#inv-ed-editar', { visible: true });
  await sleep(800);
  await click(await at('#inv-ed-editar'), 'editar', 550);
  await page.waitForSelector('#inv-ed-search', { visible: true });
  await sleep(600);
  await click(await at('#inv-ed-search'), 'buscar', 400);
  await type('algod', 90);
  await sleep(500);
  await click(need(await item('.inv-picker-item', 'Rollos de algodón'), 'algodón'), 'rollos de algodon', 450);
  await sleep(700);
  await click(await at('#inv-ed-guardar'), 'guardar cambios', 500);
  await page.waitForSelector('#inv-ed-editar', { visible: true });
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
