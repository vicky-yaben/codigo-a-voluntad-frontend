import { api } from './api';

export const postulacionesService = {
    obtenerPorColaborador(idColaborador, { signal } = {}) {
        return api(`/colaboradores/${encodeURIComponent(idColaborador)}/postulaciones`, { signal });
    },

    crear({ idProyecto, idColaborador, idPerfil, anonimo = false }) {
        return api('/postulaciones', {
            method: 'POST',
            body: { idProyecto, idColaborador, idPerfil, anonimo }
        });
    },

    cancelar(idPostulacion) {
        return api(`/postulaciones/${encodeURIComponent(idPostulacion)}/cancelacion`, { method: 'PATCH' });
    },

    obtenerPorProyecto(idColectivo, idProyecto, { signal } = {}) {
        return api(`/colectivos/${encodeURIComponent(idColectivo)}/proyectos/${encodeURIComponent(idProyecto)}/postulaciones`, { signal });
    },

    actualizarEstado(idColectivo, idProyecto, idPostulacion, estado) {
        return api(`/colectivos/${encodeURIComponent(idColectivo)}/proyectos/${encodeURIComponent(idProyecto)}/postulaciones/${encodeURIComponent(idPostulacion)}`, {
            method: 'PATCH', body: { estado }
        });
    }
};
