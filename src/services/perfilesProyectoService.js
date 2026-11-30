import { api } from './api';

export const perfilesProyectoService = {
    obtenerTodos(idProyecto, { signal } = {}) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}/perfiles`, { signal });
    },

    obtenerPorId(idProyecto, idPerfil, { signal } = {}) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}/perfiles/${encodeURIComponent(idPerfil)}`, { signal });
    },

    crear(idProyecto, datos) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}/perfiles`, { method: 'POST', body: datos });
    },

    actualizar(idProyecto, idPerfil, datos) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}/perfiles/${encodeURIComponent(idPerfil)}`, { method: 'PUT', body: datos });
    },

    eliminar(idProyecto, idPerfil) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}/perfiles/${encodeURIComponent(idPerfil)}`, { method: 'DELETE' });
    }
};
