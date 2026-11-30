# Clínica (clinicaElectron-Doctores-Movil): plan del video, versión 2 (75 s, vertical 1080×1920 → 1440×2560, 30 fps)

**Qué muestra:** el administrador registra a la Dra. Andrea Baronte con su firma y su sello y le crea su usuario; ella entra, aprueba sus tratamientos (su firma y su sello quedan en cada cita), los actualiza, se marca inactiva y cambia su contraseña. La v1 (72 s, con el registro oculto del login, que ya no existe) está en `brag-v1.mp4`, `work/edl-v1.js`, `work/record-v1.js`, `work/rec-v1/` y `work/letreros-v1.jsx.txt`.

## Guion
1. **Gancho** (0 – 4.2 s): cae la tabla de Doctores. "Aprueba sus tratamientos / sin firmar un solo papel." con la firma y el sello APROBADO (`Firma.jsx`).
2. **DOCTORES · 1 · Regístrala con su firma y su sello**.
3. **USUARIOS** (nuevo en v2: solo el Administrador, con sesión, en ⚙ Ajustes > Usuarios) · 1 · Solo el administrador, en Ajustes (el engrane y la lista) / 2 · Su correo, su contraseña y el rol / 3 · Vincúlala a su doctora ("Usar doctor existente" → Dra. Andrea Baronte → Crear usuario, y aparece en la lista).
4. **DOCTORA · Entra y ve solo lo suyo**: el admin sale fuera de cámara; ella entra con el login nuevo.
5. **AUTORIZACIONES** · 1 · Uno por uno… / 2 · …o todos de una vez (el aviso "Listo" centrado) / 3 · Su firma y su sello, en cada cita (expediente de Valeria).
6. **DOCTORA · Actualiza su firma y su sello**.
7. **Y además**: se marca activa o inactiva · cambia su contraseña.
8. **Cierre** (72 – 75 s): "Cada doctora, / con su firma." con InciSoft.

## Cómo se construye
- `work/record.js`: el paso 2 es el de v2 (`#soporte-btn` → `[data-usuarios-abrir]` → `#usuarios-agregar`; campos por `name` dentro de `#usuarios-form`; Rol y Doctor con el menú dibujado). La salida del admin se marca `fuera`.
- `mocks.js` (compartido): `/api/auth/usuarios` (lista con los usuarios de la clínica + los creados), `/catalogos` y POST, que reutilizan lo del registro anterior.
- `work/edl.js`: hasta el paso 2 los tiempos son los de v1; desde que ella entra, todo +2.3 s.
- Letreros y cierre: `estudio/clinicaElectron/clinicaElectron-Doctores-Movil.jsx`.
- Audio: `node clinicaElectron/clinicaElectron/work/sound.js clinicaElectron/clinicaElectron-Doctores-Movil/work`.
