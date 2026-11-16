export const API_URL = (import.meta.env?.VITE_API_BASE_URL || 'http://localhost:3000/api').replace(/\/$/, '');

export function validarCredenciales(usuario, password) {
  if (usuario.trim().length < 3 || usuario.trim().length > 50) {
    return 'El usuario debe tener entre 3 y 50 caracteres.';
  }
  if (password.length < 8 || new TextEncoder().encode(password).length > 72) {
    return 'La contraseña debe tener al menos 8 caracteres y ocupar como máximo 72 bytes.';
  }
  return '';
}

export async function registrarCuenta(datos) {
  const respuesta = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  });
  if (!respuesta.ok) {
    throw new Error(respuesta.status === 409
      ? 'El nombre de usuario ya está en uso. Elegí otro.'
      : 'No se pudo registrar la cuenta. Revisá los datos e intentá nuevamente.');
  }
  const datosSesion = await respuesta.json();
  return datosSesion.user;
}
