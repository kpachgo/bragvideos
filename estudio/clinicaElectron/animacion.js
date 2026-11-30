// Curvas copiadas de clinicaElectron/clinicaElectron/work/video.html para que el movimiento sea idéntico
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const ease = (x) => {
  x = clamp(x);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const out = (x) => 1 - Math.pow(1 - clamp(x), 3);
export const back = (x) => {
  x = clamp(x);
  const c = 1.5;
  return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
};
export const FUENTE = '"Segoe UI", Tahoma, sans-serif';
