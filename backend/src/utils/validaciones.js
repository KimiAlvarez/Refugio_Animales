export function textoObligatorio(valor, campo, maximo) {
  if (typeof valor !== 'string' || !valor.trim()) {
    return `${campo} es obligatorio.`;
  }
  if (valor.trim().length > maximo) {
    return `${campo} no puede superar ${maximo} caracteres.`;
  }
  return null;
}

export function enteroNoNegativo(valor, campo) {
  const numero = typeof valor === 'number' || typeof valor === 'string'
    ? Number(valor)
    : NaN;

  if (!Number.isInteger(numero) || numero < 0) {
    return `${campo} debe ser un número entero igual o mayor que cero.`;
  }
  return null;
}

export function correoValido(valor) {
  return typeof valor === 'string'
    && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
}

export function idPositivo(valor) {
  const id = Number(valor);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}
