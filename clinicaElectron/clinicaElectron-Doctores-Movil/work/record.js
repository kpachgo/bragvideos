// Graba la vista Doctores para el video vertical (estilo final, base: clinicaElectron-Paciente-Movil/work/record.js):
// 1920×1080 CSS a 1.5× (2880×1620). Historia: el administrador registra a la Dra. Andrea Baronte con su firma y su
// sello, le crea su usuario (el registro oculto se abre fuera de cámara: su atajo no se muestra) y ella entra:
// ve solo lo suyo, autoriza sus tratamientos uno por uno y todos de una vez, su firma y su sello aparecen en el
// expediente, los actualiza, se marca inactiva y activa, y cambia su contraseña.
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

  // 0 · El administrador entra (se corta); Doctores se abre para que caiga la tabla
  await sleep(600);
  await login('demo@clinica.test', true);
  await page.waitForFunction(() => !!document.querySelector('#agenda-search'));
  await sleep(800);
  mark('doctores');
  await page.evaluate(() => document.querySelector('button.accordion[data-view="Doctores"]').click());
  await page.waitForFunction(() => !!document.querySelector('#doctor-add'));
  await sleep(2400);

  // 1 · Registrar a la doctora con su firma y su sello
  mark('view', { view: 'Registrar' });
  await click(await at('#doctor-add'), 'registrar doctor', 650);
  await sleep(700);
  await click(await at('#doctor-nombre'), 'nombre', 450);
  await type('Dra. Andrea Baronte', 60);
  await click(await at('#doctor-telefono'), 'telefono', 400);
  await type('7744-1020', 70);
  await sleep(300);
  mark('view', { view: 'Firma' });
  await subir('#doctor-firma-file', 'firma.png', 'firma');
  await sleep(1600);
  mark('view', { view: 'Sello' });
  await subir('#doctor-sello', 'sello-andrea.png', 'sello');
  await sleep(1000);
  await click(await at('#modal-doctor-save'), 'guardar', 500);
  await page.waitForFunction(() => [...document.querySelectorAll('#doctor-tbody tr')].some(r => r.textContent.includes('Baronte')));
  await sleep(2000);

  // 2 · Su usuario (v2, nov 2026): el Administrador, sin salir, en Ajustes > Usuarios > Agregar usuario
  mark('view', { view: 'Ajustes' });
  await click(await at('#soporte-btn'), 'ajustes', 650);
  await sleep(700);
  await click(await at('#soporte-menu [data-usuarios-abrir]'), 'usuarios', 500);
  await page.waitForFunction(() => document.querySelectorAll('#usuarios-lista li:not(.usuarios-vacio)').length > 0);
  await sleep(1500);
  mark('view', { view: 'Usuario' });
  await click(await at('#usuarios-agregar'), 'agregar usuario', 600);
  await page.waitForSelector('#usuarios-form [name="nombre"]', { visible: true });
  await sleep(700);
  const F = n => `#usuarios-form [name="${n}"]`;
  await click(await at(F('nombre')), 'nombre', 450);
  await type('Dra. Andrea Baronte', 45);
  await click(await at(F('correo')), 'correo', 350);
  await type('andrea@clinica.test', 45);
  await click(await at(F('password')), 'clave', 350);
  await type('clinica26', 40);
  await click(await at(F('password2')), 'confirmar', 350);
  await type('clinica26', 40);
  await choose(F('idRol'), await at(F('idRol')), 'Doctor', 'rol');
  await sleep(900);
  mark('view', { view: 'Vincular' });
  await choose(F('idDoctor'), await at(F('idDoctor')), 'Dra. Andrea Baronte', 'doctor');
  await sleep(700);
  await click(await at('#usuarios-form button[type="submit"]'), 'crear usuario', 500);
  await page.waitForFunction(() => [...document.querySelectorAll('#usuarios-lista li')].some(li => li.textContent.includes('Baronte')));
  await sleep(2200);
  // El administrador sale fuera de cámara (edl.js lo corta) para que entre la doctora
  mark('fuera', { what: 'salir' });
  await page.evaluate(() => document.querySelector('[data-usuarios-cerrar]').click());
  await sleep(500);
  await page.evaluate(() => document.querySelector('#btn-logout').click());
  await sleep(700);
  await page.evaluate(() => document.querySelector('#sys-alert-primary')?.click());
  await page.waitForFunction(() => !!document.querySelector('#login-user'));
  await sleep(1200);

  // 3 · Ella entra: solo ve lo suyo
  mark('view', { view: 'Entra' });
  await login('andrea@clinica.test', false);
  await page.waitForFunction(() => !!document.querySelector('button.accordion[data-view="Doctores"]') && !document.querySelector('#login-user'));
  await sleep(1500);
  await click(await menu('Doctores'), 'menu doctores', 650);
  await page.waitForFunction(() => !!document.querySelector('.doctor-pending-authorize'));
  await sleep(2600);

  // 4 · Autoriza: uno por uno y todos de una vez
  mark('view', { view: 'Autorizar uno' });
  await click(await inRow('Carlos Méndez', '.doctor-pending-authorize'), 'autorizar', 650);
  await sleep(2000);
  mark('view', { view: 'Autorizar todos' });
  await click(await at('#doctor-autorizar-todos'), 'autorizar todos', 650);
  await sleep(2400);

  // 5 · El resultado: en el expediente de Valeria, la cita ya tiene su firma y su sello
  mark('view', { view: 'Expediente' });
  await click(await menu('Paciente'), 'menu paciente', 650);
  // ponytail: a veces el clic en el menú no cambia de vista tras 'Autorizar todos'; respaldo: abrirla directo
  await sleep(1200);
  if (!(await at('#buscar-paciente-p'))) await page.evaluate(() => window.loadView('Paciente'));
  await page.waitForSelector('#buscar-paciente-p', { visible: true });
  await sleep(900);
  await click(await at('#buscar-paciente-p'), 'buscar paciente', 500);
  await type('Vale', 130);
  await sleep(900);
  await page.waitForFunction(() => [...document.querySelectorAll('.autocomplete-item')].some(e => e.offsetParent && e.textContent.includes('Valeria')));
  await click(await page.evaluate(() => { const e = [...document.querySelectorAll('.autocomplete-item')].find(x => x.offsetParent && x.textContent.includes('Valeria')); const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }), 'valeria', 500);
  await page.waitForFunction(() => !!document.querySelector('.pe.is-exp'));
  await sleep(1500);
  mark('view', { view: 'Citas' });
  await click(await nav('citas'), 'citas', 650);
  await sleep(3200);

  // 6 · Actualiza su firma y su sello
  mark('view', { view: 'Actualizar' });
  await click(await menu('Doctores'), 'menu doctores', 650);
  await page.waitForFunction(() => !!document.querySelector('.doctor-update-firma'));
  await sleep(1500);
  await click(await at('.doctor-update-firma'), 'actualizar firma', 600);
  await sleep(900);
  await subir('#doctor-firma-update-file', 'firma.png', 'firma');
  await sleep(1300);
  await click(await at('#doctor-firma-update-save'), 'guardar firma', 500);
  await sleep(1500);
  mark('view', { view: 'Sello nuevo' });
  const elegir = page.waitForFileChooser();
  await click(await at('.doctor-update-sello'), 'actualizar sello', 600);
  await (await elegir).accept([path.join(IMG, 'sello-andrea.png')]);
  await sleep(2000);

  // 7 · Y además: se marca inactiva y activa (con su contraseña) y cambia su contraseña
  mark('view', { view: 'Estado' });
  for (const vez of [1, 2]) {
    // Si el clic llega mientras la vista se redibuja, la ventana no abre: se repite hasta que aparezca
    for (let intento = 0; intento < 3; intento++) {
      await click(await at('.doctor-toggle-estado'), 'estado', intento ? 300 : 600);
      const abierta = await page.waitForSelector('#doctor-estado-password', { visible: true, timeout: 1500 }).then(() => true, () => false);
      if (abierta) break;
    }
    await sleep(400);
    await click(await at('#doctor-estado-password'), 'contrasena', 400);
    await type('clinica26', 45);
    await click(await at('#doctor-estado-save'), 'confirmar', 450);
    await sleep(vez === 1 ? 1600 : 1200);
  }
  mark('view', { view: 'Contrasena' });
  await click(await at('#doctor-change-password-btn'), 'cambiar contrasena', 600);
  await sleep(700);
  await click(await at('#doctor-password-current'), 'actual', 400);
  await type('clinica26', 40);
  await click(await at('#doctor-password-new'), 'nueva', 350);
  await type('Baronte2026', 40);
  await click(await at('#doctor-password-confirm'), 'confirmar', 350);
  await type('Baronte2026', 40);
  await click(await at('#doctor-password-save'), 'guardar', 450);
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
