// Fictional data only. Grow per endpoint as views need it.
const user = { id: 1, idUsuario: 1, nombre: 'Dra. Sofía Martínez', correo: 'demo@clinica.test', rol: 'Administrador' };
const today = '2026-10-18';
const names = ['Valeria Rodríguez', 'Carlos Méndez', 'Lucía Hernández', 'Andrés Flores', 'Camila Ortiz', 'Diego Castillo', 'Mariana López', 'José Ramírez', 'Daniela Cruz', 'Fernando Aguilar', 'Gabriela Pineda', 'Ricardo Vásquez'];
const horas = ['8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '13:00', '14:00', '14:30', '15:30'];
const estados = ['Confirmado', 'Confirmado', '', 'Confirmado', 'Reprogramado', 'Confirmado', '', 'No contesta', 'Confirmado', '', 'Confirmado', 'Cancelado'];
const tratamientos = ['Limpieza', 'Ortodoncia control', 'Resina 2 piezas', 'Extracción 38', 'Blanqueamiento dental', 'Endodoncia 46', 'Evaluación', 'Ortodoncia control', 'Corona 21', 'Limpieza dental', 'Profilaxis', 'Evaluación'];
const tel = i => `7${(100 + i * 37) % 900 + 100}-${(4000 + i * 731) % 9000 + 1000}`;
const agenda = names.map((n, i) => ({ idAgendaAP: 100 + i, nombreAP: n, horaAP: horas[i], fechaAP: today, contactoAP: tel(i), estadoAP: estados[i], comentarioAP: tratamientos[i], smsAP: i % 3 === 0 ? 1 : 0, llamadaAP: i % 4 === 1 ? 1 : 0, presenteAP: i >= 1 && i <= 5 ? 1 : 0 }));
const paciente = { idPaciente: 41, NombreP: 'Valeria Rodríguez', direccionP: 'Col. Escalón, San Salvador', telefonoP: '7200-5000', fechaRegistroP: '2025-03-14', estadoP: 1, fechaNacimientoP: '1994-06-21', sexoP: 'F', recomendadoP: 'Instagram', encargadoP: '', motivoConsultaP: 'Dolor en molar inferior y limpieza', ultimaVisitaP: '2026-10-11', alergiasP: 'Penicilina', notasObservacionP: 'Alérgica a la penicilina: no recetar amoxicilina.', fotoPrincipalId: 1,
  // Historia clínica, endodoncia y diagnóstico (ficticios) para que cada sección del expediente tenga contenido
  correoP: 'valeria.r@correo.test', duiP: '04567812-3', tipoTratamientoP: 'Odontologia', tipoMordidaP: 'Clase 1',
  historiaMedicaP: 'Hipertensión controlada. Alergia a la penicilina.', historiaOdontologicaP: 'Endodoncia en 36 (sep 2026). Sensibilidad al frío.',
  examenClinicoP: 'Caries en 26, fractura en 11', examenRadiologicoP: 'Panorámica y periapical: 38 retenido', examenComplementarioP: 'Cefalométrica',
  endodonciaP: 'Multirradicular', dienteP: '36', vitalidadP: 'No vital', percusionP: 'Positiva',
  medProvisional: 'Hidróxido de calcio', medTrabajoP: 'Longitud de trabajo: 21 mm',
  tratamientoP: 'Extracción del 38, resina en 26 y control de la endodoncia del 36.' };
// Firma y sello ficticios (SVG) para que las citas autorizadas no digan "No registrada"
const svgUrl = s => 'data:image/svg+xml;utf8,' + encodeURIComponent(s);
const firma = trazo => svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 60"><path d="${trazo}" fill="none" stroke="#1e3a8a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
const sello = nombre => svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g fill="none" stroke="#1d4ed8" stroke-width="3"><circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="40"/></g><text x="60" y="56" text-anchor="middle" font-family="Segoe UI" font-weight="700" font-size="11" fill="#1d4ed8">${nombre}</text><text x="60" y="72" text-anchor="middle" font-family="Segoe UI" font-size="9" fill="#1d4ed8">Odontología</text></svg>`);
const firmaSello = {
  1: { FirmaD: firma('M8 40 C 20 8, 30 52, 42 26 S 60 18, 66 38 C 72 54, 84 10, 96 30 S 120 44, 150 22'), SelloD: sello('Dra. S. Martínez') },
  2: { FirmaD: firma('M10 34 C 24 10, 36 50, 50 30 C 58 18, 64 46, 78 32 S 104 12, 116 38 C 124 50, 138 24, 152 30'), SelloD: sello('Dra. A. Hernández') } };
const cita = (idCita, fecha, ProcedimientoCP, valorCP, abonoCP, idDoctor, nombreDoctor) => ({ idCita, fechaCP: fecha + 'T12:00:00', ProcedimientoCP, valorCP, abonoCP, saldoCP: valorCP - abonoCP, idDoctor, nombreDoctor, estadoAutorizacionCP: 'Autorizada', ...firmaSello[idDoctor] });
const citas = [
  cita(9, '2026-10-11', 'Blanqueamiento dental', 200, 200, 1, 'Dra. Sofía Martínez'),
  cita(8, '2026-09-20', 'Endodoncia multirradicular pieza 36', 300, 150, 2, 'Dra. Andrea Hernández'),
  cita(7, '2026-08-30', 'Limpieza', 30, 30, 1, 'Dra. Sofía Martínez')];
// Indicación que dejó la doctora en la última cita: sale como burbuja en Agenda y como aviso al abrir el expediente
const notaProxima = { idNotaPC: 1, idPaciente: 41, fechaNotaPC: '2026-10-11', notaPC: 'Se le indicó una limpieza para la próxima cita', creadoPor: 'Dra. Sofía Martínez', vigente: true, cumplidaEnCita: null };
// Fotos y radiografías de Valeria: archivos en bragvideos/clinicaElectron/img, servidos por harness.js en /fotos/
const fotos = [['foto.jpg', '2025-03-14'], ['RX PERIAPICAL.jpg', '2026-09-20'], ['Radiografia.jpeg', '2026-08-02'], ['cefalometrica.jpg', '2026-08-02']].map(([f, fecha], i) => ({ idFotoPaciente: i + 1, pacienteId: 41, fechaFP: fecha + 'T00:00:00', rutaFP: '/fotos/' + encodeURIComponent(f) }));
const ALL = [11,12,13,14,15,16,17,18,21,22,23,24,25,26,27,28,31,32,33,34,35,36,37,38,41,42,43,44,45,46,47,48];
// Odontograma de Valeria por versión (5: 30 ago, 6: 20 sep, 7: 11 oct); cada versión suma tratamientos,
// para que el historial por fecha muestre cómo avanzó. Azul = hecho, rojo = pendiente.
function odonto(version = 7) {
  const piezas = {};
  const base = () => ({ superficies: { mesial: [], distal: [], vestibular: [], palatina: [], oclusal: [] }, pieza_completa: [], ppfIds: [], pprIds: [], pc: false, nota_input: '' });
  ALL.forEach(n => piezas[n] = base());
  const fill = (n, lados, id, color) => lados.forEach(l => piezas[n].superficies[l].push({ id, color, colorName: null, tipo: 'fill' }));
  fill(14, ['oclusal', 'mesial'], 'obturacion', '#2693ff');
  fill(15, ['oclusal'], 'obturacion', '#2693ff');
  fill(26, ['oclusal', 'distal'], 'cp', '#ff3b30');
  piezas[38].pieza_completa.push({ id: 'X', svg: 'x', color: '#ff3b30', colorName: 'rojo' });
  piezas[18].pieza_completa.push({ id: 'X', svg: 'x', color: '#2693ff', colorName: 'azul' });
  piezas[11].pieza_completa.push({ id: 'F', svg: 'fractura', color: '#ff9800', colorName: 'naranja' });
  if (version < 6) fill(36, ['oclusal'], 'cp', '#ff3b30');
  else piezas[36].pieza_completa.push({ id: 'E', svg: 'triangulo', color: '#2693ff', colorName: 'azul' }); // endodoncia multirradicular
  if (version >= 6) fill(37, ['oclusal', 'mesial', 'distal'], 'obturacion', '#2693ff');
  if (version >= 7) { fill(24, ['vestibular'], 'sellante', '#16a34a'); piezas[21].pieza_completa.push({ id: 'C', svg: 'corona', color: '#2693ff', colorName: 'azul' }); }
  // Lo hecho lleva la marca "Realizado" (círculo verde con ✓) y pasa a "Ya realizados" en el resumen;
  // la caries del 26, la extracción del 38 y la fractura del 11 quedan pendientes
  const hechas = [14, 15, 18, ...(version >= 6 ? [36, 37] : []), ...(version >= 7 ? [21, 24] : [])];
  hechas.forEach(n => piezas[n].pieza_completa.push({ id: 'RL', svg: 'realizado', color: '#16a34a', colorName: 'verde' }));
  return { piezas };
}
const ok = data => ({ ok: true, data });
const sinAcentos = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const pacientes = [{ idPaciente: 41, NombreP: paciente.NombreP, telefonoP: paciente.telefonoP }, { idPaciente: 52, NombreP: 'Roberto Salazar', telefonoP: '7611-8420' }, { idPaciente: 53, NombreP: 'Roberta Campos', telefonoP: '7702-9415' }, { idPaciente: 504, NombreP: 'Fernanda Ruiz', telefonoP: tel(44) }];

// Agenda que guarda cambios (crear, editar, borrar) por fecha, para el video clinicaElectron-Agenda.
// Hoy (reloj de la máquina, el mismo que usa la app) trae las 12 citas; cualquier otro día, 3.
const dias = {};
const otroDia = [['Patricia Navarro', '9:00', 'Confirmado', 'Ortodoncia control'], ['Jorge Alvarado', '10:30', '', 'Evaluación'], ['Sandra Quintanilla', '14:00', 'Confirmado', 'Profilaxis']];
const dia = f => dias[f] ??= f === haceDias(-1) ? filasManana(f) : f === new Date().toLocaleDateString('en-CA')
  ? agenda.map(a => ({ ...a, fechaAP: f, notasProximaCita: a.nombreAP === paciente.NombreP ? [notaProxima] : [] }))
  : otroDia.map(([n, h, e, c], i) => ({ idAgendaAP: 400 + Object.keys(dias).length * 10 + i, nombreAP: n, horaAP: h, fechaAP: f, contactoAP: tel(i + 30), estadoAP: e, comentarioAP: c, smsAP: 0, llamadaAP: 0, presenteAP: 0 }));
const CAMPOS = { nombre: 'nombreAP', hora: 'horaAP', fecha: 'fechaAP', contacto: 'contactoAP', estado: 'estadoAP', comentario: 'comentarioAP', sms: 'smsAP', llamada: 'llamadaAP', presente: 'presenteAP' };
const aFila = (b, fila) => { for (const [k, c] of Object.entries(CAMPOS)) if (b[k] !== undefined) fila[c] = b[k]; return fila; };
let ultimoId = 900;
const notasDia = [];
// Mes completo para la vista Mes y los reportes: de lunes a sábado, 5 a 14 citas por día (fijas por
// fecha); los días ya abiertos en la agenda salen con sus cambios.
const iso = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
function delMes(f) {
  const [y, m] = f.split('-').map(Number), filas = [];
  for (let d = 1; d <= new Date(y, m, 0).getDate(); d++) {
    if (new Date(y, m - 1, d).getDay() === 0) continue;
    const fecha = iso(y, m, d);
    filas.push(...(dias[fecha] || Array.from({ length: 5 + (d * 7) % 10 }, (_, i) => ({ ...agenda[(d + i) % 12], idAgendaAP: 1000 + d * 20 + i, fechaAP: fecha }))));
  }
  return filas;
}
function agendaApi(method, p, q, body) {
  const b = body ? JSON.parse(body) : {};
  if (p === '/api/agenda/mes') return ok(delMes(q.get('fecha')));
  if (p === '/api/agenda/reporte') {
    const [desde, hasta] = [q.get('desde'), q.get('hasta')];
    const filas = delMes(desde).filter(a => a.fechaAP >= desde && a.fechaAP <= hasta);
    const ia = filas.filter((_, i) => i % 9 === 0).map((a, i) => ({ fecha: a.fechaAP, operacion: ['create_appointment', 'confirm_appointment', 'reschedule_appointment'][i % 3] }));
    return { ok: true, ia, data: filas.map(a => ({ fecha: a.fechaAP, estado: a.estadoAP, presente: a.presenteAP, registrado: !/Gabriela|José/.test(a.nombreAP), nombre: a.nombreAP, contacto: a.contactoAP })) };
  }
  if (p === '/api/agenda/precheck-registro') return { ok: true, alertRequired: false };
  // Tope de citas por hora (Agenda-Movil v3): apagado (0) salvo que record.js ponga mocks.topePorHora
  if (p === '/api/agenda/ocupacion-hora') {
    const h = parseInt(q.get('hora'), 10), sin = +q.get('excluirId') || 0;
    const ocupadas = dia(q.get('fecha')).filter(a => parseInt(a.horaAP, 10) === h && a.estadoAP !== 'Cancelado' && a.idAgendaAP !== sin).length;
    return { ok: true, ocupadas, hourlyCap: mocks.topePorHora || 0 };
  }
  // Notas del día ("No estará la doctora, no agendar"), guardadas por fecha
  if (p === '/api/agenda/notas' && method === 'GET') return ok(notasDia.filter(n => n.fechaNotaAD >= q.get('desde') && n.fechaNotaAD <= q.get('hasta')));
  if (p === '/api/agenda/notas' && method === 'POST') { notasDia.push({ idNotaAD: notasDia.length + 1, fechaNotaAD: b.fecha, notaAD: b.nota, creadoPor: user.nombre, creadoPorUsuarioId: user.idUsuario }); return { ok: true }; }
  { const n = p.match(/^\/api\/agenda\/notas\/(\d+)$/); if (n) { const i = notasDia.findIndex(x => x.idNotaAD === +n[1]); if (method === 'DELETE') notasDia.splice(i, 1); else if (i >= 0) notasDia[i].notaAD = b.nota; return { ok: true }; } }
  if (p === '/api/agenda' && method === 'GET') return ok(q.get('fecha') ? dia(q.get('fecha')) : agenda);
  if (p === '/api/agenda' && method === 'POST') { const fila = aFila(b, { idAgendaAP: ++ultimoId }); dia(b.fecha).push(fila); return { ok: true, idAgendaAP: fila.idAgendaAP }; }
  const m = p.match(/^\/api\/agenda\/(\d+)$/);
  if (!m) return undefined;
  const id = +m[1], fila = Object.values(dias).flat().find(a => a.idAgendaAP === id);
  if (method === 'GET') return ok(fila);
  if (method === 'PUT') { if (b.comentario !== undefined) syncTratamiento(id, String(b.comentario).trim() || null); return ok(aFila(b, fila)); }
  if (method === 'DELETE') { for (const f in dias) dias[f] = dias[f].filter(a => a.idAgendaAP !== id); return { ok: true }; }
}
function mocks(method, p, q, body) {
  if (p === '/health') return { ok: true };
  if (p === '/api/auth/login') { const c = body ? JSON.parse(body).correo : ''; sesion = usuarios.find(u => u.correo === c) || null; return { ok: true, token: 'demo', usuario: sesion || user }; }
  if (p.startsWith('/api/auth/registro-oculto') || p === '/api/auth/change-password') return registroApi(method, p, body);
  // Ajustes > Usuarios (desde nov 2026 el registro es solo del Administrador con sesión): lista, catálogos y crear
  if (p === '/api/auth/usuarios/catalogos') return registroApi('GET', p);
  if (p === '/api/auth/usuarios') return method === 'POST' ? registroApi('POST', p, body) : ok([...USUARIOS_CLINICA, ...usuarios].map(u => ({ nombre: u.nombre, correo: u.correo, rol: u.rol })));
  if (p === '/api/app-config/public') return ok({ modoVenta: false });
  if (p === '/api/licencia/estado') return ok({ startup: { ok: true }, usage: { ok: true }, codeSource: 'db' });
  if (p === '/api/seguridad-protocolo') return ok({ activo: false });
  if (p.startsWith('/api/mensajes-view') || p.startsWith('/api/agenda')) avanzarRecordatorios();
  if (p.startsWith('/api/mensajes-view/reminder')) { const r = recordatoriosApi(method, p, q, body); if (r !== undefined) return r; }
  if (p.startsWith('/api/agenda')) { const r = agendaApi(method, p, q, body); if (r !== undefined) return r; }
  if (p === '/api/agenda') return ok(agenda);
  if (p === '/api/paciente/41') return ok(paciente);
  if (p === '/api/paciente/41/citas') return ok([...citas, ...citasAndrea().filter(c => c.paciente === paciente.NombreP)]);
  { const a = p.match(/^\/api\/paciente\/cita\/(\d+)\/autorizar$/); if (a) { const c = pendientes.find(x => x.idCita === +a[1]); if (c) c.autorizada = true; return { ok: true }; } }
  if (p === '/api/odontograma/ultimo/41') return ok({ idOdontograma: 7, Odontograma: JSON.stringify(odonto(7)) });
  if (p === '/api/odontograma/historial/41') return ok([['2026-10-11', 7], ['2026-09-20', 6], ['2026-08-30', 5]].map(([f, id]) => ({ idOdontograma: id, fechaO: f + 'T00:00:00', fecha: f })));
  { const v = p.match(/^\/api\/odontograma\/version\/(\d+)$/); if (v) return ok({ idOdontograma: +v[1], Odontograma: JSON.stringify(odonto(+v[1])) }); }
  if (p === '/api/paciente/41/notas-proxima-cita') return ok([notaProxima]);
  if (p === '/api/foto-paciente/41') return ok(fotos);
  if (p === '/api/paciente/search') return ok(pacientes.filter(x => sinAcentos(x.NombreP).includes(sinAcentos(q.get('q') || ''))));
  if (p.startsWith('/api/doctor')) { const r = doctorApi(method, p, q, body); if (r !== undefined) return r; }
  if (p.startsWith('/api/cola')) return colaApi(method, p, body);
  if (p.startsWith('/api/servicio') && p !== '/api/servicio/search') { const r = servicioApi(method, p, body); if (r !== undefined) return r; }
  if (p === '/api/servicio/search') return ok(servicios.filter(s => sinAcentos(s.nombreS).includes(sinAcentos(q.get('q') || ''))));
  if (p.startsWith('/api/cuenta') && !p.startsWith('/api/cuenta/descuento')) { const r = cuentaApi(method, p, q, body); if (r !== undefined) return r; }
  if (p === '/api/cuenta/descuento') return ok([]);
  const m = p.match(/^\/api\/mensajes-view\/conversations\/(\d+)\/(messages|response-queue)$/);
  if (m) return m[2] === 'messages' ? { ok: true, conversation: { ...convs.find(c => c.id === +m[1]), canal: 'whatsapp_web' }, messages: chats[m[1]] || [], patientLink: (c => c?.reminderPatient ? { patientName: c.reminderPatient, phone: c.phone.slice(3), treatmentType: 'Odontologia' } : null)(convs.find(c => c.id === +m[1])) } : { ok: true, queue: [] };
  if (p === '/api/mensajes-view/conversations') return { ok: true, conversations: convs };
  if (p === '/api/mensajes-view/whatsapp/status') return { ok: true, status: { status: 'connected' } };
  if (p === '/api/mensajes-view/response-queue') return { ok: true, queue: [] };
  if (p === '/api/mensajes-view/patient-identities') return { ok: true, identities: [], items: [] };
  if (p === '/api/mensajes-view/automation-settings') return { ok: true, settings: { enabled: true } };
  if (p === '/api/mensajes-oficial/status') return { ok: true, status: { connected: false } };
  if (p.startsWith('/api/paciente/monitor-seguimiento')) return monitorApi(method, p, q, body);
  if (p.startsWith('/api/inventario')) { const r = inventarioApi(method, p, body); if (r !== undefined) return r; }
  return undefined;
}
// Monitor de Seguimiento que guarda SMS, Llamada y comentario, para el video clinicaElectron-Seguimiento-Movil.
// La última visita se cuenta hacia atrás desde hoy (reloj de la máquina), así los segmentos no cambian al
// volver a grabar. Fernanda Ruiz es la del video: ortodoncia, 3 meses sin venir y sin contactar.
const haceDias = d => { const f = new Date(); f.setDate(f.getDate() - d); return f.toLocaleDateString('en-CA'); };
const MONITOR = [ // nombre, tratamiento, días desde la última visita, activo, sms, llamada, comentario
  ['Alejandra Soto', 'Ortodoncia', 205, 1, 0, 1, ''], ['Mauricio Linares', 'Odontologia', 160, 1, 1, 0, ''],
  ['Héctor Guevara', 'Odontologia', 140, 0, 0, 0, ''], ['Beatriz Zelaya', 'Odontologia', 112, 1, 1, 1, 'Se mudó a Santa Ana; avisa cuando pueda venir'],
  ['Fernanda Ruiz', 'Ortodoncia', 98, 1, 0, 0, ''], ['Óscar Palacios', 'Odontologia', 83, 1, 0, 1, ''],
  ['Rocío Henríquez', 'Odontologia', 75, 1, 0, 0, ''], ['Miguel Ángel Rivas', 'Ortodoncia', 66, 1, 1, 0, 'Pidió que le escriban, no contesta llamadas'],
  ['Sandra Quintanilla', 'Odontologia', 52, 1, 1, 1, ''], ['Jorge Alvarado', 'Odontologia', 45, 1, 0, 1, ''],
  ['Patricia Navarro', 'Ortodoncia', 38, 1, 1, 0, ''], ['Kevin Mejía', 'Odontologia', 34, 1, 0, 0, ''],
  ['Lucía Hernández', 'Odontologia', 20, 1, 0, 0, ''], ['Carlos Méndez', 'Ortodoncia', 12, 1, 0, 0, ''],
  ['Valeria Rodríguez', 'Odontologia', 9, 1, 0, 0, ''],
].map(([NombreP, tipoTratamientoP, dias, activo, sms, llamada, comentario], i) => ({ idPaciente: 500 + i, NombreP, telefonoP: tel(i + 40), ultima: haceDias(dias), tipoTratamientoP, activo, contacto: { sms, llamada, comentario, fechaContacto: haceDias(2), contactoPor: 'Recepción', contactoEn: haceDias(2) + ' 10:15' } }));
const CANCELADOS = [['Natalia Portillo', 'Odontologia', 5], ['Ernesto Duarte', 'Ortodoncia', 12]].map(([NombreP, tipoTratamientoP, d], i) => ({ idPaciente: 540 + i, NombreP, telefonoP: tel(i + 60), tipoTratamientoP, activo: 1, fechaCancelacion: haceDias(d), contacto: { sms: 0, llamada: 0, comentario: '' } }));
// Meses por aniversario vencido estricto (como el SP): la fecha de corte debe pasar el aniversario mensual
const mesesAusencia = (ultima, corte) => {
  const [y, m, d] = ultima.split('-').map(Number);
  let n = 0;
  while (new Date(y, m - 1 + n + 1, d).toLocaleDateString('en-CA') < corte) n++;
  return n;
};
const segmentoDe = n => n >= 3 ? 'm3' : n === 2 ? 'm2' : n === 1 ? 'retrasado' : 'al_dia';
// Próxima cita como el backend: en la agenda por nombre, no cancelada y futura.
// ponytail: desde mañana (hoy no cuenta aunque la hora siga pendiente); en el video la cita es para mañana.
// Los días que la agenda aún no abrió traen sus 3 citas fijas (otroDia).
const proximaCita = nombre => {
  for (let k = 1; k <= 60; k++) {
    const f = haceDias(-k), filas = dias[f] || otroDia.map(([n, h, e]) => ({ nombreAP: n, horaAP: h, estadoAP: e }));
    const a = filas.find(x => sinAcentos(x.nombreAP || '') === sinAcentos(nombre) && !/^cancelad/i.test(x.estadoAP || ''));
    if (a) return { fechaAP: f, horaAP: a.horaAP, estadoAP: a.estadoAP || 'Pendiente', contactoAP: a.contactoAP || '' };
  }
  return null;
};
function monitorApi(method, p, q, body) {
  const todos = [...MONITOR, ...CANCELADOS], porId = id => todos.find(r => r.idPaciente === +id) || {};
  if (p.endsWith('/contacto') && method === 'PUT') {
    const b = JSON.parse(body || '{}'), x = porId(b.idPaciente);
    if (!x.contacto) return { ok: false, message: 'Paciente no encontrado' };
    x.contacto = { sms: b.sms ? 1 : 0, llamada: b.llamada ? 1 : 0, comentario: String(b.comentario ?? x.contacto.comentario).trim(), fechaContacto: haceDias(0), contactoPor: user.nombre, contactoEn: haceDias(0) + ' ' + new Date().toTimeString().slice(0, 5) };
    return ok(x.contacto);
  }
  if (p.endsWith('/proximas-citas')) return ok(Object.fromEntries((q.get('ids') || '').split(',').map(Number).map(id => [id, (proximaCita(porId(id).NombreP || '') || {}).fechaAP || null])));
  if (p.endsWith('/proxima-cita')) return ok(proximaCita(porId(q.get('idPaciente')).NombreP || ''));
  const corte = q.get('fechaCorte') || haceDias(0), seg = q.get('segmento') || 'all', est = q.get('estado') || 'all', trat = q.get('tratamiento') || 'all';
  const busca = sinAcentos(q.get('q') || ''), conProxima = q.get('proximaCita') === '1', pf = conProxima ? q.get('proximaFiltro') || 'all' : 'all';
  const fila = x => {
    const n = x.fechaCancelacion ? 0 : mesesAusencia(x.ultima, corte);
    const r = { idPaciente: x.idPaciente, NombreP: x.NombreP, telefonoP: x.telefonoP, ultimaVisitaP: x.ultima || null, fechaCancelacion: x.fechaCancelacion || null, mesesAusencia: n, segmentoKey: x.fechaCancelacion ? 'cancelados' : segmentoDe(n), estadoKey: x.activo ? 'activo' : 'inactivo', tipoTratamientoP: x.tipoTratamientoP, ...x.contacto };
    if (conProxima) r.proximaCita = (proximaCita(x.NombreP) || {}).fechaAP || null;
    return r;
  };
  const digitos = busca.replace(/\D/g, '');
  const pasa = r => (est === 'all' || r.estadoKey === est) && (trat === 'all' || sinAcentos(r.tipoTratamientoP) === trat)
    && (!busca || sinAcentos(r.NombreP).includes(busca) || (digitos && r.telefonoP.replace(/\D/g, '').includes(digitos)))
    && (pf === 'all' || (pf === 'con') === !!r.proximaCita);
  // con una fecha de corte anterior, quien aún no había venido por última vez no sale en la lista
  const base = MONITOR.filter(x => x.ultima <= corte).map(fila).filter(pasa).sort((a, b) => b.mesesAusencia - a.mesesAusencia || a.ultimaVisitaP.localeCompare(b.ultimaVisitaP));
  const cancelados = CANCELADOS.filter(x => x.fechaCancelacion <= corte).map(fila).filter(pasa);
  const rows = seg === 'cancelados' ? cancelados : seg === 'all' ? base : base.filter(r => r.segmentoKey === seg);
  const cuenta = k => base.filter(r => r.segmentoKey === k).length;
  const d = { rows, totales: { total: rows.length, retrasado: cuenta('retrasado'), m2: cuenta('m2'), m3: cuenta('m3'), cancelados: cancelados.length }, pagination: { page: 1, pageSize: +(q.get('pageSize') || 25), total: rows.length, totalPages: 1, from: rows.length ? 1 : 0, to: rows.length } };
  return { ok: true, data: d, ...d };
}
// Inventario que guarda cambios (catálogo y pedidos), para el video clinicaElectron-Inventario-Movil.
// Cada variante es su propio artículo (resinas por tono, arcos superior/inferior, ligas por color), como en la app.
const inventario = [
  ['Resina fluida A1', 'Odontologia', 'Jeringa'], ['Resina fluida A2', 'Odontologia', 'Jeringa'], ['Resina fluida A3', 'Odontologia', 'Jeringa'],
  ['Ácido grabador 37%', 'Odontologia', 'Jeringa'], ['Adhesivo universal', 'Odontologia', 'Frasco'], ['Anestesia lidocaína 2%', 'Odontologia', 'Caja'],
  ['Agujas cortas 30G', 'Odontologia', 'Caja'], ['Ionómero de vidrio', 'Odontologia', 'Frasco'], ['Rollos de algodón', 'Odontologia', 'Bolsa'],
  ['Eyectores de saliva', 'Odontologia', 'Bolsa'], ['Guantes de nitrilo M', 'Odontologia', 'Caja'], ['Mascarillas', 'Odontologia', 'Caja'],
  ['Brackets metálicos Roth', 'Ortodoncia', 'Paquete'], ['Tubos molares', 'Ortodoncia', 'Paquete'], ['Arco NiTi .014 Superior', 'Ortodoncia', 'Paquete'],
  ['Arco NiTi .014 Inferior', 'Ortodoncia', 'Paquete'], ['Arco 16x22 Acero Superior', 'Ortodoncia', 'Paquete'], ['Arco 16x22 Acero Inferior', 'Ortodoncia', 'Paquete'],
  ['Ligas grises', 'Ortodoncia', 'Bolsa'], ['Ligas transparentes', 'Ortodoncia', 'Bolsa'], ['Ligas azules', 'Ortodoncia', 'Bolsa'], ['Cera de ortodoncia', 'Ortodoncia', 'Caja'],
  ['Espejo bucal #5', 'Instrumento', 'Unidad'], ['Explorador doble', 'Instrumento', 'Unidad'], ['Pinza de algodón', 'Instrumento', 'Unidad'],
  ['Cucharilla de dentina', 'Instrumento', 'Unidad'], ['Fórceps 150', 'Instrumento', 'Unidad'],
].map(([nombre, categoria, unidad], i) => ({ idArticulo: i + 1, nombre, categoria, unidad }));
const renglon = (nombre, cantidad, nota = '') => { const a = inventario.find(x => x.nombre === nombre); return { idArticulo: a.idArticulo, categoria: a.categoria, descripcion: a.nombre, cantidad, unidad: a.unidad, nota }; };
const pedidos = [ // los anteriores; el del video es el #15
  { idPedido: 12, estado: 'Generado', nota: '', creadoEn: haceDias(16) + ' 09:10:00', generadoEn: haceDias(16) + ' 09:24:00', creadoPor: 'Recepción', generadoPor: 'Recepción', renglones: [renglon('Guantes de nitrilo M', 4), renglon('Mascarillas', 3), renglon('Rollos de algodón', 2)] },
  { idPedido: 13, estado: 'Generado', nota: 'Entregar el lunes', creadoEn: haceDias(9) + ' 16:02:00', generadoEn: haceDias(9) + ' 16:15:00', creadoPor: 'Dra. Sofía Martínez', generadoPor: 'Dra. Sofía Martínez', renglones: [renglon('Anestesia lidocaína 2%', 2), renglon('Agujas cortas 30G', 2), renglon('Brackets metálicos Roth', 1)] },
  { idPedido: 14, estado: 'Borrador', nota: '', creadoEn: haceDias(3) + ' 11:40:00', generadoEn: null, creadoPor: 'Recepción', generadoPor: null, renglones: [renglon('Espejo bucal #5', 5)] },
];
const resumenPedido = p => ({ ...p, totalRenglones: p.renglones.length, renglones: undefined });
// borradores primero, luego los más nuevos (como el SP)
const listaPedidos = () => [...pedidos].sort((a, b) => (a.estado === 'Borrador' ? 0 : 1) - (b.estado === 'Borrador' ? 0 : 1) || b.idPedido - a.idPedido).map(resumenPedido);
function inventarioApi(method, p, body) {
  const b = body ? JSON.parse(body) : {}, ahora = () => haceDias(0) + ' ' + new Date().toTimeString().slice(0, 8);
  if (p === '/api/inventario/articulos' && method === 'GET') return ok(inventario.filter(a => a.activo !== 0));
  if (p === '/api/inventario/articulos' && method === 'POST') {
    if (inventario.some(a => a.activo !== 0 && a.categoria === b.categoria && sinAcentos(a.nombre) === sinAcentos(b.nombre || ''))) return { ok: false, message: 'Ya existe un artículo con ese nombre en la categoría' };
    const a = { idArticulo: Math.max(...inventario.map(x => x.idArticulo)) + 1, nombre: b.nombre, categoria: b.categoria, unidad: b.unidad || '' };
    inventario.push(a); inventario.sort((x, y) => x.categoria.localeCompare(y.categoria) || x.nombre.localeCompare(y.nombre)); return { ok: true, idArticulo: a.idArticulo, data: a };
  }
  let m = p.match(/^\/api\/inventario\/articulos\/(\d+)$/);
  if (m) { const a = inventario.find(x => x.idArticulo === +m[1]); if (!a) return { ok: false, message: 'Artículo no encontrado' }; if (method === 'DELETE') a.activo = 0; else Object.assign(a, { nombre: b.nombre, categoria: b.categoria, unidad: b.unidad }); return ok(a); }
  if (p === '/api/inventario/pedidos' && method === 'GET') return ok(listaPedidos());
  const guardar = x => {
    if (b.generar && !(b.renglones || []).length) return { ok: false, message: 'El pedido no tiene renglones' };
    Object.assign(x, { nota: b.nota || '', renglones: (b.renglones || []).map(r => ({ ...r })) });
    if (b.generar && x.estado === 'Borrador') Object.assign(x, { estado: 'Generado', generadoEn: ahora(), generadoPor: user.nombre });
    return { ok: true, idPedido: x.idPedido, data: x };
  };
  if (p === '/api/inventario/pedidos' && method === 'POST') { const x = { idPedido: Math.max(...pedidos.map(y => y.idPedido)) + 1, estado: 'Borrador', creadoEn: ahora(), creadoPor: user.nombre, generadoEn: null, generadoPor: null }; pedidos.push(x); return guardar(x); }
  m = p.match(/^\/api\/inventario\/pedidos\/(\d+)$/);
  if (m) {
    const x = pedidos.find(y => y.idPedido === +m[1]);
    if (!x) return { ok: false, message: 'Pedido no encontrado' };
    if (method === 'GET') return ok(x);
    if (method === 'PUT') return guardar(x);
    if (method === 'DELETE') { pedidos.splice(pedidos.indexOf(x), 1); return { ok: true }; }
  }
  return undefined;
}
const at = (h, mi) => `2026-10-18T${String(h).padStart(2, '0')}:${String(mi).padStart(2, '0')}:00-06:00`;
const convs = [
  { id: 1, phone: '50372005000', waDisplayName: 'Valeria Rodríguez', linkedPatientName: 'Valeria Rodríguez', attentionMode: 'assistant', unreadCount: 0, lastMessageAt: at(9, 42), updatedAt: at(9, 42) },
  { id: 2, phone: '50376118420', waDisplayName: 'Roberto Salazar', attentionMode: 'assistant', unreadCount: 2, lastMessageAt: at(9, 31), updatedAt: at(9, 31) },
  { id: 3, phone: '50378330915', waDisplayName: 'Ana Beltrán', attentionMode: 'review_required', humanReviewReason: 'Pregunta por precio de ortodoncia', unreadCount: 1, lastMessageAt: at(9, 12), updatedAt: at(9, 12) },
  { id: 4, phone: '50370294471', waDisplayName: 'Luis Campos', attentionMode: 'manual', unreadCount: 0, lastMessageAt: at(8, 50), updatedAt: at(8, 50) },
  { id: 5, phone: '50375560388', waDisplayName: 'Karla Mejía', attentionMode: 'assistant', unreadCount: 0, lastMessageAt: at(8, 15), updatedAt: at(8, 15) }];
const msg = (id, dir, author, content, h, mi) => ({ id, direction: dir, author, content, messageAt: at(h, mi), deliveryStatus: dir === 'outgoing' ? 'read' : 'received' });
const chats = { 1: [
  msg(1, 'incoming', 'Valeria', 'Hola, buenos días. ¿Tienen espacio mañana para limpieza?', 9, 38),
  msg(2, 'outgoing', 'Asistente IA', '¡Buenos días, Valeria! Mañana lunes 19 tenemos disponible a las 9:30 am o a las 2:00 pm. ¿Cuál le queda mejor?', 9, 38),
  msg(3, 'incoming', 'Valeria', 'A las 2 por favor', 9, 40),
  msg(4, 'outgoing', 'Asistente IA', 'Listo ✅ Quedó agendada su limpieza dental para el lunes 19 de octubre a las 2:00 pm con la Dra. Sofía Martínez. Le enviaremos un recordatorio un día antes.', 9, 41),
  msg(5, 'incoming', 'Valeria', '¡Gracias! 🙌', 9, 42)] };
// Recordatorios que se envían de verdad en la API simulada, para el video clinicaElectron-Recordatorios-Movil.
// Mañana hay 8 citas (Gabriela y Tomás Romero comparten número: un solo mensaje). El lote "envía" uno cada 0.9 s
// (en la app son 20–45 s; el video lo acelera) y crea su chat. Al terminar, contestan: Patricia, Sandra, Kevin y
// Rocío confirman y Jorge cancela; la IA responde y la cita cambia en la agenda (Confirmado / Cancelado), como hace
// aiAppointmentAction.service.js (solo si estaba vacía o Pendiente). Óscar y los Romero no contestan.
const MANANA = [ // nombre, hora, tratamiento, teléfono
  ['Kevin Mejía', '8:00', 'Limpieza dental', '7311-4820'], ['Rocío Henríquez', '8:30', 'Resina 2 piezas', '7102-2626'],
  ['Patricia Navarro', '9:00', 'Ortodoncia control', '7410-8930'], ['Jorge Alvarado', '10:30', 'Evaluación', '7447-9661'],
  ['Óscar Palacios', '11:00', 'Extracción simple', '7965-1895'], ['Sandra Quintanilla', '14:00', 'Profilaxis', '7484-1392'],
  ['Gabriela Romero', '15:00', 'Limpieza dental', '7633-0518'], ['Tomás Romero', '15:00', 'Evaluación', '7633-0518'],
];
const filasManana = f => MANANA.map(([n, h, c, t], i) => ({ idAgendaAP: 700 + i, nombreAP: n, horaAP: h, fechaAP: f, contactoAP: t, estadoAP: '', comentarioAP: c, smsAP: 0, llamadaAP: 0, presenteAP: 0 }));
const RESPUESTAS = { // quién contesta, qué dice, cuántos segundos después de terminar el lote y qué hace la IA
  'Patricia Navarro': ['Sí, ahí estaré 🙌', 2.0, 'Confirmado'], 'Jorge Alvarado': ['No voy a poder ir, me salió un compromiso', 3.0, 'Cancelado'],
  'Sandra Quintanilla': ['Confirmo, gracias', 4.0, 'Confirmado'], 'Kevin Mejía': ['Sí', 4.8, 'Confirmado'], 'Rocío Henríquez': ['Ahí estaré 👍', 5.6, 'Confirmado'],
};
const hora12 = h => { const [H, M] = h.split(':').map(Number); return `${H % 12 || 12}:${String(M).padStart(2, '0')} ${H < 12 ? 'AM' : 'PM'}`; };
const unirNombres = l => l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l[l.length - 1] : l[0] || '';
const soloDigitos = s => String(s || '').replace(/\D/g, '');
let lote = null; // el último lote: { id, items, template, date, inicio, fin }
const enviados = new Map(); // idAgendaAP -> 'sent'
const ahoraIso = () => new Date().toISOString();
const chatDe = (nombre, telefono) => {
  let c = convs.find(x => x.phone === '503' + soloDigitos(telefono));
  if (!c) { c = { id: 100 + convs.length, phone: '503' + soloDigitos(telefono), waDisplayName: nombre, linkedPatientName: nombre, reminderPatient: nombre, attentionMode: 'assistant', unreadCount: 0, lastMessageAt: ahoraIso(), updatedAt: ahoraIso() }; convs.unshift(c); chats[c.id] = []; }
  return c;
};
const escribir = (c, direction, author, content) => {
  chats[c.id].push({ id: Date.now() + Math.random(), direction, author, content, messageAt: ahoraIso(), deliveryStatus: direction === 'outgoing' ? 'delivered' : 'received' });
  Object.assign(c, { lastMessageAt: ahoraIso(), updatedAt: ahoraIso() });
  if (direction === 'incoming') c.unreadCount++;
  convs.sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt));
};
// Avanza el lote y las respuestas según el reloj; se llama en cada consulta de Mensajes o de la Agenda
function avanzarRecordatorios() {
  if (!lote?.inicio) return;
  const t = (Date.now() - lote.inicio) / 1000;
  lote.items.forEach((it, k) => {
    if (it.status === 'sent' || t < (k + 1) * 0.9) return;
    it.status = 'sent'; enviados.set(it.appointmentId, 'sent');
    if (it.groupSize > 1 && lote.items.slice(0, k).some(x => x.phone === it.phone)) return; // un solo mensaje por número
    const v = it.groupValues || { nombre: it.patientName, hora: hora12(it.time), tratamiento: it.treatment };
    escribir(chatDe(v.nombre, it.phone), 'outgoing', 'Recordatorio', lote.template.replace(/{{\s*([^}]+)\s*}}/g, (_, k2) => ({ fecha: lote.date, ...v })[k2.trim()] ?? ''));
  });
  if (!lote.fin && lote.items.every(x => x.status === 'sent')) lote.fin = Date.now();
  if (!lote.fin) return;
  const tf = (Date.now() - lote.fin) / 1000;
  for (const it of lote.items) {
    const r = RESPUESTAS[it.patientName];
    if (!r || it.respondio || tf < r[1]) continue;
    it.respondio = true;
    const c = chatDe(it.patientName, it.phone);
    escribir(c, 'incoming', it.patientName.split(' ')[0], r[0]);
    it.iaEn = r[1] + 1.4;
  }
  for (const it of lote.items) {
    if (!it.respondio || it.iaRespondio || tf < it.iaEn) continue;
    it.iaRespondio = true;
    const r = RESPUESTAS[it.patientName], nombre = it.patientName.split(' ')[0], c = chatDe(it.patientName, it.phone);
    escribir(c, 'outgoing', 'Asistente IA', r[2] === 'Confirmado'
      ? `¡Gracias, ${nombre}! Su cita de mañana a las ${hora12(it.time)} quedó confirmada. Le esperamos 😊`
      : `Entendido, ${nombre}. Su cita de mañana quedó cancelada. Cuando guste reprogramar, escríbanos y con gusto le ayudamos.`);
    const fila = (dias[lote.date] || []).find(a => a.idAgendaAP === it.appointmentId);
    if (fila && /^(|pendiente)$/i.test(String(fila.estadoAP || '').trim())) fila.estadoAP = r[2];
  }
}
function recordatoriosApi(method, p, q, body) {
  const b = body ? JSON.parse(body) : {};
  if (p === '/api/mensajes-view/reminder-settings') return { ok: true, settings: { template: 'Hola {{nombre}} 😊, le recordamos su cita de mañana a las {{hora}} por {{tratamiento}}. ¿Nos confirma su asistencia?', minDelaySeconds: 20, maxDelaySeconds: 45 } };
  if (p === '/api/mensajes-view/reminders/candidates') {
    const f = q.get('date'), filas = dia(f).filter(a => !/^cancelad/i.test(a.estadoAP || ''));
    const candidates = filas.map(a => ({ appointmentId: a.idAgendaAP, patientName: a.nombreAP, phone: soloDigitos(a.contactoAP), time: a.horaAP, treatment: a.comentarioAP, status: a.estadoAP || 'Pendiente', date: f, registered: true, reminderStatus: enviados.get(a.idAgendaAP) || 'pending' }));
    const porTel = new Map(); candidates.forEach(x => porTel.set(x.phone, [...(porTel.get(x.phone) || []), x]));
    for (const g of porTel.values()) if (g.length > 1) {
      const misma = (vals, pick) => new Set(vals).size === 1 ? vals[0] : unirNombres(g.map((x, i) => `${vals[i]} (${x.patientName.split(' ')[0]})`));
      const groupValues = { nombre: unirNombres(g.map(x => x.patientName)), hora: misma(g.map(x => hora12(x.time))), tratamiento: misma(g.map(x => x.treatment)) };
      g.forEach(x => Object.assign(x, { groupSize: g.length, groupValues }));
    }
    const summary = candidates.reduce((s, x) => (s[x.reminderStatus] = (s[x.reminderStatus] || 0) + 1, s), {});
    return { ok: true, date: f, candidates, summary };
  }
  if (p === '/api/mensajes-view/reminders' && method === 'POST') { lote = { id: (lote?.id || 30) + 1, items: b.items.map(x => ({ ...x, status: 'pending' })), template: b.template, date: b.date }; return { ok: true, batch: { id: lote.id } }; }
  const m = p.match(/^\/api\/mensajes-view\/reminders\/(\d+)(?:\/(start|cancel))?$/);
  if (m && lote && +m[1] === lote.id) {
    if (m[2] === 'start') { lote.inicio = Date.now(); return { ok: true, connectionError: false }; }
    avanzarRecordatorios();
    const n = s => lote.items.filter(x => x.status === s).length;
    return { ok: true, batch: { id: lote.id, sentCount: n('sent'), failedCount: 0, cancelledCount: 0, totalCount: lote.items.length, status: lote.fin ? 'completed' : 'processing', items: lote.items.map(x => ({ appointment_id: x.appointmentId, status: x.status === 'sent' ? 'sent' : 'queued' })) } };
  }
  return undefined;
}
const doctores = [
  { idDoctor: 1, nombreD: 'Dra. Sofía Martínez', TelefonoD: '7811-2040', estadoD: 1, ...firmaSello[1] },
  { idDoctor: 2, nombreD: 'Dra. Andrea Hernández', TelefonoD: '7622-9031', estadoD: 1, ...firmaSello[2] },
  { idDoctor: 3, nombreD: 'Dr. Luis Herrera', TelefonoD: '7455-1187', estadoD: 1, FirmaD: '', SelloD: '' },
  { idDoctor: 4, nombreD: 'Dr. Javier Molina', TelefonoD: '7390-6624', estadoD: 0, FirmaD: '', SelloD: '' }];
// En Cola del día (reloj de la máquina) que guarda cambios, para el video clinicaElectron-Cola-Movil.
// Carlos y Lucía ya fueron atendidos; Andrés, Camila y Diego esperan. Valeria llega en el video.
const hoy = () => new Date().toLocaleDateString('en-CA');
const cola = [[1, 'Atendido', 1], [2, 'Atendido', 3], [3, 'En espera', 2], [4, 'En espera', 1], [5, 'En espera', null]].map(([i, estado, doctorId], k) => ({ idColaPaciente: 300 + i, idPaciente: 40 + i, agendaId: 100 + i, doctorId, ordenCola: estado === 'En espera' ? k - 1 : null, nombrePaciente: names[i], tratamiento: tratamientos[i], horaAgenda: horas[i], fechaAgendaISO: hoy(), contacto: tel(i), estado, creadoEn: `${hoy()}T08:${10 + k * 7}:00` }));
const conDoctor = c => Object.assign(c, { nombreDoctor: (doctores.find(d => d.idDoctor === c.doctorId) || {}).nombreD || '' });
cola.forEach(conDoctor);
const siguienteOrden = () => Math.max(0, ...cola.map(c => c.ordenCola || 0)) + 1;
// Como el backend: el comentario de Agenda y el tratamiento de la cola son el mismo dato (por agendaId)
const syncTratamiento = (agendaId, t) => { cola.filter(c => c.agendaId === agendaId).forEach(c => c.tratamiento = t); const f = Object.values(dias).flat().find(a => a.idAgendaAP === agendaId); if (f) f.comentarioAP = t; };
function colaApi(method, p, body) {
  const b = body ? JSON.parse(body) : {};
  if (p === '/api/cola' && method === 'GET') return ok(cola);
  if (p === '/api/cola' && method === 'POST') {
    const dup = cola.find(c => c.agendaId === b.agendaId && c.estado === 'En espera');
    if (dup) return { ok: true, duplicated: true, data: dup };
    const c = conDoctor({ idColaPaciente: 400 + cola.length, idPaciente: null, doctorId: null, ...b, estado: 'En espera', ordenCola: siguienteOrden(), creadoEn: new Date().toISOString() });
    cola.push(c);
    return ok(c);
  }
  if (method === 'DELETE' && (p === '/api/cola/atendidos' || p === '/api/cola/todo')) { const quedan = cola.filter(c => p.endsWith('todo') ? false : c.estado !== 'Atendido'); cola.splice(0, cola.length, ...quedan); return { ok: true }; }
  const m = p.match(/^\/api\/cola\/(\d+)(?:\/(\w+))?$/);
  const c = m && cola.find(x => x.idColaPaciente === +m[1]);
  if (!c) return undefined;
  if (method === 'DELETE') { cola.splice(cola.indexOf(c), 1); return { ok: true }; }
  if (m[2] === 'doctor') return ok(conDoctor(Object.assign(c, { doctorId: b.doctorId })));
  if (m[2] === 'estado') { c.estado = b.estado; c.ordenCola = b.estado === 'En espera' ? siguienteOrden() : null; return ok(c); }
  if (m[2] === 'tratamiento') { syncTratamiento(c.agendaId, b.tratamiento || null); return ok(c); }
  if (m[2] === 'mover') {
    const espera = cola.filter(x => x.estado === 'En espera').sort((x, y) => x.ordenCola - y.ordenCola), i = espera.indexOf(c), j = b.direccion === 'up' ? i - 1 : i + 1;
    if (espera[j]) [c.ordenCola, espera[j].ordenCola] = [espera[j].ordenCola, c.ordenCola];
    return ok(c);
  }
}
const servicios = [['Evaluación', 15], ['Limpieza dental', 35], ['Profilaxis', 30], ['Resina por pieza', 35], ['Extracción simple', 25], ['Extracción de cordal', 80], ['Endodoncia unirradicular', 120], ['Endodoncia multirradicular', 180], ['Corona de porcelana', 250],['Ortodoncia control', 40], ['Radiografía periapical', 10]].map(([nombreS, precioS], i) => ({ idServicio: i + 1, nombreS, precioS }));
const cuentas = [
  { idCuenta: 501, nombrePaciente: 'Valeria Rodríguez', procedimientos: 'Limpieza dental', totalC: 35, cantidadTotal: 35, FormaPagoC: 'Efectivo', idDoctorCuenta: 1, nombreDoctorCuenta: 'Dra. Sofía Martínez', fechaC: today },
  { idCuenta: 502, nombrePaciente: 'Carlos Méndez', procedimientos: 'Ortodoncia control', totalC: 40, cantidadTotal: 40, FormaPagoC: 'Tarjeta', idDoctorCuenta: 2, nombreDoctorCuenta: 'Dra. Andrea Hernández', fechaC: today },
  { idCuenta: 503, nombrePaciente: 'Lucía Hernández', procedimientos: 'Resina por pieza x2', totalC: 70, cantidadTotal: 70, FormaPagoC: 'Efectivo', idDoctorCuenta: 1, nombreDoctorCuenta: 'Dra. Sofía Martínez', fechaC: today },
  { idCuenta: 504, nombrePaciente: 'Andrés Flores', procedimientos: 'Extracción de cordal', totalC: 80, cantidadTotal: 80, FormaPagoC: 'Transferencia', idDoctorCuenta: 3, nombreDoctorCuenta: 'Dr. Luis Herrera', fechaC: today },
  { idCuenta: 505, nombrePaciente: 'Camila Ortiz', procedimientos: 'Blanqueamiento dental', totalC: 200, cantidadTotal: 200, FormaPagoC: 'Tarjeta', idDoctorCuenta: 1, nombreDoctorCuenta: 'Dra. Sofía Martínez', fechaC: today }];
// Servicios y cuentas que guardan cambios, para el video clinicaElectron-Servicios-Movil
function servicioApi(method, p, body) {
  const b = body ? JSON.parse(body) : {};
  if (p === '/api/servicio' && method === 'GET') return ok(servicios);
  if (p === '/api/servicio' && method === 'POST') { const sv = { idServicio: Math.max(...servicios.map(x => x.idServicio)) + 1, nombreS: b.nombre, precioS: Number(b.precio) }; servicios.unshift(sv); return { ok: true, idServicio: sv.idServicio, data: sv }; }
  const m = p.match(/^\/api\/servicio\/(\d+)$/), sv = m && servicios.find(x => x.idServicio === +m[1]);
  if (!sv) return undefined;
  if (method === 'PUT') { if (b.nombre !== undefined) sv.nombreS = b.nombre; if (b.precio !== undefined) sv.precioS = Number(b.precio); return ok(sv); }
  if (method === 'DELETE') { servicios.splice(servicios.indexOf(sv), 1); return { ok: true }; }
}
function cuentaApi(method, p, q, body) {
  const b = body ? JSON.parse(body) : {};
  if (p === '/api/cuenta' && method === 'GET') return ok(cuentas);
  if (p === '/api/cuenta' && method === 'POST') {
    const items = (b.items || []).map(i => ({ ...i, sv: servicios.find(x => x.idServicio === i.idServicio) }));
    const total = items.reduce((t, i) => t + i.cantidad * i.precio, 0);
    const pac = pacientes.find(x => x.idPaciente === b.idPaciente) || {};
    cuentas.push({ idCuenta: 500 + cuentas.length + 1, nombrePaciente: pac.NombreP || '', procedimientos: items.map(i => (i.sv || {}).nombreS + (i.cantidad > 1 ? ' x' + i.cantidad : '')).join(', '), totalC: total, cantidadTotal: total, FormaPagoC: b.formaPago, idDoctorCuenta: null, nombreDoctorCuenta: '', fechaC: b.fecha });
    return { ok: true, idCuenta: 500 + cuentas.length };
  }
  if (p === '/api/cuenta/faltantes-cobro') return ok([]);
  // Reporte del mes: cifras fijas por día; con un tratamiento elegido, solo ese
  const sv = servicios.find(x => x.idServicio === +q.get('idServicio'));
  const mes = q.get('mes') || hoy().slice(0, 7), dias = new Date(+mes.slice(0, 4), +mes.slice(5, 7), 0).getDate();
  const porDia = Array.from({ length: dias }, (_, i) => i + 1).filter(d => new Date(+mes.slice(0, 4), +mes.slice(5, 7) - 1, d).getDay() !== 0).map(d => { const c = sv ? (d * 5) % 3 : 4 + (d * 7) % 6; return { dia: d, cantidad: c, pacientes: c, cuentas: c, monto: c * (sv ? sv.precioS : 48) }; });
  const suma = k => porDia.reduce((t, d) => t + d[k], 0);
  const totales = { monto: suma('monto'), cantidad: suma('cantidad'), pacientes: suma('pacientes') };
  if (p === '/api/cuenta/reporte-mensual-analisis') {
    const parte = [0.45, 0.3, 0.15, 0.1];
    const reparte = (nombres, k) => nombres.map((n, i) => ({ ...k(n), monto: Math.round(totales.monto * parte[i]), cantidad: Math.round(totales.cantidad * parte[i]), cuentas: Math.round(totales.cantidad * parte[i]), pacientes: Math.round(totales.pacientes * parte[i]) }));
    return { ok: true, mes, totales, totalesMesAnterior: { monto: Math.round(totales.monto * 0.82), cantidad: Math.round(totales.cantidad * 0.85), pacientes: Math.round(totales.pacientes * 0.86) },
      porDia, porFormaPago: reparte(['Efectivo', 'Tarjeta', 'Transferencia', 'IGS'], f => ({ formaPago: f })),
      porTratamiento: sv ? [{ nombre: sv.nombreS, monto: totales.monto, cantidad: totales.cantidad, pacientes: totales.pacientes }] : reparte(['Limpieza dental', 'Ortodoncia control', 'Resina por pieza', 'Evaluación'], n => ({ nombre: n })),
      porDoctor: reparte(doctores.filter(d => d.estadoD).map(d => d.nombreD), n => ({ nombre: n })) };
  }
  if (p === '/api/cuenta/reporte-mensual-pacientes') {
    const filas = pacientes.concat(MONITOR.slice(0, 5)).map((x, i) => ({ idPaciente: x.idPaciente, nombrePaciente: x.NombreP, cantidadPaciente: 1 + i % 2, montoPaciente: (1 + i % 2) * (sv ? sv.precioS : 60) }));
    return { ok: true, data: filas, filtroServicio: sv ? { idServicio: sv.idServicio, nombre: sv.nombreS } : null, totales: { pacientesUnicos: filas.length, cantidadTotalMes: filas.reduce((t, f) => t + f.cantidadPaciente, 0), montoTotalMes: filas.reduce((t, f) => t + f.montoPaciente, 0) }, totalesGlobalMes: { pacientesUnicos: 48, cantidadTotalMes: 132, montoTotalMes: 6340 } };
  }
}
// Doctores que guardan cambios, usuarios del registro oculto y autorizaciones, para el video clinicaElectron-Doctores-Movil.
// La doctora nueva (Dra. Andrea Baronte) recibe el id 5; sus tratamientos por autorizar existen desde antes.
const usuarios = [];
// Los que ya tiene la clínica (salen en Ajustes > Usuarios antes de agregar a la doctora)
const USUARIOS_CLINICA = [[user.nombre, user.correo, 'Administrador'], ['Karla Pineda', 'recepcion@clinica.test', 'Recepcion'], ['Dra. Andrea Hernández', 'andrea.h@clinica.test', 'Doctor'], ['Dr. Luis Herrera', 'luis@clinica.test', 'Doctor']]
  .map(([nombre, correo, rol]) => ({ nombre, correo, rol }));
let sesion = null; // usuario con el que se inició sesión (el mock no ve los encabezados)
// La firma se guarda como archivo, igual que el backend (la app le agrega ?v= a la ruta y eso rompe un data:)
const FIRMA = '/fotos/firma.png';
const vinculado = () => sesion && doctores.find(d => d.idDoctor === sesion.idDoctor);
const pendientes = [['Valeria Rodríguez', 41, 'Control de endodoncia pieza 36', 40], ['Carlos Méndez', 42, 'Resina 2 piezas', 70], ['Lucía Hernández', 43, 'Limpieza', 30], ['Andrés Flores', 44, 'Extracción simple', 25]]
  .map(([pac, idPaciente, proc, valor], i) => ({ idCita: 700 + i, paciente: pac, idPaciente, proc, valor, autorizada: false }));
// Las mismas citas como las ve el expediente del paciente: con la firma y el sello actuales de la doctora
const citasAndrea = () => {
  const d = doctores.find(x => x.idDoctor === 5);
  if (!d) return [];
  return pendientes.map(c => ({ ...cita(c.idCita, hoy(), c.proc, c.valor, c.valor, 5, d.nombreD), paciente: c.paciente, estadoAutorizacionCP: c.autorizada ? 'Autorizada' : 'Pendiente', FirmaD: d.FirmaD, SelloD: d.SelloD }));
};
function doctorApi(method, p, q, body) {
  const b = body && !String(body).startsWith('--') ? JSON.parse(body) : {}; // el sello llega como multipart
  const fila = d => ({ ...d });
  if (p === '/api/doctor/select') {
    if (q.get('soloVinculado') === '1') { const d = vinculado(); return { ok: true, data: d ? [{ idDoctor: d.idDoctor, nombreD: d.nombreD }] : [], doctorVinculado: !!d }; }
    return ok(doctores.filter(d => d.estadoD).map(d => ({ idDoctor: d.idDoctor, nombreD: d.nombreD })));
  }
  if (p === '/api/doctor' && method === 'GET') return ok((sesion ? [vinculado()].filter(Boolean) : doctores).map(fila));
  if (p === '/api/doctor' && method === 'POST') {
    const d = { idDoctor: Math.max(...doctores.map(x => x.idDoctor)) + 1, nombreD: b.nombre, TelefonoD: b.telefono, estadoD: 1, FirmaD: b.firmaBase64 ? FIRMA : '', SelloD: '' };
    doctores.push(d);
    return { ok: true, idDoctor: d.idDoctor, firma: d.FirmaD, data: fila(d) }; // la app lee la ruta de `firma`
  }
  if (p === '/api/doctor/pendientes-autorizacion') return ok(pendientes.filter(c => !c.autorizada).map(c => ({ idcitasPaciente: c.idCita, idPaciente: c.idPaciente, nombrePaciente: c.paciente, fechaCP: hoy() + 'T12:00:00', ProcedimientoCP: c.proc, valorCP: c.valor, abonoCP: c.valor, saldoCP: 0 })));
  if (p === '/api/doctor/pendientes-autorizacion/autorizar-todos') { const n = pendientes.filter(c => !c.autorizada).length; pendientes.forEach(c => { c.autorizada = true; }); return { ok: true, autorizadas: n }; }
  const m = p.match(/^\/api\/doctor\/(\d+)(?:\/(\w+))?$/), d = m && doctores.find(x => x.idDoctor === +m[1]);
  if (!d) return undefined;
  if (!m[2]) return ok(fila(d));
  if (m[2] === 'firma') { if (b.firmaBase64) d.FirmaD = FIRMA; return { ok: true, firma: d.FirmaD, data: fila(d) }; }
  if (m[2] === 'sello') { d.SelloD = '/fotos/sello-andrea.png'; return { ok: true, sello: d.SelloD, data: fila(d) }; } // el archivo subido no se lee: es el sello ficticio
  if (m[2] === 'estado') { d.estadoD = Number(b.estadoD) ? 1 : 0; return ok(fila(d)); }
}
function registroApi(method, p, body) {
  const b = body ? JSON.parse(body) : {};
  if (p === '/api/auth/change-password') return { ok: true, message: 'Contraseña actualizada' };
  if (method === 'GET') return ok({ roles: [['Administrador', 1], ['Recepcion', 2], ['Doctor', 3], ['Asistente', 4]].map(([nombreR, idRol]) => ({ idRol, nombreR })), doctores: doctores.filter(d => d.idDoctor > 4 && !usuarios.some(u => u.idDoctor === d.idDoctor)).map(d => ({ idDoctor: d.idDoctor, nombreD: d.nombreD })) });
  const d = doctores.find(x => x.idDoctor === Number(b.idDoctor));
  usuarios.push({ id: 10 + usuarios.length, idUsuario: 10 + usuarios.length, nombre: b.nombre, correo: b.correo, rol: Number(b.idRol) === 3 ? 'Doctor' : 'Recepcion', idDoctor: d ? d.idDoctor : null });
  return { ok: true, message: 'Usuario creado' };
}
Object.assign(mocks, { user, names, agenda, tel, tratamientos, usuarios });
module.exports = mocks;
