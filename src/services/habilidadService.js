import { api } from './api';

export const habilidadService = {
    obtenerTodas({ signal } = {}) {
        return api('/habilidades', { signal });
    }
};
