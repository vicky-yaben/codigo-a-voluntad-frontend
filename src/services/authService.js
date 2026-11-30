import { api } from './api';

export const authService = {
    registrar(datos) {
        return api('/auth/register', { method: 'POST', body: datos });
    },

    iniciarSesion(credenciales) {
        return api('/auth/login', { method: 'POST', body: credenciales });
    },

    cerrarSesion() {
        return api('/auth/logout', { method: 'POST' });
    },

    obtenerSesion({ signal } = {}) {
        return api('/auth/me', { signal });
    }
};
