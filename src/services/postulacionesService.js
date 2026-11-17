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

    obtenerPorProyecto(idColectivo, idProyecto, { signal } = {}) {
        return api(`/colectivos/${encodeURIComponent(idColectivo)}/proyectos/${encodeURIComponent(idProyecto)}/postulaciones`, { signal });
    },

    actualizarEstado(idColectivo, idProyecto, idPostulacion, estado) {
        return api(`/colectivos/${encodeURIComponent(idColectivo)}/proyectos/${encodeURIComponent(idProyecto)}/postulaciones/${encodeURIComponent(idPostulacion)}`, {
            method: 'PATCH', body: { estado }
        });
    }
};
