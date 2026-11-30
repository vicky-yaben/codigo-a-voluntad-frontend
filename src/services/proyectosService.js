import { api } from './api';
import { colaboracionesService } from './colaboracionesService';

export const proyectosService = {
    // El backend devuelve todos al colaborador y solo los propios al colectivo.
    obtenerTodos({ signal } = {}) {
        return api('/proyectos', { signal });
    },

    async obtenerPropios(cuenta, { signal } = {}) {
        if (cuenta.role === 'colectivo') {
            return proyectosService.obtenerTodos({ signal });
        }

        const [colaboraciones, proyectos] = await Promise.all([
            colaboracionesService.obtenerTodas({ signal }),
            proyectosService.obtenerTodos({ signal })
        ]);
        const ids = new Set(colaboraciones.map(colaboracion => colaboracion.proyecto?.idProyecto));
        return proyectos.filter(proyecto => ids.has(proyecto.idProyecto));
    },

    obtenerPorId(idProyecto, { signal } = {}) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}`, { signal });
    },

    obtenerRecomendados(idColaborador, { signal } = {}) {
        return api(`/colaboradores/${encodeURIComponent(idColaborador)}/proyectos`, { signal });
    },

    crear(datos) {
        return api('/proyectos', { method: 'POST', body: datos });
    },

    actualizar(idProyecto, datos) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}`, { method: 'PUT', body: datos });
    },

    eliminar(idProyecto) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}`, { method: 'DELETE' });
    },

    finalizar(idColectivo, idProyecto) {
        return api(`/colectivos/${encodeURIComponent(idColectivo)}/proyectos/${encodeURIComponent(idProyecto)}/cierre`, { method: 'PATCH' });
    },

    crearLogro(idProyecto, datos) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}/logros`, { method: 'POST', body: datos });
    },

    actualizarLogro(idProyecto, idLogro, datos) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}/logros/${encodeURIComponent(idLogro)}`, { method: 'PUT', body: datos });
    },

    obtenerColaboradores(idProyecto, { signal } = {}) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}/colaboradores`, { signal });
    },

    obtenerContactos(idColectivo, idProyecto, { signal } = {}) {
        return api(`/colectivos/${encodeURIComponent(idColectivo)}/proyectos/${encodeURIComponent(idProyecto)}/colaboradores/contactos`, { signal });
    }
};
