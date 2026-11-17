import { api } from './api';

export const notificacionesService = {
    obtenerPorColaborador(idColaborador, { signal } = {}) {
        return api(`/colaboradores/${encodeURIComponent(idColaborador)}/notificaciones`, { signal });
    },

    marcarComoLeida(idNotificacion) {
        return api(`/colaboradores/notificaciones/${encodeURIComponent(idNotificacion)}/leida`, { method: 'PATCH' });
    },

    enviarInvitacion(idProyecto, idPerfil, { idColaborador, mensaje }) {
        return api(`/proyectos/${encodeURIComponent(idProyecto)}/perfiles/${encodeURIComponent(idPerfil)}/invitaciones`, {
            method: 'POST', body: { idColaborador, mensaje }
        });
    }
};
