import { api } from './api';

export const notificacionesService = {
    obtenerPorColaborador(idColaborador, { signal } = {}) {
        return api(`/colaboradores/${encodeURIComponent(idColaborador)}/notificaciones`, { signal });
    },

    obtenerPorColectivo(idColectivo, { signal } = {}) {
        return api(`/colectivos/${encodeURIComponent(idColectivo)}/notificaciones`, { signal });
    },

    marcarComoLeida(idNotificacion, role = 'colaborador') {
        const recurso = role === 'colectivo' ? 'colectivos' : 'colaboradores';
        return api(`/${recurso}/notificaciones/${encodeURIComponent(idNotificacion)}/leida`, { method: 'PATCH' });
    },

    enviarInvitacion(idProyecto, idPerfil, { idColaborador, mensaje }) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}/perfiles/${encodeURIComponent(idPerfil)}/invitaciones`, {
            method: 'POST', body: { idColaborador, mensaje }
        });
    }
};
