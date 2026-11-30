export function validarCredencialesRegistro({ usuario, password, confirmacionPassword }) {
    const nombre = usuario.trim().toLowerCase();
    if (nombre.length < 3 || nombre.length > 50) {
        return { campo: 'usuario', mensaje: 'El usuario debe tener entre 3 y 50 caracteres.' };
    }
    if (password.length < 8) {
        return { campo: 'password', mensaje: 'La contraseña debe tener al menos 8 caracteres.' };
    }
    if (new TextEncoder().encode(password).length > 72) {
        return { campo: 'password', mensaje: 'La contraseña debe ocupar como máximo 72 bytes.' };
    }
    if (password !== confirmacionPassword) {
        return { campo: 'confirmacionPassword', mensaje: 'Las contraseñas no coinciden.' };
    }
    return null;
}
