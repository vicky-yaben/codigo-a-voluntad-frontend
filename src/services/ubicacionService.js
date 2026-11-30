import { api } from './api';

export const ubicacionService = {
    obtenerTodas({ signal } = {}) {
        return api('/ubicaciones', { signal });
    }
};
