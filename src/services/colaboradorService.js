import { api } from './api';

export const colaboradorService = {
    obtenerTodos({ signal } = {}) {
        return api('/colaboradores', { signal });
    },

    obtenerCandidatos(idProyecto, idPerfil, { signal } = {}) {
        const parametros = new URLSearchParams({ idProyecto, idPerfil });
        return api(`/colaboradores?${parametros}`, { signal });
    },

    obtenerPorId(id, { signal } = {}) {
        return api(`/colaboradores/${encodeURIComponent(id)}`, { signal });
    },

    actualizar(id, datos) {
        return api(`/colaboradores/${encodeURIComponent(id)}`, {
            method: 'PUT',
            body: datos
        });
    }
};
