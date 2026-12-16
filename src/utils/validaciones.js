// Desarrollado por: Camilo Alarcón (src/utils/validaciones.js)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validarCorreo(correo) {
  if (!correo || correo.trim() === "") return "El correo electrónico es obligatorio.";
  if (!EMAIL_REGEX.test(correo.trim())) return "Ingresa un correo electrónico válido (ej: nombre@dominio.cl).";
  return "";
}

export function validarClave(clave) {
  if (!clave) return "La contraseña es obligatoria.";
  if (clave.length < 4 || clave.length > 64) return "La contraseña debe tener entre 4 y 64 caracteres.";
  return "";
}

export function validarCorreoDuoc(correo) {
  if (!correo) return false;
  return EMAIL_REGEX.test(correo.trim());
}

export function validarRun(run) {
  if (!run) return false;
  return /^[0-9]{7,8}[0-9Kk]$/.test(run.trim());
}

export function validarNombre(nombre) {
  if (!nombre || typeof nombre !== "string") return false;
  return /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,50}$/.test(nombre.trim());
}
