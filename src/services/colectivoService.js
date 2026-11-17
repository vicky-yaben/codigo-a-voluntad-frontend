import { api } from './api';

export const colectivoService = {
    obtenerTodos({ signal } = {}) {
        return api('/colectivos', { signal });
    },

    obtenerPorId(id, { signal } = {}) {
        return api(`/colectivos/${encodeURIComponent(id)}`, { signal });
    },

    actualizar(id, datos) {
        return api(`/colectivos/${encodeURIComponent(id)}`, {
            method: 'PUT',
            body: datos
        });
    }
};
