import { api } from './api';

export const colaboracionesService = {
    // La consulta ya está limitada a la cuenta autenticada por el backend.
    obtenerTodas({ signal } = {}) {
        return api('/colaboraciones', { signal });
    },

    abandonarProyecto(idColaborador, idProyecto) {
        return api(`/colaboradores/${encodeURIComponent(idColaborador)}/proyectos/${encodeURIComponent(idProyecto)}`, { method: 'DELETE' });
    },

    eliminar(idColaboracion) {
        return api(`/colaboraciones/${encodeURIComponent(idColaboracion)}`, { method: 'DELETE' });
    }
};
