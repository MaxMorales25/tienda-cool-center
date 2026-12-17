const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validarEmail(email) {
  return EMAIL_REGEX.test(String(email || '').trim());
}

export function validarRequerido(valor) {
  return String(valor || '').trim().length > 0;
}

export function validarPassword(password) {
  return String(password || '').length >= 6;
}

export function formatearPrecio(precio) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 0,
  }).format(precio);
}
